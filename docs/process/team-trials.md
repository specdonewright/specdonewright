# Agent team trials

One entry per change SpecDoneWright's own team runs, scored on the [profile's rubric](team-profile.md#rubric). Lessons
about developing SpecDoneWright stay here; lessons about the team itself become [findings](../findings/README.md). Open
owner scores are in the [owner queue](owner-queue.md).

## 2027-01-02 one-home-for-ideas

R55: what outlasts a Director session is kept in the roadmap; "park" and the next-session list are gone, and the roadmap
review goes through each idea.

| Item | Score |
|------|-------|
| Works | 1: tests and the gate passed; both samples failed on the small model, one pass each on the larger one; the wrap-up write-up never run end to end |
| Matches the intent *(owner)* | |
| Rework | 1: the proposal took a second round, then a revision to the owner's answers; the code review found no blocker |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: $7.46 for the three sessions up to the merge (the archive session's cost to add); tokens per role in the
[notes](../../openspec/changes/archive/2027-01-02-one-home-for-ideas/review-notes.md#lead-notes). Opus for the
Architect's first review and design, Sonnet otherwise. Rounds: proposal 2, specs 1, tasks 1, code 1. Skipped roles:
Data, Backend, Security (no production code). Owner questions: Q1, Q2, Q5, Q6 and Q24; manual steps: the patch's yes
and the Director's pull request reads. Baseline: parked lines that no rule read again; no figure was measured. Judge at
the first real Director session on a release that holds it. Reopens if the question does not offer all three choices or a
left-over held item is not finished before new work, on the model in use. Escapes: none known yet.

## 2027-01-02 cover-other-tools

R54: a director install's `AGENTS.md` block points to the session rules, the block's limit became soft (10, up to 12
after a recorded review), the README shows the three-layer command, and `AGENTS.md` here says how a change serves both
Claude Code and Copilot.

| Item | Score |
|------|-------|
| Works | 2: `npm test`, `team:check` and the gate passed on the build; no tool has been seen to follow the pointer |
| Matches the intent *(owner)* | |
| Rework | 1: the proposal and specs took a second round for the soft limit; the code review found no blocker |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: $4.36 for the two planning and build sessions (the archive session's cost to add); tokens per role in the
[notes](../../openspec/changes/archive/2027-01-02-cover-other-tools/review-notes.md#lead-notes). Opus for the
Architect's first review and design, Sonnet otherwise. Rounds: proposal 2, specs 2, tasks 2, code 1. Skipped roles:
Data, Backend, Security (no production code). Owner questions: 1 escalation (the block limit) and 1 roadmap row;
manual steps: none. Lesson: a size cap that a test holds decided the plan late; its rule now sits beside the test and
in a spec.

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

## 2026-12-19 knowledge-capture

R40 (issue #18): a "Capturing knowledge" rule in the planning README (offered when work wraps up, only when something
passes the Knowledge pages test; one yes applies the list; inside a change it waits for the pre-archive review, outside
one it is a docs chore), one line in the `AGENTS.md` block pointing to it, and two lines in `delivery.md`.

| Item | Score |
|------|-------|
| Works | 2: validates; `npm test` and the gate pass; real use waits on check M1 after the owner's next reinstall |
| Matches the intent *(owner)* | |
| Rework | 2: every artifact passed its first review; the group review found two long test lines |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: tokens about 47k Product, 67k Architect on Opus (complex: first review and design) and 64k on Sonnet, 20k SQE,
50k Engineer (builder and reviewer); main session (Opus, same long session as knowledge-home) and cost not captured.
Rounds: proposal 1, design 1, specs 1, tasks 1, group 1, pre-archive 1, final check 1. Skipped roles: Security (block
text, not production code). Owner questions: 2 decisions in 1 ask (the block line, an escalation trigger; the trigger);
manual steps: 1 (check M1, in the owner queue). Lesson: the block's 9-line cap was found only by reading the tests, and
its reason only in the old repository's history; a cap that a test enforces should name its reason beside the test.

## 2026-12-23 agent-own-environment

R30: a "Shared machine" section in `delivery.md` (own port, device and data folder, never the human's real data;
stop only by the pid recorded at launch, never by name or pattern; servers, emulators and long runs start detached with
a log and a pid, so the lead resumes after an interrupted shell), with one pointer line each in the engineer and lead
skills. Run unattended overnight at the owner's word.

| Item | Score |
|------|-------|
| Works | 2: validates; `npm test` and the gate pass; real use waits on the staged owner check after the next reinstall |
| Matches the intent *(owner)* | |
| Rework | 2: every artifact and the group passed its first review |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: tokens about 56k Product, 81k Architect plus the final check, 21k SQE, 52k Engineer (builder and reviewer), all
Sonnet; main session (Opus, same long session as R41) and cost not captured. Rounds: proposal 1, specs 1, tasks 1,
group 1, pre-archive 1, final check 1. Skipped roles: Security (no production file). Owner questions: 0 (three assumed,
unattended); manual steps: 1 (the staged check, in the owner queue). Lesson: the design's 10-line limit forced the
rule into 5 dense lines and cost the Engineer four re-wraps; SQE's check that the merged wording kept its asserted
phrases caught the one real risk before the build.

## 2026-12-23 honest-run-results

R29: an "Honest results" section in `delivery.md` (check the environment is up before counting failures, else report
the run unfinished with no counts; one retry of a crash, and a second of the same class and cause ends the run; before
calling a run passed, the lead checks a source the count or exit code does not come from, such as a headless session's
`permission_denials`), with pointers in the SQE failure protocol and the lead skill. Run unattended overnight.

| Item | Score |
|------|-------|
| Works | 2: validates; `npm test` and the gate pass; real use waits on the staged owner check after the next reinstall |
| Matches the intent *(owner)* | |
| Rework | 2: every artifact and the group passed first review; the lead fixed a one-line overcount before the build |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: tokens about 51k Product, 74k Architect plus the final check, 20k SQE, 57k Engineer (builder and reviewer), all
Sonnet; main session (Opus, same long session as R41 and R30) and cost not captured. Rounds: proposal 1, specs 1, tasks
1, group 1, pre-archive 1, final check 1. Skipped roles: Security (no production file). Owner questions: 0 (assumed,
unattended); manual steps: 1 (the staged check, in the owner queue). Lesson: the design counted a line cut against the
file without reading it; a net-line count should be checked against the file before the build, not by the builder.

## 2026-12-23 director-launch

R42: an opt-in `director` layer. Its launcher starts a headless team-lead session per change (no shell, checked inputs,
a known session id and pid), with one allow-list, a deny list for destructive pushes and three modes (`default`,
`allow-all`, `manual`); each lead writes a status file in `.director/`, and `status` shows its step, state and cost,
and ends a finished session only after a pid-session check. The installer learns `director`; the profile records the
owner's exception to the hard stop. A seven-run slice took a scratch change from planning to a merged archive.

| Item | Score |
|------|-------|
| Works | 2: validates; tests and the gate pass; the slice archived a real change headless; manual mode, a stall and the spend cap are not yet seen |
| Matches the intent *(owner)* | |
| Rework | 1: four more groups after the first four, each from the slice or a review: the status folder, the allow-list, the deny list, the modes |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: tokens about 1.45M across agents (Architect 276k on Opus, the rest Sonnet; Engineer 678k building and
reviewing), plus about $2.57 of launched sessions and experiments; main session (Opus, same long session) and agent
cost not captured. Rounds: 19. Owner questions: 10 decisions, most asked mid-run as the slice found gaps; manual steps:
the slice runs (the owner approved each relaunch). Lessons: a slice against the real tool found four defects no test
could (a protected path, a missing command, an unblockable push form, a fixture fault); cheap one-command experiments
(cents) settled each before a build; the lead missed task 7.4's timing and ran it at archive.

2027-01-01, correction to the director-launch archive: a local scratch path in its design and review notes was replaced
with a placeholder. No behaviour, spec or score changes.

## 2027-01-01 amend-line-cap

R50: a section in the planning README, "Limits on written text serve the team" (a role does not weaken text that adds
value to fit a line cap; it keeps it whole and flags the cap), a sentence on principle 9, and two sentences restored
that had been weakened to fit a cap.

| Item | Score |
|------|-------|
| Works | 2: validates; `npm test` and `team:check` pass; the tests check the words, not that a role follows them; real use waits on a release and reinstall |
| Matches the intent *(owner)* | |
| Rework | 1: the owner narrowed the rule after it was built, which took a second build and test-plan pass |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: tokens for the archive session only, in the change's review notes; the earlier sessions' records are not in
this project's folder; cost not captured. Rounds: proposal 1, specs 1, tasks 1, plus the rework after the scope
decision. Skipped roles: Security (no production code). Manual steps: none. Lesson: "every limit and process rule" was
approved and then narrowed to written text after the build; showing what the wider rule would let a role challenge, when
the scope was asked, might have saved the rework.

## 2027-01-01 add-apprentice

R49: `team-apprentice`, a skill only the owner starts. The session follows the owner's lead on a task, asks short
questions they may pass, keeps a record with the change, asks before an agent starts (a guard in the skill's header) and
offers the extraction (Product and the Architect) at the end. Shipped in v0.1.8.

| Item | Score |
|------|-------|
| Works | 2: validates; tests pass; staged headless runs pass on Sonnet and fail on Haiku; real use waits on the owner's trial |
| Matches the intent *(owner)* | |
| Rework | 0: specs ran 3 rounds, past the cap; the skill took three rounds of fixes, from review and the staged runs |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: SQE's staged and headless runs about $3.11 (their transcripts' `total_cost_usd`). Tokens and cost of the sessions and
agents that built it: not captured. The archive session's tokens are in the change's
[notes](../../openspec/changes/archive/2027-01-01-add-apprentice/review-notes.md): $2.13, recorded. Rounds: proposal 1,
design 1, specs 3, test-plan 1, tasks 1, group 1 1, group 2 4 (review and three fix rounds), group 3 2, pre-archive 1.
Skipped roles: Data and Backend (neither is used here); no living test plan or help to update. Owner questions: four
escalated (P1 to P3, A4), plus the extraction and the line limit; manual steps: the owner's trial, unverified.
Size: the skill 85 lines, the `AGENTS.md` block net 0; 65 was first approved, then more where a line adds value.
No old figures to compare with: the apprentice is a new way of working. Judge it after the first three real tasks;
reopen if the record holds something the owner did not say or decide, or an agent starts without the prompt. Escapes:
none seen yet.

Lessons: runs against the real tool found what text tests could not (a small model recording answers never given, a
commit before the record was read); the permission prompt can only be seen by a person. Proposed for the owner, up to
three: (1) reword the knowledge page test, which read literally rejects every fact a change's notes already hold;
(2) name the model a behaviour was shown on in the test plan from the first run, not after a failure; (3) record usage
when each session of a change ends, so a change built from several sessions keeps its figures.

## 2027-01-01 keep-what-lasts

R52: every role lists the lasting domain and architecture knowledge its work turns up, or says why there is none, and
reads the pages its work touches; the Architect admits and edits. A first-run seed and a roadmap-review step, no gate.
Not yet released.

| Item | Score |
|------|-------|
| Works | 2: validates; `npm test` and `team:check` pass; the tests check the words, and no run shows a role following them |
| Matches the intent *(owner)* | |
| Rework | 1: specs took a review round with two high findings; one group waited on a refused edit |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: $7.48 for three sessions; the archive session's cost to add (`b9fe846a-8c06-409c-b663-64cb3ef25260`). Tokens
by session and agent are in the change's [notes](../../openspec/changes/archive/2027-01-01-keep-what-lasts/review-notes.md). Rounds:
proposal 1, design 0, specs 1, test-plan 0, tasks 1, group reviews 1 each, pre-archive 1. Skipped roles: Data and Backend
(neither is used here), Security (no production code), SQE at archive (no living test plan or help). Escalations: one
(Q27, an edit under a `.claude/` folder refused). Checkpoints: one before each merge. Manual steps: none. Size: skills
and core +41 lines net, against 48 approved.

Baseline: this repository had two knowledge pages, and its architecture doc was the README. Judge after the first three
changes run on the release that holds this. Reopen if a page or the architecture doc takes lines that fail the test or
grows past its limit, or if roles end reports with neither items nor a reason. Escapes: none seen yet.

Lessons: this product's own source under `layers/*/.claude/` is refused to an unattended session, which cost an
escalation. Proposed for the owner, up to three: (1) settle at launch how a lead writes that source; (2) have the usage
record name each session when it ends, so a later run need not search for it.

## 2027-01-02 add-director-sessions

R53: rules for the session the owner talks to (a goal and plan before work, one question on anything new, work handed
over, a wrap-up the next session starts from), shipped by the director layer and imported from the `CLAUDE.md` block;
the installer now joins two layers' block sources. Not released yet.

| Item | Score |
|------|-------|
| Works | 2: validates; `npm test` and `team:check` pass; one headless sample each shows the rules load and are followed or skipped; one sample asked two questions at once |
| Matches the intent *(owner)* | |
| Rework | 1: one review round an artifact; a fix pass on group 2 for two SQE highs, closed by four pinned sentences and a "Checked by" line |
| Reviews found real problems *(owner)* | |
| Escalations and manual prompts *(owner)* | |
| Worth the cost *(owner)* | |

Recorded: $6.27 for two of the three sessions; the third is to add (`4cb17cda`); tokens by role in the change's
[notes](../../openspec/changes/archive/2027-01-02-add-director-sessions/review-notes.md). Rounds: proposal 1, design 0,
specs 1, test-plan 0, tasks 1, group 1 1, group 2 1, pre-archive 1. Skipped roles: Data and Backend (neither is used
here). Escalations: none from the lead; the owner decided one thing mid-change (writing product source under a
`.claude/` path through the shell). Stops: one checkpoint before each merge. Manual steps: none. Chores merged since the
last entry: pull request 63 (a local path in two archived notes).

This change alters how work is run. Old figures: no session rules and so no measure of them; core text loaded by the
typed session grows by the rules file's 60 lines. Judge it after the first five Director sessions on a release that
holds it. Reopen if two of them start work with no agreed goal, or end with no record the next one can start from.
Escapes: none seen yet.

Lessons: a text test pins only the sentences it names, so a scenario's main outcome can be deleted with every test
passing; a headless sample found a rule not followed that no test could. Proposed for the owner, up to three: (1) give
the process a stated way to write product source under a `.claude/` path; (2) have the test plan name the sentence that
carries each scenario's main outcome; (3) reword the knowledge page test, as the last entry proposed.
