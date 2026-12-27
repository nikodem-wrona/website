# nikodemwrona.dev

This is an ICM (Interpretable Context Methodology) workspace for Nikodem Wrona's personal site. Folders carry the process: each stage reads the previous stage's `output/` and writes its own.

This repository is public. Read `_config/privacy.md` before you write any file here.

## Folder map

- `CONTEXT.md`: which stage handles which task
- `_config/`: rules for every stage (voice, privacy)
- `stages/01-research/`: choose the facts
- `stages/02-design/`: decide the copy, layout and type
- `stages/03-build/`: make and check the site
- `site/`: the finished site, ready to deploy as it is

## Rules

- Load only the files listed under Inputs in the stage's `CONTEXT.md`.
- `_config/` and `references/` are stable rules. `output/` changes with each run.
- Stop at each stage's checkpoint unless Nikodem has asked for a full run.
- When a fact or a decision changes, edit it in the earliest stage that owns it, then rerun the later stages.
