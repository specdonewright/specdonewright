Groups run in order, on one branch and one pull request. No production code, so no Security review. No tag and no
release. Docs (README, roadmap row) change in the archive pull request, not here.

## 0. The owner's yes to the patch [agent: team-engineer]

Nothing below starts without it (Q5).

- [x] 0.1 Read "For the owner: the patch and its size" in `design.md`, then report yes or no to each of: (a) the patch
  text; (b) 75 lines for the rules file in place of 60; (c) +16 net lines against principle 9's 10; (d) who applies it,
  the Engineer in an attended session with you approving the edit, or you with the command in 1.6. In the same message,
  answer Q6 (a roadmap row for this change; it does not block the build). The answers go under Owner decisions in
  `review-notes.md`. A change of wording goes back to the Architect, who revises the patch with the specs and test plan
  that quote it, and asks again. [manual: owner]

## 1. Tests seen failing, then the patch [agent: team-engineer]

Phrases for each entry are in `test-plan.md`, "Scenario coverage". This order keeps the new checks seen failing (Q22).

- [x] 1.1 Confirm the branch holds the current `main` (with `cover-other-tools`), rebasing if not, and that
  `git apply --check openspec/changes/one-home-for-ideas/design.md` passes. If it does not, stop and report.
- [x] 1.2 `scripts/director-session.test.mjs`, entries `Rules: <scenario>`. Set `MAX_LINES` to 75, with the owner's
  date beside it. Add: "An item is held", "The held line is not written", "Held items are written up", "A tool that
  cannot start agents", "The items cannot reach the roadmap", "A session ended without a wrap-up", "A pull request has
  not merged", "A next item is chosen", "Lines from before", "Not yet in the roadmap", "Items marked next", "It belongs
  to existing work", "A follow-up with no open row", "The owner says park it" (with its two absent phrases), "A held
  item is sent", "A spoken wrap-up with held items". Change: "Something outside the goal", "Work that is not the
  Director's", "A wrap-up" (with its absent phrase), "A changed default". Remove "Parked" and "Taken to a new session".
  "A held item is sent" holds both the `Held` then `Sent` line and "never rewrite older blocks" (Q23).
- [x] 1.3 Leave these entries as they are, and confirm each is still present: "A new day", "The plan is changed", "An
  unwrapped plan from a short while ago", "An older unwrapped plan", "Nothing to start from", "Swapped in", "Something
  unread is about to merge", "Posting outside the project", "Lasting facts", "A mark is not given", "The first record in
  a project", "A later session", "A spoken opening", "Turned off", "A profile that claims too much", and "The template
  hint".
- [x] 1.4 `scripts/roadmap-review.test.mjs`: `checkScope` takes the new write-list sentence; for "The ideas are gone
  through", add the idea clause to `checkPlanning` and a `planted` row that removes it. The existing tests for "The
  steps come in order", "The knowledge step" and "A review proposes, the owner orders" stay. Fix the stale parked-file
  comment in `scripts/installed-tree.test.mjs`.
- [x] 1.5 Run both test files before the patch. Every new and changed entry of 1.2 fails (the line limit passes), and
  the new checks of 1.4 fail. One that passes checks nothing: fix it. Record the result in `review-notes.md`.
- [x] 1.6 Apply the patch as the owner chose in 0.1: the Engineer in an attended session, or the owner runs
  `git apply openspec/changes/one-home-for-ideas/design.md` from this worktree. Unattended sessions are refused edits
  under a `.claude/` folder. If refused, stop and report; do not write the files another way. Report that it applied.
  [manual: owner]
- [ ] 1.7 Check `git diff --numstat` for the three `layers/` files against the design's table (+27 −12, +2 −1, +1 −1;
  rules file 75 lines), then commit patch and tests. The commit comes before 1.8 because `roadmap-review.test.mjs`
  installs from `HEAD`.
- [ ] 1.8 `npm test` and `npm run team:check` pass; `install.test.mjs` passes unchanged.

## 2. Two headless samples [agent: team-engineer]

After group 1, before the pull request. If the Engineer cannot run `claude`, the lead does. Samples, not proof.

- [ ] 2.1 Set up two throwaway projects outside the repository, with invented data, as `test-plan.md` "Two headless
  samples" says.
- [ ] 2.2 Sample 1, outside the goal (scenario "Something outside the goal"): run its command and judge by its pass and
  fail columns, reading `git status`, the record and `permission_denials`.
- [ ] 2.3 Sample 2, a day with things left over ("A session ended without a wrap-up", "Lines from before"): the same. A
  failed sample is rerun once, alone; a pass is logged as a flake, a second failure is a finding for the lead.
- [ ] 2.4 Record both results, their cost and what was not checked in `review-notes.md`, and commit.

## 3. Review, leak passes and merge [agent: team-sqe]

- [ ] 3.1 Review the diff against `main` and both spec deltas, and read the sample results. Every scenario has its
  entry. Blockers go back to the Engineer.
- [ ] 3.2 `npm test`, `npm run team:check`, `openspec validate one-home-for-ideas --strict` and `npm run team:gate`
  pass.
- [ ] 3.3 Before any push: two leak passes by two fresh readers (started by the lead), one after the other, over the
  whole diff from `main`, every commit and message on the branch, and the pull request text. The repository is public:
  no private names, personal details or quoted chat messages. A leak in an earlier commit goes to the lead before any
  push. Record both passes in `review-notes.md`. The same holds for the archive pull request.
- [ ] 3.4 After 3.3, the lead pushes and opens the pull request. Read its diff before it merges, and the archive pull
  request's diff before that merges; report "merge" or what to change. [manual: director]
- [ ] 3.5 The lead merges once CI passes, no review blocker is open and 3.4 says merge. No tag or release.
