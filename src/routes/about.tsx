import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { resume } from "@/data/resume";
import { timeline } from "@/data/timeline";
import { personSchema } from "@/lib/schema";
import { PageHeader, Section, Prose } from "@/components/site/Page";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dr Gnaneshwer Jadav — scientist turned product leader" },
      {
        name: "description",
        content:
          "Pharmacy, medical biotechnology, an immunology PhD and a healthcare MBA — then 0→1 AI product work in London.",
      },
      { property: "og:title", content: "About Dr Gnaneshwer Jadav" },
      { property: "og:description", content: "From immunology labs to regulated digital platforms." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Dr Gnaneshwer Jadav" },
      { name: "twitter:description", content: "From immunology labs to regulated digital platforms." },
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
  { to: "/experience", label: "Experience" },
  { to: "/education", label: "Education" },
  { to: "/skills", label: "Skills" },
  { to: "/research", label: "Research" },
  { to: "/patent", label: "Patent" },
  { to: "/cv", label: "Web CV" },
] as const;

function About() {
  return (
    <main>
      <PageHeader
        eyebrow="About"
        title="A scientist who learned to ship."
        lead={`${site.role}. ${site.hero} Based in ${site.location}.`}
        credentials={site.credentials}
      />

      <Section>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-20">
          <Prose>
            <p>{resume.about}</p>
            <p>
              Pharmacy, medical biotechnology, immunology, then a healthcare MBA — and then 0→1 product work.
              The through-line is not a job title. It is a habit: name the decision, name the constraint, and
              build the smallest thing that would change the answer.
            </p>
            <p>{site.tagline}</p>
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

      <Section title="The arc" kicker="Science → product">
        <ol className="grid gap-px">
          {timeline.map((entry) => (
            <li key={entry.year + entry.title} className="grid gap-3 border-t border-rule py-7 md:grid-cols-[8rem_10rem_minmax(0,1fr)] md:gap-10">
              <span className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">{entry.year}</span>
              <span>
                <span className="block font-heading text-base font-medium tracking-[-0.03em]">{entry.title}</span>
                <span className="mt-1 block text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  {entry.phase}
                </span>
              </span>
              <span className="text-[15px] leading-[1.7] text-muted-foreground">
                {entry.body}
                <span className="mt-1 block text-[13px] text-muted-foreground/80">{entry.place}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Go deeper">
        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {jump.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="border-t border-rule py-6 font-heading text-lg tracking-[-0.03em] transition-colors hover:text-accent"
            >
              {item.label} →
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
