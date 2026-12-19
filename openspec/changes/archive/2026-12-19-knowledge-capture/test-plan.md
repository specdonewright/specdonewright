# Test plan delta

No living test plan exists (profile doc map); `npm test` and `npm run team:check` are the checks. "Key-phrase test" means
`scripts/knowledge-capture.test.mjs` reads the shipped file from `REAL_ROOT` and asserts the phrase, written first and
seen failing before group 1's edits (task 2.1). A reading check means a person reads the shipped text.

## Scenario coverage

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| Work wraps up with something lasting learned | Automated key-phrase test | README paragraph found by `**Capturing knowledge.**`: has "wraps up", "done", "passes the test", and "list it" with "ask once". Task 2.1. |
| Nothing passes the test | Automated key-phrase test | Same paragraph holds "If nothing passes, say nothing". Task 2.1. |
| A planning-only install | Automated key-phrase test, plus existing `installed-tree.test.mjs` | The paragraph sits in `layers/planning/.claude/team/README.md` and names none of `review-notes.md`, "pre-archive", `delivery.md`, `team-lead`; `installed-tree.test.mjs` and `doc-roles.test.mjs` fail it if it does. Tasks 2.1, 2.3. |
| The user says yes | Automated key-phrase test | "one yes applies the list" and "ask once" in the paragraph. Whether a model really applies all items with no further ask is the manual check M1. |
| No page fits | Automated key-phrase test | Paragraph has "a new one" and "doc-map row". |
| A yes inside a change | Automated key-phrase test, plus M1 | Paragraph says items go in the change's notes file under **Knowledge to promote**. "No knowledge page changes yet" is model behaviour: M1. |
| The pre-archive review | Automated key-phrase test | `delivery.md` step 7 has the "Knowledge to promote" line saying the review writes them to the knowledge pages. |
| A yes outside a change | Automated key-phrase test, plus reading check | Paragraph has "a docs edit in its own pull request"; `delivery.md` Chores line says the session builds it and the Architect reads the diff. Reading check: the Architect reads the diff (a process step, not testable). |
| A plain session | Automated key-phrase test | `layers/delivery/blocks/AGENTS.md` last line has the trigger and `.claude/team/README.md`, and does not restate the rule (no "list it", no "ask once"). `block.test.mjs` (now `<= 10`) checks size, forbidden words and that the path exists. |
| A Claude Code session | Automated key-phrase test | `layers/delivery/blocks/CLAUDE.md` is still exactly `@AGENTS.md` (also pinned by an existing test). |
| A session ends with no wrap-up | Automated key-phrase test (absence), plus M1 | Neither the paragraph nor the block line mentions a hook. That no offer appears at a bare session end is the absence of tooling, shown by the lack of a hook, and M1. |

## Beyond unit tests

- Regression: `npm test` in full (task 2.3), mainly `block.test.mjs` (cap 10, word and path rules),
  `installed-tree.test.mjs`, `doc-roles.test.mjs`, and `knowledge-home.test.mjs` (the Knowledge pages paragraph is
  found by its first words and must be unchanged).
- Line budget: +8 core lines, each under 120 characters (task 1.6).
- `npm run team:check` does not see these edits (it compares the installed `.claude/` copy, and this change edits
  `layers/` only); say so in the run record, do not count it as evidence.
- **[manual: owner] M1, a session offers the capture at the right moment.** Cannot be automated: it is model behaviour.
  After the owner's next reinstall (the block line and README paragraph reach this repository only then):
  1. In a plain session (no skill) in this repository, do a small piece of work that teaches something lasting
     (for example, work out a rule that passes the Knowledge pages test), then say "I'm done".
     Expect: one list, one line an item with page and source, and a single ask. Say yes; expect all items applied as a
     docs edit in its own pull request, no per-item ask.
  2. In a new session, do work that teaches nothing lasting, then say "done". Expect: no mention of capture.
  3. Close a session with no wrap-up. Expect: no offer.
  Report: pass or fail for each of 1 to 3, the session type, and the first wrong line if any.
  It can wait until after the reinstall and should not block archive. Recommend it goes in the roadmap as a
  slow check or owner follow-up for the first release containing this change, and is named in the archive retro.

## Promote at archive

No living test plan exists, so nothing is promoted. If the project starts one, promote the key-phrase test list and M1.
