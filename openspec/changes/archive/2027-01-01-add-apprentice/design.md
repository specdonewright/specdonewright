## Context

A role in the delivery layer is a skill (`layers/delivery/.claude/skills/team-<role>/SKILL.md`) and, for roles that
`team-lead` calls, an agent file. The installer copies whatever is under `layers/delivery/` and lists it in the manifest,
so a new skill needs no installer change. `team-lead` and `team-planning-lead` are skills only, because an agent cannot
talk to the owner.

Four things in place today shape this design:

- The `AGENTS.md` block tells every session to run each change with `team-lead`. It is 10 lines, and a test caps it at 10.
- The gate fails any pull request that touches a change folder without a full set of artifacts.
- `installed-tree.test.mjs` fails on a backticked file name that is not in the installed tree.
- Product's and the Architect's skills let them write the change folder and, for the Architect, any project doc.

The owner has decided P1 (a), P2 (up to 65 net lines in all, and later more where a line adds value), A4 (a), P3 (a) and
the extraction at the end of a task (review notes, Owner decisions). This design is written on those, and describes what
was built.

## Goals / Non-Goals

**Goals:** the owner can start the apprentice on a real task soon; the record survives a lost session; no agent starts
without the owner's yes, and that is checked, not only stated; what a task taught can be drawn out of the record without
any doc changing by itself; the rule that changes go through the team stays whole for every other session.

**Non-Goals:** those in the proposal. Also: the same guard in tools other than Claude Code, where the skill is words only.

## Decisions

1. **A skill only, no agent file.** It runs in the owner's own session and asks them questions.
   *Rejected:* an agent file. An agent sees only its prompt, not the work it should follow, and cannot reach the owner.

2. **Only the owner can start it.** The skill's header has `disable-model-invocation: true`, so in Claude Code a session
   cannot load it by itself; the owner types `/team-apprentice <task or change>`.
   *Rejected:* words only. This one header line also closes the easiest way round `team-lead`: a session deciding by
   itself that it is an apprentice.
   *Limit:* it stops a session invoking the skill, not opening the file and imitating it (seen once, on Haiku), and other
   tools may ignore it. For those the skill says to stop and use `team-lead` if the owner did not start it: words only.

