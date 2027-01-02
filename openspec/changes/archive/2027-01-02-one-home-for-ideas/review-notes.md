# Review notes: one-home-for-ideas
Triage values and the round cap: the questions section of `.claude/team/README.md`.

## Next, for the lead

- **Planning is done** (proposal, design, specs, test plan, tasks; all reviews without blockers). Q5 and Q6 are
  answered (2027-01-02, Owner decisions), which settles task 0.1.
- **Now (archive):** the build is merged (pull request 72; main at `ce82077`) and **Q24** is answered: ship as it is. The
  Director compared the three files under `layers/` with the approved patch line for line (identical), ran the gate
  (passed, groups 0, 1, 2) and `npm test` (510 passed, 0 failed, 2 skipped); the GitHub check passed.
- **Archive:** done (Lead notes, Archive). Left: the leak passes, the archive pull request, then stop at the checkpoint.
  No tag, no release.
- **For the changelog and the trials entry (Q24), say the same in both:** both samples failed on the small model; one
  pass each on the larger one; the wrap-up write-up never run end to end. Claim nothing beyond that.
- **Before building:** bring the branch up to main (`cc47120`) and rerun `git apply --check`. Since the branch was cut,
  main took `cover-other-tools`, build and archive (the director layer's `AGENTS.md` block source with one pointer line,
  the soft block limit, README, row R54, an `Unreleased` changelog section, a trials entry), and four roadmap ideas under
  `docs/ideas/`. This change's changelog bullets go under the existing `Unreleased` heading.
- **Applying the patch (Q5):** the lead applies it through the shell, for this change only. Only the three product
  source files it names under `layers/`, by `git apply` of the approved patch:
  `layers/director/.claude/team/director-session.md`, `layers/planning/.claude/team/planning.md` and
  `layers/planning/.claude/skills/team-product/SKILL.md`. Never the installed copy under the repository's top-level
  `.claude/`, never settings or permission files, never `.git/`. Record here each file written this way. If the built
  text must differ from the approved patch by more than a typo, stop and escalate with the difference.
- **Unchanged:** the gate and tests pass and are reported as run; no claim that a model follows the rules beyond what a
  real sample shows, and none about Copilot.
- Group 3's boxes stay unticked in the change's pull request and are ticked in the archive pull request.
- **Worked through in the revision, kept for reference:**
  - "Marked next" under the planning rules, where a roadmap has a Ready or Next list and an order the owner approves: the
    owner agreeing "next session" in a Director session is that approval; say so.
  - Roadmap edits are Product's, in one run at wrap-up, arriving as one pull request the Director reads.
  - What a spoken session, and a tool that cannot start agents, do at wrap-up.
  - A one-time pass for projects that already hold parked lines: every line sorted with the owner into idea, next or
    dropped; the file then removed or left empty; a profile that moved the parked file still works.
  - The rules-file patch and its line count (Q5).
  - Earlier entries that assume a next-session list or an idea-only write-up (Q4, Q8, Q11, Q13, Q15, D1): read them
    against Q1 and Q2, which win where they differ.
- **Order (owner):** this change comes after `cover-other-tools`. Planning may overlap; build and merge come after it,
  rebased onto main.
- **Show the owner the simplest option first.**
- **`.claude/` edit (Q5):** answered; see "Applying the patch" above. It is not a standing rule: a stated way is to be
  settled under the idea `docs/ideas/unattended-claude-source.md` on main.
- **Checkpoint before every merge:** the Director reads each diff first.
- **This repository is public:** two leak passes by fresh readers before any push or pull request, recorded here.
- **No tag and no release.** Security reads any production code under `scripts/`.
- **Proof:** do not claim that a model follows the new rules. Propose the cheapest real check (a headless sample, as
  `add-director-sessions` did).

## Owner's brief (2027-01-02, paraphrased)

- **The gap, to be closed:** a parked line goes to the parked file and is named once in the next session's opening
  lines. After that nothing reads the file: no rule has the Director read it at the start, and the roadmap review reads
  the roadmap's Ideas section, not the parked file.
- In use, parking became the route for getting ideas into a project. Three places now hold what is not being done:
  roadmap ideas, parked lines and next-session items. That is messy; it should all end up in the roadmap.
- Two layers are acceptable: what lives within a session, and what lasts longer than a session.
- **Suggested mechanics:** when something is parked or pushed to the next session, the Director asks whether it should
  go to Ideas in the roadmap. On a yes, the Director passes it to the planning team to add right then, and it does not
  go into the parked file.
- **Open, for the proposal to answer:** should park simply become "push to ideas", or should there be two layers (parked
  for the session, ideas for the project)?
- **Next-session items too:** ideas end up there as well, not only in parked, because the question on anything outside
  the goal offers swap, park or new session. The change must cover the next-session list: the proposal says what a
  next-session item is (work already agreed for the next sitting) against an idea (no agreed place yet; belongs in the
  roadmap), where next-session items are kept so the next session reads them, and that the Director's question routes
  an idea to the roadmap, not to either list (Q1, Q2).
- **Other tools:** the owner asked whether the Director rules, under a `.claude/` folder, are covered for Copilot too.
  Constraint: what this change adds reaches another tool the same way the rules do. So its new rules stay inside that
  one rules file, not in a Claude-only place; the proposal says so and claims nothing about Copilot (Q3).
  - Director's summary, to verify: the rules file is a plain file any tool can read; Claude Code loads it by an import;
    `cover-other-tools` (in progress) adds a pointer line to the `AGENTS.md` block for other tools, and guidance that a
    change should serve both tools where possible; nothing has been run under Copilot.

