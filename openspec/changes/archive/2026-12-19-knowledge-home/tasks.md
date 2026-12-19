## 1. README and template text [agent: team-engineer]

- [x] 1.1 In `layers/planning/.claude/team/README.md`, add the `knowledge` row after the `trials` row of the doc roles table, as design Edit 1 gives it (owner Architect, Product reviews).
- [x] 1.2 In the same README, add the "Knowledge pages" paragraph after the "One home per fact" paragraph, as design Edit 2 gives it (admission test, soft limit of about 250 lines, profile may set another number, three checks, a page over the limit may not grow; no automated check required).
- [x] 1.3 In `templates/team-profile.md`, add the knowledge row hint after the `planning-notes` example in the doc map comment, as design Edit 3 gives it.
- [x] 1.4 Check the README's net is +9 lines and the template's +1 (core total +10, no cut needed).

## 2. Test [agent: team-engineer]

- [x] 2.1 Add `scripts/knowledge-home.test.mjs` (node:test, reading files from `REAL_ROOT` as `scripts/doc-roles.test.mjs` does): the planning README's `## Doc roles` table has a `knowledge` row naming Architect as owner and Product as reviewer (reuse `rolesOf` from `doc-roles.test.mjs` only if importing it does not rerun its tests; else read the table directly); the README holds the admission test, the "about 250 lines" limit, "a profile may set another number", the three checks and "may not grow"; that method, run narrative, dated logs, commands and one change's reasoning stay in the change, linked, with nothing dropped silently; and it does not require an automated size check. Write the test first and see it fail before tasks 1.1-1.2.
- [x] 2.2 In the same test, check `templates/team-profile.md` doc map hint tells the project to add a knowledge row or write it as not used.
- [x] 2.3 In the same test, check the `knowledge` row is in the planning-only README (the planning layer's own file, not delivery.md), so a planning-only install names it.
- [x] 2.4 Run `npm test` and `npm run team:check`; both pass (the doc-role test must still pass with the new row).

## 3. Archive [agent: team-lead]

- [x] 3.1 At archive, add `| knowledge | Not used yet: no knowledge pages |` after the `trials` row in `docs/process/team-profile.md` (design Edit 4).
