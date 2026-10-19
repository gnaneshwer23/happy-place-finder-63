import { createFileRoute } from "@tanstack/react-router";
import { books, catalogue, featuredBook, shelf, type BookEntry } from "@/data/books";
import { PageHeader, Section } from "@/components/site/Page";
import WaitlistNote from "@/components/site/WaitlistNote";
import Cta from "@/components/site/Cta";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: [
      { title: "Books — Build Before You Scale on Amazon UK" },
      {
        name: "description",
        content:
          "Build Before You Scale is on Amazon UK (ASIN B0HGG9NRTD). Nine further titles from the 2026 shelf wait for a published storefront URL.",
      },
      { property: "og:title", content: "Books — Build Before You Scale on Amazon UK" },
      {
        property: "og:description",
        content:
          "Build Before You Scale is on Amazon UK. The rest of the 2026 shelf waits for a published storefront.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Books — Build Before You Scale on Amazon UK" },
      {
        name: "twitter:description",
        content:
          "Build Before You Scale is on Amazon UK. The rest of the 2026 shelf waits for a published storefront.",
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

function Status({ forthcoming, available }: { forthcoming: boolean; available?: boolean }) {
  return (
    <Badge variant="outline" className="rounded-none border-gold/60 uppercase tracking-[0.14em]">
      {forthcoming ? "Forthcoming" : available ? books.publishedLabel : books.statusLabel}
    </Badge>
  );
}

function BookMeta({ book, index }: { book: BookEntry; index: number }) {
  return (
    <p className="eyebrow">
      {String(index + 1).padStart(2, "0")}
      {book.forthcoming ? " · Forthcoming" : ""}
    </p>
  );
}

function Books() {
  return (
    <main>
      <PageHeader
        eyebrow="Books"
        title={books.headline}
        lead={books.lead}
        ghost="BOOKS"
        aside={
          <p className="mt-6 text-[14px] leading-[1.7] text-muted-foreground">
            {catalogue.length} titles on the shelf. Consults live on a different path — Let’s Build.
          </p>
        }
      />

      <Section title={featuredBook.title} kicker="Featured">
        <article
          id={featuredBook.slug}
          className="scroll-mt-28 grid gap-8 border-t border-rule py-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] md:gap-16"
        >
          <div>
            <BookMeta book={featuredBook} index={0} />
            <p className="mt-3 text-[15px] text-muted-foreground">{featuredBook.subtitle}</p>
            <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-[1.7] text-muted-foreground">
              {featuredBook.dek}
            </p>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <Status forthcoming={featuredBook.forthcoming} available={Boolean(featuredBook.buyHref)} />
            <p className="text-[14px] leading-[1.7] text-muted-foreground">{books.hero.note}</p>
            {featuredBook.buyHref ? (
              <Cta href={featuredBook.buyHref} variant="gold">
                {featuredBook.buyLabel ?? "Buy on Amazon"}
              </Cta>
            ) : (
              <p className="text-[13px] text-muted-foreground">{books.buyLabel}</p>
            )}
          </div>
        </article>
      </Section>

      <Section title="The rest of the shelf" kicker={`${shelf.length} further titles`}>
        <ol className="divide-y divide-rule border-y border-rule">
          {shelf.map((book, i) => (
            <li
              key={book.slug}
              id={book.slug}
              className="grid scroll-mt-28 gap-4 py-9 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-start md:gap-12"
            >
              <div className="min-w-0">
                <BookMeta book={book} index={i + 1} />
                <h3 className="mt-2 t-h3">{book.title}</h3>
                <p className="mt-1.5 text-[13px] text-muted-foreground">{book.subtitle}</p>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-muted-foreground">{book.dek}</p>
              </div>
              <div className="flex flex-col gap-2 md:items-end md:text-right">
                <Status forthcoming={book.forthcoming} available={Boolean(book.buyHref)} />
                {book.buyHref ? (
                  <a
                    href={book.buyHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] underline underline-offset-4"
                  >
                    {book.buyLabel ?? "Buy on Amazon"}
                  </a>
                ) : (
                  <p className="text-[13px] text-muted-foreground">{books.buyLabel}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <WaitlistNote subject={books.waitlistSubject}>
          Build Before You Scale is on Amazon UK. Ask to be told when the other nine have a storefront.
        </WaitlistNote>
      </Section>
    </main>
  );
}
