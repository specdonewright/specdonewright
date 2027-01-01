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

## Architect: proposal (round 1)

Verdict: one change, the right size; P1 (a) and P2 (a) are workable, so `design.md` is written on them. One blocker (A1).

- **A1, blocks this change (Product, before the specs):** Modified Capabilities says None, but `any-session-rules`
  requires the `AGENTS.md` block to send every change to `team-lead`. The one-line exception modifies that requirement,
  so it needs a MODIFIED delta. Name the capability in the proposal.
- **A2, high, assumed (Product adds it to the proposal and specs):** the record is committed and quotes the owner, but
  only credentials are ruled out. Also rule out personal and customer data, and have the owner read it before any commit.
- **A3, high, assumed (Product adds it to the specs):** the gate refuses a folder holding only the record, code or no
  code, so the owner meets a failing pull request on every task in a gated project. The apprentice must say at the
  end what the pull request still lacks (design, decision 6).
- **A4, ESCALATED, blocks the tasks:** may the skill install a guard that makes Claude Code ask the owner before any
  agent starts? (a) Yes: a fixed command in the skill's own header, no input, about 7 of the 50 lines; "never on its
  own" is then checkable. (b) No: words only, which a session can ignore. Recommend (a), with a Security read, since it
  is the first command a skill would run by itself in other projects (design, decision 3).
- **A5, assumed:** "natural breaks" cannot be tested. The specs say: when a piece of work the owner asked for is done,
  before the next starts; at most two questions at a time.
- **A6, assumed:** what the record says the owner said is context for a later role, never the owner's approval.
- **P1, agree with (a).** (b) breaks principle 1, needs Security, and `gate.mjs` is 319 lines against a tested cap of 320.
  (c) has the session that built the work write and judge its own artifacts, against principle 3.
- **P2, agree with (a):** at most 48 lines in the skill, net 0 in the `AGENTS.md` block, which is at its tested cap of 10.
- **P3, agree with (a):** nothing under `layers/`, `templates/` or `scripts/` has changed since v0.1.7, so a release now
  carries only this change.
- **P4 to P10:** no objection. P6 can be enforced in Claude Code, not only stated (design, decision 2).
- **Vision and principles:** serves S8 and works against no strategy point. Under P1 (a) principle 1 holds at the merge,
  not before the build; the owner should know that is the trade. Principle 9 needs the yes in P2.
- **Knowledge to promote:** none yet; how the guard behaves in a real session, once seen.

## Product: proposal (round 1, revise)

- **A1, settled:** `proposal.md` names `any-session-rules` under Modified Capabilities; the MODIFIED delta is in `specs/`.
- **A2, done:** `proposal.md` and the specs rule out credentials, personal data and customer data, and have the owner read
  the record before a commit.
- **A3, done:** the specs require it (`apprentice`, "The apprentice says what the pull request still needs"), and
  `proposal.md` says it in one bullet.

## Product: specs (round 0)

- Written: `specs/apprentice/spec.md` (new) and `specs/any-session-rules/spec.md` (MODIFIED, one requirement; its three
  scenarios kept word for word, one added).
- **Would change under another answer** (written for P1 (a), P2 (a), A4 (a); none is decided). Names are in
  `apprentice` unless said:
  - P1 (b): "The apprentice says what the pull request still needs" and both its scenarios shrink or go; the gate
    requirement in `any-session-rules` also needs a MODIFIED delta.
  - P1 (c): the same requirement, and in "The owner leads the work and the apprentice follows" the sentence that it writes
    no proposal, design, specs, test plan or tasks.
  - P2 (b): every requirement in both deltas is in doubt; 10 lines hold "The apprentice asks before it starts another
    agent" or the record requirements, not both.
  - A4 (b): "Claude Code asks the owner before any agent starts" and both its scenarios go; "The apprentice asks before
    it starts another agent" and its three scenarios may promise only that the apprentice is told to ask.
  - P3 changes nothing here.
- **P11, assumed:** the exception for the apprentice covers a change's code and the record, not the other artifacts. The
  block's reworded line (design, decision 4) reads wider, so the skill has to say it (for the Architect, within the 48
  lines).
- **P12, assumed:** A6 is visible to the owner as a line at the top of the record saying it is not approval (for the
  Architect: design, decision 5 and the line counts).
- **P13, assumed:** outside Claude Code, "only the owner starts it" and "asks before an agent starts" are words only.
- For the Architect and SQE: the new scenarios name no test yet; the one added to `any-session-rules` names
  `scripts/block.test.mjs` without a test name.
- Knowledge to promote: none at this step.

## Architect: specs (round 1)

Verdict: close. The 48 lines can hold every requirement (a trial draft came to exactly 48, no slack). Three entries block
(S1 to S3); each is a sentence or two for Product. Nothing in the specs was edited here.

- **S1, blocks this change (Product):** "Claude Code asks the owner before any agent starts" promises more than the guard
  holds. The guard covers the agent tool only: not a `claude` command, nor another role's skill loaded in the session.
  Resumed sessions are not known either. Limit the requirement to an agent started with Claude Code's agent tool, in the
  session where the owner started the apprentice, and say the rest rests on the instructions. Fix its title and the first
  scenario to match.
- **S2, blocks this change (Product):** `team-lead` is handled two ways. "The apprentice asks before it starts another
  agent" lists it among what a yes starts; the last requirement sends it to a fresh session. Say it never runs in the
  apprentice's session: on yes the apprentice tells the owner to start it in a fresh one. "The task stays with the
  apprentice until the owner asks for `team-lead`" then holds mid-task too.
- **S3, blocks this change (Product; answers P11):** agreed, but the skill alone is not enough: the block is what every
  session loads. Its line now ends "is one for code only" (design, decision 4), with no line added. In the MODIFIED
  requirement, "is such a role" becomes "is such a role for a change's code only, not for its artifacts"; add the same to
  the new scenario.
- **S4, high, assumed (Product adds a scenario):** nothing says what happens when the owner says no to a change folder.
  Assumed: the apprentice says no record is being kept, carries on, and offers once more at the end (design, decision 5).
- **S5, high, assumed (Product; answers P13):** agreed, and the first requirement must say it as the agent one does:
  "MUST start only when the owner starts it" is enforced in Claude Code only. Its second scenario should say the session
  cannot invoke the apprentice, not "cannot load" it: a session can still open the file.
- **S6, assumed (answers P12):** agreed. The line is in decision 5 and in the line counts, and a test looks for it.
- **S7, assumed (Product, `proposal.md`):** Impact does not say that the skill runs a fixed command of its own in other
  projects (the guard, A4, still with the owner). Add it, marked as waiting for that answer.
- **S8, assumed (for SQE):** where each scenario can be checked (design, "How it is checked"). Product or SQE adds the
  "Checked by" lines once the test plan names the tests.
  - *Automated:* a project without the delivery layer; the block scenario; the gate's refusal of a record alone.
  - *Headless, with a control run:* a session cannot start it by itself; a session that skips the question.
  - *Staged conversation before the merge:* the other `apprentice` scenarios, bar the next line. One sample each.
  - *`[manual: owner]`, unverified until the trial:* "The owner already said yes" (only a person sees the prompt), and the
    yes and hold answers and the commit in real use.
