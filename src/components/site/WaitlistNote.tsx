import type { ReactNode } from "react";
import { site } from "@/data/site";

export default function WaitlistNote({
  subject,
  children,
}: {
  subject: string;
  children: ReactNode;
}) {
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <div className="rounded-[var(--radius)] border border-rule bg-wash/40 p-6 sm:p-8">
      <p className="eyebrow">Waitlist</p>
      <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-muted-foreground">{children}</p>
      <a
        href={href}
        className="cta mt-6 rounded-[var(--radius)] border border-foreground bg-transparent text-foreground transition-colors hover:bg-foreground hover:text-background"
      >
        Email to join
      </a>
    </div>
  );
}