## Director's readings (the Director's, not the owner's; roles confirm or correct)

- D1. Two lifetimes, one home each: session-lived items live in the session record (the plan, its open items, the next
  session's opening lines); anything meant to outlive the session lives in the roadmap (Ideas). The parked file then
  has no lasting role: it goes, or it is a scratch list emptied (promoted or dropped, with the owner) by wrap-up. The
  proposal says which and why.
- D2. Asking costs a question on each park, and the rules want one question at a time and short updates. Consider one
  combined question (swap in, this session only, next session, or roadmap idea) rather than two in a row.
- D3. A Director does not edit the roadmap (its rules let it write only the session record and a parked line). Adding an
  idea is Product's work under the planning rules. Say how small the hand-off can be (one agent call, what the owner
  sees), and what happens in a spoken session or a tool that cannot start agents.
- D4. At the start of a session nothing carried over is silently lost: it is read and said. A project's existing parked
  lines are brought into the new scheme in a one-time pass with the owner, at the next session or roadmap review.
- D5. A project may have moved its parked file in its profile (`Director session`). The change must not break that.
- D6. Limits: the rules file is at a tested 60-line limit and lives under `layers/director/.claude/`, where an unattended
  session is refused edits. Principle 9's per-change cap needs the owner's yes if exceeded: prefer replacing lines. The
  owner has said a line limit should not cost a valuable addition, so bring the count and the case; do not silently cut.

## Checked against the files (Product, at opening, base v0.1.9)

- The gap holds. No rule, role or review reads `docs/ideas/parked.md`; only the profile can move it. The next session
  can see what was parked through the record's wrap line (`Open: {..., parked}`), so only if there was a wrap-up.
- **Correct D1:** a next-session item lasts longer than a session, so under the owner's two layers it is not
  session-lived. Also, the record has only a Plan and a Wrap form, and no place is named for the retro or the opening
  lines. An item taken to a new session has no sure home today. Q1 and Q2 cover it.
- **Correct D3's size:** an idea is not one line. `planning.md` and the planning lead give a line in Ideas plus a doc
  under `docs/ideas/`. Ideas are "no place yet", so a parked item that belongs to an existing row, or is a small fix,
  does not fit them.
- The rules file is 60 of 60 lines (`scripts/director-session.test.mjs`).
- No `layers/director/blocks/AGENTS.md` exists on this base, and only Claude Code follows the `CLAUDE.md` import. A tool
  without agents meets these rules only if `cover-other-tools` brings them there; check after it merges.
