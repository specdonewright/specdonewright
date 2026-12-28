Apply waits for the owner's answers to Q8 and Q10 in [review-notes.md](review-notes.md): they set the section's text.
Exact texts: [design](design.md#decisions). No Security group: no file in the profile's production-code list changes,
and no hard stop is in reach.

## 1. Failing tests first [agent: team-engineer]

- [ ] 1.1 Add `scripts/limit-flags.test.mjs` (flatten whitespace): assert the README has exactly one `## Limits and rules serve the team` heading and that the section's whole body equals, with `assert.equal`, the design decision 1 text for the answered variant.
- [ ] 1.2 In the same file, assert `delivery.md`'s Shared machine section includes `stop and report. Never take over what the human is using. Record the pid`.
- [ ] 1.3 In the same file, assert the Director skill includes `Forced and delete pushes are not fully blocked: before launching, confirm branch protection covers all branches.`
- [ ] 1.4 Run `node --test scripts/limit-flags.test.mjs`; all three fail, each for its missing text, before any layer edit. Edit no existing test.

## 2. Layer edits [agent: team-engineer]

- [ ] 2.1 Insert the section in `layers/planning/.claude/team/README.md` before `## Credentials`, as design decision 1 (answered variant), whole.
- [ ] 2.2 Add the sentence to Shared machine in `layers/delivery/.claude/team/delivery.md`, as design decision 3.
- [ ] 2.3 Restore the warning in `layers/director/.claude/skills/team-director/SKILL.md`, as design decision 2; the file stays at 30 lines with no word cut. If it cannot, write it whole and flag it; do not touch the test's number.
- [ ] 2.4 Run `npm test` and `npm run team:check`; both pass, the installed copy untouched.
- [ ] 2.5 Report `git diff --numstat` for the three layer files against design decision 5; net over 10 goes to the owner for a yes before merge unless already given under Q10.

## At archive (not a group)

In the archive pull request: principle 9 in `docs/PRINCIPLES.md`, as design decision 4. No `CHANGELOG.md` entry until release. No owner manual step.

## Scenario map

A task "maps" a scenario by testing the sentence that tells a role to do it, not the role's behaviour. Rows marked Q10
have shipped text only if Q10's sentences are approved; if not, Product removes the scenario from the spec.

| Spec scenario | Sentence | Task |
|---------------|----------|------|
| Required work does not fit a line limit | first two | 1.1, 2.1 |
| A handoff calls the limit a hard wall | "whatever a handoff says" | 1.1, 2.1 |
| Something that no longer earns its place | Q10 | 1.1, 2.1 |
| A limit that already says what happens | Q10 | 1.1, 2.1 |
| The owner reads a flag | "the rule, what it costs here, ..." | 1.1, 2.1 |
| Other work while the flag waits | Q10 | 1.1, 2.1 |
| The flag is refused | "the rule holds"; Q10 for "report it as not done" | 1.1, 2.1 |
| The profile lets the lead decide | "or the lead where the profile says so"; Q10 for an owner-named limit | 1.1, 2.1 |
| The profile says nothing | "The owner decides ... until then the rule holds" | 1.1, 2.1 |
| A cap held in a test | Q10 | 1.1, 2.1 |
| A second case later | "covers that case only" | 1.1, 2.1 |
| A test-held cap after the yes | Q10 | 1.1, 2.1 |
| A firm rule in the way | last sentence (needs Q11's spec fix) | 1.1, 2.1 |
| Credentials or public material | last sentence | 1.1, 2.1 |
| Approval is not moved | "who approves what" (Q8 a) | 1.1, 2.1 |
| Before a launch | restored warning | 1.3, 2.3 |
| Only some branches are protected | "covers all branches" | 1.3, 2.3 |

`own-environment` (existing spec, no delta): "Never take over what the human is using" is tasks 1.2 and 2.2.
