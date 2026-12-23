## 1. Failing test first [agent: team-engineer]

- [x] 1.1 Add `scripts/own-environment.test.mjs`, like `knowledge-capture.test.mjs`: read `layers/delivery/.claude/team/delivery.md` with whitespace flattened. Assert one `## Shared machine` section exists (scenario: An installed team reads the rule) and holds the key phrases `nothing else uses`, `report`, `recorded pid`, `never by name or pattern`, `pkill`, `detached`, `log file`, `long-run limit`, `device-testing`.
- [x] 1.2 In the same test, one assertion per spec scenario, each on the phrase that carries it: wanted port held (`use another`), nothing free (`stop and report`), test that writes data (`data folder`, `real data`), stop by recorded pid and a process not started (`only by that pid`, `never stop one you did not start`), server left running, run over the limit and interrupted shell (`left running between commands`, `Slow checks`, `resumes from the pid and log`).
- [x] 1.3 Assert the `team-engineer` and `team-lead` skills each contain `Shared machine` and do not restate the rule (no `pkill` in either); assert `team-sqe` is unchanged in this respect (scenario: A role skill).
- [x] 1.4 Run `node --test scripts/own-environment.test.mjs` and confirm it fails for the missing section, before any layer edit.

## 2. Layer edits [agent: team-engineer]

- [x] 2.1 Add `## Shared machine` to `layers/delivery/.claude/team/delivery.md` after Slow checks: wording as design decision 1, held to 5 body lines, wrapped at 120, naming the project's device-testing doc for system-specific steps.
- [x] 2.2 Add one pointer line to `layers/delivery/.claude/skills/team-engineer/SKILL.md` and one to `layers/delivery/.claude/skills/team-lead/SKILL.md` (Slow checks bullet), per design decision 2. No line in `team-sqe`.
- [x] 2.3 Count net lines added across `delivery.md` and the skills; report the count in the pull request. If above 10, stop for the owner's yes (step 11) before merge.
- [x] 2.4 Run `node --test scripts/own-environment.test.mjs` and confirm it passes.

## 3. Checks [agent: team-engineer]

- [x] 3.1 Run `npm test` and confirm it passes.
- [x] 3.2 Run `npm run team:check` and confirm it passes (the installed copy is untouched).

## After merge (not a group; a plain line so the gate does not count it as an open box)

The staged owner check (scenarios: The staged run; At merge) is listed in the after-merge file and reported unverified, not passing, until run.

Hold a port yourself (for example `python3 -m http.server <port>` in a spare terminal), have an agent start a server, and report which port it used or that it stopped, and whether your process survived. Then have the lead start a run detached, interrupt the lead's shell, and report whether the run kept going and the lead resumed from the pid and log. [manual: owner]
