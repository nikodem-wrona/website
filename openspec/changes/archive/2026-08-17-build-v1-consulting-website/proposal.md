## Why

The consulting business needs a credible public presence that turns technically demanding prospects into direct conversations while clearly differentiating outcome ownership from staff augmentation. The existing website plan defines the V1 positioning and constraints, but there is not yet a deployable site.

## What Changes

- Introduce a one-page, English-language consulting website with the planned header, hero, qualification, capabilities, engagement, principles, founder, and contact content.
- Establish the restrained monochrome visual system and responsive editorial layout described in `plans/website-plan.md`.
- Add direct email conversion through a visible address, native email-client links, and an accessible copy-email interaction.
- Add canonical, search, social-sharing, sitemap, robots, organization, and founder metadata.
- Add privacy-conscious Cloudflare Web Analytics without introducing a consent-dependent tracking stack.
- Scaffold a static Astro application with strict TypeScript, native Astro components, plain CSS, minimal browser JavaScript, and verification for accessibility, critical interactions, metadata, and production output.
- Keep the company name, canonical site URL, public email address, and analytics token centralized and replaceable; final production values are required before launch.

## Capabilities

### New Capabilities

- `consulting-homepage`: The responsive one-page marketing experience, content hierarchy, navigation, positioning, and visual presentation.
- `email-conversion`: Direct contact actions for viewing, copying, and opening the public email address with accessible user feedback.
- `site-quality`: Accessibility, reduced-motion behavior, metadata, structured data, indexing assets, analytics, and production-quality static delivery.

### Modified Capabilities

None.

## Impact

- Adds the first application scaffold and conventional Astro source, public asset, test, and configuration files.
- Adds development dependencies needed for Astro type checking, formatting/linting, browser-level verification, sitemap generation, and production checks; no client UI framework or runtime backend is introduced.
- Updates `README.md` and `AGENTS.md` with the exact commands and repository layout created by the implementation.
- Produces static `dist/` output suitable for Cloudflare Pages and connects the deployed page to Cloudflare Web Analytics once production values are supplied.
