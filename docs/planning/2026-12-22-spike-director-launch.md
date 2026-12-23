# Spike: can a Director launch and end a team-lead session headless (R41)

Branch `spike/r41-director`. Source: ROADMAP R41 (M5), `docs/ideas/director-role.md` ("Spike first"), and the Architect's
riskiest questions in `2026-12-22-place-director-visionary.md`. Findings go in this doc under "Findings"; nothing else
merges.

Approved by the owner, 2026-12-22, with three decisions: the run launches the sessions itself (a Claude session starting
another is what the Director must do), and the owner approves each launch command at its permission prompt; each
launched session is capped at `--max-budget-usd 1`; and skipping all permission checks is allowed in the scratch
project only, as a comparison run in step D.

## Questions and what counts as yes or no

Machine: Ubuntu, Claude Code CLI 2.1.353. Flags below are from `claude --help`; what the help does not show is a
question for the run, not a guess. Each answer is "yes", "no" or "could not be confirmed, and why", with the command and
its output as evidence.

1. **Headless launch.** From a script, can one `claude -p` call (prompt, `--model` from the profile, cwd the change's
   worktree) start a `team-lead` session, run a full step to its end, and be ended by the launcher?
   - Yes: the lead reads the profile, edits a file and commits in the scratch worktree, the process exits 0, and the
     transcript or output names the model the profile sets. The launcher can also end a still-running session by its
     recorded pid and leave the worktree clean enough to read.
   - No: it needs a TTY, ignores the model or the folder, cannot run `team-lead`, or leaves a process the launcher
     cannot end by pid.
   - Also record, from the help: whether `--session-id`, `--bg` (with `claude logs`, `claude stop`) or plain `-p` gives
     the launcher the better handle (a known session id and a pid), and whether `--output-format` gives a result the
     script can parse.
2. **Permissions without prompts.** With the repo's allow-list and/or `--permission-mode` and `--allowedTools`, can a
   lead finish a step that needs `git` and `gh` with no human, without `--dangerously-skip-permissions`, and without
   running anything the profile's hard stops forbid? What does the session do at a prompt it cannot show?
   - Yes: the step completes with the narrowest setting that works (name it), and a command outside it is refused or
     stops the run visibly (non-zero exit or a recorded denial), not a hang and not silent.
   - No: it hangs or fails silently at a prompt, or only works with all permissions skipped. That is then an owner
     decision for R42, not a default; log it as one.
   - Check `--permission-prompts` and `--permission-mode` values in the help for what a headless run does by default.
3. **Per-session usage record.** Does one launched session leave a record (tokens, model) a script can read and tie to
   its change?
   - Yes: the launcher knows the session id before or at start, and the record (the session transcript on disk, or the
     output of `--output-format json`) gives tokens and model for that session only, which `team-usage` or a small
     script can total by change.
   - No: it needs the human's screen, or sessions in the same folder are mixed together.
4. **Looking in on a running session (read-only).** Can a second process read a running session's transcript or
   status (for example the transcript file, or `claude logs` if `--bg` is used) while it runs?
   - Yes: yes if it can read progress without touching the session. No: only kill and restart work.
   - Messaging a running lead is deferred to a later spike; do not try it here.

## Limits

- A throwaway scratch change in a throwaway project or worktree, made for this spike (a temp folder, `git init`, the
  installed team layers, one tiny change such as "add a line to a scratch file"). Never a real change, never this
  repository's changes or worktrees, never a real remote.
- No credentials: no tokens put in files, prompts or settings, and no `gh` against a real repository. For `gh`, use
  `gh --version` or `gh auth status` read-only, or a stand-in script named `gh` on the scratch `PATH` that logs its
  arguments. Any real login the run finds is not to be used, copied or printed.
