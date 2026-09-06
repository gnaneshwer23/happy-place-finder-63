import { createFileRoute } from "@tanstack/react-router";
import { education } from "@/data/education";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — PhD immunology, healthcare MBA, postdoctoral research" },
      {
        name: "description",
        content:
          "Pharmacy, medical biotechnology, an immunology PhD in Verona, postdoctoral research in Sweden and a healthcare MBA at Kent.",
      },
      { property: "og:title", content: "Education — PhD, MBA and postdoctoral research" },
      { property: "og:description", content: "The academic record behind the product work." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Education — PhD, MBA and postdoctoral research" },
      { name: "twitter:description", content: "The academic record behind the product work." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/education.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Education and academic record" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/education.jpg" },
      { name: "twitter:image:alt", content: "Education and academic record" },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/education" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/education" }],
  }),
  component: Education,
});

function Education() {
  return (
    <main>
      <PageHeader
        eyebrow="Education"
        title="The academic record, kept separate from the work."
        lead="Verified dates only. Postdoctoral research sits here rather than in the employment timeline."
      />
      <Section>
        <ol>
          {education.map((item) => (
            <li key={item.credential + item.period} className="grid gap-4 border-t border-rule py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
              <div>
                <h2 className="font-heading text-[clamp(1.3rem,2.2vw,1.8rem)] font-medium tracking-[-0.04em]">
                  {item.credential}
                </h2>
                <p className="mt-1 text-[15px] text-foreground">{item.field}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.period} · {item.place}
                </p>
              </div>
              <div>
                <p className="max-w-[62ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">{item.body}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground/70">
                  Source: {item.source}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
