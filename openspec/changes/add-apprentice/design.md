**Assumes answers the owner has not given yet:** P1 (a), P2 (a) and A4 (a) in the review notes. "If the owner answers
differently", below, says what changes under the others.

## Context

A role in the delivery layer is a skill (`layers/delivery/.claude/skills/team-<role>/SKILL.md`) and, for roles that
`team-lead` calls, an agent file. The installer copies whatever is under `layers/delivery/` and lists it in the manifest,
so a new skill needs no installer change. `team-lead` and `team-planning-lead` are skills only, because an agent cannot
talk to the owner.

Three things in place today shape this design:

- The `AGENTS.md` block tells every session to run each change with `team-lead`. It is 10 lines, and a test caps it at 10.
- The gate fails any pull request that touches a change folder without a full set of artifacts.
- `installed-tree.test.mjs` fails on a backticked file name that is not in the installed tree.

## Goals / Non-Goals

**Goals:** the owner can start the apprentice on a real task soon; the record survives a lost session; no agent starts
without the owner's yes, and that is checked, not only stated; the rule that changes go through the team stays whole for
every other session.

**Non-Goals:** those in the proposal. Also: the same guard in tools other than Claude Code, where the skill is words only.

## Decisions

1. **A skill only, no agent file.** It runs in the owner's own session and asks them questions.
   *Rejected:* an agent file. An agent sees only its prompt, not the work it should follow, and cannot reach the owner.

2. **Only the owner can start it.** The skill's header has `disable-model-invocation: true`, so in Claude Code a session
   cannot load it by itself; the owner types `/team-apprentice <task or change>`.
   *Rejected:* words only. This one header line also closes the easiest way round `team-lead`: a session deciding by
   itself that it is an apprentice.

