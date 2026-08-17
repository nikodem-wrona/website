## 1. Project Foundation

- [x] 1.1 Create the minimal pnpm-managed Astro package manifest, lockfile, static Astro configuration, strict TypeScript configuration, and source/public/test directories without adding a UI framework or server adapter.
- [x] 1.2 Add only the approved runtime and development dependencies for Astro, sitemap generation, Astro diagnostics, formatting, linting, Playwright, accessibility scanning, and Lighthouse verification; expose exact development, format, lint, type-check, test, build, preview, and verification scripts.
- [x] 1.3 Configure formatting for Astro, TypeScript, CSS, JSON, and Markdown plus linting for Astro and TypeScript, and exclude generated output and local artifacts.
- [x] 1.4 Add centralized typed site configuration and repository-local homepage content, using conspicuous replaceable values for the unresolved company name, canonical URL, and public email.

## 2. Document Shell and Visual System

- [x] 2.1 Build the shared semantic layout with language, viewport, skip link target, canonical/search/social metadata, favicon links, branded share-image data, and organization/founder JSON-LD generated from site configuration.
- [x] 2.2 Add licensed, optimized, self-hosted Inter and IBM Plex Mono WOFF2 assets with attribution, preload only the primary face, and retain robust system-font fallbacks.
- [x] 2.3 Implement global reset, color/type/spacing/focus/motion tokens, responsive grid primitives, accessible selection and focus states, and reduced-motion overrides in plain CSS.
- [x] 2.4 Create favicon and 1200×630 social-share assets plus a restrained code-native technical motif that is decorative and hidden from assistive technology.

## 3. Homepage Experience

- [x] 3.1 Implement the persistent header, responsive navigation, company wordmark, conversation action, and hero with the approved label, headline, supporting copy, and primary/secondary actions.
- [x] 3.2 Implement the "When to call us" and four numbered capability sections with complete plan-aligned copy and semantic list/card structures.
- [x] 3.3 Implement the five engagement models and operating principles sections, keeping the framing outcome-oriented and explicitly rejecting headcount sales.
- [x] 3.4 Implement the founder-led About section with the approved biography and contextual mentions of Schoolhub, Pickatale, and Brainhub without case-study or client-logo presentation.
- [x] 3.5 Implement the direct contact section and footer, preserving a visible selectable email address, valid native email links, and no contact form.
- [x] 3.6 Refine layouts at 320px mobile and 1440px desktop widths, verify readable line lengths and no page-level horizontal overflow, and apply restrained hover/line transitions with reduced-motion behavior.

## 4. Email Conversion

- [x] 4.1 Wire every hero, header, and contact email destination to the single configured public address and verify consistent `mailto:` output.
- [x] 4.2 Add the minimal Clipboard API enhancement for "Copy email" with visible and `aria-live` success feedback plus a failure message that preserves the manual-copy path.

## 5. Discovery, Hosting, and Documentation

- [x] 5.1 Configure sitemap generation and add a canonical-origin `robots.txt`; verify the production build exposes the homepage sitemap and crawler directives.
- [x] 5.2 Add Cloudflare Pages `_headers` for content-type sniffing protection, frame denial, referrer policy, and permissions restrictions without adding a server runtime or an unverified strict CSP.
- [x] 5.3 Document the Cloudflare Pages build command and output directory, the post-deployment Web Analytics enablement/smoke test, and the production identity values that must replace placeholders before launch.
- [x] 5.4 Update `README.md` and `AGENTS.md` with the implemented project structure and the exact install, development, format, lint, type-check, browser-test, production-build, preview, performance, and full-verification commands.

## 6. Automated and Visual Verification

- [x] 6.1 Configure Playwright mobile and desktop projects against the built preview and add accessibility scans that fail on serious or critical violations.
- [x] 6.2 Add browser coverage for semantic navigation targets, keyboard traversal and visible focus, native email links, selectable no-JavaScript contact content, and reduced-motion behavior.
- [x] 6.3 Add clipboard success and denial coverage that verifies the copied value and both programmatically announced feedback paths.
- [x] 6.4 Add generated-output checks for canonical/search/social metadata, JSON-LD identity consistency, the branded share image, sitemap, robots file, security headers, and static server-independent HTML.
- [x] 6.5 Configure Lighthouse CI against the production preview with minimum category scores of 0.95 for performance and 1.0 for accessibility, best practices, and SEO.
- [x] 6.6 Run every configured format, lint, type-check, browser-test, build, and performance command; review keyboard and reduced-motion behavior; and capture final 320px and 1440px screenshots for visual handoff.
