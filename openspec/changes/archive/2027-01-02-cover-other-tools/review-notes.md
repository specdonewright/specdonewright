# Review notes: cover-other-tools
Triage values and the round cap: the questions section of `.claude/team/README.md`.

## Next, for the lead

- **The build is merged** (pull request 69; Lead notes). What is left is the archive.
- **First, bring the branch up to main** (`a34c764`, which has also taken pull request 70: four roadmap ideas added to
  the Ideas section and `docs/ideas/`). The archive's roadmap edit must keep those four idea lines.
- **Archive:** sync the specs (with Q16's Purpose change); add the roadmap row (Q6); the changelog entry stays under
  Unreleased; add the trials entry with the owner's scores left blank; do the knowledge step.
- **Then** two leak passes by fresh readers, recorded here; open the archive pull request; stop at the checkpoint.
- **Stop at a checkpoint before every merge:** the Director reads each diff first. No tag and no release by agents.
- **This repository is public:** two leak passes by fresh readers before any push or pull request, recorded here.
- **Security** reads any production code changed under `scripts/` (the profile's security scope also holds).
- **Files under `.claude/`:** a headless lead is refused edits there, product source under `layers/*/.claude/` included.
  If this change needs such an edit, stop and escalate with a ready patch.
- **Line limits:** principle 9 (10 net lines a change), the block's tested limit and the rules file's 60. Line cost has
  been accepted case by case before: if one is exceeded, ask; do not assume.
- **Copilot:** nothing here has been run under it. Claim nothing, and say so in the changelog entry.
- **Release:** a further version would follow this change; the owner decides when.

## The owner's brief

Decisions of 2027-01-02, paraphrased (also under Owner decisions):

1. **The Director session rules reach tools other than Claude Code:** the installed `AGENTS.md` block gets a line that
   points to the session rules file. Today the file loads only through a `CLAUDE.md` import, which only Claude Code
   follows.
2. **The README's copy-paste install commands show how to install with the director layer.** Today the three-layer form
   is only in prose, so a copied command gives no session rules.
3. **SpecDoneWright states how a change serves both Claude Code and Copilot wherever possible.** The owner's suggested
   test, if it is that simple: does this have to live in `CLAUDE.md`, and is it specific to Claude? If either answer is
   no, it goes in `AGENTS.md` or the fitting tool-neutral file.

**The Director's readings** (not the owner's words; the roles confirm or correct them):

- Item 1: the line belongs to the director layer's own block source (a new `layers/director/blocks/AGENTS.md`, joined as
  the `CLAUDE.md` sources are), so an install without the layer gets no new line. The rules file already says who ignores
  it. Whether the `CLAUDE.md` import is then redundant (`CLAUDE.md` imports `AGENTS.md`) and goes, so that a Claude Code
  session does not load the pointer and the file twice, is a design question.
- Item 3: guidance for whoever changes SpecDoneWright (its principles or process text), and possibly a line a project's
  roles follow too. It should fit on a line or two, as the owner's test does. Product and the Architect propose where.
- **Say plainly what cannot be tool-neutral:** the launcher starts headless Claude Code sessions, and Copilot's role
  agent files are R36, not built.

## Found while opening these notes

Read only; no test or tool was run.

- **The block limit is full.** `layers/delivery/blocks/AGENTS.md` is 10 lines and `scripts/block.test.mjs` allows 10.
  The test reads that one source, so a line from a director source would pass it while the installed block grew to 11.
  That is not a pass on the limit (Q2).
- **Item 1 changes behaviour a spec and a test pin:** the `director-layer` scenario says the `AGENTS.md` block is the
  same with or without the layer, and `scripts/installed-tree.test.mjs` compares the two. Removing the import would also
  change the spec's requirement for the `CLAUDE.md` block line. Both need a spec delta.
- **A pointer is not an import.** A line naming the file asks a model to read it; the import loads it. Dropping the
  import for a plain pointer would weaken Claude Code. Whether an `@` line in `AGENTS.md` would serve both is untried.
- **The rules assume a tool that can start a lead or role** (Q5).
- **The README states Copilot loading more firmly than the specs do:** it says Copilot's agent mode reads the
  `AGENTS.md` block; the `any-session-rules` spec says that is not checked (R36). For the Architect: do not build new
  wording on the README's sentence.
- **Text that becomes untrue with item 1:** the README's "Only Claude Code follows the import, so other tools get no
  session rules", and the `director-layer` Purpose.
