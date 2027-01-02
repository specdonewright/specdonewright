## Why

In a Director session, a parked idea is written to a file that nothing reads again: no rule reads it at the start of a
day, and the roadmap review does not look at it. In use, ideas are also left for the next session, so work that is not
being done sits in three places. The owner wants what outlasts a session to end up in the roadmap.

No roadmap row covers this yet (a row is proposed in the review notes). It follows up R53, Director session rules, and
serves the same strategy points, S9 and S8.

## What Changes

**Recommended, the simplest option: "park" goes. There are two places, split by what the owner means.**

| The owner means | What it is | Where it ends up | What goes through it again |
|---|---|---|---|
| "Do it next time" | A next-session item: work already agreed for the next session | The session record, on this computer only, not backed up or shared | The Director, at the next session's start |
| "Worth keeping, no time or place agreed" | An idea | The roadmap's Ideas section, shared with the project | The roadmap review |

Work the owner wants today is swapped into the plan, as now.

- **One question, as now.** "That is outside today's goal. Swap it in, save it as a roadmap idea, or keep it for the
  next session?" with the Director's recommendation. **BREAKING:** "park it" is no longer offered and no new parked
  lines are written; an owner who says it is taken to mean a roadmap idea. If the work already belongs to a roadmap row
  or open change, the Director says so instead of offering "idea".
- **An idea is noted at once and written up at wrap-up.** The Director puts it in the session record straight away. At
  wrap-up, one Product agent writes all the day's ideas (a title line under Ideas and a short doc under `docs/ideas/`
  each). The owner reads the exact text before it is committed. The Director then makes a branch in a separate copy of
  the project and opens one pull request, merged under the project's own rules. Approvals are unchanged.
- **Nothing depends on a wrap-up.** If it is missed, the next session does the write-up at its start, and raises any
  ideas pull request still unmerged.
- **The roadmap review goes through Ideas.** Today no step does. It gains one clause: each idea is placed, kept or
  dropped, for the owner to decide.
- **Next-session items are written down when chosen.** At the next session each goes into the plan, becomes an idea or
  is dropped. One not settled is copied into the new day's record. Work swapped out of a plan with no other home is one
  too. An item carried over a second time is put to the owner as an idea or a drop.
- **Wrap-up uses the same choices** for unfinished work that has no home yet.
- **A tool that cannot start agents** does Product's step in the session itself, by reading that role's instructions and
  acting as it for the step. An idea waits in the record only if the write-up fails or the project has no roadmap file.
  A spoken session follows the same rules; if it cannot write the record, it says the item is not saved.
- **Existing parked lines are brought over once.** At the next session, the Director reads the parked file (the one the
  project's profile names, if any) and goes through it with the owner: next session, idea, or drop. A line is removed
  only once it is saved in its new place or the owner drops it. Until the file is empty, later sessions raise it again.
- **Other tools.** The new Director rules stay in the one Director rules file, and the two planning edits travel with the
  planning layer. This change claims nothing about Copilot; nothing has been run there.

**The owner's choice: when an idea is written up.** The recommendation above differs from the suggested "right then".
Writing at once costs one agent run for each idea, and does not get it into the shared roadmap sooner, since the pull
request still opens at wrap-up. It would leave text on an unmerged branch, which the next session would have to raise.

### Other options

| Option | Why not recommended |
|---|---|
| Keep "park" and have the parked file read at each start | The smallest edit, but lasting items stay outside the roadmap and the file keeps growing |
| Keep "park", then ask "should this go to Ideas?" (the suggested mechanics) | Two questions for each item, and the parked file stays as a third place |
| Offer four choices: swap, park, next session, idea | "Park" would have no meaning left that the other three do not cover |

### Proof

Tests will check the words of the rules. They cannot show that a model follows them. The cheapest real check proposed is
two headless samples: raise something outside the goal, and open a day whose record and parked file hold items.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `director-session`: the question on something new; where ideas and next-session items are kept; what is read at the
  start of a session; the one-time move of parked lines; what the Director may write, hand over and commit; the wrap-up
  and the record. A profile that names a parked file now only says which old file to bring over (the scenario "A changed
  default").
- `roadmap-review-mode`: the review also goes through Ideas.

`director-layer` is unchanged: a reinstall still leaves an existing parked file alone.

## Impact

- The Director rules file, `layers/director/.claude/team/director-session.md`, and its tests. It is at its 60-line limit,
  so lines are replaced where possible; design brings the count, and the exact patch goes to the owner before build.
- Planning layer, a few words each: the roadmap review's order step in `planning.md`, and idea docs added to what
  Product may write.
- No change to the installer. No tag or release. A project sees the change only after a release and a reinstall.
- Built after `cover-other-tools` has merged.
