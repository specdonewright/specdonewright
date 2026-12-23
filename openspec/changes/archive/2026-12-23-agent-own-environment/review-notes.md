# Review notes
Triage values and the round cap: the questions section of `.claude/team/README.md`.

## Open questions

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| 1 | Product | proposal | Is R30 one change or several (own port/device/data, kill by pid, detached long jobs)? | assumed | One change: one short rule in the delivery layer with one staged check. Proposal states it, and says to split the detached-run rule out if design needs a helper script. |
| 2 | Product | proposal | Does the rule need a helper script (detach, free port)? A script in `layers/` changes what the installer writes (owner trigger). | assumed | No script: the rule is written as outcomes, and project specifics go in the project's device-testing doc. Proposal states it. If design disagrees, escalate before building. |
| 3 | Product | proposal | What counts as a "long" job to detach? | assumed | Reuse Slow checks: the profile's long-run limit, else 30 minutes; a server or emulator left running between commands is always detached. No new number. |
| 4 | Product | proposal | How is the exit test (owner holds a port; run outlives an interrupted shell) verified at merge? | non-issue | The roadmap's M4 exit test already names the staged run, and Slow checks and Manual steps already say how it is run and marked (`[manual: owner]`, after merge, unverified at merge). SQE plans it. |
| 5 | Product | proposal | Should the rule be enforced (hook, sandbox, allow-list), not only guidance? | defer to roadmap | Owner: R42 (per-role allow-lists of single commands). Out of scope here. |
| 6 | Product | proposal | Does the Director's launcher in R42 need more than "kill by recorded pid only"? | non-issue | The spike ([2026-12-22-spike-director-launch.md](../../../../docs/planning/2026-12-22-spike-director-launch.md)) already uses recorded pid and `claude stop`; this rule matches it. |
| 7 | Architect | proposal | Review round 1, blockers and high only: none found. The proposal is one change, needs no script, schema or installer change (verified in design), and its staged check is already covered by Slow checks and Manual steps. | non-issue | No blocker or high finding; design written. |
| 8 | Architect | specs | Review round 2, blockers and high only: none found. Specs are testable, describe behaviour, and match design decisions 1 to 4 (one Shared machine section, pointers in engineer and lead skills, staged check after merge). | non-issue | No blocker or high finding; tasks written. |
| 9 | SQE | tasks | Round 3, medium: design decision 3 merges "Never take over..." into the first sentence to fit 5 body lines, which may drop the phrases `data folder` and `real data` that task 1.2 asserts for scenario "A test that writes data". Engineer must keep one of each in the final wording or the test is adjusted to the merged phrase. | assumed | Test plan notes it; no task change. Not a blocker. |
| 10 | Engineer | groups 1-3 (PR 32) | Round 4, blockers and high only: none found. Wording matches design decisions 1 to 3 and each spec scenario; the test fails without the section and passes with it; layer net lines +10 (delivery.md +8, two skills +1 each); added lines at most 120 characters; no rule restated; nothing sends content outside the project. `npm test` 297 pass, 0 fail, 2 skipped; `team:check` passed. | non-issue | No blocker or high finding. |
| 11 | Architect | pre-archive review (round 5) | Blockers and high only: none found. Checked the shipped text against the specs, every doc in the doc map (README architecture, PRINCIPLES 9 and 6, VISION S5, ROADMAP M4 exit test, R30, R29, R42), and the profile. The section is 5 body lines, the net added is +10 (principle 9), no rule is restated in the skills, no script, schema or installer change. Knowledge to promote: none (no knowledge pages). Docs-only: CHANGELOG `## Unreleased` entry added. Roadmap edits for the lead: R30 to `done`; R42 `blocked by R30, R29` to `blocked by R29`; ready list drops item 1 (R30), R29 becomes first, and R29's "after R30" note is dropped. | non-issue | No blocker or high finding. |

## Lead notes

- Started 2026-12-22 at the owner's word, run unattended overnight ("Recommended and don't wait for me. I'm going to
  bed"), in the same long session as R41, with the main session on Opus: two deviations from the profile's "Main
  session" rule. Provisional decisions go to `docs/process/owner-queue.md`.
- The lead confirms Product's rating below (the rating is the lead's). Product has no shell: the lead committed its
  proposal and notes as written.
- Complexity (from the drafted proposal): not Complex. Delivery layer only; no installer, schema or handoff change; open
  questions are all assumed. Architect on Sonnet; re-rate if design adds a script. Security is not called unless a
  production file changes.
- Nothing escalated. The owner asked for the run to go on unattended: questions 1 to 3 would have gone to the owner, and
  are assumed with the recommendation above. None decides the order of work or a proof step.
- Skipped roles: Security (no production file changed); phase flow step 8 (no living test plan, no help, no knowledge
  pages, nothing to promote).
- PR #31 (planning artifacts) and PR #32 (groups 1-3) merged after CI `checks` passed; every review passed first time.
- The staged owner check ("After merge" in `tasks.md`) is a plain line, not a box; it goes to the owner queue at archive.
- Archive: one link repointed, `../../../docs/planning/2026-12-22-spike-director-launch.md` to
  `../../../../docs/planning/2026-12-22-spike-director-launch.md`; none left unresolved.
- Roadmap: R30 `done` (kept as a row, since M4's exit test names it), R42 now `blocked by R29`, ready list renumbered.
- Final check: docs read as a whole (ROADMAP, CHANGELOG, owner queue, team-trials, delivery.md, new spec); no contradiction, links resolve, roadmap state and ready list match. Spec Purpose written (was TBD). Nothing for a decision.

Usage: missing: the main session ran in another project's session folder, so `team-usage` cannot read it; agents'
completion notices give Product 56k (proposal, specs), Architect 81k (review and design, specs review and tasks,
pre-archive) plus the final check, SQE 21k, Engineer 52k (builder and reviewer), all Sonnet, about 210k before the
final check; cost not captured.

## Owner decisions

(None yet.)

Rounds: 6