- **A possible real check, needing someone with Copilot** (proposed, not run): in a throwaway three-layer install, ask
  Copilot's agent mode for the two wrap-up marks, and to say "not loaded" if it has no such rules. It would show one
  sample of the pointer being followed or not, no more.

## Questions

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| Q1 | Director | design | Where does the pointer line live, and does the `CLAUDE.md` import stay? | assumed | A director block source; the import stays unless the design shows the pointer or its replacement loads the file in Claude Code as surely. Owner: Architect. |
| Q2 | Director | proposal | Does the pointer fit the block's 10-line limit, or does the limit and its test change? | assumed | It does not fit as things stand: the delivery text is at 10. The proposal gives the count and the options. If the installed block passes 10 or the number moves, ESCALATE to the owner before build; do not trim the delivery rules to make room. |
| Q3 | Director | proposal | Where does the both-tools guidance live, and what are its exact words? | assumed | Product and the Architect propose a line or two. A home under `.claude/` meets the edit refusal; a change to the principles or vision is the owner's to approve. |
| Q4 | Director | proposal | Which README commands change: all four, or an added three-layer form? | assumed | An added form or note, so the planning-only and two-layer paths stay right; upgrading keeps "use the layers the project already has". |
| Q5 | Product | proposal | In a tool that cannot start agents, the session is told to run `team-lead`'s steps itself, while the session rules tell a Director to hand work over and a team-lead to ignore them. Which applies? | assumed | The proposal says which rules such a session follows and states what is unproven. If that needs an edit to the rules file (at its 60-line limit, under `.claude/`), ESCALATE. |
| Q6 | Product | roadmap | No roadmap row covers this; R36 is the role agent files. Add one? | non-issue | Closed, answered by the owner 2027-01-02 (Owner decisions): add a row at archive, as the lead recommended. R36 and the order stay as they are. |
| Q7 | Product | proposal | **ESCALATED** (Q2's condition is met): with the pointer the installed three-layer `AGENTS.md` block is 11 lines against a tested limit of 10. Allow it? | non-issue | Closed, answered by the owner 2027-01-02 (Owner decisions): the limit is soft at 10, with up to 12 after a recorded review, and beyond that the owner is asked. Replaces options A to C. |
| Q8 | Product | proposal | Q3, Q4 and Q5 as drafted | assumed | Two lines in the repository's own `AGENTS.md`, outside the markers, with no line for installed projects; one added README command plus short notes; a session that cannot start agents takes each role itself and no rules-file edit is needed (unproven). The proposal states each. |
| Q9 | Product | proposal | The README's "GitHub Copilot" section says Copilot reads the block, which no spec has checked | defer to roadmap | R36, owner: team. Not changed here. |
| Q10 | Architect | proposal | Round 1 review: no blocker in the proposal itself; one change, testable, no principle or strategy conflict. Q7 alone blocks, and it blocks build, not design or specs | non-issue | The design assumes A and says what changes under B. |
| Q11 | Architect | design | Q1: pointer source and import | assumed | A new one-line `layers/director/blocks/AGENTS.md`; the import stays, since a pointer does not load the file (design, Decisions 1 and 2). |
| Q12 | Architect | design | Q5: does it need another sentence or a rules-file edit? | assumed | Neither. The pointer says "not acting as a lead or role" where the proposal suggested "not started as", so it covers a session that takes roles in turn (Decision 4). Unproven in any tool. |
| Q13 | Architect | specs | For Product: the `director-layer` requirement titled "three files and one block line" is now a line in each block; the "Dropping the layer" requirement names only `CLAUDE.md` | assumed | The delta renames and modifies the first, modifies the second, and quotes the new test names. `any-session-rules` needs no delta under A. Purpose is updated at archive. |
| Q14 | Architect | proposal | The README's three-layer command at the current tag installs rules but no pointer | assumed | The README says the pointer comes with the release after v0.1.9 (Decision 6). |
| Q15 | Product | specs | The delta quotes two test names that do not exist yet | assumed | Tasks and build use them: "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line" (rename) and "Director: dropping the layer from a real install leaves both blocks as a plain install's" (new). The delta states the 11-line limit of option A, so it changes if Q7 is answered B. |
| Q16 | Product | specs | The Purpose says one `CLAUDE.md` block line, and the delta format has no place for a Purpose | assumed | Changed at archive: "ships three files and one block line" becomes "ships three files, one `CLAUDE.md` block line and one `AGENTS.md` block line". |
| Q17 | Architect | specs | Round 1 review: no blocker. The delta matches the design, is testable and passes `openspec validate --strict`; test names are Q15's | non-issue | Tasks written (draft). |
| Q18 | Architect | specs | `any-session-rules` says a Copilot session's `AGENTS.md` holds the same rules a Claude Code session gets; with the director layer the session rules are imported in one and only pointed to in the other | non-issue | That scenario is about the delivery block; the gap predates this change, which narrows it. |
| Q19 | Architect | tasks | Written before the test-plan, which comes next from SQE | assumed | SQE checks that each test-plan scenario maps to a task; tasks change if one does not. |
| Q20 | SQE | tasks | Round 1 check: every scenario has a task (1.2, 1.3, 1.4). No blocker | non-issue | Closes Q19. Q15's two names are used as quoted in tasks 1.2 and 1.4. |
| Q21 | SQE | tasks | Task 1.6's three breakages do not make 1.3's assertion or the 1.4 test fail | assumed | The test plan adds a fourth: the pointer line also in the delivery source, with 1.4 asserting the file is no longer named. Engineer follows the test plan. |
| Q22 | SQE | tasks | Task 1.7 names `npm test` but not `npm run team:check`, the profile's other check | assumed | Engineer runs it with 1.7; the test plan lists it. |
| Q23 | Product | specs | Revision for Q7: the block's limit is the block's rule, not the layer's. Where is it stated? | assumed | An added requirement in a new `any-session-rules` delta; `director-layer` refers to it. Supersedes Q13's and Q15's remarks on option A and B. |
| Q24 | Product | tasks | `scripts/block.test.mjs` caps the delivery text at 10, which is the whole block in a plain install, so the soft limit would stay hard there | assumed | That number moves to 12, with the reason beside it, and the installed three-layer test allows 12, not 11. Design (Decision 3, "Under B", Open Questions, Engineering notes), tasks and test plan still say 10 and 11: Architect and SQE revise. |
| Q25 | Architect | specs | Round 2 review of the revised proposal and deltas: no blocker. They match the owner's answer, the proposal's count (11, or 10 without the layer) is what the installer's join gives, and no living spec or project doc states another limit | non-issue | Design and tasks revised. Specs were not edited, so `validate` was not rerun. |
| Q26 | Architect | specs | `any-session-rules` says "the tests hold only its ceiling"; the ceiling's test also carries the rule's words in a comment | assumed | The comment restates the rule and names the spec, which stays its home; no spec edit. |
| Q27 | Architect | tasks | Q24: what do the delivery-source assertions allow? | assumed | 12, through one constant with the rule beside it; the soft limit of 10 is not asserted (design, Decision 3). |
| Q28 | Architect | design | The block line review found one line removable with no information lost: the blank line 2. Cut it? | assumed | Not cut, and the change is not widened: it is layout, saves about one token, and would change every delivery project's block and the approved proposal. Cutting it would put the three-layer block at 10. The owner can ask for it at the checkpoint. 2027-01-02: the lead's default is kept, not an owner decision. The Director told the owner it is being left unless the owner says otherwise; no cut was asked for. |
| Q29 | Architect | test-plan | For SQE: the test plan still says A, 11 and "limit of 10 unchanged", and its "an 11th delivery line" no longer fails anything | assumed | SQE revises to the breakages in task 1.6. |
| Q30 | SQE | tasks | Round 2 check of both deltas: every scenario has a task except `any-session-rules` "A block past the soft limit", checked by reading the notes. No blocker; closes Q29 | assumed | The record it asks for exists ("Block line review"), so no build task is needed; the task group's reviewer reads it and that the delivery source is unchanged (test plan). |
| Q31 | SQE | tasks | Task 1.6's last breakage expects 1.4's "no longer names the file" to fail, but task 1.4 does not ask for that assertion, and its block equality passes that breakage | assumed | Engineer follows the test plan: 1.4 also asserts `AGENTS.md` does not contain `director-session.md`. |
| Q32 | Architect | specs | `openspec/specs/specdonewright-core/spec.md`, "Two layers supply one block", still quotes the renamed test ("... AGENTS.md is as with delivery"), and no delta covers it | assumed | At archive, with Q16, that quoted name becomes "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line". Name only; the requirement does not change. Owner: lead. |

## Block line review

The review `any-session-rules` requires before the block passes 10 lines. Architect, 2027-01-02, each line of
`layers/delivery/blocks/AGENTS.md` for removal or compression without losing valuable information. Read only.

| Line | Holds | Result |
|------|-------|--------|
| 1 | Heading | Keep: it marks whose rules these are inside the project's own `AGENTS.md`. |
| 2 | Blank | Removable, no information lost. Not cut (Q28). |
| 3 | Every change goes through OpenSpec and the team, from any tool | Keep: the rule the rest serves, and the tool-neutral claim. |
| 4 | Run with `team-lead`; `/opsx:*` does not replace it | Keep: both halves are pinned by tests and neither repeats line 3. |
| 5 | A tool that cannot start agents: one role at a time | Keep: the only text such a session gets. |
| 6 | Where the role's skill is; act only as it; record it (line 5 continued) | Keep. Joining 5 and 6 would only make one line of about 225 characters. |
| 7 | Nothing written outside a role; the apprentice | Keep: line 4 says how to run a change, not that nothing is written outside a role. |
| 8 | Chores, and where the rules are | Keep: the only exception, and the only pointer to the rules and profile. |
| 9 | The gate, and do not weaken it | Keep: a guard. |
| 10 | Capturing knowledge at wrap-up | Keep: nothing else loads that rule unasked. |

Result: no cut to information. The pointer makes the installed three-layer block 11 lines, inside the 2 the rule allows
after this review.

## Engineer: task groups 1 and 2

Task 1.6, 2027-01-02: each breakage was a temporary commit on `6f653ea`, then removed with `git reset --keep`; nothing
was pushed. Run: `node --test` on `scripts/block.test.mjs` and `scripts/installed-tree.test.mjs`. "Pointer test" is the
renamed 1.2 test.

| Breakage | Failed | Passed |
|----------|--------|--------|
| Second line in the director source | Pointer test, on equality | All others, size assertions included |
| Director source removed | Pointer test, on equality | All others |
| One delivery line added (installed 12) | Nothing | All |
| Two delivery lines added (installed 13) | Pointer test, on the ceiling (13 lines) | All others, both `block.test.mjs` size assertions included |
| Three delivery lines added (delivery 13, installed 14) | "The block sizes hold to Decision 12", U5, and the pointer test on the ceiling | All others |
| Pointer line also in the delivery source | 1.3's test, the dropping test (both: `AGENTS.md` names the file), and "Every backticked path in the block exists in the delivery install tree" (expected) | All others, the pointer test included |

Task 1.7 on `6f653ea`: `npm test` 497 tests, 495 pass, 0 fail, 2 skipped; `npm run team:check` passed;
`openspec validate cover-other-tools --strict` passed.

Not verified: that any tool loads the block or follows the pointer; the changelog's older-installer message (read in
v0.1.8's `install.mjs`, not run); the new README command (not run).

## Code review: task groups 1 and 2, round 1

Engineer (review), 2027-01-02, on `137b480`. **No blocker and no high-severity finding.** No new question.

- `npm test`: 497 tests, 495 pass, 0 fail, 2 skipped.
- Task 1.6's six breakages rerun in a throwaway clone (`block.test.mjs`, `installed-tree.test.mjs`): same failures and
  passes as recorded above.
- The test names the two deltas quote all exist. `layers/delivery/blocks/` is not in the diff and the block is still the
  10 lines reviewed under "Block line review". No `.claude/` file or production code is in the diff.
- README and CHANGELOG: nothing found untrue; neither claims a tool follows the pointer.
- Older installer, now run: v0.1.7 and v0.1.8 stop with `Two layers both provide blocks/AGENTS.md.` and write nothing;
  v0.1.9 installs this commit. A v0.1.9 three-layer install upgraded to it reports `AGENTS.md: updated`, `CLAUDE.md: unchanged`.
- Not verified: the `npx` form of the README command (a v0.1.9 three-layer install was run with `install.mjs`); that any
  tool loads the block or follows the pointer. `team:check`, `validate` and leak passes were not run in this review.

## Knowledge to promote

Knowledge: none from opening these notes; what was found is about this change, and specs and tests hold it.
Knowledge (Architect, specs review and tasks): none, nothing found beyond what the spec and design hold.
Knowledge (Engineer, groups 1 and 2): none, the tests and specs hold what was found.
Knowledge (Engineer, code review): none, what was checked is recorded above.
Knowledge (Architect, pre-archive review): none, the knowledge pages stay true and the specs hold the rest.

## Pre-archive review

Architect, round 1, 2027-01-02, on `6a9ada1`. **No blocker, nothing escalated, no code task, no doc edit needed.**

- Read against the doc map: README (install commands, director layer, Copilot), `AGENTS.md`, the changelog's
  Unreleased entry and the roadmap's Items hold true. Vision, principles and the two knowledge pages: nothing this
  change makes untrue. The README's "GitHub Copilot" wording stays with R36 (Q9).
- Lines: design says +1 in skills and core; `git diff --numstat 8c706f4 HEAD` shows
  `layers/director/blocks/AGENTS.md` 1/0 and nothing under `.claude/`. Within principle 9.
- One gap for the archive: a living spec no delta covers quotes the old test name (Q32).
- Roadmap edits, for the lead:
  1. Add the row for this change (Q6), state `done`: the director session rules are pointed to from the `AGENTS.md`
     block and the README shows the three-layer command; not released, not run under Copilot. Serves S1, S9; owner
     team. Keep the four idea lines.
  2. R51 says "the 10-line always-loaded block": now a soft limit of 10, up to 12 after a recorded review (Q7).
     Wording only; the item and the order stay.
- Next-up list: six entries, all `next`, so three ready items hold.

## Final check

Architect, round 1, 2027-01-02, on the archive edits. **No blocker, nothing escalated, no new question.**

- The three specs the change touched have Purposes that are still true; the test names they quote in the changed blocks
  exist in `scripts/*.test.mjs` (names searched, tests not run).
- R54, R51, the idea links, the install commands, "Adding the director layer", `AGENTS.md`, the changelog's Unreleased
  entry and the new trials entry: no contradiction found. The README's "GitHub Copilot" wording stays with R36 (Q9).
- Fixed, whitespace only: in `any-session-rules`, a new blank line at the end (`git diff --check`) and the lost blank
  line after the Purpose.
- Knowledge (Architect, final check): none, nothing found beyond what the specs hold.

## Lead notes

- Rated **complex**: it changes what the installer writes (profile, Models): Opus for the Architect's first review and
  design, Sonnet otherwise. Run as a small change (delivery.md). Data and Backend not used (profile).
- The lead commits Product's edits as written (no shell in that role).
- Q7 is escalated; planning goes on, and the run stops before build for the owner.
- Lead fix: tasks 1.6 and 1.7 now carry Q21's fourth breakage and Q22's `team:check`.
- **Stopped 2027-01-02, waiting on Q7.** Planning is complete and `openspec validate --strict` passed at specs. Next,
  once answered: apply groups 1 and 2, review, two leak passes by fresh readers, then stop at the checkpoint before
  merge. Nothing is pushed; no leak pass has run yet. Under B, redo the spec delta, design tests and tasks first.
- Resumed 2027-01-02 (session `c608f7cd-a443-4cf8-a0be-a1b0cffc9fb7`): planning revised for Q7, round 2, no
  blocker. The Architect's design revision was not reviewed again. Lead fix: task 1.4 now asks for Q31's assertion.
- Build done: code review round 1, no blocker. Security skipped (no production code). `team:gate` passed against
  `origin/main` at 97d3112.
- Leak passes, 2027-01-02, before the first push: two fresh readers (private projects; personal data and secrets) read
  the diff, the history with its messages and the branch name at 97d3112. Both clean. This note was added after them;
  the lead read its lines.
- **Checkpoint: stopped before merge.** The Director reads the pull request's diff. Open for the owner there: Q28 (cut
  the block's blank line, making the three-layer block 10 lines; recommendation: leave it) and Q6 (a roadmap row for
  this work at archive; recommendation: add one). Then merge, and archive (phase flow steps 7 to 10).
