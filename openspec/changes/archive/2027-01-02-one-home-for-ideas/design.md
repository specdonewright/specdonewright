## Context

The Director rules are text in one file, `layers/director/.claude/team/director-session.md`, which is at its tested limit
of 60 lines. This change is text in that file, one clause in the roadmap review and a few words in Product's write list,
plus the tests that hold those words. No installer, script or stored data changes, so no production code.

Source under `layers/*/.claude/` is refused to an unattended session, and principle 9 caps a change at 10 net lines
without the owner's yes. So the exact patch is below, for the owner to decide before build (Q5).

## Goals / Non-Goals

**Goals:** the exact text, its line counts, and the mechanics the proposal left open: the hand-off (Q3, Q11), how a
follow-up hangs under a row, and how a held item is known to be written (Q17).

**Non-Goals:** any installer change; a new rules file; any edit to the installed copy under `.claude/`; a claim that a
model follows the rules, or that they have run under Copilot.

## For the owner: the patch and its size

| File | Added | Cut | Net | Total |
|---|---|---|---|---|
| `layers/director/.claude/team/director-session.md` | 27 | 12 | +15 | 75, limit 60 |
| `layers/planning/.claude/team/planning.md` | 2 | 1 | +1 | 73, no limit |
| `layers/planning/.claude/skills/team-product/SKILL.md` | 1 | 1 | 0 | 35, no limit |
| **Change** | **30** | **14** | **+16** | principle 9 cap: 10 |

Three things need a yes: this text; 75 lines in place of 60 for the rules file, for this case; and +16 net lines over
the cap of 10.

- **Recommended, and simplest: take it whole.** The cost is about 15 more lines read by every session that loads the
  file, leads and roles included.
- **Hold to 60, or to +10:** not possible without dropping a decided behaviour. The nearest cuts are the one-time
  sorting of old parked lines (2 lines), the limits on what "next roadmap item" approves (2) and the spoken rule (1);
  all three together still leave 70 lines and +11.
- **Later:** the two lines on old parked files have served once every project has sorted its own, and can then go.

The patch is a plain diff. From this worktree, `git apply openspec/changes/one-home-for-ideas/design.md` applies all
three files; the text around it is ignored.

```diff
diff --git a/layers/director/.claude/team/director-session.md b/layers/director/.claude/team/director-session.md
--- a/layers/director/.claude/team/director-session.md
+++ b/layers/director/.claude/team/director-session.md
@@ -13,17 +13,24 @@
 - A plan with no wrap-up after it, from today, or from yesterday if the record was written in the last 4 hours: resume
   it; do not agree it again. An older one: open a new day, and say that plan was not wrapped up.
 - Otherwise read the roadmap and where each change stands. Say briefly what finished, stopped and needs the owner. Then
-  propose one goal and a line per piece of work (what today, needs the owner or not). Ask, and wait for a yes. Start none
-  of it before. If the plan is changed, say it back and wait again.
+  propose one goal and a line per piece of work (what today, needs the owner or not), first from what the roadmap marks
+  next. Ask, and wait for a yes. Start none of it before. If the plan is changed, say it back and wait again.
+- A new day, and the last block has a `Held` line without its `Sent` line, or a `Sent` pull request not merged: copy it
+  into today's block, then write it up (Wrap-up) or raise the pull request, before new work.
+- Old parked lines, in `docs/ideas/parked.md` or the file the profile names: sort each one not yet held with the owner,
+  as at wrap-up, and hold it. Delete a line only once it is in the roadmap or dropped, and the file once it is empty.
 - No earlier wrap-up: say so. No saved plan for today: say so, and propose one.
 - Before you launch or propose work, here or later, read the knowledge pages and architecture sections it touches, by
   doc-map subject. Name them in any brief you give an agent; do not recite them to the owner.
 
 ## During the session
-- Something outside the goal: before any work on it, ask one question: swap it in, park it, or take it to a new session?
-  Swap: say what goes in and what comes out, and record the changed plan. New session: name it at wrap-up.
-- Park: one dated line in `docs/ideas/parked.md`, left uncommitted. Say "parked" only once it is saved; if it was not,
-  say so.
+- Something outside the goal: before any work on it, ask once, with your recommendation: "That is outside today's goal.
+  Swap it in, save it as a roadmap idea or add as next roadmap item?" If it belongs to an open row or its change, say
+  which and recommend noting it under that row. Else the item names the work. "Park it" means a roadmap idea.
+- Swap: say what goes in and what comes out, and record the changed plan. Kept for later: write a `Held` line in the
+  record at once; the roadmap waits for wrap-up. Say "held", not "saved", once it is written; if it was not, say so.
+- "Next roadmap item" is the owner's yes to that item, marked next, with its place on a Ready or Next list, and to
+  nothing else: no other reordering, building, pushing or merging.
 - Asked where things stand: go through the plan piece by piece. Quote a task before you sum it up. Say what you could not
   check. Done means merged and, if someone is meant to run it, used.
 - One question at a time, the one that matters most first, with your recommendation. Keep updates short: results,
@@ -32,7 +39,7 @@
 
 ## Hand the work over
 - You read, check status, ask, and launch and watch team-leads. Code, documents, review and investigation go to a lead or
-  role. The session record and a parked line are yours to write.
+  role. The session record is yours to write, and settled lines are yours to take out of an old parked file.
 - A brief to a role names the files, quotes the owner's words and says what is already ruled out. Read its result before
   you pass it on.
 - Pushing, merging or approving that the owner allows, and updating the main copy afterwards, stay with you where you can
@@ -41,20 +48,28 @@
   its people or its work taken out.
 
 ## Wrap-up
-- Start nothing new; new work is parked or taken to the next session. Say what is done and not. Park or drop the rest
-  with the owner. Running leads may continue; name them in the opening lines.
+- Start nothing new; hold what comes up. Say what is done and not. Sort unfinished or swapped-out work that is not in
+  the roadmap with the owner: next item, idea, under its open row, or dropped. Running leads may go on, named in `Open`.
+- Then one `team-product` agent writes every held item into the roadmap, in one run, in a worktree you make. An idea:
+  a line under Ideas and a short doc. A next item: a row marked next, proposed at the top of a Ready or Next list. One
+  under its row: a few words in the row, or in a doc the row links if it runs long. If you cannot start agents, read
+  Product's skill, act as Product for this step only, then go on as Director.
+- Show the owner the exact text and each item's place before you commit it. Then open one pull request, read it, and
+  add the `Sent` lines; it merges under the project's rules. If the run fails, there is no roadmap file, or you cannot
+  open a pull request, the items stay held: say why, and that they are not in the roadmap yet.
 - At wrap-up, list the lasting facts the owner stated, under Capturing knowledge (core README). Edit no page yourself: on
   their yes, a `team-architect` agent admits and edits them.
 - Ask for two marks, 1 to 5: easy to follow, stayed scoped. Never make one up; write "not given".
-- Leave a retro of at most ten lines, marks first, one change for next time last, then the next session's opening lines,
-  with what was parked or moved. Both stay on this computer, never committed.
+- Leave a retro of at most ten lines, marks first, one change for next time last. It stays local, never committed.
 
 ## Record
 - A block `## Session {date}` at the top of the record, under its title. Write the plan when agreed, add changes and the
   wrap-up to it, never rewrite older blocks. If `.director/.gitignore` is missing, write it first, holding `*`.
 - Plan: `Session {date} plan: {goal}. 1 {work, today, needs you or not}. 2 {...}.`
