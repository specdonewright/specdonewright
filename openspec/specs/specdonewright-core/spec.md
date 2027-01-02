# specdonewright-core Specification

## Purpose
What the agent team's core promises a project: it has one home outside every project and names no project; it installs in a planning layer and a delivery layer; an install pins one version and records it in a manifest; a check catches an installed core file that was edited, is missing or is not listed; and the install checks its prerequisites and sets up the project's profile and OpenSpec configuration. The spec states what the code does today: each scenario names the test that checks it, or is marked read or manual, and the rules the code does not enforce (the manifest is not hash-checked; Claude Code is not checked) are stated as such.
## Requirements
### Requirement: The core has one home outside every project
The agent team's core SHALL be kept in its own repository and edited only there. No core file SHALL name a project (checked against a fixed list of names, over `layers/` and `templates/`); project knowledge SHALL stay in the project's profile and docs. A project SHALL send lessons for the core as findings and SHALL NOT edit its installed copy of the core.

#### Scenario: A core file names no project
- **WHEN** `layers/` and `templates/` are searched for each name in `scripts/fixtures/project-names.json`
- **THEN** nothing is found in either folder
- **AND** the same search finds a name planted in a test copy, so the search can fail
- Checked by `scripts/names.test.mjs`: "A core file names no project" and "The names search finds a planted name (the test can fail)". The installed copy, `scripts/` and `docs/` are not searched.

#### Scenario: A lesson from a retro
- **WHEN** a retro decides to change how a role works
- **THEN** the lesson goes into the project's profile, or is written as a finding for the core, and the project's installed copy of the core is unchanged
- Checked by a read: at the next retro, Product reads where the retro routed each lesson. No test, because it is a rule for a human process.

### Requirement: The core installs in layers
The core SHALL come in a planning layer (Product and the Architect with their planning modes, and the vision, strategy and roadmap process) and a delivery layer (the change workflow, `team-lead`, the usage skill `team-usage` with its script, the other roles, Product's and the Architect's change modes, and the `team-driven` schema). The delivery files of Product and the Architect (`delivery.md` in their skill folders) SHALL come with the delivery layer. A project SHALL be able to install the planning layer alone. The delivery layer SHALL require the planning layer.

