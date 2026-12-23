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

(Written after the owner's report: the four answers with evidence; the narrowest permission setting that worked; what
R42 and the idea doc should change. Product proposes roadmap edits; the owner decides.)
