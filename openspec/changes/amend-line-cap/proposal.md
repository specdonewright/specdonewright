## Why

A role met a line limit by wording a required behaviour less clearly, and reported it as wording only. The owner's rule:
a limit or process rule serves the team; one that blocks something valuable may be challenged, and the challenge is
flagged. A look back found two required behaviours already weakened at exactly a line limit, with the owner not asked;
this change restores them. Delivers R50, serves S4 and S5.

## What Changes

- **The core rule**, in the planning layer's `README.md` (every role reads it on every run; planning-only projects get it
  too), as a short section beside the round cap and escalation. Text, approved by the owner:

  > ## Limits and rules serve the team
  >
  > Never weaken, drop or blur required work to fit a limit or a process rule, whatever a handoff says. Keep the work whole
  > and flag it: the rule, what it costs here, and what an exception would take. The owner decides, or the lead where the
  > profile says so; until then the rule holds, and an exception covers that case only. A limit that names the owner stays
  > the owner's. Trimming what no longer earns its place, with nothing required lost, comes first and needs no flag, and a
  > limit that already says what happens at it is followed as written. Work that does not depend on the answer goes on.
  > Refused, the work is not reworded to fit: if it cannot be done whole within the rule, report it as not done. A cap held
  > in a test is a limit, not a check: leave the test as it is until the yes, then change the number in the same change,
  > with the reason beside it. This does not open the gate, the checks, safety, credentials, what may be made public or who
  > approves what: those hold, and changing one is the owner's call, in a change of its own.

- **What it covers** (decided): every limit a role meets (line counts, a page limit, rounds, a time or size cap, a cap
  held in a test) and other process rules. Trimming what no longer earns its place is still the first move, and needs no
  flag. Where a limit already says what happens at it (the round cap goes to the human, a long run moves after merge, a
  second like crash ends a run), that stays as it is.
- **A cap held in a test:** the test is not edited, skipped or loosened before the yes. After it, the number changes in
  the same change, in the open, with the reason beside it.
- **What stays firm:** the gate, passing checks, safety and security stops, credentials, what may be made public, and
  who approves what. Changing one of these is the owner's decision, made as its own change, not argued during another.
- **Principle 9** (project doc, edited at archive; wording approved). The heading and the 10-line figure stay. Add:
  *"The limit serves the team: a role that cannot do the required work within it writes the work in full, flags what the
  limit costs and what an exception would take, and the owner decides. Nothing is weakened to fit."* **Enforced** also
  names the core README's new section.
- **Restored: the Director's launch warning.** It again says to confirm, before launching, that branch protection covers
  all branches. It had been shortened to "confirm branch protection first".
- **Restored: the shared-machine rule.** It again says never to take over what the human is using.
- **One cap raised, for this case:** the Director's skill goes from 30 lines to 31, so the launch command stays whole on
  one line. The number in its test is raised to 31, with the reason beside it. The owner approved it.
- **Not changed:** any other cap's number, what any other check in a test asks, `delivery.md` step 11.

### Roadmap rows

R50 (M4, ships with R33) and R51 (unscheduled, `later`: are the caps set right) are approved and in
[ROADMAP.md](../../../ROADMAP.md). No existing row moves and the Ready list is unchanged.

### Cost

- The core README section is 12 lines with its heading and spacing, read by every agent on every run. The
  shared-machine sentence adds 1 line and the Director's skill 1. The principle adds 2 lines to the project's principles,
  which principle 9 does not count.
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

- **Size:** skills and core files grow by 14 net lines, where principle 9 allows 10. 13 of them are the added text
  (approved as 3 over); the 14th is the Director's 31st line, approved too (see review notes, Q12, on the total).
- **What the extra lines buy:** every role is told, not only the specs: trim first; a limit that names its outcome is
  followed; a limit that names the owner stays the owner's; other work goes on; refused work is reported as not done; a
  cap held in a test is a limit, not a check. The closing sentence also keeps "who approves what" firm, and the 31st
  line keeps the launch command whole.
- Every role: the new section in the core README.
- A Director user: the launch warning names all branches again. A team on a shared machine: the rule says again never to
  take over what the human is using.
- Each restored phrase, and the new section, gets a test of its wording; `CHANGELOG.md` at release.
- `docs/PRINCIPLES.md` principle 9 and `ROADMAP.md`.
- Technical: three Markdown files under `layers/`, one new test, `scripts/limit-flags.test.mjs`, and the line cap's
  number in `scripts/director.test.mjs`. No script, schema or production code changes, so no Security review. Counts and
  texts: [design](design.md#decisions).
- No installer or profile change. The team working on this repository gets the shipped text only after a release and
  reinstall; principle 9 applies here once merged.
