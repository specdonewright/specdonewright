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
| R16 | The M3 exit run on `v0.1.0`: a new scratch project, from install to its first archived change | S4, S5 | owner | `next` |
| **M4** | | | | |
| R30 | Agents get their own ports, devices and data, never use what the human is using, never kill by pattern, and run long jobs detached from the lead's shell | S5 | team | `next` |
| R29 | A run checks its environment is alive before counting failures, any run stops after two crashes of one kind, and the lead trusts no count or exit code alone | S5, S4 | team | `next` |
| R31 | A new screen is built as a thin slice first; Product reviews it and the human tries it (a manual step) before the rest, neither ever pending. A profile may waive the try where Product reviews screenshots instead | S5 | team | `next` |
| R33 | M4 release (a release needs the owner); waits for the M3 exit run | S4, S5 | owner | `blocked by R16` |
| **M5** | | | | |
| R41 | Spike: can a Director session start a team-lead session with no window, in a change's worktree, and end it? What runs without a permission prompt, can it look in on or message the lead, and is usage readable per change? ([findings](docs/planning/2026-12-22-spike-director-launch.md#findings)) | S9 | team (Architect briefs, owner approves) | `done` |
| R42 | First Director build, first slice a real small change in a scratch project: the Director launches a lead per change (known session id, recorded pid) with per-role allow-lists of single commands; each lead writes a status file; a stall is flagged; usage read per session id; ends at archive | S9 | team | `blocked by R30, R29` |
| R43 | The Director's owner queue: every escalation, checkpoint, manual step and pull request ready to merge in one list, relayed word for word with the lead's options, the owner's answer recorded in the change as theirs; a start-of-day briefing; starts with a short spike on messaging a running lead | S9 | team | `blocked by R42` |
| R44 | Provisional answers and calibration: a lead goes on with a provisional answer carrying a confidence and whether it can be undone; the record of kept or overturned answers raises the bar one kind of question at a time | S9 | team | `blocked by R43` |
| R45 | Cost across changes: usage per change kept beside the retro scores and the budget, outliers flagged with what drove them, and a fall in cost with rising rework shown as a warning | S9 | team | `blocked by R42` |
| **Unscheduled (outside the milestones)** | | | | |
| R36 | Copilot users run the roles: a translated copy of the agents under `.github/agents` (Copilot tool names and models) from the same source as `.claude/agents`, and a check that Copilot's coding agent and CLI load the `AGENTS.md` block | S1, S4 | team | `next` |
| R37 | The gate fits a project whose Markdown is source and a release that edits code: a profile-set list of source Markdown paths the gate treats as code, a release that may edit comments, and this repository's CI running the gate (production code: Security reviews it) | S1, S5 | team | `later` |
| R32 | The core says when a profile may waive the spike brief's approval: only when the brief has an owner manual step that nothing risky or over budget can run before; otherwise approval | S2 | team | `later` |
| R34 | An optional weekly planning meeting in the planning layer, started by the owner: a due-check, a standing agenda | S2, S6 | owner | `later` |
| R28 | Settle where an isolated run's screen captures and full logs land, checked at the first adopting project's first after-merge run with screens | S4, S5, S6 | team | `later` |
| R46 | First Visionary: the Visionary role and its Muse on Sonnet, one random draw and one assigned assumption a run, the lead merges repeats; run on request, no song or deck yet ([idea](docs/ideas/visionary-role.md)) | S10 | team | `blocked by owner answers` |
| R47 | Visionary song and sayings: a song drawn by chance from documented songs redoes the steps; sayings are read only on a doubt; every saying's source checked before release | S10 | team | `later` |
| **Research (recurring, outside the milestones)** | | | | |
| R12 | Research track, first item: define what to watch (new models, recommendations, tooling), how often, and where results land | S7 | team drafts, owner approves | `next` |
| R13b | Tunable AI use per project beyond the per-role model override: budgets, re-evaluating choices as models change, tune the 60k apply-step number, a `check.mjs` warning when a profile has no model rule (production code: Security reviews it); waits for R12 | S7 | team | later |
| R23 | Run policy for projects with a runner: run tiers, area-to-parts map, slim per-change plans, the profile's test-run-policy section; needs a project with a runner; waits for R13b | S5, S4 | team | later |

## Ideas

A holding place for ideas with no place yet; each line links to a doc under `docs/ideas/`. Not items, not ordered.

None now; the Director is M5 (R41 to R45) and the Visionary is R46 and R47, each with its idea doc.

## Findings placed

| Finding | Placed as |
|---------|-----------|
| [#18](https://github.com/specdonewright/specdonewright/issues/18): no rules for domain knowledge | R39, R40 |

## Ready list

1. R30 (team): agents stay out of the human's environment; on the path to R42.
2. R29 (team): a dead environment is not counted as results; after R30, as both likely edit the same section.
3. R42 (team): the first Director build, once R30 and R29 are done ([spike](docs/planning/2026-12-22-spike-director-launch.md)).
4. R16 (M3 exit run, owner).
5. R36 (team): Copilot users run the roles.
6. R31 (team): an early look at a new screen.
7. R12 (team drafts, owner approves): define the research track.

## Open for the owner

- **Before R42:** the Director as a new `director` layer changes what the installer writes (an escalation trigger)
  ([notes](docs/planning/2026-12-22-place-director-visionary.md)).
- **Before R46:** the Visionary's open items in its [idea doc](docs/ideas/visionary-role.md#open-for-the-owner).
