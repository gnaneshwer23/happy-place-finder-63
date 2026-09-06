import { createFileRoute, Link } from "@tanstack/react-router";
import { site, audiences, narrative, focusAreas } from "@/data/site";
import { proofStrip } from "@/data/evidence";
import { flagships } from "@/data/work";
import { thinking } from "@/data/thinking";
import { systems } from "@/data/systems";
import Media from "@/components/site/Media";
import { Credentials } from "@/components/site/Page";
import { personSchema, organizationSchema } from "@/lib/schema";
import heroPortrait from "@/assets/family-cricket.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.defaultTitle },
      { name: "description", content: site.defaultDescription },
      { property: "og:title", content: site.defaultTitle },
      { property: "og:description", content: site.defaultDescription },
      { name: "twitter:title", content: site.defaultTitle },
      { name: "twitter:description", content: site.defaultDescription },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/home.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Gnaneshwer Jadav — AI Product & Programme Leader illustration" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/home.jpg" },
      { name: "twitter:image:alt", content: "Gnaneshwer Jadav — AI Product & Programme Leader illustration" },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(personSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationSchema),
      },
    ],
  }),
  component: Home,
});

const statusLabel: Record<string, string> = {
  SHIPPED: "Live",
  PILOT: "Pilot",
  IN_DEVELOPMENT: "In development",
  LIBRARY: "Library",
};

