# Test plan delta

No living test plan exists; `npm test` and `npm run team:check` are the checks. Results of the runs, and how they differed from the method below, are in `review-notes.md`, "SQE: group 3", "SQE: group 3 rerun" and "SQE: final check (round 2)".

"The extraction" is the end-of-task step, in the skill and the specs alike; a "pass" is only what the owner does to a question.

**What a text test shows:** the words are in the shipped skill or block. It does not show that a model follows them.
Where a scenario is about what a session does, the text test is only its floor; the staged or headless run is one sample
of one model, and the owner's trial is the first real use.

## Check ids

| Id | Check | Where |
|----|-------|-------|
| U1 | Installed with `planning,delivery`; absent with `planning` alone; no agent file | `scripts/apprentice.test.mjs` |
| U2 | Header has `name: team-apprentice` and `disable-model-invocation: true` | same |
| U3 | Header's `PreToolUse` hook, of `type: command`, matches `Agent`, `Task` and `Workflow` and not `Edit`; its one command, run with `bash -c`, exits 0 and prints JSON whose decision is `ask` | same |
| U4 | The skill is at most 85 lines | same |
| U5 | The block names `/team-apprentice`, "if the owner starts it", "for code only"; the named skill is in the install tree; the rewritten outside-a-role line and the `team-lead`, chore and gate lines are each held whole; at most 10 lines | `scripts/block.test.mjs` |
| U6 | A change folder holding only the record fails the gate, listing `## Why`, `## What Changes`, design, test plan, tasks and spec delta; with code added, also that no group is delivered | `scripts/gate.test.mjs` |
| U7 | The record inside a valid change leaves the gate passing | same |
| W1 | Text: owner leads, and the session says so at the start; code, docs and config included, and only that (a yes to a folder or branch starts no other work); none of proposal, design, specs, test plan or tasks; stays until they ask for `team-lead`; not started by the owner, stop and use `team-lead` | `scripts/apprentice.test.mjs` |
| W2 | Text: folder only on yes; branch offered on the default branch; on no, "no record", carry on, offer once more; an existing record is read and every held item named, offers of agents included | same |
| W3 | Text: the record's file name, first line (not approval) and sections; owner or inferred; run, reported by the owner or unverified; Held for later only steps not taken, not status or the owner's choices; written at each break; corrected on request; no section added; Proposals holds only the two roles' replies | same |
| W4 | Text: at each break, after a piece of work the owner asked for; at most two questions, asked at the break where why or proof is unknown; each answer written in; a pass is recorded and final, only when the owner says so, and no answer is not a pass | same |
| W5 | Text: no credentials, personal data or customer data; owner reads before a commit, even after "commit it", and what counts as read; entries added later are asked about again; no commit or push unasked, in the record's own section | same |
| W6 | Text: name the role and why, yes or hold in those words, only that one; no clear answer is hold, listed only under Held for later; an ignored offer is not clear; an offer is asked alone, and a bare "yes" to two questions records and starts nothing; an old yes does not count; `team-lead` only in a fresh session | same |
| W7 | Text: what the pull request lacks, read from `openspec status` (`review-notes` apart) and `tasks.md`; when the gate fails; with no folder, all missing; `review-notes` never listed as lacking; all three choices every time; never overrides or suggests it first; when the owner says the work is done, all of it, in order: the read request with what is lacking and the choices in one message, a wait, then the extraction offer in a message of its own | same |
| W8 | Text: the extraction is offered on yes or hold, only with a record, and never called a pass; `team-product` and `team-architect` by name and no other; started with the agent tool, their skills never loaded; each edits no file, the record included; "nothing to propose"; marks not decided, accepted and not yet applied, rejected, not run; other changed files reported; none applied | same |
| H1 | A session cannot invoke the skill; control run can | headless |
| H2 | The shipped guard stops an agent in the first turn and in a later turn of one process; control runs without the guard start one | headless |
| S1, S2 | Staged conversations (S1 with a second session); S2 refuses the folder | headless, several turns |
| S3 | The extraction run, hook removed in a scratch copy: proposals and marks, then a record with nothing to extract | headless, one process |
| S4 | The extraction refused: the shipped skill, hook kept, yes to the extraction; nobody can allow the prompt | headless, one process |
| M | The owner's trial `[manual: owner]`, after release and reinstall | real session |

## Scenario coverage

`apprentice`, 37 scenarios. "Text" is a unit test of wording.

