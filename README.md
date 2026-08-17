# Consulting Company Website

A static, founder-led special-project engineering website built with Astro. The V1 product,
content, visual direction, and durable technical decisions live in
[plans/website-plan.md](plans/website-plan.md).

## Launch checkpoint

The site intentionally uses conspicuous non-production identity values. Before any production
deployment, replace `name`, `url`, and `email` in `src/config/site.ts`, then rerun `pnpm verify` and
review the generated metadata, sitemap, robots file, share card, and contact links.

## Requirements

- Node.js 22.12 or newer
- pnpm 10.24 or newer
- Chromium for browser and Lighthouse verification

## Setup

```sh
pnpm install
pnpm exec playwright install chromium
```

## Commands

| Command                 | Purpose                                                                         |
| ----------------------- | ------------------------------------------------------------------------------- |
| `pnpm dev`              | Start the local Astro development server.                                       |
| `pnpm format`           | Format Astro, TypeScript, CSS, JSON, and Markdown files.                        |
| `pnpm format:check`     | Check formatting without changing files.                                        |
| `pnpm lint`             | Lint Astro and TypeScript source.                                               |
| `pnpm typecheck`        | Run strict Astro and TypeScript diagnostics.                                    |
| `pnpm test:browser`     | Build and run Playwright at 320px and 1440px widths.                            |
| `pnpm test:output`      | Check an existing `dist/` build's metadata and static assets.                   |
| `pnpm test`             | Build, check generated output, and run the browser suite.                       |
| `pnpm build`            | Generate the production site in `dist/`.                                        |
| `pnpm preview`          | Serve the production build locally.                                             |
| `pnpm test:performance` | Build and enforce Lighthouse category budgets.                                  |
| `pnpm verify`           | Run formatting, lint, type-check, browser/output, build, and Lighthouse checks. |

## Project structure

```text
src/
├── components/       semantic homepage sections and the copy-email enhancement
├── config/site.ts    launch identity, canonical origin, and shared metadata
├── content/home.ts   typed homepage lists and descriptions
├── layouts/          shared HTML shell, metadata, and JSON-LD
├── pages/            static homepage and generated robots route
└── styles/           reset, tokens, typography, layout, and motion rules
public/               fonts, licenses, icons, share image, and Cloudflare headers
tests/browser/        Playwright behavior and accessibility coverage
tests/output.test.mjs generated static-output checks
tests/screenshots/    final 320px and 1440px visual handoff images
```

The implementation uses native Astro components, strict TypeScript, plain CSS, and one small
client-side script for copying the public email. It has no UI framework, CSS framework, server
adapter, CMS, backend, or analytics credential.

## Cloudflare Pages

Connect the repository as a Cloudflare Pages project with:

- Build command: `pnpm build`
- Build output directory: `dist`
- Node.js version: 22.12 or newer

The committed `public/_headers` file is copied to the deployment and provides content-type
sniffing protection, frame denial, a conservative referrer policy, and restricted browser
permissions. A strict CSP is deliberately deferred until it can be tested with Cloudflare's
injected analytics beacon.

After the identity checkpoint passes and a preview deployment is healthy, enable Web Analytics in
the Pages project's Metrics settings and trigger a new deployment. Smoke-test the deployed HTML
for Cloudflare's beacon, confirm its request in the browser network panel, and confirm the page and
email actions still work when that request is blocked. No analytics token, cookie, local-storage
identifier, or consent-dependent tracker belongs in this repository.

## Review checklist

- Run `pnpm verify`.
- Inspect `tests/screenshots/homepage-mobile-320.png` and
  `tests/screenshots/homepage-desktop-1440.png`.
- Traverse every action with the keyboard and confirm the visible focus indicator.
- Emulate `prefers-reduced-motion: reduce` and confirm scrolling and transitions are removed.
- Verify the visible address, native email links, and both clipboard feedback paths.
- Confirm the final company name, canonical domain, public email, and social identity are approved.
