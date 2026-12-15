import type { APIRoute } from "astro";

// Two pages, one per language, each pointing at the other (hreflang).
const paths = ["/", "/en/"];
const langs = { "/": "es", "/en/": "en" } as const;

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const alts = paths
    .map((p) => `<xhtml:link rel="alternate" hreflang="${langs[p as keyof typeof langs]}" href="${abs(p)}"/>`)
    .join("");
  const urls = paths.map((p) => `<url><loc>${abs(p)}</loc>${alts}</url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