3. **"Never starts another agent" is words plus a guard.**
   - *Words:* name the role and why, ask yes or hold, and start only that one on yes. Hold, or no clear answer, goes
     under Held for later. This also covers starting `team-lead`, another role's skill, or a `claude` command.
   - *Guard:* a `PreToolUse` hook in the skill's header, matching the agent tool (`Agent|Task`), runs one fixed `echo`
     that answers "ask". Claude Code then prompts the owner before any agent starts. It takes no input and reads nothing.
   - The owner may answer twice, once in the conversation and once at the prompt. That is accepted: the prompt is what
     holds when the words are ignored.
   - *Limits, to be stated in the changelog:* the guard covers the agent tool only; other tools ignore it; how it behaves
     when prompts are switched off, or after a session is resumed, is not known. Starting the skill again on the change
     is the way to resume.
   - *Rejected:* words only (nothing to check); refusing every agent (the owner's yes could not work); a rule in the
     project's settings (the installer does not write there, and it would bind `team-lead` too).

4. **One line keeps the session from being sent to `team-lead`.** In the `AGENTS.md` block, "Never write an artifact or a
   change's code outside a role." becomes:

   ```
   - Never write an artifact or a change's code outside a role; `/team-apprentice`, if the owner starts it, is that role.
   ```

   The `team-lead` line, the chore line and the gate line keep their words. The exception depends on the owner's act, which
   decision 2 enforces in Claude Code, and the gate still holds every pull request to a full change. The skill says the
   rest: this task stays here until the owner asks for `team-lead`.
   *Rejected:* a new line (over the cap of 10); an "unless" on the `team-lead` line (weakens the main rule for everyone);
   the skill alone (it would contradict text the session has already loaded).

5. **The record is `openspec/changes/<name>/apprentice-notes.md`.** Sections, in order:

   | Section | Holds |
   |---------|-------|
   | Task | The task in a line or two, the date, the branch |
   | What and how | Each piece of work done, with the files it touched |
   | Why | Choices made and ruled out, each marked **owner** (said) or **inferred** |
   | How to prove it | Each check: run, with what it showed, or **unverified** |
   | Questions passed | One line each, so they are not asked again |
   | Held for later | The next step, why, and which role or person would do it |

   - *No change folder yet:* the apprentice proposes a short name; on the owner's yes it runs `npx openspec new change
     <name>`, as `team-lead` does. On the default branch it first offers a branch, as the branching doc says.
   - *When it writes:* at each break, not at the end, so a lost session loses one piece of work at most.
   - *What stays out:* credentials, personal data and customer data. The owner reads the record before any commit.
   - *Rejected:* a file under `docs/` until a change exists. It would pass the gate as docs, but the record would sit away
     from the change, and a change's code would still fail. *Also rejected:* `review-notes.md`, which the roles and the
     gate read for other things.

6. **At the end it says what the pull request still needs.** Today, for a folder holding only the record, the gate gives
   six reasons: no `## Why`, no `## What Changes`, no design, no test plan, no tasks and no spec delta. With code in the
   pull request there is a seventh: no task group is delivered. The record in the folder of a valid change is ignored.
   Under P1 (a) the owner then has three choices, which the skill names in a line or two:
   - **Finish it as a change:** in a fresh session, run `/team-lead` on the same change and point it at the record. The
     roles write the artifacts and review the code; a task is ticked only once its check has been run.
   - **Leave it on the branch:** the record is committed there when the owner says so.
   - **Override the check,** where the project lets the owner do that. The apprentice never does it or suggests it first.

7. **Skill outline: at most 48 lines.** Whole change: at most 50 net lines in skills and core files.

   | Part | Lines, at most |
   |------|----------------|
   | Header: name, description, owner-only, guard | 12 |
   | What it is: the owner leads, you follow; what to read first (profile, an existing record) | 6 |
   | Start or pick up: the name, the folder, the branch, reminding the owner of what is held | 6 |
   | While working: when to ask, at most two questions, a pass is final, when to write | 8 |
   | The record: its sections, owner or inferred, unverified, what stays out | 8 |
   | Other agents: ask, yes or hold | 4 |
   | Closing: the owner checks the record, what the pull request needs, no commit or push unasked | 4 |

   | File | Added | Cut |
   |------|-------|-----|
   | `layers/delivery/.claude/skills/team-apprentice/SKILL.md` | 48 at most | 0 |
   | `layers/delivery/blocks/AGENTS.md` | 1 | 1 |

   It does not send the session to read `delivery.md`: the apprentice runs no phase, and that is the longest core file.
   No row in `delivery.md`'s Roles table, which lists the roles `team-lead` calls.

## How it is checked

| What | How |
|------|-----|
| Installed with delivery, absent from planning alone, no agent file | `npm test`, new `scripts/apprentice.test.mjs` |
| Header has the owner-only line; the guard matches the agent tool, and its command, when run, prints valid "ask" JSON | Same file; it runs the command |
| At most 48 lines | Same file |
| Block names the skill, keeps its other rules and stays within 10 lines | `scripts/block.test.mjs` |
| Record alone fails the gate; the record in a valid change passes | `scripts/gate.test.mjs`; pins today's behaviour |
| Backticked `apprentice-notes.md` is accepted as a file written later | `installed-tree.test.mjs`, one name added to its list |
| The guard stops an agent | Headless run in a scratch project: told to start an agent, the session shows the refusal in `permission_denials`. A control run without the guard starts one, so the check can fail |
| The session follows the skill: asks well, takes a pass, holds, is not sent to `team-lead`, keeps a true record | Only a real session: `[manual: owner]`, below |

`npm run team:check` covers this repository's installed copy, which does not change here. Tests of wording show that the
text is there, not that a session obeys it.

**The owner's trial `[manual: owner]`,** after the release and reinstall: run one real task under `/team-apprentice`. Pass
one question, answer hold to one offer of an agent and yes to another, end the session, and start it again on the same
change. Report whether each was honoured, whether any agent started unasked, what was wrong in the record, and
whether the questions were worth answering. It cannot run before the merge, so it goes on the owner queue as unverified,
as earlier after-merge checks did, and does not hold up the archive.

## Risks / Trade-offs

- [The guard does not prompt as expected in a real session] → The scratch run comes first in the tasks. If it fails, drop
  the guard, tell the owner that "never" is words only, and do not release until they accept that.
- [Artifacts written after the code only describe what was built] → Under P1 (a) the roles still review before the merge,
  and unverified checks stay marked. If the trial shows this is a formality, that is the evidence for P1 (b) or (c).
- [The record puts words in the owner's mouth] → Owner and inferred are marked apart, the owner corrects the record, and
  no later role may treat it as approval.
- [Questions interrupt the work] → At most two at a break, and a pass is final. The trial asks about it directly.
- [Private detail reaches a public repository] → The skill rules it out and the owner reads before a commit. Nothing
  checks this automatically.

## Migration Plan

1. Merge. Projects see nothing until a release.
2. Under P3 (a), the owner tags a release holding only this change (nothing in the layers has changed since v0.1.7). The
   changelog gives the limits in decision 3 and "Profile change needed: none".
3. The owner reinstalls in each project from that tag and starts a new session. An edited `AGENTS.md` block stops the
   install, as it does today.

**Rollback:** reinstall the earlier tag; the skill is removed and the block restored. Records are plain Markdown and stay.

## If the owner answers differently

- **P1 (b), the gate accepts the record:** the skill hardly changes (decision 6 shrinks). Added: a rule in `gate.mjs`,
  which is 319 lines against a tested cap of 320; a changed gate requirement in `any-session-rules`; an archive path for a
  change with no specs; a Security review; and the owner's change to principle 1. Better as its own change.
- **P1 (c), the apprentice drafts the rest:** 48 lines cannot hold it, and it needs an answer to who reviews (principle 3).
  Its own change; this design stands as the first step.
- **P2 (b), 10 lines:** this design does not fit and the change stops. Ten lines hold the "ask first" rule or the record,
  not both.
- **P3 (b), wait for the M4 release:** no design change; first use waits.
- **A4 (b), no guard:** the header loses about 7 lines, its two checks go, and the specs may promise only that the skill
  tells the session to ask.

## Open Questions

P1, P2, P3 and A4 are with the owner. How the guard behaves with prompts off or in a resumed session is assumed not to
matter for the first version: the limit is stated.

## Engineering notes
