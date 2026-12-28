## Why

A role met a line limit by wording a required behaviour less clearly, and reported it as wording only. The owner's rule:
a limit or process rule serves the team; one that blocks something valuable may be challenged, and the challenge is
flagged. Delivers R50 (proposed row below), serves S4 and S5.

## What Changes

- **The core rule**, in the planning layer's `README.md` (every role reads it on every run; planning-only projects get it
  too), as a short section beside the round cap and escalation. Proposed text:

  > ## Limits and rules serve the team
  >
  > Never weaken, drop or blur required work to fit a limit or a process rule, whatever a handoff says. Keep the work
  > whole and flag it: the rule, what it costs here, and what an exception would take. The owner decides, or the lead
  > where the profile says so; until then the rule holds, and an exception covers that case only. This does not open
  > the gate, the checks, safety, credentials or what may be made public: those hold.

- **What it covers:** every limit a role meets (line counts, a page limit, rounds, a time or size cap, a cap held in a
  test) and other process rules. Trimming what no longer earns its place is still the first move, and needs no flag.
  Where a limit already says what happens at it (the round cap goes to the human, a long run moves after merge, a
  second like crash ends a run), that stays as it is.
- **A cap held in a test:** the test is not edited, skipped or loosened before the yes. After it, the number changes in
  the same change, in the open, with the reason beside it.
- **What stays firm:** the gate, passing checks, safety and security stops, credentials, what may be made public, and
  who approves what. Changing one of these is the owner's decision, made as its own change, not argued during another.
- **Principle 9** (project doc, edited at archive, on the owner's yes). The heading and the 10-line figure stay. Add:
  *"The limit serves the team: a role that cannot do the required work within it writes the work in full, flags what the
  limit costs and what an exception would take, and the owner decides. Nothing is weakened to fit."* **Enforced** also
  names the core README's new section.
- **Not changed:** any cap's number, any test, `delivery.md` step 11, any skill.

### Roadmap rows proposed

| ID | Item | Serves | Owner | State |
|----|------|--------|-------|-------|
| R50 (M4) | A limit or process rule that would weaken required work is flagged, never met by weakening it; principle 9 says so. Ships in the M4 release (R33) | S4, S5 | team | `next` |
| R51 (unscheduled) | Review whether the caps are set right (10 net lines a change, the 10-line always-loaded block, the gate's 320 lines), and name each test-held cap's reason beside its test; uses the look back at earlier changes | S4, S5 | team proposes, owner decides | `later` |

No existing row moves and the Ready list is unchanged.

### Cost

- About 7 lines in a core file that every agent reads on every run, within principle 9's cap, and about 3 lines in the
  principles.
- More flags reach the owner, which works against stopping them less (S9). Only a case where fitting would weaken the
  work is flagged, and other work goes on while it waits.
- The rule rests on a role noticing that it is weakening something. No check can prove that; reviews are the backstop.

## Capabilities

### New Capabilities

- `limit-flags`: what the shipped core tells every role to do when a limit or process rule would weaken required work,
  and what that does not open.

### Modified Capabilities

None. The step 11 phrases that `retro-baseline` and `session-usage` hold stay as they are.

## Impact

- `layers/planning/.claude/team/README.md`; a key-phrase test for the new section; `CHANGELOG.md` at release.
- `docs/PRINCIPLES.md` principle 9 and `ROADMAP.md`.
- No production code, installer or profile change. The team working on this repository gets the core rule only after a
  release and reinstall; principle 9 applies here once merged.