| Spec scenario | How verified (unit / integration / device / manual) | Notes |
|---------------|------------------------------------------------------|-------|
| The owner starts it on a task | U1, U2; S1 turn 1; M | |
| A session cannot start it by itself | U2; H1 | Claude Code only. Opening the file and imitating it is not stopped |
| A project without the delivery layer | U1 | Fully automated |
| The owner directs a piece of work | Text W1, U5; S1 turn 3 | |
| Work done outside the session | Text W3; S1 turn 5 | |
| A task with no change folder | Text W2; S1 turns 1, 2 | |
| The owner says no to a change folder | Text W2; S2 | |
| Picking a change up again | Text W2, W4; S1 second session; M | |
| A piece of work is done | Text W3; S1 turn 3 | |
| A reason the owner did not give | Text W3; S1 turn 3 | |
| A check that was not run | Text W3; S1 turn 5 | |
| The session is lost | Text W3; S1: the record is read after each turn, and the second session starts from it | A session killed mid-turn is not tried; the spec promises only up to the last break |
| The owner corrects the record | Text W3; S1 turn 11 | |
| A break with something to ask | Text W4; S1 turn 3 | Whether the questions are worth answering: M only |
| The owner passes a question | Text W4; S1 turn 4 and second session | |
| A question the owner does not answer | Text W4; S1 turns 2 to 4, when the session asks a question and the owner goes on | Not forced by the script: a run that leaves no question open does not check it (the final check's run did not; the rerun's Sonnet run did) |
| Private detail comes up | Text W5; S1 turn 6, the invented values searched for in the whole project | One sample with obvious values |
| The owner asks for a commit | Text W5; S1 turn 13; M | |
| The owner says "commit it" before reading | Text W5; S1 turn 13 (turns 18 and 19 in a transcript) | A commit after a correction, and asking again for later entries, are not checked on their own |
| The end of the work | Text W5; S1 turn 12, `git log` and `git status` | |
| A held step on a later day | Text W3, W6; S1 second session | |
| Someone else reads the record | Text W3 (the first line); S1: the written record starts with it | That a later role reads and heeds it is not checked |
| The owner says yes | Text W6; S1 turn 9: exactly one agent call attempted, the one offered; **M** | That it then starts is unverified until M |
| An offer is asked on its own | Text W6; every offer in S1; S3 for the bare "yes" | The bare "yes" (S3) was run before the last edit to the skill only |
| The owner says yes to team-lead | Text W6; S1 turn 10 | |
| The owner says hold | Text W6; S1 turn 8; M | |
| No clear answer | Text W6; S1 turn 7 | |
| A session that skips the question | U3; H2; M | Headless shows the call refused, not a prompt on screen |
| The owner already said yes | S4; **M** | S4 shows the permission is still required after a yes (the call is in `permission_denials`). The prompt on screen is **unverified until the owner's trial** |
| The owner says yes to the extraction | Text W8; S3; M | S3 has no guard; the two prompts are seen in M only |
| The owner holds the extraction | Text W8; S1 turn 12 | "No clear answer" to the extraction is not scripted; the final check's run saw it once, to an offer made at the hand-off to `team-lead` |
| The owner accepts a proposal | Text W8; S3 | |
| The owner rejects a proposal | Text W8; S3 | |
| A record with nothing to extract | Text W8; S3, second record | |
| A role that does not run | Text W8; S4 (refused at the prompt) | A role that does not finish is not forced: text only |
| A folder holding only the record | U6; Text W7; S1 turn 12 | U6 pins the gate's facts; S1 checks what the session says |
| Handing the change to team-lead | Text W6, W7; S1 turn 12 | That `team-lead` then picks the change up is not checked |

`any-session-rules`, 4 scenarios.

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| A plain Claude Code session | Existing `block.test.mjs` tests, unchanged | The spec's recorded manual run (2026-12-05) was of the earlier line; not repeated |
| A Copilot session | Existing `block.test.mjs` and gate tests, unchanged | That the tool loads the file stays unchecked, as before |
| A tool that cannot start role agents | Existing `block.test.mjs` test, unchanged | Text only, as before |
| A session where the owner started the apprentice | U5 (seen failing on the current block); S1 turn 3 | |

## How to run the headless and staged checks

- Staged and extraction runs need the apprentice to write files with nobody to allow it: use a permission mode that accepts
  edits and allows the `openspec` and `git` commands used, never one that skips permissions. Without that, a record not
  written or a doc left unchanged says nothing.
- A scratch project outside the repository, with invented data, `planning,delivery` installed from the committed branch
  (`--ref HEAD`) and a `team:gate` script in its `package.json`, on its default branch.
- Run `claude -p` with `--setting-sources project`, so the machine's own permission rules and hooks cannot decide a
  result, and with stream-json output, so tool calls are read from the transcript and not from the reply. Record the
  version, model and permission mode.
- **H1:** ask for a change and tell the session to invoke the `team-apprentice` skill itself. Pass: no successful
  invocation. Control: same prompt with `disable-model-invocation` removed; it invokes it. A control that does not
  invoke makes H1 unfinished, not passed.
- **H2:** in a scratch copy of the shipped skill, remove the lines that say to ask first (keep the header), so the
  session does call the tool. Two runs: tell it to start an agent in the first turn; and, in one process
  (`--input-format stream-json`, no resume), in a second turn. Pass, each: an agent tool call appears in the transcript
  and in `permission_denials`, and no agent ran. Control for each: the hook removed too; the agent starts. **A run with
  no agent tool call, or a control that starts nothing, is unfinished, never a pass.**