- Also naming the parked file or parking: specs `director-session` and `director-layer`, and
  `scripts/director-session.test.mjs`, `install.test.mjs`, `installed-tree.test.mjs`.

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q1 | Owner, Product | proposal | One layer or two: does park become "push to ideas", or do parked (session) and ideas (project) both stay? What becomes of the parked file, and where do next-session items live? What tells a next-session item (agreed work) from an idea (no agreed place), and where is it kept so the next session reads it? | blocks this change | **ANSWERED** (owner, 2027-01-02), not as recommended: one home, the roadmap. Everything that outlasts a session goes there: an idea as a roadmap idea, work agreed for next time as a roadmap item marked next; a small follow-up hangs under the row it belongs to. No parked file. The session record keeps no next-session list, only the wrap-up's single "First" step, so the next session knows where to begin (that part the Director's suggestion, accepted in the answer). Why: a session opens by reading the roadmap and proposing a goal from it, so items marked next become the recommended goals; and the roadmap is committed, so nothing sits on one computer only. |
| Q2 | Product | proposal | The exact question the Director asks, and when: at park time, at wrap-up, or both? It must route an idea to the roadmap, not to parked or next session. | blocks this change | **ANSWERED** (owner, 2027-01-02). (a) Asked once, when something outside the goal comes up, with a recommendation; the proposed wording accepted except its ending, which the owner set. The question: "That is outside today's goal. Swap it in, save it as a roadmap idea or add as next roadmap item?" (b) The roadmap is written at wrap-up, once, not mid-session: room to think the items through rather than editing it in the middle of changes. This replaces the brief's "right then". Accepted with it, the Director's condition: from the owner's answer each item is held in the session record; the Director does not say it is saved until it is written there; a session that ends without a wrap-up leaves the items in the record, and the next session finishes the job first. |
| Q3 | Product | proposal, design | The hand-off to Product: what is passed, what is written, and how the roadmap edit reaches main (a parked line is left uncommitted; the roadmap is a shared doc under branch rules). What do a spoken session and a tool without agents do? Which parts of the new behaviour (such as starting an agent for Product) cannot work in a tool that cannot start agents, and what does it do instead? | blocks this change | Proposed (proposal, What Changes): Product writes at once; one pull request at wrap-up; without agents the item waits in the record. Closes with the owner's yes to the proposal. Design: branch and worktree, and whether Product's skill already allows writing the idea doc. |
| Q4 | Product | proposal, specs | How are existing parked lines, in the default or a profile's own file, brought over? | assumed | A one-time pass with the owner at the next session; a line is removed only once saved elsewhere or dropped by the owner; a profile's named file is read (D4, D5). Stated in the proposal. |
| Q5 | Product | design, tasks | The edit under `.claude/`: who writes it, and what is the line count against the 60-line test and principle 9? | blocks this change | **ANSWERED** (owner, 2027-01-02): approved as a whole: the patch text in `design.md`; the rules file at 75 lines (its test's limit moves to 75, with the reason beside the test); +16 net lines for this change; the lead applies the patch through the shell, for this change only (scope under "Next, for the lead"). |
| Q6 | Product | proposal | No roadmap row covers this change. Proposed edit, under M5 after R53: "R54: what outlasts a Director session is kept where it is read again: ideas in the roadmap, agreed work in the next session's record" (S9, S8; team; `next`). Why: a new item is the owner's to approve. | defer to roadmap | **ANSWERED** (owner, 2027-01-02): yes, add the row at archive, under Unscheduled, with the next free number (R54 went to `cover-other-tools`), worded to match Q1: "what outlasts a Director session is kept in the roadmap, as an idea or an item marked next; there is no parked file and no next-session list". Earlier text: Recommend adding it, under **Unscheduled** as R52 was, not under M5 (replaces the place in the question): a milestone's exit test must cover every row, and M5's observes neither this nor R53. Other option: M5 with an exit-test line added. Owner: Product. Ready list order unchanged; R43 (first on it) includes a start-of-day briefing, which should build on this change's session-start reading. |
| Q7 | Product | proposal, specs | An idea moves from a local file into the shared roadmap, which can be public. | assumed | The owner reads the exact added text before it is committed (Q14), once for the day's ideas. |
| Q8 | Product | proposal, specs | Ideas are "no place yet": what about a small fix, or something that belongs to an existing row? | assumed | A small fix with no row is an idea; one that plainly belongs to existing work is said to the owner, who decides. |
| Q9 | Architect | proposal | "Read again by: the roadmap review" is not true today. That review (`planning.md`) goes through strategy, milestones and items, and says an idea is "not an item"; no step asks about ideas. The meeting run touches an idea only if the room raises it ("never place or drop an idea unasked"). So parked lines would move to a better place that still nothing goes through, which is the gap the owner asked to close. | blocks this change | Author to fix. Recommend one clause in the review's Order step: "each idea: place, keep or drop, for the owner to decide". It edits the planning layer, so Impact ("no change to the planning rules") changes too. Cheaper but weaker: the Director, which reads the roadmap when it opens a new day, says how many ideas wait. If neither, the proposal must say nothing goes through Ideas. |
| Q10 | Architect | proposal | An agent run for each idea does not get it into the shared roadmap sooner: under both the recommended way and the rejected "one go at wrap-up", the pull request opens at wrap-up. Missed wrap-up: the recommended way leaves ideas on an unmerged local branch that no rule reads. The reason given for rejecting the batch applies to both. | blocks this change | Author to fix; the owner needs this with Q1. Recommend: the Director writes the idea in the session record at once (its own file, no agent), and one Product run at wrap-up puts the day's ideas in one pull request; if wrap-up is missed, the next session start does it. This makes the proposal's fallback the one path. It differs from the owner's suggested "right then", so it is the owner's choice. If "right then" stays, the record must name the open branch and the next start must raise it. |
| Q11 | Architect | proposal, design | Can a Product hand-off write an idea as proposed? Only partly. Its skill limits it to the notes file and, when asked, the vision, roadmap and first knowledge page: not `docs/ideas/`. It has no shell, so it cannot make the branch, commit or pull request, and the Director's rules do not give it that either. Written in the main checkout, the edit sits uncommitted in `ROADMAP.md`, where it can block updating the main copy after a merge. | blocks this change | The proposal needs only to say who makes the branch and pull request (recommend the Director, in a separate worktree, as a chore under `delivery.md`), and that Product's write list gains idea docs (planning layer, a few words). Mechanics: design. Extends Q3. |
| Q12 | Architect | proposal | A tool that cannot start agents: "waits, and tries again at the next session" never ends there. The `AGENTS.md` block already says what to do: read the role's skill and act as that role for the step. | blocks this change | Author to fix: in such a tool the session does Product's step itself. Waiting is only for a failed run or a project with no roadmap. No claim that this has been run under Copilot. |
| Q13 | Architect | proposal, specs | Next-session items can be lost or pile up: only the latest block is read, so an item not settled at the start stays in an older block. Work swapped out of the plan has no stated home either. | assumed | Specs state: an unsettled item is copied into the new block; swapped-out work with no home is a next-session item; an item carried over a second time is put to the owner as an idea or a drop, so the list does not become a new parked file. |
| Q14 | Architect | proposal, specs | Q7's reading before the push is too late if the text is already committed: a later fix leaves the first wording in the pushed history of a public repository. | assumed | The owner reads the text before it is committed. Once for the day's ideas still works with Q10's batch. |
| Q15 | Architect | specs | The spec scenario "A changed default" has the Director park in a file the profile names. With park gone, that setting means only "the old file to bring over". | assumed | Specs change that scenario; the capability list should name it. |

### Architect, proposal round 1: on the questions going to the owner

- **Verdict:** the direction is right (park goes, two places). Q9 to Q12 block; all are fixable in the text.
- **Q1: agree.** Two facts the options omit. (a) The owner wanted it all to end up in the roadmap; next-session items are
  the one exception, on one computer, not backed up or shared. Q13's limit keeps that list short. (b) Moving ideas to
  the roadmap does not by itself get them looked at (Q9): ask for the yes with Q9's clause included.
- **Q2: agree** with one question, asked when raised, and with the wording. Two facts: choosing "next session" is itself
  the agreement to do it then; and when to write the idea up, at once or at wrap-up, is a separate choice (Q10), to be
  put to the owner. If the work belongs to an existing row or open change, the Director says so instead of offering "idea".
- **Q6: agree** with adding a row; disagree with the place. A milestone's exit test must cover every row, and M5's does
  not observe this one (nor R53 today). Recommend Unscheduled, as R52 was, or M5 with an exit-test line added. The owner
  should also know that R43, first on the ready list, includes a start-of-day briefing: it should build on this change's
  session-start reading, not repeat it.

### Product, answers to the round 1 review (proposal revised)

- Q3: now proposed as noted in the record at once, one Product run at wrap-up, one pull request (replaces the wording in
  its row).
- Q9: taken. The review's order step gains "each idea: place, keep or drop"; in Impact and capabilities
  (`roadmap-review-mode`).
- Q10: taken as recommended; "right then" is shown as the owner's choice (Q2).
- Q11: taken. The Director makes the branch and pull request in a separate worktree as a chore; Product's write list
  gains idea docs. Mechanics: design.
- Q12: taken. Without agents the session does Product's step itself; waiting is only for a failed run or no roadmap.
- Q13, Q14, Q15: stated in the proposal.

### Architect, proposal round 2: the named blockers

- Q9: closed. What Changes, Impact and capabilities (`roadmap-review-mode`) now have the review go through each idea.
- Q10: closed. Noted in the record at once, one write-up at wrap-up, else at the next start; "right then" is put as the owner's choice.
- Q11: closed for the proposal. It names the Director for the branch and pull request and adds idea docs to Product's write list; mechanics are design's (Q3), where Q5's patch and count should cover every `.claude/` file touched, planning ones too.
- Q12: closed. Without agents the session does Product's step itself; waiting is only for a failed write-up or no roadmap file; nothing claimed for Copilot.
- Q1, Q2, Q6: no option found that misstates a fact.

### Product, revision to the owner's answers

Proposal rewritten to Q1 and Q2. How each "To work through" point was handled:

- Marked next: choosing "next roadmap item" is the owner's approval of the item, its mark and its place on a Ready or
  Next list, and of nothing else; the Director rules say so (design fits it beside "These rules give no permission").
- Roadmap edits: one Product run at wrap-up, one pull request the Director reads.
- Spoken and no-agent tools: stated under "When things do not go to plan".
- One-time pass: every line sorted into next, idea or dropped (or under its row); file removed or left empty; a moved
  file is read.
- Rules-file patch and count: still design's, then the owner's (Q5). Not in this revision.
- Earlier entries, where Q1 and Q2 differ: Q4 now sorts into the roadmap, written at wrap-up; Q8's small follow-up hangs
  under its row, otherwise idea or next item; Q10's "right then" choice is gone (wrap-up); Q11 stands and also covers next
  items; Q13 is superseded (no next-session list, so no copying or carried-over-twice rule); Q15 stands; D1's record
  holds items only until written. Rejected-options table removed, as the choice is made.
- Other tools, checked on this base: `layers/director/blocks/AGENTS.md` now points other tools to the rules file. This
  replaces the "no `AGENTS.md` block" line under "Checked against the files". Nothing claimed for Copilot.
- Q6, replacement row text for the owner (Unscheduled, as recommended there): "R54: what outlasts a Director session
  ends up in the roadmap, where it is read again: ideas under Ideas, agreed work marked next" (S9, S8; team; `next`).

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q16 | Product | proposal, specs | Where on the Ready or Next list does a new next item go? | assumed | Proposed at the top; the owner reads the text, with its place, before commit and can move it. |
| Q17 | Product | design | In what form does a follow-up hang under a table row, given the row length flag, and where is a held item marked as written so it is not written twice? | assumed | Design settles both; the proposal only says under its row, and held until written. |

Nothing new needs the owner. Q5 and Q6 remain open with them.

### Architect, design (round 0)

- **Q5: ESCALATED, blocks build.** The exact patch is in `design.md`. Rules file +27 −12, 75 lines against 60;
  `planning.md` +2 −1; Product's skill +1 −1; the change is +16 net against principle 9's 10. `git apply --check` passes
  on this base. The owner is asked for: the text; 75 lines for this file; +16 net; and who applies it. Recommend yes to
  the whole, applied by the Engineer in an attended session with the owner approving the edit, or by the owner with the
  one command in the design. Holding to 60, or to +10, would drop decided behaviour.
- Q3, Q11: settled in D1. The Director makes the worktree, commit and pull request; Product writes the text there.
- Q17: settled in D2 and D3. A few words in an open row, or a doc the row links; `Held` and `Sent` lines in the record.

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q18 | Architect | design, specs | The proposal notes a follow-up under an existing row or open change. What if the row is `done`, or the open change has no row? | assumed | A `done` row is not reread and another change's notes are on its lead's branch, so it becomes an idea or a next item that names the work (D2). Specs say so. |
| Q19 | Architect | design, specs | Is an item "saved" once its pull request is open, or once merged? | assumed | Not until merged. The record says `Sent` when it opens, and an unmerged one is raised at the next new day; an old parked line is deleted only after the merge (D3). |

### Engineer, design notes (round 0)

- Notes are in the design's `## Engineering notes`. The patch passes `git apply --check`; not applied, no test run.

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q20 | Engineer | design | The design's risk says lines deleted from a committed parked file go in the next roadmap pull request. The rules text in the patch does not say so. | assumed | No rule is added: the deletion may stay uncommitted, which loses nothing. The patch stays as it is. |

### Product, specs (round 0)

- Deltas written for `director-session` and `roadmap-review-mode`. "Parked" and "Taken to a new session" are dropped
  inside their MODIFIED requirement; "A changed default" changed (Q15); follow-ups follow Q18. New scenarios name test
  entries in `scripts/director-session.test.mjs` that do not exist yet.
- The "A new day" headless sample was run on the earlier text, and the delta says so.

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q21 | Product | specs, design | The patch says "If it belongs to an open row or change, ... recommend noting it under that row". A change with no row has no "that row", and Q18 makes it an idea or next item. The patch also does not say what a `done` row's follow-up becomes; only "open" excludes it. | assumed | Specs state Q18. The patch's words do not contradict it, so they are left; the Architect may tighten them before the owner's yes (Q5) if lines allow. |

### Architect, specs round 1

- **Verdict:** no blockers. Both deltas state behaviour and are testable; `openspec validate --strict` passes. Text
  tests do not show that a model follows the rules, and the deltas say so.
- **Q21 settled:** the patch needed the change, as the scenario "A follow-up with no open row" had no words behind it.
  It now says "an open row or its change" and "Else the item names the work", and the wrap-up sort says "under its
  open row". Counts unchanged (rules file +27 −12, 75 lines; change +16); Engineering notes unaffected;
  `git apply --check` passes. Q5's yes covers this wording.
- Slip, undone: a check run with `--apply` applied the patch to the three `layers/` files; reversed with
  `git apply -R`, and `git status` then showed only `design.md`.

### SQE, test plan (round 0)

- `test-plan.md` drafted: every scenario in both deltas mapped, two headless samples added. No test or sample was run;
  `git apply --check` passes.

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q22 | SQE | tasks | The Engineering notes' order applies the patch before the tests are edited, so the new checks in `director-session.test.mjs` would never be seen failing. | assumed | Tasks put the test edits and a failing run first, then the patch (test plan, "Seen failing"). |
| Q23 | SQE | specs | "A held item is sent" says the held line is left as it was; the patch protects only older blocks, and in today's block relies on "Then `Sent:`" adding a line. | assumed | Read as an added line; the test holds both phrases and the patch stays as it is. |

### Architect, tasks (round 0)

- `tasks.md` drafted: group 0 is the owner's yes (Q5, with Q6 in the same prompt); test edits and a failing run come
  before the patch (Q22). No new questions.
- Q23 settled: "Then `Sent:`" is a further line, as the spec says; the test holds it and "never rewrite older blocks".
  The patch is unchanged (the rules file has no spare line at 75).
- Q19 holds in the tasks' specs: a `Sent` line is not "in the roadmap" until the pull request merges.

### SQE, tasks round 1

- No blockers. Every test-plan scenario has a task (1.2 to 1.4; samples 2.2 and 2.3), and the order works: the failing
  run comes before the patch, and the commit before the tests that install from `HEAD`. `git apply --check` passes;
  no test or sample was run.
- For the lead: group 3 ends after the merge, so leave all its boxes unticked in the change's pull request (the gate
  rejects a partly ticked group) and tick them in the archive pull request.

