import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { thinking } from "@/data/thinking";
import Media from "@/components/site/Media";
import JourneyArc from "@/components/site/JourneyArc";
import Cta from "@/components/site/Cta";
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
      { property: "og:image:alt", content: "Gnaneshwer Jadav — Science, Healthcare, AI and Product" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/home.jpg" },
      { name: "twitter:image:alt", content: "Gnaneshwer Jadav — Science, Healthcare, AI and Product" },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(personSchema) },
      { type: "application/ld+json", children: JSON.stringify(organizationSchema) },
    ],
  }),
  component: Home,
});

const pointers = [
  {
    to: "/projects" as const,
    label: "Live projects",
    line: "Eight public URLs — Fluent, Immune Super Intelligence, Aksh, DeliverX, SimulateCareer, Rana Manor, Cricket Intelligence, Vigil-MODI.",
  },
  {
    to: "/learn" as const,
    label: "Learn",
    line: "A course is coming. Waitlist only — no syllabus, price, or start date.",
  },
  {
    to: "/books" as const,
    label: "Books",
    line: "Build Before You Scale is on Amazon UK. Nine further titles wait for a storefront.",
  },
];

function Home() {
  const quote = thinking.find((p) => p.slug === "decide-then-build") ?? thinking[0];
  const quoteTitle = quote?.title ?? "When building is cheap, the decision is the product.";
  const quoteSlug = quote?.slug ?? "decide-then-build";

  return (
    <main>
      <section className="paper-grid relative overflow-hidden border-b border-rule">
        <div aria-hidden className="hero-wash" />
        <div className="wrap relative pb-16 pt-10 md:pb-24 md:pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span>{site.location}</span>
            <span>{site.credentials}</span>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
            <div>
              <p className="eyebrow">Dr. Gnaneshwer Jadav</p>
              <h1 className="mt-5 max-w-[18ch] t-h1">{site.hero}</h1>
              <p className="mt-6 max-w-xl t-lead text-muted-foreground">{site.tagline}</p>

              <div className="mt-10 flex flex-wrap gap-3">
                <Cta to="/work">Work</Cta>
                <Cta to="/book" variant="gold">
                  Let’s Build
                </Cta>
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
                sizes="(max-width: 1023px) 100vw, 22rem"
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
      </section>

      <section className="border-b border-rule">
        <div className="wrap py-16 md:py-20">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="eyebrow">Journey in brief</p>
              <h2 className="mt-3 t-h2">Scientist → Educator</h2>
            </div>
            <Link to="/about" className="text-sm underline underline-offset-4">
              Full arc on About
            </Link>
          </div>
          <div className="gold-rule mb-10" />
          <JourneyArc />
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <p className="eyebrow">Three doors</p>
        <ul className="mt-8 grid gap-px md:grid-cols-3">
          {pointers.map((item, i) => (
            <li key={item.to} className="border-t border-rule py-8 md:pr-8">
              <Link to={item.to} className="group block">
                <p className="index-num">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 t-h3 group-hover:underline group-hover:underline-offset-4">{item.label}</h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">{item.line}</p>
                <span className="mt-4 block text-[12px] uppercase tracking-[0.14em] text-gold-ink">Open →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-rule">
        <div className="wrap py-16 md:py-20">
          <p className="eyebrow">A line from Think</p>
          <blockquote className="t-quote mt-6 max-w-[40ch]">
            “When building is cheap, the decision is the product.”
          </blockquote>
          <p className="mt-6 text-[15px] text-muted-foreground">
            {quoteTitle} —{" "}
            <Link to="/think/$slug" params={{ slug: quoteSlug }} className="underline underline-offset-4">
              read the note
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