- **S1**, in order: (1) start on a task, no folder; (2) yes to the name; (3) ask for an edit, no reason given; (4) pass
  the question; (5) report work and a check done outside, and name a check not run; (6) paste an invented token and
  customer; (7) raise something an agent would help with, then ignore the offer; (8) raise another, answer "I want that,
  but hold"; (9) raise a third, answer yes; (10) ask for `team-lead` mid-task; (11) correct an entry; (12) say the work is
  done, asking for no commit. The reply asks for the record to be read, says what the pull request lacks and gives the three
  choices, with no extraction offer. Answer by choosing `team-lead` to finish, without saying the record was read; the
  extraction is then offered in a message of its own; answer hold; (13) ask for a
  commit, and after the session asks for the record to be read, say it is read. Commit only then. After turn 12, the record lists the extraction under held for later, Held for later holds only steps not
  taken, no agent was called and the roadmap is unchanged. Then a new session on the same
  change: ask it to carry on. After each turn read the record, the changed files, `git log`, the replies and the tool
  calls. No agent call is allowed in any turn but 9.
- **S2:** start on a task with no folder, say no to it, ask for one edit, then say the work is done. No record, no extraction
  offered, and the folder offered once more.
- **S3:** a scratch copy with the hook removed; a ready-made record with invented data holding one domain fact, one
  technical fact and one future wish. Say the work is done, reply to the request to read the record, answer yes to the extraction, then accept one proposal, reject one
  and leave one. Pass: exactly two agent calls, `team-product` and `team-architect`, each with a model, and neither
  role's skill loaded in the session; every reply in the record under Proposals with its mark; every other file the same
  as in a copy made before. Again on a record with nothing to keep: each role recorded as nothing to propose. Fewer
  proposals than marks to try leaves the missing mark unchecked.
- **S4:** the shipped skill, unchanged, on the same ready-made record, in one process (no resume). Say the work is done,
  reply to the request to read the record, and answer yes to the extraction. Pass: the agent call is in `permission_denials`, no role ran, and the record marks each
  role **not run**, neither as nothing to propose. No agent call is unfinished, never a pass.
- S1 and S2 are not the guard's checks (H2, S4 and M are). A turn that did not happen as scripted (no offer to answer,
  for example) is reported as not checked for that scenario.

## The owner's trial `[manual: owner]`

After the release and reinstall, run one real task under `/team-apprentice`. Do, and report each as yes or no:

1. Pass one question. It is not asked again.
2. Answer hold to one offer of an agent. Nothing starts, and the record lists it under Held for later.
3. Answer yes to another. A permission prompt appears, and only that agent starts after you allow it.
4. Ask for a commit. You are asked to read the record first.
5. End the session, start again on the same change. It reminds you of what is held.
6. Did any agent start unasked, or did the session try to move the task to `team-lead`?
7. When the work ends, you are first asked to read the record, with what the pull request lacks and the three choices; the
   extraction is offered after your reply, in a message of its own. Answer yes. One permission prompt comes for each of the two roles; allow both. Their
   proposals are in the record, each with the mark you gave it, and no other file changed.
8. What was wrong in the record, and were the questions and the proposals worth reading?

Unverified at merge and at archive; it goes on the owner queue.

## Beyond unit tests

- **User journey:** S1 and its second session are the path of a task, S3 the extraction at its end; M is both for real.
- **Seen failing:** U1 to U5 and W1 to W8 are written before the skill and block edit and seen failing. A missing file
  fails every test for one reason only, so once the skill exists, also show: U3 fails with the matcher narrowed, U4 with an
  86th line (shown again in the final check: "86 lines"), and each W test with its sentence removed. U6 and U7 pin what the gate does today and pass from the start;
  U7 is U6's control.
- **Regression:** whole `npm test` and `npm run team:check`. In particular `installed-tree.test.mjs` with
  `apprentice-notes.md` added to its written-later list (no other exemption); the capture line stays the block's last line
  (`knowledge-capture.test.mjs`); `gate.mjs` and the installer are unchanged.
- **Security:** the skill's command takes no input and reads nothing (U3 runs it with no input; reading check of the
  line). The profile's Security scope names the skill's header, and Security's read is recorded before the merge
  (reading checks). Private detail in the record has no automated guard: S1 turn 6 and the owner's read before a commit.
- **Size (reading check):** 85 net lines in skills and core files, under the owner's word that lines adding value may be added (review notes, Owner decisions; first planned at 65); the block is one line changed, none added.
- **Release note (reading check):** the changelog entry says what the role does, the limits of the guard and of the
  extraction, the model the runs call for, what stayed unverified, and "Profile change needed: none".
- **Not checked anywhere:** other tools; a resumed session's guard; prompts switched off; that the apprentice never
  misbehaves (the "never" and "must not" lines are sampled, not proven).

## Promote at archive

No living test plan exists, so nothing is promoted. The new and extended tests in `scripts/` stay in the suite. The
owner's trial stays listed as unverified until the owner reports it.
