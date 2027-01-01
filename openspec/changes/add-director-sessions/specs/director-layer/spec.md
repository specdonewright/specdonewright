## RENAMED Requirements

- FROM: `### Requirement: The layer ships two files, and only when asked for`
- TO: `### Requirement: The layer ships three files and one block line, and only when asked for`

## MODIFIED Requirements

### Requirement: The layer ships three files and one block line, and only when asked for
The `director` layer SHALL hold the Director's skill, the launcher script, which includes the usage reader, and the session rules, at their install paths. It SHALL add one line to the installed `CLAUDE.md` block, after `@AGENTS.md`, that imports the session rules, so that a session in that project loads them. A project that does not ask for the layer SHALL get no new core file and no new block line.

#### Scenario: The layer is asked for
- **WHEN** `director` is installed with delivery
- **THEN** `.claude/team/director.mjs`, `.claude/skills/team-director/SKILL.md` and `.claude/team/director-session.md` are written
- **AND** the `CLAUDE.md` block is `@AGENTS.md` followed by `@.claude/team/director-session.md`
- **AND** the `AGENTS.md` block is the same as without the layer

#### Scenario: A plain install
- **WHEN** the project installs `planning,delivery`
- **THEN** no file of the `director` layer is written and the `CLAUDE.md` block is the one line `@AGENTS.md`

### Requirement: A reinstall without `director` removes the layer and leaves its data
A reinstall that does not ask for `director` SHALL remove the layer's three files and its line in the `CLAUDE.md` block, SHALL leave text outside the block as it was, and SHALL leave `.director/` and `docs/ideas/parked.md` alone.

#### Scenario: Dropping the layer
- **WHEN** a project that installed `director` reinstalls with `planning,delivery`
- **THEN** the three layer files are removed and the `CLAUDE.md` block is the one line `@AGENTS.md`
- **AND** `.director/` and its contents, and `docs/ideas/parked.md`, remain
