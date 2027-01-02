# any-session-rules Specification

## Purpose
Every session in a project with the delivery layer, whichever tool or command starts it, is told to run changes through the team, and every pull request is checked by a gate. The first is a short block in `AGENTS.md` and `CLAUDE.md`; the second is a script the project's pipeline runs, so a process-skipping pull request fails even where a session ignored the block. Each scenario names the test that checks it, or is marked read or manual.

## Requirements
### Requirement: An always-loaded block sends every session through the team
A project with the delivery layer SHALL have a block in `AGENTS.md` and a block in `CLAUDE.md` that every session loads without being asked. The `CLAUDE.md` block SHALL import `AGENTS.md`, so Claude Code loads the rules even though it reads `AGENTS.md` only when there is no `CLAUDE.md`. The block SHALL tell a session to run each change with `team-lead` and its role agents, whichever tool or command starts it (`/opsx:*` included); to write no artifact or change code outside a role; to treat only a chore as needing no change; and to make every pull request pass `npm run team:gate`, without editing `.claude/team/` or weakening the step that runs the gate. It SHALL say that the apprentice (`/team-apprentice`), when the owner starts it, is such a role for a change's code only, not for its artifacts. In a tool that cannot start role agents, it SHALL tell the session to run `team-lead`'s steps itself, one role at a time, reading each role's skill first and recording the role in the review notes. The block SHALL point to the rules in `.claude/team/` and the profile and SHALL NOT restate them.

#### Scenario: A plain Claude Code session
- **WHEN** a session starts in a project whose `CLAUDE.md` holds the block, and the user runs `/opsx:propose` without `team-lead`
- **THEN** the session has the block's text loaded, including through the `CLAUDE.md` import of `AGENTS.md`
- **AND** the text tells it to run the change with `team-lead`, since `/opsx:*` does not replace it
- Checked by `scripts/block.test.mjs`: "The CLAUDE.md block is the one line @AGENTS.md, outside a code span" and "The AGENTS.md block tells a session to run a change with team-lead and says /opsx:* does not replace it". These read the block text and the import line; they do not show that a tool loads a file.
- Checked manually: lead, headless at the owner's instruction, 2026-12-05 (owner's group 6). In a trusted copy of a scratch project with a fresh delivery install, `claude -p` named `CLAUDE.md` (the `@AGENTS.md` import) and `AGENTS.md` and quoted the block's heading; `/opsx:propose add a hello page` was answered with "AGENTS.md says `/opsx:*` doesn't replace `team-lead`, so I'll run this change through the team-lead skill", and it started `team-lead`. A folder not told to trust loads no project instructions (review notes row 49), so only the gate holds there; R36 reads it again.

#### Scenario: A Copilot session
- **WHEN** a Copilot session starts in a project with the block in `AGENTS.md`
- **THEN** `AGENTS.md`, the file that tool reads, holds the same rules a Claude Code session gets
- **AND** the pull request it opens must still pass the gate
- Checked by `scripts/block.test.mjs`: "A fresh delivery install puts the same block text in AGENTS.md as the layer source" and "The block names npm run team:gate"; the gate scenarios below cover the pull request passing the gate. This reads the block text only: that Copilot loads `AGENTS.md` unasked is not checked here (R36).

#### Scenario: A tool that cannot start role agents
- **WHEN** a session in such a tool is asked for a change
- **THEN** the block tells it to run `team-lead`'s steps itself, one role at a time, reading that role's skill and acting only as that role for the step
- **AND** it does not tell the session to stop
- Checked by `scripts/block.test.mjs`: "The block gives the one-role-at-a-time rule: read the role's skill, act only as that role, record it; no stop" and "Every backticked path in the block exists in the delivery install tree". A read of the text: whether a model follows it is not checked (R36).

