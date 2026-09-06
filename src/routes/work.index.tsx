import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { work, workDomains, type WorkDomain } from "@/data/work";
import { PageHeader } from "@/components/site/Page";
import Reveal from "@/components/site/Reveal";
import Media from "@/components/site/Media";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — case studies in regulated AI product | Gnaneshwer Jadav" },
      {
        name: "description",
        content:
          "Case studies across HealthTech, EdTech, delivery and regulatory AI: problem, approach, system, outcome — with claims labelled.",
      },
      { property: "og:title", content: "Work — case studies in regulated AI product" },
      { property: "og:description", content: "HealthTech, EdTech, delivery and regulatory AI case studies." },
      { name: "twitter:title", content: "Work — case studies in regulated AI product" },
      { name: "twitter:description", content: "HealthTech, EdTech, delivery and regulatory AI case studies." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/work.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Case studies in regulated AI product work" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/work.jpg" },
      { name: "twitter:image:alt", content: "Case studies in regulated AI product work" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/work" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Work — case studies in regulated AI product" },
      {
        name: "twitter:description",
        content: "HealthTech, EdTech, delivery and regulatory AI case studies, each with problem, approach, system and outcome.",
      },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/work" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Case studies",
          itemListElement: work.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.title,
            url: `/work/${item.slug}`,
          })),
        }),
      },
    ],
  }),
  component: WorkIndex,
});

const statusLabel: Record<string, string> = {
  SHIPPED: "Live",
  PILOT: "Pilot",
  IN_DEVELOPMENT: "In development",
  LIBRARY: "Library",
};

function WorkIndex() {
  const [filter, setFilter] = useState<WorkDomain | "All">("All");
  const items = filter === "All" ? work : work.filter((w) => w.domain === filter);

  return (
    <main>
      <PageHeader
        eyebrow="Work"
        title="Products that had to survive contact with regulation."
        lead="Every entry follows the same spine — problem, approach, system, outcome. Measured claims are sourced; targets stay labelled as targets."
        ghost="WORK"
      />

      <div className="wrap flex flex-wrap gap-2 py-8">
        {workDomains.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setFilter(d)}
            className={`h-9 border px-4 text-[12px] uppercase tracking-[0.12em] transition-colors ${
              filter === d
                ? "border-foreground bg-foreground text-background"
                : "border-rule text-muted-foreground hover:text-foreground"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <ol className="wrap pb-10">
        {items.map((item, i) => (
          <Reveal as="li" key={item.slug} index={i} className="border-t border-rule row-hover">
            <Link
              to="/work/$slug"
              params={{ slug: item.slug }}
              className="grid gap-5 px-2 py-10 md:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1.2fr)_11rem] md:gap-10"
            >
              <span className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">
                {item.number}
              </span>
              <span>
                <span className="row-title block t-h2">{item.title}</span>
                <span className="mt-2 block t-caption">
                  {item.category} · {statusLabel[item.status]}
                </span>
              </span>
              <span className="text-[15px] leading-[1.7] text-muted-foreground">
                {item.cover ? (
                  <span className="row-media mb-4 block md:hidden">
                    <Media
                      media={item.cover}
                      ratio="16 / 9"
                      sizes="(max-width: 767px) 100vw, 40vw"
                      priority={i === 0}
                    />
                  </span>
                ) : null}
                {item.summary}
                <span className="row-arrow mt-3 block t-caption text-foreground">Read the case ↗</span>
              </span>
              {item.cover ? (
                <span className="row-media hidden self-start md:block">
                  <Media
                    media={item.cover}
                    ratio="16 / 10"
                    sizes="11rem"
                    priority={i === 0}
                  />
                </span>
              ) : null}
            </Link>
          </Reveal>
        ))}
      </ol>
    </main>
  );
}
