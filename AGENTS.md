# Repository Guidelines

## Project Structure & Source of Truth

`plans/website-plan.md` defines the positioning, page structure, visual direction, scope, delivery sequence, and accepted technical direction for the consulting website. Keep durable product, design, and architecture decisions there. Application code lives in `src/`, public deployment assets in `public/`, browser and output checks in `tests/`, and generated production output in the ignored `dist/` directory. `src/config/site.ts` is the single source for the launch identity, canonical URL, and public email.

## Development Workflow

Use Node.js 22.12 or newer and pnpm 10.24 or newer. Install with `pnpm install` and install the test browser with `pnpm exec playwright install chromium`. The configured commands are `pnpm dev`, `pnpm format`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:browser`, `pnpm test:output`, `pnpm test`, `pnpm build`, `pnpm preview`, `pnpm test:performance`, and `pnpm verify`. Do not invent alternate commands or add production dependencies that are not clearly required by the website plan.

## Implementation Standards

- Treat `plans/website-plan.md` as the V1 scope; flag material departures before implementing them.
- Prefer a static-first, lightweight architecture with minimal client-side JavaScript.
- Use native Astro components and browser APIs by default. Treat React, another client UI framework, Tailwind, a CMS, a backend, server-side rendering, or an animation library as a material departure that requires justification before introduction.
- Build semantic, keyboard-accessible interfaces with visible focus states, sufficient contrast, and reduced-motion support.
- Keep components focused and naming descriptive. Follow the formatter and linter selected by the eventual stack rather than introducing competing style rules.
- Preserve the restrained monochrome visual direction and avoid the visual clichés explicitly excluded by the plan.
- Never commit secrets, analytics credentials, generated build output, or local environment files.

## Testing & Review

Test behavior at mobile and desktop widths. Before handing off a change, run every configured lint, type-check, test, and build command. For user-facing work, also verify keyboard navigation, reduced motion, metadata, and the email interaction. Include screenshots for material visual changes and explain any intentional deviation from the plan.

## Commits & Pull Requests

Use short, imperative commit subjects and keep commits focused. Pull requests should summarize the outcome, list verification performed, link relevant planning sections or issues, and call out accessibility, performance, SEO, or dependency impacts.
