import { createFileRoute, Link } from "@tanstack/react-router";
import { frameworks, frameworksPage, type FrameworkLink as FrameworkHref } from "@/data/frameworks";
import { PageHeader, Section } from "@/components/site/Page";
import WaitlistNote from "@/components/site/WaitlistNote";
import { Badge } from "@/components/ui/badge";

function RelatedLink({ item, className }: { item: FrameworkHref; className: string }) {
  const work = item.href.match(/^\/work\/([^#]+)$/);
  if (work?.[1]) {
    return (
      <Link to="/work/$slug" params={{ slug: work[1] }} className={className}>
        {item.label}
      </Link>
    );
  }
  const note = item.href.match(/^\/think\/([^#]+)$/);
  if (note?.[1]) {
    return (
      <Link to="/think/$slug" params={{ slug: note[1] }} className={className}>
        {item.label}
      </Link>
    );
  }
  const book = item.href.match(/^\/books#(.+)$/);
  if (book?.[1]) {
    return (
      <Link to="/books" hash={book[1]} className={className}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href={item.href} className={className}>
      {item.label}
    </a>
  );
}

export const Route = createFileRoute("/frameworks")({
  head: () => ({
    meta: [
      { title: "How I think — operating artefacts" },
      {
        name: "description",
        content:
          "Named loops: Decide Then Build, start in the constraint, keep a human on the hook, practice the job. When to use, example, case. No invented downloads.",
      },
      { property: "og:title", content: "How I think — operating artefacts" },
      { property: "og:description", content: "Operating artefacts you can run in a real team, not slide theatre." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "How I think — operating artefacts" },
      { name: "twitter:description", content: "Operating artefacts you can run in a real team, not slide theatre." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/frameworks.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "How Gnaneshwer Jadav thinks — named loops" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/frameworks.jpg" },
      { name: "twitter:image:alt", content: "How Gnaneshwer Jadav thinks — named loops" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/frameworks" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/frameworks" }],
  }),
  component: Frameworks,
});

function Frameworks() {
  return (
    <main>
      <PageHeader
        eyebrow={frameworksPage.eyebrow}
        title={frameworksPage.title}
        lead={frameworksPage.lead}
        ghost="THINK"
        aside={
          <Badge variant="outline" className="mt-6 rounded-none border-gold/60 uppercase tracking-[0.14em]">
            Coming soon as a SKU
          </Badge>
        }
      />

      <Section>
        <ol>
          {frameworks.map((item, i) => (
            <li
              key={item.slug}
              id={item.slug}
              className="scroll-mt-28 border-t border-rule py-12"
            >
              <article className="grid gap-6 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-12">
                <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="font-heading text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium tracking-[-0.04em]">
                    {item.title}
                  </h2>
                  <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.7] text-gold-ink">{item.sequence}</p>
                  <dl className="mt-8 max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.75]">
                    <div>
                      <dt className="eyebrow">When to use</dt>
                      <dd className="mt-2 text-muted-foreground">{item.when}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow">Example</dt>
                      <dd className="mt-2 text-muted-foreground">{item.example}</dd>
                    </div>
                  </dl>

                  {item.beats ? (
                    <ol className="mt-8 max-w-[62ch]">
                      {item.beats.map((beat, beatIndex) => (
                        <li key={beat.label} className="border-t border-rule py-6">
                          <p className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">
                            {String(beatIndex + 1).padStart(2, "0")} · {beat.label}
                          </p>
                          <p className="mt-2 text-[15px] leading-[1.75] text-muted-foreground">{beat.text}</p>
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  <p className="mt-8 max-w-[62ch] text-[14px] leading-[1.7] text-muted-foreground">{item.download}</p>
                  <div className="mt-5 flex flex-wrap gap-5 text-sm">
                    <RelatedLink
                      item={{ ...item.related, label: `${item.related.label} →` }}
                      className="text-foreground underline underline-offset-4"
                    />
                    {item.extra ? (
                      <RelatedLink
                        item={item.extra}
                        className="text-muted-foreground underline-offset-4 hover:underline"
                      />
                    ) : null}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Not here on purpose">
        <ul className="max-w-[62ch] space-y-4 text-[15px] leading-[1.75] text-muted-foreground">
          <li>
            The teaching loop Learn → Apply → Build → Prove, and the Science → Healthcare tech → AI → Product terrain,
            live on{" "}
            <Link to="/learn" className="text-foreground underline underline-offset-4">
              Learn
            </Link>
            .
          </li>
          <li>
            Architectural patterns (MODI, on-prem clinical AI, delivery intelligence) live on{" "}
            <Link to="/systems" className="text-foreground underline underline-offset-4">
              Systems
            </Link>
            . Cases that used a loop live on{" "}
            <Link to="/work" className="text-foreground underline underline-offset-4">
              Work
            </Link>
            .
          </li>
          <li>
            Short notes that came out of these loops live on{" "}
            <Link to="/think" className="text-foreground underline underline-offset-4">
              Writing
            </Link>
            . The shelf is on{" "}
            <Link to="/books" className="text-foreground underline underline-offset-4">
              Books
            </Link>
            .
          </li>
        </ul>
      </Section>

      <Section title="Not for sale yet">
        <WaitlistNote subject="Decide Then Build — tell me when the SKU exists">
          No Gumroad, no price, no PDF drip. When an artefact is actually published, it will have a URL. Until then,
          this page is the sequence.
        </WaitlistNote>
      </Section>
    </main>
  );
}
