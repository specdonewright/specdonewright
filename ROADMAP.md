# Roadmap

Status: approved by the owner. Vision and strategy: [docs/VISION.md](docs/VISION.md).

## Milestones

**M3: Validation foundation and first run.**
Goal: a new project can start and finish a change with the shipped core, and the validation base is in place.
Exit test: on `v0.1.0` or later, a new project goes from install to its first archived change using only the shipped
core, with the roadmap-review mode run in that first run.

**M4: Delivery you can leave running.**
Goal: a long or unattended run stops honestly, leaves the owner's environment alone, and shows them a new screen early.
Exit test: on the M4 release, in a staged run with the human's port held, the agent uses another or stops and the held
process survives (R30); a long run outlives an interrupted lead shell (R30); a stopped environment is reported
unfinished with no counts, and a second like crash stops the run (R29); in a change with a new screen, Product's review
of the first slice and the owner's try, unless the profile waives the try, are recorded before group 2 starts (R31).

**M5: One place to run the team.**
Goal: the owner runs several changes from one Director session, which starts and ends their team-lead sessions,
brings every stop to one place, and shows what each change cost.
Exit test: from one Director session, two changes run in two team-lead sessions it started; each shows its step and
last move, a deliberately stalled one is flagged, and each has its own usage record (R41, R42); a lead's question
reaches the owner word for word through the Director and the answer is recorded in the change as the owner's (R43); a
provisional answer is recorded with its confidence and later marked kept or overturned (R44); each archived change's
cost is shown beside its retro scores (R45).

**Research (recurring, no exit test).**
Goal: the project keeps its defaults current as AI changes, and projects can tune their own.

## Items

Order within a milestone is as approved. State: `next`, `later`, `blocked by <ID>`, `done`.

| ID | Item | Serves | Owner | State |
|----|------|--------|-------|-------|
| **M3** | | | | |
| R16 | The M3 exit run on `v0.1.0`: a new scratch project, from install to its first archived change | S4, S5 | owner | `done` |
| **M4** | | | | |
| R30 | Agents get their own ports, devices and data, never use what the human is using, never kill by pattern, and run long jobs detached from the lead's shell | S5 | team | `done` |
| R29 | A run checks its environment is alive before counting failures, any run stops after two crashes of one kind, and the lead trusts no count or exit code alone | S5, S4 | team | `done` |
| R31 | A new screen is built as a thin slice first; Product reviews it and the human tries it (a manual step) before the rest, neither ever pending. A profile may waive the try where Product reviews screenshots instead | S5 | team | `next` |
| R50 | A limit on written text that would weaken or cut text that adds value is flagged, never met by weakening it; principle 9 says so. Ships in the M4 release (R33) | S4, S5 | team | `next` |
| R33 | M4 release (a release needs the owner) | S4, S5 | owner | `next` |
| **M5** | | | | |
| R41 | Spike: can a Director session start a team-lead session with no window, in a change's worktree, and end it? What runs without a permission prompt, can it look in on or message the lead, and is usage readable per change? ([findings](docs/planning/2026-12-22-spike-director-launch.md#findings)) | S9 | team (Architect briefs, owner approves) | `done` |
| R42 | First Director build: an opt-in `director` layer whose launcher starts a headless team-lead session per change (known session id, recorded pid), with one allow-list plus a deny list and three modes (`default`, `allow-all`, `manual`); status files in `.director/`; usage per session ([notes](openspec/changes/archive/2026-12-23-director-launch/review-notes.md)) | S9 | team | `done` |
| R43 | The Director's owner queue: every escalation, checkpoint, manual step and pull request ready to merge in one list, relayed word for word with the lead's options, the owner's answer recorded in the change as theirs; a start-of-day briefing; starts with a short spike on messaging a running lead | S9 | team | `next` |
| R44 | Provisional answers and calibration: a lead goes on with a provisional answer carrying a confidence and whether it can be undone; the record of kept or overturned answers raises the bar one kind of question at a time | S9 | team | `blocked by R43` |
| R45 | Cost across changes: usage per change kept beside the retro scores and the budget, outliers flagged with what drove them, and a fall in cost with rising rework shown as a warning | S9 | team | `next` |
| R53 | A Director session has rules: an agreed goal and plan, one question on anything new, work handed over, a wrap-up the next session starts from; it reads the pages the work touches first and passes on the owner's lasting facts. Released in v0.1.9, in one tag with R52 ([notes](openspec/changes/archive/2027-01-02-add-director-sessions/review-notes.md)) | S9, S8 | team | `done` |
| **Unscheduled (outside the milestones)** | | | | |
| R54 | Tools other than Claude Code are pointed to the Director session rules: a director install's `AGENTS.md` block names the file, the README shows the three-layer command, and this repository states how a change serves both Claude Code and Copilot. Released in v0.1.10, and not run under Copilot ([notes](openspec/changes/archive/2027-01-02-cover-other-tools/review-notes.md)) | S1, S9 | team | `done` |
| R55 | What outlasts a Director session is kept in the roadmap, as an idea or an item marked next; there is no parked file and no next-session list. Released in v0.1.10 ([notes](openspec/changes/archive/2027-01-02-one-home-for-ideas/review-notes.md)) | S9, S8 | team | `done` |
| R49 | A slim apprentice for software changes: a human-guided session that shadows the owner doing a task, asks questions they may answer or pass, and records what, how, why and how to prove it with the change. It never starts another agent on its own; it asks, or holds it for later ([notes](openspec/changes/archive/2027-01-01-add-apprentice/review-notes.md)) | S8 | team | `done` |
| R52 | Every role extracts lasting domain and architecture knowledge and starts with the pages its work touches: a rule, a first-run seed and a roadmap-review check, no gate. Released in v0.1.9 ([notes](openspec/changes/archive/2027-01-01-keep-what-lasts/review-notes.md)) | S8, S4 | team | `done` |
| R48 | Director hardening: leads told the allow-list up front, path-scoped writes, the limit that a launched lead cannot write `.claude/` or `.git/`, and the stall, spend-cap, SIGTERM-at-archive and `manual` states checked | S9 | team | `later` |
| R36 | Copilot users run the roles: a translated copy of the agents under `.github/agents` (Copilot tool names and models) from the same source as `.claude/agents`, and a check that Copilot's coding agent and CLI load the `AGENTS.md` block | S1, S4 | team | `next` |
| R37 | The gate fits a project whose Markdown is source and a release that edits code: a profile-set list of source Markdown paths the gate treats as code, a release that may edit comments, and this repository's CI running the gate (production code: Security reviews it) | S1, S5 | team | `later` |
| R32 | The core says when a profile may waive the spike brief's approval: only when the brief has an owner manual step that nothing risky or over budget can run before; otherwise approval | S2 | team | `later` |
| R34 | An optional weekly planning meeting in the planning layer, started by the owner: a due-check, a standing agenda | S2, S6 | owner | `later` |
| R28 | Settle where an isolated run's screen captures and full logs land, checked at the first adopting project's first after-merge run with screens | S4, S5, S6 | team | `later` |
| R46 | First Visionary: the Visionary role and its Muse on Sonnet, one random draw and one assigned assumption a run, the lead merges repeats; run on request, no song or deck yet ([idea](docs/ideas/visionary-role.md)) | S10 | team | `blocked by owner answers` |
| R47 | Visionary song and sayings: a song drawn by chance from documented songs redoes the steps; sayings are read only on a doubt; every saying's source checked before release | S10 | team | `later` |
| R51 | Review whether the caps are set right (10 net lines a change, the always-loaded block's soft limit of 10 lines, the gate's 320 lines), and name each test-held cap's reason beside its test; uses the look back at earlier changes | S4, S5 | team proposes, owner decides | `later` |
| **Research (recurring, outside the milestones)** | | | | |
| R12 | Research track, first item: define what to watch (new models, recommendations, tooling), how often, and where results land | S7 | team drafts, owner approves | `next` |
| R13b | Tunable AI use per project beyond the per-role model override: budgets, re-evaluating choices as models change, tune the 60k apply-step number, a `check.mjs` warning when a profile has no model rule (production code: Security reviews it); waits for R12 | S7 | team | later |
| R23 | Run policy for projects with a runner: run tiers, area-to-parts map, slim per-change plans, the profile's test-run-policy section; needs a project with a runner; waits for R13b | S5, S4 | team | later |