- Skipping all permission checks (`--dangerously-skip-permissions`) is used once only, in the scratch project, as step
  D's comparison run (owner decision); never in this repository, and never proposed as R42's default without the
  owner. Nothing outside the scratch folder is written, and the profile's hard stops hold (nothing but `git` or a shell, with arguments from input;
  nothing sent outside the project).
- Nothing merged but this doc. No edits to core code, layers or installed files in this repository.
- Kill by recorded pid only, never by pattern (no `pkill`, `killall`, or `pgrep` into `kill`). Record each pid at
  launch (`$!`), and stop it with `kill <pid>` or `claude stop <id>`.
- Set `--max-budget-usd 1` on every launched session, and keep each lead step to one tiny task.
- The brief and findings name no project of the owner's.

## What the run does itself, and what needs the owner

The run (one role, on this branch) can do: read `claude --help` and the docs, build the scratch project, write the
launch script, and read transcripts and usage on disk.

By the owner's decision the run also starts the `claude -p` sessions, with `launch.sh`, in the scratch folder. The
owner approves each launch command at its permission prompt; that is their only manual step. Where the steps below say
"the owner runs", the run does it, and records what it saw as plain text. Say "not seen" if something does not appear;
do not guess.

**A. Setup.** The run writes `scratch/launch.sh` (outside the repository, in a temp folder it names) and a one-page
`RUN.txt`. The owner reads both and says go.
**B. Q1.** The owner runs `launch.sh step`: it starts one headless lead on the scratch change, records the pid and
session id, and waits. Report: exit code, the last 20 lines of output, the model named in the transcript, and whether
the scratch commit exists (`git log -1`).
**C. Q1, end by pid.** The owner runs `launch.sh long` (a prompt that keeps the lead busy), then `launch.sh stop`,
which kills the recorded pid only. Report whether the process is gone and the worktree readable.
**D. Q2.** The owner runs `launch.sh perm` three times: with the allow-list that should work, with one command outside
it, with no allow-list, and once with all permission checks skipped (scratch project only, for comparison). Report per run: completed, refused, hung (say after how long, then stop it by pid), and
the exact text of any denial. No `gh` against a real repository.
**E. Q3.** The owner runs `launch.sh usage`, and reports the file path and fields the record has (session id,
model, input and output tokens) and whether two sessions in the same folder show apart.
**F. Q4.** During C, the owner runs `launch.sh peek` from a second terminal and reports what it shows (the
transcript so far, or `claude logs`) and whether the session was disturbed.
**G. Clean up.** The owner deletes the scratch folder and says so; the run checks this repository is untouched
(`git status`).

## When to stop

- After drafting the launch script, stop and wait for the owner's go and then the report; do not guess at the answers.
- Stop when each of the four has an answer or "could not be confirmed, and why".
- Stop and ask if a step needs a login, a paid setting, a permission skip, or anything the owner has not agreed to, if a
  session will not end by pid, or if the results suggest the question was wrong. Do not widen it.
- Stop if the budget below is passed by half again.

## Token budget

