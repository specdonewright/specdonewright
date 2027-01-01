How to build: design Engineering notes and [test-plan.md](test-plan.md) (`kw`, `kc`, `kh`, `rr`, `ap`, `it` are its
names for the test files). Write each test first and see it fail on the old text; one that only keeps old words gets a
planted copy. Copy approved text whole from the proposal.

## 1. Core text and its tests [agent: team-engineer]

- [x] 1.1 Core README, items 2-7, 17, 18, 22, with `kw` (rule paragraph, reading by subject, missing row), `kc` (check never skipped, `Knowledge: none, <why>` is a good answer and "say nothing" is gone, no page fits, roles propose and the Architect admits, the README limits the apprentice wait to a delivery-flow run) and `kh` (higher bar, admission test, no more firmly than its source, split or flag, checks (a) and (c) for the architecture doc, "domain" and subject link text, the architecture doc's owner).
- [x] 1.2 In `kc`, the "one yes" test also checks "save what the Architect leaves out, with why".
- [x] 1.3 `planning.md` items 8, 13, 14, 21 and the `team-product` skill (item 8), with `rr`: Knowledge is the fourth step, its count and what to cut; the First run seeds both docs, keeps a mapped doc and never guesses; Product's write scope; spikes. Each with a planted copy.
- [x] 1.4 In `rr`, the First run test checks that the run stops, as well as naming the "top ready item"; add a roadmap review assertion that proposals go to the notes file with a reason and the order is not changed.
- [x] 1.5 In `it`, drop only the code span `## Data` from `planning.md` before the planning-only match, and check that a planted Data-role mention beside it is still reported (design decision 5).
- [x] 1.6 `delivery.md` items 9, 12 ("Either way," form, decision 6), 18, 19 and the Chores sentence (decision 4), with `kc` (step 7, Chores: Product reads the diff where the Architect made the edit) and `kw` (step 9 links).
- [x] 1.7 `team-lead` skill (item 10), the `review-notes.md` schema template (item 11) and the `team-planning-lead` skill (item 27, placed as decision 7), with `kw` (steps 3 and 4, heading above Owner decisions, planning lead step 4 and "Done when").
- [x] 1.8 `templates/team-profile.md` (items 7, 16), with `kh` (template hint) and `kw` (vision text, old wording gone).
- [x] 1.9 Commit the text (tests install from `HEAD`), run `npm test`, `npm run team:check` and `openspec validate keep-what-lasts --strict`, and report `git diff --numstat` against design decision 1.

## 2. The apprentice [agent: team-engineer]

Starts only after `add-apprentice` is archived. If that happens before group 1 is ready, both groups share one branch and pull request.

- [x] 2.1 Rebase, then compare each MODIFIED `apprentice` requirement in this change's delta with the archived one; report any late edit to the Architect before building.
- [x] 2.2 `team-apprentice` skill, items 15, 25, 26, at no more than 91 lines (stop and flag if it does not fit), with `ap`: U4 moves from 85 to 91 with the reason in a comment; W8 keeps its title, requires the new sentence and the old one gone; new tests for item 25 inside "Start or pick up" and item 26 as step 3 of "When the work ends" (after step 2, covers no record, says none and why, the Architect edits on yes or hold).
- [x] 2.3 Commit, run `npm test` and `npm run team:check`, and report `git diff --numstat` against design decision 1.

## 3. Archive pull request [agent: team-architect]

- [ ] 3.1 Add S8 to `docs/VISION.md`, and update the R52 row in `ROADMAP.md` with its state at that time.
- [ ] 3.2 Add a `CHANGELOG.md` "Unreleased" entry, with the note to run a roadmap review after upgrading.
- [ ] 3.3 In the profile's `knowledge` row, make the link text its subject.
- [ ] 3.4 Correct the stale Purpose lines of the `knowledge-capture`, `knowledge-home`, `first-run`, `roadmap-review-mode` and `planning-lead` specs.
- [ ] 3.5 Run this change's own knowledge capture under the new rule and report it as one sample, not as proof that roles follow it.