-- Wrap: `Session {date} wrap: easy {mark}, scoped {mark}. Open: {unfinished, running, parked}. Change: {one}. First: {step}.`
+- Wrap: `Session {date} wrap: easy {mark}, scoped {mark}. Open: {unfinished, running}. Change: {one}. First: {step}.`
+- Kept: `Held {next, idea or row}: {item}.` Then `Sent: {item}, {pull request or dropped}.` No other next-session list.
 
 ## Spoken
 - The same rules, spoken briefly: short, clear, one thread at a time. The report, goal and lines, then the question.
   Dates, row numbers and headings are for the screen and the record. If a step cannot be done, say so.
+- Say each item and where it is going in plain words. Its exact text is read on screen; until then it is held: say so.
diff --git a/layers/planning/.claude/team/planning.md b/layers/planning/.claude/team/planning.md
--- a/layers/planning/.claude/team/planning.md
+++ b/layers/planning/.claude/team/planning.md
@@ -26,7 +26,8 @@
 
 1. **Strategy:** does each point still hold, and is one missing?
 2. **Milestones:** does each give a user a result, its exit test observe every row, and no row hold history or run long?
-3. **Order:** is each item still wanted, one change, and placed after what it depends on and the risks it spikes?
+3. **Order:** is each item still wanted, one change, and placed after what it depends on and the risks it spikes? Each
+   idea: place, keep or drop, for the owner to decide.
 4. **Knowledge:** is there an architecture doc, and a row naming the subject of each page; is anything stale; what
    archived since the last review is missing from them? Give the number of pages and the lines in each and in the
    architecture doc, and propose what to merge, shorten, move out or drop. A split since the last review is flagged.
diff --git a/layers/planning/.claude/skills/team-product/SKILL.md b/layers/planning/.claude/skills/team-product/SKILL.md
--- a/layers/planning/.claude/skills/team-product/SKILL.md
+++ b/layers/planning/.claude/skills/team-product/SKILL.md
@@ -9,7 +9,7 @@
 
 **First:** read `.claude/team/README.md` (the process) and the project profile it points to (the doc map, your
 project additions, the escalation triggers).
-Write only to the notes file, and, when asked, to the vision, roadmap and first knowledge page.
+Write only to the notes file, and, when asked, to the vision, roadmap, idea docs and first knowledge page.
 For a step in a change, also read `delivery.md` beside this file.
 
 ## Read