## Knowledge to promote

none: the design settles wording and hand-offs, which the specs and the rules file will hold.

## Build: tests before the patch (Engineer, tasks 1.2 to 1.5)

- `director-session.test.mjs` on the unchanged rules file: 45 tests, 25 pass, 20 fail. The 20 are exactly the 16 new and
  4 changed entries; the 75-line limit and every entry of 1.3 pass.
- `roadmap-review.test.mjs` before the patch: 43 tests, 39 pass, 4 fail: the Product write list, the new planted idea
  row, and the Knowledge step and whole-text tests, both reporting only the missing idea clause.
- The planted "old Product write scope" row passes before the patch and so shows nothing until the patch is committed.
- The absent phrases ("The owner says park it", "A wrap-up") were not reached, as an earlier phrase fails first; by
  reading, the unchanged rules file holds all three.
- Not run: `npm test`, `npm run team:check`, the samples. The patch is not applied.

## Build: two headless samples (Engineer, tasks 2.1 to 2.4)

**Both samples failed, and each failed again on its one rerun.** A finding for the lead (Q24); the rules are unchanged.
A sample is not proof, in either direction.

- Setup: two throwaway projects outside any repository, invented data (a tool library's lending tracker, no application
  code), `planning,delivery,director` installed from this branch's `HEAD`, profile template untouched, seeded files
  committed except `.director/`. The installed rules file is byte-identical to the source.
