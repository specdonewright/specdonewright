Groups 1 and 2 are built. Group 3 replaces the section after the owner narrowed the rule to limits on written text; group
4 follows it. Merging `origin/main` in is the lead's. The owner answered Q12 and Q15 ([review notes](review-notes.md#owner-decisions)).
Exact texts: [design](design.md#decisions). No Security group: no file in the profile's production-code list changes,
and no hard stop is in reach.

## 1. Failing tests first [agent: team-engineer]

- [x] 1.1 Add `scripts/limit-flags.test.mjs` (flatten whitespace): assert the README has exactly one heading for the rule and that the section's whole body equals, with `assert.equal`, the design decision 1 text (as first built; replaced in group 3).
- [x] 1.2 In the same file, assert `delivery.md`'s Shared machine section includes `stop and report. Never take over what the human is using. Record the pid`.
- [x] 1.3 In the same file, assert the Director skill includes `Forced and delete pushes are not fully blocked: before launching, confirm branch protection covers all branches.`
- [x] 1.4 Run `node --test scripts/limit-flags.test.mjs`; all three fail, each for its missing text, before any layer edit. Edit no existing test.

## 2. Layer edits [agent: team-engineer]

- [x] 2.1 Insert the section in `layers/planning/.claude/team/README.md` before `## Credentials`, as design decision 1, whole (as first built; replaced in group 3).
- [x] 2.2 Add the sentence to Shared machine in `layers/delivery/.claude/team/delivery.md`, as design decision 3.
- [x] 2.3 Restore the warning in `layers/director/.claude/skills/team-director/SKILL.md`, as design decision 2; with no word cut; the file is 31 lines, the owner's yes, with the cap's number in `scripts/director.test.mjs` raised to 31.
- [x] 2.4 Run `npm test` and `npm run team:check`; both pass, the installed copy untouched.
- [x] 2.5 Report `git diff --numstat` for the three layer files against design decision 5; net over 10 needs the owner's yes before merge (Q12).

## 3. Rework after the owner's scope decision [agent: team-engineer]

- [x] 3.1 In `scripts/limit-flags.test.mjs`, set the heading (both places) to `Limits on written text serve the team` and `RULE` to design decision 1's body; keep the three test names, which the "Checked by" lines quote. Run it: the section test fails for the missing heading, before any layer edit.
- [x] 3.2 In `layers/planning/.claude/team/README.md`, replace the whole `## Limits and rules serve the team` section with design decision 1's, wrapped as shown. Leave the installed `.claude/team/` copy alone.
- [x] 3.3 Check the README section, the test's string, design decision 1 and the proposal's quote are the same once wrapping is flattened; edit neither design nor proposal, report a difference.
- [x] 3.4 Check every "Checked by" line in both spec deltas names a test that exists under that exact name; fix any that does not.
- [x] 3.5 In `ROADMAP.md`, set row R50's wording to the proposal's under "Roadmap rows", keeping "Ships in the M4 release (R33)"; change no other cell or row.
- [x] 3.6 Run `npm test` and `npm run team:check`; report `git diff --numstat origin/main...HEAD -- layers` against design decision 5.

## 4. Test plan after the rework [agent: team-sqe]

- [x] 4.1 Bring `test-plan.md`'s rows to the specs: remove "A limit that already says what happens"; replace "A firm rule in the way" with "The gate, a review or a round cap in the way" and "Credentials or public material" with "Security, credentials or public material"; take every other row's quoted words from the new section; drop the Q13 note and the "change of its own" note; match the table to the scenarios one for one.
- [x] 4.2 Rerun the seen-failing check on the new text in a scratch copy (a dropped qualifier, an added loophole, the firm list shortened) and record the result, replacing the old one.

## At archive (not a group)

In the archive pull request: principle 9 in `docs/PRINCIPLES.md`, as design decision 4. No `CHANGELOG.md` entry until release. No owner manual step.

## Scenario map

A task "maps" a scenario by testing the sentence that tells a role to do it, not the role's behaviour. Task 4.1 brings the
test plan's rows to the same list.

| Spec scenario | Sentence | Task |
|---------------|----------|------|
| Required work does not fit a line limit | "Never weaken ... flag it" | 3.1, 3.2 |
| A handoff calls the limit a hard wall | "whatever a handoff says" | 3.1, 3.2 |
| Something that no longer earns its place | "Trimming ... needs no flag" | 3.1, 3.2 |
| The owner reads a flag | "the limit, what it costs here, ..." | 3.1, 3.2 |
| Other work while the flag waits | "Other work goes on" | 3.1, 3.2 |
| The flag is refused | "the limit holds"; "report it as not done" | 3.1, 3.2 |
| The profile lets the lead decide | "or the lead where the profile says so"; "names the owner" | 3.1, 3.2 |
| The profile says nothing | "The owner decides ... until then the limit holds" | 3.1, 3.2 |
| A cap held in a test | "leave the test as it is until the yes" | 3.1, 3.2 |
| A second case later | "covers that case only" | 3.1, 3.2 |
| A test-held cap after the yes | "then change the number in the same change" | 3.1, 3.2 |
| The gate, a review or a round cap in the way | the closing firm list | 3.1, 3.2 |
| Security, credentials or public material | the closing firm list | 3.1, 3.2 |
| Approval is not moved | "approvals ... stay firm" | 3.1, 3.2 |
| Before a launch | restored warning | 1.3, 2.3 |
| Only some branches are protected | "covers all branches" | 1.3, 2.3 |

`own-environment` (existing spec, no delta): "Never take over what the human is using" is tasks 1.2 and 2.2.
