# Test plan delta

No living test plan exists; `npm test` and `npm run team:check` are the checks. The automated checks are
`scripts/director.test.mjs` (tasks 1.2-1.8) and additions to `scripts/install.test.mjs` and
`scripts/installed-tree.test.mjs` (tasks 2.1, 2.2). All run against the stand-in `claude`
(`scripts/fixtures/director/claude`, task 1.1): no real `claude`, no login, no network. Each test is run failing first
(tasks 1.9, 2.2). Task 1.9 fails for the missing script only, so it does not show each assertion can fail for the right
reason: after task 1.10 the SQE runs a mutation check on the kill, liveness and argument tests (see Beyond unit tests).
The behaviour of a real `claude` is shown only by the owner-approved slice, which is unverified at merge.

## Scenario coverage

Stand-in = the fixture on `PATH`; it logs argv and cwd, so "nothing started" means an empty log.

### director-launch

| Spec scenario | How verified | Task |
|---|---|---|
| A valid change | Auto: launch for a worktree prints a UUID session id; log holds one start | 1.2 |
| A bad name | Auto: `../x`, `A`, `a b`, `-rf` each refused with a reason; log empty; no `runs/` file | 1.2 |
| No worktree | Auto: matching name, no folder: refused; log empty; no run record | 1.2 |
| A worktree that points outside the root | Auto: symlink to a folder outside the root, refused; log empty; no run record | 1.2 |
| A bad tier | Auto: `gpt`, `Sonnet`, `-x` refused; log empty; no run record | 1.2 |
| No tier given | Auto: stand-in's `--model` is `sonnet` | 1.2 |
| The change is already live | Auto: live stand-in recorded, second launch refused "already running"; log shows one start only. Also: record whose pid is alive but not that session does not block a launch | 1.2, 1.7 |
| What a launch passes | Auto: argv equals the fixed list; prompt is one argument; session id matches the UUID pattern; cap `15`, `dontAsk`, the allow-list, the deny list (seven rules, one element each, between the allow-list and the add-dir) and the add-dir equal the script's constants; stand-in's cwd is the worktree; `shell` is false (the script source holds no `shell: true`, `exec(` or `execSync`) | 1.3 |
| The launcher ends, the lead continues | Auto: stand-in sleeps; launcher process exits; stand-in pid still alive after | 1.3 |
| A bad mode | Auto: `bogus`, empty, `Manual`, a fourth argument: exit 2, stand-in and terminal logs empty, no run record | 8.2 |
| No mode given | Auto: `launch x` and `launch x sonnet default` give today's exact list; record `mode: default` | 8.2 |
| Allow-all | Auto: `ALLOW_ALL` as the allow value, same `DENY` and `dontAsk`; no skip in argv or source. Under real `dontAsk`: **slice run 6 only** | 8.2, run 6 |
| Manual | Auto: terminal stand-in's exact argv and cwd; claude stand-in has no `-p`, cap or output flag; pid is the claude stand-in's (also with `stay`), null with `none`; no result file; prompt per mode. A real terminal and `PATH`: **unverified** | 8.2 |
| Manual pid lookup and kill check | Auto (Linux): `findSession` one match, two matches, no proc, `--` before the id; null pid resolved by `status`; archived manual session ended through `checkPid`, `stay` terminal left alive | 8.2 |
| A command outside the list | Auto asserts only the `dontAsk` and allow-list arguments. That a real `claude` refuses and does not prompt: **real run only**, read from `permission_denials` | 1.3, 4 / after merge |
| A project that lets its lead do more | Auto asserts only that the launcher adds no rule beyond its list. That the project's settings (`gh pr merge`) apply in `dontAsk`: **real run only** | 1.3, 4.2 / after merge |
| First launch | Auto: run record holds one session with pid; `.director/.gitignore` holds `*` | 1.4 |
| Relaunch after a stop | Auto: earlier stand-in exited; a second launch appends a new session id; record holds two | 1.4 |
| A reinstall | Auto: reinstall with and without `director` leaves `.director/` files byte-identical | 2.2 |
| A running change | Auto: live stand-in, status file `running`, fresh mtime: row shows change, step, `running` | 1.5 |
| A change waiting on the owner | Auto: live stand-in, status `waiting` with `waiting_on`: row shows both | 1.5 |
| A stalled run | Auto: live, mtime set back 61 minutes with `utimesSync`: `stalled`; at 59 minutes: not stalled | 1.5 |
| Stopped by the spend cap | Auto: result with the budget `terminal_reason` or `subtype`: `unfinished: spend cap`, also when the process is alive and mtime is old (order) | 1.5 |
| Gone without saying why | Auto: gone pid with status `running`; with no file; with `unfinished` and no reason: each `unfinished, environment dead` | 1.5 |
| Gone while waiting on the owner | Auto: gone pid, status `waiting`: `waiting` and what it waits on, not dead | 1.5 |
| Gone with a reason | Auto: gone pid, `unfinished` with reason: row shows the reason | 1.5 |
| Refusals after a clean exit | Auto: result with exit-0 shape and two `permission_denials`: row shows 2 and is not shown clean | 1.5 |
| A finished session | Auto: row shows `total_cost_usd` and token totals from `results/<id>.json` | 1.6 |
| Two sessions of one change | Auto: capped result plus relaunched result: cost is the sum | 1.6 |
| No result yet | Auto: session with no result: prints its id and `node .claude/skills/team-usage/usage.mjs <id>` | 1.6 |
| The lead is still alive at archive | Auto (Linux): archived, live stand-in started with the recorded `--session-id`: ended (pid gone), run record `ended`, row `archived, ended` | 1.7 |
| The pid now belongs to another process | Auto (Linux): see Kill-check proof below | 1.7 |
| The lead has already exited | Auto (Linux): gone pid: `already ended`, `archived, already ended`, nothing signalled | 1.7 |
| A machine with no process table | Auto: needs a way to point the check at a missing `/proc` on Linux (open question 34); else skipped here and unverified | 1.7 |
| Tests and CI | Auto: every test's `PATH` holds only the fixture folder and node's folder, and the first test asserts `claude` resolves to the fixture; the script is run from a temp copy (open question 33); no network call in any test | 1.1, 1.2 |
| Kill-check tests off Linux | Auto: the kill tests use `{ skip: process.platform !== 'linux' }`, so they report skipped, never passed. Seen by a read of the test file; not runnable here | 1.7 |
| The slice run `[manual: owner]` | Manual, owner, after merge, in the scratch project (below). **Unverified at merge** | 4.1-4.3, after-merge line |
| At merge | Reading check (lead, Architect final check): slice is in the after-merge file, reported planned and unverified | after-merge line |

