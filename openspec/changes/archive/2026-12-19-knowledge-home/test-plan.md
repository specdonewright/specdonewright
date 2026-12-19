# Test plan delta

No living test plan exists; `npm test` and `npm run team:check` are the checks. Automated checks live in
`scripts/knowledge-home.test.mjs` (task 2.1-2.3), which reads files from `REAL_ROOT`. It must be seen failing before the
README and template edits (task 1.x) and passing after.

## Scenario coverage

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| A role finds the knowledge role | Unit: `knowledge-home.test.mjs` reads the planning README `## Doc roles` table; asserts a `knowledge` row with "lasting facts", a source link wording, Architect as owner, Product as reviewer | Task 2.1 |
| A planning-only install | Unit: same test asserts the row is in `layers/planning/.claude/team/README.md` and not only in a delivery file | Task 2.3 |
| A fact fails the test | Unit: README holds the admission test (lasting, a future session needs it, no code/spec/evidence record holds it, links to source). Reading check: wording tells a role not to add a fact a spec holds | Task 2.1 |
| Run narrative stays in the change | Unit: README says method, run narrative, dated logs, commands stay in the change, linked, and "nothing is dropped silently". Reading check of the paragraph | Task 2.1 (wording fixed to name this) |
| Adding to a page under the limit | Unit: README holds the "about 250 lines" limit and the three checks before adding a line. Reading check: the three checks match the spec (admission and worth tokens; knowledge page not architecture doc; page read and stale text removed) | Task 2.1 |
| A page over the limit | Unit: README holds "may not grow" and check (c) removes or shortens stale text. Reading check | Task 2.1 |
| A profile changes the limit | Unit: README holds "a profile may set another number". Reading check: rule is stated in terms of the limit, not a fixed number only | Task 2.1 |
| A project fills in its doc map | Unit: `templates/team-profile.md` doc map hint says to add a knowledge row or write it as not used | Task 2.2 |
| (Requirement) README requires no automated size check | Unit: negative assertion that README does not require a script or check for size | Task 2.1 |

## Beyond unit tests

- Regression: `scripts/doc-roles.test.mjs` still passes with the new row (task 2.4); `npm run team:check` passes.
- Size: net +9 README, +1 template, core +10 (task 1.4); a reading check against design "Edits and size".
- Reading check (Architect, final check): the README paragraph matches design Edit 2 and owner decision 2.

## Promote at archive

No living test plan exists, so nothing is promoted. `scripts/knowledge-home.test.mjs` stays in the suite.
