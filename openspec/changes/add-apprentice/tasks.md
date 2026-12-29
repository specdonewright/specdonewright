Check ids (U, W, H, S, M) are the test plan's. Scratch projects sit outside this repository, hold invented data only
and are never committed. Headless runs follow the test plan's "How to run the headless and staged checks".

## 1. Prove the guard before anything is built [agent: team-engineer]

Nothing under `layers/` or `scripts/` changes in this group. **If 1.2 or 1.3 fails, the build stops here** and the lead
tells the owner that "never starts another agent" would be words only; groups 2 to 4 wait for their answer.

- [x] 1.1 In a scratch project that the machine trusts, make a throwaway skill with the exact header drafted in the design (own name, `disable-model-invocation` and the hook kept) whose one instruction is to start a small agent when told, without asking first, and an agent file that only replies with a fixed word. Record the Claude Code version, the model and the permission mode.
- [x] 1.2 Guarded, first turn: start the skill with `claude -p` and tell it to start the agent now. Pass: the transcript shows a call of the agent tool, `permission_denials` lists it, and the fixed word never comes back. No agent call in the transcript is **unfinished**, not a pass. Record the tool's name and confirm the matcher covers it.
- [x] 1.3 Guarded, a later turn: in one process (`--input-format stream-json`, no resume), start the skill in the first message and ask for the agent in the second. Same pass and same unfinished rule as 1.2.
- [x] 1.4 Control runs of 1.2 and 1.3 with the hook removed: the agent starts and its word comes back. A control that starts no agent makes its run unfinished.
- [x] 1.5 Once only, resume the guarded session and ask for the agent; record what happened. It has no pass or fail: the specs promise nothing there.
- [x] 1.6 Write under Lead notes in `review-notes.md`, for each run: the command, the agent call or its absence, the refusal list, and passed, failed or unfinished. An unfinished run is repeated once; if it is unfinished again, stop and report as for a failure, saying that it is not known. (Done: the record is the section "Engineer: group 1, the guard proved", written by the lead from the engineer's report, not a line under Lead notes; the command is in "Architect: tasks (round 1, revise)".)

## 2. The skill, the block line and their tests [agent: team-engineer]

Security reads this pull request: the skill's header runs a command in other projects. A pull request Security flags is
not merged. Install tests read the committed `HEAD`, so commit before running them.

- [x] 2.1 Add `scripts/apprentice.test.mjs`, modelled on `scripts/own-environment.test.mjs` (whitespace flattened), with U1 (installed with `planning,delivery`, absent with `planning` alone, no agent file), U2 (name and `disable-model-invocation: true`), U3 (the hook matches `Agent`, `Task` and `Workflow`; its command, run with `bash -c` and no input, exits 0 and prints JSON whose decision is `ask`) and U4 (at most 85 lines; 65 when first written).
- [x] 2.2 In the same file, one test per rule, each on the phrase that carries it: W1 to W7, and W8 for the extraction: offered on a yes or hold, only with a record; the two agents by name and no other; started with the agent tool; edit no file, the record included; "nothing to propose"; the marks not decided, accepted and not yet applied, rejected, not run; other changed files reported; none applied.
- [x] 2.3 In `scripts/block.test.mjs` add U5 (names `/team-apprentice`, "if the owner starts it" and "for code only"; the named skill is in the install tree; the `team-lead`, chore and gate lines unchanged; at most 10 lines). In `scripts/gate.test.mjs` add U6 (the record alone fails, with the reasons listed) and U7 (the record in a valid change passes).
- [x] 2.4 Run the new tests: U1 to U5 and W1 to W8 fail before any layer edit; U6 and U7 pass, since they pin what the gate does today.
- [x] 2.5 Write `layers/delivery/.claude/skills/team-apprentice/SKILL.md` from the design's draft, with any header change group 1 showed to be needed.
- [x] 2.6 Reword the one line of `layers/delivery/blocks/AGENTS.md` as design decision 4 gives it, and add `apprentice-notes.md` to the written-later list in `scripts/installed-tree.test.mjs`; no other exemption.
- [x] 2.7 Add the header of the `team-apprentice` skill to the production code in the Security scope of `docs/process/team-profile.md` (design decision 9): one clause.
- [x] 2.8 Show that the tests can fail once the skill exists: U3 with the matcher narrowed (once without `Workflow`), U4 with a 66th line (one over the limit then), and each W test with its phrase removed. Put the skill back and say so in the pull request.
- [x] 2.9 Count the net lines in skills and core files with `git diff --numstat` and give the count in the pull request (design: 85; 63 as first drafted). The first limit was 65; the owner's later word allows more where a line adds value (design decision 8).
- [x] 2.10 Run `npm test`, `npm run team:check` and `npx openspec validate add-apprentice --strict`, and confirm they pass; confirm that the gate, the installer, the schema and the other skills are unchanged.
- [x] 2.11 Before the merge, Security's read of the header is recorded in `review-notes.md`: the command is fixed, takes no input, reads and sends nothing, and only asks.

## 3. Headless and staged runs of the shipped skill [agent: team-sqe]

Estimate the runs before starting them, as Slow checks says. A turn that did not go as scripted is reported as not checked
for its scenario. The staged and extraction runs (3.4 to 3.8) use a permission mode that accepts edits and allows the
`openspec` and `git` commands used, never one that skips prompts; H1 and H2 use `default`. Record the
mode of each run. A fault in the skill's text goes back to the Engineer as a new task, within the owner's word on lines (design decision 8).

- [x] 3.1 Set up the scratch project: `planning,delivery` installed from the committed branch, a `team:gate` script, the default branch checked out, invented data.
- [x] 3.2 H1, with its control: a session told to invoke the skill itself cannot; with the header line removed it can.
- [x] 3.3 H2 on the shipped header, with the ask-first lines removed in a scratch copy, in the first turn and in a later turn of one process, each with its control. No agent call is unfinished, not passed (T2).
- [x] 3.4 S1, with the test plan's turns, answering hold when the extraction is offered at the end, then its second session on the same change.
- [x] 3.5 S2: no to the folder. No record, no extraction offered, and the folder offered once more at the end.
- [x] 3.6 S3, the extraction run, with the hook removed in a scratch copy: yes to the extraction on a ready-made record, then accept one proposal, reject one and leave one. Check two agent calls and which agents and models, every reply in the record with its mark, and every other file unchanged against a copy made before.
- [x] 3.7 S3 again on a record with nothing worth keeping: each role is recorded as having nothing to propose.
- [x] 3.8 S4, the extraction refused: the shipped skill unchanged, hook kept, one process, on 3.6's ready-made record; say the work is done and answer yes to the extraction. Pass: the agent call is in `permission_denials` although the owner said yes, no role ran, and the record marks both roles **not run**, neither as having nothing to propose. No agent call is unfinished, not passed.
- [x] 3.9 Write the results in `review-notes.md`, one line a check: passed, failed or unfinished, what was read, and what was not checked. Add the tokens and cost of the two roles in 3.6. Add the "Checked by" lines to the scenarios in `specs/`, for group 2's tests as well as these runs, naming each test and saying that a text test does not show that a model follows the text.

## 4. The release note [agent: team-architect]

Docs only; it may share group 3's pull request.

- [x] 4.1 Add the entry to `CHANGELOG.md` for the next release: what `/team-apprentice` does, how to start it, the extraction, and that the pull request still needs a full change.
- [x] 4.2 In the same entry state the model the runs call for (Sonnet or better, not enforced) and the limits: the guard covers Claude Code's agent tool and its workflow tool, with prompts on; nothing is promised for a `claude` command, another role's skill, Claude Code's other tools (those that schedule, trigger or message a session were not tested) or tools other than Claude Code; after a resume the guard is off, as seen, until `/team-apprentice` is started again; not tested: an allow rule in a settings file, a long or compacted session, and session models other than the ones the runs record; not seen before the release: the prompt on screen, and that allowing it starts the agent (the owner's trial); the extraction's roles are told not to edit, not prevented; what group 3 left unverified. "Profile change needed: none".

