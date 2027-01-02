# Headless Claude Code lead

What a lead run with `claude -p` and `--permission-mode dontAsk` can and cannot do. Seen on Claude Code 2.1.353, Ubuntu;
recheck after an upgrade. Sources: the [review notes](../../openspec/changes/archive/2026-12-23-director-launch/review-notes.md) of the
`director-launch` change and the [launch spike](../planning/2026-12-22-spike-director-launch.md) (Findings).

- A session is started with `--session-id <uuid>` and its pid kept from `$!`; `kill <pid>` (SIGTERM) ends it within
  seconds and leaves the worktree clean, but writes no result JSON. The transcript is
  `~/.claude/projects/<cwd, / and . as ->/<id>.jsonl`, one file per session, and can be read while it runs.
- `--output-format json` gives one object: `result`, `session_id`, `total_cost_usd`, `usage`, `modelUsage`,
  `permission_denials`, `terminal_reason`, `is_error`. Its `total_cost_usd` includes the lead's agents and matched the
  recorded usage cost. Nothing in the record names the change; the launcher must keep the change-to-id map.
- A command outside the allow-list is refused and recorded in `permission_denials`; the run does not hang and still
  exits 0. Read `permission_denials`, never the exit code. With no allow-list and the default mode, edits are refused
  the same way.
- Allow-list rules match each command of a chain, so `a && b` is refused if either part is unlisted: tell the lead one
  command per call. Agents the lead calls are bound by the same list.
- A launched lead learns the allow-list only by being refused, and may read one refused command as "all Bash denied" or
  not know an allowed equivalent (`git switch` for `git checkout`). Name the allowed commands in its prompt. A session
  may also call `npx --no-install openspec` rather than `npx openspec`, so allow both.
- A fresh scratch folder under `claude -p` has loaded neither `CLAUDE.md` nor `AGENTS.md`, and has also loaded them, both
  on 2.1.358; why is not known. Check what a run loaded, or pass the rules in with `--append-system-prompt`
  ([`add-apprentice` notes](../../openspec/changes/archive/2027-01-01-add-apprentice/review-notes.md),
  [`add-director-sessions` notes](../../openspec/changes/archive/2027-01-02-add-director-sessions/review-notes.md)).
- A file in `.claude/team/` that nothing imported was not loaded; with `@<its path>` in the `CLAUDE.md` block it was. A
  core file meant for every session needs that import. Seen headless on Haiku; not in an interactive session or an agent
  started inside one ([notes](../../openspec/changes/archive/2027-01-02-add-director-sessions/review-notes.md), "Q14 checked").
- Under `dontAsk`, `Write` to anything under `.claude/` is refused even when `Write` is allowed, the folder is passed
  with `--add-dir` and a path-scoped rule is added. A file at `<root>/.director/` or inside the worktree is written.
  This catches this product's own source under `layers/*/.claude/`, for edits too: ask the owner how before an unattended
  change to it ([`keep-what-lasts` notes](../../openspec/changes/archive/2027-01-01-keep-what-lasts/review-notes.md), Q27).
- `--disallowedTools` with `Bash(git push ...)` rules refuses `--force`, `-f`, `+main` and `--delete` in any argument
  position. It does not stop `git push origin :branch` (deletes a remote branch; a colon in a rule's command does not
  match), nor `--force-with-lease`, `--force-if-includes`, `-fu`, `-uf`. Bound those on the remote, not in the list.
- `gh pr merge` runs under `dontAsk` when the project's own settings allow it. A whole change (plan, build, push,
  pull request, merge, archive) has run headless on Sonnet for about $2.50 across seven runs.
- The real `gh` was not authenticated in the scratch runs; a stand-in on `PATH` answered. Real `gh` auth headless is
  unverified.
- Managed policy can disable `--dangerously-skip-permissions` (`disableBypassPermissionsMode`); do not rely on it.
- Not seen: a stalled session, the spend cap (`--max-budget-usd`) being hit, `--bg` with `claude logs` or
  `claude stop`, `--permission-prompts none`.
