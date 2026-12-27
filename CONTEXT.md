# Task routing

| Task | Go to |
|------|-------|
| Add, remove or correct a fact | `stages/01-research/CONTEXT.md` |
| Change wording, layout, type or color | `stages/02-design/CONTEXT.md` |
| Change the page's code, or fix a bug | `stages/03-build/CONTEXT.md` |
| Rebuild from new source material | All three stages, in order |

Flow: source document → `01-research` → `02-design` → `03-build` → `site/`

Every stage also reads `_config/privacy.md`. Stages that write copy read `_config/voice.md`.
