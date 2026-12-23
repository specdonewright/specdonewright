# lead-status Specification

## Purpose
The status file a launched lead writes for its change: its fields and four states, how "last moved" is read, and the launch prompt that carries the rule, so the Director (or another tool) can show where each change stands.
## Requirements
### Requirement: A launched lead writes a status file
A lead started by the launcher SHALL rewrite one status file for its change, as plain JSON with the fields `change`, `step`, `waiting_on`, `state` and `reason`, at each phase-flow step, each task group and each stop. The file SHALL hold nothing specific to `claude`, so another tool's lead can write the same file. The rule SHALL live in the launcher's fixed prompt, and `layers/delivery` SHALL NOT change; a lead started by hand writes no status file.

#### Scenario: A lead moves to a new step
- **WHEN** a launched lead begins a phase-flow step or a task group
- **THEN** the status file holds that step, and `state` is `running`

#### Scenario: A lead stops
- **WHEN** a launched lead stops, for any reason
- **THEN** it has written the status file first, with the state and, for an unfinished run, the reason

#### Scenario: A lead started by hand
- **WHEN** the owner starts a team-lead session without the Director
- **THEN** it writes no status file

#### Scenario: Another tool reads it
- **WHEN** a tool other than the Director reads the status file
- **THEN** it finds plain JSON, and nothing in it needs `claude` to be understood

### Requirement: The state is one of four
The `state` field SHALL be `running`; `waiting` (an escalation or checkpoint, written in the notes as the process says, before the lead ends); `unfinished` (with its reason, as the honest-run-results rule says); or `archived` (written after the archive merge). A lead SHALL NOT write `archived` before the archive merge.

#### Scenario: An escalation
- **WHEN** a lead reaches an escalation or checkpoint it cannot answer
- **THEN** it writes the notes as the process says, then the status file with `waiting` and what it waits on, and ends

#### Scenario: An unfinished run
- **WHEN** a lead stops because its environment died or it crashed twice
- **THEN** the status file says `unfinished` and the reason

#### Scenario: A change archived
- **WHEN** the archive merge has happened
- **THEN** the status file says `archived`

### Requirement: Last moved is the file's modification time
"Last moved" SHALL be the status file's modification time, not a field the lead writes, because a headless lead has no clock. Before the first write, it SHALL be the launch time.

#### Scenario: A lead rewrites the file
- **WHEN** a lead rewrites its status file
- **THEN** the change's last moved is that file's new modification time

#### Scenario: No write yet
- **WHEN** a lead has been launched and has not yet written its status file
- **THEN** the change's last moved is its launch time

### Requirement: The launch prompt carries the rule and the one-command rule
The launcher's fixed prompt SHALL be at most 10 lines. It SHALL tell the lead that it is `team-lead` for the named change, started with no window where no one answers prompts; to run the change from where its notes stand; its session id, for the usage record at archive; to run one shell command per call, never chained; and the status-file rule above.

#### Scenario: A launched lead reads its prompt
- **WHEN** a lead starts
- **THEN** its prompt names its change, session id and status path, and holds the status-file rule and the one-command rule

