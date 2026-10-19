import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { resume } from "@/data/resume";
import { timeline } from "@/data/timeline";
import { personSchema } from "@/lib/schema";
import { PageHeader, Section, Prose } from "@/components/site/Page";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dr Gnaneshwer Jadav — scientist to educator" },
      {
        name: "description",
        content:
          "The dated arc: pharmacy and immunology, then 0→1 product, teaching, and independent programme work in London.",
      },
      { property: "og:title", content: "About Dr Gnaneshwer Jadav" },
      { property: "og:description", content: "Scientist → builder → product leader → entrepreneur → educator." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Dr Gnaneshwer Jadav" },
      { name: "twitter:description", content: "Scientist → builder → product leader → entrepreneur → educator." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/about.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "About Dr Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/about.jpg" },
      { name: "twitter:image:alt", content: "About Dr Gnaneshwer Jadav" },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/about" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: About,
});

const jump = [
  { to: "/cv", label: "Web CV" },
  { to: "/experience", label: "Experience" },
  { to: "/education", label: "Education" },
  { to: "/research", label: "Research" },
  { to: "/patent", label: "Patent" },
  { to: "/skills", label: "Skills" },
] as const;

function About() {
  return (
    <main>
      <PageHeader
        eyebrow="About"
        title="The dated arc, not the homepage pitch."
        lead="Roles, years, and places live here. Positioning stays on Home. The sourced CV is a quiet route, not the first thing on the site."
        credentials={site.credentials}
      />

      <Section>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-20">
          <Prose>
            <p>{resume.about}</p>
            <p>
              Pharmacy, medical biotechnology, immunology, then a healthcare MBA — and then 0→1 product work and
              science teaching. The through-line is a habit: name the decision, name the constraint, and build the
              smallest thing that would change the answer.
            </p>
            <p>
              His son’s portfolio is{" "}
              <a href={site.family.href} target="_blank" rel="noreferrer">{site.family.name}</a>.
            </p>
          </Prose>
          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a className="underline underline-offset-4" href={site.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="underline underline-offset-4" href={site.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="The arc" kicker="Scientist → educator">
        <ol>
          {timeline.map((entry) => (
            <li
              key={entry.year + entry.title}
              className="grid gap-3 border-t border-rule py-7 md:grid-cols-[8rem_10rem_minmax(0,1fr)] md:gap-10"
            >
              <span className="index-num">{entry.year}</span>
              <span>
                <span className="block font-heading text-base font-medium tracking-[-0.03em]">{entry.title}</span>
                <span className="mt-1 block text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  {entry.phase}
                </span>
              </span>
              <span className="text-[15px] leading-[1.7] text-muted-foreground">
                {entry.body}
                <span className="mt-1 block text-[13px] text-muted-foreground">{entry.place}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Record">
        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {jump.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="border-t border-rule py-6 font-heading text-lg tracking-[-0.03em] transition-colors hover:text-gold-ink"
            >
              {item.label} →
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
