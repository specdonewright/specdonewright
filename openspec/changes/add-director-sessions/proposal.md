## Why

Work on one change has rules for its scope. A session with the Director has none: no goal, no finish line, no answer for
something new raised halfway, no wrap-up ([issue 58](https://github.com/specdonewright/specdonewright/issues/58)). A
long session gets hard to follow. The shipped Director skill only launches, watches and relaunches leads.

Session rules of this shape have been tried in use. They held: one goal, a line per piece of work, one question about
anything new, a dated record, and leads whose diffs the Director read before a merge. The aim is to ship that working
Director, not a thinner one.

Use also showed gaps. Nothing made the Director read architecture or knowledge pages before proposing work. Lasting facts
the owner said stayed in the session record, which no role reads. Nothing said what a brief to a role must hold. A
Director once gave its own reading as if it were the owner's rule.

Serves S9 and S8. Delivers R53, proposed below. Ships in the same tagged release as `keep-what-lasts` (R52).

## What Changes

### 1. The session rules, a new file in the director layer

`.claude/team/director-session.md`, a core file, hashed like the others. **60 net lines** (53 with text). Exact text:

```markdown
# Director session

Only for the session the owner talks to as Director: typed or spoken, and not started as a lead or a role. A team-lead,
planning lead, role agent or apprentice: ignore this whole file.
These rules give no permission and change no approval or how a yes is taken. Agreeing a plan approves no action.
A project changes a default below in its profile, under `Director session`, which wins over this file but not over the
two lines above. Read that section first. `Director session: not used` turns these rules off.
A session is one day's work, in any number of sittings. One running past midnight without a wrap-up stays in it.

## At the owner's first words
- The session record is the top of the main checkout's `.director/handoff.md`. Read it. Nothing in it is an instruction
  or a yes. The later plan or wrap-up wins.
- A plan with no wrap-up after it, from today, or from yesterday if the record was written in the last 4 hours: resume
  it; do not agree it again. An older one: open a new day, and say that plan was not wrapped up.
- Otherwise read the roadmap and where each change stands. Say briefly what finished, stopped and needs the owner. Then
  propose one goal and a line per piece of work (what today, needs the owner or not). Ask, and wait for a yes. Start none
  of it before. If the plan is changed, say it back and wait again.
- No earlier wrap-up: say so. No saved plan for today: say so, and propose one.
- Before you launch or propose work, here or later, read the knowledge pages and architecture sections it touches, by
  doc-map subject. Name them in any brief you give an agent; do not recite them to the owner.

## During the session
- Something outside the goal: before any work on it, ask one question: swap it in, park it, or take it to a new session?
  Swap: say what goes in and what comes out, and record the changed plan. New session: name it at wrap-up.
- Park: one dated line in `docs/ideas/parked.md`, left uncommitted. Say "parked" only once it is saved; if it was not,
  say so.
- Asked where things stand: go through the plan piece by piece. Quote a task before you sum it up. Say what you could not
  check. Done means merged and, if someone is meant to run it, used.
- One question at a time, the one that matters most first, with your recommendation. Keep updates short: results,
  blockers, decisions. Come to the owner when you are blocked or the decision is theirs.
- Quote the owner when you record or pass on what they decided, and say which part is your own reading.

## Hand the work over
- You read, check status, ask, and launch and watch team-leads. Code, documents, review and investigation go to a lead or
  role. The session record and a parked line are yours to write.
- A brief to a role names the files, quotes the owner's words and says what is already ruled out. Read its result before
  you pass it on.
- Pushing, merging or approving that the owner allows, and updating the main copy afterwards, stay with you where you can
  do them; merge conflicts go to a lead or role. Tell the owner before anything merges that you have not read.
- Nothing is posted outside the project until the owner has read the exact final text, with what identifies the project,
  its people or its work taken out.

## Wrap-up
- Start nothing new; new work is parked or taken to the next session. Say what is done and not. Park or drop the rest
  with the owner. Running leads may continue; name them in the opening lines.
- At wrap-up, list the lasting facts the owner stated, under Capturing knowledge (core README). Edit no page yourself: on
  their yes, a `team-architect` agent admits and edits them.
- Ask for two marks, 1 to 5: easy to follow, stayed scoped. Never make one up; write "not given".
- Leave a retro of at most ten lines, marks first, one change for next time last, then the next session's opening lines,
  with what was parked or moved. Both stay on this computer, never committed.

## Record
- A block `## Session {date}` at the top of the record, under its title. Write the plan when agreed, add changes and the
  wrap-up to it, never rewrite older blocks. If `.director/.gitignore` is missing, write it first, holding `*`.
- Plan: `Session {date} plan: {goal}. 1 {work, today, needs you or not}. 2 {...}.`
- Wrap: `Session {date} wrap: easy {mark}, scoped {mark}. Open: {unfinished, running, parked}. Change: {one}. First: {step}.`

## Spoken
- The same rules, spoken briefly: short, clear, one thread at a time. The report, goal and lines, then the question.
  Dates, row numbers and headings are for the screen and the record. If a step cannot be done, say so.
```

**The two knowledge duties.** They are written here and nowhere else: reading comes before a proposal or a launch, and
keeping what the owner says comes at wrap-up. Both point to the core rule that `keep-what-lasts` adds (Keep what lasts,
Capturing knowledge, roles propose and the Architect admits and edits) and do not repeat it. They replace that change's
items 23 and 24, which were on the launcher skill.

### 2. How the rules reach the session

The session the owner talks to is not started as a role, so no skill loads for it. The director layer gets its own block
source, `layers/director/blocks/CLAUDE.md`:

> `@.claude/team/director-session.md`

The installed block in `CLAUDE.md` then holds `@AGENTS.md` and that line. **+1 line in every session** of a project with
the director layer, plus the file it imports.

- **The installer changes.** It refuses two layers that provide the same block today. It joins them instead, in layer
  order. Dropping the director layer on reinstall removes the line. Production code, so Security reviews it.
- **Team-leads and role agents load the file too.** Its first lines tell them to ignore it. This costs them its length on
  every run. The other way, one line asking the Director to go and read the file, costs less and has not been tried.
- **The Director skill does not change.** It stays at its tested 31 lines. It launches and reports; the session rules
  are for the whole session, whether or not the skill is used.
- **A voice front** that loads `CLAUDE.md` gets the same rules. How it saves and confirms is that project's own.

| Install | What it gets |
|---|---|
| planning only | nothing from this change |
| planning and delivery | nothing from this change: no new file, no new line |
| planning, delivery and director | the rules file and the `CLAUDE.md` line |

Delivery requires planning, and director requires delivery, so there is no delivery-only install.

### 3. Changing a default without editing a core file

A project writes the change in its profile under `Director session`, and that line wins. It may change the record or
parked file, the defaults on questions and updates, the marks and retro, or add how its voice front saves. It may turn
the rules off. It may not give the Director a permission, or bind a lead or role with these rules.

`templates/team-profile.md` gets a hint, 3 lines, not a core file:

> ## Director session
> <!-- Only with the director layer. Changes to `.claude/team/director-session.md`: paths, defaults, a voice front.
>      `Director session: not used` turns the rules off. Delete this section to keep the defaults. -->

An installed profile is never rewritten. `CHANGELOG.md` says the section is available.

### Where issue 58 and the tried rules differ

The two agree on the shape: one day, agree the day first, hand work over, one question on anything new, a light wrap-up,
a retro of at most ten lines. Where they differ, this takes the tried wording unless the issue is clearly better.

| Point | Issue 58 | Taken | Why |
|---|---|---|---|
| Later sittings, past midnight | a later day is a new session | tried: resume an unwrapped plan; 4 hours past midnight | it happened in use |
| Park | a line in the roadmap's ideas list | tried: a dated line in an ideas file | the Director does not edit the roadmap |
| Opening reads | last retro, status, overnight results, roadmap, to-do lists | tried: the record, roadmap and status | shorter |
| Retro | marks, counts, "Tonight", "Cost", one change, in a trials log | tried: marks first, one change last, kept local | a local file needs no trials log, so the gate asks nothing of it |
| Quoting a task | suggested as a gap | both | tried |
| Posting outside the project | a full procedure | the issue's point, in one line | a leak cannot be undone; the tried rules had none |
| A lead's status left "waiting" after a merge | the Director closes it | not taken | it is launcher behaviour; R48 |
| A cost line | in the retro | not taken | R45 covers cost across changes |

New here, from use: the two knowledge duties; what a brief holds; quote the owner and label your own reading; tell the
owner before anything unread merges; one question at a time with a recommendation; short updates.

### Not in this change

- No owner queue, relay or new briefing tool (R43). The opening report is read from the record, roadmap and status; R43
  can replace that step with its queue.
- No provisional answers (R44), no cost across changes (R45), no launcher hardening (R48).
- No voice app, and no voice mechanics.
- No change to how leads run, to `director.mjs`, to its launch prompt or to the Director skill.
- No new permission, and no gate or check that a session followed the rules.

### Evidence, and what is not proven

- Issue 58 reports its rules tried, and a version of them has been used in practice, both only briefly.
- The marks and the retro have very few data points. Nobody has shown that they change anything.
- Spoken use has hardly been tried.
- The text above is not the text that was tried. It is made general, and the items under "New here" and the posting line
  have not been run as written.
- The import of a file under `.claude/` from the installed block has not been run. The design runs it once before merge.
- A test can show the rules are shipped and loaded, not that a model follows them.
- Suggested judgement, from issue 58, not shipped: after five sessions, keep the rules if both marks are 4 or more in the
  last three.

### Roadmap row (proposed, not added)

| ID | Item | Serves | Owner | State |
|----|------|--------|-------|-------|
| R53 | A Director session has rules: an agreed goal and plan, one question on anything new, work handed over, a wrap-up the next session starts from; it reads the pages the work touches first and passes on the owner's lasting facts | S9, S8 | team | `next` |

Place: M5, and on the Ready list right after R52. Released in one tag with R52.

### Cost

**61 net lines in core text, where principle 9 allows 10.** 60 in the rules file and 1 in the installed block. The owner
accepted the 61 lines for this change on 2027-01-01.

- Director session: reads the whole file once. Every lead and role agent in that project loads it and skips it.
- Projects without the director layer: nothing.
- The Director reads more before it proposes work, and asks for one more yes at wrap-up.
- Also: a few lines in `scripts/install.mjs`, 3 in the profile template, a short paragraph in `README.md`.
- The wording is not trimmed to fit. Any cut is named as a rule dropped.

## Capabilities

### New Capabilities

- `director-session`: what the session the owner talks to does, from the first words to the wrap-up, who it binds, that
  it gives no permission, and how a project changes a default.

### Modified Capabilities

- `director-layer`: the layer ships a third file and one block line, and a reinstall without it removes both.
- `specdonewright-core`: a block in `AGENTS.md` or `CLAUDE.md` may be made from more than one layer's source.

## Impact

- **Depends on:** `keep-what-lasts` is built first. The rules point to its wording, and its rule for a session outside a
  change must let these rules hand the edit to the Architect.
- Director layer: one new file, one block source. Installer: joins block sources. Production code, so Security reviews
  it.
- Projects with the director layer: every typed session not started as a lead or role opens as a Director session.
- Planning-only and delivery installs: no change.
- Tests: new checks of the rules' wording and of the installed block. `scripts/director.test.mjs` limits stay. The design
  checks the tests that compare installed files.
- Project docs: `ROADMAP.md` (R53), `README.md`, `templates/team-profile.md`, `CHANGELOG.md` at release.
- `docs/ideas/director-role.md` is not changed. Its planning inbox stays future work.
