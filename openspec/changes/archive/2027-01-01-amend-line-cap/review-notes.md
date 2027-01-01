# Review notes: amend-line-cap

## Next, for the lead (Product, 2027-01-01)

- **The owner has asked for this change to be archived now.** Every task is ticked.
- **Product's reading of these notes: no owner question blocks the archive.** Each entry that looks open has a later
  answer or was closed: Q8 and Q10 "Approve all 3"; Q12 and Q15 (with Q17 and Q19) "Amendment looks good." **Q13 has no
  owner answer by name:** Product closed it as a non-issue after the scope was narrowed. Tell the Director so at your
  checkpoint. Check this reading against the notes before relying on it; if you find a question truly open, stop with
  the exact question.
- **Run the archive steps only**, the delivery layer's phase flow from the pre-archive review on: the Architect's
  pre-archive review, the SQE's living test plan, `openspec archive`, links repointed, the usage line and the trials
  entry the gate needs, the final check that gives each new spec its Purpose, the retro.
- **Also in this pull request:** the principle 9 sentence in `docs/PRINCIPLES.md` (design decision 4) and roadmap row
  R50. Its `CHANGELOG.md` entry is owed at the next release (Q18): say so in your report.
- **This repository is public:** two leak passes before any push or pull request, each by a fresh reader.
- **Stop at a checkpoint before merging:** the Director reads the diff first. No tag and no release: those are the
  owner's.
- A conflict on a shared file (roadmap, changelog, trials log) at merge time is resolved by rebasing onto main, never
  by force.

## Product: proposal (round 0)