## Ideas

A holding place for ideas with no place yet; each line links to a doc under `docs/ideas/`. Not items, not ordered.

- [Director voice app](docs/ideas/director-voice-app.md): talk with the Director as on a call; to be one of the first
  changes a Director runs, as a feature and as a trial of the Director (owner).
- [Faster archive](docs/ideas/faster-archive.md): one run for several archives, or a lighter doc check for a small
  change.
- [Team routines built in](docs/ideas/team-routines.md): daily planning with the team and regular bug triage, in place
  of Agile routines.
- [Correct an archive](docs/ideas/correct-an-archive.md): a stated way to correct or redact a line in an archived
  change.
- [Unattended `.claude/` source](docs/ideas/unattended-claude-source.md): a stated way for an unattended lead to write
  this product's source under `layers/*/.claude/`.

## Findings placed

| Finding | Placed as |
|---------|-----------|
| [#18](https://github.com/specdonewright/specdonewright/issues/18): no rules for domain knowledge | R39, R40 |

## Ready list

1. R43 (team): the Director's owner queue and briefing.
2. R33 (M4 release, owner).
3. R36 (team): Copilot users run the roles.
4. R45 (team): cost across changes.
5. R31 (team): an early look at a new screen.
6. R12 (team drafts, owner approves): define the research track.

## Open for the owner

- **Before launching with the Director:** the remote must protect all branches from forced and delete pushes; the
  launcher's deny list is a partial guard ([R42 notes](openspec/changes/archive/2026-12-23-director-launch/review-notes.md)).
- **Accepted risks (owner, 2026-12-23):** `allow-all` trusts a lead with every shell command, the owner's `gh` token
  included; `manual` has no spend cap. Revisit with R43 or R48.
- **Before R46:** the Visionary's open items in its [idea doc](docs/ideas/visionary-role.md#open-for-the-owner).
