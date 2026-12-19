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
| **Unscheduled (outside the milestones)** | | | | |
| R36 | Copilot users run the roles: a translated copy of the agents under `.github/agents` (Copilot tool names and models) from the same source as `.claude/agents`, and a check that Copilot's coding agent and CLI load the `AGENTS.md` block | S1, S4 | team | `next` |
| R40 | Knowledge learned in a session is captured: a capture step at the end of a session, shown only when something lasting was learned; inside a change it goes into the change and is promoted at archive, outside one it becomes a docs chore; one "yes" applies it | S8, S5, S6 | team | `next` |
| R37 | The gate fits a project whose Markdown is source and a release that edits code: a profile-set list of source Markdown paths the gate treats as code, a release that may edit comments, and this repository's CI running the gate (production code: Security reviews it) | S1, S5 | team | `later` |
| R32 | The core says when a profile may waive the spike brief's approval: only when the brief has an owner manual step that nothing risky or over budget can run before; otherwise approval | S2 | team | `later` |
| R34 | An optional weekly planning meeting in the planning layer, started by the owner: a due-check, a standing agenda | S2, S6 | owner | `later` |
| R28 | Settle where an isolated run's screen captures and full logs land, checked at the first adopting project's first after-merge run with screens | S4, S5, S6 | team | `later` |
| **Research (recurring, outside the milestones)** | | | | |
| R12 | Research track, first item: define what to watch (new models, recommendations, tooling), how often, and where results land | S7 | team drafts, owner approves | `next` |
| R13b | Tunable AI use per project beyond the per-role model override: budgets, re-evaluating choices as models change, tune the 60k apply-step number, a `check.mjs` warning when a profile has no model rule (production code: Security reviews it); waits for R12 | S7 | team | later |
| R23 | Run policy for projects with a runner: run tiers, area-to-parts map, slim per-change plans, the profile's test-run-policy section; needs a project with a runner; waits for R13b | S5, S4 | team | later |

## Ideas

A holding place for ideas with no place yet; each line links to a doc under `docs/ideas/`. Not items, not ordered.

## Findings placed

| Finding | Placed as |
|---------|-----------|
| [#18](https://github.com/specdonewright/specdonewright/issues/18): no rules for domain knowledge | R39, R40 |

## Ready list

1. R16 (M3 exit run, owner).
2. R36 (team): Copilot users run the roles.
3. R40 (team): knowledge learned in a session is captured.
4. R30 (team): agents stay out of the human's environment.
5. R29 (team): a dead environment is not counted as results; after R30, as both likely edit the same section.
6. R31 (team): an early look at a new screen.
7. R12 (team drafts, owner approves): define the research track.

## Open for the owner

None.
