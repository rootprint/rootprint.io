<script lang="ts">
  import { demoUrl, docsUrl, githubUrl } from "$lib/links";
  import { comparisonLinks } from "$lib/data/comparison-links";
  import GithubIcon from "$lib/components/GithubIcon.svelte";
  import GithubStars from "$lib/components/GithubStars.svelte";

  interface Props {
    children?: import("svelte").Snippet;
  }

  let { children }: Props = $props();
  let mobileMenuOpen = $state(false);
  const mobileMenuId = "mobile-navigation";

  const navLinks = [
    { label: "Docs", href: docsUrl, external: true },
    { label: "Compare", href: "/compare/", external: false },
    { label: "Releases", href: "/releases/", external: false },
    { label: "Cost calculator", href: "/cost/", external: false },
    { label: "FAQ", href: "/#faq", external: false },
  ];
</script>

<a href="#main-content" class="skip-to-content">Skip to content</a>

<header
  class="hairline-b sticky top-0 z-40"
  style="background: color-mix(in oklch, var(--base-100) 92%, transparent); backdrop-filter: blur(8px);"
>
  <nav class="wrap site-nav">
    <a href="/" class="brand">
      <img
        src="/images/rp-mark-inverted-256.png"
        alt=""
        width="24"
        height="24"
        class="block"
      />
      <span class="brand-name">Rootprint</span>
    </a>

    <!-- Desktop links + actions -->
    <div class="site-nav-links" style="display: none;" data-nav-desktop>
      {#each navLinks as link}
        <a
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
        >
          {link.label}
        </a>
      {/each}
    </div>
    <div class="site-nav-actions" style="display: none;" data-nav-desktop>
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-sm btn-ghost"
      >
        <GithubIcon />
        GitHub
        <GithubStars />
      </a>
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-sm btn-primary btn-lift"
      >
        Live demo
      </a>
    </div>

    <!-- Mobile toggle -->
    <button
      class="mono"
      type="button"
      style="margin-left: auto; border: 1px solid var(--hairline-strong); padding: 6px 10px; background: transparent; font-size: 12px;"
      onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
      aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
      aria-controls={mobileMenuId}
      aria-expanded={mobileMenuOpen}
      data-nav-mobile
    >
      {mobileMenuOpen ? "[ close ]" : "[ menu ]"}
    </button>
  </nav>

  {#if mobileMenuOpen}
    <nav
      id={mobileMenuId}
      aria-label="Mobile navigation"
      class="hairline-t mono"
      style="background: var(--base-100);"
      data-nav-mobile
    >
      <div
        class="wrap"
        style="display: flex; flex-direction: column; gap: 4px; padding-top: 12px; padding-bottom: 16px; font-size: 13px;"
      >
        {#each navLinks as link}
          <a
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            style="padding: 8px 0; color: var(--base-content);"
            onclick={() => (mobileMenuOpen = false)}>{link.label}</a
          >
        {/each}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          style="padding: 8px 0; color: var(--base-content);"
          onclick={() => (mobileMenuOpen = false)}>GitHub</a
        >
        <!-- The menu shows up to 899px, but .desktop-only links show from 760px. -->
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-sm btn-primary desktop-only"
          style="margin-top: 8px;"
          onclick={() => (mobileMenuOpen = false)}
        >
          Live demo
        </a>
      </div>
    </nav>
  {/if}
</header>

<main id="main-content" inert={mobileMenuOpen}>
  {@render children?.()}
</main>

<div class="grow"></div>

<footer class="hairline-t" inert={mobileMenuOpen}>
  <div class="wrap" style="padding-left: 0; padding-right: 0;">
    <div class="footer-grid">
      <div class="footer-cell">
        <div class="mono footer-h">PRODUCT</div>
        <a href={demoUrl} class="footer-link desktop-only">Live demo</a>
        <a href="/#capabilities" class="footer-link">Features</a>
        <a href="/#architecture" class="footer-link">Architecture</a>
        <a href="/#faq" class="footer-link">FAQ</a>
        <a href="/cost/" class="footer-link">Cost calculator</a>
        <a href="/quickwit-ui/" class="footer-link">Quickwit UI</a>
        <a href="/releases/" class="footer-link">Changelog</a>
      </div>
      <div class="footer-cell">
        <div class="mono footer-h">DOCS</div>
        <a href="{docsUrl}/quickstart" class="footer-link">Quickstart</a>
        <a href="{docsUrl}/send-logs/overview" class="footer-link">Send logs</a>
        <a href="{docsUrl}/traces/overview" class="footer-link">Traces</a>
        <a href="{docsUrl}/search/query-language" class="footer-link"
          >Query language</a
        >
        <a href="{docsUrl}/api/overview" class="footer-link">API reference</a>
      </div>
      <div class="footer-cell">
        <div class="mono footer-h">COMPARE</div>
        {#each comparisonLinks as comparison (comparison.slug)}
          <a href="/compare/{comparison.slug}/" class="footer-link"
            >vs {comparison.navLabel}</a
          >
        {/each}
      </div>
      <div class="footer-cell">
        <div class="mono footer-h">PROJECT</div>
        <a href={githubUrl} class="footer-link">GitHub</a>
        <a href="{githubUrl}/issues" class="footer-link">Issues</a>
        <a href="{githubUrl}/blob/main/CONTRIBUTING.md" class="footer-link"
          >Contributing</a
        >
        <a href="{githubUrl}/blob/main/SECURITY.md" class="footer-link"
          >Security</a
        >
      </div>
    </div>
  </div>
  <div class="hairline-t">
    <div class="wrap" style="padding-left: 0; padding-right: 0;">
      <div class="footer-meta">
        <span>© Rootprint · Apache-2.0</span>
        <a href="https://quickwit.io" class="footer-link faint"
          >Built on Quickwit</a
        >
        <a href="{githubUrl}/blob/main/LICENSE" class="footer-link faint"
          >License</a
        >
        <a href="/privacy/" class="footer-link faint">Privacy</a>
      </div>
    </div>
  </div>
</footer>

<style>
  @media (min-width: 900px) {
    [data-nav-desktop] {
      display: flex !important;
    }
    [data-nav-mobile] {
      display: none !important;
    }
  }
</style>