- 2027-01-02: pull request 69 (the build) was read in full by the Director. On it the gate passed, `npm test` gave 495
  passed, 0 failed, 2 skipped (run by the Director) and the GitHub check passed. **Merged.**
- Usage, second run to the checkpoint (session `c608f7cd-a443-4cf8-a0be-a1b0cffc9fb7`, `team-usage`, tokens summed from
  session records; cost missing, to add). Tokens as in / out / cache read / cache write, all sonnet:
  - main: 38 / 13550 / 1467554 / 95318
  - Product, revision: 10 / 7977 / 104577 / 44760
  - Architect, review and revision: 10 / 12925 / 126733 / 54154
  - SQE, test plan: 10 / 5934 / 103313 / 39114
  - Engineer, build: 38 / 20519 / 1114650 / 85590
  - Engineer, review: 14 / 7300 / 227190 / 49994
  - Leak pass 1: 10 / 1971 / 175070 / 74067
  - Leak pass 2: 10 / 1854 / 187643 / 72641
- Usage, first run (session `d476c501-5531-4706-807d-8edfe732356a`, summed from session records, up to the stop;
  cost missing, to add). Tokens as in / out / cache read / cache write:
  - main (sonnet): 24 / 6212 / 561129 / 48911
  - Product, proposal (sonnet): 14 / 11037 / 205410 / 55065
  - Architect, review and design (opus): 14 / 10957 / 249633 / 63957
  - Product, specs (sonnet): 8 / 4759 / 71860 / 30191
  - Architect, specs review and tasks (sonnet): 20 / 6066 / 261521 / 41684
  - SQE, test plan (sonnet): 10 / 4646 / 92457 / 30163

