import type { ReactNode } from "react";
import Reveal from "./Reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="mt-5 t-h1">{children}</h1>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-2xl t-lead text-muted-foreground">{children}</p>;
}

/**
 * Post-nominal credentials shown under a title. Rendered as a definition list
 * so screen readers announce it as "Credentials: PhD, MBA, Patent holder"
 * rather than reading the "·" separators.
 */
export function Credentials({ items }: { items: string }) {
  const parts = items
    .split("·")
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <dl className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[12px] uppercase leading-snug tracking-[0.14em] text-muted-foreground sm:text-[13px]">
      <dt className="sr-only">Credentials</dt>
      {parts.map((part, i) => (
        <dd key={part} className="flex items-baseline gap-2">
          {i > 0 ? (
            <span aria-hidden className="text-muted-foreground/60">
              ·
            </span>
          ) : null}
          <span>{part}</span>
        </dd>
      ))}
    </dl>
  );
}

/**
 * Page masthead in the portfolio-hero idiom: rotated section label, oversized
 * heading over a faint ghost word, lead column, and a scroll/year footing rule.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  aside,
  ghost,
  credentials,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  ghost?: string;
  credentials?: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-rule">
      {ghost ? (
        <span
          aria-hidden
          className="ghost-word absolute inset-x-0 top-[42%] text-center text-[19vw]"
        >
          {ghost}
        </span>
      ) : null}

      <div className="wrap relative pb-12 pt-12 md:pb-16 md:pt-20">
        <span
          className="absolute -left-1 top-24 hidden text-[11px] uppercase tracking-[0.24em] text-muted-foreground lg:block"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {eyebrow}
        </span>

        <div className="lg:pl-16">
          <Reveal className="grid gap-8 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] md:gap-16">
            <div>
              <Eyebrow>{eyebrow}</Eyebrow>
              <PageTitle>{title}</PageTitle>
              {credentials ? <Credentials items={credentials} /> : null}
            </div>
            <div className="md:pt-14">
              {lead ? <Lead>{lead}</Lead> : null}
              {aside}
            </div>
          </Reveal>

          <div className="mt-12 flex items-center justify-between border-t border-rule pt-4 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>Scroll down ↓</span>
            <span>2026</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Section({
  title,
  kicker,
  children,
}: {
  title?: string;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <section className="wrap py-16 md:py-20">
      {title ? (
        <Reveal className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <h2 className="t-h2">{title}</h2>
          {kicker ? <p className="eyebrow">{kicker}</p> : null}
        </Reveal>
      ) : null}
      <Reveal delay={60}>{children}</Reveal>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-[62ch] space-y-5 t-body text-muted-foreground">{children}</div>;
}
