# Consulting Company Website Plan

## Recommended direction

Launch V1 as a one-page, founder-led special-projects engineering firm rather than a broad software consultancy.

The central promise:

> We solve unusual engineering problems and leave behind production systems—not rented headcount.

## Positioning

### Primary audience

- CTOs, technical founders, and Heads of Engineering
- EU startups, scale-ups, and innovation teams
- Primarily AI, EdTech, and FinTech organizations
- Teams facing an important, ambiguous, or technically risky initiative

### Typical reasons to contact the company

- An AI prototype needs to become a reliable product.
- An agentic workflow must work safely with real users and data.
- A project crosses AI, backend, mobile, data, and infrastructure boundaries.
- An existing system is stalled, fragile, or difficult to scale.
- The company needs senior technical judgment rather than additional workforce.

## Differentiation

The company should be built around five principles:

1. **Problem-first engagements**  
   Clients bring difficult outcomes, not job descriptions.

2. **Production is the baseline**  
   Architecture, testing, deployment, observability, security, and maintainability are part of the work.

3. **Across-system expertise**  
   The company can follow a problem across AI, backend, data, infrastructure, and product surfaces.

4. **Small specialist teams**  
   Clients have direct access to experienced engineers without layers of account management.

5. **Clear exit and handover**  
   The client receives a working system, documentation, and internal capability—not permanent dependency.

Suggested positioning line:

> Special-project engineering for software that cannot afford to fail.

Alternative hero line:

> Engineering for problems that don't fit a template.

## V1 website structure

