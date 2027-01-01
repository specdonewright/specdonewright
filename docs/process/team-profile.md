# Agent team profile: SpecDoneWright

**Status: experimental, version 0.** SpecDoneWright's profile for the team that develops SpecDoneWright. Kept short on
purpose: a rule here is the decision, with who and when; its history lives in the change's review notes and the
[trials log](team-trials.md).

## This repository builds the team that works on it

Every role reads this first.

- **`layers/`, `templates/` and `scripts/` are the source.** A change to a role, skill, schema or the installer is made
  there.
- **The installed copy is never edited:** the files listed in `.claude/team/manifest.json` (under `.claude/` and
  `openspec/schemas/team-driven/`), pinned at the version the manifest names. They are the team doing the work.
  `npm run team:check` fails on an edit, and the next install overwrites it.
- **Only the owner reinstalls,** from a tag, after a release:
  `node scripts/install.mjs install --target . --layers planning,delivery --ref <tag>`. A change to `layers/` does not
  change the agents running it.
- **Findings** go straight into [docs/findings/](../findings/README.md), on a branch per batch.
- `.claude/commands/opsx/` and `.claude/skills/openspec-*` come from `openspec init`; leave them to OpenSpec.

## Why SpecDoneWright exists

SpecDoneWright is a team of AI role agents that lets owners build production-grade software with AI; the vision and
strategy are in [docs/VISION.md](../VISION.md).

## Doc map

| Doc role | File |
|----------|------|
| vision | [docs/VISION.md](../VISION.md) |
| roadmap | [ROADMAP.md](../../ROADMAP.md) |
| principles | [docs/PRINCIPLES.md](../PRINCIPLES.md) |
| architecture | [README.md](../../README.md) |
| branching | This profile's [checkpoints](#checkpoints) |
| security | This profile's [security scope](#security-scope) |
| test-plan | None yet; `npm test` and `npm run team:check` are the checks |
| ux, device-testing, help | Not used: no UI, and no users but the projects that install it |
| trials | [team-trials.md](team-trials.md) |
| knowledge | [Headless Claude Code lead runs and their permission limits](../knowledge/headless-claude-lead.md) |
| knowledge | [Claude Code skill header settings](../knowledge/skill-headers.md) |

Also read when relevant: [findings](../findings/) (input, never requirements), [ideas](../ideas/), the
[run status](run-status.md) and the [owner queue](owner-queue.md).

## Roles

- **Enabled:** Product, Architect, Engineer, SQE, Security. **Not used:** Data and Backend (no stored data, no server).
- **Engineer:** one discipline: Node 22+ ESM, no runtime dependencies, `node:test` beside the code in `scripts/`. Files
  under `layers/` are code too: a change to one changes every installed team.
- **Models (owner):** Sonnet for every role, Security included (the Architect's exception is below). `team-lead` sets
  the model on each call.
- **Main session (owner):** each change starts in a fresh session, and `team-lead` runs on Sonnet (`/model sonnet`
  before `/team-lead`), switching to Opus only for a hard escalation, which the retro notes.
- **Architect's model by complexity (owner):** `team-lead` rates the change in `review-notes.md` from the drafted
  proposal, and again if its scope changes. **Complex** if it changes what the installer writes or removes, the schema,
  how roles hand off, or both layers at once, or has real open questions. Complex runs the Architect on Opus for the
  first review and design (tasks, and revising or confirming named blockers, on Sonnet); everything else on Sonnet,
  moving up on an open design question, the round cap or design rework. Tasks run on Sonnet, not Opus.

## Security scope

**Production code** is `scripts/install.mjs`, `scripts/semver.mjs`, `layers/planning/.claude/team/check.mjs`,
`layers/delivery/.claude/team/gate.mjs`, `layers/delivery/.claude/skills/team-usage/usage.mjs` and
`layers/director/.claude/team/director.mjs`: they
write into, or run inside, other people's projects, as does the header of
`layers/delivery/.claude/skills/team-apprentice/SKILL.md`. Security reviews a pull request that changes them.

**Hard stops:** an install that writes or deletes outside its target; running anything but `git`, or a shell, with
arguments built from input; a layer file telling an installed agent to send a project's content outside the project.

**Exception (owner, 2026-12-23):** `layers/director/.claude/team/director.mjs` may start `claude` with no shell, from
fixed arguments whose only inputs are a change name that matches a fixed pattern and names an existing worktree, a
model tier from a fixed list, a permission mode from a fixed list (`default`, `allow-all`, `manual`), and a generated
session id. In `manual` it starts `gnome-terminal` with fixed arguments that run that `claude` directly. It ends a
process only by its recorded pid (in `manual`, found by that session id among the user's own processes), after
checking that the pid is still that session. Security reviews every change to it.

**Not a finding:** what a role or skill advises, and the tests' temporary folders.

## Escalation triggers (in addition to the core's)

Stop and ask the owner before: a version bump, tag or release; reinstalling the team here; changing the supported
OpenSpec range; changing what the installer writes into or removes from a project; editing another repository.

## Checkpoints

None (owner): when every role accepts, work moves on. Projects only see a change when the owner tags and they
reinstall, so merging to `main` is low-risk.

- **Merging:** `team-lead` merges a pull request when CI passes and reviews leave no blocker, and lists each merge.
  Never one Security flags, and never a draft. CI is `.github/workflows/ci.yml`: one job, `checks`, runs `npm ci`,
  `npm test` and `npm run team:check` on pull requests to `main`. `checks` is **required** on `main`; admin bypass is
  allowed, so the owner can override.
- **Wait for CI** with a loop that first sees the checks registered, then sees them pass; `gh pr checks --watch` alone
  can return before any starts.
- **After a merge:** worktrees live under `.claude/worktrees/`, and this repo merges with merge commits, so a plain
  delete of the local branch works.
- **`gh pr merge`** is allowed in `.claude/settings.local.json` (not committed).

## Token budget

A change is measured by its cost from the `team-usage` skill (recorded, or missing), with `/usage`'s Session block read
by the owner as the fallback; the skill also gives the split by role, and agents' completion-notice tokens serve the
limits below during a run. **No cost budget yet:** set after two or three changes. A planning or review agent past
about **100k** is not continued; a fresh one starts with a narrow prompt. A build group one agent cannot finish in
about **150k** is split. A spike gets about **150k**. An apply step that edits an existing doc gets about **60k**; a
long rewrite is split by section, a few sections per run. Going over stops nothing.

## When to call each role

Product, Architect, Engineer and SQE on every change. Security on pull requests that touch the production code above.

## Trial

Every change run here is scored on the rubric below, and logged in the [trials log](team-trials.md).

### Rubric

Each item scores 0, 1 or 2. The owner scores items marked *owner*; `team-lead` fills in the counts.

| Item | 0 | 1 | 2 |
|------|---|---|---|
| **Works** | Output unusable | Usable after repair | Validates and is used as it stands |
| **Matches the intent** *(owner)* | Misses what was asked | Right, with gaps | What the owner wanted |
| **Rework** | Past the cap, or rewritten by the owner | Second round, or owner edits | First round, few edits |
| **Reviews found real problems** *(owner)* | Found nothing, or mostly noise | Some real findings | Found what the owner would have |
| **Escalations and manual prompts** *(owner)* | Missed one, or mostly noise | Some noise | Asked only what was needed, in batches |
| **Worth the cost** *(owner)* | Far too costly | Acceptable | Clearly worth it |

Also recorded, not scored: cost and tokens per role, rounds per artifact, skipped roles, and escalations and manual
prompts by count.
