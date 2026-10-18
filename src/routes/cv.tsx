import { createFileRoute, Link } from "@tanstack/react-router";
import { resume } from "@/data/resume";
import { site } from "@/data/site";
import { personSchema } from "@/lib/schema";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "Web CV — Dr Gnaneshwer Jadav, AI product & programme leader" },
      {
        name: "description",
        content:
          "A sourced web CV: headline, current focus, roles, education, focus areas and selected work, with provenance notes.",
      },
      { property: "og:title", content: "Web CV — Dr Gnaneshwer Jadav" },
      { property: "og:description", content: "Sourced roles, education and selected work." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Web CV — Dr Gnaneshwer Jadav" },
      { name: "twitter:description", content: "Sourced roles, education and selected work." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/cv.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Web CV of Dr Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/cv.jpg" },
      { name: "twitter:image:alt", content: "Web CV of Dr Gnaneshwer Jadav" },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/cv" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/cv" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Cv,
});

function Cv() {
  return (
    <main>
      <PageHeader eyebrow="Web CV" title={site.name} lead={resume.headline} credentials={site.credentials} />

      <Section title="Current">
        <div className="grid gap-4 border-t border-rule py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
          <div>
            <p className="font-heading text-lg tracking-[-0.03em]">{resume.current.organisation}</p>
            <p className="mt-1 text-[15px]">{resume.current.role}</p>
            <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
              {resume.current.period} · {resume.location}
            </p>
          </div>
          <p className="max-w-[62ch] text-[15px] leading-[1.75] text-muted-foreground">{resume.current.summary}</p>
        </div>
      </Section>

      <Section title="Experience">
        <ol>
          {resume.experience.map((role) => (
            <li key={role.organisation + role.period} className="grid gap-4 border-t border-rule py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
              <div>
                <p className="font-heading text-lg tracking-[-0.03em]">{role.organisation}</p>
                <p className="mt-1 text-[15px]">{role.role}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  {role.period} · {role.place}
                </p>
              </div>
              <p className="max-w-[62ch] text-[15px] leading-[1.75] text-muted-foreground">{role.summary}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Education">
        <ul>
          {resume.education.map((item) => (
            <li key={item.credential} className="grid gap-2 border-t border-rule py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
              <span className="font-heading text-base tracking-[-0.02em]">{item.credential}</span>
              <span className="text-[15px] leading-[1.7] text-muted-foreground">{item.source}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Selected work">
        <ul>
          {resume.selectedWork.map((item) => (
            <li key={item.title} className="grid gap-2 border-t border-rule py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
              <span>
                <span className="block font-heading text-base tracking-[-0.02em]">{item.title}</span>
                <span className="mt-1 block text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.category}
                </span>
              </span>
              <span className="text-[15px] leading-[1.7] text-muted-foreground">{item.summary}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-5 text-sm">
          <Link to="/work" className="underline underline-offset-4">
            Full case studies
          </Link>
          <Link to="/projects" className="text-muted-foreground underline-offset-4 hover:underline">
            Live projects
          </Link>
          <Link to="/skills" className="text-muted-foreground underline-offset-4 hover:underline">
            Skills
          </Link>
        </div>
      </Section>

      <Section title="Provenance">
        <p className="max-w-[70ch] text-[15px] leading-[1.75] text-muted-foreground">{resume.provenance}</p>
        <ul className="mt-6 max-w-[70ch] space-y-3 text-[14px] leading-[1.7] text-muted-foreground/85">
          {resume.notes.map((note) => (
            <li key={note} className="border-t border-rule pt-3">
              {note}
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
