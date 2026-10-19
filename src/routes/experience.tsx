import { createFileRoute, Link } from "@tanstack/react-router";
import { experience } from "@/data/experience";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — roles, ventures and the products beneath them" },
      {
        name: "description",
        content:
          "Reverse-chronological roles across HealthTech ventures, consulting and teaching, with the products that sat under each one.",
      },
      { property: "og:title", content: "Experience — roles and ventures" },
      { property: "og:description", content: "Roles across HealthTech ventures, consulting and teaching." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Experience — roles and ventures" },
      { name: "twitter:description", content: "Roles across HealthTech ventures, consulting and teaching." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/experience.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Experience across ventures and consulting" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/experience.jpg" },
      { name: "twitter:image:alt", content: "Experience across ventures and consulting" },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/experience" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/experience" }],
  }),
  component: Experience,
});

function Experience() {
  return (
    <main>
      <PageHeader
        eyebrow="Experience"
        title="Roles, and what was actually built inside them."
        lead="Dates and titles are taken from published sources. Where a source conflicts, the conservative version is used and the source is named."
      />
      <Section>
        <ol>
          {experience.map((role) => (
            <li key={role.organisation + role.period} className="grid gap-6 border-t border-rule py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
              <div>
                <h2 className="font-heading text-[clamp(1.4rem,2.6vw,2rem)] font-medium tracking-[-0.04em]">
                  {role.organisation}
                </h2>
                <p className="mt-2 text-[15px] text-foreground">{role.role}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  {role.period} · {role.place}
                </p>
              </div>
              <div>
                <p className="max-w-[62ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">{role.summary}</p>
                {role.products?.length ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {role.products.map((p) => (
                      <li key={p.slug}>
                        <Link
                          to="/work/$slug"
                          params={{ slug: p.slug }}
                          className="inline-flex border border-rule px-3 py-1 text-[12px] tracking-[0.04em] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {role.note ? <p className="mt-4 text-[13px] leading-[1.6] text-muted-foreground">{role.note}</p> : null}
                <p className="mt-3 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  Source: {role.source}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
