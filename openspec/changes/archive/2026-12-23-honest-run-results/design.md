## Context

R29 makes a run's result honest: check the environment is alive before counting failures, stop after two crashes of one
kind, and have the lead trust no count or exit code alone (proposal). Today the SQE failure protocol (rerun once, alone;
a second failure is a finding; stop if the same failure shows in two parts) and Slow checks ("unfinished" is never a
pass) cover part of it, but nothing says "the environment may be what died", nothing caps crashes for non-SQE runs, and
the lead's "check what agents claim" names no source. Constraints: delivery layer only; step 11 allows 10 net lines
added to skills and core files without the owner's yes; R42's headless lead sees only its JSON result and exit code.

## Goals / Non-Goals

**Goals:** one home for the rule, one-line pointers, a key-phrase test, a staged owner check after merge, net +10 or less.

**Non-Goals:** the Director, status files, stall flags (R42); queued escalations (R43); any script, schema or installer
change; enforcement by tooling; cost tracking (R45); how to check an environment (the project's device-testing doc).

## Decisions

**1. One home: a new `## Honest results` section in `layers/delivery/.claude/team/delivery.md`**, after Shared machine
(it sits beside R30's rule and uses the same "Specifics: device-testing doc" hand-off). Skills point to it and do not
restate it (README, "One home per fact"). Rejected: the rule in the SQE failure protocol (the lead's check and the
any-run crash cap are not SQE's, and the proposal wants one home); a bullet in Slow checks (that section is about
after-merge runs; this holds for every run); the README (planning installs it without delivery).

Wording, final (wrapped at 120; held to 6 body lines):

> ## Honest results
>
> When a run's checks fail, first ask whether what they ran against is still up. If not, report the run unfinished with
> no pass or fail counts, and say what stopped. Any run, an agent's or the lead's, may retry a crash once, alone; a
> second crash of the same kind (same class and cause) ends it, unfinished, the kind named. Before the lead calls a run
> passed or clean, it checks something the count or exit code does not come from: the output, the refusal list
> (`permission_denials` in a headless session), whether the environment is up. Exit 0 or 0 failures is never enough. A
> report says what was and was not checked; unfinished is never a pass. Method: the project's device-testing doc.
>

"Same kind" is pinned as same class (flow, machine, app, from the failure protocol) and same cause. The wording says
"the lead" for the check because only the lead reports a run to the owner; an agent's own report still says what was and
was not checked. `permission_denials` is named as the one example because R42 relies on it; no tooling is added.

**2. Pointers, one line each.**
- `team-lead`, "Done when": extend "Check what agents claim where you can" with "(as `delivery.md`'s Honest results
  says: look past a count or an exit code)". +1 line.
- `team-sqe`, Failure protocol: add "Check the environment is up first, and stop after two crashes of one kind, as
  Honest results says." Nothing cut: "Stop the run if the same failure shows in two parts" is a different trigger (one
  failure in two parts, not a crash) and stays. +1 line.
- Slow checks in `delivery.md`: no change; it already says an unfinished run is never a pass, and the new section does
  not contradict it. A pointer would restate.

**3. Line count (step 11).** `delivery.md`: heading, blank, 6 body lines, blank = 9 added, and one of the two blank
lines now before `## Spikes` is cut, so **+8**. `team-lead` **+1**, `team-sqe` **+1**, no other file. **Net +10, not over
the limit.** The Engineer reports the final count; above 10 goes to the owner for a yes before merge. Nothing is obsolete
to cut beyond the stray blank line.

**4. Verification.** New `scripts/honest-run-results.test.mjs`, modelled on `scripts/own-environment.test.mjs` (a test
file only; no script, schema or installer change). It asserts: exactly one `## Honest results` after `## Shared
machine`; the section holds the key phrases `still up`, `no pass or fail counts`, `second crash of the same kind`,
`permission_denials`, `Exit 0 or 0 failures is never enough`, `unfinished is never a pass`, `device-testing`; the
lead and SQE skills contain `Honest results` and do not contain `permission_denials` or `second crash` (no restating).
The existing own-environment test is unaffected (SQE must lack "Shared machine"; the new line says "Honest results").
Staged check: one task, a plain line `[manual: owner]` after merge: stop the test environment mid-run and see the run
reported unfinished with no counts; cause two like crashes and see it stop. Unverified at merge, never passing, until
run; the lead lists it in the after-merge file as Slow checks says.

**5. Specs.** New capability `honest-run-results` only (Product writes it from the four outcomes). No existing spec is
modified: `own-environment` and `sqe-run-policy` keep their requirements; the SQE pointer adds a reference, not a
requirement change. Product should check `sqe-run-policy`'s wording on the failure protocol does not conflict; if it
does, that is a Product finding for the specs round.

**6. No script, schema or installer change.** Confirmed: three markdown files and one new test. The installer copies
layer files as they stand, so no file-list change. Not a security change (no production file touched).

## Risks / Trade-offs

- The section is dense (six lines, four outcomes) → each outcome is one sentence and the test pins its key phrase.
- Guidance, not enforcement: an agent may skip the check → accepted, as R30; R42 may add tooling.
- "The lead checks" does not cover an agent that reports its own run → its report must still say what was and was not
  checked, which the section says.
- Net +10 leaves no room for a fix to add a line → the Engineer trims wording, not a rule, or asks the owner.

## Migration Plan

Merge to `main`; installed projects get it on the owner's next tag and reinstall. Rollback: revert the commit.

## Open Questions

None blocking. R42's status file may need an "unfinished, environment dead" state: deferred to R42, noted on its row at
archive (review-notes).
