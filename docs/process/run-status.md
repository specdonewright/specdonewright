# Run status

For a fresh session. Read this, then the [owner queue](owner-queue.md). A Claude Code session's memory stays where it
ran; this file carries what a new session needs.

## Where things stand

- The latest release is `v0.1.7` (the `director` layer, R30, R29). The team is installed here from `v0.1.5`
  ([profile](team-profile.md)); reinstalling from `v0.1.7` is the owner's step. Restart Claude Code in this folder to
  load it.
- **Next:** the roadmap's [Ready list](../../ROADMAP.md#ready-list), first row first. Run `git pull --ff-only` first.
  Start in a fresh session: `/model sonnet`, then `/team-lead` ("start <row>"). Rate its complexity from the drafted
  proposal (profile). Once the `director` layer is installed here, a change can be launched from it instead.
- **In progress:** the R36 Copilot spike, on branch `spike/r36-copilot` (worktree `.claude/worktrees/spike-r36-g1`),
  brief in `docs/planning/2026-12-14-spike-copilot-agents.md` there. Steps A and B are recorded; C, D and the CLI half
  of F wait on the owner's runs. It answers issue #9.
- Changes in `layers/` after a tag reach the installed copy only when the owner reinstalls from the next tag.