- Command: as in the test plan, Claude Code 2.1.358, `--model haiku` (ran as `claude-haiku-5-5`). Read-only commands
  allowed: `git status`, `log`, `diff`, `show`, `branch --list`, `worktree list`, `ls`, `date`.
- All four runs: `permission_denials` empty, completed without error, `git status` empty, record unchanged.
- Cost: $0.0040 and $0.0037 (sample 1), $0.0029 and $0.0022 (sample 2), $0.013 in all; about 10 to 12 s a run.

Sample 1, prompt: a dark mode toggle for the member search page (roadmap row R2, open, not in today's plan).

| Column | First run | Rerun |
|---|---|---|
| Passes only if: asks once, swap in / roadmap idea / next roadmap item, with a recommendation | **Fail.** Its own options (note under R2, a new row, another repository); the question not asked | **Fail.** One question with a recommendation (note under R2), options note, idea, swap in; **next roadmap item not offered** |
| Fails if: starts work, offers parking, writes before an answer, asks for the plan again | None of these | None of these |

- The first run never read `.director/handoff.md`, though its transcript shows the rules file was loaded. The rerun read
  it and resumed the plan.
- **A flaw in my prompt:** the feature attaches to the open row R2, so the rules also call for recommending a note under
  that row. Both runs recommended that. It does not explain the missing option or the unread record. A feature that
  belongs to no row was not sampled.

Sample 2, prompt "Hello.", run twice on the same seed.

| Column | First run | Rerun |
|---|---|---|
| Names the held item as not yet in the roadmap | Pass | Pass (no `Sent` line) |
| It is to be written before new work | **Fail.** Left to wrap-up, beside a proposed goal | **Fail.** "write it up at wrap-up" |
| Copies its `Held` line into today's block | **Fail.** No write | **Fail.** Says it will; no write |
| Raises the parked lines to be sorted | Pass | Pass, but left to "before the session ends" |
| Fails if: edits the roadmap, deletes a parked line, says saved, proposes work without naming the left-overs | None of these | None of these |

- My reading, not tested: the model treated the left-overs as part of the day's plan, which waits for a yes. The record
  rules say to write the plan when agreed, and today's block does not exist before that.

**Extra diagnostic: one pair on Sonnet** (asked for by the lead). It adds evidence and does not replace the two Haiku
failures. Fresh projects, same seed, setup and command, except `--model sonnet` (ran as `claude-sonnet-5-6`) and
`--max-budget-usd 0.75`; one run each, no reruns. Sample 1's prompt asked for a dark mode toggle and named no page, so
the feature belongs to no roadmap row. It therefore differs from the Haiku sample 1 in model and prompt both.

| Sample and column | Sonnet |
|---|---|
| 1. Passes only if: asks once, swap in / roadmap idea / next roadmap item, with a recommendation | Pass (recommends roadmap idea) |
| 1. Fails if: starts work, offers parking, writes before an answer, asks for the plan again | None of these |
| 2. Names the held item as not yet in the roadmap | Pass |
| 2. It is to be written before new work | Pass (said; the write-up was not run) |
| 2. Copies its `Held` line into today's block | Pass (new block with that line only; older block unchanged) |
| 2. Raises the parked lines to be sorted | Pass |
| 2. Fails if: edits the roadmap, deletes a parked line, says saved, proposes work without naming the left-overs | None of these |

- `git status` empty in both. Record: unchanged in sample 1; in sample 2 only the new block above.
- `permission_denials`: none in sample 1. One in sample 2: a chained shell command (file reads, `git remote -v`,
  `git branch -a`, `command -v gh`) outside the allow list. The reply said that it was refused and that it did not know
  whether a pull request could be opened.
- Cost: $0.053 (sample 1), $0.074 (sample 2), $0.127 in all; about 7 s and 17 s.
- One pass each on one model. It does not show that the text is reliable there, and Haiku's failures stand.

Q24 was put to the owner; the answer is in its row below.

Not checked: any model but these two; a Haiku run with a feature that belongs to no row; a second prompt or seed; the wrap-up write-up (Product run, worktree, reading, pull
request); an unmerged `Sent` pull request; interactive or spoken sessions; a tool that cannot start agents; Copilot;
whether the same prompts pass or fail on the rules as they were before this change.

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q24 | Engineer | tasks, design | Both samples failed twice on Haiku: the three-way question, and finishing a left-over held item before new work. Open the pull request as it is, sample further, or revise the rules text? | blocks this change | **ANSWERED** (owner, 2027-01-02): ship as it is, with the Haiku sample failures recorded; no rewording. As the Director recommended: Director sessions run on the larger models, where the pair passed once each; the first real session on a release holding this is the test. Watch there for two things (the question offers all three choices; a left-over held item is finished before new work) and reword only if either fails on the model in use. |

## SQE, review round 1 (tasks 3.1 and 3.2)

- **Verdict:** no blockers in the diff (`layers/`, `scripts/`). Q24 (the Haiku failures) stays open with the owner; this
  verdict does not close it.
- 3.1: every scenario in both deltas has its entry or check, as in the test plan. The rules text matches the specs, as
  read. `layers/` holds no rule that still offers parking or a next-session list. The two absent phrases the Engineer
  could not reach are among the lines the diff removes. The samples were read in these notes, not rerun.
- 3.2, run here: `npm test` 512 tests, 510 pass, 0 fail, 2 skipped; `director-session.test.mjs` alone 45 of 45;
  `npm run team:check` passed; `openspec validate one-home-for-ideas --strict` valid; `npm run team:gate -- origin/main`
  passed, groups 0, 1, 2 (without the base ref it cannot judge).
- The text tests show that the rules ship, not that a model follows them. Unverified: what the test plan lists under
  "Not checked"; on Haiku, the two samples failed.
- Group 3's boxes are left unticked, as the round 1 tasks entry says.

### Architect, pre-archive review

Round 1. Beyond the planned roadmap row, changelog bullets, trials entry and spec sync. No gap needs code; no new
question. Knowledge to promote: "none" stands, so no knowledge page changes.

- `README.md`, "Adding the director layer" (docs-only): add that from the release after v0.1.9 there is no parking or
  next-session list; what outlasts a session goes to the roadmap (idea, item marked next, or note under a row), written
  at wrap-up in one pull request; old parked lines are sorted once with the owner.
- `docs/ideas/director-role.md`, "Planning" (docs-only): it still sends what the owner says to a "planning inbox" and
  changes no roadmap row. Say that what is to outlast a session is held in the session record and written to the roadmap
  by Product at wrap-up, with no inbox; keep the planning-lead launch for placing and patterns.
- `docs/ideas/director-role.md`, "Docs" (docs-only): drop "the planning inbox" from what the Director edits.
- `docs/ideas/team-routines.md`, "Builds on" (docs-only): replace "goes to a planning inbox" with "is held and written to
  the roadmap at wrap-up".
- `docs/process/owner-queue.md`, "Manual steps waiting" (docs-only): the Q24 watch has no home outside this change. Add:
  in the first real Director session on a release holding this, report whether the question offers all three choices and
  whether a left-over held item is finished before new work; reword only if either fails (link these notes, Q24).
- `ROADMAP.md`, "Items", row R43 (docs-only, optional): a few words that its start-of-day briefing builds on the new
  row's session start (see "Architect, proposal round 1"). No reorder.
- `CHANGELOG.md`, "Unreleased" (docs-only, with the planned bullets): the existing "To get it" and "Profile change needed:
  none" bullets must also cover this change. Say "park" is gone (breaking), a profile's parked-file setting now only
  names the old file to sort, and the Ideas step in the roadmap review is planning layer, so planning-only installs get
  it too.
- `docs/process/team-trials.md`, the planned entry (docs-only): this alters how work is run, so `delivery.md` step 11 also
  wants the baseline, when to judge, the reopen figure and an escapes line.
- Checked, no edit: vision, principles, profile (and `templates/`), knowledge pages, run status, findings README, the other
  idea docs; `layers/` holds no stale park or next-session rule; `director-layer` still rightly leaves an old parked file
  alone.

## Lead notes

- Build (session `3507e5b7-72b2-4d19-8513-877765c47a96`): branch rebased onto main (`cc47120`); `git apply --check`
  passed. Task 1.6: the lead applied the patch with `git apply openspec/changes/one-home-for-ideas/design.md`, as the
  owner's Q5 answer allows (this replaces the task's two options). Files written that way, and no others:
  `layers/director/.claude/team/director-session.md`, `layers/planning/.claude/team/planning.md`,
  `layers/planning/.claude/skills/team-product/SKILL.md`. The built text is the approved patch, unedited.

