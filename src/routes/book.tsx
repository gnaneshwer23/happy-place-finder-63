import { createFileRoute, Link } from "@tanstack/react-router";

import { site } from "@/data/site";
import { PageHeader, Section } from "@/components/site/Page";
import Cta from "@/components/site/Cta";

const title = `Let’s Build — 30 minutes with ${site.name}`;
const description =
  "Book a 30-minute consult with Dr Gnaneshwer Jadav. Weekdays, 09:00–17:00 London. Pick a slot via Google Calendar.";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:image", content: "https://gnaneshwerjadav.com/og/book.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Let’s Build — consult with Dr Gnaneshwer Jadav" },
      { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/book.jpg" },
      { name: "twitter:image:alt", content: "Let’s Build — consult with Dr Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gnaneshwerjadav.com/book" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://gnaneshwerjadav.com/book" }],
  }),
  component: BookPage,
});

function BookPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Let’s Build"
        title="Thirty minutes. One decision on the table."
        lead="Weekdays, 09:00–17:00 London. Use the calendar to pick a time — you’ll get a Google Meet link automatically. This is not a course enrolment and not a clinic."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <h2 className="border-b border-rule pb-3 font-heading text-[13px] uppercase tracking-[0.14em]">
              What to expect
            </h2>
            <ul className="space-y-4 text-[15px] leading-[1.7] text-muted-foreground">
              <li className="flex gap-3">
                <span className="index-num">01</span>
                <span>Choose a 30-minute weekday slot in London time.</span>
              </li>
              <li className="flex gap-3">
                <span className="index-num">02</span>
                <span>Add your name, email, and the decision or constraint you want to work through.</span>
              </li>
              <li className="flex gap-3">
                <span className="index-num">03</span>
                <span>You’ll receive a calendar invite with a Google Meet link straight away.</span>
              </li>
            </ul>

            <p className="text-[15px] leading-[1.7] text-muted-foreground">
              Rather email first?{" "}
              <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-[var(--radius)] border border-rule bg-wash/35 p-6 sm:p-10">
            <p className="eyebrow">Google Calendar</p>
            <h3 className="mt-3 t-h3">Pick your slot</h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
              Opens in a new tab. If no slots show, email {site.email} and we’ll find a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Cta href={site.bookingUrl} variant="gold">
                Open calendar ↗
              </Cta>
              <Cta to="/work" variant="outline">
                Browse the work
              </Cta>
            </div>
            <p className="mt-6 text-[13px] leading-[1.7] text-muted-foreground">
              This page is the consult. The ten titles live on{" "}
              <Link to="/books" className="underline underline-offset-4">
                Books
              </Link>
              ; the course waitlist is on{" "}
              <Link to="/learn" className="underline underline-offset-4">
                Learn
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