- Q1 **decided** (c), see Owner decisions: how wide is the rule? (a) the line cap only; (b) every limit; (c) every limit and process rule, with the firm list held. Recommend (c): the owner's words are "a process or rule". [proposal](proposal.md#what-changes)
- Q2 **decided** (as drafted), see Owner decisions: approve the principle 9 addition and the core README text as drafted in the proposal? Options: as drafted; principle only; reword. Recommend as drafted.
- Q3 **decided** (yes to both), see Owner decisions: add R50 to M4, shipping with R33, and R51 as unscheduled `later`? Recommend yes to both. [rows](proposal.md#roadmap-rows)
- Q4 (assumed): the lead decides only where a profile says so; no profile does today, and principle 9's line cap stays the owner's yes.
- Q5 (assumed): a role does not halt the change; it flags, other work goes on, and nothing over a limit merges without the yes.
- Q6 (defer to roadmap, R51; owner: lead): the look back at earlier changes is a read, not part of this change.

## Product: proposal (round 1) and specs (round 0)

- Done: Q1 to Q3 applied as decided; both restorations added to the [proposal](proposal.md#what-changes); R50 and R51
  added to `ROADMAP.md`; specs [limit-flags](specs/limit-flags/spec.md) and
  [director-launch](specs/director-launch/spec.md).
- Restorations: the launch warning was required by no spec, so `director-launch` gets one ADDED requirement; the
  shared-machine phrase is already required by `own-environment`, so it needs no delta, only the text and a test.
- Q7 (assumed; Architect checks at design): the restored warning is written whole. The Director skill is at 30 lines, the
  cap its tests hold, so it may need a 31st. If it does, and no rewrap with nothing lost avoids it, the lead asks the
  owner before the test's number changes.
- Q8 **ESCALATED** (blocks this change; only the drafted text's wording): the approved README section's firm list leaves
  out "who approves what" and "changed only as its own change", both in the proposal and `limit-flags`. Options: (a) end
  the section "This does not open the gate, the checks, safety, credentials, what may be made public or who approves
  what: those hold, and changing one is the owner's call, in a change of its own."; (b) keep it as drafted and cut the
  two points from the spec. Recommend (a), about one line more.
- Q9 (assumed): a refused flag leaves required work that cannot fit reported as not done, never weakened; only the owner
  changes what is required.
- Specs round 1: Q11 fixed as given, in the [limit-flags](specs/limit-flags/spec.md) firm-rules requirement and "A firm rule in the way"; Q8 and Q10 untouched.

## Architect: proposal and specs (round 1)

- Q11 **blocks this change** (blocker; owner: Product): `limit-flags` contradicts itself. A cap held in a test is a
  limit that may be excepted, but "A firm rule in the way" says a check that would fail unless loosened holds and no
  exception is asked, which is every test-held cap. Fix: in that requirement and scenario, after "passing checks" /
  "the gate or a check", add "(a test that only holds a cap is a limit here, not a check)".
- Q10 **ESCALATED** (blocker, blocks this change; owner decides, ask with Q8): the approved section, under Q8 (a) or
  (b), does not state these requirements: trimming first, a limit that names its outcome, other work going on, a
  refusal reported as not done, an owner-named limit, a test-held cap. Without the last, "the checks ... hold" reads
  as forbidding any exception to a test-held cap. Options: (a) add the sentences in [design](design.md#decisions)
  decision 1: core files +13 net, 3 over principle 9's 10; (b) add only the test-cap sentence and Product cuts the
  other requirements; (c) add nothing and Product cuts them all. Recommend (a): the lines are the rule stated whole.
- Q8 (high, supports (a)): under (b) a role could flag an approval or review rule as a "process rule" and, where a
  profile lets the lead decide, have it waived. (a)'s closing sentence shuts that. No other wording found that reads
  as leave to argue past the gate, apart from Q10's test-cap gap.
- "Required work": clear enough to act on; undefined, so a role calling a behaviour optional is for review to catch.
- Director restore (Q7): fits in 30 lines by rewrap with no word lost, but the launch command then breaks between
  `node` and its path; a 31st line would keep it whole. Flag for the owner, not requested ([design](design.md#decisions)).
- No findings on `director-launch`.

## Engineer: groups 1 and 2 (round 0)

- Done: tasks 1.1 to 2.5. `scripts/limit-flags.test.mjs` adds three tests, all three failing before any layer edit
  (commit 2d7b5bc), all passing after; the design's texts are in whole, the README section as the Q10 variant.
- Cap changed by the owner's yes (Q8, Q10 and the Director line, 2026-12-28): the Director skill's 30 lines is now 31.
  Two tests in `scripts/director.test.mjs` hold that one cap, not one, so both numbers changed, with the first test's
  name and a comment giving the reason. No other existing test changed. Tasks 1.4 and 2.3 and design decisions 2 and 5
  still say 30 lines; the owner decision supersedes them.
- Net in skills and core files: README +12, `delivery.md` +1, Director skill +1 (the 31st line): **14**.
- Q12 **ESCALATED** (before merge; build not held): the owner was given "13 net lines" and, separately, the 31st line;
  13 counted the Director skill at 0, so together they are 14. Options: (a) confirm 14; (b) keep 13 by cutting a line
  elsewhere. Recommend (a): (b) means shortening required text.
- Checks: `npm test` 391 pass, 0 fail, 2 skipped; `team:check` passed; `openspec validate --strict` valid. `team:gate`
  fails on the missing `test-plan.md` (SQE's delta, not an Engineer task).

## Product: revise after owner decisions

Recorded by the lead from Product's report; Product edited only the proposal, since an engineer was writing here.

- Done: Q8 (a), Q10 (a) and the Director's 31st line written into the [proposal](proposal.md) as decided, with the final
  README text, size and what the extra lines buy. Specs unchanged: both agree with the final text.
- Q12 (Product and the Engineer both raised it): skills and core files total 14 net lines, not the 13 put to the
  owner, because the approved 31st Director line adds 1. **Told to the owner by the lead on 2026-12-28** as a corrected
  total of parts each approved by name; the owner's word on it is recorded under Owner decisions when given.
- For the Architect: design.md still shows Q8 and Q10 open, the Director at 30 lines and no existing test changed.

## SQE: test plan and checks (round 0)

- Done: [test-plan.md](test-plan.md), **written after the build, not before it**; "Checked by" lines in both spec
  deltas; tasks and built checks reviewed. Every scenario has a text check and a task. No check shows a role following
  the rule, and no run that could show it exists yet.
- Text: the section in the README, design decision 1 (Q10 variant), the proposal's quote and the test's string are the
  same, character for character once line wrapping is flattened (1037 characters).
- Tests: all three fail against `main`'s layers; six single edits (dropped or added qualifiers) each fail them. The
  cap is 30 to 31 in both tests that hold it; nothing else in an existing test is loosened.
- Q13 **ESCALATED** (high; blocks this change before archive, not the built text; owner decides): `limit-flags` says
  "what is required changes only by the owner's decision", and no shipped word says it. Options: (a) add "; only the
  owner changes what is required" after "report it as not done", with the test's string, design and proposal; (b) cut
  the clause from the spec. Recommend (a): (b) drops a requirement to fit approved text, and Q9 assumed it.
- Q14 (assumed): "does not launch" (`director-launch`), "no role asks for an exception inside the change" and "raises
  it as a change of its own" are implied by the shipped words, not stated. Read as covered.
- Q12 still open: no word from the owner on 14 net lines is recorded under Owner decisions.
- For the Architect (stale, not a blocker): tasks.md still says apply waits for Q8 and Q10, task 2.3 (ticked) says 30
  lines and not to touch the test's number, and the scenario map says "Q10"; design.md as noted above.
- Before merge: `main` has moved (`add-apprentice`). A trial merge has no conflicts and `npm test` passes on it (406
  pass, 0 fail, 2 skipped).

## Product: revise after the owner's scope decision

- Done: [proposal](proposal.md#what-changes) and [limit-flags](specs/limit-flags/spec.md) narrowed to limits on written
  text; security named firm. `director-launch` unchanged (no conflict). Requirements retitled. Scenario "A limit that
  already says what happens" removed, with its README clause: its examples were flow rules, and on the page limit ("may
  not grow") it would let value be dropped with no flag. "A firm rule in the way" replaced by "The gate, a review or a
  round cap in the way". The "a change of its own" sentence is gone: it was a rule about the flow.
- Q13 (non-issue): the clause is dropped, no words added. The firm list does not say it ("approvals" is not
  requirements), but none is needed: "never weaken, cut or blur ... to fit" binds every role, the lead too, and on a
  refusal the only outcome left is "report it as not done". The owner's own say over what is required needs no rule.
- Q14, as it touches "raises it as a change of its own": moot, the words are gone.
- Q15 **blocks this change** (before merge, not the revision; owner): the README section is new wording the owner has
  not seen. Show it with the confirmed line figure (Q12). Recommend yes: it is the scope the owner confirmed.
- Q16 (assumed): a cap on code, such as the gate's 320 lines, is not a limit on written text, so it stays firm.
- For the Architect: put the [proposal](proposal.md#what-changes)'s section text into design decision 1 in place of the
  Q8/Q10 text and drop the variants; confirm 9 text lines (12 with heading and spacing) and net 14; fix the 30-line and
  "waits for Q8, Q10" text in design and tasks; update the scenario map.
- For the Engineer: replace the README section under `layers/planning/` with that text; update the test's expected
  string (and its name if wanted, then the "Checked by" lines). Principle 9's sentence and the restorations are unchanged.
- For the SQE: test-plan rows follow the removed, added and retitled items.
- For the lead: `ROADMAP.md` R50 still says "process rule"; the narrowed wording is under the proposal's Roadmap rows.
  Not edited here (outside the change folder).

## Architect: revise after the scope decision

- Done: [design](design.md#decisions) decision 1 holds the proposal's section, variants and stale lines gone;
  [tasks](tasks.md) groups 3 (Engineer) and 4 (SQE), scenario map updated; the proposal's size lines confirmed.
- Lines (counted): core README +12 (9 of text), `delivery.md` +1, Director skill +1: **14** against `origin/main`, 4
  over principle 9. Q12's figure is unchanged.
- Q16 (decided): a cap on code, the gate's 320 lines, is not a limit on written text, so it stays firm ("doc edits, not
  development flow").
- Firm list against `docs/PRINCIPLES.md` and the core README's escalation list: no contradiction; "A limit that names
  the owner stays the owner's" keeps principle 9's yes with the owner, and "A page over the limit may not grow" holds
  until a yes.

## Engineer: group 3 (round 0)

- Done: tasks 3.1 to 3.6. The README section is design decision 1's, word for word; R50 carries the narrowed wording.
- Fail first: with the new heading and string against the old section, the section test failed with `README.md needs
  exactly one "## Limits on written text serve the team"` (0 !== 1); the other two tests passed.
- Same text once flattened (984 characters): README, the test's string, design decision 1, the proposal's quote.
- "Checked by": every line in both spec deltas (14 and 2) names a test that exists under that name; none changed.
- Lines against `origin/main` (bc24303): README +12 -0, `delivery.md` +5 -4, Director skill +2 -1: net **14**, as
  design decision 5.
- Checks: `npm test` 406 pass, 0 fail, 2 skipped; `team:check` passed (34 files); `team:gate origin/main` passed.
- Q17 (assumed; for the owner with Q15, not changed): "Refused, do not reword it to fit" can read as if the role is
  what is refused. "If refused, ..." would say it; the wording is the owner's.
- Now stale, not edited: the proposal's "R50's wording still says "process rule"" (the row is narrowed); `test-plan.md`
  is group 4's.

## SQE: group 4 (round 0)

- Done: tasks 4.1 and 4.2. [test-plan.md](test-plan.md) has one row for each of the 16 scenarios; every one is a string
  check of an instruction to a model: written, not shown followed. The "Checked by" lines name tests that exist.
- Seen failing on the narrowed text (scratch copy outside the worktree): control passes 3 of 3; the section test fails
  with the scope sentence, "security" or the "report it as not done" sentence dropped, a qualifier dropped, a loophole
  added, the firm list shortened or the heading renamed; the other two tests fail for their own mutations; all three
  fail on `origin/main`'s layer files.
- Told to the user: the proposal's quote and size (12 README lines, 9 of text; net 14) match what is built. One stale
  sentence, under Roadmap rows: R50's wording "still says "process rule"" (the row is narrowed). Product, before archive.
- Q18 (for the lead; assumed, follows the design): `CHANGELOG.md` has no "Unreleased" entry for this change; design and
  tasks leave it to release. `add-apprentice` wrote its entry under "Unreleased" inside the change, so if the release
  is not written from this folder, the entry can be missed.
- Q19 (assumed; low, for the owner with Q15, not changed): "an exception covers that case only", but a number raised in a
  test stays raised, so later text in that file can use the room without a flag (the Director skill's 31). The spec's
  "the limit itself SHALL stay as it was for other work" reads against that.
- Not checked: any role following the rule; `origin/main` was not fetched, so "merged" means the local ref.

## Architect: pre-archive review

- Compared specs, design, tasks and the merged code with the doc map: no gap needs code, no new tasks, no contradiction
  between the new section, principle 9, `delivery.md` step 11 and the core README.
- Fixed: principle 9 as design decision 4 (`git diff --numstat` is the check of its +2); stale lines on Q12 and Q15 in
  design (Open Questions, decision 5), tasks (header) and proposal (What Changes).
- The proposal's stale R50 sentence is already gone. `ROADMAP.md` R50 matches the proposal's wording; state `next` is
  right until merge.
- Lines: README +12, `delivery.md` +1, Director skill +1, as the design says; no growth over it. The total, 14, is over
  principle 9's 10 with the owner's yes (Q12).
- Roadmap edits: R50 to `done` after merge (lead). No order change; the Ready list keeps more than three items.
- Knowledge to promote: nothing passes the test; the lesson and its evidence are already in this change and R51.
- No question logged, nothing escalated.

## Lead notes

Seeded by the lead before the first step, 2026-12-28.

- **Not yet a roadmap row:** the owner asked for this directly; Product proposes the row with the proposal.
- **What prompted it:** in the change `add-apprentice`, roles reworded a skill to fit the line limit until a required
  behaviour was stated less clearly, and reported it as wording only. The lead had briefed the limit as a hard wall.
  The cap on the always-loaded block (10 lines) and on the gate (320 lines) live only in tests and shaped that design
  too.
- **Size:** principle 9 applies to this change as well. If the amendment needs more lines than the cap, say so and
  say what they buy; do not shorten it to fit.
- No role pushes; the lead pushes after the owner's yes.

- **The look back (a read of the project's history by the lead's agent, 2026-12-28; the lead checked both against the
  files).** Two required behaviours were weakened at exactly a line limit, with the owner not asked:
  1. `layers/director/.claude/skills/team-director/SKILL.md`: "before launching, confirm branch protection covers all
     branches" became "confirm branch protection first". The owner's decision was all branches; the test asserts only
     the words "branch protection".
  2. `layers/delivery/.claude/team/delivery.md`, the shared-machine rule: the design's "Never take over what the human
     is using" is not in the shipped text; `openspec/specs/own-environment/spec.md` still requires it, and no test
     checks the phrase.
  Doubtful smaller cases from the same read (the Director skill's other shortenings, the dropped `killall` and `pgrep`
  names) are for R51, not this change.

Archive session, 2027-01-01.

- Open questions, checked against these notes: none blocks. Q13 has no owner answer by name: its clause, "what is
  required changes only by the owner's decision", was removed from the spec at the narrowing, and the owner then
  approved the section's words. The archived spec does not contain it.
- Step 8: no living test plan or help doc exists, so the SQE was not called; `test-plan.md` already says nothing is
  promoted.
- Links repointed by hand (no profile command): `proposal.md`, `../../../ROADMAP.md` to `../../../../ROADMAP.md`. None
  left unresolved.
- `CHANGELOG.md`: this change's entry is owed at the next release (Q18). R50 to `done` after the merge.

Usage: missing: the dollar cost is written when the session ends, and the earlier sessions' records are not in this
project's folder.

- Archive session `64471b45-221e-4cc2-88e0-2d0b4ad494f1` (source: session records, up to the Architect's review):
  main, `claude-sonnet-5-6`, in 26, out 7,885, cache read 806,034, cache write 70,012, 13 messages; Architect
  (pre-archive review, 0.8 min), `claude-sonnet-5-6`, in 12, out 7,714, cache read 197,929, cache write 57,662.
  Cost: missing, to add. Final check (0.7 min), `claude-sonnet-5-6`, in 14, out 6,157, cache read 166,697, cache
  write 36,417. Main session up to the final check: in 36, out 12,281, cache read 1,242,617, cache write 77,632, 18
  messages (replaces the main figure above).
- Final check (fresh Architect): passed after two docs fixes: the Purpose of `limit-flags`, and one link anchor in these
  notes (`#roadmap-rows-proposed` to `#roadmap-rows`). `openspec validate --specs --strict` 26 of 26, as it reported.
- Leak passes (two fresh readers, before the push): nothing private or secret; the lead trimmed two lines of the note
  above that were about running the session, and squashed the unpushed commits so the old lines are not published.
- Checkpoint: pull request #59 is open and not merged; it waits for the diff to be read. After the merge: R50 to
  `done`.
- R50's row ships it in the M4 release (R33); the owner said it follows in the next release. The two agree unless a
  release is tagged before M4's.

Retro (draft; the owner decides up to three changes).

- Data: rounds at most 1 on any artifact; one rework, from the scope decision after the build; 14 net lines against
  principle 9's 10, approved. Tokens and timings for the earlier sessions are not available.
- What slowed it: the scope was approved wide and narrowed after the build.
- Proposed changes: (1) when a scope question is put to the owner, show one example of what each option would newly
  allow; (2) record each session's usage before it ends, so a later session is not needed to find it.
- This change alters how work is run. Baseline: a look back found two required behaviours weakened to fit a limit with
  the owner not asked. Judge: after three changes run on a reinstalled team. Reopen if one text is found weakened to fit
  with no flag, or if flags that change nothing reach the owner more than once a change.
- Escapes: none so far (no check was dropped or moved).

## Owner decisions

- 2026-12-28: "process for the sake of process is bad. Process serves the team - it is ok to challange a process or
  rule if it is blocking something actually valuable. Though it should be flagged." On a line limit that had weakened
  a skill's wording: "If adding more lines adds value, then do it."
- 2026-12-28: the amendment to principle 9 (a role that hits the cap flags what the cap costs, and does not weaken the
  work to fit) goes in the next release, with `add-apprentice`. A look back at earlier changes is wanted too.
- 2026-12-28 (Q1, Q2, Q3 and the look back): "agree with recomendations. for principle 9 and lookback findings". As
  the lead put them: Q1 (c), the rule covers every limit and process rule, the firm list held; Q2, the principle 9
  sentence and the README section as drafted; Q3, R50 in the next release and R51 unscheduled; and this change also
  restores the two sentences a look back found weakened on `main`, each with a test of its phrase.
- 2026-12-28 (Q8, Q10 and the Director skill's line): "Approve all 3". As the lead put them: Q8 (a), the longer
  closing sentence; Q10 (a), the sentences in design decision 1 are added, taking skills and core files to 13 net
  lines, 3 over principle 9's 10; and a 31st line on the Director skill, so the launch command stays whole on one
  line, with its test's number raised to 31.
- 2026-12-28 (the second engineer's finding that the firm list left out security): "Agreed. Security stays firm."
- 2026-12-28 (scope, said with it): "It may make more sense to apply the process rule to doc edits. Not development
  flow". The lead reads this as a narrowing of Q1: the rule covers limits on written text, not the rules of the
  development flow. **Asked back to the owner to confirm before any text changes**; Q12 (14 lines) and Q13 wait on it.
- 2026-12-28 (scope): asked "Is this the right reading of your comment: the amendment's rule covers limits on written
  text only (line caps on skills, core files and docs), and does not apply to the development flow (gate, reviews,
  round caps, approvals)?", the owner said: "Agreed with recommendations". The rule is narrowed to limits on written
  text; the development flow stays firm, and security stays firm as decided before.
- 2026-12-28 (release): the apprentice is released now; this amendment follows in the next release.
- 2026-12-28 (Q12, Q15, Q17, Q19): shown the new section's words, the figure of 14 net lines against principle 9's
  10, the reword "If refused, do not reword it to fit", and that a cap raised in a test stays raised, the owner said:
  "Amendment looks good." The lead made the one-word reword (Q17) in the README section, the test string, the design,
  the proposal and the test plan, and dropped the proposal's stale clause on R50; a lead's fix, noted here.

Rounds: proposal 1 · design 0 · specs 1 · test-plan 0 · tasks 1
