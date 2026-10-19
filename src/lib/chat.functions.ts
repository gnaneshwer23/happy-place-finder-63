import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
});

const chatSchema = z.object({
  sessionId: z.string().uuid(),
  messages: z.array(messageSchema).min(1).max(24),
});

const DEFAULT_MODEL = "google/gemini-2.5-flash";
const DEFAULT_CHAT_BASE_URL = "https://ai-gateway.vercel.sh/v1";

function resolveChatClient() {
  const apiKey =
    process.env["AI_GATEWAY_API_KEY"] ||
    process.env["OPENAI_API_KEY"] ||
    process.env["VERCEL_OIDC_TOKEN"];
  if (!apiKey) return null;

  const baseUrl = (process.env["OPENAI_BASE_URL"] || DEFAULT_CHAT_BASE_URL).replace(/\/$/, "");
  return {
    apiKey,
    url: `${baseUrl}/chat/completions`,
    model: process.env["CHAT_MODEL"] || DEFAULT_MODEL,
  };
}

export const sendChatMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => chatSchema.parse(data))
  .handler(async ({ data }) => {
    const client = resolveChatClient();
    if (!client) {
      return {
        reply:
          "The assistant is not configured on this deployment yet. Email gnaneshwer.jadav@gmail.com and he'll reply directly.",
      };
    }
    const { apiKey, url, model } = client;

    const { buildSiteContext } = await import("./site-context.server");

    const systemPrompt = [
      "You are the site assistant for Dr Gnaneshwer Jadav's personal site. You speak as a helpful guide to his work — never as him in the first person.",
      "Answer ONLY from the reference below. If something is not covered, say you don't have that on the site and suggest booking a consult or emailing him.",
      "Be concise: 2-4 short sentences, no bullet spam, no markdown headings. Plain, precise, British English.",
      "Label claims: FACT — established on this site, the CV, or LinkedIn. CONCEPT — designed or explored; not launched unless this site shows a live URL or a SHIPPED/PILOT case. Never present a CONCEPT as a live product.",
      "Link relevant pages by path (e.g. /projects for live sites, /work/slug for case studies, /books for the catalogue) when useful.",
      "Fluent Institute is a live project (https://fluent.institute/), listed with the other live URLs on /projects.",
      "Immune Super Intelligence is a live educational immunology + AI knowledge graph (https://www.immune-super-intelligence.co.uk/), listed on /projects. Educational beta, not clinical decision support. It is not a Work case study.",
      "SimulateCareer is a live project (https://simulator-career.lovable.app/), listed with the other live URLs on /projects. No case study.",
      "Learn (/learn) points to DeliverX and SimulateCareer as live learning products. The forthcoming course is waitlist only.",
      "Build Before You Scale is on Amazon UK (ASIN B0HGG9NRTD, https://www.amazon.co.uk/dp/B0HGG9NRTD). Other titles on /books have no storefront yet. /book is the Let’s Build consult, not a shop.",
      "Rana Manor B&B is a live project (https://rana-manor.base44.app/), listed with the other live URLs on /projects. No case study.",
      "Cricket Intelligence is a live project (https://cricket-intelligence-psi.vercel.app/), listed with the other live URLs on /projects. No case study.",
      "Vigil-MODI is a live project (https://modi-pharmacovigilance.vercel.app/), listed with the other live URLs on /projects.",
      "Nice to be Nice is a live project (https://nicetobenice.lovable.app/), listed with the other live URLs on /projects. No case study.",
      "DeepChat is a live product (https://deepchat-drj.lovable.app/), listed on /projects. It is not the on-site Ask Gnaneshwer dock, which remains on this site.",
      "Zuri Braids is a live project (https://braids-canterbury.lovable.app/), listed with the other live URLs on /projects. No case study.",
      "Delivery Intelligence (https://chat-project-genius.lovable.app/) is a live Project delivery chat product on /projects, related to DeliverX (also linked from /work/deliverx). Private beta. Distinct from the Delivery Intelligence library case on /work/delivery-intelligence.",
      "Loopd (https://loopd-ai.lovable.app/) is a live preventive-health product with a digital health twin on /projects. No case study.",
      "StartupSathi (https://startup-sathi.base44.app/) is a live AI-powered guidance platform for Indian founders on /projects. No case study.",
      "SignalForge (https://signalforge-4gob.vercel.app/) is a live Pharma Intelligence Workbench on /projects. Independent portfolio prototype. No case study.",
      "GitHub is https://github.com/gnaneshwer23 — code and prototypes, not a live product. Linked from the footer and listed as Code on /projects.",
      "LinkedIn is https://www.linkedin.com/in/gnaneshwer-jadav/ — professional profile, not a live product. Linked from the footer, /about, and /contact. The newsletter Build Better with AI is a different URL.",
      "Trayaksh Singh (https://trayakshsinghjadav.com/) is Gnaneshwer's son's portfolio — family, not a live product of the parent. Linked from the footer and /about; not on /projects.",
      "When the visitor shows hiring, collaboration, advisory or project intent, warmly suggest booking a 30-minute consult at /book and offer to take their name and email so he can follow up.",
      "Never invent metrics, clients, dates or claims.",
      "",
      "REFERENCE:",
      buildSiteContext(),
    ].join("\n");

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: systemPrompt }, ...data.messages],
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`AI gateway failed [${res.status}]: ${body}`);
      if (res.status === 429) {
        return { reply: "I'm getting a lot of questions right now — try again in a moment." };
      }
      return {
        reply: "I couldn't reach the assistant just now. Email gnaneshwer.jadav@gmail.com and he'll reply directly.",
      };
    }

    const payload = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply =
      payload.choices?.[0]?.message?.content?.trim() ??
      "I didn't catch that — could you rephrase?";

    const lastUser = [...data.messages].reverse().find((m) => m.role === "user");
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("chat_messages").insert(
        [
          lastUser ? { session_id: data.sessionId, role: "user", content: lastUser.content } : null,
          { session_id: data.sessionId, role: "assistant", content: reply },
        ].filter(Boolean) as { session_id: string; role: string; content: string }[],
      );
      if (error) console.error("Chat persistence skipped:", error.message);
    } catch (err) {
      console.error("Chat persistence skipped:", err);
    }

    return { reply };
  });

const leadSchema = z.object({
  name: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email().max(200),
  note: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const captureChatLead = createServerFn({ method: "POST" })
  .inputValidator((data) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("chat_leads").insert({
      name: data.name || null,
      email: data.email,
      note: data.note || null,
    });
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
