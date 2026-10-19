import { createFileRoute, Link } from "@tanstack/react-router";
import { thinking } from "@/data/thinking";
import { site } from "@/data/site";
import { PageHeader } from "@/components/site/Page";

export const Route = createFileRoute("/think/")({
  head: () => ({
    meta: [
      { title: "Writing — notes on deciding, then building | Gnaneshwer Jadav" },
      {
        name: "description",
        content:
          "Short notes on AI product decisions, regulated delivery, and human-governed systems. Written, not scraped.",
      },
      { property: "og:title", content: "Writing — notes on deciding, then building" },
      { property: "og:description", content: "Notes on AI product decisions and regulated delivery." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Writing — notes on deciding, then building" },
      { name: "twitter:description", content: "Notes on AI product decisions and regulated delivery." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/think.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Writing on AI product decisions" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/think.jpg" },
      { name: "twitter:image:alt", content: "Writing on AI product decisions" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/think" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/think" }],
  }),
  component: ThinkIndex,
});

function ThinkIndex() {
  return (
    <main>
      <PageHeader
        eyebrow="Writing"
        title="Notes, not content marketing."
        lead="Each note comes out of a real build decision. If it is not something I have had to defend in a room, it is not here."
        aside={
          <p className="mt-6 max-w-[42ch] text-[15px] leading-[1.7] text-muted-foreground">
            Named loops live on{" "}
            <Link to="/frameworks" className="text-foreground underline underline-offset-4">
              How I think
            </Link>
            . This page is the notes. The LinkedIn newsletter is{" "}
            <a href={site.newsletter} target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">
              {site.newsletterTitle}
            </a>
            .
          </p>
        }
      />
      <ol className="wrap py-6">
        {thinking.map((piece) => (
          <li key={piece.slug} className="border-b border-rule py-10 row-hover">
            <Link
              to="/think/$slug"
              params={{ slug: piece.slug }}
              className="grid gap-4 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-12"
            >
              <span className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">{piece.date}</span>
              <span className="max-w-[62ch]">
                <span className="block font-heading text-[clamp(1.4rem,2.6vw,2rem)] font-medium leading-[1.15] tracking-[-0.04em] underline-offset-[6px] hover:underline">
                  {piece.title}
                </span>
                <span className="mt-3 block text-[1.0625rem] leading-[1.7] text-muted-foreground">{piece.dek}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
