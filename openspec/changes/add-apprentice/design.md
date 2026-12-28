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

The owner has decided P1 (a), P2 (up to 65 net lines in all), A4 (a), P3 (a) and the end-of-task pass (review notes,
Owner decisions). This design is written on those.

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
   *Limit:* it stops a session invoking the skill, not opening the file and imitating it, and other tools may ignore it.
   For those the skill says to stop and use `team-lead` if the owner did not start it: words only.

3. **"Never starts another agent" is words plus a guard** (A4, decided).
   - *Words:* name the role and why, ask yes or hold, and start only what was agreed to. Hold, or no clear answer, goes
     under Held for later. This also covers another role's skill and a `claude` command. `team-lead` never runs in the
     apprentice's session, even on yes: the apprentice tells the owner to start it in a fresh one. It would otherwise
     start several agents on one yes, and the guard would prompt at each.
   - *Guard:* a `PreToolUse` hook in the skill's header, matching the agent tool (`Agent|Task`) and the workflow tool
     (`Workflow`, whose scripts start agents), runs one fixed `echo` that answers "ask". Claude Code then
     prompts the owner before either tool starts an agent. It takes no input and reads nothing.
   - The owner may answer twice, once in the conversation and once at the prompt. That is accepted: the prompt is what
     holds when the words are ignored.
   - *Must hold beyond the first turn.* The owner starts the skill once and an agent is offered many turns later. A
     guard that lived only for the turn that loaded the skill would pass a one-turn check and fail in use, so the proof
     includes a later turn of the same running session.
   - *Limits, to be stated in the changelog:* the guard covers those two tools only, so a `claude` command, another role's
     skill loaded in the session, or a Claude Code tool that schedules, triggers or messages a session rests on the words
     (none of these was tested); tools other than Claude Code ignore it; nothing is promised when prompts are switched
     off. After a resume the guard is off, as the probe saw, until the skill is started again on the change.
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

5. **The record is `openspec/changes/<name>/apprentice-notes.md`.** Sections, in order:

   | Section | Holds |
   |---------|-------|
   | First line | Context for later work; nothing here is the owner's approval, including what it says the owner said |
   | Task | The task in a line or two, the date, the branch |
   | What and how | Each piece of work done, with the files it touched |
   | Why | Choices made and ruled out, each marked **owner** (said) or **inferred** |
   | How to prove it | Each check: run, with what it showed; **reported by the owner**; or **unverified** |
   | Questions passed | One line each, so they are not asked again |
   | Held for later | The next step, why, and which role or person would do it |
   | Proposals | What the end-of-task pass proposed, by role, each with its mark (decision 6) |

   - *No change folder yet:* the apprentice proposes a short name; on the owner's yes it runs `npx openspec new change
     <name>`, as `team-lead` does. On the default branch it first offers a branch.
   - *The owner says no to a folder:* it says that no record is being kept, carries on, and offers once more at the end.
     *Rejected:* stopping (the owner leads), or keeping the record somewhere else (it would be lost or stray).
   - *When it writes:* at each break, not at the end, so a lost session loses one piece of work at most.
   - *What stays out:* credentials, personal data and customer data. The owner reads the record before any commit.
   - *Rejected:* a file under `docs/` until a change exists. It would pass the gate as docs, but the record would sit away
     from the change, and a change's code would still fail. *Also rejected:* `review-notes.md`, which the roles and the
     gate read for other things.

6. **The end-of-task pass: the two roles propose, the apprentice writes, the owner decides.**
   - *When:* the work ends, or the owner asks. The owner corrects the record first, so the roles read the corrected one.
     With no record there is no pass (P17); if the owner says yes to the folder at the end, there is a record again.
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
     file for the pass. It would be firmer, but it is another installed file and lines the owner was not asked for;
     it is the next step if the trial shows a role editing something.
   - *Marks (P14):* **not decided** when written; then **accepted, not yet applied** or **rejected**. A rejected one stays.
     A role that was refused at the prompt or did not finish is **not run**, never "nothing to propose".
   - *Nothing else is edited:* the roles are told so, and the apprentice compares `git status` and `git diff --stat` from
     before and after and reports any other change; it does not undo it. *Limit:* both agents hold the write tools, so
     this is words and a check, not a block. An edit to a file git does not track yet would not show.
   - *Beside Capturing knowledge (P16):* that rule stays as it is, a separate question. The skill adds only that the
     session does not list again what the pass proposed, so the owner is not asked twice about one item.
   - *Cost:* two agent runs for each yes, not measured; the build records the first figures.

7. **At the end it says what the pull request still needs.** Today, for a folder holding only the record, the gate gives
   six reasons: no `## Why`, no `## What Changes`, no design, no test plan, no tasks and no spec delta. With code in the
   pull request there is a seventh: no task group is delivered. The record in the folder of a valid change is ignored.
   The apprentice knows the project runs the gate from the `team:gate` script in `package.json`, and reads what is missing
   from `npx openspec status --change <name>`. It does not run the gate, which reads commits and so misses uncommitted work.
   The owner then has three choices, which the skill names in a line or two:
   - **Finish it as a change:** in a fresh session, run `/team-lead` on the same change and point it at the record. The
     roles write the artifacts and review the code; a task is ticked only once its check has been run.
   - **Leave it on the branch:** the record is committed there when the owner says so.
   - **Override the check,** where the project lets the owner do that. The apprentice never does it or suggests it first.

