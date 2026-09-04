import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { site } from "@/data/site";
import {
  SLOT_MINUTES,
  formatInLondon,
  londonTimeLabel,
  slotsForDate,
  upcomingWeekdays,
  weekdayLabel,
} from "./scheduling";

const MIN_LEAD_MINUTES = 60;

export type DayAvailability = {
  date: string;
  label: string;
  slots: { startsAt: string; time: string; available: boolean }[];
};

export const getAvailability = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const dates = upcomingWeekdays(10);
  const from = slotsForDate(dates[0]!)[0] ?? new Date();
  const last = dates[dates.length - 1]!;
  const lastSlots = slotsForDate(last);
  const to = lastSlots[lastSlots.length - 1] ?? new Date();

  const { data, error } = await supabaseAdmin
    .from("bookings")
    .select("starts_at,status")
    .gte("starts_at", from.toISOString())
    .lte("starts_at", to.toISOString())
    .neq("status", "cancelled");
  if (error) throw new Error(error.message);

  const taken = new Set((data ?? []).map((row) => new Date(row.starts_at).toISOString()));
  const cutoff = Date.now() + MIN_LEAD_MINUTES * 60000;

  const days: DayAvailability[] = dates.map((date) => ({
    date,
    label: weekdayLabel(date),
    slots: slotsForDate(date).map((slot) => ({
      startsAt: slot.toISOString(),
      time: londonTimeLabel(slot),
      available: slot.getTime() > cutoff && !taken.has(slot.toISOString()),
    })),
  }));

  return { days: days.filter((d) => d.slots.some((s) => s.available)), slotMinutes: SLOT_MINUTES };
});

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  topic: z.string().trim().min(3).max(200),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  startsAt: z.string().datetime(),
});

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((data) => bookingSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const start = new Date(data.startsAt);

    if (Number.isNaN(start.getTime())) throw new Error("Invalid slot");
    if (start.getTime() < Date.now() + MIN_LEAD_MINUTES * 60000) {
      return { ok: false as const, error: "That slot is no longer bookable. Pick another time." };
    }

    const valid = slotsForDate(
      new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(start),
    ).some((s) => s.getTime() === start.getTime());
    if (!valid) {
      return { ok: false as const, error: "That slot is outside available hours." };
    }

    const { error } = await supabaseAdmin.from("bookings").insert({
      name: data.name,
      email: data.email,
      company: data.company || null,
      topic: data.topic,
      notes: data.notes || null,
      starts_at: start.toISOString(),
      duration_minutes: SLOT_MINUTES,
    });

    if (error) {
      if (error.code === "23505") {
        return { ok: false as const, error: "Someone just took that slot. Pick another time." };
      }
      throw new Error(error.message);
    }

    const when = `${formatInLondon(start)} (London)`;
    const { sendEmail } = await import("./email.server");

    await Promise.all([
      sendEmail({
        to: data.email,
        subject: `Consult confirmed — ${when}`,
        text: [
          `Hi ${data.name},`,
          "",
          `Your ${SLOT_MINUTES}-minute consult with ${site.name} is confirmed.`,
          "",
          `When: ${when}`,
          `Topic: ${data.topic}`,
          data.notes ? `Your notes: ${data.notes}` : "",
          "",
          `A calendar invite and joining link will follow from ${site.email}.`,
          "",
          `— ${site.name}, ${site.role}`,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
      sendEmail({
        to: site.email,
        subject: `New consult booking — ${data.name} · ${when}`,
        text: [
          `New booking on ${site.url}`,
          "",
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.company ? `Company: ${data.company}` : "",
          `Topic: ${data.topic}`,
          data.notes ? `Notes: ${data.notes}` : "",
          `When: ${when}`,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
    ]);

    return { ok: true as const, when };
  });
