import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { site } from "@/data/site";
import { work } from "@/data/work";
import { thinking } from "@/data/thinking";

const BASE_URL = site.url.replace(/\/$/, "");

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const staticPaths: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/work", changefreq: "weekly", priority: "0.9" },
  { path: "/think", changefreq: "weekly", priority: "0.7" },
  { path: "/systems", changefreq: "monthly", priority: "0.7" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/cv", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "yearly", priority: "0.6" },
  { path: "/book", changefreq: "yearly", priority: "0.6" },
  { path: "/projects", changefreq: "weekly", priority: "0.85" },
  { path: "/learn", changefreq: "monthly", priority: "0.7" },
  { path: "/books", changefreq: "monthly", priority: "0.75" },
  { path: "/frameworks", changefreq: "weekly", priority: "0.8" },
  { path: "/how-i-build", changefreq: "monthly", priority: "0.5" },
  { path: "/lab", changefreq: "monthly", priority: "0.5" },
  { path: "/now", changefreq: "monthly", priority: "0.5" },
  { path: "/experience", changefreq: "monthly", priority: "0.6" },
  { path: "/education", changefreq: "yearly", priority: "0.5" },
  { path: "/skills", changefreq: "monthly", priority: "0.5" },
  { path: "/research", changefreq: "monthly", priority: "0.6" },
  { path: "/patent", changefreq: "yearly", priority: "0.6" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const entries: SitemapEntry[] = [
          ...staticPaths,
          ...work.map((item) => ({
            path: `/work/${encodeURIComponent(item.slug)}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...thinking.map((piece) => ({
            path: `/think/${encodeURIComponent(piece.slug)}`,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
        ];

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...entries.map((e) =>
            [
              `  <url>`,
              `    <loc>${BASE_URL}${e.path}</loc>`,
              e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
              e.priority ? `    <priority>${e.priority}</priority>` : null,
              `  </url>`,
            ]
              .filter(Boolean)
              .join("\n"),
          ),
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