### director-layer

| Spec scenario | How verified | Task |
|---|---|---|
| Director with planning and delivery | Auto: install `planning,delivery,director`: exit 0, manifest lists `director`, `team:check` exits 0 | 2.1 |
| Director alone | Auto: refused, stderr says `director` requires delivery, target folder holds no file | 2.1 |
| Director without delivery | Auto: same, with `planning,director` | 2.1 |
| The layer is asked for | Auto: both files exist at their install paths | 2.2 |
| A plain install | Auto: `planning,delivery` file list equals the list before this change (compared with the list at `main`) | 2.2 |
| A drifted launcher | Auto: edit installed `director.mjs`; `team:check` fails and names it | 2.2 |
| Dropping the layer | Auto: reinstall `planning,delivery`: the two files gone, `.director/` and its contents remain | 2.2 |

### lead-status

The prompt is text; the tests guard the text, and only a real lead shows it obeys it.

| Spec scenario | How verified | Task |
|---|---|---|
| A lead moves to a new step | Auto (text guard): prompt holds the five fields and "each phase-flow step, each task group, each stop", and `running`. Obeying it: **real run only** | 1.8 |
| A lead stops | Auto (text guard): "each stop" and the reason rule. Obeying it: **real run only** | 1.8 |
| A lead started by hand | Auto: the rule appears in `director.mjs` only: `git diff --stat` shows no change under `layers/planning` or `layers/delivery` (task 3.5), and a search of those layers for `status/` finds nothing | 1.8, 3.5 |
| Another tool reads it | Auto: the status-file fixtures used in 1.5 parse as JSON; the prompt's field list holds no `claude` | 1.8 |
| An escalation | Auto (text guard): `waiting`, "before ending", notes first. Obeying it: **real run only** (the slice may never reach one; then unverified) | 1.8 |
| An unfinished run | Auto (text guard): `unfinished` with a reason. **Real run only** for behaviour | 1.8 |
| A change archived | Auto (text guard): `archived` only after the archive merge. **Real run only** for behaviour | 1.8 |
| A lead rewrites the file | Auto: mtime, not a field, is last moved (touch the file; the row moves; a `last_moved` field in the JSON is ignored) | 1.5 |
| No write yet | Auto: no status file: last moved is the launch time from the run record | 1.5 |
| A launched lead reads its prompt | Auto: at most 10 lines; names change, session id, status path; holds the one-command rule | 1.8 |

