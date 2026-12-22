<script lang="ts">
  import { WebsiteBaseUrl, WebsiteDescription, WebsiteName } from "$lib/config";
  import { jsonLdScript } from "$lib/jsonld";
  import { docsUrl, githubUrl } from "$lib/links";
  import Hero from "$lib/components/home/Hero.svelte";
  import WhatIs from "$lib/components/home/WhatIs.svelte";
  import Architecture from "$lib/components/home/Architecture.svelte";
  import Faq from "$lib/components/home/Faq.svelte";
  import Cta from "$lib/components/home/Cta.svelte";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  const pageTitle = `${WebsiteName} — Self-Hosted Log and Trace Search on S3`;
  const homeUrl = `${WebsiteBaseUrl}/`;
  const organization = { "@id": `${homeUrl}#organization` };
  const socialImageUrl = `${WebsiteBaseUrl}/images/og-card.png`;
  const jsonLd = $derived({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        ...organization,
        name: WebsiteName,
        url: homeUrl,
        logo: `${WebsiteBaseUrl}/logo.png`,
        sameAs: ["https://github.com/rootprint", githubUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${homeUrl}#website`,
        name: WebsiteName,
        url: homeUrl,
        publisher: organization,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${homeUrl}#software`,
        name: WebsiteName,
        description: WebsiteDescription,
        url: homeUrl,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, Docker",
        softwareVersion: data.version,
        releaseNotes: `${homeUrl}releases/${data.version}/`,
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        screenshot: `${WebsiteBaseUrl}/images/hero-screenshot.webp`,
        image: socialImageUrl,
        softwareHelp: { "@type": "CreativeWork", url: docsUrl },
        publisher: organization,
      },
    ],
  });
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={WebsiteDescription} />
  <link rel="canonical" href="{WebsiteBaseUrl}/" />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={WebsiteDescription} />
  <meta property="og:url" content="{WebsiteBaseUrl}/" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content={socialImageUrl} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta
    property="og:image:alt"
    content="Rootprint: Keep every log. Find any line."
  />
  <meta property="og:site_name" content={WebsiteName} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={WebsiteDescription} />
  <meta name="twitter:image" content={socialImageUrl} />
  <meta
    name="twitter:image:alt"
    content="Rootprint: Keep every log. Find any line."
  />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html jsonLdScript(jsonLd)}
</svelte:head>

<Hero />
<WhatIs />
<Architecture />
<Faq />
<Cta />