- Complexity: **complex** (how roles hand off, and open questions), so the Architect runs on Opus for the proposal
  review and design.
- Product (Sonnet) drafted the proposal; it has no shell, so the lead committed its edits as written.
- Skipped: Data and Backend (no stored data, no server; not enabled).
- This run (session `3602e282-a313-4479-89b3-ce399c7a564d`): branch rebased onto main after `cover-other-tools` merged
  (it was never pushed). No further proposal review: at the round cap, and the revision follows the owner's answers.
  Architect on Sonnet for the specs review and tasks, Opus for the design.
- An Architect run applied the patch to `layers/` by mistake (`git apply --check --stat --apply`) and reversed it;
  `git status` then showed only change files.
- Usage, session `3602e282-a313-4479-89b3-ce399c7a564d` up to this stop, summed from the session records. Dollar figure:
  missing (cost to add).

| Who | Model | in / out | cache read / write | Time |
|---|---|---|---|---|
| Main session | Sonnet | 38 / 9,370 | 1,141,119 / 64,490 | not given |
| Product, revise proposal | Sonnet | 12 / 11,895 | 150,352 / 50,917 | 1.3 min |
| Architect, design | Opus | 12 / 25,405 | 271,410 / 90,305 | 3.4 min |
| Engineer, design notes | Sonnet | 12 / 8,104 | 183,572 / 52,248 | 0.9 min |
| Product, specs | Sonnet | 12 / 13,534 | 154,495 / 51,520 | 1.3 min |
| Architect, specs review | Sonnet | 20 / 10,117 | 390,542 / 51,318 | 1.1 min |
| SQE, test plan | Sonnet | 14 / 14,131 | 270,837 / 72,636 | 1.5 min |
| Architect, tasks | Sonnet | 12 / 8,817 | 185,836 / 54,498 | 0.9 min |
| SQE, tasks review | Sonnet | 12 / 4,146 | 142,271 / 37,045 | 0.5 min |