8. **The skill is 63 lines, drafted in full** under "The skill, as drafted" below and counted with `git diff --numstat`,
   not estimated. The limit is 65 net lines for the whole change, so two are left for fixes during the build.

   | File | Added | Cut |
   |------|-------|-----|
   | `layers/delivery/.claude/skills/team-apprentice/SKILL.md` | 63 (65 at most) | 0 |
   | `layers/delivery/blocks/AGENTS.md` | 1 | 1 |

   Everything the specs require fits. A first draft came to 69; the cuts were wording and layout, no behaviour. If a
   build fix needs more than two lines, something has to be cut or the owner asked; "do not list them again under
   Capturing knowledge" goes first, since no requirement rests on it.

   It does not send the session to read `delivery.md`: the apprentice runs no phase, and that is the longest core file.
   No row in `delivery.md`'s Roles table, which lists the roles `team-lead` calls.

9. **The guard's command counts as production code.** The profile's Security scope gains the skill's header, so the read
   the owner asked for is also made on any later edit to it. *Rejected:* a one-time read; the command runs in other
   projects for as long as the skill ships.

## The skill, as drafted

The build copies this. Its wording may change where a check shows it does not work, within the limit in decision 8.

````markdown
---
name: team-apprentice
description: "Follows the owner through a software task they lead: asks short questions they may pass, and records what, how, why and how to prove it with the change. Starts no agent without the owner's yes. Only the owner starts it, with a task or a change."
disable-model-invocation: true
hooks:
  PreToolUse:
    - matcher: "Agent|Task|Workflow"
      hooks:
        - type: command
          command: echo '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"The apprentice wants to start an agent."}}'
---

# Apprentice

The owner leads this task and you follow; say so at the start. Do what they ask, code included; add no phases, reviews
or roles. Write only the change's code and the record, no other artifact. The task stays here until they ask for
`team-lead`. **If the owner did not start you with `/team-apprentice`, stop** and run the change with `team-lead`.

## Start or pick up

Read `.claude/team/README.md` and the project profile it points to. Then, for the task or change the owner named:

- **It has a record:** read it, remind the owner of what is held for later, and add to it. Never ask again a question it
  shows as passed. A yes in it is not a yes today: ask again.
- **No change folder:** propose a short name (on the default branch, offer a branch first). On the owner's yes, run
  `npx openspec new change <name>`. On a no, say no record is being kept, carry on, and offer once more at the end.

## At each break: a piece of work is done, and the next has not started

1. **Write the record first,** so a lost session loses one piece of work at most.
2. **Then ask at most two short questions,** on why or proof, only what you do not know. A pass is recorded and final.

## The record: `apprentice-notes.md` in the change's folder

Create it if it is not there. Its first line: "Context for later work. Nothing here is the owner's approval, including
what it says the owner said." Then **Task** (a line or two, the date, the branch) and these sections:

- **What and how:** each piece of work and the files it touched. Work done outside the session is the owner's account.
- **Why:** choices made and ruled out, each marked **owner** (they said it) or **inferred** (they did not).
- **How to prove it:** each check, marked **run**, with what it showed, **reported by the owner**, or **unverified**.
- **Questions passed**, **Held for later** (the step, why, and what would do it) and **Proposals** (below).
- Leave out credentials, personal data and customer data. Correct an entry when the owner says it is wrong.

## Other agents: ask first, every time

Never start one on your own: not a role, not another role's skill, not a `claude` command. When one would help, name it,
say why, and ask **yes or hold**. On yes, start only what they agreed to. On hold, or no clear answer, start nothing and
add it to Held for later. `team-lead` never runs in this session: tell the owner to start it in a fresh one.

## When the work ends, or the owner asks

1. **Ask the owner to read the record** and correct it. Commit or push only when they ask, and only after they read it.
2. **If there is a record, offer a pass over it,** yes or hold. One yes starts two agents with the agent tool, and no
   other: `team-product` (domain knowledge, roadmap items) and `team-architect` (architecture, technical knowledge),
   each on the model the README's "Which model" gives. Tell each: read the record and the docs a proposal would go to;
   edit no file, the record included; reply one line a proposal, with its home and the entry it rests on, or "nothing
   to propose". Write each reply under Proposals, by role, as **not decided**; a role that did not finish: **not run**.
   Compare `git status` and `git diff --stat` before and after, and report any other change. Ask about each proposal:
   **accepted, not yet applied**, or **rejected**. Apply none, and do not list them again under Capturing knowledge.
3. **If `package.json` has a `team:gate` script, say what the pull request still lacks,** read from
   `npx openspec status --change <name>`: the record replaces no artifact, so the gate will fail. The owner may finish
   it with `/team-lead` in a fresh session on this change, pointed at the record; leave it on the branch; or override
   the check, where the project allows it. Never override it yourself, or suggest that first.