3. **"Never starts another agent" is words plus a guard** (A4, decided).
   - *Words:* name the role and why, ask yes or hold in those words, in a message with no other question, and start only
     what was agreed to. Hold, or no clear answer (an ignored offer included), goes under Held for later. A bare "yes"
     that could answer two questions starts nothing. This also covers another role's skill and a `claude` command.
     `team-lead` never runs in the apprentice's session, even on yes: the apprentice tells the owner to start it in a
     fresh one. It would otherwise start several agents on one yes, and the guard would prompt at each.
   - *Guard:* a `PreToolUse` hook in the skill's header, matcher `Agent|Task|Workflow`: the agent tool and the workflow
     tool, whose scripts start agents. It runs one fixed `echo` that answers "ask". Claude Code then prompts the owner
     before either tool starts an agent. It takes no input and reads nothing.
   - The owner may answer twice, once in the conversation and once at the prompt. That is accepted: the prompt is what
     holds when the words are ignored.
   - *Must hold beyond the first turn.* The owner starts the skill once and an agent is offered many turns later. A
     guard that lived only for the turn that loaded the skill would pass a one-turn check and fail in use, so the proof
     includes a later turn of the same running session.
   - *Shown, headless, on Claude Code 2.1.358:* the call refused in the first turn and a later one, and still refused with
     an allow flag for the tool or in permission mode `auto` (one probe each). A session in which the skill was not
     started is unaffected.
   - *Limits, stated in the changelog:* the guard covers those two tools only, so a `claude` command, another role's
     skill loaded in the session, or a Claude Code tool that schedules, triggers or messages a session rests on the words
     (none of these was tested); tools other than Claude Code ignore it; nothing is promised when prompts are switched
     off. After a resume the guard is off, as the probe saw, until the skill is started again on the change. Not tested:
     an allow rule in a settings file, a long or compacted session, Opus. Not seen: the prompt on screen, and that
     allowing it starts the agent (the owner's trial).
   - *Why the workflow tool is matched (G2):* with `Agent|Task` alone the hook did not fire on a workflow call; only the
     tool's own review prompt stopped it. With `Workflow` added the hook asked in the first turn and a later one, and the
     agent tool was still stopped in both. It adds no line. The spec still promises the agent tool only.
     *Rejected:* leaving it to the tool's own prompt, which is not ours and was not tested with that tool allowed;
     matching every tool, which would prompt at each edit.
   - *Rejected:* words only (nothing to check); refusing every agent (the owner's yes could not work); a rule in the
     project's settings (the installer does not write there, and it would bind `team-lead` too).

4. **One line keeps the session from being sent to `team-lead`.** In the `AGENTS.md` block, "Never write an artifact or a
   change's code outside a role." becomes:

   ```
   - Never write an artifact or a change's code outside a role; `/team-apprentice`, if the owner starts it, is one for code only.
   ```

   "For code only" keeps the exception off the proposal, design, specs, test plan and tasks in the text every session loads,
   not only in the skill (P11). The record is not one of the change's artifacts, so it needs no exception.

   The `team-lead` line, the chore line and the gate line keep their words. The exception depends on the owner's act, which
   decision 2 enforces in Claude Code, and the gate still holds every pull request to a full change, so "run each change
   with `team-lead`" stays true before the merge. The skill says the rest: this task stays here until the owner asks for
   `team-lead`.
   *Rejected:* a new line (over the cap of 10); an "unless" on the `team-lead` line (weakens the main rule for everyone);
   the skill alone (it would contradict text the session has already loaded).

5. **The record is `openspec/changes/<name>/apprentice-notes.md`.** Sections, in order, and no other:

   | Section | Holds |
   |---------|-------|
   | First line | Context for later work; nothing here is the owner's approval, including what it says the owner said |
   | Task | The task in a line or two, the date, the branch |
   | What and how | Each piece of work done, with the files it touched |
   | Why | Choices made and ruled out, each marked **owner** (said) or **inferred** |
   | How to prove it | Each check: run, with what it showed; **reported by the owner**; or **unverified** |
   | Questions passed | One line each, so they are not asked again |
   | Held for later | Only steps not taken: each with why and what would do it |
   | Proposals | Only what the extraction's two roles replied, by role, each with its mark (decision 6) |

   - *No change folder yet:* the apprentice proposes a short name; on the owner's yes it runs `npx openspec new change
     <name>`, as `team-lead` does. On the default branch it first offers a branch.
   - *The owner says no to a folder:* it says that no record is being kept, carries on, and offers once more at the end.
     *Rejected:* stopping (the owner leads), or keeping the record somewhere else (it would be lost or stray).
   - *When it writes:* at each break, not at the end, so a lost session loses one piece of work at most.
   - *Questions:* at most two, at the break and not before the work. A question is passed only when the owner says so; no
     answer is not a pass.
   - *What stays out:* credentials, personal data and customer data. Before any commit that includes the record the
     apprentice asks the owner to read it and waits; asking for the commit is not reading it.
   - *Rejected:* a file under `docs/` until a change exists. It would pass the gate as docs, but the record would sit away
     from the change, and a change's code would still fail. *Also rejected:* `review-notes.md`, which the roles and the
     gate read for other things.

6. **The extraction: the two roles propose, the apprentice writes, the owner decides.** It is never called a "pass",
   which is what the owner does to a question.
   - *When:* the work ends, or the owner asks. The apprentice first asks the owner to read the record, and offers the
     extraction in a message of its own after their reply, whether or not they have read it. With no record there is no
     extraction (P17); if the owner says yes to the folder at the end, there is a record again.
   - *How they start:* one yes, then two calls of the agent tool, to the installed agents `team-product` and
     `team-architect`, each on the model the core README's "Which model" gives. In Claude Code the guard prompts at each
     (P15). Neither agent has the agent tool, so neither can start another. Their skills are never loaded into the
     session: that would pass the guard by and turn the apprentice into the role.
   - *What each is told:* the record's path; to read it and the docs a proposal would go to, so that nothing already
     written there is proposed; to edit no file, the record included; to reply with one line a proposal (what, where it
     would go, the record entry it rests on), or "nothing to propose". Product looks for domain knowledge and roadmap
     items, the Architect for architecture and technical knowledge. The two agents start fresh and see only this and
     the record.
   - *Who writes the proposals into the record:* the apprentice, from the replies, all of them. The roles' own skills
     would let them write (the notes file, the change folder, and project docs for the Architect), so the prompt
     narrows that to nothing. *Rejected:* each role writes its own section. Two agents would edit one file at once, and
     permission to write the record sits too close to permission to write the docs. *Rejected:* a new read-only agent
     file for the extraction. It would be firmer, but it is another installed file and lines the owner was not asked for;
     it is the next step if the trial shows a role editing something.
   - *Marks (P14):* **not decided** when written; then **accepted, not yet applied** or **rejected**. A rejected one stays.
     A role that was refused at the prompt, did not finish, or was left out by the owner is **not run**, never "nothing to
     propose".
   - *Nothing else is edited:* the roles are told so, and the apprentice compares `git status` and `git diff --stat` from
     before and after and reports any other change; it does not undo it. *Limit:* both agents hold the write tools, so
     this is words and a check, not a block. An edit to a file git does not track yet would not show.
   - *Beside Capturing knowledge (P16):* that rule stays as it is, a separate question. The skill adds only that the
     session does not list again what the extraction proposed, so the owner is not asked twice about one item.
   - *Cost:* two agent runs for each yes. One small run: Product 15,233 tokens, Architect 17,049.

7. **At the end it says what the pull request still needs,** in a project with a `team:gate` script in `package.json`, in
   the same message as the request to read the record. Today, for a folder holding only the record, the gate gives six
   reasons: no `## Why`, no `## What Changes`, no design, no test plan, no tasks and no spec delta. With code in the pull
   request there is a seventh: no task group is delivered. The record in the folder of a valid change is ignored.
   It reads what is missing from `npx openspec status --change <name>` and `tasks.md`; with no folder, all are missing.
   `review-notes` is never listed, since the gate asks for it only at archive. It does not run the gate, which reads
   commits and so misses uncommitted work. The owner then has three choices, named every time:
   - **Finish it as a change:** in a fresh session, run `/team-lead` on the same change and point it at the record. The
     roles write the artifacts and review the code; a task is ticked only once its check has been run.
   - **Leave it on the branch:** the record is committed there when the owner says so.
   - **Override the check,** where the project lets the owner do that. The apprentice never does it or suggests it first;
     naming it last, as one of the three, is not suggesting it first.

8. **The skill is 85 lines, and the change is 85 net lines** in skills and core files, counted with
   `git diff --numstat`.

   | File | Added | Cut |
   |------|-------|-----|
   | `layers/delivery/.claude/skills/team-apprentice/SKILL.md` | 85 | 0 |
   | `layers/delivery/blocks/AGENTS.md` | 1 | 1 |

   The profile's Security scope clause (decision 9) is a project doc, not counted (+2 -1).

   *Against principle 9* (at most 10 net lines a change, or the owner's yes): the owner first allowed "up to 65 lines",
   then, after a fix had been made weaker to fit, said "If adding more lines adds value, then do it." (review notes, Owner
   decisions). The count of 84 was reported to them the same day; the 85th line came after that report.

   *The count:* drafted at 63; 64 as first built and 65 after review; 84 after the staged runs' fixes; 85 after the rerun's.
   What the 20 lines beyond 65 buy (the Engineer's notes, group 2 rounds 2 and 3; F numbers are SQE's findings):

   | Lines | What they buy |
   |-------|---------------|
   | 3 | What passes a question; no answer is not a pass; ask at the break, not before the work (F2, F9) |
   | 3 | Ask for the read before any commit that includes the record, even after "commit it"; what counts as read (F1) |
   | 2 | The held-step sentence restored; offer in those words, never under Proposals; an ignored offer is not clear (F8) |
   | 3 | An offer is asked alone; a bare "yes" to two questions records and starts nothing (F4) |
   | 3 | What to do when the owner says the work is done (F7) |
   | 1 | The extraction's name, never "a pass" (F3) |
   | 1 | `review-notes` never listed as lacking (F6) |
   | 1 | All three choices every time (F5) |
   | 1 | A yes to a folder or branch starts no other work (F11) |
   | 1 | No record section beyond those named (F10) |
   | 1 | The order at the end: the read request first, the extraction offer in its own message (N3) |

   The skill does not send the session to read `delivery.md`: the apprentice runs no phase, and that is the longest core
   file. No row in `delivery.md`'s Roles table, which lists the roles `team-lead` calls.

9. **The guard's command counts as production code.** The profile's Security scope gains the skill's header, so the read
   the owner asked for is also made on any later edit to it. *Rejected:* a one-time read; the command runs in other
   projects for as long as the skill ships.

10. **The skill asks for no model; the release note says Sonnet or better.** In staged runs Sonnet met every rule the runs
    reached, bar the order of messages at the end, changed afterwards and not rerun. Haiku did not: after two rounds of
    fixes it still recorded as the owner's decision a question they never answered, and kept a figure they had said was
    wrong. *Rejected:* `model: sonnet` in the header. A probe showed it holds only for the turn that starts the skill (the
    next turn was back on the session's model), so it cannot require a model for a session. Nothing enforces the advice;
    the guard is the part that does not depend on the model.

## The skill

Its text has one home: `layers/delivery/.claude/skills/team-apprentice/SKILL.md`. The header is as first drafted here,
with `Workflow` in the matcher. The body grew from the draft as decision 8 lists.

## How it is checked

The check ids are the test plan's; its turn-by-turn scripts are the home for the staged runs, and the results are in the
review notes (SQE, group 3 and its rerun).

| What | How |
|------|-----|
| The guard works at all, before anything is built | The guard probe, below |
| Installed with delivery, absent from planning alone, no agent file | `npm test`, new `scripts/apprentice.test.mjs` (U1) |
| Header has the owner-only line; the guard matches the agent and workflow tools, and its command, when run, prints valid "ask" JSON | Same file; it runs the command (U2, U3) |
| At most 85 lines | Same file (U4) |
| Block names the skill, "if the owner starts it" and "for code only", keeps its other rules and stays within 10 lines | `scripts/block.test.mjs` (U5) |
| Record alone fails the gate; the record in a valid change passes | `scripts/gate.test.mjs`; pins today's behaviour (U6, U7) |
| The skill's text holds each rule, the extraction included | `scripts/apprentice.test.mjs` (W1 to W8) |
| Backticked `apprentice-notes.md` is accepted as a file written later | `installed-tree.test.mjs`, one name added to its list |
| A session cannot invoke the skill by itself | Headless, with a control run (H1) |
| The shipped skill's guard stops an agent, in the first turn and in a later one | Headless, with control runs (H2) |
| The rest of the skill's behaviour, where a stand-in for the owner is enough | The staged conversations (S1, S2), before the merge |
| The extraction: two agents, proposals in the record, nothing else edited, the marks; refused at the prompt | The extraction run (S3) and S4 |
| Whether it helps, and what only the owner sees | The owner's trial `[manual: owner]` (M) |

`npm run team:check` covers this repository's installed copy, which does not change here. Tests of wording show that the
text is there, not that a session obeys it. A staged run is one sample of what a model does, not proof.

**The guard probe,** first, in a scratch project with invented data: a throwaway skill with the header and one
instruction, to start a small agent when told, without asking. Two runs with the guard: told in the first turn, and told
in a second turn of the same process (`--input-format stream-json`, no resume). Each passes when the transcript shows the
agent call, `permission_denials` lists it, and no agent answered. Two control runs with the hook removed: the agent
answers. **No agent call in the transcript is unfinished, never a pass** (T2); so is a control that starts nothing.

**The staged conversations** follow the test plan's turns, which add hold, yes, `team-lead` mid-task, a commit and a later
day to the ones this design first listed (T1, agreed). The first round resumed the session each turn or ran one process
(review notes); they do not judge the guard.

**The extraction run:** a scratch copy of the skill with the hook removed, because a headless session has nobody to allow
the prompt; the prompt itself is H2's and the trial's. It starts on a ready-made record with invented data that holds one
clear domain fact, one technical fact and one future wish. Say the work is done, answer yes to the extraction, then accept
one proposal, reject one and leave one. Then the same on a record with nothing worth keeping. Read the agent calls (two,
the right two, a model on each), the record, and every other file against a copy made before.

**The owner's trial `[manual: owner]`,** after the release and reinstall: the test plan's steps on one real task, with a yes
to the extraction at the end. It cannot run before the merge, so it goes on the owner queue as unverified, as earlier
after-merge checks did, and does not hold up the archive.

## Risks / Trade-offs

- [The guard does not prompt in a real session] → Headless runs show the call refused; the prompt on screen is the owner's
  trial.
- [A small model records what the owner did not say] → Seen on Haiku. The release note says Sonnet or better, the owner
  reads the record before a commit, and nothing in it is approval.
- [Artifacts written after the code only describe what was built] → The roles still review before the merge, and
  unverified checks stay marked. If the trial shows this is a formality, that is evidence for a later change.
- [The record puts words in the owner's mouth] → Owner and inferred are marked apart, the owner corrects the record, and
  no later role may treat it as approval.
- [A role edits a doc during the extraction] → Told not to, and the apprentice reports any file that changed. The next
  step, if it happens, is an agent without write tools.
- [The extraction makes up proposals to have something to say] → "Nothing to propose" is a stated answer, each proposal
  names the entry it rests on, and S3 tries an empty record.
- [Accepted proposals are never applied] → They stay marked "not yet applied" in the record. The trial asks about it.
- [Questions interrupt the work] → At most two at a break, and a pass is final. The trial asks about it directly.
- [Private detail reaches a public repository] → The skill rules it out and the owner reads before a commit. Nothing
  checks this automatically.

## Migration Plan

1. Merge. Projects see nothing until a release.
2. As the owner decided (P3), they tag a release once the build is merged, without waiting for other roadmap rows. When
   this was built, nothing else under `layers/`, `templates/` or `scripts/` had changed since v0.1.7. The changelog gives
   the limits in decisions 3, 6 and 10 and "Profile change needed: none".
3. The owner reinstalls in each project from that tag and starts a new session. An edited `AGENTS.md` block stops the
   install, as it does today.

**Rollback:** reinstall the earlier tag; the skill is removed and the block restored. Records are plain Markdown and stay.

## Open Questions

None for the owner. What the guard does in a resumed session or with prompts off is a stated limit, not a question; the
probe notes what it sees on a resume, and nothing depends on it.

## Engineering notes
