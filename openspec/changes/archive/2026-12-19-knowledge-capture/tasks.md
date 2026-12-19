## 1. The edits [agent: team-engineer]

Text only: the block is what the installer writes, not production code, so no Security review. Use the exact wording in design Decisions 1 to 4.

- [x] 1.1 In `layers/planning/.claude/team/README.md`, add the **Capturing knowledge.** paragraph right after the **Knowledge pages** paragraph, with a blank line before it (design Decision 1). Leave the Knowledge pages paragraph unchanged. The text names no delivery file and none of `review-notes.md`, "pre-archive", `delivery.md`, `team-lead`.
- [x] 1.2 In `layers/delivery/blocks/AGENTS.md`, add as the last line: `- When a piece of work wraps up or the user says they are done, apply Capturing knowledge (`.claude/team/README.md`).` (design Decision 2). Leave `layers/delivery/blocks/CLAUDE.md` as `@AGENTS.md`.
- [x] 1.3 In `scripts/block.test.mjs` (the block sizes test), change the cap `<= 9` to `<= 10`.
- [x] 1.4 In `layers/delivery/.claude/team/delivery.md`, phase flow step 7, add the "It writes the **Knowledge to promote** items ..." line after "repeats; if not, it goes to the roadmap." (design Decision 3).
- [x] 1.5 In the same file, Chores, add "A knowledge capture outside a change (README) is a chore the session builds; the Architect reads the diff." after "The next change's retro lists it." (design Decision 4).
- [x] 1.6 Check the net is +8 core lines (README +5, delivery.md +2, block +1) and each new line is under 120 characters.

## 2. Test and checks [agent: team-engineer]

- [x] 2.1 Write `scripts/knowledge-capture.test.mjs` first (node:test, files read from `REAL_ROOT`, as `scripts/knowledge-home.test.mjs` does), and run it to see it fail before group 1's edits. Key-phrase tests, one per scenario:
  - README paragraph (find by its first words `**Capturing knowledge.**`): trigger "wraps up" and "done"; "passes the test"; "If nothing passes, say nothing" (scenarios: work wraps up; nothing passes).
  - The paragraph names no delivery-only file, and the planning README holds it (scenario: planning-only install).
  - Items: "one line an item", names its page and source, a new page with "doc-map row", "ask once", "one yes applies the list" (scenarios: user says yes; no page fits).
  - Inside a change: "Knowledge to promote" in the README paragraph, and `delivery.md` step 7 says the pre-archive review writes those items to the knowledge pages (scenarios: yes inside a change; the pre-archive review).
  - Outside a change: the README says "a docs edit in its own pull request"; the `delivery.md` Chores line says the session builds it and the Architect reads the diff (scenario: yes outside a change).
  - Block: `layers/delivery/blocks/AGENTS.md` last line holds the trigger and points to `.claude/team/README.md` without restating the rule (no "list it", no "ask once"); `CLAUDE.md` block is still the single line `@AGENTS.md` (scenarios: plain session; Claude Code session).
  - No hook: neither the paragraph nor the block line mentions a hook (requirement: no session-end hook; scenario: session ends with no wrap-up). The "ask at the right moment" behaviour is a manual check, as design Decision 7 says.
- [x] 2.2 After group 1, run `node --test scripts/knowledge-capture.test.mjs`; it passes.
- [x] 2.3 Run `npm test`; it passes, including `block.test.mjs`, `installed-tree.test.mjs`, `doc-roles.test.mjs` and `knowledge-home.test.mjs`.
- [x] 2.4 Run `npm run team:check`; it passes. Note: team:check compares the installed `.claude/` copy, which this change does not touch (it edits `layers/` only), so it does not see these edits; the tests in 2.3 are the check on them.
- 2.5 (no box: goes to the owner queue at archive, as the gate needs every box ticked) [manual: owner] After the next reinstall, run check M1 in `test-plan.md` (offer at wrap-up, silence when nothing passes, no offer at a bare session end) and report pass or fail for each. Does not block archive; the lead lists it in `docs/process/owner-queue.md` and the retro.
