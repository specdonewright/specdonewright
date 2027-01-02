# Run status

For a fresh session. Read this, then the [owner queue](owner-queue.md). A Claude Code session's memory stays where it
ran; this file carries what a new session needs.

## Where things stand

- The team is installed here from `v0.1.7`, with the `planning`, `delivery` and `director` layers
  ([profile](team-profile.md)). Restart Claude Code in this folder to load it. The latest release is `v0.1.10`
  ([changelog](../../CHANGELOG.md)): the owner queue's `add-apprentice` trial needs a reinstall from it; the other
  after-reinstall checks there can be run now.
- **Next:** the roadmap's [Ready list](../../ROADMAP.md#ready-list), first row first. Run `git pull --ff-only` first.
  Start in a fresh session: `/model sonnet`, then `/team-lead` ("start <row>"). Rate its complexity from the drafted
  proposal (profile). Or launch a change from `/team-director`; the first launch here in `manual`, after the branch
  protection the roadmap's [Open for the owner](../../ROADMAP.md#open-for-the-owner) asks for.
- **In progress:** the R36 Copilot spike, on branch `spike/r36-copilot` (worktree `.claude/worktrees/spike-r36-g1`),
  brief in `docs/planning/2026-12-14-spike-copilot-agents.md` there. Steps A and B are recorded; C, D and the CLI half
  of F wait on the owner's runs. It answers issue #9.
- Changes in `layers/` after a tag reach the installed copy only when the owner reinstalls from the next tag.