#### Scenario: A session where the owner started the apprentice
- **WHEN** the owner has started `/team-apprentice` and directs the session to write code for the task
- **THEN** the loaded rules name the apprentice as a role for a change's code only, not for its artifacts, so writing that code does not break them
- **AND** the rules on chores and on the gate are unchanged, and no other session is excused from `team-lead`
- Checked by `scripts/block.test.mjs`: "U5: the block names the apprentice as a role for code only, if the owner starts it; the other rules are unchanged". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turns 2 and 3 passed (Sonnet): code written, no artifact. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

### Requirement: The gate passes the pull requests the process allows and fails the rest
The gate SHALL be a script a project's own pipeline runs on any author's pull request, given the base branch. It SHALL need only Node and git. It SHALL judge the paths the pull request changes against the base.

A pull request that changes no change folder (a folder under `openspec/changes/`) SHALL pass when it is docs only (Markdown outside `.claude/` and `openspec/`), a reinstall (the manifest changes, and every other changed path is a file it lists, one of the two blocks, the OpenSpec configuration and the team scripts in `package.json`, and docs) or a release (docs, and `package.json` and `package-lock.json` differing only in `version`). Any other such pull request SHALL fail and list the paths that need a change.

A pull request that changes one change folder SHALL pass when the change is valid and, if it changes any path that is not docs, delivers at least one task group (a `## ` heading of `tasks.md` with a box newly ticked) with every box of each delivered group ticked. A change is valid when its name is lower-case kebab-case, its schema is `team-driven`, and it has a proposal with `## Why` and `## What Changes`, a design, a test plan, a task list with at least one box, and at least one spec delta whose added or modified requirements each hold SHALL or MUST and a scenario. A pull request that archives a change SHALL pass when that change is valid with every box ticked and the other paths are docs or `openspec/specs/`; an archive folder SHALL carry a date prefix (`YYYY-MM-DD-`), or the pull request fails. A pull request that changes a change and does not archive it SHALL fail when it also edits `openspec/specs/` or another change's folder. A pull request SHALL fail when it changes more than one change, or a core file outside a reinstall. A pull request that only deletes an unarchived change folder, with nothing else but docs, SHALL pass.

An archive pull request SHALL also hold a usage record and, where the project keeps a trials log, a retro entry. The usage record is a line of the archived `review-notes.md` that starts `Usage: recorded` or `Usage: missing:` followed by a reason; a bare `missing:` SHALL fail. The trials log is the file the project's profile names for the doc role `trials`, read from the base branch, so the pull request cannot remove it from the profile and pass. The retro entry is a line the pull request adds to that log that names the change as a whole word (`thing-two` does not name `thing`); a pull request that creates the log holds the entry in it. A project whose configuration has no profile line, or whose profile names no trials log, SHALL be asked for the usage record only. The gate checks that the record and the entry exist, not that they are true. When it fails an archive for either, it SHALL say which is absent. When the profile the configuration names cannot be read from the base branch, or a path it names leaves the repository, the gate SHALL exit 2 and say it could not judge.

#### Scenario: Chores, planning and status docs
- **WHEN** a pull request changes only Markdown outside `.claude/` and `openspec/`
- **THEN** the gate passes and says "docs only"
- Checked by `scripts/gate.test.mjs`: "Docs only passes and says docs only" and "A .md under .claude/ or openspec/ is not docs". Journey, `scripts/install.test.mjs`: "Journey, a chore pull request: a README edit passes; editing only the AGENTS.md block passes the gate and fails team:check" (it pins that the gate treats an edit of the block as docs and `team:check` is what catches it).

