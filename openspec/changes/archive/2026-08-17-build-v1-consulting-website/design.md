## Context

The repository currently contains planning documents and OpenSpec configuration but no package manifest or application scaffold. `plans/website-plan.md` is the V1 source of truth, and the capability specs define the externally observable contract.

The implementation must remain static-first, use strict TypeScript and native Astro components, avoid runtime UI frameworks, and produce `dist/` assets for Cloudflare Pages. Current Astro guidance confirms that static output remains the default and recommends a strict TypeScript template. Current Cloudflare Pages guidance supports static framework builds and one-click Web Analytics injection into valid HTML.

## Goals / Non-Goals

**Goals:**

- Establish a small, conventional Astro codebase whose structure can later accommodate Work, Insights, or Expertise pages.
- Keep all core content and native contact paths in generated HTML, with JavaScript limited to copying the email address.
- Centralize identity and contact values so unresolved launch details do not spread through components or metadata.
- Make accessibility, metadata, static output, and critical contact behavior repeatably verifiable.

**Non-Goals:**

- Provisioning the Cloudflare account, purchasing or configuring the domain, or deploying from this planning change.
- Adding SSR, a Cloudflare runtime adapter, a CMS, a backend, a contact form, a client UI framework, or an animation library.
- Building V1 case studies, a blog, pricing, chatbot behavior, or additional routes beyond required discovery assets.
- Creating a generalized design system package; tokens and primitives serve this site only.

## Decisions

### 1. Scaffold a native static Astro project

Create the smallest manual Astro scaffold with `output: "static"` made explicit, `site` set from centralized configuration, and TypeScript extending Astro's strict configuration. Use native `.astro` components and no renderer integration.

This preserves complete build-time rendering and makes the hosting model obvious. The Cloudflare scaffold and Astro Cloudflare adapter were considered, but both introduce platform/runtime configuration unnecessary for plain `dist/` assets.

### 2. Separate site configuration, content, layout, and sections

Use a compact structure:

```text
src/
├── components/       focused header, section, and contact components
├── config/site.ts    company name, URL, email, and shared metadata
├── layouts/          document shell, metadata, JSON-LD, analytics-safe HTML
├── pages/index.astro page composition and section order
└── styles/           global tokens, reset, typography, and shared layout rules
```

Small repeated collections such as capabilities, engagement models, and principles remain typed repository-local data. Section components own semantic markup; the page owns narrative order. A single centralized configuration prevents placeholder or production identity values from diverging across visible copy, links, metadata, and structured data.

### 3. Build the identity with CSS, typography, and code-native decoration

Define near-black, warm-white, graphite, spacing, type scale, border, focus, and transition tokens as CSS custom properties. Self-host optimized Inter variable and IBM Plex Mono font files with system fallbacks and `font-display: swap`. Use CSS rules, reference labels, grids, and a small decorative inline SVG or CSS line diagram marked `aria-hidden`; do not introduce raster stock imagery or an animation package.

The chosen fonts are neutral, legible, and openly distributable while matching the requested editorial/technical pairing. A system-font-only treatment was considered but would make the visual identity less distinctive; display fonts were rejected because they would compromise restraint and readability.

### 4. Use progressive enhancement for copying email

Render the address and all `mailto:` links in HTML. Attach one Astro-processed module script to the copy button, call the Clipboard API on activation, and update a dedicated `aria-live="polite"` status node for success or failure. If clipboard access fails, leave the selectable address visible and instruct the visitor to copy it manually.

This avoids a framework island and preserves the complete contact path without JavaScript. A contact form was rejected by scope, and a legacy clipboard fallback was rejected in favor of a clear manual path.

### 5. Generate metadata from the same site configuration

The shared layout accepts page title and description and generates the canonical link, robots directive, Open Graph fields, social-card fields, absolute share-image URL, and JSON-LD graph for the organization and founder. Add `@astrojs/sitemap`, a public `robots.txt`, favicon assets, and a branded 1200×630 social image. Keep content HTML valid and complete so Cloudflare can inject Web Analytics after it is enabled for the Pages project.

Hand-maintaining duplicate metadata was rejected because identity changes would be error-prone. A dynamic social-image endpoint was rejected because it would require runtime or extra build complexity for one page.

### 6. Deploy static output directly to Cloudflare Pages

Use `pnpm build` as the Pages build command and `dist` as the output directory, without Wrangler or a runtime adapter. Add a public `_headers` file for `X-Content-Type-Options`, frame denial, a conservative referrer policy, and a restrictive permissions policy. Defer a strict Content Security Policy until its interaction with Astro's emitted scripts and Cloudflare's injected analytics beacon can be tested against the real deployment.

Enable Cloudflare Web Analytics from the Pages project Metrics settings so Cloudflare injects the beacon on the next deployment. This avoids storing an analytics token in the repository and allows the page to operate unchanged if analytics is blocked.

### 7. Use one browser-test path plus static checks

Configure formatting and linting for TypeScript, Astro, CSS, JSON, and Markdown; run `astro check` for strict framework/type diagnostics; use Playwright with an accessibility scanner for the generated site at mobile and desktop projects; and use a production-oriented performance check against the built preview. Browser tests cover navigation targets, email links, clipboard success/failure messaging, keyboard order, reduced motion, metadata, sitemap/robots assets, and no-JavaScript behavior.

One browser suite keeps the testing model small. A unit-test framework is not initially necessary because V1 has no reusable business logic; it can be added only when behavior grows beyond browser-level acceptance tests.

### 8. Treat launch identity as a controlled configuration checkpoint

Implementation may use conspicuous non-production placeholder values in `src/config/site.ts`, but production deployment must wait until the company wordmark, canonical URL, public email, and share identity are approved. Tests verify internal consistency rather than hard-coding those values.

This allows implementation and review to proceed without silently choosing business identity. Scattering TODO values in templates or reading them from untracked local environment files was rejected because either approach increases launch risk.

## Risks / Trade-offs

- [Final company identity and contact details are not selected] → Keep them centralized, visibly marked, and make production configuration a named launch task and review gate.
- [Self-hosted fonts add transfer weight] → Subset to required Latin glyphs, ship WOFF2 only, preload only the primary text face, and retain system fallbacks.
- [A one-page component tree can become over-factored] → Create components only for semantically distinct or interactive sections and keep short presentation fragments local to the page.
- [Clipboard permissions differ across browsers and test contexts] → Preserve a manual copy path and explicitly test both success and failure feedback.
- [Cloudflare analytics injection cannot be fully verified locally] → Validate the standard HTML shell locally and perform a production smoke test after Web Analytics is enabled.
- [Security headers can block future third-party assets] → Keep V1 third-party dependencies minimal, document each header, and add CSP only after observing the real emitted and injected scripts.
- [Automated visual and performance checks can vary by environment] → Use stable viewport assertions and generous performance budgets, then pair them with captured mobile and desktop screenshots during review.

## Migration Plan

1. Scaffold and verify the static site locally while the current planning-only repository remains the rollback point.
2. Replace all launch identity placeholders, review copy and visual screenshots, and run the full verification suite against a production build.
3. Connect the repository to a Cloudflare Pages preview using `pnpm build` and `dist`; validate headers, metadata, discovery assets, links, and contact behavior on the preview URL.
4. Attach the approved custom domain and enable Web Analytics in the Pages Metrics settings, then deploy and smoke-test the injected beacon.
5. If launch validation fails, roll back to the previous Pages deployment; because the site has no database or server state, no data migration is required.

## Open Questions

- What final company name and wordmark should replace the working identity?
- What canonical domain and public contact email should be configured before production deployment?
