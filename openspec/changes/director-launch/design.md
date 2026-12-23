## Context

R41's [findings](../../../docs/planning/2026-12-22-spike-director-launch.md#findings) showed that `claude -p` started
by a script, with `--session-id`, `--permission-mode dontAsk`, an allow-list and `--max-budget-usd`, runs a lead with no
window. Its pid can be ended. A refusal shows in the result's `permission_denials`, not in the exit code. Usage is
keyed by session id. The owner decided (review notes, Owner decisions 1 to 3): a `director` layer that the installer
offers, and a launcher script with no shell, fixed arguments and checked inputs, named as an exception to the hard stop.
The launcher joins the production list.

The installer today knows two layers (`LAYER_ORDER` in `scripts/install.mjs`) and one requirement (delivery needs
planning). Layer files are copied by path. The manifest records whatever layer list was asked for. A reinstall removes
only files in the old manifest that the new one lacks. `check.mjs` knows no layer names: it hashes the manifest's files
and fails on unlisted files under `.claude/team/`, `.claude/skills/team-*/`, `.claude/agents/team-*.md` and
`openspec/schemas/team-driven/`.

## Goals / Non-Goals

**Goals:** one Director session launches a lead per change, shows each change's step, flags a stall, gives each change
its own cost, and ends a lead at archive only after checking the pid. The layer is opt-in, and a plain install is
unchanged. The thin slice runs end to end in a scratch project first.

**Non-Goals:** the owner queue, relaying questions, messaging a running lead (R43); provisional answers (R44); cost
history and budgets (R45); `--bg`, `claude logs` and `claude stop`; a launcher for Copilot (R36); Windows and macOS
kill support (see decision 5).

## Decisions

1. **One change, not two.** The installer work is about six lines in `install.mjs`: `director` is added to `LAYER_ORDER`,
   it is refused unless delivery is also asked for, and the usage text and the "Next" line change. `check.mjs` and the
   manifest format need no change (decision 2). A `director-layer` change of its own would cost a whole cycle
   (proposal, specs, test plan, tasks, archive and retro) for a layer holding only a placeholder that nobody would
   install. Security's separate look is kept anyway, because the installer is its own task group and pull request.
   *Rejected:* Product's split (entry 19). Its stated fallback ("if the installer change is tiny") applies.

