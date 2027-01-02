## Why

In a Director session, a parked idea is written to a file that nothing reads again: no rule reads it at the start of a
day, and the roadmap review does not look at it. Work left for the next session sits in yet another place, on one
computer. The owner has decided that everything which outlasts a session has one home, the roadmap. A session opens by
reading the roadmap and proposing a goal from it, so what is marked next there becomes the recommended goal.

No roadmap row covers this yet (a row is proposed in the review notes). It follows up R53, Director session rules, and
serves the same strategy points, S9 and S8.

## What Changes

**One home: the roadmap.** "Park" and the parked file go.

| The owner means | Where it goes in the roadmap | What goes through it again |
|---|---|---|
| "Do it next time" (work agreed) | A roadmap item marked next | The session's start, which proposes a goal from it |
| "Worth keeping" (no time or place agreed) | A roadmap idea: a title under Ideas and a short doc | The roadmap review |
| A small follow-up to existing work | Noted under the row it belongs to, not as a new one | Whoever reads that row |

Work the owner wants today is swapped into the plan, as now.

### The question

- Asked once, when something outside the goal comes up, with the Director's recommendation and before any work on it:
  "That is outside today's goal. Swap it in, save it as a roadmap idea or add as next roadmap item?"
- If the thing belongs to an existing row or open change, the Director says which, and recommends noting it there.
- **BREAKING:** "park it" is no longer offered and no new parked lines are written. An owner who says it is taken to
  mean a roadmap idea.
- **Choosing "next roadmap item" is the owner's approval** of that item and its mark, including its place on a Ready or
  Next list where the roadmap has one whose order the owner approves. The Director rules say so. It approves nothing
  else: no other reordering, building, pushing or merging.

### Held first, written at wrap-up

- From the owner's answer, the item is held in the session record. The Director does not say it is saved until it is
  written there.
- The roadmap is written **once, at wrap-up**, not in the middle of the day's changes. One Product agent writes all the
  held items in one run. A new item is proposed at the top of the Ready or Next list; the owner can place it elsewhere.
- The owner reads the exact text before it is committed, because the roadmap may be public.
- It arrives as **one pull request, which the Director reads** before it merges under the project's own rules.
- Unfinished work, and work swapped out of the plan, that is not already in the roadmap is sorted with the owner at
  wrap-up: next item, idea, follow-up under a row, or dropped.
- The session record keeps **no next-session list**. The wrap-up keeps one "First" step, so the next session knows where
  to begin. Work still running is still named.

### When things do not go to plan

- **No wrap-up:** the items stay in the record. The next session writes them first, before new work, and raises any
  roadmap pull request still unmerged.
- **A spoken session** follows the same rules. It says each item and where it is going in plain words. The exact text
  is read on screen before it is committed; until then the items stay held, and the Director says so. If it cannot write
  the record, it says the item is not saved.
- **A tool that cannot start agents** does Product's step itself at wrap-up: it reads that role's instructions, acts as
  that role for the step, then goes on as Director. If it cannot open a pull request, it says the items are not yet in
  the roadmap and keeps them held.
- **The write fails, or the project has no roadmap file:** the items stay held and the Director says why.

### Existing parked lines, once

At the next session the Director reads the parked file, including one the project's profile moved, and sorts **every
line** with the owner: next item, idea, or dropped (a small follow-up goes under its row). These are written at wrap-up
like any other item. A line is removed only once it is in the roadmap or the owner drops it; the file is then removed or
left empty. Until then, later sessions raise it again.

### The roadmap review goes through Ideas

Today no step does. Its order step gains one clause: each idea is placed, kept or dropped, for the owner to decide.

### Other tools

The new Director rules stay in the one Director rules file. The line that `cover-other-tools` added to the `AGENTS.md`
block points other tools to that file, so they are pointed to these rules the same way, with no new line. Nothing has
been run under Copilot, so this change claims nothing about it.

### Proof

Tests will check the words of the rules. They cannot show that a model follows them. The cheapest real check proposed is
two headless samples: raise something outside the goal, and open a day whose record holds unwritten items and whose
parked file holds lines.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `director-session`: the question on something new; the roadmap as the one home; holding items in the record and writing
  them at wrap-up; what is done and read at the start of a session; the one-time move of parked lines; what the Director
  may write, hand over and commit; the wrap-up and the record. A profile that names a parked file now only says which old
  file to bring over (the scenario "A changed default").
- `roadmap-review-mode`: the review also goes through Ideas.

`director-layer` is unchanged: a reinstall still leaves an existing parked file alone.

## Impact

- **Users with the director layer:** one home for everything kept; the new question; one roadmap pull request on a day
  that has items; a one-time sorting of old parked lines.
- The Director rules file, `layers/director/.claude/team/director-session.md`, and its tests. It is at its 60-line limit,
  so lines are replaced where possible; design brings the count, and the exact patch goes to the owner before build.
- Planning layer, a few words each: the roadmap review's order step in `planning.md`, and idea docs added to what
  Product may write.
- No change to the installer. No tag or release. A project sees the change only after a release and a reinstall.
- `cover-other-tools` has merged, and this change is built on it.
