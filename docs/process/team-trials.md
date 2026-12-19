# Agent team trials

One entry per change SpecDoneWright's own team runs, scored on the [profile's rubric](team-profile.md#rubric). Lessons
about developing SpecDoneWright stay here; lessons about the team itself become [findings](../findings/README.md). Open
owner scores are in the [owner queue](owner-queue.md).

## 2026-12-14 meeting-run

A meeting run in the planning lead (part of R34): no agents during the meeting, edits marked `[not final]`, an Ideas
holding place linking to loose docs under `docs/ideas/`, and a close where Product checks coherence with the strategy
and vision.

| Item | Score |
|------|-------|
| Works | 2: validates, tests and `team:check` pass; real use waits on the owner's meeting run |
| Matches the intent *(owner)* | |
| Rework | 1: the proposal and design took owner revisions (notes dropped, Ideas added twice), group 1 took a second round |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: tokens about 64k Product, 193k Architect, 72k SQE, 124k Engineer (builder and reviewer), all Sonnet; main
session and cost not captured. Rounds: proposal 2, design 3 (owner-driven), specs 1, tasks 1, group 1 2, pre-archive 1.
Skipped roles: Backend, Data and Security (docs and skill text only, not production code). Owner questions: 10
decisions over 7 asks; manual steps: 2, in the owner queue. Lesson: the owner's picture of the meeting (loose, a
holding place for ideas) came out in replies to the proposal and design, not up front; asking how a meeting actually
runs before drafting would have saved two design rounds.

Owner's real meeting run (task 2.2), after the reinstall from v0.1.5: "Real meeting went well" (2026-12-18). The three
checks were not reported one by one.

## 2026-12-19 knowledge-home

R39 (issue #18): a `knowledge` doc role in the planning README (the Architect owns, Product reviews), an admission test,
a soft limit of about 250 lines a page with three checks before adding a line, and a profile-template hint.

| Item | Score |
|------|-------|
| Works | 2: validates; `npm test`, `team:check` and the gate pass; no project uses knowledge pages yet |
| Matches the intent *(owner)* | |
| Rework | 2: design took one owner-driven revision (250 lines and the stricter checks); the group review found one long line |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: tokens about 48k Product, 96k Architect, 15k SQE, 40k Engineer (builder and reviewer), all Sonnet; main
session (Opus, not the profile's Sonnet, and not a fresh session, at the owner's word) and cost not captured. Rounds:
proposal 1, design 2, specs 1, tasks 1, group 1, pre-archive 1, final check 1. Skipped roles: Security (no production
code). Owner questions: 2 decisions in 1 ask; manual steps: none. Lesson: the owner sharpened the size limit into
checks before adding, which the issue's input did not have; asking "what should a writer check before adding a line"
at the proposal would have saved the design round.