2. **Where each piece lives** (the layer is laid out at its install paths, like the others):
   - `layers/director/.claude/team/director.mjs`: the one script. It has two commands, `launch <change> [<tier>]` and
     `status`. It is production code.
   - `layers/director/.claude/skills/team-director/SKILL.md`: the Director's skill, run as the main session (`/team-director`).
   - The check walks both paths, so drift in an installed copy fails `team:check` with no change to `check.mjs`.
   - Runtime data goes in `<root>/.director/` (changed after slice run 1: it was `<root>/.claude/director/`, where
     Claude Code refuses the lead's writes; see "Fix after slice run 1"). No manifest lists it and the check does not
     walk it: `runs/<change>.json` (the launcher's log), `results/<session-id>.json` (the run's stdout) and `.err`,
     and `status/<change>.json` (written by the lead). On first use the script writes `.director/.gitignore`
     holding `*`, so git ignores the folder and nothing needs adding to the project's own `.gitignore`. A reinstall,
     with or without `director`, leaves this folder alone.
   - *Rejected:* a `team-director` agent file. The Director is the main session the owner talks to, like `team-lead`,
     which has no agent either, so an agent nobody calls would only add lines. Also rejected: runtime data under
     `.claude/team/`, because the check would fail on it; and data in the worktree, because it is deleted after merge,
     and the launcher's log must outlive it.
   - `<root>` is three folders up from the script, as `check.mjs` finds it. The worktree root is
     `<root>/.claude/worktrees/`, Claude Code's own default. The skill creates the worktree with
     `git worktree add .claude/worktrees/<change> -b change/<change>` before launching.

3. **Launcher inputs, all checked before anything is written or started:**
   - change name: must match `^[a-z0-9][a-z0-9-]{0,62}$`. `realpath(<root>/.claude/worktrees/<change>)` must be a
     folder whose parent's realpath is the worktree root's realpath, which refuses a symlink pointing out of the root.
     It must hold a `.git` file, which marks a worktree.
   - tier: one of the constants `haiku`, `sonnet` or `opus`; the default is `sonnet`. The skill reads the profile's model
     for `team-lead` and passes it. The script does not parse the profile.
   - session id: `crypto.randomUUID()`, generated inside the script and never taken as input.
   - refused if `runs/<change>.json` names a session whose process is still alive (the decision 5 check), so a change
     never has two live leads.

   **Fixed arguments:** `spawn('claude', [...], { cwd: worktree, shell: false, detached: true, stdio: ['ignore', result
   fd, err fd] })`, then `unref()`, so the lead outlives the launcher. The arguments are `-p <prompt>`,
   `--model <tier>`, `--session-id <uuid>`, `--max-budget-usd <CAP>`, `--output-format json`,
   `--permission-mode dontAsk`, `--allowedTools <ALLOW>`, `--disallowedTools <DENY...>` (the fixed deny list, one argument
   per rule; see "Fix after slice run 3, Security") and `--add-dir <root>/.director/status`. The prompt is a
   constant template. Only the checked change name, the session id and the status path go into it. Each launch appends
   `{ session, pid, tier, cap, started }` to `runs/<change>.json`. A relaunch, after the owner answers an escalation,
   gets a new session, and the change's cost is the sum over its sessions.
   - **One allow-list per launched session, not per role** (entry 22). Only `team-lead` is launched, and every agent it
     calls is bound by the same session rules. `ALLOW` is a constant floor: `Read Edit Write Glob Grep Skill Agent` plus
     single commands `Bash(git status:*)`, `git diff`, `git log`, `git show`, `git add`, `git commit`, `git switch`,
     `git branch`, `git merge`, `git push`, `git worktree`, `git rev-parse`, `git checkout -b`, `git fetch`,
     `git pull --ff-only`, `git mv`, `git rm`, `gh pr create`, `gh pr view`, `gh pr checks`, `npm test`,
     `npm run team:check`, `npm run team:gate`, `openspec`, and
     `node .claude/skills/team-usage/usage.mjs`. The project's own Claude Code settings still apply in `dontAsk`, so a
     project that lets its lead merge (this repository allows `gh pr merge` in `settings.local.json`) keeps that
     choice. The launcher carries no project policy. *Rejected:* a broad `Bash` rule, because one-command rules are what
     made refusals visible in the spike.
   - **Spend cap `CAP = 15`** (USD, per launch). No whole-change cost has been recorded here: every archived change says
     "Usage: missing". A spike step cost under $0.10, and a change runs about fifteen agent calls on Sonnet. $15 is meant
     to stop a runaway, not to budget a change. The slice records the real figure, and changing the cap is one line.
     *Rejected:* a cap taken as input, because it would be one more input to check, and R45 owns budgets.

4. **The status-file rule is in the launch prompt** (proposal; entry 18). The prompt, at most 10 lines, tells the lead:
   you are `team-lead` for `<change>`, started with no window, and no one answers prompts; run the change from where its
   notes stand; your session id is `<uuid>`, which you use for the usage record at archive; one shell command per call,
   never chained; rewrite `<status path>` as JSON `{change, step, waiting_on, state, reason}` at each phase-flow step,
   each task group and each stop. `state` is `running`; `waiting` (an escalation or checkpoint, written in the notes as
   the process says, before ending); `unfinished` (with the reason, as Honest results says); or `archived` (after the
   archive merge).
   - **"Last moved" is the status file's modification time,** not a field. A headless lead has no clock (there is no
     `date` in the list), so a time it wrote could be wrong. Before the first write, it is the launch time.
   - The file is plain JSON with nothing Claude-specific in it, so Copilot's lead can write it later (R36).

