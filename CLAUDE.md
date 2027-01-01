# Glimpse (working name)

Context and plan: `openspec/config.yaml`. Read `STATUS.md` first and update it when things change.

## Working rules
- The site and videos say openly that AI helped build it, and that design, stories and narration are human
  (`creditLine` in `site.config.json`). Keep that statement true.
- Why (owner): children should be hearing human voices and engaging with people, not "AI slop".
- **Creative work is human:** stories, narration, art, visual design, sound. AI does research, structure,
  tooling and analysis. Do not write story text or draw artwork. `src/layout.css` is layout only.
- An assumption is a decision: ask, then record the answer.
- Smallest testable version first. Levels and age ratings are version two.
- Anything that costs money or could create a bill needs the owner's approval first.
- Children: parents submit, first name or none, no faces, location data removed, a person approves each picture.
  Never commit originals.
- Features and real decisions start as an OpenSpec change.
- `main` is the only deploying branch; work on `claude/<topic>` or `feature/<topic>`.
- Tasks for the owner go in `TASKS.md` with a checkbox and in the central tracker.
- Keep explanations short.

## Shared standards and checklist
Before working here, read the private `standards` repo: `STANDARDS.md` (rules and the owner's preferences),
`PROJECTS.md` and `CHECKLIST.md`. If you cannot reach it, say so instead of guessing.
This project's own requirements are in `openspec/`. If the project departs from either, write it down here with
the reason and tell the owner.

- Before a pull request is merged or closed, write its decisions and context into `openspec/` (small fixes:
  `STATUS.md`) and open issues for what is left. The session archives when the pull request closes.

## Tasks and files
- Keep `TASKS.md` current: prioritized by phase, ticked when done.
- `design/` is not in git. Check for it before deleting, moving or re-cloning anything, and keep it.