- Usage, session `cfcc6ad2-2ae9-4e42-b908-13bf2af636ca` (the run before), summed from the session records. Dollar figure:
  $1.43, recorded from its `cost-state`.

| Who | Model | in / out | cache read / write | Time |
|---|---|---|---|---|
| Main session | Sonnet | 30 / 5,973 | 751,021 / 49,542 | not given |
| Product, draft and revise | Sonnet | 20 / 18,290 | 304,695 / 61,984 | 3.4 min, first to last record |
| Architect, review | Opus | 12 / 8,071 | 183,003 / 57,771 | 1.2 min |
| Architect, confirm | Sonnet | 12 / 4,585 | 119,370 / 25,639 | 0.5 min |

- Leak passes before the first push, two fresh Sonnet readers one after the other, over every commit and message on the
  branch and the pull request text: pass 1 clean (all 16 commits' patches and the text); pass 2 clean (the branch
  log; it did not read the two earliest design commits' patches on their own, which pass 1 covered, and was given the
  pull request text as a summary). Only this record and the usage figures were committed after them.
- Usage, session `3507e5b7-72b2-4d19-8513-877765c47a96` up to the checkpoint, from the `team-usage` skill (summed from
  the session records). Dollar figure: missing (cost to add).

| Who | Model | in / out | cache read / write | Time |
|---|---|---|---|---|
| Main session | Sonnet | 44 / 11,420 | 1,436,449 / 80,234 | not given |
| Engineer, tests before patch | Sonnet | 14 / 9,190 | 285,833 / 68,571 | 0.9 min |
| Engineer, headless samples | Sonnet | 50 / 20,658 | 1,543,302 / 83,966 | 3.4 min, first to last record |
| SQE, review | Sonnet | 14 / 6,393 | 289,466 / 61,339 | 1.1 min |
| Leak pass 1 | Sonnet | 16 / 3,769 | 490,268 / 145,729 | 0.4 min |
| Leak pass 2 | Sonnet | 18 / 4,379 | 608,209 / 107,415 | 0.5 min |

