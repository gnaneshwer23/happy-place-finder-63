import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

import { site } from "@/data/site";
import { getAvailability, createBooking } from "@/lib/booking.functions";
import { PageHeader, Section } from "@/components/site/Page";

const title = `Book a consult — ${site.name}`;
const description =
  "Book a 30-minute consult with Dr Gnaneshwer Jadav. Weekday slots, 09:00–17:00 London. Instant confirmation by email.";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/book" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/book" }],
  }),
  component: BookPage,
});

function BookPage() {
  const availability = useServerFn(getAvailability);
  const book = useServerFn(createBooking);

  const { data, isPending, refetch } = useQuery({
    queryKey: ["availability"],
    queryFn: () => availability(),
  });

  const [slot, setSlot] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", company: "", topic: "", notes: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!slot) {
      setError("Pick a time slot first.");
      return;
    }
    setStatus("sending");
    setError(null);
    try {
      const res = await book({ data: { ...form, startsAt: slot } });
      if (!res.ok) {
        setError(res.error);
        setStatus("idle");
        void refetch();
        return;
      }
      setConfirmed(res.when);
      setStatus("done");
    } catch {
      setError("Booking failed. Try again, or email " + site.email + ".");
      setStatus("idle");
    }
  }

  return (
    <main>
      <PageHeader
        eyebrow="Consult"
        title="Book 30 minutes"
        lead="Weekdays, 09:00–17:00 London. Pick a slot, tell me what you're working on, and you'll get a confirmation by email straight away."
      />

      {status === "done" ? (
        <Section>
          <h2 className="font-heading text-2xl font-medium tracking-[-0.03em]">Confirmed</h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
            {confirmed}. A confirmation is on its way to {form.email}, and {site.name} has been
            notified.
          </p>
          <Link to="/work" className="mt-6 inline-block text-[13px] underline underline-offset-4">
            Browse the work while you wait
          </Link>
        </Section>
      ) : (
        <Section>
          <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <h2 className="border-b border-rule pb-3 font-heading text-[13px] uppercase tracking-[0.14em]">
                1 · Choose a time
              </h2>
              {isPending ? (
                <p className="mt-5 text-[15px] text-muted-foreground">Loading availability…</p>
              ) : !data || data.days.length === 0 ? (
                <p className="mt-5 text-[15px] text-muted-foreground">
                  No open slots in the next two weeks. Email {site.email}.
                </p>
              ) : (
                <div className="mt-6 space-y-6">
                  {data.days.map((day) => (
                    <div key={day.date}>
                      <p className="eyebrow">{day.label}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {day.slots
                          .filter((s) => s.available)
                          .map((s) => (
                            <button
                              key={s.startsAt}
                              type="button"
                              onClick={() => setSlot(s.startsAt)}
                              aria-pressed={slot === s.startsAt}
                              className={
                                slot === s.startsAt
                                  ? "border border-foreground bg-foreground px-3 py-1.5 text-[13px] text-background"
                                  : "border border-rule px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                              }
                            >
                              {s.time}
                            </button>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h2 className="border-b border-rule pb-3 font-heading text-[13px] uppercase tracking-[0.14em]">
                2 · Your details
              </h2>
              <form onSubmit={submit} className="mt-6 space-y-4">
                {(
                  [
                    { key: "name", label: "Name", required: true },
                    { key: "email", label: "Email", required: true, type: "email" },
                    { key: "company", label: "Company (optional)" },
                    { key: "topic", label: "What do you want to cover?", required: true },
                  ] as const
                ).map((field) => (
                  <label key={field.key} className="block">
                    <span className="eyebrow">{field.label}</span>
                    <input
                      type={"type" in field ? field.type : "text"}
                      required={"required" in field ? field.required : false}
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      className="mt-2 w-full border border-rule bg-transparent px-3 py-2 text-[15px] outline-none focus:border-foreground"
                    />
                  </label>
                ))}
                <label className="block">
                  <span className="eyebrow">Context (optional)</span>
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="mt-2 w-full border border-rule bg-transparent px-3 py-2 text-[15px] outline-none focus:border-foreground"
                  />
                </label>

                {error ? <p className="text-[13px] text-destructive">{error}</p> : null}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-11 items-center bg-foreground px-6 text-[13px] font-medium uppercase tracking-[0.12em] text-background disabled:opacity-50"
                >
                  {status === "sending" ? "Booking…" : "Confirm booking"}
                </button>
              </form>
            </div>
          </div>
        </Section>
      )}
    </main>
  );
}
