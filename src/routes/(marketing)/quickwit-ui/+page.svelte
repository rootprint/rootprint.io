<script lang="ts">
  import { WebsiteBaseUrl, WebsiteName } from "$lib/config";
  import { shots, shotSrcset } from "$lib/data/home";
  import { breadcrumbs, jsonLdScript } from "$lib/jsonld";
  import { demoUrl, docsUrl, githubUrl } from "$lib/links";

  const title = `Quickwit UI for Logs and Traces | ${WebsiteName}`;
  const description =
    "Rootprint is an open-source web UI for Quickwit. Search logs, follow traces, check service health, and give your team its own sign-in.";
  const canonical = `${WebsiteBaseUrl}/quickwit-ui/`;
  const socialImage = `${WebsiteBaseUrl}/images/og-card.png`;
  const [logs, traces, services] = shots;
  const logTrace = {
    src: "/images/log-trace.webp",
    alt: "A log opened over the search results, with its Trace tab showing the trace as a waterfall of spans from the frontend-proxy, frontend, cart, and product-catalog services.",
  };
  const traceDetail = {
    src: "/images/trace-detail.webp",
    alt: "Trace page: a 32-span waterfall colored by service, with a details panel for the selected span showing its status, HTTP request, self time against child spans, and top operations.",
  };
  const dependencies = {
    src: "/images/service-dependencies.webp",
    alt: "Dependencies tab for the frontend service: downstream calls ranked by total time, with call count, p50 and p95 latency, and checkout's PlaceOrder call at the top.",
  };
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={socialImage} />
  <meta property="og:site_name" content={WebsiteName} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={socialImage} />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html jsonLdScript(breadcrumbs(["Quickwit UI", "/quickwit-ui/"]))}
</svelte:head>

