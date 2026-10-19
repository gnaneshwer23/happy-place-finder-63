import { createFileRoute, Link } from "@tanstack/react-router";
import { site, contactPathways } from "@/data/site";
import { PageHeader, Section } from "@/components/site/Page";
import Cta from "@/components/site/Cta";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — start with the decision, not the brief" },
      {
        name: "description",
        content:
          "Email, LinkedIn, or a 30-minute consult. Best fit: HealthTech and EdTech teams shipping AI into regulated, human-governed workflows.",
      },
      { property: "og:title", content: "Contact Dr Gnaneshwer Jadav" },
      { property: "og:description", content: "Email, LinkedIn, or a 30-minute consult — London." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact Dr Gnaneshwer Jadav" },
      { name: "twitter:description", content: "Email, LinkedIn, or a 30-minute consult — London." },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/contact.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Contact Dr Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/contact.jpg" },
      { name: "twitter:image:alt", content: "Contact Dr Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Bring the decision, not just the brief."
        lead="The fastest conversations start with the call you are trying to make and the constraint you are under. Reply time is usually a couple of days."
      />
      <Section>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-20">
          <div className="space-y-6">
            <Cta href={`mailto:${site.email}`}>{site.email}</Cta>
            <ul className="space-y-2 text-[15px]">
              <li>
                <a href={site.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  GitHub
                </a>
              </li>
              <li className="text-muted-foreground">{site.location}, UK</li>
            </ul>
            <p className="max-w-[52ch] text-[15px] leading-[1.75] text-muted-foreground">
              Not a clinic: nothing here is medical advice. For product, delivery, or regulated AI questions, the door
              is open.
            </p>
            <Cta to="/book" variant="gold">
              Let’s Build
            </Cta>
          </div>

          <div>
            <p className="eyebrow">How to start</p>
            <dl className="mt-5 space-y-5">
              {contactPathways.map((a, i) => (
                <div key={a.label} className="border-t border-rule pt-4">
                  <dt className="flex items-baseline gap-3">
                    <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-heading text-[13px] uppercase tracking-[0.14em]">{a.label}</span>
                  </dt>
                  <dd className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">{a.line}</dd>
                  <dd className="mt-2">
                    <Link to={a.to} className="text-sm underline underline-offset-4">
                      {a.hrefLabel} →
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </main>
  );
}
