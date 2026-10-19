import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { flagships, library, work, workDomains, type WorkDomain } from "@/data/work";
import { PageHeader } from "@/components/site/Page";
import Reveal from "@/components/site/Reveal";
import Media from "@/components/site/Media";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — case studies in regulated AI product" },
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

function WorkRow({
  item,
  i,
  featured,
}: {
  item: (typeof work)[number];
  i: number;
  featured?: boolean;
}) {
  return (
    <Reveal as="li" index={i} className="border-t border-rule row-hover">
      <Link
        to="/work/$slug"
        params={{ slug: item.slug }}
        className="grid gap-5 px-2 py-10 md:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1.2fr)_11rem] md:gap-10"
      >
        <span className="index-num">{item.number}</span>
        <span>
          <span className="row-title block t-h2">{item.title}</span>
          <span className="mt-2 flex flex-wrap items-center gap-2 t-caption">
            {item.category}
            <Badge
              variant="outline"
              className="rounded-none border-rule font-heading text-[10px] font-medium uppercase tracking-[0.12em]"
            >
              {statusLabel[item.status]}
            </Badge>
          </span>
        </span>
        <span className="text-[15px] leading-[1.7] text-muted-foreground">
          {item.cover && !featured ? (
            <span className="row-media mb-4 block md:hidden">
              <Media media={item.cover} ratio="16 / 9" sizes="(max-width: 767px) 100vw, 40vw" priority={i === 0} />
            </span>
          ) : null}
          {item.summary}
          <span className="row-arrow mt-3 block t-caption text-foreground">Read the case ↗</span>
        </span>
        {item.cover ? (
          <span className="row-media hidden self-start md:block">
            <Media media={item.cover} ratio="16 / 10" sizes="11rem" priority={i === 0} />
          </span>
        ) : null}
      </Link>
    </Reveal>
  );
}

function WorkIndex() {
  const [filter, setFilter] = useState<WorkDomain | "All">("All");
  const filtered = filter === "All" ? null : work.filter((w) => w.domain === filter);

  return (
    <main>
      <PageHeader
        eyebrow="Work"
        title="Products that had to survive contact with regulation."
        lead="Every entry follows the same spine — problem, approach, system, outcome. Measured claims are sourced; targets stay labelled as targets."
        ghost="WORK"
        aside={
          <p className="mt-6 text-sm">
            <Link to="/projects" className="underline underline-offset-4">
              See live projects →
            </Link>
          </p>
        }
      />

      <div className="wrap flex flex-wrap gap-2 py-10">
        {workDomains.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setFilter(d)}
            className={`h-11 min-w-11 rounded-[var(--radius)] border px-4 text-[12px] uppercase tracking-[0.12em] transition-colors ${
              filter === d
                ? "border-foreground bg-foreground text-background"
                : "border-rule text-muted-foreground hover:border-foreground hover:text-foreground"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {filtered ? (
        <ol className="wrap pb-10">
          {filtered.map((item, i) => (
            <WorkRow key={item.slug} item={item} i={i} />
          ))}
        </ol>
      ) : (
        <>
          <section className="wrap">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
              <h2 className="t-h2">Featured</h2>
              <p className="eyebrow">Three cases</p>
            </div>
            <ol>
              {flagships.map((item, i) => (
                <WorkRow key={item.slug} item={item} i={i} featured />
              ))}
            </ol>
          </section>

          <section className="wrap pb-10 pt-10">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
              <h2 className="t-h2">Lab &amp; library</h2>
              <p className="eyebrow">Status labelled</p>
            </div>
            <ol>
              {library.map((item, i) => (
                <WorkRow key={item.slug} item={item} i={i} />
              ))}
            </ol>
          </section>
        </>
      )}
    </main>
  );
}
