import { createFileRoute, Link } from "@tanstack/react-router";
import { absoluteUrl, site } from "@/data/site";
import { PageHeader, Section } from "@/components/site/Page";
import LiveProjectsList from "@/components/site/LiveProjectsList";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Live projects — fifteen public URLs" },
      {
        name: "description",
        content:
          "Canonical list of fifteen live sites: Fluent, Immune Super Intelligence, Aksh (in development), DeliverX, Vigil-MODI, SignalForge, and more. Status labelled honestly.",
      },
      { property: "og:title", content: "Live projects — fifteen public URLs" },
      {
        property: "og:description",
        content:
          "The only full live-URL list. Cases stay on Work. Status labelled: live, in development, educational beta, private beta.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Live projects — fifteen public URLs" },
      {
        name: "twitter:description",
        content:
          "The only full live-URL list. Cases stay on Work. Status labelled: live, in development, educational beta, private beta.",
      },
      { property: "og:image", content: absoluteUrl("/og/projects.jpg") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Live projects by Gnaneshwer Jadav" },
      { name: "twitter:image", content: absoluteUrl("/og/projects.jpg") },
      { name: "twitter:image:alt", content: "Live projects by Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/projects") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/projects") }],
  }),
  component: Projects,
});

function Projects() {
  return (
    <main>
      <PageHeader
        eyebrow="Live projects"
        title="Fifteen public URLs. Nothing else pretends to be live."
        lead="This is the canonical list. Case studies sit on Work. Aksh is labelled in development. Immune Super Intelligence is educational immunology — not clinical decision support."
        ghost="LIVE"
      />

      <Section kicker="Public sites">
        <LiveProjectsList />
        <div className="mt-12 border-t border-rule pt-10">
          <p className="eyebrow">Code</p>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block break-all text-[15px] underline underline-offset-4"
          >
            {site.github}
          </a>
          <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.7] text-muted-foreground">
            Prototypes and public repos — not a live product.
          </p>
        </div>
        <p className="mt-12 max-w-[62ch] text-[15px] leading-[1.7] text-muted-foreground">
          Flagship cases, pilots, and the labelled library live on{" "}
          <Link to="/work" className="text-foreground underline underline-offset-4">
            Work
          </Link>
          . Accountable Hindustan is not routed from this site.
        </p>
      </Section>
    </main>
  );
}