<div class="wrap">
  <header class="intro">
    <h1>A Quickwit UI for logs and traces</h1>
    <p class="muted">
      Rootprint is an open-source web UI for Quickwit. Connect it to the
      Quickwit you already run, and your team can search logs, follow traces,
      and check service health in one place, each person with their own sign-in.
    </p>
    <div class="actions">
      <a href="#connect" class="btn btn-primary btn-lift"
        >Connect your Quickwit</a
      >
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-ghost desktop-only">Live demo</a
      >
    </div>
  </header>

  {#snippet screenshot(shot: { src: string; alt: string }, first = false)}
    <div class="frame">
      <img
        src={shot.src}
        srcset={shotSrcset(shot.src)}
        sizes="(max-width: 1080px) 100vw, 1030px"
        alt={shot.alt}
        width="2160"
        height="1350"
        fetchpriority={first ? "high" : undefined}
        loading={first ? undefined : "lazy"}
      />
    </div>
  {/snippet}

  <article class="prose">
    {@render screenshot(logs, true)}

    <h2>Search your logs</h2>
    <p>
      The Logs page puts fields on the left, a histogram on top, and matching
      logs below. Pick an index and a time range, type words from an error
      message or a query in Quickwit's Lucene syntax, and press <strong
        >Run</strong
      >. Words without a field name search the index's default fields.
    </p>
    <ul>
      <li>
        <strong>Fields.</strong> The left panel lists the log levels and the fast
        fields in your results. Open a field to see its top values, then click one
        to filter by it.
      </li>
      <li>
        <strong>Histogram.</strong> The bars count matching logs over time, colored
        by level. Drag across a spike to zoom in on it.
      </li>
      <li>
        <strong>Results.</strong> Choose which fields to show as columns, or fold
        consecutive repeats into one row with a count.
      </li>
      <li>
        <strong>Saving and sharing.</strong> Save the searches you repeat, send a
        teammate a link, or export up to 10,000 logs as NDJSON, CSV, or plain text.
      </li>
    </ul>

    <h2>Open a log to see its trace</h2>
    <p>
      Click a log and a drawer opens over the results. <strong
        >Parameters</strong
      >
      lists its fields, and you can filter your search from there.
      <strong>Context</strong> shows the lines around it from the same service, pod,
      or host.
    </p>
    <p>
      When a log carries a trace ID, the drawer also has a <strong>Trace</strong
      >
      tab. You can follow the request without leaving your search.
    </p>
    {@render screenshot(logTrace)}

    <h2>Read a trace from top to bottom</h2>
    <p>
      The trace page draws the request as a waterfall. Each row is a span,
      indented under the span that called it and colored by service, and the bar
      shows when it ran and for how long. Drag across the strip above the
      waterfall to zoom, or search for a span by name, service, or attribute.
    </p>
    <p>
      Select a span to open its details. You can compare its own time with the
      time spent in its child spans, read its attributes and exceptions, and see
      the database calls below it grouped by query. A query with a high call
      count can point to an N+1 problem. With OpenTelemetry logs, you can jump
      from a span to the logs it produced.
    </p>
    {@render screenshot(traceDetail)}

    <h2>Find slow and failing spans</h2>
    <p>
      Use the Traces page when you don't have a trace ID yet. Filter by service,
      duration, or error status, and three charts show latency, error rate, and
      span count for what matches. The <strong>Operations</strong> tab groups spans
      by name, with an error rate and p95 latency for each. Click an operation to
      see its spans, then open one to read the full trace.
    </p>
    {@render screenshot(traces)}

    <h2>Check the health of each service</h2>
    <p>
      The Services page calculates request rate, error rate, and latency from
      the OpenTelemetry spans in your Quickwit trace index. It lists the
      services with the highest error rate first.
    </p>
    {@render screenshot(services)}
    <p>
      Click a service to open its own page. <strong>Operations</strong> ranks
      the requests it handles by total time, <strong>Dependencies</strong> ranks
      its outbound calls, and <strong>Errors</strong> lists its failing spans. In
      the example below, checkout calls account for most of the frontend's total call
      time. Each row links to the matching traces.
    </p>
    {@render screenshot(dependencies)}

    <h2>Does Quickwit have authentication?</h2>
    <p>
      Quickwit has no user accounts or login. It accepts any client that can
      reach it unless you turn on mutual TLS, which makes clients present a
      certificate. Quickwit ships with mutual TLS off.
    </p>
    <p>
      Rootprint adds the sign-in. Keep Quickwit on a private network, and your
      team signs in to Rootprint with a password, Google, GitHub, or an OpenID
      Connect provider. Users can read all logs and traces. Admins also manage
      people, indexes, and API keys.
    </p>

    <h2>Manage indexes from the browser</h2>
    <p>
      Admins can create an index from a form, change its retention, and add
      Kafka, Kinesis, or S3 (through SQS) sources without calling the Quickwit
      API. Each index has a page with its document count, size, compression
      ratio, and last event time.
    </p>

    <h2>Let AI agents search Quickwit</h2>
    <p>
      Rootprint includes a read-only <a href="{docsUrl}/api/mcp">MCP server</a>.
      Give Claude Code, Cursor, or another MCP client a personal API key, and it
      can search logs, count them over time, find slow or failing spans, and
      read a trace.
    </p>

    <h2 id="connect" class="anchor">
      Connect Rootprint to an existing Quickwit
    </h2>
    <p>
      You need Quickwit 0.9.0 or later. Start Rootprint with Docker Compose, set
      <code>QUICKWIT_URL</code> to your Quickwit, and your indexes appear in
      Rootprint. OpenTelemetry logs need no extra setup. For other logs with a
      timestamp field, you choose which fields hold the level, message, and
      trace ID. Traces come from one index,
      <code>otel-traces-v0_9</code> unless you set another.
      <a
        href="{docsUrl}/install/docker-compose#connect-to-an-existing-quickwit-instance"
        >Follow the setup guide</a
      >.
    </p>

    <h2>Other ways to search Quickwit</h2>
    <p>Rootprint runs alongside the other tools you use with Quickwit:</p>
    <ul>
      <li>
        <strong>Quickwit's built-in UI</strong> runs test queries and shows raw results.
      </li>
      <li>
        <strong>Grafana</strong> can search Quickwit logs and traces through
        Quickwit's
        <a href="https://github.com/quickwit-oss/quickwit-datasource"
          >data source plugin</a
        >.
      </li>
      <li>
        <strong>Jaeger</strong> can
        <a
          href="https://quickwit.io/docs/distributed-tracing/plug-quickwit-to-jaeger"
          >read traces from Quickwit</a
        >, but not logs.
      </li>
    </ul>
  </article>

  <section class="section">
    <h2>Try Rootprint</h2>
    <p class="muted summary">
      Rootprint is free and Apache-2.0. Connect it to the Quickwit you already
      run, or start with the bundled one. The code is on <a href={githubUrl}
        >GitHub</a
      >.
    </p>
    <div class="actions">
      <a
        href="{docsUrl}/quickstart"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-primary btn-lift">Get started</a
      >
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-ghost desktop-only">Live demo</a
      >
    </div>
  </section>
</div>

<style>
  .intro {
    padding: 56px 0 36px;
  }

  .intro p {
    max-width: 72ch;
    margin-top: 20px;
    font-size: 15px;
  }

  .prose {
    padding-bottom: 56px;
    overflow-wrap: anywhere;
  }

  .prose h2 {
    margin: 40px 0 12px;
    font-size: 22px;
  }

  .prose p,
  .prose ul {
    margin: 12px 0;
  }

  .prose ul {
    padding-left: 20px;
    list-style: square;
  }

  .prose li + li {
    margin-top: 6px;
  }

  .prose strong {
    font-weight: 600;
  }

  .prose a {
    color: var(--primary-strong);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 2px;
  }

  .prose code {
    padding: 0.1em 0.35em;
    background: var(--base-300);
    font-size: 0.9em;
  }

  .frame {
    margin: 24px 0;
  }

  .prose > .frame:first-child {
    margin-top: 0;
  }

  .summary {
    margin-top: 12px;
  }

  .summary a {
    text-decoration: underline;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 24px;
  }

  @media (max-width: 720px) {
    .intro {
      padding-top: 40px;
    }
  }
</style>
