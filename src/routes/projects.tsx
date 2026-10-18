import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section } from "@/components/site/Page";
import LiveProjectsList from "@/components/site/LiveProjectsList";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Live projects — Fluent, ISI, Aksh, DeliverX" },
      {
        name: "description",
        content:
          "The only full list of live URLs: Fluent Institute, Immune Super Intelligence, Aksh Health (in development), and DeliverX.",
      },
      { property: "og:title", content: "Live projects" },
      {
        property: "og:description",
        content: "Fluent Institute, Immune Super Intelligence, Aksh Health, and DeliverX.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Live projects" },
      {
        name: "twitter:description",
        content: "Fluent Institute, Immune Super Intelligence, Aksh Health, and DeliverX.",
      },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/projects.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Live projects by Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/projects.jpg" },
      { name: "twitter:image:alt", content: "Live projects by Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/projects" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/projects" }],
  }),
  component: Projects,
});

function Projects() {
  return (
    <main>
      <PageHeader
        eyebrow="Live projects"
        title="Four public URLs. Nothing else pretends to be live."
        lead="This is the canonical list. Case studies sit on Work. Aksh is labelled in development. Immune Super Intelligence is educational immunology — not clinical decision support."
        ghost="LIVE"
      />

      <Section kicker="Public sites">
        <LiveProjectsList />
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