The reference site, [Torin Cyber Group](https://torincyber.com/), uses a strong pattern: a direct opening claim, numbered services, a short operating philosophy, and an uncomplicated contact section. The website should borrow that discipline while developing a more technical and distinctive identity.

### 1. Header

- Company wordmark
- Expertise
- Approach
- About
- Email
- Compact, persistent **Start a conversation** action

### 2. Hero

**Label:** SPECIAL PROJECTS / EUROPE

**Headline:**

> Engineering for problems that don't fit a template.

**Supporting copy:**

> We design and deliver production-grade AI agents, software platforms, data systems, infrastructure, and mobile products for technically demanding projects.

**Primary action:** Email Nikodem  
**Secondary action:** Explore our capabilities

The hero should communicate competence and restraint rather than trying to explain every service.

### 3. When to call us

- The project is important but technically uncertain.
- The prototype works, but the production path does not.
- The problem crosses several engineering disciplines.
- Reliability, security, or scale genuinely matters.
- The client needs ownership of an outcome—not another contractor.

This section should attract the right prospects while quietly rejecting staff-augmentation requests.

### 4. Capabilities

Use four broad capability groups instead of a long technology list.

#### 01 — Agentic AI systems

- Educational AI agents
- Video-generation workflows and orchestration
- Evaluation, guardrails, integrations, and production operation

#### 02 — Production software

- Backend platforms and APIs
- Web and mobile products
- Legacy modernization and performance work

#### 03 — Data and infrastructure

- Data pipelines and processing systems
- Cloud infrastructure and deployment
- Reliability, observability, and DevOps

#### 04 — Technical rescue and advisory

- Architecture reviews
- Difficult project recovery
- Fractional technical leadership
- Technical feasibility and delivery planning

### 5. Engagement models

Present these as ways to solve problems rather than items for sale:

- **Assess:** technical investigation, audit, or feasibility study
- **Design:** architecture and delivery roadmap
- **Build:** hands-on implementation and production launch
- **Recover:** stabilization of a delayed or fragile system
- **Advise:** ongoing senior technical guidance

Each engagement should begin with a defined problem and finish with an explicit outcome.

### 6. Operating principles

- Senior people stay close to the work.
- We communicate risks early.
- We design for real operational conditions.
- We avoid unnecessary technology.
- We document decisions and transfer knowledge.
- We do not sell headcount.

### 7. About

Present the company as independent while being transparent that it is founder-led:

> Founded and led by Nikodem Wrona, a software engineer with experience building EdTech products, backend platforms, infrastructure, and AI systems—from full-stack engineering to technical leadership and founding-engineer responsibilities.

Mention Schoolhub, Pickatale, and Brainhub in the biography, but avoid creating a separate case-study or client-logo section for V1.

### 8. Contact

Keep it direct:

> Have a difficult engineering problem?

> Send a short description of the project, its current state, and what is at risk. You'll receive a direct response—not a sales sequence.

Use a visible email address with **Copy email** and **Open email client** actions. A contact form is not necessary for V1.

## Visual identity

The intended character is **private technical lab meets trusted engineering firm**.

- Near-black, warm white, and graphite only
- Large editorial typography
- Neutral sans-serif paired with restrained monospaced labels
- Strong grid, thin rules, reference numbers, and technical annotations
- Generous whitespace
- Subtle system-diagram or blueprint motifs
- Minimal animation: line traces, inverted hover states, and precise transitions
- Optional high-contrast monochrome portrait later

Avoid:

- Matrix green
- Glitch effects everywhere
- Hooded-hacker imagery
- AI brains, robots, glowing circuits, and stock photography
- Excessive terminal windows
- Claims such as “revolutionary,” “world-class,” or “cutting-edge”

The hacker quality should come from precision, hidden detail, and technical fluency—not visual clichés.

## Scope and implementation

V1 should be:

- One responsive English-language page
- Static-first and extremely fast
- Accessible, with reduced-motion support
- Search optimized for specialist software and AI consulting
- Equipped with social-sharing metadata and structured company/person data
- Connected to lightweight, privacy-conscious analytics
- Designed around email conversion
- Easy to expand into separate Work, Insights, and Expertise pages

Deliberately exclude from V1:

- Case studies
- Blog or CMS
- Complicated lead forms
- Pricing tables
- Chatbot
- Large technology-logo walls
- Excessive animation

## Technology stack decision

V1 will use a deliberately small, static-first stack:

- **Framework:** Astro, using its default static output
- **Language:** TypeScript in strict mode
- **Components:** native Astro components, without React or another client UI framework
- **Styling:** plain CSS with custom properties, shared design tokens, and component-scoped styles
- **Interactivity:** native browser APIs and the smallest practical client-side TypeScript; the initial use case is copying the email address
- **Content:** repository-local content for V1, with Astro content collections available if Work or Insights pages are introduced later
- **Assets:** Astro's asset pipeline for images and self-hosted web fonts
- **SEO:** a shared layout for canonical URLs, Open Graph and social metadata, JSON-LD, sitemap generation, and `robots.txt`
- **Hosting:** Cloudflare Pages, publishing the static `dist/` output without a server runtime or Cloudflare adapter
- **Analytics:** Cloudflare Web Analytics as the initial lightweight, privacy-conscious analytics service
- **Package management:** pnpm on the active Node.js LTS release
- **Verification:** Astro type checking, browser-level tests for the critical interactions and accessibility, and automated production-build and performance checks

Do not add a CMS, database, backend, component library, CSS framework, animation library, or server-side rendering for V1 unless a new requirement clearly justifies it. In particular, React and Tailwind are not part of the accepted baseline.

This decision favors generated semantic HTML, minimal browser JavaScript, a small dependency surface, and straightforward future expansion. Hand-written HTML would satisfy the first release, but Astro provides reusable layouts, consistent metadata, asset handling, and a clean path to additional content pages without imposing an application runtime.

## Delivery plan

1. Select the company name and domain direction.
2. Finalize the positioning and messaging hierarchy.
3. Write complete homepage copy.
4. Create a low-fidelity content wireframe.
5. Establish the monochrome identity and type system.
6. Produce the high-fidelity responsive design.
7. Build the site and email interaction.
8. Test accessibility, performance, SEO, and mobile layouts.
9. Launch and measure qualified email inquiries.

## Recommended next step

Run a small naming and identity exercise covering three company directions:

1. Surname-led
2. Abstract specialist firm
3. Special-projects brand

After selecting a direction, write the complete homepage copy and create the first wireframe.
