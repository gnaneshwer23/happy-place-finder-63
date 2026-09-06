import { createFileRoute } from "@tanstack/react-router";
import { labPractices } from "@/data/systems";
import { site } from "@/data/site";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/lab")({
  head: () => ({
    meta: [
      { title: "Lab — experiments, prototypes and learning in public" },
      {
        name: "description",
        content:
          "How AI gets used day to day: synthesis, PRDs, prototypes and agent patterns — with humans in the loop and repos labelled honestly.",
      },
      { property: "og:title", content: "Lab — experiments and prototypes" },
      { property: "og:description", content: "AI as accelerator, not oracle. Public experiments and prototypes." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Lab — experiments and prototypes" },
      { name: "twitter:description", content: "AI as accelerator, not oracle. Public experiments and prototypes." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/lab.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Lab experiments and prototypes" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/lab.jpg" },
      { name: "twitter:image:alt", content: "Lab experiments and prototypes" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/lab" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/lab" }],
  }),
  component: Lab,
});

function Lab() {
  return (
    <main>
      <PageHeader
        eyebrow="Lab"
        title="Accelerator, not oracle."
        lead="Working notes on how these tools actually get used — and the rules that do not move."
      />
      <Section>
        <ol className="grid gap-px md:grid-cols-3">
          {labPractices.map((item) => (
            <li key={item.title} className="border-t border-rule py-10 md:pr-10">
              <h2 className="font-heading text-lg font-medium tracking-[-0.03em]">{item.title}</h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-muted-foreground">
          Prototypes live on{" "}
          <a href={site.github} target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">
            GitHub
          </a>
          .
        </p>
      </Section>
    </main>
  );
}