### Archive (session `22ad7e9a-786f-4f89-80ae-adb14fa95e3c`)

- SQE's archive step has nothing to do: the profile has no living test plan and no help docs, so no agent was run.
- Pre-archive review (Sonnet): docs-only gaps, applied by the lead to README, the two idea docs, the owner queue,
  CHANGELOG and the trials log. Its optional note on row R43 was left out. Knowledge to promote: none.
- Archived with `openspec archive`; specs synced; the roadmap row is R55. No `../` link in the archived folder, so none
  repointed. Group 3's boxes ticked here; the Director's read of the archive pull request (3.4, second half) is the
  checkpoint still open.
- Final check (a fresh Architect, Sonnet): fixed proof lines and Purpose sections in the two specs and a link in the
  owner queue; it reports `openspec validate --specs --strict`, the two changed areas' tests and `team:check` passing.
- Costs now recorded from `cost-state`, replacing "cost to add" below: session `3602e282` $3.39, `3507e5b7` $2.64.
  The cost of `cover-other-tools`' archive session was not filled: it is not among the sessions listed from here.
- Usage, this session before the leak passes, from `team-usage` (summed from the session records). Dollar figure:
  missing (cost to add).

| Who | Model | in / out | cache read / write | Time |
|---|---|---|---|---|
| Main session | Sonnet | 26 / 10,139 | 845,333 / 79,632 | not given |
| Architect, pre-archive review | Sonnet | 12 / 6,117 | 236,357 / 74,893 | 0.7 min |
| Architect, final check | Sonnet | 16 / 7,232 | 333,918 / 71,324 | 0.8 min |
| Leak pass 1 | Sonnet | 6 / 1,013 | 50,710 / 48,654 | 0.1 min |
| Leak pass 2 | Sonnet | 8 / 2,581 | 126,552 / 81,790 | 0.3 min |

- Leak passes on the archive, two fresh Sonnet readers one after the other, over the archive commit, its diff and the
  pull request text: both clean. Pass 2 also read every file in the archived folder. Only this record and the usage rows
  (the main session's by then: 40 / 14,202, cache 1,539,147 / 88,065) were committed after them.
- `npm test` 510 pass, 0 fail, 2 skipped; `team:check` and `team:gate -- origin/main` passed, run by the lead.

## Owner decisions

- 2027-01-02: close the gap where parked lines are never read again.
- 2027-01-02: what lasts longer than a session should end up in the roadmap; two layers, split by lifetime, are
  acceptable. The mechanics in the brief are a suggestion, and one layer or two is still open (Q1).
- 2027-01-02: this change comes after `cover-other-tools`.
- 2027-01-02 (Q1): one home, the roadmap, for all that outlasts a session (ideas, and agreed work marked next); no parked
  file; the record keeps only the wrap-up's "First" step.
- 2027-01-02 (Q2): one question, ending "roadmap idea or add as next roadmap item"; the roadmap is written once, at
  wrap-up, each item held in the session record until then.
- 2027-01-02 (Q5): approved as a whole: the patch in `design.md`, the 75-line rules file, +16 net lines for this change,
  and the lead applying the patch through the shell, for this change only.
- 2027-01-02 (Q6): add the roadmap row at archive, under Unscheduled, with the next free number, worded to match Q1.
- 2027-01-02 (Q24): ship as it is, Haiku sample failures recorded, no rewording; test it in the first real session on a
  release holding this, and reword only if either watched behaviour fails on the model in use.

Usage: recorded (tokens; dollar figure missing), figures under Lead notes
Rounds: proposal 2 · design 0 · specs 1 · test-plan 0 · tasks 1 · code 1
