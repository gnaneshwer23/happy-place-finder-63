import { createFileRoute, Link } from "@tanstack/react-router";
import { learn } from "@/data/learn";
import { PageHeader, Section } from "@/components/site/Page";
import WaitlistNote from "@/components/site/WaitlistNote";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Learn — a forthcoming DrJadav course" },
      {
        name: "description",
        content:
          "A course is coming: science, healthcare tech, AI, product, project, entrepreneurship. Waitlist only — no price, date, or LMS yet.",
      },
      { property: "og:title", content: "Learn — a forthcoming DrJadav course" },
      {
        property: "og:description",
        content: "Waitlist for a course that is not live. Terrain, not a syllabus.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Learn — a forthcoming DrJadav course" },
      { name: "twitter:description", content: "Waitlist for a course that is not live. Terrain, not a syllabus." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/learn.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Learn with Dr Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/learn.jpg" },
      { name: "twitter:image:alt", content: "Learn with Dr Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/learn" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/learn" }],
  }),
  component: Learn,
});

function Learn() {
  return (
    <main>
      <PageHeader
        eyebrow="Learn"
        title={learn.headline}
        lead={learn.lead}
        ghost="LEARN"
        aside={
          <Badge variant="outline" className="mt-6 rounded-none border-gold/60 uppercase tracking-[0.14em]">
            {learn.statusLabel}
          </Badge>
        }
      />

      <Section title="Pedagogue loop" kicker="TARGET direction">
        <ol className="grid grid-cols-2 gap-px md:grid-cols-4">
          {learn.loop.map((step, i) => (
            <li key={step.id} className="border-t border-rule py-8 md:pr-6">
              <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 font-heading text-xl tracking-[-0.03em]">{step.label}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[62ch] text-[14px] text-muted-foreground">
          This is a teaching loop, not a published syllabus. Modules, dates, and prices do not exist here yet.
        </p>
      </Section>

      <Section title="Terrain" kicker="Not a syllabus">
        <ol className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {learn.terrain.map((item, i) => (
            <li key={item.title} className="border-t border-rule py-8 md:pr-8">
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {item.title}
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={learn.practice.heading} kicker={learn.practice.kicker}>
        <p className="max-w-[62ch] text-[15px] leading-[1.7] text-muted-foreground">{learn.practice.line}</p>
        <ol className="mt-10 grid gap-px sm:grid-cols-2">
          {learn.practice.items.map((item, i) => (
            <li key={item.href} className="border-t border-rule py-8 md:pr-8">
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {item.title}
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">{item.kicker}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block break-all text-[15px] underline underline-offset-4"
              >
                {item.href}
              </a>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <WaitlistNote subject={learn.waitlistSubject}>
          Email to be told when a cohort actually opens. Until then, the operating sequence is on{" "}
          <Link to="/frameworks" className="text-foreground underline underline-offset-4">
            Frameworks
          </Link>
          .
        </WaitlistNote>
        <p className="mt-10 max-w-[62ch] text-[14px] leading-[1.7] text-muted-foreground">
          <span className="font-heading uppercase tracking-[0.14em] text-foreground">{learn.teaching.label}</span>
          {" — "}
          {learn.teaching.line} {learn.teaching.note}
        </p>
      </Section>
    </main>
  );
}