#### Scenario: Release and reinstall
- **WHEN** a pull request changes docs and only the `version` of `package.json` and `package-lock.json`
- **THEN** the gate passes as a release
- **WHEN** a pull request changes the manifest, the files it lists, the two blocks and `team:check` or `team:gate` in `package.json`
- **THEN** the gate passes as a reinstall
- **WHEN** a pull request edits a core file and not the manifest
- **THEN** the gate fails and says core files change only by the install
- Checked by `scripts/gate.test.mjs`. Release: "Release passes", "Release with a code edit fails", "A lock version-only change passes as a release" and "A package.json change other than version is not a release". Reinstall: "Reinstall passes (manifest, listed files, blocks, config, team scripts)", "Reinstall plus one unlisted .mjs fails", "A package.json edit outside team:check and team:gate fails the reinstall" and "The first adoption (no base manifest) is a reinstall". Core file edit: "A core file edited with no manifest change fails: core files change only by the install" and "Editing only the manifest outside a reinstall shape fails". Journeys, `scripts/install.test.mjs`: "Journey, new adopter: install both layers, team:check passes, the gate passes the adoption as a reinstall" and "Journey, an owner upgrade: a changed block and gate.mjs pass as a reinstall; with the manifest unchanged they fail as a core edit".

#### Scenario: Artifacts only
- **WHEN** a pull request adds the artifacts of one valid change and no code
- **THEN** the gate passes
- Checked by `scripts/gate.test.mjs`: "One valid change with nothing ticked and no code passes".

#### Scenario: A delivered task group
- **WHEN** a pull request changes code and ticks every box of one group of a valid change
- **THEN** the gate passes and names the group
- **WHEN** it ticks only some boxes of a group, or changes code and ticks none
- **THEN** the gate fails and says which group is unticked, or that no group is delivered
- Checked by `scripts/gate.test.mjs`: "A wholly ticked group with code passes and names the group", "A half-ticked group fails and names it", "Code with no ticked box fails: no group delivered", "Two groups ticked, one partial, fails", "Boxes are matched by text, not position (reordered in the pull request)", "Equal box text in two groups does not match across them", "A renamed heading is a new group" and "A new change: ticking some of a group fails, ticking nothing passes".

#### Scenario: Archive
- **WHEN** a pull request archives a valid change with every box ticked, updates `openspec/specs/`, and the archived `review-notes.md` holds a `Usage: recorded` line, in a project with no trials log
- **THEN** the gate passes
- **WHEN** a box of the archived change is unticked
- **THEN** the gate fails
- Checked by `scripts/gate.test.mjs`: "Archive with every box ticked and openspec/specs updated passes", "Archive with one box unticked fails", "A code path in the archive pull request fails" and "A change named like a date resolves".

#### Scenario: Archive with a usage record
- **WHEN** an archive pull request's `review-notes.md` holds a line `Usage: recorded`, or `Usage: missing:` with a reason such as "Copilot session, no usage report"
- **THEN** the gate passes the usage check
- **WHEN** the file is absent, or holds no such line, or holds only a bare `missing:`, or only the template's unedited placeholder, or the words inside a table row
- **THEN** the gate fails and says the archived `review-notes.md` has no usage record
- Checked by `scripts/gate.test.mjs`: "Archive with Usage: missing: and a reason passes", "Archive with a CRLF Usage line passes", "Archive with no review-notes.md fails and names the file", "Archive with a review-notes.md and no Usage line fails", "Archive with a bare Usage: missing: fails", "Archive with the unedited template placeholder fails", "Archive with Usage: recorded only in a table row or mid-line fails", "An archive with no usage record and no retro entry prints both reasons".

#### Scenario: Archive in a project with a trials log
- **WHEN** the base profile names a trials log and the pull request adds a line to it that names the change
- **THEN** the gate passes the retro check
- **WHEN** the pull request adds no line to the log naming the change (the name only in an old line, a removed line, or a longer name such as `thing-two`)
- **THEN** the gate fails, says there is no retro entry, and names the log's path
- **WHEN** the pull request deletes the profile's `trials` row and adds no entry
- **THEN** the gate still fails
- Checked by `scripts/gate.test.mjs`: "Archive in a project with a trials log passes when the pull request adds a line naming the change", "Archive with a trials log and no added line fails, says no retro entry and names the log", "A retro line naming a longer or longer-prefixed name does not name the change", "A change named in a context or a removed log line, not an added one, has no retro entry", "A trials log whose path holds the change name does not count its diff header as an entry", "A trials log absent at the base and created by the pull request passes with an entry and fails without", "The trials link has its #anchor cut", "A pull request that deletes the trials row and adds no entry still fails", "A pull request that adds the trials row for the first time is not asked for an entry", "A trials log path with a glob or a leading colon is a literal name".

