## ADDED Requirements

### Requirement: Required work is never weakened to fit a limit or a process rule
A role SHALL NOT weaken, drop or blur required work to fit a limit or a process rule, whatever a handoff says. It SHALL keep the work whole and flag the rule. This applies to every limit a role meets (line counts, a page limit, rounds, a time or size cap, a cap held in a test) and to other process rules. Trimming what no longer earns its place SHALL remain the first move and needs no flag. Where a limit already says what happens when it is reached, that SHALL stand.

#### Scenario: Required work does not fit a line limit
- **WHEN** a role cannot state a required behaviour in full within a line limit
- **THEN** it writes the behaviour in full and flags the limit
- **AND** it does not report a weaker wording as wording only
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: A handoff calls the limit a hard wall
- **WHEN** a handoff tells a role that a limit must be met, and meeting it would weaken required work
- **THEN** the role keeps the work whole and flags the limit
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Something that no longer earns its place
- **WHEN** the work fits after removing text that is stale or no longer earns its place, with nothing required lost
- **THEN** the role removes it and raises no flag
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: A limit that already says what happens
- **WHEN** a role reaches a limit whose rule names the outcome, such as the round cap sending open blockers to the human
- **THEN** that outcome happens as before
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: A flag SHALL name the rule, its cost here and what an exception would take
A flag SHALL say which rule is in the way, what keeping to it costs in this case, and what an exception would take. Work that does not depend on the answer SHALL go on while the flag waits.

#### Scenario: The owner reads a flag
- **WHEN** a role flags a limit
- **THEN** the flag names the rule, what it costs here and what an exception would take
- **AND** the owner can answer it without asking what is at stake
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Other work while the flag waits
- **WHEN** a flag is waiting for an answer and other work in the change does not depend on it
- **THEN** that work goes on
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: The rule SHALL hold until the one who decides says yes
The owner SHALL decide a flag, or the lead where the project's profile says so. A limit that names the owner as the one to approve going past it SHALL stay the owner's. Until the yes, the rule SHALL hold. A refusal SHALL NOT permit weakening the work: what is required changes only by the owner's decision.

#### Scenario: The flag is refused
- **WHEN** the one who decides refuses the exception
- **THEN** the rule holds and nothing over the limit is merged
- **AND** the required work is not reworded to fit; if it cannot be done whole within the rule, the role reports it as not done
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: The profile lets the lead decide
- **WHEN** the profile says the lead decides such a flag, and the limit does not name the owner
- **THEN** the lead decides it
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: The profile says nothing
- **WHEN** the profile does not say the lead decides
- **THEN** the flag goes to the owner, and no role takes silence as a yes
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: A cap held in a test
- **WHEN** a cap that required work does not fit is held in a test
- **THEN** the test is not edited, skipped or loosened before the yes
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: An exception SHALL cover that case only
A yes SHALL apply to the case that was flagged and to nothing else. The rule itself SHALL stay as it was for other work. Where the cap is held in a test, the number SHALL change in the same change as the exception, in the open, with the reason beside it.

#### Scenario: A second case later
- **WHEN** another piece of work does not fit the same limit
- **THEN** it is flagged again and the earlier yes does not cover it
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: A test-held cap after the yes
- **WHEN** the exception to a cap held in a test is approved
- **THEN** the number changes in the same change, with the reason beside it
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: A flag SHALL NOT open the firm rules
The gate, passing checks (a test that only holds a cap is a limit here, not a check), safety and security stops, credentials, what may be made public and who approves what SHALL hold, whatever a limit flag says. Changing one of them SHALL be the owner's decision, made as its own change, not argued during another.

#### Scenario: A firm rule in the way
- **WHEN** the gate or a check (a test that only holds a cap is a limit here, not a check) would fail unless it were loosened to let the work through
- **THEN** it holds, and no role asks for an exception to it inside the change
- **AND** a role that thinks the rule itself is wrong raises that with the owner as a change of its own
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Credentials or public material
- **WHEN** doing the work faster would need an agent to handle a credential or publish something that must not be public
- **THEN** the role does not do it, and no flag or exception allows it
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Approval is not moved
- **WHEN** a rule says a named person approves something and waiting for them slows the work
- **THEN** the approval still comes from them
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).
