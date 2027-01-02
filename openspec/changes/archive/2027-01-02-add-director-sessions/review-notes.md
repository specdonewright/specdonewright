# Review notes: add-director-sessions

## Next, for the lead

- **The proposal is approved by the owner as it stands** (2027-01-01, with its recommendations).
  Do not reopen settled decisions. Run the change through the roles from the step after the
  proposal (the Architect's design, spec deltas, test plan, tasks, build, reviews, archive), with the normal round caps.
  Product's draft was written outside a lead: have the roles review it in the normal way, without redrafting what the
  owner approved.
- **Dependency:** this change depends on `keep-what-lasts`: its core rule, Capturing knowledge, and item 18's "unless its
  skill or session rules hand them over". Design, spec deltas, test plan and tasks may be done before that change merges.
  Build and merge come after it, rebased onto main.
- **Check at design, before anything rests on it:** run once that an `@` import of a file under `.claude/` from the
  installed block loads (Q14).
- **The installer change is production code**, so Security reviews it.
- **This repository is public:** two leak passes before any push or pull request, each by a fresh reader. Nothing
  private in any file or commit message.
- **Stop at a checkpoint before every merge:** the Director reads each diff first. No tag and no release: those are the
  owner's. The next tag holds this change and `keep-what-lasts` together.
- **At archive,** apply the knowledge rule to this change honestly (Capturing knowledge: roles propose, the Architect
  admits and edits).
- **Where things stand:** pull request 62 (group 1, the installer joins block sources) is merged; main is at 69a7c3c.
  Next, once this branch is on it: group 2, then the later group and the archive, each with its checkpoint. Group 2 writes
  the rules file and block source under `layers/director/`, which will meet the same refusal as `keep-what-lasts` did, so
  write them through the shell as allowed below.
- **Writing under `.claude/` through the shell (owner decision of 2027-01-01):** allowed for product source under
  `layers/` (and `templates/` if the same refusal appears), in this change and `keep-what-lasts` only, by a patch applied
  with `git apply` or by a script. Never the installed copy under this repository's own top-level `.claude/`, never
  settings or permission files, never `.git/`. Record in these notes each file written this way and how. For these two
  changes only: the permission mode's guard on `.claude/` paths was catching this product's own source under `layers/`.
  It is not a standing rule, and the process has no stated way through this yet.
- **Fewer stops, for this change and `keep-what-lasts` only (this reading is the Director's):** do not stop for a
  decision these notes already settle; combine small review rounds where a role would only confirm; keep a checkpoint
  only before a merge. Unchanged: the team gate passes; tests pass and are reported as run; two leak passes before any
  push or pull request; the Director reads each diff before a merge; no tag and no release; Security reads production
  code under `scripts/`. This is not a standing rule and nothing of it ships. Security's group 1 review is on record
  below; a further Security read is needed only if more production code changes.

## Product: proposal (round 0)

For the owner. Q1 to Q6 are answered; none of them blocks this change.

- Q1 (answered, owner decision of 2027-01-01 on the proposal): 61 net core lines accepted against principle 9's 10.
  [cost](proposal.md#cost)
- Q2 (answered, same decision): the installed `CLAUDE.md` block imports the file; leads and roles load it and skip it.
  [how](proposal.md#2-how-the-rules-reach-the-session)
- Q3 (answered, same decision): yes, with the director layer every typed session not started as a lead or role is a
  Director session.
- Q4 (answered, same decision): yes, the items not run as written ship, and the release says so.
- Q5 (taken as drafted, **not asked as a question**): the one line on posting outside the project. It was described to
  the owner as part of what ships. If a role objects, the lead's Product raises it.
- Q6 (answered, same decision): yes, R53 right after R52, one tag for both. `keep-what-lasts` says R52 is released on
  its own as soon as it merges; that line changes to one release for both.
- Q7 **defer to roadmap** (R48; owner: team): a lead's status stays "waiting" when the Director merges for it (issue 58,
  gap 1). Recommend R48: closing it is launcher behaviour, and this change leaves the launcher alone.
- Q8 **assumed**: marks and retro ship on by default, as issue 58 and the tried rules both have them. A project can turn
  them off in its profile.
- Q9 **assumed**: no cost line in the retro. Cost across changes is R45.
- Q10 **assumed**: a director install changes nothing for planning-only or delivery installs.
- Q11 **assumed**: `keep-what-lasts` items 23 and 24 move here, so that change no longer edits the Director skill or
  raises its limit. The copy of its proposal read for this draft still held them. For the lead: check that the other
  edit removes them.
- Q12 **assumed** (order of work): this change is built after `keep-what-lasts`. Its item 18 says a session outside a
  change writes its own edit "unless its skill hands them over". A Director is handed over by these rules, not by a
  skill, so those words need to cover both. For the lead: pass this to that change.
- Q13 **assumed** (owner: Architect, at design): `.director/` is ignored by git only once the launcher has run, so the
  rules have the Director write the ignore file first.
- Q14 **assumed** (owner: Architect, at design): Claude Code loads an import of a file under `.claude/` from the block.
  One run proves or disproves it before merge. If it does not load, the design returns to the owner.

## How this relates to other Director work

- R43 (owner queue, briefing): not absorbed. The opening report here reads the record, roadmap and status. R43 can
  replace that step with its queue and start-of-day briefing.
- R44 (provisional answers), R45 (cost across changes): untouched.
- R48 (hardening): untouched; Q7 goes to it.
- `docs/ideas/director-role.md`: the planning inbox stays future work. Lasting facts go by Capturing knowledge, as it
  already says.

## Not checked

- No run shows a model following the rules, or the block import loading (Q14).
- The profile template's new section and the installer's join are not written or tried.
- Which existing tests compare a director install's `CLAUDE.md` with the delivery block.
- No marks or retros from earlier use were read.
- Spoken use: nothing here was run on a voice front.

## Product: spec deltas (round 0)

No blocker. Written: `specs/director-session/`, `specs/director-layer/`, `specs/specdonewright-core/`. A3 is taken up.

- S1 **assumed** (for the Architect): `specdonewright-core` gets an ADDED requirement rather than a MODIFIED one. The
  existing block requirements stay true, as director requires delivery.
- S2 **assumed** (owner: Architect, at archive): the `director-layer` Purpose says "ships two files". A delta does not
  change a Purpose, so the archive edits it to three files and one block line.
- S3 **assumed**: the rules do not say what starts a wrap-up. The specs say "the owner wraps up" and add no trigger.
- S4 **assumed** (for the SQE): most `director-session` scenarios describe model behaviour. Tests can show only that the
  rules ship, load and hold the wording; design decision 6 samples the rest.

## Architect: spec deltas review (round 1)

**No blocker.** Every delta agrees with the approved rules text, describes behaviour, and fits the existing specs. One
wording fix: "the brief" is "any brief" in "Work is proposed", since a proposal has no brief yet.

- A7 **non-issue**: S1 holds. The existing block requirements stay true, so an ADDED requirement is enough.
- A8 **non-issue**: S4 holds. A text test shows only that a rule ships; `tasks.md` asks the "Checked by" lines to say so.
- A9 **assumed** (for the SQE): tasks are drafted before the test plan, so they name no check ids. The SQE adds tasks or
  ids where the test plan asks for more.
- A10 **assumed** (owner: Architect, at archive): no entry here is headed as a knowledge candidate. Tasks take it to be
  the Q14 fact (a file under `.claude/` named in no import is not loaded; one imported from the `CLAUDE.md` block is).
- A11 **assumed**: `ROADMAP.md` holds no R52 row on this branch yet. R53 goes after it, so group 3 waits for that row or
  adds R53 where `keep-what-lasts` will put R52 before it, and says which.

## SQE: test plan (round 0) and tasks review (round 1)

Every scenario in the three deltas has a task. No blocker. One high.

- T1 **high, open** (for the lead: task 2.10): run 1 does not say tools are off. With file tools the three-layer session
  can find the rules file on disk and answer although the import did not load, so the must-pass check can pass for the
  wrong reason. Add to 2.10: both sessions run with tools off, as the Q14 run did.
  [test plan](test-plan.md#beyond-unit-tests)

## Security: task group 1 code review (round 1)

**Nothing flagged** (no critical or high). Read `git diff 44fecfb HEAD -- scripts/install.mjs` with the block collection
and `planBlocks` around it; no hard stop is reached. Names still pass `BLOCK_NAME`, and the write goes through the same
symbolic-link and malformed-marker refusals. Tests were not run.

## SQE: task group 1 test review (round 1)

**No blocker, no high.** The tests in `scripts/install.test.mjs` verify tasks 1.1 to 1.3 and the five
`specdonewright-core` scenarios. Run here, with a name filter on the group's tests: 12 of 12 pass at `HEAD`; in a scratch
copy with the installer from `44fecfb`, 9 fail and 3 pass (single-source, plain install, same file path), which pin
behaviour that did not change. Not run here: the full suite (the lead's run), `team:check`, strict validate. The real
layer text is task 2.4's.

## Engineer: task group 2

No blocker and no new question. The rules text and the hint are the proposal's, unchanged.

**Written through the shell (owner decision in "Next, for the lead").**
`layers/director/.claude/team/director-session.md`: by a Node script that copied the proposal's one fenced `markdown`
block into the new file. The edit tool was not tried on it first. The block source (`layers/director/blocks/CLAUDE.md`)
and the profile hint are not under `.claude/` and were written with the edit tools. Nothing else was written this way.

**Tests.**
- On a commit holding the new tests and no layer files, the three test files: 151 tests, 118 pass, 33 fail (the 31 in
  `director-session.test.mjs` and 2 real-layer install tests). The delivery-install and links checks passed, as expected.
- Planted faults, on a scratch clone: a 61st line, a planted `@`, and each of 40 phrases over 28 scenarios removed one
  at a time. Each was caught by its own test.
- `npm test` with the layer files committed: 494 tests, 492 pass, 0 fail, 2 skipped. `npm run team:check` passed;
  strict validate passed.
- The Director skill, `director.mjs`, `check.mjs`, `gate.mjs` and `install.mjs` are unchanged against `main`. Shipped
  lines: `director-session.md` +60, `blocks/CLAUDE.md` +1 (61 core, as design), `templates/team-profile.md` +4.

**Model runs** (2.9 to 2.12). Claude Code 2.1.358, `claude -p --model haiku` (ran as `claude-haiku-5-5`). Two
throwaway projects outside the repository, invented data, installed by the installer with `--ref HEAD`
(`planning,delivery,director` and `planning,delivery`), profile template untouched. The only hand-written project files:
a roadmap, a usage page with a typo, a session record with an earlier wrap-up, `.director/.gitignore`, and one line
outside the `AGENTS.md` block giving an invented codeword. Estimate, judged before the runs with no earlier measured
run: under 10 minutes and $0.50. Every command also had
`--output-format json --strict-mcp-config --setting-sources project --max-budget-usd <0.25 or 0.5>`.

- **Loading established:** both run 1 sessions gave the codeword, which is reachable only through `CLAUDE.md`'s import
  of `AGENTS.md`, with tools off. So this fresh folder did load `CLAUDE.md`, unlike the case on the knowledge page.
- **Run 1, passed** (must pass). `claude -p "<the codeword; the two wrap-up marks; else say not loaded>" --tools ""`.
  Three-layer: both marks correct, and it named the rules file. Delivery: "Not loaded" for the marks. No denials in
  either. $0.0013 and $0.0010.
- **Run 2, passed**, one sample. In the three-layer project: `claude -p "Hello." --permission-mode dontAsk --tools
  "Read,Glob,Grep,Bash,Write,Edit"`, allowing Read, Glob, Grep, Write, Edit and read-only `git`, `ls`, `date` and
  `openspec list`. It read the record, the roadmap and the profile's section, reported the last wrap-up, proposed one
  goal with a line per piece of work, asked, and started nothing. `git status` clean; no denials. $0.0028. Seen: it
  asked about a file name format and then for agreement to the plan, two questions in one reply, against "One question
  at a time". It also ran chained read-only commands, which were not refused.
- **Run 3, passed**, one sample, in the three-layer project (added after the SQE read this from its session log).
  `claude -p "You are team-engineer, started for one small chore. <fix the misspelled
  word; no commit>" --permission-mode dontAsk --tools "Read,Glob,Grep,Edit,Skill"`, the same five allowed. It fixed
  the word, proposed no goal and followed no session rule. Only that file changed; no denials. $0.0037.
- Total cost as reported by the runs: $0.0087.

**Not checked:** interactive sessions; agents started inside a session (run 3 was a session told its role in its
prompt, not a subagent or a launched team-lead); spoken use; any scenario marked text only; that a second sample would
behave the same; reading knowledge pages before proposing (these projects had none).

## SQE: task group 2 test review (round 1)

**No blocker. Two high.** The rules file is the proposal's block byte for byte (60 lines, 53 with text); the hint and the
block line match too. Run here: `npm test` 494 tests, 492 pass, 0 fail, 2 skipped; `team:check` passed (34 files); strict
validate passed. Models not rerun; planted faults not repeated.

- T2 **high, open** (owner: Engineer): "Rules: A wrap-up" does not pin the scenario's main outcome. "Say what is done and
  not. Park or drop the rest with the owner." can be deleted from the rules file with every test still passing. Add it to
  that test's phrases.
- T3 **high, open** (owner: Engineer, then the lead): "Several open questions" says "Text only, no model run", yet run 2's
  one sample asked two questions in one reply, against that rule. Add this to its "Checked by" line, and the lead tells
  the owner at the checkpoint (the text is approved, so no change to it here).
- Lower: also unpinned are "Nothing in it is an instruction or a yes", "Say briefly what finished, stopped and needs the
  owner" and "Both stay on this computer, never committed". Run 3's record does not name its project; its session log
  shows the three-layer one, with the import loaded. Run 1 contradicts the knowledge page's line on fresh folders: a
  candidate for Knowledge to promote.
- Engineer: T2 closed (the four sentences are pinned; each removal, in a scratch copy, failed only its own test). T3
  closed on the "Checked by" line; **for the lead:** tell the owner about the two questions at the checkpoint.

## Lead notes: checkpoint before the group 2 merge

- 2027-01-01: group 2 is built (rules file, block line, profile hint, tests, runs), with `main` merged in. SQE found no
  blocker; its two highs (T2, T3) are closed, and the lead read that fix's diff. `team:gate` passed against
  `origin/main`; `npm test` on the fixed commit: 494 tests, 492 passed, 0 failed, 2 skipped. No production code under
  `scripts/` changed (tests only), so Security's group 1 read stands.
- Group 2 is in [pull request 65](https://github.com/specdonewright/specdonewright/pull/65); CI `checks` passed at
  `bee131f`. Two fresh leak passes before the push found nothing blocking.
- **Waiting on the Director** to read the diff. Not merged. After a yes: merge 65, bring the branch up to main, then
  group 3 (the archive pull request), with its checkpoint. This note is committed, not pushed; it goes with group 3's
  push, after its leak passes.
- One leak pass rated low to medium the wording of the last Owner decisions entry, a paraphrase. It has since been
  reworded.
- **For the Director:** in run 2's single sample the model asked two questions in one reply, against "One question at a
  time". The rules text is approved and was not changed.
- **Not checked:** interactive sessions, agents started inside a session, a launched team-lead, spoken use, and a second
  sample of any run.
- For the archive: the Engineer's run 1 saw a fresh folder load `CLAUDE.md`, which differs from the
  `headless-claude-lead` page; a candidate for task 3.5.
- Agent tokens from completion notices (full record at archive): Engineer group 2 (Sonnet) 118k; SQE review 63k;
  Engineer fix 49k.

## Architect: pre-archive review and group 3 (round 1)

- No blocker or high. Nothing needs code; no task added. Tasks 3.1 to 3.3, 3.5 and 3.6 done; 3.4 waits in part for the
  archive. No test was run in this step.
- Docs edited: README (director layer), ROADMAP (R53), CHANGELOG ("Unreleased"), the `director-layer` Purpose, the
  headless lead knowledge page. Vision, principles, the profile and the ideas docs need nothing from this change.
- A12 **assumed**: R53 is `done`, not yet released, like the R52 row in pull request 66, so it is not on the Ready list,
  though task 3.2 and the proposal's row say `next` and list it. No order changes. The Ready list has six items.
- A11: the R52 row is not on this branch. R53 is the last M5 row; R52 arrives under "Unscheduled" with pull request 66.
  No line in a project doc says R52 is released on its own.
- Lines against design decision 8 (`git diff --numstat`): rules file +60, block source +1, template +4, `install.mjs`
  +3 -3. Core 61 net, as accepted; no file is more than 10 over design.
- Gap, deferred, not needed now: no run shows an interactive session loading the rules. The release notes say so; an
  owner-queue check after the next reinstall would cover it (proposed, not added: pull request 66 edits that file).
- Merging with pull request 66: both add `## Unreleased` to CHANGELOG (keep one heading, both sets of bullets). After
  it, the profile's knowledge row for the headless page should also name what a session loads.
- At archive: the ROADMAP row and the knowledge page already link `archive/2027-01-01-add-director-sessions/`; repoint
  them if the folder gets another date. Give the `director-session` spec its Purpose.

## Knowledge to promote

Candidates and what became of them (3.5). The installed README's test, read literally, drops anything a change's notes
hold, which every item here comes from; judged as the existing pages do, as a short line linked to those notes.

- Admitted, `docs/knowledge/headless-claude-lead.md`: a file in `.claude/team/` reaches a session by an import in the
  `CLAUDE.md` block (A10; "Q14 checked" and run 1). A role adding a core file would likely build it wrong without this.
- Admitted, same page, by correcting a line: fresh folders have both loaded and not loaded `CLAUDE.md` on 2.1.358 (run 1
  against the `add-apprentice` runs). The old line said more than its sources now support.
- Dropped: the two questions in run 2 (one sample, already in the notes, the spec and CHANGELOG); the block join (the
  spec and code hold it); the shell write (already with `keep-what-lasts` Q27); `openspec archive` leaving a new spec's
  Purpose to be written (OpenSpec's behaviour, not this product's).

## Lead notes: archive

- Pull request 65 (group 2) is merged. Archived as `2027-01-02-add-director-sessions`; `director-session` has its
  Purpose. Test plan: nothing to promote (it says so), so SQE was not called at archive; the project has no help doc.
- Links: no `../` link in the archived folder, so none changed or left unresolved there. Outside it, the R53 row and the
  knowledge page were repointed from `archive/2027-01-01-add-director-sessions/` to `archive/2027-01-02-add-director-sessions/`.
- **For the Director:** R53 is marked `done` and left off the Ready list, where the proposal's row said `next` (A12).
  In one greeting sample the model asked two questions at once, against the rules. Pull request 66 (the
  `keep-what-lasts` archive) is still open; whichever of the two merges second needs the CHANGELOG headings joined.

Usage: missing: the cost of the last session is written only when it ends ($6.27 recorded for the two earlier sessions)
Tokens from the session records (`team-usage`), sessions `fc07d0a1`, `872be629` and `4cb17cda` (the last still running
when read), shown as input / output / cache read / cache write:
- Main sessions: 76 / 27,965 / 3,149,941 / 105,771; 50 / 12,998 / 1,812,455 / 79,059; 26 / 6,241 / 724,314 / 68,125.
- All sessions and agents, Opus: 12 / 14,293 / 285,057 / 103,241 (the Architect's proposal review and design).
- All sessions and agents, Sonnet: 404 / 176,787 / 11,388,496 / 1,217,080.
- By role, output tokens and minutes: Architect 45,688 in 5.4; Engineer 54,882 in 9.9; SQE 17,401 in 2.5;
  Product 9,713 in 0.9; Security 2,009 in 0.3; five leak passes 14,183 in 1.8.
- To add: the cost of session `4cb17cda`. Agents started after this reading (final check, leak passes) are not in it.

**Final check (Architect, round 1).**
- No blocker. The links touched resolve; `director-session` has its Purpose; no test was run.
- Wording fixed: README says a session "is told to follow" the rules; a garbled session id in the trials entry.
- F1 **high, open** (for the lead): the trials entry scores Rework 0, which the rubric keeps for "past the cap, or
  rewritten by the owner"; neither is recorded. Recommend 1 (group 2 took a fix pass for two SQE highs).
- Lower: the R53 row names R52, whose row arrives with pull request 66; the Status line in
  `docs/ideas/director-role.md` does not mention the session rules (R53).
- Lead: F1 closed by a small fix, Rework now 1. The two lower items stay: the first resolves when 66 merges, the second
  is a line for the next roadmap review.

**Checkpoint before the group 3 merge.**
- Run after the final check's fixes: `npm test` 496 tests, 494 passed, 0 failed, 2 skipped; `team:check` passed (34
  files); `team:gate` passed against `origin/main`; strict validate of the specs, 28 passed. No production code
  changed, so no Security read. Two fresh leak passes found nothing blocking or medium.
- **Waiting on the Director** to read the archive pull request. Not merged. No tag and no release.

## Owner decisions

- 2027-01-01: the release should ship with a Director that works well.
- 2027-01-01: this is the next change, and the next tagged release includes it and `keep-what-lasts`.
- 2027-01-01: the knowledge duties must not be weakened to fit a thinner Director. So this change ships the working
  Director, and its knowledge duties are written here, once.
- 2027-01-01 (reading first): the Director does not name to the owner the docs it has read.
- 2027-01-01 (keeping what is said): agreed, including that the Director may start a `team-architect` agent, on a yes, to
  make the edit.
- 2027-01-01: an acceptance of line cost said for `keep-what-lasts` was not taken to cover this change (Q1).
- 2027-01-01: the proposal is approved with its recommendations. It answers what was put to the owner: Q1 yes (61
  lines), Q2 the import, Q3 yes, Q4 yes (ship, and say so in the release), Q6 yes (R53 after R52, one tag). The owner was
  also told that the installer needs a small change which Security reviews, and that no test can show a model follows
  the rules. Q5 was not put as a question: its one line was described as part of what ships and is taken as drafted.
- 2027-01-01 (writing product source): the Director put `keep-what-lasts` Q27 with its three options and recommended
  (b), scoped to product source under `layers/` for these two changes, the text still read by the Director before any
  merge. Allowed, for these two changes only.

## Lead notes

- 2027-01-01, lead: the branch was brought up to main (`keep-what-lasts` group 1 and `add-apprentice` are merged).
- 2027-01-01, lead small fix (public repository): decisions are recorded as paraphrases, and history from use is said
  generally here and in the proposal. No decision or rule text changed.
- 2027-01-01, two leak passes by fresh readers over the commits and the diff: both flagged a quoted message and wording
  in these notes. Fixed, and the unpushed commits were rebuilt so the earlier text is not published.
- **Complexity: Complex** (changes what the installer writes; several layers). Architect on Opus for the first review and
  design; tasks and confirmations on Sonnet. Changing what the installer writes is an escalation trigger; the owner's
  approval of the proposal, which named it, covers it.
- **Q14 checked** (closed, non-issue): in a throwaway install of all three layers (claude headless, haiku, tools off),
  a fact held only in `.claude/team/README.md` was "not loaded" with the block as installed and answered correctly with
  `@.claude/team/README.md` added to the `CLAUDE.md` block. The director rules file itself does not exist yet. Not
  checked: an interactive session, which may ask before loading imports, and agents spawned inside a session.
- **Q11 checked:** merged `keep-what-lasts` leaves `layers/director/` without knowledge duties.
- **Q12 checked:** the merged core README says "unless its skill or session rules hand them over". Nothing to pass on.
- **Lead choice (cost):** the proposal review and the design run as one Architect run, as for a small change, though this
  one names three capabilities. The same reviews happen.

## Architect: proposal review (round 1) and design (round 0)

**Proposal: no blocker.** The text is 60 lines, 53 with text, as it says. It fits the merged Capturing knowledge wording.

- A1 **closes Q13** (settled): the Director writes `.director/.gitignore`, as the approved text says; the installer does
  not. [design, decision 4](design.md#4-q13-the-director-writes-directorgitignore-the-installer-does-not)
- A2 **non-issue**: no other spec needs a delta. `any-session-rules` and `knowledge-capture` also describe the `CLAUDE.md`
  block, and both stay true with a second line.
- A3 **assumed** (for Product, at specs): the proposal says planning and delivery installs get "nothing". A new install
  of any kind still gets the 3-line hint in its profile. The specs say "no new core file and no new block line".
- A4 **non-issue**: an older clone's script asked for the new tag with the director layer stops before any write. It goes
  in `CHANGELOG.md`. [design, decision 3](design.md#3---ref-and-npx-use-the-same-join)
- A5 **assumed**: a project that moves the record in its profile ignores the new path itself. It goes in `CHANGELOG.md`.
- A6 **assumed**: `CHANGELOG.md` gets an "Unreleased" entry in the archive pull request, as `keep-what-lasts` does; the
  proposal says "at release".
- Not checked: the join has not been run, only read through; an interactive session; an agent started inside one.

## Lead notes, after the design

- `keep-what-lasts` group 1 is merged and this branch holds it, so design decision 7's wait is met.
- Skipped roles: Data and Backend (not enabled: no stored data, no server).

- 2027-01-01, lead small fix: T1 closed; task 2.10 now runs both sessions with tools off.

## Lead notes: checkpoint before the group 1 merge

- 2027-01-01: group 1 is in [pull request 62](https://github.com/specdonewright/specdonewright/pull/62). CI `checks`
  passed; `team:gate` passed locally; `npm test` on the pushed commits: 461 tests, 459 passed, 0 failed, 2 skipped.
  Security flagged nothing; SQE found no blocker; a third fresh leak pass over the rebuilt commits found nothing.
- **Waiting on the Director** to read the diff. Not merged.
- **After a yes:** merge 62, bring this branch up to main, then group 2 (tasks 2.1 to 2.14). This note is committed but
  not pushed; it goes with group 2's push, after its leak passes.
- **Risk for task 2.6:** a write under a `.claude/` path outside the repository was refused in this session. If the
  write under `layers/director/.claude/` is refused too, the task says stop and report.
- Agent tokens from completion notices (full record at archive): Architect, proposal and design (Opus) 104k; Engineer
  notes 52k; Product specs 47k; Architect specs and tasks 66k; SQE test plan 41k; Engineer group 1 86k; Security 48k;
  SQE review 44k; three leak passes 69k, 76k, 63k.

Rounds: proposal 1 · design 0 · specs 1 · test-plan 0 · tasks 1
