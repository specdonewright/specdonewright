# director-layer Specification

## Purpose
How the opt-in `director` layer is installed: it requires delivery, ships three files, one `CLAUDE.md` block line and one `AGENTS.md` block line and only when asked for, is covered by the team check, and a reinstall without it removes the files and the lines but leaves `.director/` data.
## Requirements
### Requirement: The installer offers a `director` layer that requires delivery
The installer SHALL accept `director` as a layer name. It SHALL refuse a request for `director` unless `delivery` is also asked for, and say why. A refused install SHALL write nothing. Its usage text and its "Next" line SHALL name the layer.

#### Scenario: Director with planning and delivery
- **WHEN** the project installs `--layers planning,delivery,director`
- **THEN** the install succeeds, the manifest lists `director`, and the team check passes

#### Scenario: Director alone
- **WHEN** the project installs `--layers director`
- **THEN** the installer refuses, says `director` requires delivery, and writes nothing

#### Scenario: Director without delivery
- **WHEN** the project installs `--layers planning,director`
- **THEN** the installer refuses, says `director` requires delivery, and writes nothing

### Requirement: The team check covers the layer's files
The team check SHALL treat the layer's files as it treats any installed file: a changed copy fails it.

#### Scenario: A drifted launcher
- **WHEN** an installed copy of `director.mjs` differs from the manifest
- **THEN** the team check fails

### Requirement: A reinstall without `director` removes the layer and leaves its data
A reinstall that does not ask for `director` SHALL remove the layer's three files, its line in the `CLAUDE.md` block and its line in the `AGENTS.md` block, SHALL leave text outside the blocks as it was, and SHALL leave `.director/` and `docs/ideas/parked.md` alone.

#### Scenario: Dropping the layer
- **WHEN** a project that installed `director` reinstalls with `planning,delivery`
- **THEN** the three layer files are removed and the `CLAUDE.md` block is the one line `@AGENTS.md`
- **AND** the `AGENTS.md` block is the same as a plain `planning,delivery` install's, so nothing points to the removed file
- **AND** `.director/` and its contents, and `docs/ideas/parked.md`, remain
- Checked by `scripts/install.test.mjs`: "Reinstalls leave .director/ alone; one without director removes its three files and block line and keeps the data" and "Joined block: dropping director reports updated, keeps the delivery text and the text outside byte for byte"; and by `scripts/installed-tree.test.mjs`: "Director: dropping the layer from a real install leaves both blocks as a plain install's".

### Requirement: The layer ships three files and a line in each block, and only when asked for
The `director` layer SHALL hold the Director's skill, the launcher script, which includes the usage reader, and the session rules, at their install paths. It SHALL add one line to the installed `CLAUDE.md` block, after `@AGENTS.md`, that imports the session rules, so that a Claude Code session in that project loads them. It SHALL also add one line to the installed `AGENTS.md` block that names `.claude/team/director-session.md`, tells a session talking with the owner, and not acting as a lead or role, to follow it, and to read it if it is not loaded. That line takes the installed `AGENTS.md` block from 10 lines to 11, past its soft limit, which is allowed once the review that `any-session-rules` requires ("The installed AGENTS.md block has a soft size limit") is recorded in the change's notes. A project that does not ask for the layer SHALL get no new core file and no new block line. The line in `AGENTS.md` asks a tool to read the file and does not load it; that any tool follows it is not claimed.

#### Scenario: The layer is asked for
- **WHEN** `director` is installed with delivery
- **THEN** `.claude/team/director.mjs`, `.claude/skills/team-director/SKILL.md` and `.claude/team/director-session.md` are written
- **AND** the `CLAUDE.md` block is `@AGENTS.md` followed by `@.claude/team/director-session.md`
- **AND** the `AGENTS.md` block is the block without the layer plus the one line that points to the session rules
- **AND** the file that line names exists in the project
- Checked by `scripts/installed-tree.test.mjs`: "Director: the real layer installs its three files with planning and delivery and the check passes" and "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line"; run 1, one headless sample, for the import loading (review notes, "Engineer: task group 2"). That a tool follows the `AGENTS.md` line is not checked.

#### Scenario: A plain install
- **WHEN** the project installs `planning,delivery`
- **THEN** no file of the `director` layer is written and the `CLAUDE.md` block is the one line `@AGENTS.md`
- **AND** the `AGENTS.md` block does not name the session rules
- Checked by `scripts/installed-tree.test.mjs`: "Director: a plain planning,delivery install of the real layers has no director file and a one-line block".