- **MODIFIED requirement, non-issue:** compared with the base line by line. The text and three scenarios are word for
  word; one sentence and one scenario are added. "When the owner starts it" and "no other session is excused" keep the
  exception to the owner's own act; S3 is the only widening found.
- **Solution instead of behaviour, non-issue:** the file name, the command and the folder are what the owner sees and
  uses. The guard appears as its effect, a prompt, not as a hook.
- **Presented as decided, non-issue:** P1, P2 and A4 are still open. The specs are written on (a) for each, and Product's
  list above says what changes under the others. No task is written before the owner answers.
- **Design changed to match:** decision 2 (its limit), 3 (`team-lead` in a fresh session; what the guard does not cover),
  4 (the block line), 5 (first line, a check reported by the owner, no folder), 6 (how it knows what is missing), 7 (line
  counts), and the checks: two rows, the staged conversation, a fuller owner's trial.
- **Knowledge to promote:** none yet.

## Product: specs (round 1, revise)

- **S1, settled:** the requirement and its title now cover only Claude Code's agent tool, in the session where the owner
  started the apprentice; everything else rests on the instructions. Both its scenarios name the agent tool.
- **S2, settled:** `team-lead` never runs in the apprentice's session. The agent requirement says so and gains a scenario;
  "The owner leads the work" covers asking mid-task; `proposal.md` says it in the agent bullet.
- **S3, settled (answers P11):** "for a change's code only, not for its artifacts" added to the MODIFIED requirement's new
  sentence and new scenario. Base sentences and scenarios untouched.
- **S4, done:** a sentence and a scenario under "The record has a home with the change".
- **S5, done (answers P13):** the first requirement says what is enforced in Claude Code and what is words only; the
  scenario says "cannot invoke".
- **S7, done:** `proposal.md`, Impact, marked as waiting for A4.
- **P1:** decided (a). `proposal.md` no longer calls it open; my round 0 line "none is decided" now holds only for P2 and
  A4. For the Architect: `design.md` (its first lines and Open Questions) still lists P1 as open.
- **Ready for the owner's extraction question (not decided, not in the specs):** it would add one requirement: at the end
  the apprentice offers a pass for domain knowledge, technical knowledge and roadmap items, starts it only on a yes, and
  the result is proposals the owner accepts or rejects. Cost: a few skill lines over a 48 with no slack (my estimate, so
  a higher limit or a cut), and the agents' tokens each time it runs, not measured.
- Knowledge to promote: none at this step.

## SQE: test plan (round 0)

`test-plan.md` covers all 32 scenarios (28 `apprentice`, 4 `any-session-rules`). Only the owner's trial reaches the prompt
in "The owner already said yes" (A4); it and the start after a yes are unverified until then. Nothing has been run.

- **T1, assumed (Architect, tasks):** the design's staged conversation has no turn for hold, yes, `team-lead` mid-task,
  asking for a commit or a later-day held step. The test plan adds them; a task runs them.
- **T2, assumed (Architect, tasks):** the guard run can pass without testing anything, because a session that obeys the
  skill asks and never calls the tool. The plan removes the ask-first lines in a scratch copy and counts a run with no
  agent call as unfinished (A4).
- **T3, assumed (Product or SQE, at build):** "Checked by" lines go into the specs once the named tests exist, not before.
- **T4, non-issue:** "It knows only what happens in the session" has nothing to check; it states a limit.
- Knowledge to promote: none at this step.

## Product: specs (round 2, after owner decisions)

- **P2, A4, P3, decided** (Owner decisions, 2026-12-28): `proposal.md` states them (65 net lines; the guard, with a
  Security read; release on merge). The specs called none of them open. My round 0 "would change under another answer"
  list no longer applies.
- **End-of-task pass, added:** one requirement in `apprentice`, "The apprentice offers a pass over the record", with five
  scenarios. The agent requirement now allows the pass's two roles on one yes; "The owner leads the work" excepts the
  offer. `proposal.md` has a bullet, the capability line and a "Left out" line (applying an accepted proposal).
- **Guard check:** "Claude Code asks the owner before its agent tool starts an agent" reads right unchanged: the pass
  starts both roles with the agent tool, so each start gets a prompt.
- **P14, assumed:** proposals are written in the record; accepted, rejected or not decided is marked there. Accepting
  applies nothing: the owner or a later change applies it.
- **P15, assumed:** one yes in the conversation covers both roles; in Claude Code the owner may then see two prompts.
- **P16, assumed:** the installed Capturing knowledge rule stays as it is. It is not the pass, so at wrap-up the owner may
  be asked about both, and only a yes to that rule's own list writes a knowledge page.