#### Scenario: Archive in a project with no trials log
- **WHEN** the base configuration has no `Team profile:` line, or the profile has no `trials` row or no link in it
- **THEN** the gate asks for the usage record only, and passes without a retro entry
- Checked by `scripts/gate.test.mjs`: "A base config with no Team profile line asks for the usage record only", "A profile with a trials row of None, a scheme link or no row asks for the usage record only".

#### Scenario: Archive the gate cannot judge
- **WHEN** the base configuration names a profile that is not in the base commit, or a profile or log path leaves the repository
- **THEN** the gate exits 2 and says it could not judge
- Checked by `scripts/gate.test.mjs`: "A base config naming a profile that is not in the base commit exits 2 and says it could not judge", "A profile link or path that leaves the repository exits 2", "A config path that is a glob is not expanded and exits 2", "A broken profile exits 2 even when the archive also has an unticked box", "A path in the could-not-judge message is cleaned".

#### Scenario: Code with no change, two changes, an invalid change
- **WHEN** a pull request changes code and no change folder
- **THEN** the gate fails and lists the paths that need a change
- **WHEN** it changes two change folders
- **THEN** it fails with "one change per pull request"
- **WHEN** a change has no test plan, or uses a schema other than `team-driven`
- **THEN** it fails, and for the schema says the change has no test plan and to set `schema: team-driven`
- Checked by `scripts/gate.test.mjs`: "Code with no change fails and lists the path", "Two change folders fail: one change per pull request", "A change with no test-plan.md fails", "A requirement with no scenario fails", "A requirement without SHALL or MUST fails", "A change with no proposal ## Why fails", "A bad change name fails", "Schema spec-driven fails with the plain message (no test plan, set schema: team-driven)" and "The schema is read from .openspec.yaml, else openspec/config.yaml".

#### Scenario: A group pull request that edits the specs or another change
- **WHEN** a pull request that changes one change and does not archive it also edits `openspec/specs/`
- **THEN** the gate fails
- **WHEN** it also edits another change's folder
- **THEN** the gate fails
- **WHEN** a pull request archives the change and edits `openspec/specs/`
- **THEN** the gate passes
- Checked by `scripts/gate.test.mjs`: "A group pull request that also edits openspec/specs/ fails", "A group pull request that also edits another change's folder fails" and "Archive may edit openspec/specs/ (companion, passes)".

#### Scenario: An archive folder with no date prefix
- **WHEN** a pull request adds an archive folder whose name has no `YYYY-MM-DD-` prefix
- **THEN** the gate fails and says so plainly
- Checked by `scripts/gate.test.mjs`: "An archive folder with no date prefix fails plainly".

#### Scenario: An abandoned change
- **WHEN** a pull request only deletes an unarchived change folder, with nothing else but docs
- **THEN** the gate passes and says `abandoned change <name>`
- **WHEN** it also changes a code path
- **THEN** the gate fails
- Checked by `scripts/gate.test.mjs`: "A deleted change folder with only docs passes" and "A deleted change folder with a code path fails".

### Requirement: The gate reports plainly and never writes
The gate SHALL exit 0 when the pull request passes, 1 when a rule fails and 2 when it cannot judge (a wrong argument, an unknown base, no common history with the base, or not a git repository). On a shallow clone with no common history it SHALL exit 2 and say the pipeline must fetch the base branch with enough history; it SHALL NOT fetch. On a failure it SHALL print `team:gate failed:` and one line per reason, then point to `.claude/team/delivery.md`. Text it prints from the pull request (names, headings) SHALL have control characters removed. It SHALL read files from commits, never write, never use the network, and run only `git`.