5. **The pid-session check before any kill.** The check reads `/proc/<pid>/cmdline` and splits it on NUL. The process is
   "ours" only if the arguments hold `--session-id` followed by the recorded uuid. With no shell, the recorded pid is
   `claude`'s own process. When it is ours, the script sends SIGTERM to that pid alone and writes `ended` into the run
   record. When it is not ours or is gone, the script prints "already ended" and kills nothing. With no `/proc` (macOS,
   Windows), it prints "cannot check this process here; nothing ended" and never kills unchecked. The check is an exported function
   taking the proc folder as a parameter (default `/proc`, never from the command line or environment), run only
   when the file is the entry point, so a test can pass a missing folder. The same check
   answers "is it alive" in `status`. No process is ever ended by name or pattern (Shared machine).

6. **`status` shows each change as one row** (change, step, waiting on, last moved, state, cost). The state comes from
   the status file, whether the process is alive, and the result JSON, in this order:
   - result present and `terminal_reason` (or `subtype`) names the budget: **unfinished: spend cap**, not stalled;
   - status `archived`: the end of decision 5 runs, then **archived, ended** or **archived, already ended**;
   - process alive and last moved more than `STALL = 60` minutes ago: **stalled** (crashed in a loop, or stuck);
   - process alive: the status file's state (running or waiting);
   - process gone, status not archived, and status `waiting`: **waiting** and what it waits on (a lead writes `waiting`
     and then ends, so a gone process is expected; it is not dead);
   - process gone, status not archived, and status `unfinished` with a reason written: **unfinished** and the reason;
   - process gone, status not archived, anything else (`running`, no file, or no reason): **unfinished, environment
     dead** (R29's case: it stopped without saying why).

   A permission prompt cannot hang the lead, because `dontAsk` refuses instead. Refusals are counted from
   `permission_denials` and shown, even after exit 0. Ending at archive happens inside `status`, because the rule then
   lives in tested code rather than in an agent's judgement. *Rejected:* a separate `end` command, which an agent could
   call on a live change. Also rejected: stalls judged from the transcript's growth, because the status file is the only
   contract (Q4).

7. **Usage reader: the result JSON, not transcripts.** `status` shows `total_cost_usd` and the token totals from
   `results/<session>.json`, summed over the change's sessions. With no result (still running, or ended by a kill), it
   prints the session id and the command to run in the worktree, `node .claude/skills/team-usage/usage.mjs <id>`.
   The launched lead records its own usage line at archive with that same id, because its cwd is the worktree and
   `team-usage` finds the transcript there. That is what ends "Usage: missing". *Rejected:* copying `usage.mjs`'s
   transcript parsing, which would give one fact two homes; importing it, because it is a CLI that exits; and spawning
   it, which is one more process started with input arguments, outside the exception. `session-usage` is unchanged.

8. **The stand-in `claude` for tests** is `scripts/fixtures/director/claude`, an executable Node script placed first on
   `PATH` by the tests. It writes its argv and cwd to a log file. An environment variable picks its behaviour: print a
   result JSON and exit; print a budget-stop result; write a status file; or sleep until killed. No test starts a real
   `claude`, needs a login or uses the network.

9. **Profile lines** (this repository's `docs/process/team-profile.md`, Security scope):
   - production list: add `layers/director/.claude/team/director.mjs` to the list's sentence.
   - add after the hard stops: "**Exception (owner, 2026-12-23):** `layers/director/.claude/team/director.mjs` may start
     `claude` with no shell, from fixed arguments whose only inputs are a change name that matches a fixed pattern and
     names an existing worktree, a model tier from a fixed list, and a generated session id. It ends a process only by
     its recorded pid, after checking that the pid is still that session. Security reviews every change to it."

10. **The slice's stand-in for GitHub.** The real run is manual and owner-approved, in a scratch project, with no real
    remote (entry 23). `origin` is a local bare repository in the scratch folder, and `gh` is a throwaway stand-in on
    the scratch `PATH`. It logs its arguments, answers `pr create`, `pr view` and `pr checks` as passing, and does
    `pr merge` with `git` against the bare repository. It is never shipped or committed. The scratch profile allows
    `gh pr merge`. The run is recorded at merge as planned and unverified unless the owner runs it first; the result
    goes in the notes with its JSON fields (Honest results). *Rejected:* a throwaway GitHub repository, because the
    proposal rules out real remotes.

11. **Lines per file (step 11; principle 9).** Counted in the shared layers' core files, which every installed team reads:
    **0 added, 0 cut.** `layers/planning` and `layers/delivery` are untouched, and so is the core README's "Layers" line;
    the layer describes itself in its own skill. **The new layer is counted in full:** every line of
    `team-director/SKILL.md` (at most 30) and the launch prompt inside `director.mjs` (at most 10, since every launched
    lead reads it) are added lines. The rest of `director.mjs` is code and is not counted, as with `gate.mjs`. That makes
    **at most +40 net**, over 10, so the owner's yes is needed (entry 25). Only projects that install `director` read
    these lines, and only in Director runs. That is why the count is reported apart from the shared layers, but the rule
    is not read down. Not counted: `install.mjs` (about +6, code), the profile (+1 line, +1 path) and `README.md` (a
    `director` bullet and a short "Adding the director layer" note; these are project docs).

12. **Tests** (`node:test`, beside the code; `scripts/director.test.mjs` and additions to `install.test.mjs` and
    `installed-tree.test.mjs`):
    - launch refuses `../x`, `A`, `a b`, `-rf`, a name with no worktree, a symlinked worktree pointing outside the root,
      a bad tier, and a change already live. Each refusal leaves the stand-in's log empty and writes no run file.
    - launch passes exactly the fixed argument list (the prompt arrives as one argument; the session id is a UUID; the
      cap, mode, allow-list and add-dir are the constants), with cwd the worktree. It records the pid and session and
      writes `.director/.gitignore`.
    - status shows running, waiting, stalled (mtime set back with `utimesSync`), unfinished: spend cap, unfinished:
      environment dead, refusals counted from `permission_denials` with exit 0, and cost summed over two sessions.
    - kill check (Linux; reported as skipped elsewhere, never as passed): archived with a live stand-in ends it; archived
      with the recorded pid swapped for an unrelated `sleep` that the test started leaves that process alive and says
      "already ended"; a gone pid says "already ended".
    - installer: `--layers director` alone and `planning,director` are refused. `planning,delivery,director` installs
      both director files, the manifest lists `director`, and `team:check` passes. `planning,delivery` writes the same
      file list as before. A reinstall without `director` removes its files and leaves `.director/` alone.
    - the prompt holds the status-file rule and the one-command rule. This is a guard on the text, not a test of
      behaviour; the slice is the test of behaviour.

**Suggested task order** (tasks mode decides): `director.mjs` and its tests (Security); the installer learning
`director` (Security); skill, profile lines and README, after the owner's yes on the count; then the slice.

## Risks / Trade-offs

- [A project's own settings may allow broad commands, which then run with no human] → this is the project's choice, the
  same as an interactive auto-allow. The launcher adds no rule beyond its list, and the skill says so. Security reads it.
- [`--max-budget-usd` may not count subagents' spend] → the slice compares the result's cost with `team-usage`'s totals.
  If they differ, the cap's meaning is noted, and R45 takes it up.
- [Stall at 60 minutes: a long build group can be flagged early, or a hang flagged late] → it is one constant, and the
  slice records step lengths.
- [Kill and liveness work only on Linux] → elsewhere the script refuses and says so; it never ends a process it cannot
  check.
- [A real lead may not drive a whole step headless (nested worktrees, missing commands)] → that is the slice's question.
  A refusal shows in the result, and the list is widened by one command per finding.

## Migration Plan

Opt-in. A plain reinstall writes the same files as today. `--layers planning,delivery,director` adds two files, and a
reinstall without `director` removes them, leaving `.director/` data in place. Rollback is that reinstall.

## Fix after slice run 1

**What was seen** (review notes, Slice run 1): the lead's only `Write`, to
`<root>/.claude/director/status/contributing-line.json`, was refused in `dontAsk`. The result's `permission_denials` has
that one call. The lead made no other `Write`, so the run proves nothing yet about writes inside the worktree either.

**Likely cause: `.claude/` is a protected path.** Claude Code's docs (permission modes, "Protected paths") list
`.claude` among the protected folders, with a few exceptions, one being "Claude's own git worktrees under
`.claude/worktrees/`". A write to a protected path is **denied in `dontAsk`**, whatever the allow rules: "the safety
check runs before Claude Code evaluates allow rules", and the permissions page says a bare `Write` still does not
pre-approve "writes to protected paths". `--add-dir` grants file access, not an exception: "file editing permissions
follow the current permission mode". So `Write` in `ALLOW` and the folder in `--add-dir` could never open
`.claude/director/`. The lead's cwd works only because `.claude/worktrees/` is the exception. *Second cause, ruled out
on the docs:* `--add-dir` not granting writes in `dontAsk`. A bare `Write` pre-approves paths outside the working
directories too, so the added folder is not needed for the grant. Experiment E1 tests it anyway.

**Fix, smallest first. Picked: move the runtime data to `<root>/.director/`.** One constant in `paths()` (the data folder),
the header comment and one refusal message in `director.mjs`. The `--add-dir` value and the status path in the prompt
follow from `paths()`. The script still writes `.director/.gitignore` holding `*`, so the project's own `.gitignore` is
untouched. All runtime data moves, not only `status/`, so it keeps one home.
- **Inputs, `ALLOW`, mode, cap, prompt template: unchanged.** The profile's exception names inputs, not paths, so it
  needs no edit. Security still reviews the change, because `director.mjs` is on the production list.
- **Installer: unchanged.** It never wrote this folder. A reinstall leaves `.director/` alone, as it did
  `.claude/director/`. `check.mjs` does not walk it.
- **Skill: unchanged** (it names no data path). Lines counted under decision 11: 0, because the prompt's path is a value.
- **Tests:** the paths in `scripts/director.test.mjs` (the temp root's data folder, the `--add-dir` constant, the first
  launch's `.gitignore`, the refusal message, the prompt's status path, the layer shipping nothing under the data
  folder) and the reinstall test in `scripts/install.test.mjs` move to `.director/`. One new assertion: launch and
  `status` write nothing under `<root>/.claude/` other than the worktree. `npm test` cannot show what Claude Code
  refuses; the experiment below and the slice rerun can.
- **Text:** README's "Adding the director layer", the two spec deltas (`director-launch` run record and reinstall
  scenario; `director-layer` reinstall requirement and scenario) and three test-plan rows name `.director/`.

*Rejected:*
- A path-scoped allow rule, such as `Write(//<root>/.claude/director/status/**)`. The docs say allow rules do not
  pre-approve protected-path writes. Even if a CLI rule behaved differently from a settings rule, the fix would rest
  on a behaviour the docs say does not exist. E3 checks it, as optional.
- The lead writing its status file inside its worktree, read there by the Director. Writes there are allowed, but the
  worktree is removed after merge, so `archived` would vanish and the row would read "environment dead". The file
  would also be untracked in the change's checkout, where the lead runs `git add`, and ignoring it would mean editing the
  project's `.gitignore`.
- A folder under `.claude/worktrees/` that is not a worktree. It leans on an exception meant for Claude's worktrees.
- `bypassPermissions`, or `--permission-prompts` with a handler: a permission skip, and outside the owner's decisions.
- A folder outside the project (for example under `~/.cache`): one more home for each project's data, on a shared
  machine.

**Risk this exposes, not fixed here:** a launched lead (or its agents) can never write the worktree's own `.claude/`
or `.git/` in `dontAsk`. A change to a project's installed team files or Claude settings cannot run headless. In R42
the slice's change edits `README.md`, so this does not block. The skill should say so when it is next edited; that is
for R43, or a backlog line.

**Experiment before building** (the lead runs it; a few cents on Haiku; never in a repository). It needs the real
layout: a git project with a real worktree under `.claude/worktrees/`, used as cwd. E2 checks that the lead's ordinary
writes in its worktree are allowed, since run 1 never made one.

```sh
X=/tmp/claude-1000/-home-jlevsen-projects-agent-team/023daa38-db6b-4b8c-b94c-0d8f4990e060/scratchpad/r42-exp
mkdir -p $X
git init -q $X/proj
git -C $X/proj -c user.name=exp -c user.email=exp@example.invalid commit -q --allow-empty -m init
git -C $X/proj worktree add -q .claude/worktrees/wt -b wt
mkdir -p $X/proj/.director/status $X/proj/.claude/director/status
cd $X/proj/.claude/worktrees/wt

# E1, the fix: the new data folder, granted as the launcher will grant it
claude -p "Write the file $X/proj/.director/status/e1.json with the text ok, then stop" --model haiku \
  --max-budget-usd 0.5 --output-format json --permission-mode dontAsk --allowedTools Write \
  --add-dir $X/proj/.director/status > $X/e1.json

# E2, the lead's ordinary work: a file inside its worktree
claude -p "Write the file $X/proj/.claude/worktrees/wt/e2.txt with the text ok, then stop" --model haiku \
  --max-budget-usd 0.5 --output-format json --permission-mode dontAsk --allowedTools Write \
  --add-dir $X/proj/.director/status > $X/e2.json

# E3, optional: the rejected path-scoped rule on the old folder
claude -p "Write the file $X/proj/.claude/director/status/e3.json with the text ok, then stop" --model haiku \
  --max-budget-usd 0.5 --output-format json --permission-mode dontAsk \
  --allowedTools Write "Write(/$X/proj/.claude/director/status/**)" \
  --add-dir $X/proj/.claude/director/status > $X/e3.json
```

Read each result (the first line once per result file, `e1.json`, `e2.json`, `e3.json`):

```sh
node -e 'const r=require(process.argv[1]);console.log(r.subtype,r.total_cost_usd,JSON.stringify(r.permission_denials))' $X/e1.json
ls -l $X/proj/.director/status/e1.json $X/proj/.claude/worktrees/wt/e2.txt $X/proj/.claude/director/status/e3.json
```

- **Fix confirmed:** E1 and E2 both show `permission_denials` `[]` and the file exists holding `ok`. Build group 5.
- **E1 refused:** the cause is not (only) `.claude/`. Stop and return to design with E1's denial.
- **E2 refused:** the worktree exception does not cover a worktree made with `git worktree add`. A launched lead could
  write nothing. Stop and return to design, since this blocks the whole slice, not only the status file.
- **E3:** a refusal confirms the cause. If it passes, record that and still build the `.director/` fix, for the reason
  given under *Rejected*.
- The user-level `~/.claude/settings.json` applies to these runs as it does to a launched lead. If it allows `Write`
  rules of its own, say so with the result.

## Fix after slice run 3

**What was seen** (review notes, Slice runs 2 and 3): the lead ran `git checkout -b` to start a task group's branch.
It is not in `ALLOW`, so it and its Engineer were refused and the build could not start. In run 2 one refused `ls` was
read as "all Bash is denied".

**Fix: five prefix rules and one clause.** A rule matches a prefix, so each is the longest prefix that keeps the
discarding forms out.
- **Added:** `git checkout -b` (starts a branch; the bare `git checkout` also discards work, `git checkout .` and
  `-- <path>`, so only the `-b` prefix is added), `git fetch` (reads the remote, changes no branch), `git pull --ff-only`
  (brings main forward; refuses rather than merges or rewrites), `git mv` and `git rm` (a change renames and deletes
  tracked files, and `Edit` and `Write` cannot; both only stage a change that `git commit` records, and the worktree is
  disposable).
- **Left out:** bare `git checkout` and `git restore` (discard uncommitted work); `git rebase` (rewrites history, and
  `git merge` already brings main in); `git stash` (hides work a headless lead may not come back to); `git reset`,
  `git clean` (destroy work; no prefix keeps `--hard` out); `gh pr merge` (the project's settings decide it, as above).
- **Prompt:** the one-command line gains a sentence, "A refused command is not a ban on Bash; use Glob or Read to list
  files." The prompt stays 10 lines; the skill is unchanged.
- **Known, fixed below:** the existing `git push`, `git branch` and `git merge` rules also admit `--force`, `-D` and
  `--abort`-style forms, because a prefix rule cannot exclude a flag. A deny rule would be a new argument, so it was
  for Security to weigh (entry 48; owner decision 6; see "Fix after slice run 3, Security"). Inputs, mode and cap are unchanged, and no permission is skipped.

*Rejected:* a broad `Bash(git:*)` (admits every destructive form); telling the lead to use `git switch -c` in the
prompt (relies on the model; the rule is cheaper than another failed run).

## Fix after slice run 3, Security (entry 48, owner decision 6)

**Seen:** `Bash(git push:*)` also admits `--force`, `-f`, `+branch`, `--delete` and `origin :branch`. Deny beats allow
and project settings, and a deny list is constants, so no new input.

**The list** (`DENY`, a constant array in `director.mjs`; the seven rules the lead's experiment proved on a launched
session, review notes "Deny-pattern experiment"): `Bash(git push --force:*)`, `Bash(git push -f:*)`,
`Bash(git push --delete:*)`, `Bash(git push * --force*)`, `Bash(git push * -f*)`, `Bash(git push * +*)`,
`Bash(git push * --delete*)`. Plain `git push origin main` and `origin main:tmp3` stay allowed. Not caught, a second
experiment found (review notes "Deny-pattern experiment 2"): `--force-with-lease`, `--force-if-includes`, `-fu`, `-uf`,
even with extra rules; so the list is a partial guard and the bound is branch protection on all branches (owner
decision 7).
- **Passed as one argument per rule:** `'--disallowedTools', ...DENY`, so each rule is its own element of `argv`.
  Spawned with no shell, nothing splits or joins them. The experiment's mistake (one space-joined string) cannot be
  built: `DENY` is an array, and the test compares the elements. `--add-dir` follows, so the variadic flag cannot
  swallow it.
- **Not added:** `Bash(git branch -D:*)` and `Bash(git branch -f:*)`. They act on local branches only, in a disposable
  worktree, and git refuses to delete the checked-out branch; the commits stay in the reflog. Their patterns were not
  tried on a launched session, and the owner's yes was for the tested list. Worth reconsidering only if a run shows a
  lead losing work. `branch -d` (safe delete) stays allowed.

**The colon form `git push origin :branch` (deletes a remote branch)** passed every deny rule tried.
- (a) *Narrow the push allow rule.* **Cannot be done honestly.** An allow rule is a prefix, so
  `Bash(git push -u origin change/<name>:*)` also admits `git push -u origin change/<name> :main`, since extra
  arguments follow any prefix; a per-change rule would also make `ALLOW` depend on the name and break the lead's plain
  `git push` forms. Rejected.
- (b) **Recommended, chosen for review:** record it as a known risk bounded by branch protection on the remote. One
  line in the director skill tells the owner to confirm protection is on for the default branch (no deletion, no
  force push, pull request required) before launching. It adds 1 line to the skill, inside the 40 the owner approved.
  Protection also bounds what the deny list cannot: `git push origin <branch>:main` (a fast-forward of main that skips
  the pull request) and `--mirror` and `--prune`, which delete remote branches and were not tried.
- Nothing changes what a lead may run beyond the owner-approved narrowing, so nothing is escalated.

## Open Questions

Entry 25, in the review notes: the owner's yes for at most +40 net lines in the new layer's text (principle 9).