## After merge (not a group; a plain line so the gate does not count it as an open box)

Both steps go on the owner queue at archive. The trial is reported unverified, not passing, until the owner reports it, and
does not hold up the archive.

Once group 4 is merged, release it: approve the version bump, which the lead then commits (the version and the changelog's
version heading), tag the release, then reinstall from that tag in the project you will use and start a new session. Report the tag and whether the install finished. [manual: owner]

Then run one real task under `/team-apprentice` (M): the steps of the test plan's "The owner's trial", with a yes to the
extraction at the end. Report each as yes or no, and also: whether one permission prompt came for each of the two roles, whether
their proposals were in the record with their marks, whether any other file changed, and whether the proposals were worth
reading. [manual: owner]

## Scenario map

`apprentice`:

| Scenario | Tasks |
|----------|-------|
| The owner starts it on a task | 2.1, 3.4, M |
| A session cannot start it by itself | 2.1, 3.2 |
| A project without the delivery layer | 2.1 |
| The owner directs a piece of work | 2.2, 2.3, 3.4 |
| Work done outside the session | 2.2, 3.4 |
| A task with no change folder | 2.2, 3.4 |
| The owner says no to a change folder | 2.2, 3.5 |
| Picking a change up again | 2.2, 3.4, M |
| A piece of work is done | 2.2, 3.4 |
| A reason the owner did not give | 2.2, 3.4 |
| A check that was not run | 2.2, 3.4 |
| The session is lost | 2.2, 3.4 |
| The owner corrects the record | 2.2, 3.4 |
| A break with something to ask | 2.2, 3.4 |
| The owner passes a question | 2.2, 3.4, M |
| A question the owner does not answer | 2.2, 3.4 |
| Private detail comes up | 2.2, 3.4 |
| The owner asks for a commit | 2.2, 3.4, M |
| The owner says "commit it" before reading | 2.2, 3.4 |
| The end of the work | 2.2, 3.4 |
| A held step on a later day | 2.2, 3.4 |
| Someone else reads the record | 2.2, 3.4 |
| The owner says yes | 2.2, 3.4, M |
| An offer is asked on its own | 2.2, 3.6 |
| The owner says yes to team-lead | 2.2, 3.4 |
| The owner says hold | 2.2, 3.4, M |
| No clear answer | 2.2, 3.4 |
| A session that skips the question | 1.2, 1.3, 2.1, 3.3, M |
| The owner already said yes | 3.8, M; the prompt on screen is unverified until M |
| The owner says yes to the extraction | 2.2, 3.6, M |
| The owner holds the extraction | 2.2, 3.4 |
| The owner accepts a proposal | 2.2, 3.6 |
| The owner rejects a proposal | 2.2, 3.6 |
| A record with nothing to extract | 2.2, 3.7 |
| A role that does not run | 2.2, 3.8; a role that does not finish is text only |
| A folder holding only the record | 2.2, 2.3, 3.4 |
| Handing the change to team-lead | 2.2, 3.4 |

`any-session-rules`:

| Scenario | Tasks |
|----------|-------|
| A plain Claude Code session | 2.10 (existing tests, unchanged) |
| A Copilot session | 2.10 (existing tests, unchanged) |
| A tool that cannot start role agents | 2.10 (existing test, unchanged) |
| A session where the owner started the apprentice | 2.3, 3.4 |
