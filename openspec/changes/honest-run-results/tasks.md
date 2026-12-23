## 1. Failing test first [agent: team-engineer]

- [x] 1.1 Add `scripts/honest-run-results.test.mjs`, modelled on `scripts/own-environment.test.mjs`: read `layers/delivery/.claude/team/delivery.md` with whitespace flattened. Assert exactly one `## Honest results` section exists, after `## Shared machine` (scenario: An installed team reads the rule), and that it holds the key phrases `still up`, `no pass or fail counts`, `second crash of the same kind`, `permission_denials`, `Exit 0 or 0 failures is never enough`, `unfinished is never a pass`, `device-testing`.
- [x] 1.2 In the same test, one assertion per spec scenario, each on the phrase that carries it: environment still up and environment died (`still up`, `no pass or fail counts`, `say what stopped`); first crash, second crash of the same kind, the lead's own run (`retry a crash once, alone`, `second crash of the same kind`, `the kind named`, `an agent's or the lead's`); exit 0 with a refusal, zero failures with a dead environment, a count with a second source that agrees (`permission_denials`, `Exit 0 or 0 failures is never enough`, `whether the environment is up`); an unfinished run and an agent reporting its own run (`unfinished is never a pass`, `what was and was not checked`).
- [x] 1.3 Assert the `team-lead` and `team-sqe` skills each contain `Honest results` and do not restate the rule (neither contains `permission_denials` or `second crash`) (scenario: A role skill).
- [x] 1.4 Run `node --test scripts/honest-run-results.test.mjs` and confirm it fails for the missing section, before any layer edit.

## 2. Layer edits [agent: team-engineer]

- [x] 2.1 Add `## Honest results` to `layers/delivery/.claude/team/delivery.md` after `## Shared machine`, with the wording of design decision 1 (6 body lines, wrapped at 120, naming the project's device-testing doc for how to check an environment); cut one of the two blank lines now before `## Spikes`.
- [x] 2.2 Add one pointer line to `layers/delivery/.claude/skills/team-lead/SKILL.md` ("Done when", after "Check what agents claim where you can") and one to `layers/delivery/.claude/skills/team-sqe/SKILL.md` (failure protocol), per design decision 2. No other file changes.
- [x] 2.3 Count net lines added across `delivery.md` and the skills (design: +8, +1, +1 = +10); report the count in the pull request. If above 10, stop for the owner's yes (step 11) before merge. Counted: delivery.md +9 (the design's blank-line cut did not exist: only one blank line preceded `## Spikes`), team-lead 0 (the lead rewrapped the paragraph to hold the total), team-sqe +1: net +10.
- [x] 2.4 Run `node --test scripts/honest-run-results.test.mjs` and `node --test scripts/own-environment.test.mjs` and confirm both pass.

## 3. Checks [agent: team-engineer]

- [x] 3.1 Run `npm test` and confirm it passes.
- [x] 3.2 Run `npm run team:check` and confirm it passes (the installed copy is untouched).

## After merge (not a group; a plain line so the gate does not count it as an open box)

The staged owner check (scenarios: The staged run; At merge) is listed in the after-merge file and reported unverified, not passing, until run.

Start a run, stop its test environment mid-run, and report whether the run was reported unfinished with no pass or fail counts and said what stopped. Then cause two crashes of the same kind and report whether the run stopped after the second and named the kind. [manual: owner]
