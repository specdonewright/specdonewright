# Test plan delta

No living test plan exists; `npm test` and `npm run team:check` are the checks. Automated checks live in
`scripts/own-environment.test.mjs` (tasks 1.1-1.3), which reads the shipped `delivery.md` and the two skills with
whitespace flattened. It must be seen failing (task 1.4) before any layer edit, and passing after (task 2.4). The test
reads text, not agent behaviour; the staged owner check covers behaviour.

## Scenario coverage

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| The wanted port is held | Unit: `delivery.md` holds `use another` in the Shared machine section | Task 1.2 |
| Nothing is free | Unit: section holds `stop and report` and `nothing else uses` | Tasks 1.1, 1.2 |
| A test that writes data | Unit: section holds `data folder` and `real data` (or the merged wording of design decision 3, see Open question 1) | Task 1.2 |
| Stopping a process the agent started | Unit: section holds `recorded pid`, `only by that pid`, `never by name or pattern`, `pkill` | Tasks 1.1, 1.2 |
| A process the agent did not start | Unit: section holds `never stop one you did not start` | Task 1.2 |
| A server left running between commands | Unit: section holds `left running between commands`, `detached`, `log file`, `recorded pid` | Tasks 1.1, 1.2 |
| A run over the long-run limit | Unit: section holds `Slow checks`, `long-run limit`, `detached` | Tasks 1.1, 1.2 |
| The lead's shell is interrupted | Unit: section holds `resumes from the pid and log`. Behaviour: staged owner check | Tasks 1.2, after merge |
| An installed team reads the rule | Unit: exactly one `## Shared machine` heading in `layers/delivery/.claude/team/delivery.md`; section names `device-testing` | Task 1.1 |
| A role skill | Unit: `team-engineer` and `team-lead` skills contain `Shared machine` and no `pkill`; `team-sqe` has no `Shared machine` line | Task 1.3 |
| The staged run | Manual `[manual: owner]`, after merge: hold a port (`python3 -m http.server <port>`), agent starts a server (expect another port, or stop and report; owner's process survives); lead starts a detached run, interrupt the shell (expect the run continues, lead resumes from pid and log). **Unverified at merge** | After-merge line in tasks.md |
| At merge | Reading check (lead): the staged check is in the after-merge file and reported unverified, never passing | After-merge line in tasks.md |

## Beyond unit tests

- Regression: whole `npm test` and `npm run team:check` pass (tasks 3.1, 3.2); other tests reading `delivery.md` (for
  example `knowledge-capture.test.mjs`) still pass.
- Size: net added lines across `delivery.md` and the skills is 10 or less, counted by the Engineer (task 2.3);
  a reading check that the section has at most 5 body lines, wrapped at 120.
- Reading check (Architect, final check): the section states outcomes, no commands beyond the named `pkill`-style
  examples, and points to the device-testing doc.
- Seen failing: task 1.4 is the proof each assertion can fail; run it before the edit.

## Promote at archive

No living test plan exists, so nothing is promoted. `scripts/own-environment.test.mjs` stays in the suite. The staged
check stays listed as unverified until the owner runs it.