function Home() {
  return (
    <main>
      {/* Masthead — oversized greeting over a ghost wordmark */}
      <section className="relative overflow-hidden border-b border-rule">
        <span
          aria-hidden
          className="ghost-word absolute inset-x-0 top-[30%] text-center text-[19vw]"
        >
          PORTFOLIO
        </span>

        <div className="wrap relative pb-16 pt-10 md:pb-24 md:pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span>{site.role}</span>
            <span>{site.location}</span>
          </div>

          <div className="relative mt-12 md:mt-16">
            <span
              className="absolute -left-2 top-16 hidden text-[11px] uppercase tracking-[0.24em] text-muted-foreground lg:block"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              {site.role}
            </span>

            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 lg:pl-16">
              <div>
                <p className="eyebrow">Available for select advisory &amp; product work · {site.location}</p>

                <h1 className="mt-6 t-display">
                  <span className="sr-only">{site.name} — {site.role}. </span>
                  <span aria-hidden>Hello</span>
                </h1>
                <Credentials items={site.credentials} />
                <p className="mt-6 max-w-xl t-lead">
                  — It's {site.navName}. {site.hero}
                </p>

                <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
                  <div className="flex flex-wrap content-start gap-3">
                    <Link
                      to="/work"
                      className="inline-flex h-11 items-center bg-foreground px-6 text-[13px] font-medium uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90"
                    >
                      See the work
                    </Link>
                    <a
                      href={site.bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center border border-foreground px-6 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors hover:bg-foreground hover:text-background"
                    >
                      Book a call ↗
                    </a>
                  </div>

                  <div className="md:border-l md:border-rule md:pl-10">
                    <p className="text-[1.0625rem] leading-[1.7] text-muted-foreground">
                      {site.tagline}
                    </p>
                    <dl className="mt-8 space-y-4">
                      {narrative.map((n) => (
                        <div key={n.id} className="flex gap-4 border-t border-rule pt-3">
                          <dt className="w-24 shrink-0 font-heading text-[12px] uppercase tracking-[0.14em] text-foreground">
                            {n.label}
                          </dt>
                          <dd className="text-sm leading-relaxed text-muted-foreground">{n.detail}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              <figure className="relative self-start">
                <Media
                  media={{
                    src: heroPortrait,
                    alt: "Coloured-pencil illustration of Gnaneshwer kneeling beside his child, who is holding a cricket bat, with family photos and toys behind them",
                    width: 1086,
                    height: 1448,
                  }}
                  ratio="3 / 4"
                  sizes="(max-width: 1023px) 100vw, 24rem"
                  priority
                  className="border border-rule"
                />
                <figcaption className="mt-3 flex items-baseline justify-between text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span>Off duty — family &amp; cricket</span>
                  <span>LDN</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-14 flex items-center justify-between border-t border-rule pt-4 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>Scroll down ↓</span>
            <span>2026</span>
          </div>
        </div>
      </section>


      {/* Proof strip */}
      <section className="border-b border-rule bg-secondary/60">
        <div className="wrap grid gap-px py-10 sm:grid-cols-2 lg:grid-cols-5">
          {proofStrip.map((item) => (
            <div key={item.label} className="px-1 py-3">
              <p className="font-heading text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium tracking-[-0.04em]">
                {item.value}
              </p>
              <p className="mt-2 text-[13px] leading-snug text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship work */}
      <section className="wrap py-16 md:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <h2 className="t-h2">
            Three live products
          </h2>
          <Link to="/work" className="eyebrow underline-offset-4 hover:underline">
            All case studies
          </Link>
        </div>

        <ol>
          {flagships.map((item, i) => (
            <li key={item.slug} className="row-hover border-b border-rule px-2 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[5rem_minmax(0,1.2fr)_minmax(0,1fr)] md:gap-10">
                <p className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} / {statusLabel[item.status]}
                </p>
                <div>
                  <h3 className="row-title block t-h2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] uppercase tracking-[0.14em] text-muted-foreground">
                    {item.category}
                  </p>
                </div>
                <div>
                  <p className="text-[15px] leading-[1.7] text-muted-foreground">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-4 text-[13px]">
                    <Link
                      to="/work/$slug"
                      params={{ slug: item.slug }}
                      className="font-medium underline underline-offset-4"
                    >
                      Read the case
                    </Link>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground underline-offset-4 hover:underline"
                      >
                        Visit live site
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Systems */}
      <section className="wrap pb-16 md:pb-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <h2 className="t-h2">
            How the work is built
          </h2>
          <Link to="/systems" className="eyebrow underline-offset-4 hover:underline">
            All systems
          </Link>
        </div>
        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {systems.slice(0, 3).map((s) => (
            <article key={s.number} className="border-b border-rule py-8 pr-8">
              <p className="eyebrow">{s.number} · {s.dek}</p>
              <h3 className="mt-3 t-h3">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Focus + audiences */}
      <section className="wrap grid gap-14 pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:pb-24">
        <div>
          <h2 className="border-b border-rule pb-4 font-heading text-xl font-medium tracking-[-0.03em]">
            Focus areas
          </h2>
          <div className="mt-6 space-y-8">
            {focusAreas.map((area) => (
              <div key={area.title}>
                <p className="font-heading text-[13px] uppercase tracking-[0.14em]">{area.title}</p>
                <ul className="mt-2 space-y-1 text-[15px] leading-[1.7] text-muted-foreground">
                  {area.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="border-b border-rule pb-4 font-heading text-xl font-medium tracking-[-0.03em]">
            If you are…
          </h2>
          <dl className="mt-6 space-y-6">
            {audiences.map((a) => (
              <div key={a.id} className="border-t border-rule pt-4 first:border-t-0 first:pt-0">
                <dt className="font-heading text-[13px] uppercase tracking-[0.14em]">{a.label}</dt>
                <dd className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">{a.line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Writing */}
      <section className="wrap pb-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <h2 className="t-h2">
            Writing
          </h2>
          <Link to="/think" className="eyebrow underline-offset-4 hover:underline">
            All notes
          </Link>
        </div>
        <ul>
          {thinking.slice(0, 3).map((piece) => (
            <li key={piece.slug} className="row-hover border-b border-rule px-2 py-6">
              <Link
                to="/think/$slug"
                params={{ slug: piece.slug }}
                className="grid gap-3 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-10"
              >
                <span className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">
                  {piece.date}
                </span>
                <span>
                  <span className="row-title block t-h3">{piece.title}</span>
                  <span className="mt-1 block text-[15px] leading-[1.7] text-muted-foreground">
                    {piece.dek}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
