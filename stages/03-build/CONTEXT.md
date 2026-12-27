# 03 Build

Make the page and prove it works.

## Inputs

| Source | Location | Scope | Why |
|--------|----------|-------|-----|
| Final copy | `../02-design/output/copy.md` | Full file | Exact words |
| Design spec | `../02-design/output/design.md` | Full file | Layout, type, color |
| Privacy rules | `../../_config/privacy.md` | Full file | What must stay out |
| Site rules | `references/site-rules.md` | Full file | Technical limits |

## Process

1. Edit the files in `site/`. Use the copy word for word.
2. Open the page at 360, 768 and 1440px wide, in light and dark.
3. Run the audit, then write the report.

## Audit

- No sideways scrolling at 360px.
- Every link and the copy button work with a keyboard.
- No requests to other hosts.
- No file in the repository breaks `privacy.md`. Search for the private values from the source document without saving them here.

## Outputs

| Artifact | Location | Format |
|----------|----------|--------|
| Website | `../../site/` | HTML, CSS, font |
| Check results | `output/report.md` | Markdown |

## Checkpoint

Nikodem reviews the page before it goes live.
