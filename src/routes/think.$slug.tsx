import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { thinking } from "@/data/thinking";

export const Route = createFileRoute("/think/$slug")({
  loader: ({ params }) => {
    const piece = thinking.find((p) => p.slug === params.slug);
    if (!piece) throw notFound();
    return { piece };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Note not found" }, { name: "robots", content: "noindex" }] };
    }
    const { piece } = loaderData;
    return {
      meta: [
        { title: `${piece.title} | Gnaneshwer Jadav` },
        { name: "description", content: piece.dek },
        { property: "og:title", content: piece.title },
        { property: "og:description", content: piece.dek },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: piece.title },
        { name: "twitter:description", content: piece.dek },
        { property: "og:image", content: "https://gnaneshwerjadav.com/og/think.jpg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Writing by Dr Gnaneshwer Jadav" },
        { name: "twitter:image", content: "https://gnaneshwerjadav.com/og/think.jpg" },
        { property: "og:url", content: `https://gnaneshwerjadav.com/think/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `https://gnaneshwerjadav.com/think/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: piece.title,
            description: piece.dek,
            datePublished: piece.date,
            author: { "@type": "Person", name: "Dr Gnaneshwer Jadav" },
          }),
        },
      ],
    };
  },
  component: ThinkPiecePage,
});

function ThinkPiecePage() {
  const { piece } = Route.useLoaderData();

  return (
    <main>
      <article className="wrap py-16 md:py-24">
        <p className="eyebrow">{piece.date}</p>
        <h1 className="mt-5 max-w-[20ch] font-heading text-[clamp(2rem,5vw,3.8rem)] font-medium leading-[1.03] tracking-[-0.045em]">
          {piece.title}
        </h1>
        <p className="mt-6 max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.55] text-muted-foreground">
          {piece.dek}
        </p>
        <div className="mt-12 max-w-[62ch] space-y-6 border-t border-rule pt-10 text-[1.0625rem] leading-[1.8]">
          {piece.body.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-5 border-t border-rule pt-8 text-sm">
          <Link to="/think" className="underline underline-offset-4">
            All writing
          </Link>
          {piece.related ? (
            <a href={piece.related} className="text-muted-foreground underline-offset-4 hover:underline">
              Related work
            </a>
          ) : null}
        </div>
      </article>
    </main>
  );
}
