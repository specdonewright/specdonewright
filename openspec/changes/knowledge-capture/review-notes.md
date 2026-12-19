# Review notes

## Open questions

1. (Product, proposal) May the change edit the `layers/delivery/blocks/AGENTS.md` block? It changes what the installer
   writes into every project, an escalation trigger. Without it, a plain session (the issue #18 case) is not covered,
   because only the block reaches it. Recommend yes: one line, about +1. Triage: **blocks this change**.
2. (Product, proposal) A plain session has no marked end. Recommend the block line say "when a piece of work wraps up or
   the user signals they are done", not every turn or a hook. If the owner wants a hard end-of-session trigger, it
   is a separate change (it needs tooling). Triage: **assumed** (the proposal states the recommendation).
3. (Product, proposal) Outside a change, who builds the capture chore: the Architect (the knowledge owner) or the
   existing chore rule (lead for a small edit, Engineer or Product for a larger one)? Recommend the existing chore
   rule, with Architect reading the diff since it owns the pages. Triage: **assumed**.
4. (Architect, proposal, round 1, on Q3) Settled, a narrower form of the recommendation: the session that offered the
   capture builds the chore (it holds the text the user said yes to; a plain session has no lead), and the Architect
   reads the diff (it owns the pages, and the yes approved one-line items, not the page edit with check (c)'s trims).
   No Engineer or Product hand-off. One line in Chores; design Decision 4. Triage: **assumed**.
5. (Architect, proposal, round 1, high) The `AGENTS.md` block is 9 lines, at the cap `scripts/block.test.mjs` sets
   (`<= 9`, from the block's own size when it was made). One more line fails that test, and no fold of existing lines
   fits under 120 characters without losing a pinned phrase. The design raises the cap to 10 in the same change: the
   test's number follows the block, and owner decision 1 is the yes to that one line. Triage: **assumed**; the lead
   may show the owner the cap change with the design.
6. (Architect, proposal, round 1, high) The README is in the planning layer, and `scripts/installed-tree.test.mjs`
   fails a planning-only tree that says `review-notes.md`, "pre-archive", `delivery.md` or `team-lead`. So the README
   says "the change's notes file" and stops there; the promotion at archive goes in `delivery.md` step 7. The proposal's
   wording is fine as intent; the design places each half. Triage: **non-issue** (handled in the design).
7. (Architect, proposal, round 1) Skills: none, confirmed. In a delivery install every session, the leads' main
   sessions included, loads the block line; a planning-only install has no block, and its planning lead reads the
   README first. Triage: **non-issue**.
8. (Architect, proposal, round 1) Modified capabilities: none, confirmed. `any-session-rules` requires the block to
   point to the rules, not restate them, and does not say its list is the whole block; the new line points. The block
   line's requirement lives in the new `knowledge-capture` spec. `roadmap-chore-flow`'s phrases stay. Triage:
   **non-issue**.
9. (Architect, proposal, round 1) This repository maps `knowledge` as "Not used yet", and its root block changes only
   when the owner reinstalls after a release. So here the first capture starts a page and its doc-map row (the README
   line allows it), and a plain session here is covered only after that reinstall. Triage: **non-issue** (stated in
   the design's migration plan).

   Item 12 closed (lead, small fix): the assert wrapped onto two lines and the title shortened; no other change.

## Lead notes

- Started 2026-12-19 at the owner's word ("please continue with R40"), in the same long session as R39, with the main
  session on Opus: the same two deviations from the profile's "Main session" rule as knowledge-home.
- Delivers R40 (issue #18, with R39 done in knowledge-home). Rated **complex** from the proposal: it edits both
  layers and the `AGENTS.md` block the installer writes. Architect on Opus for the first review and design;
  tasks on Sonnet.
- Product has no shell: the lead committed its proposal and notes as written.

- Item 5: raising `scripts/block.test.mjs`'s cap from 9 to 10 lines is taken as part of owner decision 1 (one
  block line); the owner was told.
- Task 2.5 (`[manual: owner]`, check M1 after the next reinstall) is a plain line, not a box: the gate fails a group
  or an archive with an open box. It goes to the owner queue at archive, as meeting-run's tasks 2.1-2.2 did.

## Owner decisions

1. (2026-12-19, Q1) Yes: the change may add one line to the `AGENTS.md` block the installer writes.
2. (2026-12-19, Q2) The capture prompt shows when a piece of work wraps up or the user says they are done, and only
   when something passes the Knowledge pages test; no session-end hook.

## Round 3 (Architect, specs review)

10. (Architect, specs, round 3) The six requirements are testable by key-phrase read of the shipped files (README
    paragraph, block last line, `CLAUDE.md` equal to `@AGENTS.md`, step 7 line, Chores line) and state behaviour, not
    layout. They match design Decisions 1 to 5 and owner decisions 1 and 2 (trigger, silence when nothing passes, no
    hook). The two "session asks" behaviours are manual checks, as design Decision 7 says. No wording changed.
    Triage: **non-issue**; no blocker, tasks written.

## Round 4 (SQE, test plan and tasks review)

11. (SQE, tasks, round 4) Every spec scenario maps to a key-phrase bullet in task 2.1 and to a row in
    `test-plan.md`; no blocker. Added task 2.5 as the `[manual: owner]` check (M1), which waits for the owner's next
    reinstall and does not block archive. Triage: **non-issue**.

## Round 5 (Engineer review, group 1 and 2 pull request)

12. (Engineer, `scripts/knowledge-capture.test.mjs`, round 5) **Blocker:** two lines are over 120 characters: the
    `assert.match(... Inside a change ...)` line (123) and the `test('Outside a change: ...` title line (122). Wrap
    them. Triage: **blocks this change** (small).
13. (Engineer, round 5) No other finding. Checked: the README paragraph, block line, step 7 line and Chores line match
    design Decisions 1 to 4 word for word; every new text line in `layers/` is <= 120 characters; the block is 10
    lines and points to the README without restating the rule, with no send/post/address wording. With main's copies
    of `layers/` and `scripts/block.test.mjs` checked out, the new test fails 9 of 10 (only the `CLAUDE.md` check
    passes, as it should); restored, the worktree is clean. `npm test` passes (289 pass, 2 skipped, 0 fail);
    `npm run team:check` passes (it does not see `layers/` edits, as task 2.4 says). Test checks match the test plan.
    Triage: **non-issue**.

Rounds: 5
