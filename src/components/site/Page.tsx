import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="mt-5 font-heading text-[clamp(2.2rem,5.2vw,4rem)] font-medium leading-[1.02] tracking-[-0.045em]">
      {children}
    </h1>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.6] text-muted-foreground">
      {children}
    </p>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="wrap border-b border-rule pb-14 pt-16 md:pt-24">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] md:gap-16">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <PageTitle>{title}</PageTitle>
        </div>
        <div className="md:pt-14">
          {lead ? <Lead>{lead}</Lead> : null}
          {aside}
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
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <h2 className="font-heading text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.04em]">
            {title}
          </h2>
          {kicker ? <p className="eyebrow">{kicker}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.75] text-muted-foreground">
      {children}
    </div>
  );
}
