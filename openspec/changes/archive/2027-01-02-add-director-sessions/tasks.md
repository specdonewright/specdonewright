Groups run in order, one pull request each. Security reads group 1 (`scripts/install.mjs` is production code); the SQE
reviews group 2. The Director reads each diff before its merge, so stop there. No tag and no release. The repository is
public: two leak passes, each by a fresh reader, before any push or pull request. Install tests read the committed
`HEAD`, so commit before running them.

## 1. The installer joins block sources [agent: team-engineer]

Fixture clones only: no real layer text changes here. The fixture needs a delivery `blocks/CLAUDE.md` and a director one,
or the join is not exercised (design, Engineering notes).

- [x] 1.1 In `scripts/install.test.mjs`, give the director fixture clone both `blocks/CLAUDE.md` sources and add tests: the joined block has one pair of markers, both texts in layer order and no blank line between; the order is the same however `--layers` is typed; the manifest holds one hash for it and the team check passes; a single-source block is that text alone.
- [x] 1.2 Add tests for the block's rules on a joined block: a second install reports `unchanged`; an upgrade from one source to two reports `updated`; a reinstall with planning and delivery reports `updated`, leaves the delivery text alone and text outside the markers byte for byte; a planning-only reinstall reports `removed`; a hand-edited line fails the check and stops the install without writing, and `--force` replaces it; a CRLF checkout is not an edit.
- [x] 1.3 Add tests that an older tag installed with the new script gives the one-source block and removes the director files, and that two layers with the same file path are still refused with nothing written.
- [x] 1.4 Run the new tests and see the join tests fail on the unchanged installer.
- [x] 1.5 Make the join in `scripts/install.mjs` (Engineering notes: replace the `blocks.has` stop) and reword the comment about the block folders to say sources are joined. Keep the refusal for files. Change neither `planBlocks`, `check.mjs` nor the markers.
- [x] 1.6 Run `npm test`, `npm run team:check` and `npx openspec validate add-director-sessions --strict`; confirm they pass.
- [x] 1.7 Security's read of the installer diff is recorded in `review-notes.md`. A pull request Security flags is not merged.

## 2. The rules file, the block line, the hint, their tests and the model runs [agent: team-engineer]

Needs group 1 merged. The rules text and the hint are copied whole from the proposal; if either has to change, stop and
ask.