About 150k (the profile's spike figure) for the run's own work (reading, the script, findings). The launched sessions
are on top, and each is capped by `--max-budget-usd 1` (owner decision). Record the cost with `team-usage`;
going over stops nothing.

## Findings

Run 2026-12-22 by the Architect, on Claude Code 2.1.353, Ubuntu. The scratch project was a `git init` folder under the
session scratchpad, with `openspec/config.yaml` and a `package.json` naming `@fission-ai/openspec` written by hand (no
network install), then `node scripts/install.mjs install --layers planning,delivery --target <scratch> --ref HEAD`
(worked; 32 files). A stand-in `gh` on the scratch `PATH` logged its arguments; no real `gh`, login or remote was used.
Every session ran with `--model sonnet --session-id <uuid> --max-budget-usd 1 --output-format json`, started in the
background by the script with `$!` recorded. The scratch folder is deleted and this repository's `git status` shows only
the untracked `.claude/worktrees/`. The run launched the sessions itself, as the owner decided.

**Q1. Headless launch: yes.**
- `claude -p "<prompt>" --model sonnet --session-id <uuid> ... --output-format json` with cwd the scratch project: exit
  0 in 5 s; the lead read `docs/team-profile.md` and the `team-lead` skill, appended a line and committed
  (`git log -1`: `999151a r41 step`). `modelUsage` names `claude-sonnet-5-5` (the profile sets no model, so Sonnet).
- End by pid: `long` session (pid 1128824) was visible with `ps` as `Sl`, then `kill 1128824` (SIGTERM, recorded pid
  only) left it gone within 2 s; `git status --short` in the scratch project was clean; stdout was empty (no result
  JSON on a kill), but the transcript on disk stayed readable.
- Handle: `--session-id <uuid>` plus `$!` is best. The launcher knows both before the first token, the transcript is
  named by the id, and the id is also in the JSON result. `--bg` with `claude logs` / `claude stop` is in the help but was
  not tried (plain `-p` met every test, and the brief did not ask for both). `--output-format json` gives one parseable
  object: `result`, `session_id`, `total_cost_usd`, `usage`, `modelUsage`, `permission_denials`, `terminal_reason`,
  `is_error`.
- Finding for R42: a lead given a one-line task read only the profile and skill; whether a real lead can drive a whole
  step this way is not shown by one tiny task.

**Q2. Permissions without prompts: yes, with limits.**
- Narrowest setting that worked: `--permission-mode dontAsk` plus `--allowedTools "Read Edit Bash(git add:*)
  Bash(git commit:*) Bash(git status:*) Bash(gh pr create:*)"`. The step edited, committed (`c0fde0d perm1`) and the stub
  `gh` logged `pr create --title t --body b`, cost $0.08, exit via `terminal_reason: completed`. (`acceptEdits` with a
  Bash allow-list also worked for the Q1 step.)
- A command outside the list is refused, not hung: `curl -s https://example.com | head -3` came back in
  `permission_denials` as `{'command': 'curl -s https://example.com | head -3'}`, the session finished normally,
  and its result said "denied ... don't-ask mode". Refusal is recorded, but the process still exits normally, so a
  launcher must read `permission_denials`, not the exit code.
- With no allow-list and the default mode, the headless run also did not hang: `Edit` came back "Claude requested
  permissions to write to .../scratch.txt, but you haven't granted it yet", recorded in `permission_denials`, and
  nothing was written (so `--permission-prompts host`, the default, behaves as deny when no host answers).
  `--permission-prompts none` was not tried.
- Allow-list rules match each command in a chain: a first try where the lead chained `echo >> f && git add && git
  commit` was refused whole because `echo` was not listed. R42 prompts must say one command per call, or the list must
  name every part.
- The comparison run with `--dangerously-skip-permissions` could not be confirmed: this machine's
  `/etc/claude-code/managed-settings.json` sets `"disableBypassPermissionsMode": "disable"`, the transcript shows
  `permissionMode: default` and the same Edit refusal. It was not worked around. It also means skipping all checks is
  not even available here, so R42 need not decide it for this machine.

**Q3. Per-session usage record: yes.**
- With `--session-id` the launcher knows the id at start. The transcript is
  `~/.claude/projects/<cwd with / and . turned into ->/<session-id>.jsonl`, one file per session, so two sessions in
  the same folder show apart by file name (five sessions in the one scratch folder gave five files). Assistant lines carry
  `message.model` and `message.usage` (`input_tokens`, `output_tokens`, `cache_read_input_tokens`,
  `cache_creation_input_tokens`) and every line carries `sessionId`. The killed `long` session's transcript had 21
  assistant lines, all `claude-sonnet-5-5`.
- A finished run's JSON gives the same totals plus `total_cost_usd` (Q1 step: 6 input, 453 output, 71,094 cache-read and
  19,941 cache-creation tokens, $0.0914). The transcript's per-line output tokens were not checked against the JSON
  total, so a script that sums transcript lines may over-count streamed lines; trust the JSON where it exists, and use
  the transcript only for a killed session.
