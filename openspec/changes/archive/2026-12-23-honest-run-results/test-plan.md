# Test plan delta

No living test plan exists; `npm test` and `npm run team:check` are the checks. The automated check is
`scripts/honest-run-results.test.mjs` (tasks 1.1-1.3), which reads the shipped `delivery.md` and the two skills with
whitespace flattened. It must be seen failing (task 1.4) before any layer edit, and passing after (task 2.4). The test
reads text, not agent behaviour; the staged owner check covers behaviour.

## Scenario coverage

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| The environment is still up | Unit: `## Honest results` section holds `still up` | Tasks 1.1, 1.2 |
| The environment has died | Unit: section holds `no pass or fail counts` and `say what stopped` | Task 1.2 |
| A first crash | Unit: section holds `retry a crash once, alone` | Task 1.2 |
| A second crash of the same kind | Unit: section holds `second crash of the same kind` and `the kind named` | Task 1.2 |
| The lead's own run | Unit: section holds `an agent's or the lead's` | Task 1.2 |
| Exit 0 with a refusal | Unit: section holds `permission_denials` and `Exit 0 or 0 failures is never enough` | Tasks 1.1, 1.2 |
| Zero failures, environment dead | Unit: section holds `whether the environment is up` and `Exit 0 or 0 failures is never enough` | Task 1.2 |
| A count with a second source that agrees | Unit: section holds `whether the environment is up` (the sources are named; the "may report passed" half is behaviour, covered by the staged check) | Task 1.2 |
| An unfinished run | Unit: section holds `unfinished is never a pass` | Tasks 1.1, 1.2 |
| An agent reports its own run | Unit: section holds `what was and was not checked` | Task 1.2 |
| An installed team reads the rule | Unit: exactly one `## Honest results` heading in `layers/delivery/.claude/team/delivery.md`, after `## Shared machine`; section names `device-testing` | Task 1.1 |
| A role skill | Unit: `team-lead` and `team-sqe` skills each contain `Honest results` and neither contains `permission_denials` or `second crash` | Task 1.3 |
| The staged run | Manual `[manual: owner]`, after merge: start a run, stop its test environment mid-run (expect: reported unfinished, no pass or fail counts, says what stopped); then cause two like crashes (expect: stops after the second, names the kind). **Unverified at merge** | After-merge line in tasks.md |
| At merge | Reading check (lead): the staged check is in the after-merge file and reported unverified, never passing | After-merge line in tasks.md |

Wording check (R30's lesson): design decision 1's final wording was read against every asserted phrase. All are kept
verbatim: `still up`, `no pass or fail counts`, `say what stopped`, `retry a crash once, alone`, `an agent's or the
lead's`, `second crash of the same kind`, `the kind named`, `permission_denials`, `whether the environment is up`,
`Exit 0 or 0 failures is never enough`, `what was and was not checked`, `unfinished is never a pass`, `device-testing`.
Each sits inside one sentence, so whitespace flattening is enough; a rewrap to fit net +10 must not split a word or
change these. The skill pointers in design decision 2 contain neither `permission_denials` nor `second crash`
("two crashes of one kind" is safe). Every scenario has a task.

## Beyond unit tests

- Regression: whole `npm test` and `npm run team:check` pass (tasks 3.1, 3.2); `own-environment.test.mjs` still passes
  (task 2.4; the SQE skill must still lack `Shared machine`).
- Size: net added lines across `delivery.md` and the skills is 10 or less, counted by the Engineer (task 2.3); a reading
  check that the section has 6 body lines, wrapped at 120.
- Reading check (Architect, final check): the section states outcomes, not commands, and points to the device-testing doc.
- Seen failing: task 1.4 is the proof each assertion can fail; run it before the edit.

## Promote at archive

No living test plan exists, so nothing is promoted. `scripts/honest-run-results.test.mjs` stays in the suite. The
staged check stays listed as unverified until the owner runs it.
