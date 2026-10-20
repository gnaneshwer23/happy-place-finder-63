import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "@/data/site";
import { patentPublic } from "@/data/publications";
import { PageHeader, Section, Prose } from "@/components/site/Page";

export const Route = createFileRoute("/patent")({
  head: () => ({
    meta: [
      { title: "Patent — AI-based healthcare management system (UK/EU)" },
      {
        name: "description",
        content:
          "A granted UK/EU patent for a federated, privacy-preserving architecture for healthcare data and clinical decision support.",
      },
      { property: "og:title", content: "Patent — AI-based healthcare management system" },
      { property: "og:description", content: "Federated, privacy-preserving healthcare architecture. UK/EU, granted." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Patent — AI-based healthcare management system" },
      { name: "twitter:description", content: "Federated, privacy-preserving healthcare architecture. UK/EU, granted." },
      { property: "og:image", content: absoluteUrl("/og/patent.jpg") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Granted AI healthcare patent" },
      { name: "twitter:image", content: absoluteUrl("/og/patent.jpg") },
      { name: "twitter:image:alt", content: "Granted AI healthcare patent" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: absoluteUrl("/patent") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/patent") }],
  }),
  component: Patent,
});

function Patent() {
  return (
    <main>
      <PageHeader
        eyebrow="Patent"
        title={patentPublic.title}
        lead={`${patentPublic.jurisdiction} · ${patentPublic.year} · ${patentPublic.status}`}
      />
      <Section>
        <Prose>
          <p>{patentPublic.framing}</p>
        </Prose>
      </Section>
    </main>
  );
}
