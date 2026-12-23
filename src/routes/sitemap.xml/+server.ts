import type { RequestHandler } from "@sveltejs/kit";
import { WebsiteBaseUrl } from "$lib/config";
import { comparisonLinks } from "$lib/data/comparison-links";
import { pages } from "$lib/releases";

const routes: (string | [route: string, lastmod: string])[] = [
  "/",
  "/cost/",
  "/quickwit-ui/",
  "/privacy/",
  "/compare/",
  ...comparisonLinks.map(({ slug }) => `/compare/${slug}/`),
  ["/releases/", pages[0].date],
  ...pages.map(({ version, date }): [string, string] => [
    `/releases/${version}/`,
    date,
  ]),
];

export const prerender = true;

export const GET: RequestHandler = () => {
  const urls = routes
    .map((entry) => {
      const [route, lastmod] = typeof entry === "string" ? [entry] : entry;
      return `<url><loc>${WebsiteBaseUrl}${route}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
    })
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