## Entry 32 confirmed, and wider

Entry 32 names two scenarios that only the real run can show: **A command outside the list** and **A project that lets
its lead do more**. Confirmed: `npm test` asserts only the arguments (`dontAsk`, the allow-list, no added rule). The
stand-in cannot refuse a command or read project settings. Tasks 1.3 says so.

Also real-run-only, not named in entry 32 (the SQE adds them; tasks 1.8 already reads as a text guard):
- the lead obeys the status-file and one-command rules in all five lead-status scenarios that describe behaviour (a new
  step, a stop, an escalation, an unfinished run, an archive);
- the real result JSON has the fields the status view reads (`terminal_reason` or `subtype` for the budget,
  `permission_denials`, `total_cost_usd`, tokens): the stand-in's output is written from the spike's findings, so a
  field name the spike got wrong would pass every unit test;
- the real `claude` accepts the fixed argument list, and `--max-budget-usd` counts subagents' spend (design Risks);
- the lead outlives the launcher with a real `claude`, and SIGTERM ends it.
The slice's run sheet (task 4.3) must name each of these as a thing to read back, or they stay unverified.

## Kill-check proof

The rule: nothing is ended unless the pid's command line holds `--session-id` followed by the recorded uuid. Each case
below starts only processes the test started, records their pids, and kills them in `after()` whatever happens.

| Case | Setup | Must hold |
|---|---|---|
| Ours | stand-in started with `--session-id <U>`; record pid and `U`; status `archived` | stand-in gone; record `ended`; row `archived, ended` |
| Alive, unrelated (task 1.7) | record points at a `sleep` the test started | `sleep` still alive; `already ended` |
| Alive, same program, other session | a second stand-in with `--session-id <V>`; record names its pid with `U` | second stand-in alive; `already ended` (proves the uuid is compared, not just "is a `claude`") |
| Uuid present, wrong position | process whose argv holds `U` as the value of another flag, not after `--session-id` | still alive; `already ended` |
| Gone | pid of an exited process | nothing signalled; `already ended` |
| No name or pattern | two stand-ins running; only one recorded | the unrecorded one is still alive after the other is ended |
| No process table | check made with no `/proc` (open question 34) | nothing ended; "cannot check this process here; nothing ended" |
| No `end` command | `director.mjs end <change>` | refused as an unknown command; nothing ended |

The first, third, fourth and sixth cases are additions to task 1.7's list; they are needed for the claim "ended only
when the cmdline holds the recorded session".

## Beyond unit tests

- Regression: whole `npm test` and `npm run team:check` pass (tasks 1.11, 2.4, 3.5); `git diff --stat` shows no change
  under `layers/planning` or `layers/delivery`.
- Seen failing for the right reason (SQE, after task 1.10, before the PR): on a scratch copy, make the pid check compare
  only the program name; the third and fourth kill cases must fail. Make the launcher pass `shell: true`; the argument
  test must fail. Make a bad name skip validation; the refusal tests must fail. Restore each; none of this is committed.
- Size: the skill is at most 30 lines and the prompt at most 10; the net at most 40 (task 3.2). A reading check.
- Security reads `director.mjs` and `install.mjs` (the profile's exception): the SQE's tests are not a substitute.
- Slow checks: the slice is a manual step with no estimate. Lead records the estimate and the owner's cap in the
  after-merge file; until run, "unverified", never "passing".

## The slice (manual, `[manual: owner]`, after merge)

In the scratch project of group 4, with its run sheet (4.3): launch for the small change; watch `status` through a
step (expect: step names change, `running`); read the usage line (expect: a cost for the session id); end at archive
(expect: `archived, ended`). Report back: cost, `permission_denials`, `terminal_reason`, the cost against `usage.mjs`'s
totals, any refusal and the command refused, and whether a prompt appeared. **Unverified at merge.**

## Promote at archive

No living test plan exists, so nothing is promoted. `scripts/director.test.mjs` and the installer additions stay in the
suite. The slice stays listed as unverified until the owner runs it.