- Archive, 2027-01-02 (session `04c26210-b0b1-4054-ab7d-0b936901482d`). Main (`a34c764`) merged into the branch, no
  conflict. Phase flow step 8 has no SQE call: there is no living test plan, no help doc, and the test plan marks
  nothing to promote.
- Costs filled (`team-usage`, each session's cost-state): `d476c501` **$1.72**, `c608f7cd` **$2.64**, together $4.36.
  The second session went on past the figures below: its final main-session tokens are 52 / 16892 / 2270485 / 101203.

- Links repointed after `openspec archive`: in `design.md`, `../../../docs/knowledge/headless-claude-lead.md` to
  `../../../../docs/knowledge/headless-claude-lead.md`. None left unresolved.
- Lead fixes after the archive: the `director-layer` Purpose (Q16) and the old test name in `specdonewright-core` (Q32).
  Roadmap: the R54 row (Q6), and R51's wording now says the block's limit is soft (pre-archive review).

- Usage, archive session up to the leak passes (`04c26210-b0b1-4054-ab7d-0b936901482d`; tokens from the session
  records; cost missing, to add). In / out / cache read / cache write, all sonnet:
  - main: 34 / 9570 / 1075415 / 72777
  - Architect, pre-archive review: 12 / 7252 / 172528 / 62286
  - Architect, final check: 16 / 6625 / 298204 / 49533
- Retro, drafted from the records; the owner decides up to three changes. Rounds: proposal 2, specs 2, tasks 2, code 1.
  What slowed it: the block's line cap was held only by a test, so the limit question (Q7) stopped the run once and
  planning was revised. Proposed change: none; R51 already covers naming each cap's reason. Lines added to core skills:
  none. Not checked by anyone: that any tool follows the pointer.

- On the archive commit `88e9c68`: `team:gate` passed against `origin/main`, `team:check` passed, `npm test` 497
  tests, 495 pass, 0 fail, 2 skipped.
- Leak passes, 2027-01-02, before the archive push: two fresh readers (private projects; personal data and secrets) read
  the diff against main, the commit messages and the branch name at `88e9c68`. Both clean. This note was added after
  them; the lead read its lines.
  - Their usage (sonnet, completion-notice totals): 62362 and 42102 tokens.
- **Checkpoint: stopped before the archive merge.** The Director reads the pull request's diff.

## Owner decisions

- 2027-01-02: the installed `AGENTS.md` block is to point to the session rules file, so the Director rules reach tools
  other than Claude Code. Do it now, not parked: the change is small and the owner wants this covered.
- 2027-01-02: the README's copy-paste install commands are to show how to install with the director layer.
- 2027-01-02: SpecDoneWright needs stated guidance for applying a change to both Claude Code and Copilot whenever
  possible. Suggested test, if that simple: where something need not live in `CLAUDE.md`, or is not specific to Claude,
  it goes in `AGENTS.md` or the fitting tool-neutral file.
- 2027-01-02: the `cover-other-tools` proposal is approved.
- 2027-01-02 (Q7): the `AGENTS.md` block's limit follows the same kind of rule as the docs files, so valuable additions
  are not lost to a number: a soft limit; up to 2 lines over it after a review of whether anything can be removed or
  compressed without losing valuable information; if still more is needed, the owner is asked.
- 2027-01-02: unchanged: nothing is claimed as working under Copilot; two leak passes by fresh readers before any push
  or pull request; a checkpoint before each merge, where the Director reads each diff; no tag, no release.
- 2027-01-02 (Q6): add a roadmap row for this change at archive, as the lead recommended.

Usage: recorded (tokens; cost of the two build sessions recorded, the archive session's to add)
Rounds: proposal 2 · design 0 · specs 2 · test-plan 0 · tasks 2