#### Scenario: Planning layer alone
- **WHEN** a project installs only the planning layer
- **THEN** it has the team README, the planning process, the drift check, and Product's skill and agent, and the manifest lists the installed files
- **AND** no installed file points the reader to a file, a role or a schema that is not installed, except three places: all of `check.mjs`, the `**Layers:**` line of the README, and the line "For a step in a change, also read `delivery.md` beside this file." in the Product and Architect skills
- **AND** no delivery-only doc role is named
- **AND** the README says that, in a planning run, the planning lead (`team-planning-lead`) applies the question triage and the round cap
- **AND** the `team-usage` skill is not installed
- Checked by `scripts/install.test.mjs`: "Planning layer alone: expected files only, and the manifest lists them" (Product's skill and agent); `scripts/installed-tree.test.mjs`: "Planning alone: every relative link and every file a skill or README says to read resolves, except the delivery.md read" and "Planning alone: the tree mentions no review-notes.md, team-driven, team-lead or delivery role, but for three places"; `scripts/doc-roles.test.mjs`: "Planning alone: no delivery-only doc role is named; both role sets are read and non-empty".
- Checked by a read: the Architect's skill and agent are in `layers/planning/` (the test fixture has no architect), and the README sentence on the planning lead is in `layers/planning/.claude/team/README.md` ("In a planning run, the planning lead (`team-planning-lead`) applies the triage and the round cap"). No test.

#### Scenario: Delivery layer without planning
- **WHEN** an install asks for the delivery layer without the planning layer
- **THEN** the install stops, says the delivery layer requires the planning layer, and writes nothing
- Checked by `scripts/install.test.mjs`: "Delivery layer without planning: refused with the message, nothing written".

#### Scenario: Both layers
- **WHEN** a project installs both layers
- **THEN** the `team-lead` skill, the `team-usage` skill with its script, `delivery.md`, the `delivery.md` of Product's and the Architect's skills and the `team-driven` schema are present, and the manifest lists both layers
- Checked by `scripts/install.test.mjs`: "Both layers: every file of both layers, the schema and team-lead"; `scripts/installed-tree.test.mjs`: "Both layers: every relative link and every file a skill or README says to read resolves, delivery.md included".

#### Scenario: Questions outside a change
- **WHEN** Product or the Architect runs a planning mode outside a change
- **THEN** its questions are logged in a dated file in the profile's planning-notes folder, `docs/planning/` when the profile names none
- Checked by a read: the `planning-notes` row of the doc-role table and the section "Questions and the round cap" in `layers/planning/.claude/team/README.md`. No test.

### Requirement: A project pins a version
An install SHALL copy one tagged version of the chosen layers (or a commit, with `--ref`) into the project at the paths Claude Code and OpenSpec read, and SHALL record the version, the commit, the layers, each file's hash and each block's hash (the `AGENTS.md` and `CLAUDE.md` blocks the delivery layer writes) in a manifest in the project. The recorded version is the `version` in the `package.json` of that ref, not the tag's name. An install run from a local clone SHALL require `--ref`. A project SHALL change version only by running the install again with a new version.

#### Scenario: Install from a tag with a local clone
- **WHEN** the install runs from a local clone with `--ref` naming a tag
- **THEN** the files written are those of that tag, even if the clone has later commits, an uncommitted edit or an untracked file, and the manifest's commit is the tag's
- **WHEN** the install runs from a local clone without `--ref`
- **THEN** it is refused, because it would read the working tree
- **WHEN** `--ref` names a ref that does not exist
- **THEN** it is refused before anything is written
- Checked by `scripts/install.test.mjs`: "Install from a tag with a local clone: later and uncommitted work is not installed", "A clone without --ref is refused: it would read the working tree" and "A ref that does not exist is refused before any write". Two clauses of the requirement text have no test: that `--ref` may name a commit, and that the recorded version is the ref's `package.json` version rather than the tag's name; both are a read of `scripts/install.mjs` (every test passes a tag, and the test clones are tagged with the package version).

#### Scenario: Upgrade
- **WHEN** the install runs again with a newer version
- **THEN** changed files are updated, files the new version no longer has are removed, and the manifest records the new version
- **AND** an upgrade to fewer layers removes the dropped layer's files and their empty folders
- **AND** each block is replaced between its markers with the new version's text, and a block whose text is already current is reported unchanged
- Checked by `scripts/install.test.mjs`: "Upgrade: changed files updated, dropped files removed, manifest says the new version" and "Upgrade to fewer layers removes the dropped layer files and their empty folders"; for the blocks, "Upgrade: a block is replaced between its markers and only there" and "Upgrade: a block already current is reported unchanged and not rewritten (mixed line endings kept)".

#### Scenario: A local edit before an upgrade
- **WHEN** an installed core file or an installed block differs from the manifest and the install runs without `--force`
- **THEN** the install stops, lists the edited files and copies nothing, and the manifest still records the old version
- **WHEN** the same install runs with `--force`
- **THEN** it continues and overwrites the edit
- **WHEN** the project has files in the install's paths that no manifest lists
- **THEN** the install overwrites them and prints a note
- **WHEN** the project is checked out with CRLF line endings and the files are otherwise unedited
- **THEN** the install does not treat that as a local edit
- **WHEN** a block is missing from a file on an upgrade
- **THEN** it is added again
- Checked by `scripts/install.test.mjs`: "A local edit before an upgrade: stops and names the file; --force continues", "Files already in the project that no manifest lists are overwritten, with a note" and "A CRLF checkout is not a local edit to the install"; for the blocks, "An edited block stops the upgrade, names the file, writes nothing; --force replaces it", "A block being removed that was edited also stops without --force", "A missing block is added again on an upgrade" and "A CRLF-converted block is not an edit".

#### Scenario: Only the install changes the version
- **WHEN** a project's version is to change
- **THEN** it changes only by running the install again; the drift check never writes, and the manifest is written only by the install
- **AND** the drift check does not hash the manifest, so a hand edit of the manifest is not detected: the rule is not enforced by a check
- Checked by a read: `.claude/team/check.mjs` has no write call and `scripts/install.mjs` is the only writer of the manifest. No test.

### Requirement: Drift is caught
A check installed with the core SHALL fail when an installed core file is missing or differs from the manifest, or when a file in a core folder other than the manifest itself is not in the manifest, and SHALL say where such an edit belongs. It SHALL also fail when a block the manifest records is missing from `AGENTS.md` or `CLAUDE.md`, or its text differs from the manifest. The core folders are `.claude/team/`, `.claude/skills/team-*/`, `.claude/agents/team-*.md` and `openspec/schemas/team-driven/`. The manifest itself SHALL NOT be hash-checked. Line endings SHALL NOT count as a difference.

#### Scenario: A fresh install
- **WHEN** the check runs straight after an install
- **THEN** it passes, and the manifest is not reported as unlisted
- Checked by `scripts/install.test.mjs`: "A fresh install passes the check (the manifest is not reported as unlisted)" and, with the delivery layer too, "A fresh both-layers install passes the check".

#### Scenario: An edited or missing file, or a broken manifest
- **WHEN** a core skill in the project is edited in place and the check runs
- **THEN** it fails, names the file, and says the edit belongs in the profile or in a finding for the core
- **WHEN** an installed core file is missing and the check runs
- **THEN** it fails and names the file
- **WHEN** the manifest is broken or missing and the check runs
- **THEN** it fails
- Checked by `scripts/install.test.mjs`: "An edited skill: the check fails, names the file, and says where the edit belongs", "A missing file: the check fails and names it" and "A broken or missing manifest fails the check".

#### Scenario: An edited or missing block
- **WHEN** the text between the markers in `AGENTS.md` or `CLAUDE.md` is edited and the check runs
- **THEN** it fails and names the file as an edited block
- **WHEN** the block, or its file, is missing and the check runs
- **THEN** it fails and names the file as a missing block
- **WHEN** text outside the markers is edited
- **THEN** the check passes
- Checked by `scripts/install.test.mjs`: "check: an edited block fails as edited, naming the file", "check: a deleted AGENTS.md or a stripped marker fails as missing", "check: text outside the markers edited passes", "check passes on CRLF-converted files with blocks" and "check and install agree on the same hash for the real block text, a block in the middle of other text, and two begin markers" (it pins the marker scan in `check.mjs` to the installer's).

#### Scenario: A file outside the manifest
- **WHEN** a `team-*` skill or agent, a file in `.claude/team/` or a file in the schema folder is added to the project and is not in the manifest
- **THEN** the check fails and names it
- **WHEN** a file is added outside every core folder
- **THEN** the check ignores it
- Checked by `scripts/install.test.mjs`: "A file outside the manifest: the check fails and names it (skill, agent, schema, team folder)" and "Files that are not in a core folder are ignored by the check".

#### Scenario: Windows line endings
- **WHEN** the project is checked out with CRLF line endings
- **THEN** the check passes on unedited files and still fails on an edited one
- Checked by `scripts/install.test.mjs`: "Windows line endings: the check passes on unedited files, and still fails on an edit" (CRLF on the README, a skill and `check.mjs`). A lone CR is not covered.

### Requirement: The install checks prerequisites and sets up the project
The core SHALL require git, Node 22 or later, Claude Code and OpenSpec; the install does not check Claude Code. Before copying anything, the install SHALL check git, Node, an OpenSpec project (`openspec/config.yaml` with `@fission-ai/openspec` in `package.json`) and its version against the `openspec` range in the core's `package.json`, and SHALL stop with the commands to fix any that fail, writing nothing. It SHALL create the profile from a template and add its line to the OpenSpec configuration when either is missing, SHALL NOT overwrite an existing profile or configuration line, SHALL NOT change the project's OpenSpec schema, and SHALL end by telling the owner to restart Claude Code and what to run next for the layers installed. It SHALL be runnable from the project's folder without cloning the core.

With the delivery layer, the install SHALL also write a marked block into `AGENTS.md` and another into `CLAUDE.md` (creating either file when absent, appending the block when the file has no markers, replacing the text between the markers when it has), add `team:gate` to `package.json` when absent, and install the gate script as a core file. It SHALL touch nothing outside the markers (apart from the blank line and the missing final end of line an append adds), SHALL use markers distinct from OpenSpec's, SHALL write nothing under `.github/` and nothing outside the project, and SHALL say per file whether a block was created, added, updated, unchanged or removed. When an install no longer includes the delivery layer, it SHALL remove each block it wrote (its markers and the text between them), keep the file, and say when `team:gate` is left in `package.json`. It SHALL refuse, before writing anything, when `AGENTS.md` or `CLAUDE.md` is a symbolic link or not a regular file, or holds a malformed block (one marker only, two begin markers, or the end before the begin).

#### Scenario: No OpenSpec
- **WHEN** the install runs in a folder with no `openspec/config.yaml`
- **THEN** it copies nothing and prints the commands to add OpenSpec and run `openspec init`
- **WHEN** `@fission-ai/openspec` is not in `package.json`
- **THEN** it copies nothing and prints the add command
- **AND** after any failed prerequisite there is no profile, no configuration line and no file
- Checked by `scripts/install.test.mjs`: "No OpenSpec: nothing copied, both commands printed", "OpenSpec not in package.json: the add command is printed, nothing copied" and "A failed prerequisite writes nothing: no profile, no config line, no files".

#### Scenario: Unsupported OpenSpec version
- **WHEN** the project's OpenSpec version is outside the range in the core's `package.json`
- **THEN** the install stops, names the supported range and copies nothing
- **AND** the version in `node_modules`, when present, is used in place of the declared one; a supported version installs
- Checked by `scripts/install.test.mjs`: "Unsupported OpenSpec version: the range is named and nothing is copied", "The installed OpenSpec version wins over the declared spec" and "Supported OpenSpec versions install".

#### Scenario: Git or Node missing
- **WHEN** `git --version` fails, or Node is older than 22
- **THEN** the install stops with the command or version to fix, before copying anything
- Checked by a read: `checkPrerequisites` in `scripts/install.mjs` runs `git --version` and compares `process.versions.node`. No test, because a test cannot remove git or run an older Node.

#### Scenario: A new OpenSpec project
- **WHEN** the planning layer is installed in an OpenSpec project with no profile
- **THEN** the profile is created from the template, exactly one context line is added to the OpenSpec configuration with the rest of the file unchanged, `team:check` is added to `package.json`, and the output ends with the restart, filling the profile's doc map, and then running `/team-planning-lead` for the first run, without naming `/team-lead`
- **AND** no block is written and no `team:gate` is added, and `AGENTS.md` and `CLAUDE.md` are not created
- **WHEN** the configuration has no context
- **THEN** one is added, CRLF line endings are kept, and an inline context is left untouched with a warning
- Checked by `scripts/install.test.mjs`: "A new OpenSpec project: profile created, one context line added, team:check added, planning next steps" (which asserts the output names `/team-planning-lead`) and "A config with no context gets one; CRLF is kept; an inline context is not touched and warns"; for the planning-only install, "A planning-only install writes no block, no AGENTS.md, no CLAUDE.md and no team:gate" and "A planning-only install of a project with a symlinked CLAUDE.md does not refuse".

#### Scenario: An existing profile
- **WHEN** the install runs in a project that already names a profile
- **THEN** the profile and the configuration are byte-for-byte unchanged
- **WHEN** a profile file exists without a configuration line
- **THEN** the profile is kept and the line is added
- **WHEN** the install runs a second time
- **THEN** neither the line nor the `team:check` script is added twice, and each block is reported unchanged
- Checked by `scripts/install.test.mjs`: "An existing profile: the profile and the configuration are byte-for-byte unchanged", "A profile file that exists without a config line is kept; the line is added" and "A second install adds neither the line nor the script twice"; for the blocks, "A second install of both layers reports each block unchanged and writes neither the line, team:check nor team:gate twice" and "An existing team:gate value is never changed".

#### Scenario: Delivery and the schema
- **WHEN** the delivery layer is installed in a project whose schema is not `team-driven`
- **THEN** the schema is unchanged, and the output says how to switch it and ends with the restart and `/team-lead`
- **WHEN** the schema is already `team-driven`
- **THEN** no switch is printed
- Checked by `scripts/install.test.mjs`: "Delivery and the schema: the schema is unchanged, the switch is printed, the output ends with /team-lead" and "Delivery with the schema already team-driven prints no switch".

#### Scenario: The blocks and the gate script
- **WHEN** the delivery layer is installed in a project with no `AGENTS.md` and no `CLAUDE.md`
- **THEN** both files are created, each holding its block, `.claude/team/gate.mjs` is installed, `team:gate` is added to `package.json`, and nothing is written under `.github/`
- **WHEN** either file exists with no markers
- **THEN** the block is appended after a blank line, and the file's text and line endings are otherwise unchanged (a missing final end of line is added)
- **WHEN** a file holds OpenSpec's own marked block or the project's text around the markers
- **THEN** that text is byte-for-byte unchanged after any install
- Checked by `scripts/install.test.mjs`: "Delivery: both files created, each holding its block, gate.mjs installed, team:gate added, nothing under .github/", "No markers: the block is appended after one blank line, outside text and line endings kept", "A file without a final end of line gains one, nothing else", "A file already ending in a blank line gets no second one", "Add, remove, add does not stack blank lines", "An empty file gets the block alone", "OpenSpec's own marked block and the text around the markers are byte-identical after install, CRLF kept", "The output says created, added, updated, unchanged or removed per file" and "The begin marker line is a line starting <!-- specdonewright:begin and differs from OPENSPEC:START"; `scripts/installed-tree.test.mjs`: "blocks/ is not installed as a file in the tree; planning-only has no AGENTS.md" and "gate.mjs is a core file in the manifest and the manifest holds blocks only with delivery". Journey, `scripts/install.test.mjs`: "Journey, new adopter: install both layers, team:check passes, the gate passes the adoption as a reinstall".

#### Scenario: A block on upgrade and on dropping delivery
- **WHEN** a newer install runs and the block text changed
- **THEN** only the text between the markers is replaced
- **WHEN** an install without the delivery layer runs over one that had it
- **THEN** each block's markers and text are removed, the files stay, and text outside the markers is unchanged
- **AND** if `team:gate` is still in `package.json`, the output says to remove it and the pipeline step that runs it
- Checked by `scripts/install.test.mjs`: for the upgrade, "Upgrade: a block is replaced between its markers and only there"; for dropping delivery, "Dropping delivery removes both blocks' markers and text, keeps the files (even at 0 bytes), keeps outside text, and the manifest has no blocks", "Dropping delivery with team:gate still in package.json says to remove it and its pipeline step" and "Dropping delivery without team:gate prints no such note". Journey, `scripts/install.test.mjs`: "Journey, an owner upgrade: a changed block and gate.mjs pass as a reinstall; with the manifest unchanged they fail as a core edit".

#### Scenario: A file the install will not write into
- **WHEN** `AGENTS.md` or `CLAUDE.md` is a symbolic link, or has one marker only, two begin markers or the end before the begin
- **THEN** the install stops, says which file and why, and writes nothing
- Checked by `scripts/install.test.mjs`: "Refusals write nothing: AGENTS.md a symlink; CLAUDE.md a directory; one begin only; two begins; end before begin; two ends" (one test per case, each comparing the whole tree before and after), "--force does not lift a refusal", "The refusal names the file and why" and "A hostile old-manifest block name (../x.md, a/b.md) is skipped, never written or read". The symlink case is skipped on win32 where symlinks need privilege.

#### Scenario: Runnable without cloning
- **WHEN** the install runs from the project's folder with `npx github:<owner>/<repository>#<tag>`, with no clone
- **THEN** it installs the tag's files and records the tag's commit
- Checked manually: the owner runs the real `npx` fetch once on a scratch project after a tag, ideally at the M3 release (it needs git access to the repository). The tests simulate the form without `.git` (`scripts/install.test.mjs`: "The npx form (no .git): the commit comes from git ls-remote of the repository" and the three other "The npx form ..." tests), which proves the copy and the commit lookup, not the fetch.

### Requirement: A block may be made from more than one layer
When more than one chosen layer supplies text for the block in `AGENTS.md` or `CLAUDE.md`, the install SHALL write one marked block holding each layer's text in layer order, whatever order the layers were asked for in, with no blank line added between them. The manifest SHALL hold one hash for that block, and the rules for installed blocks (drift, local edits, upgrade, removal, refusals) SHALL apply to it as a whole. A block supplied by one layer SHALL be written as that layer's text alone. Two layers that supply the same file SHALL still stop the install, writing nothing.

#### Scenario: Two layers supply one block
- **WHEN** the project installs layers of which two supply the `CLAUDE.md` block
- **THEN** the file has one pair of markers with both texts in layer order, and the team check passes
- Checked by `scripts/install.test.mjs`: "Joined block: one pair of markers, both texts in layer order, no blank line, one manifest hash, check passes" and "Joined block: the order is the layer order however --layers is typed"; `scripts/installed-tree.test.mjs`: "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line".

#### Scenario: Installing again
- **WHEN** the same version and layers are installed again
- **THEN** the block is reported unchanged
- Checked by `scripts/install.test.mjs`: "Joined block: a second install reports unchanged".

#### Scenario: A joined block was edited
- **WHEN** any line of a joined block is edited by hand
- **THEN** the team check fails and names the file, and an install without `--force` stops, names it and writes nothing
- Checked by `scripts/install.test.mjs`: "Joined block: a hand-edited line from either source fails the check and stops the install; --force replaces it".

#### Scenario: One of the layers is dropped
- **WHEN** a reinstall asks for only one of the two layers
- **THEN** the block is reported updated and holds only that layer's text, and text outside the markers is unchanged
- Checked by `scripts/install.test.mjs`: "Joined block: dropping director reports updated, keeps the delivery text and the text outside byte for byte".

#### Scenario: Two layers supply the same file
- **WHEN** two chosen layers hold a file at the same install path
- **THEN** the install stops and writes nothing
- Checked by `scripts/install.test.mjs`: "Two layers with the same file path are still refused, nothing written".

