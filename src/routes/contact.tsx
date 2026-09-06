import { createFileRoute, Link } from "@tanstack/react-router";
import { site, audiences } from "@/data/site";
import { PageHeader, Section } from "@/components/site/Page";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — start a conversation about a regulated AI build" },
      {
        name: "description",
        content:
          "Email or LinkedIn. Best fit: HealthTech and EdTech teams shipping AI into regulated, human-governed workflows. Based in London.",
      },
      { property: "og:title", content: "Contact Dr Gnaneshwer Jadav" },
      { property: "og:description", content: "Email or LinkedIn — London, HealthTech, EdTech and regulated AI." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact Dr Gnaneshwer Jadav" },
      { name: "twitter:description", content: "Email or LinkedIn — London, HealthTech, EdTech and regulated AI." },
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
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-12 items-center bg-foreground px-7 text-[13px] font-medium uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-90"
            >
              {site.email}
            </a>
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
              Not a clinic: nothing here is medical advice. For product, delivery or regulated AI questions, the door is open.
            </p>
          </div>

          <div>
            <p className="eyebrow">Usually a good fit</p>
            <dl className="mt-5 space-y-5">
              {audiences.map((a) => (
                <div key={a.id} className="border-t border-rule pt-4">
                  <dt className="font-heading text-[13px] uppercase tracking-[0.14em]">{a.label}</dt>
                  <dd className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">{a.line}</dd>
                </div>
              ))}
            </dl>
            <Link to="/work" className="mt-8 inline-block text-sm underline underline-offset-4">
              See the work first
            </Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
