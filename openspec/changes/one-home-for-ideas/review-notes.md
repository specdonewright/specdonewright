# Review notes: one-home-for-ideas
Triage values and the round cap: the questions section of `.claude/team/README.md`.

## Next, for the lead

- **Start at the proposal.** No proposal, spec or code exists yet.
- **Order (owner):** this change comes after `cover-other-tools`. Planning may overlap; build and merge come after it,
  rebased onto main.
- **Show the owner the simplest option first.**
- **`.claude/` edit (Q5):** prepare the exact patch and escalate for the owner's decision before build. The shell write
  recorded for two earlier changes does not carry over to this one.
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
| Q1 | Owner, Product | proposal | One layer or two: does park become "push to ideas", or do parked (session) and ideas (project) both stay? What becomes of the parked file, and where do next-session items live? What tells a next-session item (agreed work) from an idea (no agreed place), and where is it kept so the next session reads it? | blocks this change | **ESCALATED.** Recommend: park goes; next-session items (agreed) in the session record, ideas (no agreed time or place) in the roadmap. Other options: proposal, "Other options". |
| Q2 | Product | proposal | The exact question the Director asks, and when: at park time, at wrap-up, or both? It must route an idea to the roadmap, not to parked or next session. | blocks this change | **ESCALATED.** Recommend, once when raised: "That is outside today's goal. Swap it in, save it as a roadmap idea, or keep it for the next session?" plus a recommendation. Wrap-up asks only about unfinished work with no home. Differs from the brief's suggested follow-up question. |
| Q3 | Product | proposal, design | The hand-off to Product: what is passed, what is written, and how the roadmap edit reaches main (a parked line is left uncommitted; the roadmap is a shared doc under branch rules). What do a spoken session and a tool without agents do? Which parts of the new behaviour (such as starting an agent for Product) cannot work in a tool that cannot start agents, and what does it do instead? | blocks this change | Proposed (proposal, What Changes): Product writes at once; one pull request at wrap-up; without agents the item waits in the record. Closes with the owner's yes to the proposal. Design: branch and worktree, and whether Product's skill already allows writing the idea doc. |
| Q4 | Product | proposal, specs | How are existing parked lines, in the default or a profile's own file, brought over? | assumed | A one-time pass with the owner at the next session; a line is removed only once saved elsewhere or dropped by the owner; a profile's named file is read (D4, D5). Stated in the proposal. |
| Q5 | Product | design, tasks | The edit under `.claude/`: who writes it, and what is the line count against the 60-line test and principle 9? | blocks this change | Open; blocks build, not the proposal. Exact patch and count first, then ESCALATED to the owner (D6). |
| Q6 | Product | proposal | No roadmap row covers this change. Proposed edit, under M5 after R53: "R54: what outlasts a Director session is kept where it is read again: ideas in the roadmap, agreed work in the next session's record" (S9, S8; team; `next`). Why: a new item is the owner's to approve. | defer to roadmap | **ESCALATED.** Recommend adding it; owner: Product. Ready list order unchanged. |
| Q7 | Product | proposal, specs | An idea moves from a local file into the shared roadmap, which can be public. | assumed | The owner reads the exact added text before it is pushed, once for the day's ideas. |
| Q8 | Product | proposal, specs | Ideas are "no place yet": what about a small fix, or something that belongs to an existing row? | assumed | A small fix with no row is an idea; one that plainly belongs to existing work is said to the owner, who decides. |

## Lead notes

- Complexity: **complex** (how roles hand off, and open questions), so the Architect runs on Opus for the proposal
  review and design.
- Product (Sonnet) drafted the proposal; it has no shell, so the lead committed its edits as written.
- Skipped: Data and Backend (no stored data, no server; not enabled).

## Owner decisions

- 2027-01-02: close the gap where parked lines are never read again.
- 2027-01-02: what lasts longer than a session should end up in the roadmap; two layers, split by lifetime, are
  acceptable. The mechanics in the brief are a suggestion, and one layer or two is still open (Q1).
- 2027-01-02: this change comes after `cover-other-tools`.

Usage: missing: no lead run yet
Rounds: proposal 0 · design 0 · specs 0 · test-plan 0 · tasks 0
