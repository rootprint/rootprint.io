import { WebsiteBaseUrl, WebsiteName } from "$lib/config";

/** Script tag for {@html}. Escaping "<" keeps content from closing the tag. */
export const jsonLdScript = (data: object) =>
  `<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;

/** Breadcrumb trail from the homepage down. Paths start and end with a slash. */
export const breadcrumbs = (...trail: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: ([[WebsiteName, "/"], ...trail] as typeof trail).map(
    ([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${WebsiteBaseUrl}${path}`,
    }),
  ),
});
