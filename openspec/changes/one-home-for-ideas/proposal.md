## Why

In a Director session, a parked idea is written to a file that nothing reads again: no rule reads it at the start of a
day, and the roadmap review does not look at it. In use, ideas are also left for the next session, so work that is not
being done sits in three places. The owner wants what outlasts a session to end up in the roadmap.

No roadmap row covers this yet (a row is proposed in the review notes). It follows up R53, Director session rules, and
serves the same strategy points, S9 and S8.

## What Changes

**Recommended, the simplest option: "park" goes. There are two places, split by what the owner means.**

| The owner means | What it is | Where it is kept | Who reads it again |
|---|---|---|---|
| "Do it next time" | A next-session item: work already agreed for the next session | The session record, on this computer | The Director, at the next session's start |
| "Worth keeping, no time or place agreed" | An idea | The roadmap's Ideas section, shared with the project | The roadmap review |

Work the owner wants today is swapped into the plan, as now.

- **One question, as now.** "That is outside today's goal. Swap it in, save it as a roadmap idea, or keep it for the
  next session?" with the Director's recommendation. There is no follow-up question. **BREAKING:** "park it" is no longer
  offered, and no new parked lines are written. An owner who says "park it" is taken to mean a roadmap idea.
- **An idea is saved right then.** The Director does not edit the roadmap itself. It hands the owner's words to a Product
  agent, which adds a title line under Ideas and a short doc under `docs/ideas/`, the form ideas already take. The
  owner can carry on meanwhile. The Director says "saved" only once it is written, and says that it is not yet merged.
  The cost is one short agent run for each idea.
- **It reaches the shared roadmap the usual way:** on a branch, through a pull request, under the project's own rules for
  merging. The day's ideas go together in one, at wrap-up. Nothing new is permitted. Because a roadmap can be public,
  the owner reads the exact added text before it is pushed.
- **An idea that plainly belongs to work already on the roadmap** is not added as a new idea. The Director says so, and
  the owner decides.
- **Next-session items are written down when chosen,** not only at wrap-up. The next session reads the latest block of the
  record, even if that day was never wrapped up. Each item then goes into the plan, becomes an idea, or is dropped by
  the owner. None is left behind silently. They stay on this computer and do not travel to another.
- **Wrap-up uses the same choices** for unfinished work that has no home yet: next session, idea, or drop. Work the
  roadmap or an open change already holds stays there.
- **If an idea cannot be saved right then,** it waits in the session record, marked as not yet in the roadmap. The Director
  says so, and tries again at the next session. This covers a failed run, a project with no roadmap file yet, and a
  tool that cannot start agents. Starting the Product agent is the one new step that needs agents. A spoken session
  follows the same rules; if it cannot write the record either, it says the item is not saved.
- **Existing parked lines are brought over once.** At the next session, the Director reads the parked file (the one the
  project's profile names, if it names one), says how many lines it holds, and goes through them with the owner: next
  session, idea, or drop. A line is removed only after it is saved elsewhere or the owner drops it. Until the file is
  empty, later sessions raise it again.
- **Other tools.** The new rules stay in the one Director rules file, so they reach another tool only as far as the
  existing rules do. This change claims nothing about Copilot; nothing has been run there.

### Other options

| Option | Why not recommended |
|---|---|
| Keep "park" and have the parked file read at each start | The smallest edit, but lasting items stay outside the roadmap and the file keeps growing |
| Keep "park", then ask "should this go to Ideas?" (the mechanics the owner suggested) | Two questions for each item, and the parked file stays as a third place |
| Offer four choices: swap, park, next session, idea | "Park" would have no meaning left that the other three do not cover |
| Save the day's ideas in one go at wrap-up | Fewer agent runs, but an idea is not in the roadmap until the wrap-up, which may not happen |

### Proof

Tests will check the words of the rules. They cannot show that a model follows them. The cheapest real check proposed is
two headless samples: raise something outside the goal, and open a day whose record and parked file hold items.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `director-session`: the question on something new; where ideas and next-session items are kept; what is read at the
  start of a session; the one-time move of parked lines; what the Director may write and hand over; the wrap-up and the
  record.

`director-layer` is unchanged: a reinstall still leaves an existing parked file alone.

## Impact

- The Director rules file, `layers/director/.claude/team/director-session.md`, and its tests. It is at its 60-line limit,
  so lines are replaced where possible; design brings the count, and the exact patch goes to the owner before build.
- No change to the installer, the other layers or the planning rules. No tag or release.
- A project sees the change only after a release and a reinstall.
- Built after `cover-other-tools` has merged.
