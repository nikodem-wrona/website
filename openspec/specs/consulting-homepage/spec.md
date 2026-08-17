# Consulting Homepage Specification

## Purpose

Defines the public one-page experience that positions the firm, qualifies prospective clients, explains its services, and leads visitors toward direct contact.

## Requirements

### Requirement: Complete one-page narrative
The site SHALL provide one English-language homepage whose content sequence includes a persistent header, hero, "When to call us" qualification section, capabilities, engagement models, operating principles, founder-led about section, and contact section.

#### Scenario: Visitor reviews the full offering
- **WHEN** a visitor reads the homepage from top to bottom
- **THEN** the page presents the positioning, qualification criteria, four capability groups, five engagement models, operating principles, founder biography, and contact invitation in a coherent sequence

#### Scenario: Visitor encounters the opening message
- **WHEN** a visitor first loads the homepage
- **THEN** the hero identifies the firm as a Europe-based special-projects engineering company, leads with "Engineering for problems that don't fit a template.", and provides primary contact and secondary capability actions

### Requirement: Navigable page structure
The header SHALL expose the company wordmark, links to Expertise, Approach, About, and contact content, plus a compact "Start a conversation" action. In-page navigation SHALL move focus or reading position to the corresponding uniquely identified section without requiring client-side application routing.

#### Scenario: Visitor follows an expertise link
- **WHEN** a visitor activates the Expertise navigation link
- **THEN** the browser navigates to the capabilities section on the same page

#### Scenario: Visitor starts a conversation from the header
- **WHEN** a visitor activates the "Start a conversation" action
- **THEN** the browser navigates to the contact section on the same page

### Requirement: Prospect qualification
The page SHALL state that the firm is suited to important but uncertain projects, difficult production paths, cross-discipline problems, and work where reliability, security, scale, or outcome ownership matters. It SHALL avoid presenting the firm as staff augmentation or rented headcount.

#### Scenario: Suitable prospect evaluates fit
- **WHEN** a technical leader scans the qualification and principles content
- **THEN** they can determine that the firm accepts ambiguous, high-consequence engineering outcomes and does not sell headcount

### Requirement: Capability and engagement presentation
The page SHALL present four numbered capability groups—Agentic AI systems, Production software, Data and infrastructure, and Technical rescue and advisory—and five outcome-oriented engagement models—Assess, Design, Build, Recover, and Advise.

#### Scenario: Visitor compares available help
- **WHEN** a visitor reaches the capabilities and engagement sections
- **THEN** each capability and engagement model has a distinct label and concise description that can be understood without a technology-logo list or pricing table

### Requirement: Founder-led company identity
The page SHALL present the company as independent and founder-led by Nikodem Wrona, summarize relevant EdTech, backend, infrastructure, AI, engineering leadership, and founding-engineer experience, and mention Schoolhub, Pickatale, and Brainhub without presenting a V1 case-study or client-logo section.

#### Scenario: Visitor reviews company credibility
- **WHEN** a visitor reads the About section
- **THEN** the founder-led operating model and relevant experience are explicit while prior company names remain biographical context rather than implied endorsements or case studies

### Requirement: Restrained responsive visual identity
The homepage SHALL use a near-black, warm-white, and graphite palette; editorial sans-serif typography; restrained monospaced labels; strong grid alignment; thin rules; reference numbers; generous whitespace; and subtle technical motifs. It SHALL remain readable and free of horizontal page overflow at mobile and desktop widths and SHALL avoid the visual clichés excluded by the website plan.

#### Scenario: Homepage is viewed on a narrow screen
- **WHEN** the viewport is 320 CSS pixels wide
- **THEN** all primary content and actions remain readable and operable without horizontal page scrolling

#### Scenario: Homepage is viewed on a wide screen
- **WHEN** the viewport is 1440 CSS pixels wide
- **THEN** the content uses the available space through a deliberate grid while preserving readable line lengths and clear section hierarchy

#### Scenario: Visual direction is reviewed
- **WHEN** the rendered homepage is inspected
- **THEN** it contains no matrix-green palette, pervasive glitch effect, hacker stock imagery, AI brain or robot imagery, glowing circuits, excessive terminal decoration, or inflated "revolutionary", "world-class", or "cutting-edge" claims
