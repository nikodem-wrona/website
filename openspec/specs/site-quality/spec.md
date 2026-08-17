# Site Quality Specification

## Purpose

Defines the accessibility, discoverability, privacy, static-delivery, and verification qualities required for the consulting site to be trustworthy in production.

## Requirements

### Requirement: Semantic and keyboard-accessible document
The page SHALL use valid semantic landmarks and heading order, include a keyboard-accessible skip link, expose descriptive accessible names for controls, preserve visible focus indication, and allow every action to be reached and operated without a pointing device.

#### Scenario: Keyboard-only navigation
- **WHEN** a visitor traverses the page using only the keyboard
- **THEN** the skip link, header navigation, primary actions, copy control, and email links receive visible focus in a logical order and can be activated

#### Scenario: Automated accessibility evaluation
- **WHEN** the production page is checked by the configured automated accessibility test at mobile and desktop widths
- **THEN** no serious or critical accessibility violations are reported

### Requirement: Sufficient contrast and motion control
Text, controls, and focus indicators SHALL meet WCAG 2.2 AA contrast expectations, and all non-essential animation or smooth scrolling SHALL be disabled when the visitor requests reduced motion.

#### Scenario: Reduced motion is requested
- **WHEN** the browser reports `prefers-reduced-motion: reduce`
- **THEN** decorative transitions, line traces, and smooth scrolling are removed or made effectively instantaneous without hiding content

### Requirement: Static progressive enhancement
The production build SHALL emit a complete static HTML homepage that contains all marketing content, navigation targets, and native email links without depending on application JavaScript. Client-side application code SHALL be limited to the copy-email enhancement.

#### Scenario: Scripts are unavailable
- **WHEN** the generated homepage is loaded with JavaScript disabled
- **THEN** all content, in-page navigation, the visible email address, and `mailto:` actions remain available

#### Scenario: Static output is inspected
- **WHEN** the production build completes
- **THEN** the deployable output can be served as static assets without an application server or server runtime adapter

### Requirement: Search and social metadata
The homepage SHALL provide a unique title, meta description, canonical URL, robots directive, Open Graph metadata, social-card metadata, a share image, and an English document language. Public URLs and identity values SHALL remain consistent across these fields.

#### Scenario: Search crawler reads the homepage
- **WHEN** a crawler parses the generated document head
- **THEN** it finds indexable canonical metadata whose title and description describe special-project engineering and whose URL matches the configured production site

#### Scenario: Homepage is shared
- **WHEN** a social crawler reads the generated document head
- **THEN** it finds the page title, description, canonical URL, and an absolute URL for an appropriately sized branded share image

### Requirement: Structured organization and founder data
The homepage SHALL include valid JSON-LD describing the consulting organization and Nikodem Wrona as its founder, using the same public identity, URL, and contact details shown elsewhere on the site.

#### Scenario: Structured data is parsed
- **WHEN** a structured-data validator evaluates the homepage
- **THEN** it can parse the organization and person entities and associate the founder with the organization without conflicting identity values

### Requirement: Crawl discovery assets
The deployed site SHALL expose a sitemap containing the canonical homepage and a `robots.txt` file that permits public crawling and references that sitemap.

#### Scenario: Crawler requests discovery files
- **WHEN** a crawler requests `/sitemap-index.xml` and `/robots.txt`
- **THEN** both resources respond successfully and reference URLs on the configured canonical origin

### Requirement: Privacy-conscious production analytics
The production site SHALL support Cloudflare Web Analytics and SHALL NOT add advertising trackers, marketing cookies, local-storage identifiers, or a consent-dependent analytics stack. Analytics SHALL not block content or contact actions.

#### Scenario: Analytics is enabled on Cloudflare Pages
- **WHEN** the deployed Pages project has Web Analytics enabled and a deployment completes
- **THEN** the analytics beacon is present on the valid HTML page while the page remains usable if the beacon is blocked

#### Scenario: Visitor storage is inspected
- **WHEN** the production homepage is loaded and only the planned analytics is active
- **THEN** the site does not create analytics cookies or persistent browser-storage identifiers

### Requirement: Automated production verification
The project SHALL provide repeatable commands that check formatting, lint rules, strict TypeScript and Astro diagnostics, browser behavior, accessibility, metadata, and the production build. Material visual behavior SHALL be reviewed at mobile and desktop widths.

#### Scenario: Full verification succeeds
- **WHEN** all documented verification commands run against the implementation
- **THEN** they complete successfully and exercise the copy interaction, keyboard navigation, reduced-motion behavior, metadata, discovery assets, and production output
