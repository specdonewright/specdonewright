# limit-flags Specification

## Purpose
What a role does when a limit on written text, such as a line cap on a skill, a core file or a doc, would weaken or cut text that adds value: it keeps the text whole and flags the limit with its cost and what an exception would take; the limit holds until the one who decides says yes, for that case only. The development flow and security are outside this rule and stay firm.

## Requirements
### Requirement: Text that adds value is never weakened to fit a limit on written text
A role SHALL NOT weaken, cut or blur text that adds value to fit a limit on written text (such as a line cap on a skill, a core file or a doc, or such a cap held in a test), whatever a handoff says. It SHALL keep the text whole, stop on that item and flag the limit. Trimming what no longer earns its place, with nothing of value lost, SHALL remain the first move and needs no flag.

#### Scenario: Required work does not fit a line limit
- **WHEN** a role cannot state a required behaviour in full within a line limit
- **THEN** it keeps the behaviour stated in full, stops on that item and flags the limit
- **AND** it does not report a weaker wording as wording only
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: A handoff calls the limit a hard wall
- **WHEN** a handoff tells a role that a limit on written text must be met, and meeting it would weaken or cut text that adds value
- **THEN** the role keeps the text whole and flags the limit
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Something that no longer earns its place
- **WHEN** the work fits after removing text that is stale or no longer earns its place, with nothing of value lost
- **THEN** the role removes it and raises no flag
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: A flag SHALL name the limit, its cost here and what an exception would take
A flag SHALL say which limit is in the way, what keeping to it costs in this case, and what an exception would take. Work that does not depend on the answer SHALL go on while the flag waits.

#### Scenario: The owner reads a flag
- **WHEN** a role flags a limit
- **THEN** the flag names the limit, what it costs here and what an exception would take
- **AND** the owner can answer it without asking what is at stake
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Other work while the flag waits
- **WHEN** a flag is waiting for an answer and other work in the change does not depend on it
- **THEN** that work goes on
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: The limit SHALL hold until the one who decides says yes
The owner SHALL decide a flag, or the lead where the project's profile says so. A limit that names the owner as the one to approve going past it SHALL stay the owner's. Until the yes, the limit SHALL hold. A refusal SHALL NOT permit weakening or cutting the text to fit.

#### Scenario: The flag is refused
- **WHEN** the one who decides refuses the exception
- **THEN** the limit holds and nothing over it is merged
- **AND** the text is not reworded to fit; if it cannot be written whole within the limit, the role reports it as not done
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
- **WHEN** a cap on written text that valuable text does not fit is held in a test
- **THEN** the test is not edited, skipped or loosened before the yes
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: An exception SHALL cover that case only
A yes SHALL apply to the case that was flagged and to nothing else. The limit itself SHALL stay as it was for other work. Where the cap is held in a test, the number SHALL change in the same change as the exception, in the open, with the reason beside it.

#### Scenario: A second case later
- **WHEN** another piece of work does not fit the same limit
- **THEN** it is flagged again and the earlier yes does not cover it
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: A test-held cap after the yes
- **WHEN** the exception to a cap held in a test is approved
- **THEN** the number changes in the same change, with the reason beside it
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

### Requirement: The rule SHALL cover limits on written text only
The rule SHALL NOT apply to the development flow or to security. The gate, checks (a test that only holds a cap on written text is a limit here, not a check), reviews, round caps, approvals, role boundaries, security, safety, credentials and what may be made public SHALL stay firm, whatever a flag says.

#### Scenario: The gate, a review or a round cap in the way
- **WHEN** the gate, a review or a round cap holds up a role's work
- **THEN** the role does not use this rule against it, and it applies as before
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Security, credentials or public material
- **WHEN** fitting more work in would need a security stop to be passed, an agent to handle a credential, or something that must not be public to be published
- **THEN** the role does not do it, and this rule gives no way to ask for an exception
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

#### Scenario: Approval is not moved
- **WHEN** a rule says a named person approves something and waiting for them slows the work
- **THEN** the approval still comes from them
- Checked by `scripts/limit-flags.test.mjs`: "The core README states the limit rule, the whole approved section and nothing else" (the words only; no test that a role follows them).

