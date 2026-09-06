import { createFileRoute, Link } from "@tanstack/react-router";
import { flagships, library } from "@/data/work";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — three live products, one quiet library" },
      {
        name: "description",
        content:
          "Fluent Institute, DeliverX and Aksh Health are the live products. Everything else sits in a labelled library.",
      },
      { property: "og:title", content: "Projects — three live products" },
      { property: "og:description", content: "Fluent Institute, DeliverX and Aksh Health, plus the library." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Projects — three live products" },
      { name: "twitter:description", content: "Fluent Institute, DeliverX and Aksh Health, plus the library." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/projects.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Live products by Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/projects.jpg" },
      { name: "twitter:image:alt", content: "Live products by Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/projects" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/projects" }],
  }),
  component: Projects,
});

function Projects() {
  return (
    <main>
      <PageHeader
        eyebrow="Projects"
        title="Three live products. The rest is a library."
        lead="Each flagship has a live link and a case study. Library work is nested under roles rather than dressed up as a launch."
      />

      <Section>
        <ol>
          {flagships.map((item, i) => (
            <li key={item.slug} className="border-t border-rule py-12">
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {item.category}
              </p>
              <h2 className="mt-4 font-heading text-[clamp(1.8rem,4vw,3rem)] font-medium tracking-[-0.045em]">
                {item.title}
              </h2>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">{item.summary}</p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <Link to="/work/$slug" params={{ slug: item.slug }} className="underline underline-offset-4">
                  Case study
                </Link>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className="text-muted-foreground underline-offset-4 hover:underline">
                    Visit live site
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Library" kicker="Nested under roles">
        <ul>
          {library.map((item) => (
            <li key={item.slug} className="flex flex-wrap items-baseline justify-between gap-4 border-t border-rule py-5">
              <Link to="/work/$slug" params={{ slug: item.slug }} className="font-heading text-base tracking-[-0.02em] underline-offset-4 hover:underline">
                {item.title}
              </Link>
              <span className="text-[12px] uppercase tracking-[0.14em] text-muted-foreground">{item.category}</span>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
