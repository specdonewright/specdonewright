# Review notes: add-apprentice

## Product: proposal (round 0)

- **P1, ESCALATED, blocks this change (decides the proof step):** the gate fails any pull request touching a change folder
  that lacks a proposal, design, test plan, tasks and spec delta (`gate.mjs`), even one holding only the record. What
  must a task under the apprentice have at its pull request? (a) The same as any change: the record is extra, the rest
  is written by roles when the owner says so; (b) the gate accepts the record instead (works against principle 1; gate
  code, Security review); (c) the apprentice drafts the rest itself (much larger). Recommend (a), as drafted: in a gated
  project such a pull request waits or the owner overrides; revisit (b) or (c) after real use.
- **P2, ESCALATED, blocks this change:** principle 9, the new skill exceeds 10 net lines. (a) Yes to at most 50 net lines
  in all, one skill file and a line or two elsewhere; (b) hold to 10, which cannot hold the behaviour. Recommend (a).
- **P3, ESCALATED, does not block the proposal (needed before first use):** a project gets the role only from a tagged
  release it reinstalls. (a) Release as soon as this merges, without waiting for R33; (b) wait for the M4 release.
  Recommend (a); the tag and the reinstall stay the owner's.
- **P4, assumed:** the record is its own file, `apprentice-notes.md`, not `review-notes.md`, which holds the roles'
  questions.
- **P5, assumed:** the role is in the delivery layer; no new layer, so the installer's code is unchanged.
- **P6, assumed:** "started" means the owner runs `/team-apprentice`; no other role or session starts it.
- **P7, assumed:** "holds it for later" leaves a line in the record and nothing else: no queue, no roadmap row, no
  reminder outside a later apprentice session on the change.
- **P8, assumed:** it sits beside `team-lead`, not inside it: the owner uses one or the other at a time, and may hand the
  change to `team-lead` later, pointing it at the record.
- **P9, assumed:** the session may write code as the owner directs, with the apprentice as its role, so the installed
  rule against writing a change's code outside a role still holds.
- **P10, assumed:** the apprentice does not commit or push by itself; the owner reads the record and says when.
- Knowledge to promote: none at this step.

## Lead notes

Seeded by the lead before the first step, 2026-12-28.

- **Roadmap item:** R49, "A slim apprentice for software changes", first on the Ready list.
- **The lead runs from a Director session, not a launched one.** No role pushes; the lead pushes after the owner's
  yes.
- **Slim is the point.** The owner wants a first version to use on real tasks soon, and expects to learn from it:
  watch the size (team-lead step 7), and offer a split if the proposal outgrows one change.
- **This repository builds the team:** the source is `layers/`, `templates/` and `scripts/`; the installed copy under
  `.claude/` is not edited (profile, "This repository builds the team that works on it").
- **Open for Product to settle or escalate:** where what the apprentice records is kept beside a change; how a
  session is started; what "holds it for later" leaves behind; how this sits beside `team-lead`, which calls roles.

## Owner decisions

- 2026-12-28 (the ask): a slim "apprentice" role, "just for software changes": "have it shadow me as I do work and
  extract information. Never automatically kick off other agents, just prompt me if I want to or hold to do later".
- 2026-12-28 (why the record is kept with the change): "the point of specdonewright and openspec is holding
  the context (why, what, how, and prove it to me) alongside the changes to capture findings and decisions. Even if we
  get it wrong the first time, we would still commit the findings".
- 2026-12-28: row R49 approved as worded, first on the Ready list.

Rounds: proposal 0 · design 0 · specs 0 · test-plan 0 · tasks 0
