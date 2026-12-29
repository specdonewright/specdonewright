## Why

A role met a line limit by wording a required behaviour less clearly, and reported it as wording only. The owner's rule:
a limit on written text serves the team; where keeping to it would weaken or cut text that adds value, the role flags
it, and never weakens the work silently. A look back found two required behaviours already weakened at exactly a line
limit, with the owner not asked; this change restores them. Delivers R50, serves S4 and S5.

## What Changes

- **The core rule**, in the planning layer's `README.md` (every role reads it on every run; planning-only projects get it
  too), as a short section beside the round cap and escalation. Text, reworded to the owner's decision on scope (the
  owner has not yet seen these words; see review notes, Q15):

  > ## Limits on written text serve the team
  >
  > Never weaken, cut or blur text that adds value to fit a limit on written text, such as a line cap on a skill, core
  > file or doc, whatever a handoff says. Keep it whole, stop on that item and flag it: the limit, what it costs here, and
  > what an exception would take. The owner decides, or the lead where the profile says so; until then the limit holds,
  > and an exception covers that case only. A limit that names the owner stays the owner's. Trimming what no longer earns
  > its place, with nothing of value lost, comes first and needs no flag. Other work goes on. Refused, do not reword it to
  > fit: if it cannot be written whole within the limit, report it as not done. A cap held in a test is a limit, not a
  > check: leave the test as it is until the yes, then change the number in the same change, with the reason beside it.
  > This covers written text only: the gate, checks, reviews, round caps, approvals, role boundaries, security, safety,
  > credentials and what may be made public stay firm.

- **What it covers** (decided): limits on written text only, such as line caps on skills, core files and docs, a doc
  page's size limit, and such a cap held in a test. Trimming what no longer earns its place is still the first move, and
  needs no flag.
- **A cap on text held in a test:** the test is not edited, skipped or loosened before the yes. After it, the number
  changes in the same change, in the open, with the reason beside it.
- **What it does not cover** (decided): the development flow. The gate, checks, reviews, round caps, approvals and role
  boundaries stay firm, and so does security. Safety, credentials and what may be made public stay firm too. A cap on
  code, such as the gate's line cap, is not a limit on written text.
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
[ROADMAP.md](../../../ROADMAP.md). R50's wording still says "process rule" and is narrowed with this change to: "A limit
on written text that would weaken or cut text that adds value is flagged, never met by weakening it; principle 9 says
so." No row moves and the Ready list is unchanged.

### Cost

- The core README section is 12 lines with its heading and spacing, read by every agent on every run (the Architect
  confirms). The shared-machine sentence adds 1 line and the Director's skill 1. The principle adds 2 lines to the
  project's principles, which principle 9 does not count.
- More flags reach the owner, which works against stopping them less (S9). Only a case where fitting would weaken or cut
  text that adds value is flagged, and other work goes on while it waits.
- The rule rests on a role noticing that it is weakening something. No check can prove that; reviews are the backstop.

## Capabilities

### New Capabilities

- `limit-flags`: what the shipped core tells every role to do when a limit on written text would weaken or cut text that
  adds value, and that the rule does not reach the development flow or security.

### Modified Capabilities

- `director-launch`: one added requirement for the launch warning. No existing spec required it, which is part of why it
  could be shortened. No existing requirement changes.

`own-environment` is restored with no spec change: it already requires that an agent not take over what the human is
using; only the shipped text and a check of the phrase are missing. The step 11 phrases that `retro-baseline` and
`session-usage` hold stay as they are.

## Impact

- **Size:** skills and core files grow by 14 net lines, where principle 9 allows 10: 12 for the README section, 1 for
  the shared-machine sentence and 1 for the Director's 31st line. It was 14 before the scope was narrowed and is expected
  to stay 14; the Architect confirms. The owner has approved more lines where they add value.
- **What the extra lines buy:** every role is told, not only the specs: trim first; a limit that names the owner stays
  the owner's; other work goes on; refused work is reported as not done; a cap held in a test is a limit, not a check.
  The closing sentence keeps the development flow and security out of the rule's reach, and the 31st line keeps the
  launch command whole.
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
