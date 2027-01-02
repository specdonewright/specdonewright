# director-layer Specification

## Purpose
How the opt-in `director` layer is installed: it requires delivery, ships three files and one `CLAUDE.md` block line and only when asked for, is covered by the team check, and a reinstall without it removes the files and the line but leaves `.director/` data.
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

### Requirement: The layer ships two files, and only when asked for
The `director` layer SHALL hold the Director's skill and the launcher script, which includes the usage reader, at their install paths. A project that does not ask for the layer SHALL get no new file and no new line, and a plain `planning,delivery` install SHALL write the same file list as before.

#### Scenario: The layer is asked for
- **WHEN** `director` is installed with delivery
- **THEN** `.claude/team/director.mjs` and `.claude/skills/team-director/SKILL.md` are written

#### Scenario: A plain install
- **WHEN** the project installs `planning,delivery`
- **THEN** the files written are the same as before this change

### Requirement: The team check covers the layer's files
The team check SHALL treat the layer's files as it treats any installed file: a changed copy fails it.

#### Scenario: A drifted launcher
- **WHEN** an installed copy of `director.mjs` differs from the manifest
- **THEN** the team check fails

### Requirement: A reinstall without `director` removes the layer and leaves its data
A reinstall that does not ask for `director` SHALL remove the layer's two files and SHALL leave `.director/` alone.

#### Scenario: Dropping the layer
- **WHEN** a project that installed `director` reinstalls with `planning,delivery`
- **THEN** the two layer files are removed
- **AND** `.director/` and its contents remain

