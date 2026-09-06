import { createFileRoute } from "@tanstack/react-router";
import { publications, publicationNotes } from "@/data/publications";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — immunology publications and conference work" },
      {
        name: "description",
        content:
          "Peer-reviewed immunology and haematology work, listed conservatively: only titles that are independently checkable.",
      },
      { property: "og:title", content: "Research — immunology publications" },
      { property: "og:description", content: "Peer-reviewed immunology and haematology work." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Research — immunology publications" },
      { name: "twitter:description", content: "Peer-reviewed immunology and haematology work." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/research.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Immunology research publications" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/research.jpg" },
      { name: "twitter:image:alt", content: "Immunology research publications" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/research" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/research" }],
  }),
  component: Research,
});

function Research() {
  return (
    <main>
      <PageHeader
        eyebrow="Research"
        title="The published record, counted conservatively."
        lead="Only titles that can be found independently are listed. Where a count is contested, the lower one is used."
      />
      <Section>
        <ol>
          {publications.map((pub) => (
            <li key={pub.title} className="grid gap-4 border-t border-rule py-8 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-10">
              <span className="font-heading text-[13px] tracking-[0.14em] text-muted-foreground">{pub.year}</span>
              <span className="max-w-[70ch]">
                <span className="block text-[1.0625rem] font-medium leading-[1.5]">{pub.title}</span>
                <span className="mt-2 block text-[15px] leading-[1.7] text-muted-foreground">{pub.venue}</span>
                {pub.note ? (
                  <span className="mt-2 block text-[13px] text-muted-foreground/80">{pub.note}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Notes on the count">
        <ul className="max-w-[70ch] space-y-3 text-[15px] leading-[1.75] text-muted-foreground">
          {publicationNotes.map((note) => (
            <li key={note} className="border-t border-rule pt-3">
              {note}
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