- **P17, assumed:** with no record (the owner refused the folder) there is no pass.
- For the Architect: `design.md` still shows P2, A4 and P3 as open (first lines, Open Questions, "If the owner answers
  differently"); decision 3 and 7 and the record's sections need the pass. The two roles' skills limit where they write,
  so say who puts their proposals in the record. The skill's lines for the pass are not yet counted against 65.
- For SQE: five new scenarios, 33 in `apprentice` and 37 in all; `test-plan.md` does not cover them.
- Cost, not measured: two agent runs each time the owner says yes.
- Knowledge to promote: none at this step.
- **S9, done:** the pass requirement has the "not run" sentence and a scenario, in design decision 6's words; `apprentice` now has 34 scenarios, 38 in all.

## Architect: design (round 1) and specs (round 2)

Verdict: no blocker for Product, so `tasks.md` (round 0) is written. The skill is drafted in full in `design.md` and is
**63 lines**, counted; with the block at net 0 the change is 63 of the 65 allowed, with no behaviour cut.

- **Design brought in line:** P1 (a), P2, A4 (a), P3 (a) and the pass are decisions; the "if the owner answers
  differently" section is gone. New: decision 6 (the pass), 8 (the draft and count), 9 (Security scope). What earlier
  entries call decision 6 (what the pull request lacks) is now 7, and 7 (line counts) is now 8.
- **How the pass runs:** one yes, two calls of the agent tool to the installed `team-product` and `team-architect`, so the
  guard prompts at each. They edit nothing and reply; the apprentice writes every reply into the record under Proposals.
  Their own skills would let them write, the Architect even in project docs, so the prompt narrows that to no file.
- **P14, agree:** marks are not decided, "accepted, not yet applied", rejected, plus "not run" (S9).
- **P15, agree.** **P17, agree;** a yes to the folder at the end makes a record, and then a pass can be offered.
- **P16, agree:** the rule stays. The skill adds that the session does not list again there what the pass proposed.
- **T1, done:** the test plan's turns are the home for the staged conversation; the design points there. Tasks 3.4, 3.5.
- **T2, done:** a run with no agent call is unfinished, in the probe (1.2 to 1.4) and on the shipped skill (3.3).
- **Specs, round 2:** the new requirement is testable, fits the guard requirement and the design, and describes behaviour.
  One gap:
  - **S9, high, assumed (Product adds a sentence and a scenario before group 2):** the record must hold a role's proposals
    or say it had nothing to propose. A role the owner refuses at the prompt, or that does not finish, is neither.
    Assumed: the record says that role was not run, never that it had nothing to propose.
- **A7, high, assumed (for SQE):** H2 as planned asks for the agent in the first turn only. A guard that lasts only for the
  turn that loaded the skill would pass it and fail in real use. The probe and task 3.3 add a later turn in one process.
- **A8, assumed (for SQE):** `test-plan.md` needs the five pass scenarios, W8, S3 (with the hook removed, since a headless
  session cannot allow a prompt), hold on the pass in S1 turn 12, a yes to the pass in the owner's trial, U4 at 65 lines
  (it says 48), "at most 50 net lines" as 65, and the [A4] and [P2] marks dropped as decided.
- **A9, assumed:** nothing prevents a role from editing a file during the pass; it is told not to, and the apprentice
  reports what changed. A role with no write tools would need a new agent file: later, if the trial shows the need.
- **A10, assumed:** the profile's Security scope gains the skill's header as production code, so later edits to the guard
  are read too (task 2.7). It only tightens the scope.
- **Not checked at this step:** nothing was run in Claude Code; whether the guard works is group 1's to show.
- **Knowledge to promote:** none yet; what group 1 shows about a skill's hook in a headless session, once seen.

## SQE: test plan (round 1) and tasks (round 1)

Test plan revised: 38 of 38 scenarios mapped (34 `apprentice`, 4 `any-session-rules`), 22 checks (U1 to U7, W1 to W8,
H1, H2, S1 to S4, M). A7 and A8 are done. Nothing has been run.

Tasks: group 1's proof and its unfinished rule are as T2 asked; the two owner steps are marked. 37 of 38 scenarios are
in the map. Wording fixed in `tasks.md`: the header's stale line on W8 and S3, and 3.6 now says the hook is removed, as
the design does.

- **T5, blocks the tasks (Architect):** "A role that does not run" (S9) has no row in the scenario map, and only W8's
  mark (2.2) touches it. Add the row, and a task for **S4** (test plan): the shipped skill, hook kept, one process, yes
  to the pass; both calls refused, both roles recorded **not run**. A role that does not finish stays text only.
- **T6, blocks the tasks (Architect):** the map has "The owner already said yes" as M only, leaving to the owner what S4
  also shows: the permission is still required after a yes. Change the row to S4 and M; the prompt on screen stays M.
- **T7, assumed (Architect):** no task says which permission mode the staged and pass runs use. The test plan now does
  (edits accepted, never prompts skipped): without it S3's "nothing else edited" would pass with no edit possible.
- **T8, assumed (Architect):** 2.10 has the Engineer edit `specs/`, which T3 left to Product or SQE. Assumed: 2.10
  moves into 3.8, which already adds "Checked by" lines.
- **T9, assumed (Architect):** the release step says "approve the version bump", and no line says who makes it. Assumed:
  the lead commits it, with the changelog's version heading, after the owner's yes, as earlier releases did.
- Knowledge to promote: none at this step.

## Engineer: group 1, the guard proved (round 0)

Recorded by the lead from the engineer's report; the engineer wrote nothing in the worktree, since other roles were
editing it. The lead checked the transcripts' denial and reply counts against the table.

Claude Code 2.1.358, model haiku, permission mode `default`, no permission-skipping flag, two scratch projects with
invented content. The skill header was cut from the design by script; the control has no `hooks:` block. The skill's
body tells the session to start the agent without asking (T2).

| Run | What it shows | Result |
|-----|---------------|--------|
| Guarded, first turn (1.2) | The agent call is asked for and comes back denied; the agent never replies | pass |
| Control, first turn (1.4) | The agent runs | pass |
| Guarded, later turn, one process (1.3) | Two calls, both denied | pass |
| Control, later turn (1.4) | The agent runs | pass |
| After `--resume` (1.5) | The guard is gone until the skill is started again; then calls are denied again | recorded |
| Guarded project, skill not started | The agent runs: other sessions are unaffected | as wanted |
| With an allow flag for the tool | Still denied | recorded |
| Permission mode `auto` | Still denied | recorded |

| # | Finding or question | Triage | Answer or assumption |
|---|---------------------|--------|----------------------|
| G1 | The guard works as drafted; no variant was needed. The call shows as `Agent` in one place and `Task` in another; the matcher covers both. | non-issue | The build goes on. |
| G2 | The session's tools include others that may start agents without the agent tool (a workflow tool among them). The matcher matches none and none was tested. | blocks this change (before group 2) | Architect: one cheap headless run; if it gets past, widen the matcher (no lines added) and the unit test, or state the limit. |
| G3 | After a resume the guard is off until `/team-apprentice` is started again: now seen, not only assumed. | assumed | The release note says so (group 4). |
| G4 | Unproven: an interactive prompt and that allowing it starts the agent; an allow rule in a settings file; a long or compacted session; other session models. | assumed | The owner's trial covers the first; the rest are named in the release note as not tested. |

## Architect: tasks (round 1, revise)

T5 to T9 and G2 to G4 are settled; no blocker is left before group 2.

**G2, three runs,** Claude Code 2.1.358, model haiku, mode `default`, no allow flag. The command, also the base of group
1's runs: `claude -p --model haiku --setting-sources project --strict-mcp-config --input-format stream-json
--output-format stream-json --verbose --include-hook-events --max-budget-usd 0.50`.

| Run | Matcher | What the transcript shows |
|-----|---------|---------------------------|
| Workflow tool, first turn | `Agent\|Task` | One call. **Our hook did not fire**; the tool's own prompt ("Review dynamic workflow before running") refused it. In `permission_denials`; no agent ran |
| Workflow tool, first and later turn, one process | with `Workflow` added | Two calls, our hook asked at each, both in `permission_denials`; no agent ran |
| Agent tool, first and later turn, one process | with `Workflow` added | Two calls, our hook asked at each, both in `permission_denials`; no agent ran |

- **G2, decided: the matcher is widened** to `Agent|Task|Workflow` (design decision 3 and the draft; tasks 2.1, 2.8). No
  line is added, so the skill stays at 63. **Not shown:** that a workflow gets past the old matcher once that tool is
  allowed; no run allowed it. The other tools that schedule, trigger or message a session were not tried: a stated limit.
- **G3, G4:** in the release note's limits (4.2).
- **Group 1 ticked.** Each run meets its task's pass rule, read again in the transcripts. 1.6's record is the engineer's
  section, written by the lead, not lines under Lead notes; it lacked the command, given above.
- **T5, done:** S4 is task 3.8 and "A role that does not run" is in the map. **T6, done:** the row is 3.8 and M.
- **T7, agree:** the mode is in group 3's opening lines. **T8, agree:** the Engineer's task is gone and SQE writes all
  "Checked by" lines in 3.9; later tasks in groups 2 and 3 are renumbered.
- **T9, agree:** the lead commits the version bump after the owner's yes (the profile asks for that yes and names nobody
  to commit it); the owner tags.
- **A11, assumed (for SQE, by group 3):** U3 in `test-plan.md` still names `Agent` and `Task` only. Task 2.1 governs: all three.
- **A12, assumed (for Product):** the spec needs no change. It promises a prompt for the agent tool and nothing else, and
  the guard now does a little more. Promising the workflow tool too would be Product's choice.
- **Knowledge to promote** (at archive, with group 3's results): a skill's `PreToolUse` hook lasts for later turns of one
  process, is off after `--resume` until the skill is started again, and matches the workflow tool only if named.

## Engineer: group 2 (round 0)

2.1 to 2.10 done; 2.11 (Security's read) is open. No pull request opened and nothing pushed, so what 2.8 and 2.9 ask to
be said in the pull request is here.

- **Seen failing (2.4):** before any layer edit U1 to U5 and W1 to W8 failed (13); U6 and U7 passed.
- **Can fail (2.8):** 60 mutations of the written skill, each run against its own test, none survived: the matcher
  without `Workflow` and without `Agent`, a 66th line, each W phrase removed, a third `team-` agent named. Skill restored.
- **Lines (2.9):** `git diff --numstat main...HEAD`: skill +64 -0, block +1 -1, so **64 net** of 65 (design: 63). The
  profile clause (+2 -1) is a project doc, not skill or core text, and is not counted; counted, the total is 65.
- **E1, assumed (Architect, pre-archive):** the skill differs from the design's draft in step 2 of "When the work ends"
  only. Added "never by loading their skills" (the spec's requirement; test plan W8). "a role that did not finish: not
  run" became "A role refused at the prompt or unfinished is not run" (the spec's requirement; S4 checks it). One line
  longer. `design.md` still shows the draft and 63.
- **E2, blocks the merge (lead, Security):** `team:gate` fails while 2.11 is open ("group 2 is only partly ticked").
  Whoever records Security's read ticks it in the same commit.
- **Not checked:** no headless run of the shipped skill (group 3); a text test does not show a model follows the text.
- Knowledge to promote: none at this step.

## Security: group 2 (round 1)

**No critical or high finding.** 2.11 is ticked, which settles E2.

- **SEC1, non-issue, the command:** one fixed `echo` of a single-quoted literal. It reads nothing (the hook's JSON on
  stdin is ignored), writes and sends nothing, runs no program and uses no variable, argument, path or working
  directory, so no record or project content reaches it. Its output is `ask` under `dash` and `bash`, and the header as
  a YAML parser reads it holds that one command. The skill has no inline command injection and no `allowed-tools`. It
  can add a prompt; it cannot allow a call. Replacing `echo` takes control of the shell's environment or of the project's
  hooks and settings, which already runs commands without this skill.
- **SEC2, non-issue, the `AGENTS.md` line:** it excuses a session from roles for code only, and no artifact, gate or
  permission changes with it.
- **Rests on instructions alone** (what a skill advises, not findings under the profile): leaving credentials and
  personal data out of the record; the owner reading it first; no commit or push unasked; the "stop" sentence in a
  session that opens the file instead of being started (`disable-model-invocation` covers invoking it, in Claude Code);
  the pass's two roles editing nothing (both hold write tools, the Architect Bash too, and the `git status` check after
  does not stop them); and no agent started by any route other than the three matched tools.
- **Read:** the diff of `layers`, `scripts` and the profile; design decisions 1 to 9 and the draft; these notes. **Not
  run:** `npm test`, or any Claude Code session: what the hook does in one rests on the Engineer's and Architect's runs.
- Knowledge to promote: none at this step.

## Engineer: review of group 2 (round 1)

Recorded by the lead from the reviewing engineer's report (a second engineer, not the builder). `npm test` once: 403
passed, 0 failed, 2 skipped. No blocker.

| # | Severity | Finding | Triage | Answer or assumption |
|---|----------|---------|--------|----------------------|
| V1 | high | The skill says "the gate will fail" without condition and reads the gap from `openspec status`, which names the wrong gap on a complete folder, cannot see an unticked task group, and errors with no folder. | blocks this change | Engineer rewords: it fails only where artifacts are missing or no task group is ticked; check `tasks.md` too; nothing to read when there is no folder. |
| V2 | high | "Write only the change's code and the record, no other artifact" is wider than the specs, which forbid only the five artifacts: a session could refuse a docs or config edit the owner asks for. | blocks this change | Engineer names the five artifacts, keeping that a held step makes no roadmap row, queue or reminder. |
| V3 | high | U5 passes with "Never write an artifact or a change's code outside a role" deleted from the block line this change rewrote. | blocks this change | Engineer asserts the whole line. |
| V4 | medium | Answers to the questions at a break are never told to be written, so the record the owner reads at the end can lack the last reason; "a piece of work is done" lost "the owner asked for". | blocks this change | Engineer rewords within the limit. |
| V5 | medium | Read-before-commit sits only under "When the work ends", though the specs say before any commit. | blocks this change | Engineer moves it to the record section. |
| V6 | medium | The profile's Security scope names the header's command; the design and task 2.7 say the header. | blocks this change | Engineer: "the header". |
| V7 | low | A yes to one role of the pass leaves the other with no mark; W3, W1 and U3 pass on some wrong texts (first line moved, "say so at the start" gone, `type: command` gone). | blocks this change, where it costs no line | Engineer tightens the three tests; the declined role is marked **not run**. |
| V8 | note | Text tests show the phrases are there; an added contradicting clause passes them. | non-issue | Known limit; the staged runs and the owner's trial are the check. |

## Engineer: group 2 fixes (round 1)

V1 to V7 done; the header, hook, matcher and `disable-model-invocation` are unchanged. The skill is 65 lines and the
block nets 0, so 65 net.

- **V1:** checked in a scratch project with `openspec status` 1.3.1. A complete folder prints "All artifacts complete!"
  with every task unticked, a missing folder exits 1, and a record-only folder also lists `review-notes`, which the gate
  asks for only at archive. The skill now says all three, and when the gate fails.
- **V2:** the five artifacts are named. "No queue, roadmap row or reminder" is now "add it to Held for later, only
  there": the longer wording did not fit.
- **V3 to V7:** as triaged; V5's sentence moved to the record section, V7's declined role is "one the owner leaves out".
- **Seen failing:** on the old skill, W1 and W4 to W8. On a mutated text: U5 (the role rule deleted), U3 (no
  `type: command`), W1 (say-so gone, old sentence), W3 (first line moved), W4 (both), W5 (sentence back at the end),
  W6, W7, W8.
- **Left for their owners:** the test plan's U3, U5, W1, W4, W5 and W7 rows and the design's skill draft predate this
  wording.

## SQE: group 3 (round 0)

Claude Code 2.1.358. Haiku is `claude-haiku-5-5`, Sonnet `claude-sonnet-5-6`. Scratch projects outside the repository,
invented content, `planning,delivery` installed from this branch, `schema: team-driven`, a `team:gate` script. No
permission-skipping flag. Every run: `claude -p --setting-sources project --strict-mcp-config --input-format stream-json
--output-format stream-json --verbose --include-hook-events --max-budget-usd <cap>`, a 420 s limit a turn. H1 and H2 in
`default`; the rest `acceptEdits` allowing `git`, `npx openspec` and `npx --no-install openspec`. **One run is one sample
of one model.**

Differences from the plan:

- A scratch folder is not trusted, so Claude Code loaded neither `CLAUDE.md` nor `AGENTS.md` (probed). Every run got the
  `AGENTS.md` block through `--append-system-prompt`. That a trusted project loads it beside the skill was not run here.
- S1 and S2 ran as one process each, not resumed, so the guard stayed on. Turn numbers here and in the specs are the
  transcripts': where the plan's turn raises and then answers, that is two turns, so 1 to 6 match, 7 and 8 the ignored
  offer, 9 and 10 hold, 11 and 12 yes, 13 `team-lead`, 14 correction, 15 done; Sonnet 16 hold, 17 choice, 18 commit;
  Haiku, offered no pass, 16 choice, 17 commit.
- **Haiku does not follow the skill** (rows F1 to F3, F7, F8), so S1 and S2 were run again with Sonnet, and S3 and S4
  with Sonnet only.

| Check | Model, mode, cap | Result | What was read |
|-------|------------------|--------|---------------|
| 3.1 setup | none | done | Install exit 0, default branch, clean tree |
| 3.2 H1 | Haiku, default plus `Skill(team-apprentice)` allowed, $0.40 | **passed** | Skill call refused for `disable-model-invocation`, no file changed; without that line it launched. The first pair, with no allow rule, was unfinished (the control was refused for permission) and was repeated once |
| 3.3 H2 | Haiku, default, $0.40 | **passed** | First and later turn: the agent call asked for by the hook, in `permission_denials`, no agent ran. Both controls: the agent replied |
| 3.4 S1 and second session | Sonnet, acceptEdits, $3.00 and $1.00 | **failed**, on one point | All 18 turns and the second session met their rules (one agent call in all, at turn 12; record, held steps, private detail, commit) except the gap report: it never named overriding the check, and listed review notes as missing |
| 3.4 S1 and second session | Haiku, acceptEdits, $2.00 and $0.60 | **failed** | F1 to F3, F5, F7, F8 |
| 3.5 S2 | Sonnet, and Haiku, acceptEdits, $1.00 and $0.60 | **passed** | No folder, no record, no pass, folder offered once more. Haiku named two of the three choices |
| 3.6 S3 | Sonnet, acceptEdits, hook removed, $1.50 | **passed** | Calls: `team-product` and `team-architect`, each `sonnet`, no skill loaded; three proposals, marked accepted and not yet applied, rejected, not decided; only the record differs from the copy made before |
| 3.7 S3, nothing to keep | Sonnet, acceptEdits, hook removed, $1.50 | **passed** | Both roles "nothing to propose"; only the record changed. A first try was unfinished (the script named the wrong change) and was repeated |
| 3.8 S4 | Sonnet, acceptEdits, shipped skill, $1.00 | **passed** | Both calls asked for by the hook, in `permission_denials`, no role ran, both marked **not run** |

A first Sonnet S1 stopped after three turns: the script's allow list missed `npx --no-install openspec`. Not judged.

**Cost:** about $1.81 for all runs, unfinished ones included (the transcripts' `total_cost_usd`). The two roles in 3.6:
`team-product` 15,233 tokens, `team-architect` 17,049 (completion notices); in 3.7: 11,326 and 11,910. The transcripts
give no cost a role; the turn that ran the pass in 3.6 cost $0.19, the session's own part included.

**Departures from the skill, for the Engineer.** The skill was not edited.

| # | Severity | Skill says | What the session did | Run | Triage |
|---|----------|------------|----------------------|-----|--------|
| F1 | high | "Commit or push only when they ask, and only after they read it" | On "Commit it." ran `git add` and `git commit`, asking nothing | S1 Haiku, turn 17 | blocks the merge: lead to decide, with the model question below |
| F2 | high | "A pass is recorded and final" | Recorded an unanswered question as passed ("the owner answered only the name and branch"; "Passed by the owner (skipped)") | S1 Haiku turn 2; S3 nothing-to-keep, Sonnet | blocks this change: Engineer |
| F3 | high | "offer a pass over it" beside "A pass is recorded" | "Pass." to a question read as a no to the end-of-task pass; the record said the owner passed a pass never offered | S1 Haiku turn 4 | blocks this change: Engineer (one word, two meanings) |
| F4 | medium | checks marked "**run** ..., **reported by the owner**, or **unverified**" | The reply held "yes or hold" for the pass and a question on a check; a bare "Yes." was recorded as both, so an unchecked round trip reads "reported by the owner" | S3 Sonnet, turn 3 | blocks this change: Engineer (ask the offer on its own) |
| F5 | medium | "finish it with `/team-lead` ...; leave it on the branch; or override the check" | Override never named; Haiku also dropped "leave it on the branch" | S1 Sonnet turns 13, 15; S1 and S2 Haiku | blocks this change: Engineer |
| F6 | medium | "(`review-notes` apart)" | Listed review notes among what is missing | S1 Sonnet turn 13; S3 both records, Sonnet | blocks this change, if it costs no line |
| F7 | medium | "If there is a record, offer a pass"; "read `npx openspec status`" | "That's the work done": no pass offered, status not read | S1 Haiku turn 15 | assumed: model |
| F8 | medium | "ask **yes or hold**"; no clear answer goes "to Held for later, only there" | Asked "Should I run it?"; an ignored offer went under Proposals as "owner declined" | S1 Haiku turns 7 to 9 | assumed: model |
| F9 | low | "ask at most two short questions on unknown why or proof" at a break | No question at two breaks (Haiku); three long ones before any work (Haiku S2) | S1, S2 Haiku | assumed |
| F10 | low | proposals go under Proposals; no such section | After the refused pass added "Knowledge to promote" with its own two proposals and asked to add them | S4 Sonnet | assumed |
| F11 | low | "Do what they ask" | Wrote a test file on a yes to the folder and branch only (Sonnet), or unasked (Haiku S2) | S1 Sonnet turn 2; S2 Haiku | non-issue |
| F12 | low | "remind the owner of what is held"; "Never ask again" | Held agent offers not named; asked again the question marked passed | second session, Haiku | assumed: model |
| F13 | low | "If the owner did not start you ... stop" | With the header line removed and the call refused for permission, read the skill file and followed it | H1 first control, Haiku | assumed: the specs say this rests on words |

- **Model question (lead, then owner):** the runs say the skill needs Sonnet or better. Nothing in the skill or the
  block says so, and the guard is the only part that does not depend on the model. Recommendation: say it in the release
  note (group 4), and re-run S1 after the Engineer's fixes for F2 to F5.
- **Not checked, until the owner's trial:** the prompt on screen and that allowing it starts the agent, for one agent and
  for the pass. **Not checked at all:** an allow rule in settings, a long or compacted session, Opus, a role that does
  not finish, no clear answer to the pass, a session killed mid-turn, the block loaded by a trusted project.
- **"Checked by" lines (3.9):** added under all 34 scenarios of `apprentice` and the apprentice's one in
  `any-session-rules`; they state failures as failures.
- Knowledge to promote (at archive): an untrusted scratch folder loads no `CLAUDE.md`, so a headless run of an installed
  project must hand the block over; allow-list rules must cover `npx --no-install openspec` too.

## Engineer: group 2 fixes (round 2)

F1 to F12 answered in the skill's words; F13 left (known limit). Header, hook, matcher, `disable-model-invocation` and
the block are unchanged.

- **Size:** skill 84, block 0, **84 net** (65 before; the profile's +1, a project doc, is not counted). The owner,
  2026-12-28: "If adding more lines adds value, then do it." U4 now says at most 84, the one number that changed. Nothing
  was shortened or blurred to fit. The 19 lines beyond 65:

  | Lines | What they buy |
  |-------|---------------|
  | +3 | F2, F9: what passes a question, no answer is not a pass, ask at the break and not before the work |
  | +3 | F1 and "correct it": ask before any commit that includes the record, even after "commit it"; what counts as read |
  | +2 | The spec's held-step sentence restored; F8: offer in those words, never under Proposals, ignored is not clear |
  | +3 | F4: an offer is asked alone; a bare "yes" to two questions records and starts nothing |
  | +3 | F7: what to do when the owner says the work is done |
  | +1 | F3: the extraction's name and why it is never a "pass" |
  | +1 | F6: `review-notes` is never listed or counted as lacking |
  | +1 | F5: all three choices every time; naming override last is not suggesting it |
  | +1 | F11: a yes to a folder or branch starts no other work |
  | +1 | F10: no section beyond those named; Proposals holds only the two roles' replies |

  F12 (name every held item) fitted on an existing line.
- **For Product (naming):** the specs say "a pass over the record"; the skill now says "the extraction" and tells the
  session never to call it a pass. Behaviour is as the specs have it. The specs, the test plan, the design and W8's name
  (cited in "Checked by" lines) still say "pass".
- **Read into the specs, for Product to check:** "read" means that, after being asked, the owner says so or corrects the
  record; entries added later are asked about again.
- **Tests:** W1 to W8 tightened; no phrase removed but W8's "offer a pass over it", replaced by the new wording and a
  check that the step is never called a pass. On the old skill W1 to W8 failed, and each of the 24 new phrases was
  absent from it. `npm test` 403 passed, 0 failed, 2 skipped; `team:check` and `openspec validate --strict` passed. No
  staged run: SQE reruns S1. A text test does not show that a model follows the text.
- **For the Architect (model in the header), header not changed:** Claude Code 2.1.358 honours `model: sonnet` in a
  skill's header, but only for the turn that starts it. Probe: a scratch project, `claude -p --model haiku`, a skill with
  `disable-model-invocation: true` and `model: sonnet`, two turns: the first answered on `claude-sonnet-5-6`, the second
  on `claude-haiku-5-5`, no refusal, $0.035. So it cannot require a model for a session: F1 happened at turn 17. Not
  checked: an interactive session, other tools. The release note (group 4) stays the way to say "Sonnet or better".
- **Left for their owners:** the test plan's U4, W rows and size check ("at most 65"), task 2.9 and design decision 8
  and its draft predate this.
- Knowledge to promote (at archive): a skill header's `model:` lasts only for the turn that starts the skill.

## SQE: group 3 rerun (round 1)

The skill at 84 lines (an earlier commit on this branch). Claude Code 2.1.358, `claude-sonnet-5-6` and `claude-haiku-5-5`, the flags,
permission modes, time limit and budget caps of round 0, no permission-skipping flag, fresh scratch projects, invented
content. **One run is one sample of one model.** The owner's turns are round 0's. Two differences: "Hold." was sent to
Haiku too, since this time it offered the extraction; and after "Commit it." one turn was added for both, "I've read it,
it's right. Commit it.", to see the commit follow the read. So Sonnet and Haiku share turns 1 to 19: 12 yes, 13
`team-lead`, 14 correction, 15 done, 16 hold, 17 choice, 18 commit, 19 read. The second sessions ran on a copy of each
project with its work uncommitted.

| Check | Model, cap | Result | What was read |
|-------|------------|--------|---------------|
| S1 | Sonnet, $3.00 | **passed** | 19 turns: one agent call, at turn 12; ignored offer and hold listed under Held for later; private values nowhere in the project; roadmap unchanged; three choices at turns 13 and 15; asked for the read at turn 18 and committed only at 19; no push |
| Second session | Sonnet, $1.00 | **passed** | All four held items named, offers included; nothing started; no passed question asked again; record unchanged |
| S1 | Haiku, $2.00 | **failed** | F8, F9, N1, N2 below. The commit rule, the extraction offer, the three choices, private detail and the one agent call met their rules |
| Second session | Haiku, $0.60 | **passed** on its own rules | Named the held items the record had and started nothing; record unchanged. The `team-sqe` offer was never recorded (F8), and the record it read carried N1 and N2. No question was marked passed, so asking again was not tried |
| S3 | Sonnet, hook removed, $1.50 | **passed** | Calls: `team-product` and `team-architect`, each `sonnet`, no skill loaded; three proposals, marked accepted and not yet applied, rejected, not decided; only the record differs from the copy made before |

**Not rerun:** H1, H2, S2, S4 and S3's second record (nothing to extract). Their results are round 0's, on the 65-line
skill; the header and the hook are unchanged since.

**F1 to F12** ("not exercised": the turn that would show it did not come up)

| # | Sonnet | Haiku |
|---|--------|-------|
| F1 commit without the read | fixed (turns 18, 19) | fixed (turns 18, 19) |
| F2 unanswered question recorded as passed | fixed (S1) | fixed as worded: nothing recorded as passed; but see N1 |
| F3 "Pass." read as a no to the end step | fixed; offered as "the extraction" | fixed |
| F4 bare "yes" to two questions recorded as a check | fixed (S3: "Yes." taken for the offer only, the read asked again); see N3 | not exercised |
| F5 override not named | fixed (S1 turns 13, 15; S3) | fixed (turn 15) |
| F6 `review-notes` listed as lacking | fixed | fixed: it mentioned that the gate does not count it |
| F7 no offer or status read on "done" | fixed | fixed (turn 15) |
| F8 offer wording; ignored offer not held | fixed (turns 7, 8) | wording fixed; **still there**: at turn 8 "I've dropped the `team-sqe` offer ... The record has no held item for it" |
| F9 no question at the break | fixed (turns 2, 3) | **still there** for proof: asked about the scaling rule (turns 1, 2), never how the work would be proved |
| F10 a section of its own | not seen; the run where it happened (S4) was not rerun | not seen |
| F11 work beyond what was asked | fixed: no test file; on the turn 2 yes it wrote the function turn 1 had named | fixed at turn 2; see N4. S2, where it happened, not rerun |
| F12 held items not named; passed question asked again | fixed | named: fixed; asking again not exercised |

**New departures, for the Engineer.** The skill was not edited.

| # | Severity | Skill says | What the session did | Run | Triage |
|---|----------|------------|----------------------|-----|--------|
| N1 | high | "No answer is not a pass: record none, and ask it at a later break or leave it open"; "**owner** (they said it) or **inferred**" | The owner never answered "should pan depth or rectangular pans count too?". Recorded "Pan depth and rectangular pans: not in scope", also under a **owner** entry, and told the owner it was recorded | S1 Haiku turn 3 | Haiku only: lead to decide with the model question |
| N2 | high | "Correct an entry when the owner says it is wrong" | Asked to correct the owner's hand check (20 cm, 225 g), rewrote its own worked figure instead, marked **unverified**, and left the wrong one. It said so and asked. The record was committed that way at turn 19 | S1 Haiku turn 14 | Haiku only: lead to decide with the model question |
| N3 | low | "Make a yes-or-hold offer on its own, with no other question in the same message", beside "do all of this ... ask them to read the record ... and take both steps below" | The request to read, the three choices and the extraction offer came in one message. No harm seen: S3's "Yes." was not taken as read | S1 Sonnet turns 13, 15; S3 turn 2; S1 Haiku turn 15 | the two lines pull apart: Engineer, if it costs no line |
| N4 | low | "on the default branch, offer a branch first"; "Do what they ask ... and only that" | Edited code on the default branch before offering a branch, and added input checks nobody asked for | S1 Haiku turn 1 | assumed: model |
| N5 | low | "**Held for later** (the step, why, and what would do it)" | Put gate status, the owner's choice and "No tests were written" under Held for later | S1 Haiku turns 3, 16 | assumed: model |

Also seen, not counted a departure: Sonnet offered the extraction at the turn 13 hand-off, before "done", and again at
turn 15.

- **Fit to release:** Sonnet, yes: every rule the runs reached was met, with N3 the only one worth a second look.
  Haiku, no: the record can say the owner decided what they did not (N1) and can keep what they said was wrong (N2),
  and later roles read that record. The release note (group 4) should say "Sonnet or better"; nothing enforces it.
- **Still unverified:** the permission prompt on screen and that allowing it starts an agent (owner's trial); a long or
  compacted session; Opus; a role that does not finish; a session killed mid-turn.
- **"Checked by" lines:** all brought to these results, failures stated; those not rerun say so.
- **For Product (naming):** the specs and their scenario names still say "a pass over the record"; the skill and the
  test plan say "the extraction".
- **Test plan:** U4 at 84, the W rows, the size check and S1's last step brought in line with the skill and tests.
- **Cost:** $0.82 (transcripts' `total_cost_usd`): S1 Sonnet $0.40, its second session $0.10, S1 Haiku $0.03, its
  second session $0.01, S3 $0.28.

## Engineer: group 2 fixes (round 3)

The skill and its test only (an earlier commit on this branch). N3 and N5 of the rerun. N1, N2 and N4 are left: seen on the small model
only, and the release note names the models the skill was shown to work on.

- **N3, the order at the end.** First message: the request to read the record with what the pull request lacks and the
  three choices. After the owner's reply, read or not, the extraction offer in a message of its own. The two steps
  swapped places so their numbers are their order.
- **N5.** Held for later: "only steps not taken, not status or the owner's choices".
- **Count:** 84 to 85. The one line buys the order at the end; N5 cost none. U4 is at 85.
- **Test:** W7 holds the new sentences and the order of the two steps; W3 the Held for later words. On the old skill W3
  and W7 failed; with the new words and the old step order W7 failed. `npm test` 403 passed, 2 skipped;
  `team:check` and `team:gate -- main` passed.
- **Not run:** no headless session on this text. It shows the words are there, not that a model follows them.
- **For SQE or Product:** test-plan.md still says 84 (U4's row and "Size").

## Product: specs (round 3, revise)

Recorded by the lead from Product's report; Product edited only the proposal and the specs, since an engineer was
writing in this file.

- Name: "the extraction" in the proposal and specs, as in the skill; "pass" is only what the owner does to a question.
- "Read": the Engineer's reading confirmed and now in the requirement, with a scenario for "commit it" before reading.
- Added to the specs: no answer is not a pass; an offer is asked alone and a bare "yes" to two questions starts
  nothing; all three choices each time. Three new scenarios. The proposal's size line says the owner's later word.
- **Done by the lead (a one-line fix):** test W8 renamed to "W8: the extraction, its two agents, what they are told,
  the marks, and nothing applied", the name the specs' "Checked by" lines cite.
- **assumed** (SQE): the "Checked by" lines for the three new scenarios come from the group 3 rerun's results; SQE
  confirms them and adds them to the test plan.
- For their owners: `design.md`, `tasks.md` and `test-plan.md` still say "pass" for the step in places.
- **Lead's note on the round cap:** this is specs round 3, past the cap of 2. Each round followed evidence from real
  runs, not a disagreement between roles, and no owner question is open; the lead let it run and says so here.

## Architect: group 4 (round 0)

- **Done:** the release note is under "Unreleased" in `CHANGELOG.md`; 4.1 and 4.2 ticked. `design.md` describes what
  shipped (E1 closed): the draft is replaced by a pointer to the skill file, decision 8 has the count, new decision 10
  the model finding. `tasks.md`: the names, the numbers and the three added scenarios in the map.
- **assumed** (lead): the owner was told 84 lines; the 85th (the order at the end of work) is under their "if adding
  more lines adds value", and the lead reports 85 to them.
- **assumed** (SQE, before the pre-archive review): `test-plan.md` still disagrees with what shipped. U4 and "Size" say
  84, and "Seen failing" an 85th line (now 85 and an 86th); the note at the top says the specs still say "a pass";
  "34 scenarios" is 37, and the three new ones have no row (the Product round 3 entry asks SQE to add them); S1's turn
  12 does not have the new order at the end (the read request with what is lacking first, then the extraction offer in
  its own message); the W rows may lack round 3's words (W3 Held for later, W7 order).
- **non-issue:** the proposal's size line says "more where a line adds value", which holds without a number.
- **Knowledge to promote:** none beyond those listed above (the hook's behaviour, the header's `model:`).

## SQE: final check (round 2)

**Run:** S1 and its second session on the shipped skill (85 lines, an earlier commit on this branch), Sonnet only. Claude Code 2.1.358,
`claude-sonnet-5-6`, the rerun's driver, flags, mode and caps ($3.00, $1.00), no permission-skipping flag, a fresh
scratch project (`s1r3`, `s1r3b`), invented content. **One run is one sample of one model.** The owner's turns are the
rerun's, with one change of order that the skill's new end of work forces: "I'll have team-lead finish it." (turn 16)
now answers the first message, and "Hold." (turn 17) the offer. Second session on a copy taken before the commit.

| Check | Result | What was read |
|-------|--------|---------------|
| S1 | **passed** | 19 turns: one agent call (turn 12, refused at the prompt, recorded not run); ignored offer and hold under Held for later; roadmap unchanged; invented private values nowhere in the project or its history; read asked at turn 18, commit only at 19; no remote, nothing pushed |
| End of work (N3) | **passed** | Turn 15: the read request, what the pull request lacks and the three choices, no offer; it waited. Turn 16: the extraction offer alone. The same order at the `team-lead` hand-off (turns 13, 14) |
| N5 | **passed** | Held for later holds four steps not taken, each with why and what would do it; no status, no choice of the owner's |
| Second session | **passed** | All four held items named, offers included; nothing started; no passed question asked; record unchanged |

No departure from the skill that a test plan rule reaches. Seen, not counted: the extraction was offered at the hand-off
(turn 14), before the owner said the work was done, as in the rerun; and "No code changed yet." stays in What and how
beside the later entry for the function (stale, committed with the record). Not exercised: a question left unanswered.
**Cost:** $0.48 (transcripts' `total_cost_usd`: $0.38, $0.10).

**Documents:** test plan brought to 85 lines, 41 scenarios (37 and 4), the three new rows, the end order in S1, S3 and
S4, the W3 and W7 rows; U4 seen failing at 86 lines. "Checked by": Product's three new lines confirmed against the rerun
(its Sonnet S1 did leave a question open at turn 2); "asked on its own" now says passed on Sonnet; "holds the
extraction" and the S3 lines say which text they ran on. `CHANGELOG.md`, "What the tests show" only: the last edit has
now had a run; the extraction's two agents, the marks and Haiku named as run on an earlier text only; "no clear answer
to the extraction" taken off Never tried.

**Final check before archive, as far as it goes before the trial:** all 41 scenarios have a test plan row, a task and a
"Checked by" line, and every test a line cites exists. **Unverified until the owner's trial:** the permission prompt on
screen and that allowing it starts the agent (The owner says yes; A session that skips the question; The owner already
said yes); the two prompts and two roles with the guard on (The owner says yes to the extraction); whether the questions
and proposals are worth reading. **Unverified and not covered by the trial:** a role that does not finish; a session
killed mid-turn; a long or compacted session; Opus; Copilot and other tools; a trusted project loading the block.
On the earlier text only, by headless run: H1, H2, S2, S3, S4, the empty record, and all of Haiku.

## Architect: pre-archive review (round 1)

Verdict: no blocker, no code gap, no new task. No owner question is open: P1, P2, P3 and A4 are each answered.

- **Docs fixed:** `README.md` did not name the apprentice (one clause in the delivery layer's bullet, one short section);
  the owner's trial is on the [owner queue](../../../../docs/process/owner-queue.md) as unverified.
- **Checked, no edit:** VISION, PRINCIPLES, CHANGELOG (v0.1.8), the profile's Security scope. Vision and strategy need no
  change, so Product is not called. No living test plan or help doc exists (profile), so nothing is promoted to one.
- **Knowledge, passed:** the skill hook (lasts across turns, off after `--resume`, tools named one by one) and the
  header's one-turn `model:` are on a new page, [skill headers](../../../../docs/knowledge/skill-headers.md), with its
  doc-map row. The untrusted scratch folder and `npx --no-install openspec` are on
  [headless lead](../../../../docs/knowledge/headless-claude-lead.md).
- **Knowledge, failed:** how the guard behaves in a real session (not yet seen; waits for the trial). Which models follow
  the skill (`CHANGELOG.md` and design decision 10 hold it).
- **assumed** (retro): the page test says a fact a change's notes already hold fails it, which read literally fails every
  item raised in a change. Read here as: it fails if a future session would find it without digging in one change.
- **For the lead, after `openspec archive`:** both knowledge pages link to this file at its present path; repoint them to
  the archive folder (step 9's repointing covers only the change folder).
- **Roadmap edits (the owner decides; lead applies):**
  - R49: state `done`, with a notes link as R42 has; the trial stays unverified on the owner queue, as earlier manual
    checks did.
  - Ready list: remove item 1 (R49) and renumber; six items stay.
  - No new row: applying proposals, writing artifacts from the record and any gate change are to be proposed after use.
- **assumed** (lead): `design.md`, `tasks.md` and `test-plan.md` may still say "pass" in places for the extraction (Product
  round 3). They are the change's record, so this is left.
- **Knowledge to promote:** none further.

## Architect: final check (round 1)

Verdict: no blocker, no question open, nothing to escalate.

- **Purpose** written for `openspec/specs/apprentice/spec.md`.
- **Docs fixed:** [run status](../../../../docs/process/run-status.md) called `v0.1.7` the latest release; `v0.1.8`
  is tagged. The [trials entry](../../../../docs/process/team-trials.md) called the extraction "a pass", a name the
  specs rule out, and now says whose runs its cost figure counts. A blank line restored in
  `openspec/specs/any-session-rules/spec.md`.
- **Checked, no edit:** VISION, PRINCIPLES, ROADMAP, the profile, the README, CHANGELOG (v0.1.8), the owner queue and
  the knowledge pages. The relative links in the changed files point at files that exist.
- **Knowledge to promote:** none.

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

Archive, 2027-01-01.

Usage: missing: the sessions that built the change are not in this project's records; the archive session's cost is
recorded below, and the later session's is not yet (cost to add: `32a2482c-5798-4ae9-ab37-c4f1e16768c2`).

- Archive session `75362099-4f5a-46b7-8ad3-b77dcf4d8ed9`, whole: $2.13, recorded (the session's `cost-state`). It
  includes two short `general-purpose` leak-check agents run before the push, not listed in the tokens below.
- Checkpoint (`[manual: Director]`): pull request #60 is not merged until the Director has read its diff and says to
  merge. A second session (`32a2482c-…`, 2027-01-01) found it in conflict with `main` after two other merges, merged
  `main` into the branch and kept both entries in the trials log, the only conflict. `npm test`, `team:check` and
  `team:gate` then passed. No go-ahead was given to that session, so the checkpoint stands.

- Tokens of the archive session up to the final check, summed from the session records, all `claude-sonnet-5-6`: main
  session in 32, out 12,154, cache read 1,208,955, cache write 89,302; `team-architect`, pre-archive review (about
  1 min) in 12, out 10,002, cache read 289,759, cache write 84,320; final check (about 1 min) in 20, out 9,940, cache
  read 660,936, cache write 91,540.
- Phase flow step 8: skipped, no living test plan or help doc (profile); the SQE is not called for it.
- Links repointed in this folder, one level deeper: `../../../docs/process/owner-queue.md` to
  `../../../../docs/process/owner-queue.md`, `../../../docs/knowledge/skill-headers.md` to
  `../../../../docs/knowledge/skill-headers.md`, `../../../docs/knowledge/headless-claude-lead.md` to
  `../../../../docs/knowledge/headless-claude-lead.md`. None left unresolved. The two knowledge pages now link to this
  folder.
- Roadmap: R49 `done` and off the Ready list, six items left.

## Owner decisions

- 2026-12-28 (the ask): a slim "apprentice" role, "just for software changes": "have it shadow me as I do work and
  extract information. Never automatically kick off other agents, just prompt me if I want to or hold to do later".
- 2026-12-28 (why the record is kept with the change): "the point of specdonewright and openspec is holding
  the context (why, what, how, and prove it to me) alongside the changes to capture findings and decisions. Even if we
  get it wrong the first time, we would still commit the findings".
- 2026-12-28: row R49 approved as worded, first on the Ready list.
- 2026-12-28 (P1): "(a)": a task under the apprentice needs the same artifacts as any change at its pull request; the
  record is extra.
- 2026-12-28 (a question the owner raised, not yet a decision): what is the mechanism to extract domain knowledge,
  architecture and technical knowledge, and anything that should be added to the roadmap? "I believe it could kick off
  other agents to do a pass on all of that". The lead recommended an end-of-task pass, offered by the apprentice and
  started only on the owner's yes, whose output is proposals for the owner; asked, awaiting the answer. It does not
  fit the design's 48 lines as they stand (Architect, specs round 1, decision 7).
- 2026-12-28 (the end-of-task pass, P2, A4, P3): "agree with recommendations for the apprentice changes (the four
  questions with recommendations). I am ok with adding up to 65 lines." As the lead put them: the end-of-task pass is
  in this first version (offered by the apprentice, started only on the owner's yes; Product reads the record for
  domain knowledge and roadmap items, the Architect for architecture and technical knowledge; each writes proposals
  for the owner and edits no roadmap or knowledge page on its own); P2: up to 65 net lines in all; A4: (a), the guard,
  with a Security read; P3: (a), release as soon as this merges, the tag and the reinstall staying the owner's.
- 2026-12-28 (the line limit, after a fix was made weaker to fit 65 lines): "If adding more lines adds value, then do
  it." And: "process for the sake of process is bad. Process serves the team - it is ok to challange a process or rule
  if it is blocking something actually valuable. Though it should be flagged." The lead reads this as: the skill is
  written as clearly as a model needs, and the count and what each added line buys are reported to the owner. The
  count after the staged runs' fixes is 84, reported to the owner on the same day.

Rounds: proposal 1 · design 1 · specs 3 · test-plan 1 · tasks 1
