## Why

A long or unattended run can report numbers that mean nothing. If the app, the emulator or the test environment has
died, every test after that fails, and a count of "40 failures" says the app is broken when only the environment is.
A run that keeps retrying a crash burns tokens and the owner's night. And a lead that takes a count or an exit code
at its word can call a run clean when it was not: the R41 spike showed a headless session that was refused a command
still ended normally, with the refusal only in its `permission_denials` (spike findings, Q2).

This delivers roadmap item **R29**, the second row of milestone M4 (a run you can leave going). It serves **S5**
(wrong AI results are caught, not shipped) and **S4** (few tokens, little noise: no spend on runs that cannot
succeed). It is also the one row that blocks **R42**, the first Director build, which launches leads that nobody
watches and so needs their results to be honest first.

## What Changes

What an installed team does differently, as outcomes:

- **Check the environment is alive before counting failures.** When a run's checks fail, the agent first asks whether
  what they ran against is still up. If it is not, the run is reported unfinished with no pass or fail counts, and
  says what stopped. A dead environment is never counted as results.
- **Any run stops after two crashes of one kind.** The first crash may be retried once. A second crash of the same
  kind ends the run, reported unfinished, with the kind named. This holds for any run, an agent's or the lead's, not
  only the after-merge run.
- **The lead trusts no count or exit code alone.** Before it reports a run as passed or clean, the lead looks at
  something the number does not come from: the output itself, a refusal list, whether the environment is still alive.
  An exit code of 0 or a count of 0 failures is never enough. A refusal in a headless session shows in
  `permission_denials`, not in the exit code, which is the example R42 relies on.
- **The report says what was and was not checked.** An unfinished run is never shown as a pass.

Kept in R30's style: the rule states outcomes, a few lines, and leaves how to check an environment to the project's
device-testing doc.

## Capabilities

### New Capabilities
- `honest-run-results`: how a run reports when its environment is dead, when to stop after repeated crashes, and what
  the lead checks beyond a count or an exit code.

### Modified Capabilities
<!-- None: own-environment (R30) is unchanged; this sits beside it. -->

## Impact

Layer files expected to change (core and project files untouched; no installer or production-code change):

- `layers/delivery/.claude/team/delivery.md`: one short new section beside "Shared machine", holding the rule.
- `layers/delivery/.claude/skills/team-lead/SKILL.md`: in "Check what agents claim", point to it and name the
  lead's checks; do not restate the rule.
- `layers/delivery/.claude/skills/team-sqe/SKILL.md`: the failure protocol points to it (check the environment first).

The design must name lines added and cut per file and stay within the 10-net-line limit, or ask the owner.

**Left out:** the Director, status files and stall flags (R42); queueing escalations (R43); any new script or
check in the installer or gate; enforcing the rule by tooling (this is guidance, like R30); cost tracking (R45);
screens (R31). It must not block R42: the rule's wording should work for a headless lead whose only signals are
its JSON result and exit code.

**Check:** a staged run marked `[manual: owner]`, after merge as Slow checks describes: stop the test environment
mid-run and see the run reported unfinished with no counts; cause two like crashes and see it stop. Unverified at
merge, never passing, until run.
