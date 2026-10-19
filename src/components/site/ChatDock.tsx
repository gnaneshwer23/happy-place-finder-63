import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";

import { site } from "@/data/site";
import { sendChatMessage, captureChatLead } from "@/lib/chat.functions";

type Msg = { role: "user" | "assistant"; content: string };

const OPENERS = [
  "What does he actually build?",
  "Show me the HealthTech work",
  "Is he available for advisory?",
];

export default function ChatDock() {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content: "Ask about the work, the books, or how to start. I answer from this site — FACT vs CONCEPT.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSent, setLeadSent] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const chat = useServerFn(sendChatMessage);
  const capture = useServerFn(captureChatLead);

  useEffect(() => {
    setSessionId(crypto.randomUUID());
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const reduceMotion =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
  }, [messages, open, showLead]);

  async function ask(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy || !sessionId) return;
    const next = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await chat({
        data: { sessionId, messages: next.filter((m) => m.content).slice(-12) },
      });
      const reply = res.reply?.trim();
      if (!reply) throw new Error("empty chat reply");
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      if (/\/book|consult|advisory|hire|hiring|work with/i.test(trimmed + reply)) {
        setShowLead(true);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong on my end. Try again, or email gnaneshwer.jadav@gmail.com.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  async function submitLead(e: React.FormEvent) {
    e.preventDefault();
    setLeadError(null);
    try {
      await capture({ data: { name: leadName, email: leadEmail, note: messages.at(-2)?.content ?? "" } });
      setLeadSent(true);
    } catch {
      setLeadError("That didn't save — check the email address.");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="ask-gnaneshwer-panel"
        className="fixed bottom-5 right-5 z-30 inline-flex h-11 min-h-11 items-center rounded-[var(--radius)] border border-foreground bg-background px-5 text-[12px] font-medium uppercase tracking-[0.14em] shadow-[4px_4px_0_0_color-mix(in_oklab,var(--foreground)_12%,transparent)] transition-colors hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {open ? "Close" : "Ask Gnaneshwer"}
      </button>

      {open ? (
        <div
          id="ask-gnaneshwer-panel"
          role="dialog"
          aria-label="Ask Gnaneshwer — site assistant"
          className="fixed bottom-20 right-5 z-30 flex max-h-[min(70vh,36rem)] w-[min(24rem,calc(100vw-2.5rem))] flex-col rounded-[var(--radius)] border border-rule bg-background shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--foreground)_45%,transparent)]"
        >
          <div className="border-b border-rule px-4 py-3">
            <p className="eyebrow">Ask Gnaneshwer</p>
            <p className="mt-1 text-[13px] text-muted-foreground">
              FACT vs CONCEPT. Grounded in this site — not Gnaneshwer himself.
            </p>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[85%] border border-foreground px-3 py-2 text-[14px] leading-[1.6]"
                    : "max-w-[92%] text-[14px] leading-[1.65] text-muted-foreground"
                }
              >
                {m.content}
              </div>
            ))}
            {busy ? <p className="text-[13px] text-muted-foreground">Thinking…</p> : null}

            {messages.length === 1 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {OPENERS.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => ask(o)}
                    className="min-h-11 rounded-[var(--radius)] border border-rule px-3 py-2 text-[12px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {o}
                  </button>
                ))}
              </div>
            ) : null}

            {showLead ? (
              <div className="border-t border-rule pt-4">
                {leadSent ? (
                  <p className="text-[13px] text-muted-foreground">
                    Thanks — he'll be in touch. You can also{" "}
                    <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 text-foreground">
                      book a 30-minute consult
                    </a>
                    .
                  </p>
                ) : (
                  <form onSubmit={submitLead} className="space-y-2">
                    <p className="text-[13px] text-muted-foreground">
                      Leave your details and he'll follow up — or{" "}
                      <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 text-foreground">
                        book a slot
                      </a>
                      .
                    </p>
                    <input
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Name"
                      className="h-11 min-h-11 w-full rounded-[var(--radius)] border border-rule bg-transparent px-3 py-2 text-[14px] outline-none focus:border-foreground"
                    />
                    <input
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      type="email"
                      required
                      placeholder="Email"
                      className="h-11 min-h-11 w-full rounded-[var(--radius)] border border-rule bg-transparent px-3 py-2 text-[14px] outline-none focus:border-foreground"
                    />
                    {leadError ? <p className="text-[12px] text-destructive">{leadError}</p> : null}
                    <button
                      type="submit"
                      className="h-11 min-h-11 w-full rounded-[var(--radius)] bg-foreground text-[12px] font-medium uppercase tracking-[0.12em] text-background"
                    >
                      Send details
                    </button>
                  </form>
                )}
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void ask(input);
            }}
            className="flex items-center gap-2 border-t border-rule px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              aria-label="Ask a question"
              className="flex-1 bg-transparent text-[14px] outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="inline-flex h-11 min-w-11 items-center text-[12px] font-medium uppercase tracking-[0.12em] disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
