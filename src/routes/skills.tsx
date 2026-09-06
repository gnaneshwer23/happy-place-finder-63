import { createFileRoute } from "@tanstack/react-router";
import { skillMatrix, skillGroups, skillsProvenance } from "@/data/skills";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — capabilities and practised techniques" },
      {
        name: "description",
        content:
          "Product, programme, AI and clinical capabilities, plus the techniques actually practised in build work. Listed, never scored.",
      },
      { property: "og:title", content: "Skills — capabilities and practised techniques" },
      { property: "og:description", content: "Listed capabilities and practised techniques. No progress bars." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Skills — capabilities and practised techniques" },
      { name: "twitter:description", content: "Listed capabilities and practised techniques. No progress bars." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/skills.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Capabilities and practised techniques" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/skills.jpg" },
      { name: "twitter:image:alt", content: "Capabilities and practised techniques" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/skills" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/skills" }],
  }),
  component: Skills,
});

function Skills() {
  return (
    <main>
      <PageHeader
        eyebrow="Skills"
        title="Listed, not scored."
        lead="Progress bars are a design decision that flatters the owner. These are capability names and the techniques behind them."
      />
      <Section title="Core capabilities">
        <ul className="flex flex-wrap gap-2">
          {skillMatrix.map((skill) => (
            <li key={skill} className="border border-rule px-3 py-1.5 text-[13px] text-muted-foreground">
              {skill}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Practised techniques">
        <div className="grid gap-px md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="border-t border-rule py-8 md:pr-12">
              <h3 className="font-heading text-base uppercase tracking-[0.1em]">{group.title}</h3>
              <ul className="mt-3 space-y-1.5 text-[15px] leading-[1.7] text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[62ch] text-[13px] leading-relaxed text-muted-foreground/80">{skillsProvenance}</p>
      </Section>
    </main>
  );
}
