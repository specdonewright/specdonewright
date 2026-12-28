## Why

A role met a line limit by wording a required behaviour less clearly, and reported it as wording only. The owner's rule:
a limit or process rule serves the team; one that blocks something valuable may be challenged, and the challenge is
flagged. A look back found two required behaviours already weakened at exactly a line limit, with the owner not asked;
this change restores them. Delivers R50, serves S4 and S5.

## What Changes

- **The core rule**, in the planning layer's `README.md` (every role reads it on every run; planning-only projects get it
  too), as a short section beside the round cap and escalation. Text, approved as drafted:

  > ## Limits and rules serve the team
  >
  > Never weaken, drop or blur required work to fit a limit or a process rule, whatever a handoff says. Keep the work
  > whole and flag it: the rule, what it costs here, and what an exception would take. The owner decides, or the lead
  > where the profile says so; until then the rule holds, and an exception covers that case only. This does not open
  > the gate, the checks, safety, credentials or what may be made public: those hold.

- **What it covers** (decided): every limit a role meets (line counts, a page limit, rounds, a time or size cap, a cap
  held in a test) and other process rules. Trimming what no longer earns its place is still the first move, and needs no
  flag. Where a limit already says what happens at it (the round cap goes to the human, a long run moves after merge, a
  second like crash ends a run), that stays as it is.
- **A cap held in a test:** the test is not edited, skipped or loosened before the yes. After it, the number changes in
  the same change, in the open, with the reason beside it.
- **What stays firm:** the gate, passing checks, safety and security stops, credentials, what may be made public, and
  who approves what. Changing one of these is the owner's decision, made as its own change, not argued during another.
  The drafted section does not yet say the last two points (who approves what; its own change): see review notes, Q8.
- **Principle 9** (project doc, edited at archive; wording approved). The heading and the 10-line figure stay. Add:
  *"The limit serves the team: a role that cannot do the required work within it writes the work in full, flags what the
  limit costs and what an exception would take, and the owner decides. Nothing is weakened to fit."* **Enforced** also
  names the core README's new section.
- **Restored: the Director's launch warning.** It again says to confirm, before launching, that branch protection covers
  all branches. It had been shortened to "confirm branch protection first".
- **Restored: the shared-machine rule.** It again says never to take over what the human is using.
- **Not changed:** any cap's number, any existing check in a test, `delivery.md` step 11.

### Roadmap rows

R50 (M4, ships with R33) and R51 (unscheduled, `later`: are the caps set right) are approved and in
[ROADMAP.md](../../../ROADMAP.md). No existing row moves and the Ready list is unchanged.

### Cost

- The core README section is about 8 lines with its heading and spacing, read by every agent on every run; the principle
  adds about 3 lines to the project's principles; the two restorations may add a line or two. If the total passes
  principle 9's 10 net lines, the work is still written whole and the owner is asked: the extra lines buy the rule and
  two required behaviours stated in full. The design names the counts.
- More flags reach the owner, which works against stopping them less (S9). Only a case where fitting would weaken the
  work is flagged, and other work goes on while it waits.
- The rule rests on a role noticing that it is weakening something. No check can prove that; reviews are the backstop.

## Capabilities

### New Capabilities

- `limit-flags`: what the shipped core tells every role to do when a limit or process rule would weaken required work,
  and what that does not open.

### Modified Capabilities

- `director-launch`: one added requirement for the launch warning. No existing spec required it, which is part of why it
  could be shortened. No existing requirement changes.

`own-environment` is restored with no spec change: it already requires that an agent not take over what the human is
using; only the shipped text and a check of the phrase are missing. The step 11 phrases that `retro-baseline` and
`session-usage` hold stay as they are.

## Impact

- Every role: the new section in the core README.
- A Director user: the launch warning names all branches again. A team on a shared machine: the rule says again never to
  take over what the human is using.
- Each restored phrase, and the new section, gets a test of its wording; `CHANGELOG.md` at release.
- `docs/PRINCIPLES.md` principle 9 and `ROADMAP.md`.
- Technical: three Markdown files under `layers/` and one new test, `scripts/limit-flags.test.mjs`. No script, schema
  or production code changes, so no Security review. Counts and texts: [design](design.md#decisions).
- No installer or profile change. The team working on this repository gets the shipped text only after a release and
  reinstall; principle 9 applies here once merged.
