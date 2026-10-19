import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { absoluteUrl } from "@/data/site";
import { work } from "@/data/work";
import Reveal from "@/components/site/Reveal";
import Media from "@/components/site/Media";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const item = work.find((w) => w.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Case study not found" },
          { name: "description", content: "This case study is not on the site." },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { item } = loaderData;
    const title = `${item.title} — ${item.category} case study`;
    const url = absoluteUrl(`/work/${params.slug}`);
    const cover = item.cover;
    const absoluteCover = absoluteUrl(`/og/work-${params.slug}.jpg`);

    return {
      meta: [
        { title },
        { name: "description", content: item.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: item.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: item.summary },
        { property: "og:image", content: absoluteCover },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: cover?.alt ?? title },
        { name: "twitter:image", content: absoluteCover },
        { name: "twitter:image:alt", content: cover?.alt ?? title },
      ],
      links: [
        { rel: "canonical", href: url },
        ...(cover ? [{ rel: "preload", as: "image", href: cover.src, fetchPriority: "high" as const }] : []),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: item.title,
            headline: item.title,
            description: item.summary,
            about: item.category,
            url,
            creator: {
              "@type": "Person",
              name: "Dr Gnaneshwer Jadav",
              jobTitle: "AI Product & Programme Leader",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Work", item: absoluteUrl("/work") },
              { "@type": "ListItem", position: 2, name: item.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: WorkCase,
});

const statusLabel: Record<string, string> = {
  SHIPPED: "Live",
  PILOT: "Pilot",
  IN_DEVELOPMENT: "In development",
  LIBRARY: "Library",
};

function WorkCase() {
  const { item } = Route.useLoaderData();

  const spine = [
    { label: "Problem", body: item.problem },
    { label: "Approach", body: item.approach },
    { label: "System", body: item.system },
    { label: "Outcome", body: item.outcome },
  ];

  return (
    <main>
      <header className="paper-grid relative overflow-hidden border-b border-rule">
        <span aria-hidden className="ghost-word absolute inset-x-0 top-[46%] text-center text-[19vw]">
          CASE
        </span>
        <div className="wrap relative pb-12 pt-14 md:pt-20">
        <p className="eyebrow">
          {item.number} · {item.category} · {statusLabel[item.status]}
        </p>
        <h1 className="mt-5 t-h1">{item.title}</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <p className="t-lead text-muted-foreground">{item.summary}</p>
          <dl className="space-y-3 text-sm">
            <div className="flex gap-4 border-t border-rule pt-3">
              <dt className="w-20 shrink-0 eyebrow">Role</dt>
              <dd className="text-muted-foreground">{item.role}</dd>
            </div>
            <div className="flex gap-4 border-t border-rule pt-3">
              <dt className="w-20 shrink-0 eyebrow">Domain</dt>
              <dd className="text-muted-foreground">{item.domain}</dd>
            </div>
            {item.href ? (
              <div className="flex gap-4 border-t border-rule pt-3">
                <dt className="w-20 shrink-0 eyebrow">Live</dt>
                <dd>
                  <a href={item.href} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                    Visit site
                  </a>
                </dd>
              </div>
            ) : null}
            {item.related ? (
              <div className="flex gap-4 border-t border-rule pt-3">
                <dt className="w-20 shrink-0 eyebrow">Related</dt>
                <dd>
                  <a
                    href={item.related.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    {item.related.label}
                  </a>
                </dd>
              </div>
            ) : null}
            {item.github ? (
              <div className="flex gap-4 border-t border-rule pt-3">
                <dt className="w-20 shrink-0 eyebrow">Code</dt>
                <dd>
                  <a href={item.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                    GitHub
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
        {item.cover ? (
          <div className="row-media mt-10">
            <Media
              media={item.cover}
              ratio="16 / 9"
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 90vw, 1100px"
              priority
            />
          </div>
        ) : null}
        {item.badges.length ? (
          <ul className="mt-8 flex flex-wrap gap-2">
            {item.badges.map((b) => (
              <li
                key={b.label}
                className="border border-rule px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                {b.kind} · {b.label}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-10 flex items-center justify-between border-t border-rule pt-4 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Scroll down ↓</span>
          <span>{item.domain}</span>
        </div>
        </div>
      </header>

      <div className="wrap py-14">
        <ol className="space-y-12">
          {spine.map((block, i) => (
            <Reveal as="li" key={block.label} index={i} className="grid gap-4 border-t border-rule pt-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12">
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {block.label}
              </p>
              <p className="max-w-[62ch] t-body text-muted-foreground">{block.body}</p>
            </Reveal>
          ))}
        </ol>

        {item.sections?.length ? (
          <div className="mt-16 space-y-12">
            {item.sections.map((s, i) => (
              <Reveal as="section" key={s.heading} index={i} className="grid gap-4 border-t border-rule pt-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12">
                <h2 className="eyebrow">{s.heading}</h2>
                <p className="max-w-[62ch] t-body text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </div>
        ) : null}

        {item.note ? (
          <p className="mt-14 max-w-[62ch] border-l-2 border-accent pl-5 text-[15px] leading-[1.7] text-muted-foreground">
            {item.note}
          </p>
        ) : null}

        <div className="mt-16 flex flex-wrap gap-5 border-t border-rule pt-8 text-sm">
          <Link to="/work" className="underline underline-offset-4">
            All work
          </Link>
          <Link to="/contact" className="text-muted-foreground underline-offset-4 hover:underline">
            Talk about a similar problem
          </Link>
        </div>
      </div>
    </main>
  );
}