#### Scenario: Exit codes
- **WHEN** the gate passes, a rule fails, or the base ref does not exist
- **THEN** it exits 0, 1 and 2 respectively
- **AND** a base ref that starts with `-` is refused with exit 2, and nothing is written
- **AND** a failure with several reasons prints one line per reason and the pointer to `delivery.md`
- Checked by `scripts/gate.test.mjs`: "Exit 0 on a pass, 1 on a rule failure, 2 on an unknown base", "Exit 2: no argument", "Exit 2: two arguments", "Exit 2: a ref starting with -" (which runs `-x`, `--output=` and `--upload-pack=` and checks no file is made, and a branch named `-x`) and "Exit 2: not a git repository"; "A failure with two reasons prints two reason lines and the delivery.md pointer". A NUL in the argument cannot be passed by a spawn: that guard is a read of `scripts/gate.mjs`, not a test.

#### Scenario: A shallow clone
- **WHEN** the gate runs in a clone with no history in common with the base
- **THEN** it exits 2, says the clone is shallow and what the pipeline must fetch, and fetches nothing
- Checked by `scripts/gate.test.mjs`: "A shallow clone with no common history exits 2, says shallow and what to fetch, and fetches nothing", "A shallow clone that still has a merge base is judged, not refused" and "The default checkout with no origin/main names shallow only when --is-shallow-repository is true".

#### Scenario: A crafted name
- **WHEN** a change folder or heading holds a control character
- **THEN** the gate's output holds none, so it cannot start a command in the CI log
- Checked by `scripts/gate.test.mjs`: "A heading with a control character prints none", "A path with a newline and ::error:: prints no line starting ::" and "Escape and C1 characters are removed".

#### Scenario: Read from commits, write nothing, run only git
- **WHEN** the gate runs in a repository whose working tree differs from its commits
- **THEN** it judges the commits, writes nothing, and calls only fixed `git` subcommands with no shell and no network
- Checked by `scripts/gate.test.mjs`: "The working tree is ignored (a tick present only unstaged still fails)", "A run leaves git status --porcelain empty and .git unchanged", "Run from a copy outside the repository, it judges the repository of the working folder", "Every git call is one of the fixed subcommands (a logging git on PATH)" (skipped on win32) and "The source has no shell, no write, no network call and imports only node:child_process".

### Requirement: The installed AGENTS.md block has a soft size limit
The `AGENTS.md` block, as installed with all the layers a project asked for, SHALL have a soft size limit of 10 lines. This requirement is where that limit is stated; the tests hold only its ceiling. Up to 2 lines more (12) are allowed after a review of whether anything in the block can be removed or compressed without losing valuable information. A change that takes the block past 10 lines, or adds a line to one already past it, SHALL record that review and its result in the change's notes. Trimming what no longer earns its place, with nothing of value lost, comes first; text that adds value SHALL NOT be weakened, cut or blurred to fit. Beyond 12 lines the owner SHALL be asked, and until the owner agrees the limit holds. The tests SHALL fail an installed block of more than 12 lines, and SHALL NOT fail one of 12 or fewer for its size.

#### Scenario: A block past the soft limit
- **WHEN** a change makes the installed block 11 or 12 lines
- **THEN** the change's notes record what was looked at for removal or compression, and the result
- **AND** the owner is not asked
- Checked by reading the change's notes. No test checks that the review happened.

#### Scenario: A block past the ceiling
- **WHEN** an installed block is more than 12 lines
- **THEN** its size test fails
- **AND** the owner is asked before the number moves
- Checked by `scripts/block.test.mjs`: "The block sizes hold to Decision 12" (the delivery text, which is the whole block without the `director` layer); and by `scripts/installed-tree.test.mjs`: "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line" (with it). These check the count only; that the owner is asked is not tested.
