# Review notes

## Open questions

- Product, proposal r0: do "two crashes of one kind" apply to every run or only agent runs? **assumed** - every run an
  agent or the lead starts; the proposal says so.
- What counts as "one kind"? **assumed** - the same failure class (the SQE failure protocol's flow, machine, app) with
  the same cause; the design pins the wording.
- Does a first crash get one retry? **assumed** - yes, once, alone, as the failure protocol already reruns once.
- How does the lead check a count? **assumed** - against a source the count does not come from (the output, a refusal
  list, environment liveness); the design picks the wording, no new tooling.
- Should R42's status file carry an "unfinished, environment dead" state? **defer to roadmap** - R42, owner: team; note
  it on the row at archive.
- Does the 10-net-line limit fit three files? **assumed** - yes, if one section holds the rule and the two skills only
  point to it; the Architect's design checks it, and asks the owner if not.
- Is the staged owner check a blocker for merge? **non-issue** - it is `[manual: owner]` after merge, unverified until
  run, as R30's is.
- Architect, review round 1 (blockers and high only): **none**. The proposal is clear, in scope, and needs no script, schema or installer change. Medium points noted in the design: pin "same kind" (done, Decision 1); the lead-only check does not cover an agent's own report (Risks).
- Architect: does the 10-net-line limit fit? **resolved** - design Decision 3: +8, +1, +1 = +10, not over.
- Product, specs draft: does `sqe-run-policy` conflict? **non-issue** - no conflict. Its failure protocol (rerun once, alone; second failure a finding; stop on the same failure in two parts) is a different trigger from a crash cap; the SQE pointer adds a reference, not a requirement change. No MODIFIED requirement.
- Product, specs draft: does the "report says what was and was not checked" requirement go beyond the design? **non-issue** - it is the design's own sentence, kept for agents as well as the lead (Decision 1).
- Architect, specs round 2 (blockers and high only): **none**. Every requirement is testable and states behaviour, not the solution; the scenarios match design Decisions 1-4 (wording, pointers, test phrases, staged check). Medium, noted: the "still up" scenario leans on the SQE failure protocol for how failures are counted, which `sqe-run-policy` already holds.

- SQE, test plan round 3 (blockers and high only): **none**. Every scenario has a test phrase or the staged check and a task; design wording keeps every asserted phrase. Medium, noted in the plan: "A count with a second source that agrees" is only partly text-testable.

- Engineer review, PR #35 groups 1-3, round 4 (blockers and high only): **none**. Wording matches design Decision 1 verbatim; every spec requirement is carried; the 7 new tests fail (7 of 7) on `main`'s layers and pass on the branch; net layer lines +10 (delivery.md +9, team-sqe +1, team-lead 0 by rewrap); no added line over 120; one home, skills only point; no clash with Slow checks or Shared machine; nothing sends content outside the project. `npm test` 304 pass, 0 fail, 2 skipped; `team:check` passed. **non-issue**

- Architect, pre-archive review round 5 (blockers and high only): **none**. README, PRINCIPLES, VISION (S4, S5), the Honest results section and both skill pointers agree; no doc contradicts another; no code gap. Knowledge to promote: none. CHANGELOG entry added under Unreleased. Roadmap edits listed for the lead (R29 done; R42 row; ready list). **non-issue**

## Lead notes

- Started 2026-12-23 at the owner's word, run unattended overnight ("Recommended and don't wait for me. I'm going to
  bed"), in the same long session as R41 and R30, with the main session on Opus: two deviations from the profile's
  "Main session" rule. Provisional decisions go to `docs/process/owner-queue.md`.
- Complexity (from the drafted proposal): not Complex. Delivery layer only; no installer, schema or handoff change;
  the open questions are assumed or deferred. Architect on Sonnet; re-rate if design adds a script. Security only if a
  production file changes. Product has no shell: the lead committed its proposal and notes as written.
- The build stopped at +11 net: the design's cut of a second blank line before `## Spikes` did not exist. The lead
  rewrapped the team-lead "Done when" paragraph so its pointer adds no line (3 added, 3 removed): +10 in all, within
  step 11's limit, no owner yes needed. The reviewer confirmed the pointer still only points.
- Skipped roles: Security (no production file changed); phase flow step 8 (no living test plan, no help, no knowledge
  pages, nothing to promote).
- PR #34 (planning artifacts) and PR #35 (groups 1-3) merged after CI `checks` passed.
- The staged owner check ("After merge" in `tasks.md`) is a plain line, not a box; it goes to the owner queue at archive.
- Archive: no `../` links in the change folder, so none repointed and none left unresolved.
- Roadmap: R29 `done`; R42 `next`, with the deferred status-file note on its row; ready list renumbered, R42 first.
- Final check: ROADMAP, CHANGELOG, owner queue, trials log, `delivery.md` and both skill pointers agree; R29 `done`, R42 `next` and the ready list match; links resolve; the spec's TBD Purpose is written. No blockers.

Usage: missing: the main session ran in another project's session folder, so `team-usage` cannot read it; agents'
completion notices give Product 51k (proposal, specs), Architect 74k (review and design, specs review and tasks,
pre-archive) plus the final check, SQE 20k, Engineer 57k (builder and reviewer), all Sonnet, about 202k before the final
check; cost not captured.

## Owner decisions

Rounds: 6
