import { createFileRoute, Link } from "@tanstack/react-router";
import { books } from "@/data/books";
import { PageHeader, Section } from "@/components/site/Page";
import WaitlistNote from "@/components/site/WaitlistNote";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: [
      { title: "Books — Product Book 2026, coming soon" },
      {
        name: "description",
        content:
          "Build Before You Scale and the Product Book 2026 manuscripts. Buy links go live when a URL is published — none invented here.",
      },
      { property: "og:title", content: "Books — Product Book 2026, coming soon" },
      {
        property: "og:description",
        content: "Manuscripts exist. Storefronts do not. Coming soon — no Amazon or Gumroad URLs.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Books — Product Book 2026, coming soon" },
      {
        name: "twitter:description",
        content: "Manuscripts exist. Storefronts do not. Coming soon — no Amazon or Gumroad URLs.",
      },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/books.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Books by Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/books.jpg" },
      { name: "twitter:image:alt", content: "Books by Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/books" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/books" }],
  }),
  component: Books,
});

function Books() {
  return (
    <main>
      <PageHeader
        eyebrow="Books"
        title={books.headline}
        lead={books.lead}
        ghost="BOOKS"
        aside={
          <Badge variant="outline" className="mt-6 rounded-none border-gold/60 uppercase tracking-[0.14em]">
            {books.statusLabel}
          </Badge>
        }
      />

      <Section title="On the desk" kicker="Working title">
        <article className="grid gap-8 border-t border-rule py-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <p className="eyebrow">Hero manuscript</p>
            <h2 className="mt-3 t-h2">{books.hero.title}</h2>
            <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-[1.7] text-muted-foreground">{books.hero.dek}</p>
          </div>
          <p className="self-end text-[14px] leading-[1.7] text-muted-foreground">{books.hero.note}</p>
        </article>
        <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.7] text-muted-foreground">{books.shelfNote}</p>
      </Section>

      <Section>
        <WaitlistNote subject={books.waitlistSubject}>
          Ask to be told when a storefront URL exists. Until then, the argument is already in{" "}
          <Link to="/think" className="text-foreground underline underline-offset-4">
            Think
          </Link>{" "}
          and the operating sequence is on{" "}
          <Link to="/frameworks" className="text-foreground underline underline-offset-4">
            Frameworks
          </Link>
          .
        </WaitlistNote>
      </Section>
    </main>
  );
}
