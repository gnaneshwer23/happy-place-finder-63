import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { work, workDomains, type WorkDomain } from "@/data/work";
import { PageHeader } from "@/components/site/Page";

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
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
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
        {items.map((item) => (
          <li key={item.slug} className="border-t border-rule py-10">
            <Link
              to="/work/$slug"
              params={{ slug: item.slug }}
              className="grid gap-5 md:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1.2fr)] md:gap-10"
            >
              <span className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">
                {item.number}
              </span>
              <span>
                <span className="block font-heading text-[clamp(1.4rem,2.6vw,2rem)] font-medium tracking-[-0.04em] underline-offset-[6px] group-hover:underline">
                  {item.title}
                </span>
                <span className="mt-2 block text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.category} · {item.domain} · {statusLabel[item.status]}
                </span>
              </span>
              <span className="text-[15px] leading-[1.7] text-muted-foreground">{item.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
