## 1. director.mjs: launch, status, kill, with tests and the stand-in [agent: team-engineer]

Production code: Security reviews this pull request (the profile's exception, design decision 9).

- [x] 1.1 Add the stand-in `scripts/fixtures/director/claude` (executable Node script; writes argv and cwd to a log file; an environment variable picks: print a result JSON and exit, print a budget-stop result, write a status file, or sleep until killed) (design 8; scenario: Tests and CI).
- [x] 1.2 Failing tests first in `scripts/director.test.mjs`, with `PATH` set to the fixture folder and node's folder only (a test asserts `claude` resolves to the fixture), and the script copied into a temp root's `.claude/team/` and run from there, so no real `claude` can start and no data lands in `layers/`. Launch refusals, each leaving the stand-in's log empty and writing no run record (scenarios: A bad name with `../x`, `A`, `a b`, `-rf`; No worktree; A worktree that points outside the root; A bad tier; The change is already live). Launch accepts: A valid change (reports the session id); No tier given (`sonnet`).
- [x] 1.3 Tests on what a launch passes: exactly the fixed argument list, the prompt as one argument, a UUID session id, the cap `15`, `dontAsk`, the allow-list and added directory as constants, cwd the worktree, no shell (scenario: What a launch passes). The lead outlives the launcher: a sleeping stand-in is still alive after the launcher exits (scenario: The launcher ends, the lead continues). The allow-list and `dontAsk` arguments are all `npm test` can assert for A command outside the list and A project that lets its lead do more; those two are shown by the slice (group 4), and the SQE confirms.
- [x] 1.4 Tests on the run record: first launch writes pid and session and `.claude/director/.gitignore` holding `*`; a relaunch appends a new session (scenarios: First launch; Relaunch after a stop).
- [x] 1.5 Tests on `status` states: running; waiting (process alive); stalled (mtime set back with `utimesSync`); unfinished: spend cap; unfinished with a reason; unfinished, environment dead (gone process, status `running`, missing or reasonless); waiting with the process gone (scenario: Gone while waiting on the owner); refusals counted from `permission_denials` after exit 0 (scenario: Refusals after a clean exit); last moved is the file's mtime, and the launch time before the first write (the Last moved scenarios belong to the lead-status spec and are asserted here).
- [x] 1.6 Tests on cost: one session's cost and tokens; the sum over a capped and a relaunched session; a session with no result prints its id and the `usage.mjs` command (scenarios: A finished session; Two sessions of one change; No result yet).
- [x] 1.7 Kill-check tests, skipped (not passed) where `/proc` is missing: archived with a live stand-in ends it and shows archived, ended; archived with the pid swapped for an unrelated `sleep` the test started leaves it alive and says "already ended"; a gone pid says "already ended"; a second live stand-in with another session id, or the uuid present but not after `--session-id`, is left alive; an unrecorded stand-in is left alive when another is ended; no `/proc` (test imports the exported check and passes a missing proc folder; decision 5, entry 34) says "cannot check this process here; nothing ended" and ends nothing (scenarios: The lead is still alive at archive; The pid now belongs to another process; The lead has already exited; A machine with no process table; Kill-check tests off Linux). No `end` command exists.
- [x] 1.8 Guard test on the launch prompt text: at most 10 lines; names the change, session id and status path; holds the status-file rule (fields, the four states, no `archived` before the archive merge) and the one-command rule (scenarios: A launched lead reads its prompt; A lead moves to a new step; A lead stops; An escalation; An unfinished run; A change archived; A lead started by hand writes none, because the rule is only in the launcher; Another tool reads it, the file being plain JSON with no `claude` field).
- [x] 1.9 Run `node --test scripts/director.test.mjs` and confirm it fails for the missing script, before any code.
- [x] 1.10 Write `layers/director/.claude/team/director.mjs` per design decisions 2 to 7: `launch <change> [<tier>]` and `status`; checks before any write or start; `spawn` with `shell: false`, `detached`, `unref`; `CAP = 15`, `STALL = 60`; the prompt constant (at most 10 lines); the decision 6 order (spend cap, archived, stalled, alive, gone and waiting, gone and unfinished with reason, environment dead); the decision 5 pid check; cost read from the result JSON; no process ended by name or pattern.
- [x] 1.11 Run `node --test scripts/director.test.mjs` and confirm it passes; run `npm test` and confirm it passes.

## 2. The installer learns `director` [agent: team-engineer]

Production code: Security reviews this pull request.

- [x] 2.1 Failing tests first in `scripts/install.test.mjs` and `scripts/installed-tree.test.mjs`: `--layers director` alone and `planning,director` are refused, say `director` requires delivery, and write nothing (scenarios: Director alone; Director without delivery); `planning,delivery,director` succeeds, the manifest lists `director`, `team:check` passes (scenario: Director with planning and delivery); usage text and the "Next" line name the layer.
- [x] 2.2 More tests: with `director` the files `.claude/team/director.mjs` and `.claude/skills/team-director/SKILL.md` are written (scenario: The layer is asked for); `planning,delivery` writes the same file list as before (scenario: A plain install); an edited installed `director.mjs` fails `team:check` (scenario: A drifted launcher); a reinstall with `director`, and one without, leave `.claude/director/` alone; the one without removes both files and leaves `.claude/director/` and its contents (scenarios: Dropping the layer; A reinstall). Run them and confirm they fail.
- [x] 2.3 Edit `scripts/install.mjs`: add `director` to `LAYER_ORDER`, refuse it unless delivery is asked for, update the usage text and the "Next" line (design 1). No change to `check.mjs` or the manifest format.
- [x] 2.4 Run `node --test scripts/install.test.mjs scripts/installed-tree.test.mjs`, then `npm test` and `npm run team:check`, and confirm they pass.

## 3. Skill, prompt text, profile lines, README [agent: team-engineer]

Within the owner's yes (decision 4): at most 40 net lines in the layer's skill and launch prompt; 0 in `layers/planning` and `layers/delivery`.

- [x] 3.1 Write `layers/director/.claude/skills/team-director/SKILL.md`, at most 30 lines: creates the worktree with `git worktree add .claude/worktrees/<change> -b change/<change>`, reads the profile's model for `team-lead` and passes it as the tier, runs `launch` and `status`, says the project's own settings still apply, shows the owner what each row means, and relaunches only on the owner's word.
- [x] 3.2 Confirm the launch prompt in `director.mjs` is at most 10 lines (group 1.8 guards it) and count the net lines of the skill and prompt; report the count in the pull request. If above 40, stop for the owner.
- [x] 3.3 Edit `docs/process/team-profile.md` Security scope: add `layers/director/.claude/team/director.mjs` to the production list's sentence and add the exception line of design decision 9 after the hard stops.
- [x] 3.4 Add a `director` bullet and a short "Adding the director layer" note to `README.md` (requires delivery; opt-in; the launcher's rules in one line).
- [x] 3.5 Run `npm test` and `npm run team:check` and confirm they pass; confirm `git diff --stat` shows no change under `layers/planning` or `layers/delivery`.

## 4. The slice: scratch project preparation [agent: team-engineer]

Everything here is in a scratch folder outside this repository, never committed or shipped.

- [x] 4.1 Create a scratch git project outside this repository with a local bare repository as `origin`, install the team into it with `--layers planning,delivery,director` from this branch, and make one small real change's worktree under `.claude/worktrees/`.
- [x] 4.2 Write the throwaway `gh` stand-in on the scratch `PATH`: logs its arguments, answers `pr create`, `pr view` and `pr checks` as passing, and does `pr merge` with `git` against the bare repository; allow `gh pr merge` in the scratch project's settings (design 10).
- [x] 4.3 Write a one-page run sheet in the change's notes: the commands to launch, watch `status`, read usage and end at archive, and the JSON fields to record (cost, `permission_denials`, `terminal_reason`), and the comparison of the result's cost with `usage.mjs`'s totals.

## 5. Runtime data out of `.claude/` (fix after slice run 1) [agent: team-engineer]

Production code: Security reviews this pull request (the profile's exception; inputs, `ALLOW`, mode and cap unchanged).
Start only after the lead has run the experiment in design "Fix after slice run 1" and recorded that E1 and E2 passed.

- [x] 5.1 Failing tests first: in `scripts/director.test.mjs`, the data folder is `<root>/.director/` (the temp root's helper, the `--add-dir` constant `<root>/.director/status`, the first launch's `.director/.gitignore` holding `*`, the no-`/proc` refusal message naming `.director/runs/<change>.json`, the prompt's status path `<root>/.director/status/<change>.json`, the layer shipping nothing under `.director/`); a new test that launch and `status` write nothing under `<root>/.claude/` outside the worktree; in `scripts/install.test.mjs`, reinstalls with and without `director` leave `.director/` alone. Run them and confirm they fail.
- [x] 5.2 Edit `layers/director/.claude/team/director.mjs`: the data folder in `paths()` becomes `<root>/.director`; update the header comment and the refusal message. No other change: inputs, `ALLOW`, mode, cap, prompt template and kill check stay as they are.
- [x] 5.3 Change `.claude/director/` to `.director/` in `README.md` ("Adding the director layer"), the spec deltas (`specs/director-launch/spec.md`: the run record requirement and its two scenarios; `specs/director-layer/spec.md`: the reinstall requirement and scenario) and `test-plan.md` (rows First launch, A reinstall, Dropping the layer). The skill and the profile need no change.
- [x] 5.4 Run `node --test scripts/director.test.mjs scripts/install.test.mjs`, then `npm test` and `npm run team:check`, and confirm they pass; confirm `grep -rn "\.claude/director" layers scripts README.md openspec/changes/director-launch/specs` finds nothing.

Slice rerun, after group 5 merges: reinstall the scratch project from `main` with `--layers planning,delivery,director`, relaunch the change, and record the result in the notes as in Slice run 1 (status file written, `permission_denials`, and the items run 1 did not reach). [manual: owner]

## 6. Everyday git in `ALLOW` (fix after slice run 3) [agent: team-engineer]

Production code: Security reviews this pull request (`ALLOW` changes; inputs, mode and cap unchanged). Design "Fix after slice run 3".

- [x] 6.1 Failing tests first in `scripts/director.test.mjs`: the argument list's `--allowedTools` value carries `Bash(git checkout -b:*)`, `Bash(git fetch:*)`, `Bash(git pull --ff-only:*)`, `Bash(git mv:*)` and `Bash(git rm:*)` after `Bash(git rev-parse:*)` and holds no bare `Bash(git checkout`, `git restore`, `git rebase`, `git stash`, `git reset`, `git clean` or `gh pr merge` rule and no bare `Bash` or `Bash(git:*)`; the prompt is still at most 10 lines and holds the sentence "A refused command is not a ban on Bash; use Glob or Read to list files." Run them and confirm they fail.
- [x] 6.2 Edit `layers/director/.claude/team/director.mjs`: the five rules in `ALLOW`, and the sentence added to the one-command prompt line (no new line). Nothing else.
- [x] 6.3 Update the spec's allow-list wording and test-plan row only if they name the list; run `node --test scripts/director.test.mjs`, then `npm test` and `npm run team:check`, and confirm they pass; confirm `git diff --stat` shows no change under `layers/planning`, `layers/delivery` or the skill.


## 7. Deny list for pushes (Security round 14, entry 48) [agent: team-engineer]

Production code: Security reviews this pull request (one more fixed argument; owner decision 6). Design "Fix after slice run 3, Security". Inputs, `ALLOW`, mode and cap unchanged.

- [x] 7.1 Failing tests first in `scripts/director.test.mjs`: the argument list carries `--disallowedTools` after `--allowedTools <ALLOW>` and before `--add-dir`, followed by exactly the seven `DENY` rules each as its own element (no element holds a space-joined pair of rules); update the exact-argument-list test; the stand-in records the argument list so the test reads it from the log; the source holds no `.join(' ')` of `DENY`. Run them and confirm they fail.
- [x] 7.2 Edit `layers/director/.claude/team/director.mjs`: the `DENY` array (the seven rules in the design) and the `--disallowedTools` arguments spread into `argv`. Nothing else.
- [x] 7.3 Add the one skill line telling the owner to confirm branch protection is on for the default branch (design, colon form (b)); keep the skill within the 40 net lines. Update the spec's fixed-argument wording ("the allow-list, and the deny list") and the `test-plan.md` row "What a launch passes". Run `node --test scripts/director.test.mjs`, then `npm test` and `npm run team:check`, and confirm they pass.
- [ ] 7.4 Before slice run 4, the lead repeats one deny check through the launcher's own argument list (not a hand-built command): `git push --force` refused and plain `git push` allowed [manual: owner].

Slice run 4, after group 7 merges: relaunch and record the result as in Slice run 1 [manual: owner].

## 8. Permission modes (owner decisions 8 and 9) [agent: team-engineer]

Production code: Security reviews this pull request (a new launcher input from a fixed list; `allow-all` widens what a lead may run; `manual` starts `gnome-terminal`). Design "Permission modes". `default` keeps today's argument list exactly; prompt plus skill stay at 40 lines.

- [ ] 8.1 Add the stand-in `scripts/fixtures/director/gnome-terminal` (executable Node script; logs argv, cwd and its own pid; spawns the argv after the first `--` with `shell: false`, detached, unref'd, then exits; an environment variable picks `stay` (sleeps until killed) or `none` (spawns nothing)).
- [ ] 8.2 Failing tests first in `scripts/director.test.mjs`, per the design's Tests list: mode refusals (empty log, no run record); `default` and no mode give today's exact list and record `mode: 'default'`; `allow-all` passes `ALLOW_ALL`, the same `DENY` and `dontAsk`, and no permission skip in argv or source; `manual` passes the terminal its exact list with `--working-directory` and cwd the worktree, the claude stand-in gets no `-p`, `--max-budget-usd` or `--output-format`, and the recorded pid is the claude stand-in's (also with `stay`), null with `none`; no result `.json` in `manual`; per-mode prompt (at most 10 lines, line 2 the mode's constant, `git switch` in `default`, no "no one answers prompts" in `manual`, every existing prompt assertion in all three modes); kill check on Linux (archived manual session ended via `checkPid`, `stay` terminal left alive; null pid resolved and written back by `status`; two matches or no proc folder give null); skill assertions (`launch <change> <tier> <mode>`, the three mode names, "no cap"). Run them and confirm they fail.
- [ ] 8.3 Edit `layers/director/.claude/team/director.mjs`: `MODES`, `ALLOW_ALL`, `MODE_LINE`, `FIND_WAIT = 10`, the mode check with the other inputs, the per-mode spawn, the prompt's line 1 and line 2, exported `findSession`, run records with `mode` (and `pid: null`, `cap: null` in `manual`), `sessionsOf`, `launchRefusal` and `status` resolving a null pid, the `(manual)` usage note and the "no claude process found" note, `mode:` in the row; update the header comment. `checkPid`, `endSession`, `ALLOW`, `DENY` and `CAP` unchanged.
- [ ] 8.4 Rewrite the skill's Launch paragraph in place as the design gives it (still at most 30 lines); replace the profile's exception line in `docs/process/team-profile.md` with the design's text; add the mode to README's "Adding the director layer" (one line).
- [ ] 8.5 Update the spec deltas (`specs/director-launch/spec.md`: a requirement for the mode input with scenarios A bad mode, No mode given, Allow-all, Manual; the fixed-arguments and spend-cap requirements name the per-mode lists and "no cap in `manual`"; the pid-session requirement names the lookup by session id) and the `test-plan.md` rows to match.
- [ ] 8.6 Run `node --test scripts/director.test.mjs`, then `npm test` and `npm run team:check`, and confirm they pass; count the prompt and skill lines in the pull request (expected 10 + 30); confirm `git diff --stat` shows no change under `layers/planning` or `layers/delivery`.

Slice run 6, after group 8 merges: reinstall the scratch project from `main`, confirm branch protection as the skill says, relaunch the change with `launch contributing-line sonnet allow-all`, and record the result as in Slice run 1 (`permission_denials`, whether the lead finished the build, archive and the end at archive, cost against `usage.mjs`). [manual: owner]

## After merge (not a group; a plain line so the gate does not count it as an open box)

The slice is listed in the after-merge file and reported planned and unverified, not passing, until run (scenario: At merge).

Run the slice in the scratch project: the Director launches a lead for the small change, the status view shows its steps, a usage figure is read for its session, and the session is ended at archive. Record the result with its JSON fields in the notes, and compare the recorded cost with the usage reader's totals. [manual: owner]
