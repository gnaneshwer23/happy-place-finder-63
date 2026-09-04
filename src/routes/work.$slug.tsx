import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { work } from "@/data/work";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const item = work.find((w) => w.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Case study not found" }, { name: "robots", content: "noindex" }] };
    }
    const { item } = loaderData;
    const title = `${item.title} — ${item.category} case study`;
    return {
      meta: [
        { title },
        { name: "description", content: item.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: item.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/work/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/work/${params.slug}` }],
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
      <header className="wrap border-b border-rule pb-12 pt-16 md:pt-24">
        <p className="eyebrow">
          {item.number} · {item.category} · {statusLabel[item.status]}
        </p>
        <h1 className="mt-5 font-heading text-[clamp(2.2rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          {item.title}
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <p className="text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.6] text-muted-foreground">
            {item.summary}
          </p>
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
      </header>

      <div className="wrap py-14">
        <ol className="space-y-12">
          {spine.map((block, i) => (
            <li key={block.label} className="grid gap-4 border-t border-rule pt-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12">
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {block.label}
              </p>
              <p className="max-w-[62ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">{block.body}</p>
            </li>
          ))}
        </ol>

        {item.sections?.length ? (
          <div className="mt-16 space-y-12">
            {item.sections.map((s) => (
              <section key={s.heading} className="grid gap-4 border-t border-rule pt-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12">
                <h2 className="eyebrow">{s.heading}</h2>
                <p className="max-w-[62ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">{s.body}</p>
              </section>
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