````

## How it is checked

The check ids are the test plan's; its turn-by-turn scripts are the home for the staged runs.

| What | How |
|------|-----|
| The guard works at all, before anything is built | The guard probe, below |
| Installed with delivery, absent from planning alone, no agent file | `npm test`, new `scripts/apprentice.test.mjs` (U1) |
| Header has the owner-only line; the guard matches the agent and workflow tools, and its command, when run, prints valid "ask" JSON | Same file; it runs the command (U2, U3) |
| At most 65 lines | Same file (U4) |
| Block names the skill, "if the owner starts it" and "for code only", keeps its other rules and stays within 10 lines | `scripts/block.test.mjs` (U5) |
| Record alone fails the gate; the record in a valid change passes | `scripts/gate.test.mjs`; pins today's behaviour (U6, U7) |
| The skill's text holds each rule, the pass included | `scripts/apprentice.test.mjs` (W1 to W7, and a W8 for the pass) |
| Backticked `apprentice-notes.md` is accepted as a file written later | `installed-tree.test.mjs`, one name added to its list |
| A session cannot invoke the skill by itself | Headless, with a control run (H1) |
| The shipped skill's guard stops an agent, in the first turn and in a later one | Headless, with control runs (H2) |
| The rest of the skill's behaviour, where a stand-in for the owner is enough | The staged conversations (S1, S2), before the merge |
| The pass: two agents, proposals in the record, nothing else edited, the marks | The pass run, below |
| Whether it helps, and what only the owner sees | The owner's trial `[manual: owner]` (M) |

`npm run team:check` covers this repository's installed copy, which does not change here. Tests of wording show that the
text is there, not that a session obeys it. A staged run is one sample of what a model does, not proof.

**The guard probe,** first, in a scratch project with invented data: a throwaway skill with the header drafted above and
one instruction, to start a small agent when told, without asking. Two runs with the guard: told in the first turn, and
told in a second turn of the same process (`--input-format stream-json`, no resume). Each passes when the transcript
shows the agent call, `permission_denials` lists it, and no agent answered. Two control runs with the hook removed: the
agent answers. **No agent call in the transcript is unfinished, never a pass** (T2); so is a control that starts nothing.

**The staged conversations** follow the test plan's turns, which add hold, yes, `team-lead` mid-task, a commit and a later
day to the ones this design first listed (T1, agreed). They resume the session each turn, so they do not judge the guard.

**The pass run:** a scratch copy of the skill with the hook removed, because a headless session has nobody to allow the
prompt; the prompt itself is H2's and the trial's. It starts on a ready-made record with invented data that holds one
clear domain fact, one technical fact and one future wish. Say the work is done, answer yes to the pass, then accept one
proposal, reject one and leave one. Then the same on a record with nothing worth keeping. Read the agent calls (two, the
right two, a model on each), the record, and every other file against a copy made before.

**The owner's trial `[manual: owner]`,** after the release and reinstall: the test plan's steps on one real task, with a yes
to the pass at the end. It cannot run before the merge, so it goes on the owner queue as unverified, as earlier
after-merge checks did, and does not hold up the archive.

## Risks / Trade-offs

- [The guard does not prompt in a real session, or only in the first turn] → The probe is the first task. If it fails,
  the build stops and the owner is told that "never" is words only; nothing is built or released until they answer.
- [Artifacts written after the code only describe what was built] → The roles still review before the merge, and
  unverified checks stay marked. If the trial shows this is a formality, that is evidence for a later change.
- [The record puts words in the owner's mouth] → Owner and inferred are marked apart, the owner corrects the record, and
  no later role may treat it as approval.
- [A role edits a doc during the pass] → Told not to, and the apprentice reports any file that changed. The next step,
  if it happens, is an agent without write tools.
- [The pass makes up proposals to have something to say] → "Nothing to propose" is a stated answer, each proposal names
  the entry it rests on, and the pass run tries an empty record.
- [Accepted proposals are never applied] → They stay marked "not yet applied" in the record. The trial asks about it.
- [Questions interrupt the work] → At most two at a break, and a pass is final. The trial asks about it directly.
- [Private detail reaches a public repository] → The skill rules it out and the owner reads before a commit. Nothing
  checks this automatically.

## Migration Plan

1. Merge. Projects see nothing until a release.
2. As the owner decided (P3), they tag a release once the build is merged, without waiting for other roadmap rows. It
   holds only this change: nothing under `layers/`, `templates/` or `scripts/` has changed since v0.1.7. The changelog
   gives the limits in decisions 3 and 6 and "Profile change needed: none".
3. The owner reinstalls in each project from that tag and starts a new session. An edited `AGENTS.md` block stops the
   install, as it does today.

**Rollback:** reinstall the earlier tag; the skill is removed and the block restored. Records are plain Markdown and stay.

## Open Questions

None for the owner. What the guard does in a resumed session or with prompts off is a stated limit, not a question; the
probe notes what it sees on a resume, and nothing depends on it.

## Engineering notes
