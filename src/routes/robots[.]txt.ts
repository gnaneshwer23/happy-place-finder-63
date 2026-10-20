import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { site } from "@/data/site";

const CANONICAL_HOST = new URL(site.url).host;
const SITEMAP = `${site.url.replace(/\/$/, "")}/sitemap.xml`;

function isIndexableHost(host: string | null): boolean {
  if (!host) return false;
  const h = host.split(":")[0]?.toLowerCase() ?? "";
  return h === CANONICAL_HOST;
}

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
        const indexable = isIndexableHost(host);

        const body = indexable
          ? [
              "User-agent: Googlebot",
              "Allow: /",
              "",
              "User-agent: Bingbot",
              "Allow: /",
              "",
              "User-agent: Twitterbot",
              "Allow: /",
              "",
              "User-agent: facebookexternalhit",
              "Allow: /",
              "",
              "User-agent: *",
              "Allow: /",
              "",
              `# Canonical host: ${CANONICAL_HOST}`,
              `# Google Search Console: property for https://${CANONICAL_HOST}/`,
              `Sitemap: ${SITEMAP}`,
              "",
            ].join("\n")
          : [
              "User-agent: *",
              "Disallow: /",
              "",
              `# Non-canonical host (${host ?? "unknown"}). Index only ${CANONICAL_HOST}.`,
              `Sitemap: ${SITEMAP}`,
              "",
            ].join("\n");

        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
            ...(indexable ? {} : { "X-Robots-Tag": "noindex, nofollow" }),
          },
        });
      },
    },
  },
});