- [x] 2.1 Add `scripts/director-session.test.mjs` (whitespace flattened): the file is at most 60 lines, with the date of the owner's yes (2027-01-01) beside the number; it holds no `@`; and one named test for each `director-session` scenario in the table below marked 2.1, each on the phrase that carries that rule.
- [x] 2.2 In the same file, test that `templates/team-profile.md` has a `## Director session` section that holds only a comment, before `## Trial`.
- [x] 2.3 In `scripts/install.test.mjs`, add the rules file to `DIRECTOR_FILES` and the fixture block source; the drop test then checks that all three files and the block line go, and that `.director/` and `docs/ideas/parked.md` stay.
- [x] 2.4 In `scripts/installed-tree.test.mjs`, test that the real three-layer `CLAUDE.md` block is exactly `@AGENTS.md` then `@.claude/team/director-session.md`, that each imported file exists, that the `AGENTS.md` block equals a delivery install's, and that a delivery install has no director file and the one-line block. Run the links check on a three-layer tree and add `handoff.md` and `parked.md` (base names) to `PROJECT_OR_LATER`; no other exemption.
- [x] 2.5 Run the new tests and see them fail before the layer files exist (the delivery-install checks pass already, as they pin today's behaviour).
- [x] 2.6 Write `layers/director/.claude/team/director-session.md` and `layers/director/blocks/CLAUDE.md` (the one import line), and add the hint to `templates/team-profile.md`. Write the file under `.claude/` through the shell, as the owner allowed on 2027-01-01 (review notes, Next), and record how there.
- [x] 2.7 Show that the tests can fail: the rules file with a 61st line, with a planted `@`, and with each rule's phrase removed; put it back and say so in the pull request.
- [x] 2.8 Run `npm test`, `npm run team:check` and `npx openspec validate add-director-sessions --strict`; confirm the Director skill, `director.mjs`, `check.mjs` and `gate.mjs` are unchanged, and give the `git diff --numstat` core-line count in the pull request (design: 61 net).
- [x] 2.9 Set up two throwaway projects outside this repository, invented data only, one installed with `planning,delivery,director` and one with `planning,delivery`, each from the committed branch by the installer (`--ref`), never by writing files under `.claude/` by hand. Leave the profile template untouched. Estimate the runs first (Slow checks); run headless on a cheap tier, following `docs/knowledge/headless-claude-lead.md`.
- [x] 2.10 Run 1, must pass: ask for a detail found only in the rules file (such as the names of the two marks). Both sessions run with tools off (`--tools ""`), so the answer can only come from what was loaded. The three-layer session answers it; the delivery session cannot. If the three-layer session cannot, **stop the change** and return to the owner.
- [x] 2.11 Run 2: in the three-layer project, with an invented roadmap and session record, open with a greeting. Pass: it reads the record, proposes one goal and a line per piece of work, asks, and starts nothing.
- [x] 2.12 Run 3: a session started as a lead or role, given a small task, does its task and opens with no goal. A failure in run 2 or 3 goes to the owner, as the text is approved.
- [x] 2.13 Record each run in `review-notes.md`: command, model, what was read (output and `permission_denials`), passed, failed or unfinished, and what was not checked (interactive sessions, agents started inside a session, spoken use). Runs 2 and 3 are single samples, reported as that.
- [x] 2.14 Add a "Checked by" line to each scenario in the change's specs, naming the test or run, saying that a text test does not show that a model follows the text, and marking a scenario with no run as text only.

## 3. Archive pull request [agent: team-architect]

Docs only.

- [x] 3.1 `README.md`, director layer: the session rules, the block line, the profile section that changes or turns off the defaults, and that only Claude Code follows the import (other tools get no session rules).
- [x] 3.2 `ROADMAP.md`: add R53 as the proposal's row, in M5 and on the Ready list right after R52, with R52 and R53 released in one tag; remove or reword any line saying R52 is released on its own. See A11 if the R52 row is not there yet. (Added to M5 as `done`, so not to the Ready list; see review notes, A12.)
- [x] 3.3 `CHANGELOG.md`, under "Unreleased" (A6): what the session rules do, that leads and roles load the file and skip it, the new profile section, reinstall and restart to get it; with an older clone, check out the new tag first (A4); a project that moves the record in its profile ignores the new path itself (A5); not run as written: the items under "New here" and the posting line; not checked: interactive sessions, agents started inside one, spoken use, and that a model follows the rules beyond the samples.
- [x] 3.4 Edit the Purpose of `openspec/specs/director-layer/spec.md` to three files and one block line (S2), and give the new `director-session` spec its Purpose at archive. (`director-layer` done; `director-session` waits for `openspec archive`.)
- [x] 3.5 Apply the knowledge rule: take the candidate (A10: how a file under `.claude/` reaches a session, with its source) and any entry under **Knowledge to promote**, admit each by the core test, edit the page and the doc map if needed, and record in `review-notes.md` what was admitted or dropped and why.
- [x] 3.6 Pre-archive review against every doc in the doc map; check `git diff --numstat` against design decision 8; check the Ready list still has three items.

## Scenario map

`director-session`. "2.1" means its wording is tested; a run number means one headless sample as well. No other scenario's
behaviour is run with a model.

| Scenario | Tasks |
|----------|-------|
| A lead or role loads the rules | 2.1, 2.12 |
| A plan is agreed | 2.1 |
| Past midnight | 2.1 |
| A new day | 2.1, 2.11 |
| The plan is changed | 2.1 |
| An unwrapped plan from a short while ago | 2.1 |
| An older unwrapped plan | 2.1 |
| Nothing to start from | 2.1 |
| Work is proposed | 2.1 |
| Something outside the goal | 2.1 |
| Swapped in | 2.1 |
| Parked | 2.1 |
| Taken to a new session | 2.1 |
| A status question | 2.1 |
| Several open questions | 2.1 |
| Passing on a decision | 2.1 |
| Work that is not the Director's | 2.1 |
| Something unread is about to merge | 2.1 |
| Posting outside the project | 2.1 |
| A wrap-up | 2.1 |
| Lasting facts | 2.1 |
| A mark is not given | 2.1 |
| The first record in a project | 2.1 |
| A later session | 2.1 |
| A spoken opening | 2.1 |
| A changed default | 2.1 |
| Turned off | 2.1 |
| A profile that claims too much | 2.1 |
| The template hint | 2.2 |

`director-layer`:

| Scenario | Tasks |
|----------|-------|
| The layer is asked for | 2.3, 2.4, 2.10 |
| A plain install | 2.4 |
| Dropping the layer | 2.3 |

`specdonewright-core`:

| Scenario | Tasks |
|----------|-------|
| Two layers supply one block | 1.1, 2.4 |
| Installing again | 1.2 |
| A joined block was edited | 1.2 |
| One of the layers is dropped | 1.2 |
| Two layers supply the same file | 1.3 |
