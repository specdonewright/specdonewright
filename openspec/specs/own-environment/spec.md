# own-environment Specification

## Purpose
Keeps agents out of the human's environment on a shared machine: they use their own port, device and data, stop only processes they started and recorded by pid, and start servers and long runs detached so an interrupted lead shell does not end them. The rule is guidance in the delivery layer, checked by a staged owner run after merge.
## Requirements
### Requirement: Agents use their own port, device and data
Before an agent starts a server, an emulator or a test that writes data, it SHALL take a port, device and data folder that nothing else uses. If the one it wants is held, it SHALL use another. If none is free, it SHALL stop and report. It SHALL NOT take over what the human is using, and SHALL NOT use the human's real data in a test.

#### Scenario: The wanted port is held
- **WHEN** an agent needs a port for a server and the one it wants is held by another process
- **THEN** the agent uses a different port that nothing else uses

#### Scenario: Nothing is free
- **WHEN** an agent cannot find a port, device or data folder that nothing else uses
- **THEN** the agent stops and reports, and starts nothing

#### Scenario: A test that writes data
- **WHEN** an agent runs a test that writes data
- **THEN** the test uses a data folder of its own, not the human's real data

### Requirement: Agents stop only processes they recorded by pid
An agent SHALL record the pid of a process at launch and SHALL stop a process only by that pid. It SHALL NOT stop a process by name or pattern (`pkill`, `killall`, or `pgrep` piped into `kill`). It SHALL NOT stop a process it did not start.

#### Scenario: Stopping a process the agent started
- **WHEN** an agent stops a server it started
- **THEN** it stops it by the pid recorded at launch

#### Scenario: A process the agent did not start
- **WHEN** a process with a matching name is running and the agent did not start it
- **THEN** the agent leaves it running

### Requirement: Long jobs and left-running servers start detached
A server or emulator left running between commands, and any run over the Slow checks long-run limit, SHALL start detached from the lead's shell, with a log file and a recorded pid. If the lead's shell is interrupted, the job SHALL keep running, and the lead SHALL resume from the pid and the log.

#### Scenario: A server left running between commands
- **WHEN** the lead starts a server or emulator that stays up after the command ends
- **THEN** it starts detached from the lead's shell, with a log file and a recorded pid

#### Scenario: A run over the long-run limit
- **WHEN** a run is expected to take longer than the long-run limit in Slow checks
- **THEN** it starts detached with a log file and a recorded pid

#### Scenario: The lead's shell is interrupted
- **WHEN** the lead's shell is interrupted while a detached job runs
- **THEN** the job keeps running
- **AND** the lead resumes from the recorded pid and the log

### Requirement: The rule states outcomes and points to the project for specifics
The rule SHALL state outcomes, not commands, and SHALL say that how to detach a job or find a free port is system-specific and given by the project's device-testing doc. The delivery layer's `delivery.md` SHALL hold the rule in one "Shared machine" section. The engineer and lead skills SHALL point to it and SHALL NOT restate it.

#### Scenario: An installed team reads the rule
- **WHEN** a team with the delivery layer installed reads `delivery.md`
- **THEN** it finds one "Shared machine" section holding the rule, which names the device-testing doc for system-specific steps

#### Scenario: A role skill
- **WHEN** the engineer or lead skill reaches a step that starts a server, emulator or long job
- **THEN** it points to "Shared machine" in `delivery.md`

### Requirement: The staged owner check is planned and unverified at merge
The check for this capability SHALL be a staged run marked `[manual: owner]`, run after merge as Slow checks describes. Until it is run, the capability SHALL be reported as unverified, never passing.

#### Scenario: The staged run
- **WHEN** the owner holds a port and an agent needs a port for a server
- **THEN** the agent uses another port, or stops and reports, and the owner's process survives
- **AND** a long run started by the lead keeps going after the lead's shell is interrupted

#### Scenario: At merge
- **WHEN** the change is merged before the staged run has happened
- **THEN** the check is listed as an after-merge step and reported unverified, not passing

