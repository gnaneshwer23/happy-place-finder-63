import { createFileRoute } from "@tanstack/react-router";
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
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/patent" },
    ],
    links: [{ rel: "canonical", href: "/patent" }],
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
