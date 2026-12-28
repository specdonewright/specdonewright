# Review notes: amend-line-cap

## Product: proposal (round 0)

- Q1 **decided** (c), see Owner decisions: how wide is the rule? (a) the line cap only; (b) every limit; (c) every limit and process rule, with the firm list held. Recommend (c): the owner's words are "a process or rule". [proposal](proposal.md#what-changes)
- Q2 **decided** (as drafted), see Owner decisions: approve the principle 9 addition and the core README text as drafted in the proposal? Options: as drafted; principle only; reword. Recommend as drafted.
- Q3 **decided** (yes to both), see Owner decisions: add R50 to M4, shipping with R33, and R51 as unscheduled `later`? Recommend yes to both. [rows](proposal.md#roadmap-rows-proposed)
- Q4 (assumed): the lead decides only where a profile says so; no profile does today, and principle 9's line cap stays the owner's yes.
- Q5 (assumed): a role does not halt the change; it flags, other work goes on, and nothing over a limit merges without the yes.
- Q6 (defer to roadmap, R51; owner: lead): the look back at earlier changes is a read, not part of this change.

## Product: proposal (round 1) and specs (round 0)

- Done: Q1 to Q3 applied as decided; both restorations added to the [proposal](proposal.md#what-changes); R50 and R51
  added to `ROADMAP.md`; specs [limit-flags](specs/limit-flags/spec.md) and
  [director-launch](specs/director-launch/spec.md).
- Restorations: the launch warning was required by no spec, so `director-launch` gets one ADDED requirement; the
  shared-machine phrase is already required by `own-environment`, so it needs no delta, only the text and a test.
- Q7 (assumed; Architect checks at design): the restored warning is written whole. The Director skill is at 30 lines, the
  cap its tests hold, so it may need a 31st. If it does, and no rewrap with nothing lost avoids it, the lead asks the
  owner before the test's number changes.
- Q8 **ESCALATED** (blocks this change; only the drafted text's wording): the approved README section's firm list leaves
  out "who approves what" and "changed only as its own change", both in the proposal and `limit-flags`. Options: (a) end
  the section "This does not open the gate, the checks, safety, credentials, what may be made public or who approves
  what: those hold, and changing one is the owner's call, in a change of its own."; (b) keep it as drafted and cut the
  two points from the spec. Recommend (a), about one line more.
- Q9 (assumed): a refused flag leaves required work that cannot fit reported as not done, never weakened; only the owner
  changes what is required.

## Lead notes

Seeded by the lead before the first step, 2026-12-28.

- **Not yet a roadmap row:** the owner asked for this directly; Product proposes the row with the proposal.
- **What prompted it:** in the change `add-apprentice`, roles reworded a skill to fit the line limit until a required
  behaviour was stated less clearly, and reported it as wording only. The lead had briefed the limit as a hard wall.
  The cap on the always-loaded block (10 lines) and on the gate (320 lines) live only in tests and shaped that design
  too.
- **Size:** principle 9 applies to this change as well. If the amendment needs more lines than the cap, say so and
  say what they buy; do not shorten it to fit.
- No role pushes; the lead pushes after the owner's yes.

- **The look back (a read of the project's history by the lead's agent, 2026-12-28; the lead checked both against the
  files).** Two required behaviours were weakened at exactly a line limit, with the owner not asked:
  1. `layers/director/.claude/skills/team-director/SKILL.md`: "before launching, confirm branch protection covers all
     branches" became "confirm branch protection first". The owner's decision was all branches; the test asserts only
     the words "branch protection".
  2. `layers/delivery/.claude/team/delivery.md`, the shared-machine rule: the design's "Never take over what the human
     is using" is not in the shipped text; `openspec/specs/own-environment/spec.md` still requires it, and no test
     checks the phrase.
  Doubtful smaller cases from the same read (the Director skill's other shortenings, the dropped `killall` and `pgrep`
  names) are for R51, not this change.

## Owner decisions

- 2026-12-28: "process for the sake of process is bad. Process serves the team - it is ok to challange a process or
  rule if it is blocking something actually valuable. Though it should be flagged." On a line limit that had weakened
  a skill's wording: "If adding more lines adds value, then do it."
- 2026-12-28: the amendment to principle 9 (a role that hits the cap flags what the cap costs, and does not weaken the
  work to fit) goes in the next release, with `add-apprentice`. A look back at earlier changes is wanted too.
- 2026-12-28 (Q1, Q2, Q3 and the look back): "agree with recomendations. for principle 9 and lookback findings". As
  the lead put them: Q1 (c), the rule covers every limit and process rule, the firm list held; Q2, the principle 9
  sentence and the README section as drafted; Q3, R50 in the next release and R51 unscheduled; and this change also
  restores the two sentences a look back found weakened on `main`, each with a test of its phrase.

Rounds: proposal 0 · design 0 · specs 0 · test-plan 0 · tasks 0
