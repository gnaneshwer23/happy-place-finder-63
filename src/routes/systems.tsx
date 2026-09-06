import { createFileRoute } from "@tanstack/react-router";
import { systems } from "@/data/systems";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/systems")({
  head: () => ({
    meta: [
      { title: "Systems — the operating patterns behind the work" },
      {
        name: "description",
        content:
          "Decide Then Build, MODI, on-prem clinical AI, delivery intelligence and simulation-first learning — the reusable patterns.",
      },
      { property: "og:title", content: "Systems — operating patterns" },
      { property: "og:description", content: "The reusable patterns behind regulated AI product work." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Systems — operating patterns" },
      { name: "twitter:description", content: "The reusable patterns behind regulated AI product work." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/systems.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Operating systems and patterns" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/systems.jpg" },
      { name: "twitter:image:alt", content: "Operating systems and patterns" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/systems" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/systems" }],
  }),
  component: Systems,
});

function Systems() {
  return (
    <main>
      <PageHeader
        eyebrow="Systems"
        title="Patterns that survive more than one product."
        lead="Five operating systems that keep showing up across HealthTech, EdTech and regulated delivery work."
      />
      <Section>
        <ol>
          {systems.map((s) => (
            <li key={s.number} className="grid gap-5 border-t border-rule py-10 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10">
              <span className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">{s.number}</span>
              <span>
                <span className="block font-heading text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium tracking-[-0.04em]">
                  {s.title}
                </span>
                <span className="mt-2 block text-[12px] uppercase tracking-[0.14em] text-muted-foreground">{s.dek}</span>
              </span>
              <span className="text-[15px] leading-[1.75] text-muted-foreground">
                {s.body}
                <a href={s.href} className="mt-3 block text-foreground underline underline-offset-4">
                  {s.hrefLabel}
                </a>
              </span>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
