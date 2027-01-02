# Owner queue

What the owner would have been asked, with a provisional answer so work continues; reviewed in one sitting. Answered
entries move to the change or doc they affect and are deleted here.

## Decisions taken provisionally

None waiting; open owner questions are in the [roadmap](../../ROADMAP.md#open-for-the-owner).

## Manual steps waiting

- one-home-for-ideas (R55) watch: in the first real Director session on a release that holds it, report whether the
  question on something outside the goal offers all three choices (swap in, roadmap idea, next roadmap item) and whether a
  left-over held item is finished before new work. Reword the rules only if either fails on the model in use
  ([notes](../../openspec/changes/archive/2027-01-02-one-home-for-ideas/review-notes.md), Q24). Does not block anything.
- add-apprentice (R49) trial (check M, "The owner's trial" in its `test-plan.md`): after the next reinstall, run one
  real task under `/team-apprentice` on Sonnet or better and report its seven checks, among them that the permission
  prompt appears and that allowing it starts the agent. Unverified until run; does not block the archive.
- knowledge-capture task 2.5 (check M1 in its `test-plan.md`): after the next reinstall, check that a session offers
  capture at wrap-up, says nothing when nothing passes (once the installed release holds R52: says `Knowledge: none,
  <why>` and asks nothing), and offers nothing at a bare session end. Report pass or fail for each. Does not block
  anything.
- agent-own-environment (R30) after-merge check (its `tasks.md`, "After merge"; scenarios The staged run and At merge
  in its `test-plan.md`): hold a port yourself (for example `python3 -m http.server <port>`), have an agent start a
  server, and report which port it used or that it stopped, and whether your process survived; then have a lead start a
  run detached, interrupt the lead's shell, and report whether the run kept going and the lead resumed from the pid and
  log. Needs the next reinstall. Unverified until run; does not block R29 or R42.
- honest-run-results (R29) after-merge check (its `tasks.md`, "After merge"; its `test-plan.md`): during an agent's
  test run, stop what it runs against and report whether the run said unfinished with no pass or fail counts; then cause
  the same crash twice and report whether the run stopped after the second, naming the kind. Needs the next reinstall.
  Unverified until run; does not block R42.
- director-launch (R42) states the slice did not reach (see its archived review notes): when the Director is installed
  here, launch one change in `manual` (`launch <change> sonnet manual`) and report whether the window opens, `claude`
  starts with the prompt, and `status` finds its pid; optionally let a lead go silent past an hour and check `status`
  shows stalled. Does not block anything; R48 covers the rest.
