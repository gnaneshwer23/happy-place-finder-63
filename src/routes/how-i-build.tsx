import { createFileRoute } from "@tanstack/react-router";
import { howIBuild } from "@/data/systems";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/how-i-build")({
  head: () => ({
    meta: [
      { title: "How I build — constraint first, human on the hook" },
      {
        name: "description",
        content:
          "Four working rules: start in the constraint, decide then make one artefact, keep a human accountable, measure only what you can defend.",
      },
      { property: "og:title", content: "How I build" },
      { property: "og:description", content: "Four working rules for regulated AI product delivery." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "How I build" },
      { name: "twitter:description", content: "Four working rules for regulated AI product delivery." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/how-i-build.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "How Gnaneshwer Jadav builds product" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/how-i-build.jpg" },
      { name: "twitter:image:alt", content: "How Gnaneshwer Jadav builds product" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/how-i-build" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/how-i-build" }],
  }),
  component: HowIBuild,
});

function HowIBuild() {
  return (
    <main>
      <PageHeader
        eyebrow="Method"
        title="How I build."
        lead="AI made execution cheap. It did not make deciding easy. These four rules are what keeps the speed honest."
      />
      <Section>
        <ol className="grid gap-px md:grid-cols-2">
          {howIBuild.map((item, i) => (
            <li key={item.title} className="border-t border-rule py-10 md:pr-12">
              <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 font-heading text-[clamp(1.3rem,2.2vw,1.8rem)] font-medium tracking-[-0.04em]">
                {item.title}
              </h2>
              <p className="mt-3 max-w-[52ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
