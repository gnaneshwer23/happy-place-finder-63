import { createFileRoute } from "@tanstack/react-router";
import { now } from "@/data/now";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/now")({
  head: () => ({
    meta: [
      { title: "Now — what is being built, shipped and deliberately not done" },
      {
        name: "description",
        content: "A current snapshot: what is in development, what is shipping, what is being written, and what is out of scope.",
      },
      { property: "og:title", content: "Now — current focus" },
      { property: "og:description", content: "What is being built, shipped, written and deliberately not done." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Now — current focus" },
      { name: "twitter:description", content: "What is being built, shipped, written and deliberately not done." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/now.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "What Gnaneshwer Jadav is working on now" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/now.jpg" },
      { name: "twitter:image:alt", content: "What Gnaneshwer Jadav is working on now" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/now" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/now" }],
  }),
  component: Now,
});

function Now() {
  return (
    <main>
      <PageHeader
        eyebrow="Now"
        title="Current focus, including what I am not doing."
        lead="A live snapshot rather than a highlight reel. The 'not doing' column is the one that keeps the rest honest."
      />
      <Section>
        <div className="grid gap-px md:grid-cols-2">
          {now.map((block, i) => (
            <div key={block.label} className="border-t border-rule py-9 md:pr-12">
              <p className="index-num">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 font-heading text-base uppercase tracking-[0.12em]">{block.label}</h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-[1.75] text-muted-foreground">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