```

## Decisions

**D1. The hand-off (Q3, Q11).** The Director makes a worktree on a new branch from the up-to-date default branch and
gives Product its path, the held lines and the owner's words. Product edits the roadmap and idea docs there. The
Director shows the owner the text, then commits, pushes and opens the pull request, because Product has no shell. It is
a chore under `delivery.md`: written by Product, read by the Director.
- Why a worktree: an uncommitted roadmap edit in the main checkout can block updating it after a merge.
- Rejected: the Director writes the roadmap itself (the roadmap is Product's, and the writer would be the only reader).

**D2. A follow-up (Q17).** A few words added to the row's item text. If that takes the row past about 250 characters,
the review's flag, the words go in a doc under `docs/ideas/` that the row links; links do not count. Only an open row
takes one: nobody rereads a `done` row, so there it is an idea or a next item.
- Rejected: a sub-row (the planning rules do not split rows); writing into an open change's notes (they sit on that
  change's branch, which its lead is editing).

**D3. Held, then sent (Q17).** Each kept item has a `Held` line, and a `Sent` line naming the pull request once it is
open, or "dropped". Held without Sent is still to be written; Sent but not merged is raised again. A new day copies
what is still open into its own block, so the newest block is always complete.
- Why append: the record never rewrites older blocks. Why "Sent": an open pull request is not yet in the roadmap.
- Rejected: editing or deleting the held line, which loses the trail if a session stops halfway.

**D4. The owner's yes.** Choosing "next roadmap item" approves that item, its mark and its place, and nothing else. The
yes is the owner's, not the file's, so "These rules give no permission" stands unchanged. They see the place before
the commit.

**D5. One file.** The new rules stay in the Director rules file, where the `AGENTS.md` pointer already leads.
- Rejected: a second file read only at wrap-up. It would keep this one shorter, but adds a file to the installer and a
  second place to follow.

**D6. Applying the patch.** After the owner's yes, the Engineer applies it in an attended session where the owner
approves the edit, or the owner runs the one command above. The shell write recorded for earlier changes is not reused.
If an edit is refused, stop and report; do not go around it.

**Tests, in the same pull request** (`scripts/`, ordinary edits):
- `director-session.test.mjs`: `MAX_LINES` 75 with the owner's date beside it; the phrases for "Something outside the
  goal", "Parked", "Taken to a new session", "A wrap-up" and "A changed default" replaced from the specs; new ones for
  holding, writing up, a missed wrap-up, old parked lines and the spoken rule.
- `roadmap-review.test.mjs`: Product's write-list phrase; the idea clause, with a planted copy that removes it.

**Docs at archive:** the README's Director section says where kept items go. Nothing else in the architecture changes.

## Risks / Trade-offs

- [A model may not follow the text, and text tests cannot show it] → the two headless samples in the proposal; report
  them as samples, not proof.
- [A session stops between opening the pull request and writing `Sent`, so an item could be written twice] → the owner
  and the Director both read the text beside the current roadmap before it is committed.
- [The record is on one computer until wrap-up] → accepted in the owner's Q2 answer; the next session writes it first.
- [An old parked file that was committed shows its deleted lines as an uncommitted edit] → rare, since the rule left it
  uncommitted; the deletion goes in the next roadmap pull request.
- [Wrap-up gets longer] → one agent run and one reading, and only on a day with held items.

## Migration Plan

Nothing to migrate by script: a project gets the rules at its next release and reinstall, and old parked lines are
sorted at its next session. Rollback is reverting the pull request; lines already in the roadmap stay there.

## Open Questions

- Q5: the owner's yes to the patch, 75 lines and +16 net. Blocks build, not the specs.
- Q6: the roadmap row, with the owner.

## Engineering notes

The patch passes `git apply --check` on this branch; it was not applied, and no test was run.

**Tests to change**
- `scripts/director-session.test.mjs`
  - `MAX_LINES` 75 (the patch gives exactly 75, so any added line fails).
  - The patch breaks the phrases of four entries: "Something outside the goal", "Parked", "Taken to a new session" and
    "A wrap-up" (all its phrases, including running leads and "never committed"). By reading, the other entries still
    match.
  - "A changed default" would still pass unchanged, so it checks nothing new. Add `or the file the profile names`.
  - Entry names follow the spec scenarios, so edit these after the specs.
- `scripts/roadmap-review.test.mjs`
  - `checkScope` takes the new write-list sentence. Its planted copy (`first knowledge page`) still works.
  - Add `Each idea: place, keep or drop, for the owner to decide` to the `checkPlanning` phrases, and a row to `planted`.
    The existing `words()` helper allows for the line break after "Each".
- `scripts/installed-tree.test.mjs`: keep `parked.md` in `PROJECT_OR_LATER`, as the rules still name it. Only its
  comment goes stale: the Director no longer writes that file.
- `scripts/install.test.mjs`: no change. Its parked file shows that a reinstall leaves it alone, which still holds.

**Files:** the three in the patch and the three test files above. No production code.

**Order:** owner's yes (Q5), apply the patch, edit the tests, commit, then `npm test`. `roadmap-review.test.mjs` installs
from `HEAD`, so before the commit it reads the old `planning.md` and Product skill. The headless samples also need a
project installed from the commit.

**Risks**
- `git apply` reads this file, so notes added here must hold no diff lines; rerun the check after any edit to it.
- The text tests match phrases, so rewording the patch after the specs means changing both.
