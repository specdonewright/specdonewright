# honest-run-results Specification

## Purpose
What the shipped delivery layer tells a team about reporting a run honestly: a dead environment is reported unfinished, not counted as results; any run stops after two crashes of one kind; the lead checks a source other than the count or exit code before calling a run passed; and a report says what was and was not checked. It says what the "Honest results" section states, not how an agent behaves at run time; the staged owner check is unverified until run.
## Requirements
### Requirement: A dead environment is not counted as results
When a run's checks fail, the agent SHALL first ask whether what the checks ran against is still up. If it is not, the agent SHALL report the run unfinished, with no pass or fail counts, and SHALL say what stopped. A dead environment SHALL NOT be reported as test results.

#### Scenario: The environment is still up
- **WHEN** a run's checks fail and what they ran against is still up
- **THEN** the failures are handled as the failure protocol says and counted as results

#### Scenario: The environment has died
- **WHEN** a run's checks fail and the app, emulator or test environment they ran against is no longer up
- **THEN** the run is reported unfinished with no pass or fail counts
- **AND** the report says what stopped

### Requirement: Any run stops after two crashes of one kind
Any run, an agent's or the lead's, MAY retry a crash once, alone. A second crash of the same kind SHALL end the run, reported unfinished, with the kind named. Same kind means the same class (flow, machine or app) and the same cause.

#### Scenario: A first crash
- **WHEN** a run crashes for the first time
- **THEN** the run may be retried once, alone

#### Scenario: A second crash of the same kind
- **WHEN** the retry crashes with the same class and cause as the first crash
- **THEN** the run ends, reported unfinished
- **AND** the report names the kind of crash

#### Scenario: The lead's own run
- **WHEN** a run the lead started crashes twice with the same class and cause
- **THEN** the lead ends it and reports it unfinished, as it would an agent's run

### Requirement: The lead trusts no count or exit code alone
Before the lead calls a run passed or clean, it SHALL check something the count or exit code does not come from: the output itself, the refusal list (`permission_denials` in a headless session), or whether the environment is still up. An exit code of 0 or a count of 0 failures SHALL NOT be enough on its own. The rule SHALL work for a headless lead whose only signals are its JSON result and exit code.

#### Scenario: Exit 0 with a refusal
- **WHEN** a headless session ends with exit code 0 and its `permission_denials` lists a refused command
- **THEN** the lead does not call the run clean

#### Scenario: Zero failures, environment dead
- **WHEN** a run shows 0 failures and the environment it ran against is no longer up
- **THEN** the lead does not call the run passed

#### Scenario: A count with a second source that agrees
- **WHEN** the lead has checked the output, the refusal list or environment liveness and none contradicts the count
- **THEN** the lead may report the run passed or clean

### Requirement: A report says what was and was not checked
A run's report SHALL say what was checked and what was not. An unfinished run SHALL NOT be shown as a pass. This holds for an agent's own report as well as the lead's.

#### Scenario: An unfinished run
- **WHEN** a run is unfinished
- **THEN** its report says so, and it is not shown as a pass

#### Scenario: An agent reports its own run
- **WHEN** an agent reports its own run
- **THEN** the report says what was checked and what was not

### Requirement: The rule states outcomes and points to the project for specifics
The rule SHALL state outcomes, not commands, and SHALL say that how to check an environment is given by the project's device-testing doc. The delivery layer's `delivery.md` SHALL hold the rule in one "Honest results" section. The lead and SQE skills SHALL point to it and SHALL NOT restate it.

#### Scenario: An installed team reads the rule
- **WHEN** a team with the delivery layer installed reads `delivery.md`
- **THEN** it finds one "Honest results" section holding the rule, which names the device-testing doc for how to check an environment

#### Scenario: A role skill
- **WHEN** the lead skill reaches "Check what agents claim", or the SQE skill reaches its failure protocol
- **THEN** it points to "Honest results" in `delivery.md`

### Requirement: The staged owner check is planned and unverified at merge
The check for this capability SHALL be a staged run marked `[manual: owner]`, run after merge as Slow checks describes. Until it is run, the capability SHALL be reported as unverified, never passing.

#### Scenario: The staged run [manual: owner]
- **WHEN** the owner stops the test environment mid-run
- **THEN** the run is reported unfinished with no pass or fail counts
- **AND** when the owner causes two like crashes, the run stops after the second and names the kind

#### Scenario: At merge
- **WHEN** the change is merged before the staged run has happened
- **THEN** the check is listed as an after-merge step and reported unverified, not passing