- Tying to a change: the id is the key, so the launcher must write `change <-> session-id` itself (nothing in the
  record names the change).

**Q4. Looking in on a running session: yes, read-only.** `tail` of the transcript file from a second shell while the `long`
session ran showed 81 lines after 15 s, growing, with no effect on the session (it kept running until killed by pid).
`claude logs` was not tried (no `--bg`). The last lines of a transcript can be metadata records (`session-owner`,
`api-request-route`), so a peek should filter on `type` of `assistant` / `user`. Messaging was not tried, as the brief says.

**Cost.** Launched sessions shown in JSON totalled about $0.59 across eight finished runs (two reruns after the
chained-command refusal included); the killed `long` run shows no cost, as a kill leaves no result JSON. Each run was
far under the $1 cap. The run's own work was within the 150k budget.

**Proposals (Product and the owner decide).**
- R42: build the Director's launch as `claude -p --model <profile tier> --session-id <uuid> --max-budget-usd <n>
  --output-format json --permission-mode dontAsk --allowedTools <list>`, record `$!` and the uuid in a launcher-owned
  log keyed by change, and read `permission_denials`, `is_error` and `terminal_reason` from the JSON rather than the exit
  code. Stop by `kill <recorded pid>`.
- R42: write the allow-list per role as single commands (`git add`, `git commit`, `gh pr create`), and tell the lead to
  issue one command per call.
- R42 or the idea doc: usage is per session id, so `team-usage` needs a small reader that totals transcripts by
  the launcher's change-to-id log; the lead's own usage record is not the Director's source.
- Idea doc: note that all-permissions-skipped may be disabled by managed policy on the owner's machine, so the
  Director cannot rely on it; and that one tiny task does not show a full lead step, so the first R42 build should run a
  real small change in a scratch project before anything else is wired.
- Not tested, left for a later spike: `--bg` / `claude logs` / `claude stop`, `--permission-prompts none`, messaging a
  running lead, a lead running a whole delivery step.
- The scratch project's transcripts remain under `~/.claude/projects/` (outside the scratch folder, written by Claude
  Code itself); the owner may delete that folder.

## Product's proposed roadmap edits

The owner decides; ROADMAP.md and the idea doc are not edited here.

- R41: mark done (all four questions answered yes; Q2 yes with limits).
- R42 row: change the text. Start with "a real small change in a scratch project first", then the launch (a known
  session id, a recorded pid), per-role allow-lists of single commands, and usage read per session id from the launcher's
  change-to-id log. Keep the blockers (R30, R29).
- Untested `--bg` / `claude logs` and `--permission-prompts none`: wait for need; plain `-p` met every test.
- Messaging a running lead: wait; it is R43's need (word-for-word relay), so a short spike at the start of R43, not a new row.
- A lead running a whole delivery step: fold into R42 as its first slice (the scratch-project real change above).
- "Open for the owner", permission skips: close that half. Managed policy disables skipping here and `dontAsk` with an
  allow-list works. Keep the `director` layer installer question open.
- Next ready: R16 (owner's M3 exit run), then R36; R30 then R29 are the path to R42.

## Owner decisions

- 2026-12-22: Product's proposed roadmap edits approved as written ("Approve all").
- 2026-12-22: Next: R30, then R29, then R42, ahead of R16 and R36: "Recommended and don't wait for me. I'm going to
  bed." The lead runs them unattended, stopping only where the profile says the owner must.

## Usage

Brief: Architect, Sonnet, 23.5k tokens, 32 s. Run: Architect, Sonnet, 39.9k tokens, 207 s; launched sessions about $0.59
(eight finished runs, from their JSON results). Product's proposed edits: Sonnet, 16.4k tokens, 11 s. Main session not
captured (it runs in another project's session folder).
