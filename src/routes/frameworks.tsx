import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section } from "@/components/site/Page";
import WaitlistNote from "@/components/site/WaitlistNote";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/frameworks")({
  head: () => ({
    meta: [
      { title: "Frameworks — Decide Then Build" },
      {
        name: "description",
        content:
          "The Decide Then Build sequence: name the decision, name the constraint, build the smallest loop that changes the answer. Coming soon as a SKU.",
      },
      { property: "og:title", content: "Frameworks — Decide Then Build" },
      { property: "og:description", content: "Operating artefacts you can run in a real team, not slide theatre." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Frameworks — Decide Then Build" },
      { name: "twitter:description", content: "Operating artefacts you can run in a real team, not slide theatre." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/frameworks.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Decide Then Build frameworks" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/frameworks.jpg" },
      { name: "twitter:image:alt", content: "Decide Then Build frameworks" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/frameworks" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/frameworks" }],
  }),
  component: Frameworks,
});

const beats = [
  {
    label: "Name the decision",
    text: "AI made execution cheap without making deciding easy. The failure mode moved upstream: shipping the wrong thing, faster.",
  },
  {
    label: "Name the constraint",
    text: "Clinical, regulatory, ethical, or a hiring manager’s bar. The constraint is the brief — not a backlog of features.",
  },
  {
    label: "Build the smallest loop",
    text: "One artefact that would change that decision. Specs without a prototype are theatre; prototypes without a decision are toys. Humans stay on the hook.",
  },
] as const;

function Frameworks() {
  return (
    <main>
      <PageHeader
        eyebrow="Frameworks"
        title="Operating artefacts, not slide theatre."
        lead="Decide Then Build is the sequence used on the HealthTech and EdTech work. Three moves, in order, before a line of product code."
        aside={
          <Badge variant="outline" className="mt-6 rounded-none border-gold/60 uppercase tracking-[0.14em]">
            Coming soon as a SKU
          </Badge>
        }
      />
      <Section>
        <ol>
          {beats.map((beat, i) => (
            <li key={beat.label} className="grid gap-4 border-t border-rule py-10 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-12">
              <span className="font-heading text-[13px] tracking-[0.14em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-heading text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium tracking-[-0.04em]">
                  {beat.label}
                </span>
                <span className="mt-3 block max-w-[62ch] text-[1.0625rem] leading-[1.75] text-muted-foreground">
                  {beat.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-[62ch] text-[15px] leading-[1.75] text-muted-foreground">
          Architectural patterns that come out of this loop live on{" "}
          <Link to="/systems" className="text-foreground underline underline-offset-4">
            Systems
          </Link>
          . Cases that used it live on{" "}
          <Link to="/work" className="text-foreground underline underline-offset-4">
            Work
          </Link>
          .
        </p>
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
