# keep-what-lasts Specification

## Purpose
Each role starts with the domain and architecture knowledge its work touches and adds what lasts: every role extracts it, as short linked lines on knowledge pages and in the architecture doc, reads the pages the profile's doc map names for its work, and never skips the check. With the delivery layer the lead names the pages and collects the items, and the profile template asks for the vision in short. No gate enforces any of this; it rests on roles following the text.
## Requirements
### Requirement: Every role extracts the lasting knowledge its work turns up
The planning layer's README SHALL tell every role to extract the lasting knowledge its work turns up, spikes included: domain knowledge and technical facts on knowledge pages, and how the system is shaped, and why, in the architecture doc. Each SHALL be a line or two linked to the spec, design or archived change that holds the detail, and specs SHALL NOT be copied. No gate or automated check SHALL enforce it.

#### Scenario: A role learns something lasting
- **WHEN** a role reads the README after learning a lasting fact about the users' world or about how the system is shaped
- **THEN** it is told to keep the fact on a knowledge page or, for the system's shape, in the architecture doc, as a short linked line

#### Scenario: A spike ends
- **WHEN** a spike's findings hold lasting facts or decisions
- **THEN** the planning process text says they are captured under the README's rule

### Requirement: Each role reads the pages its work touches
The README SHALL tell a role, before working, to find in the profile's doc map the knowledge pages whose subject the work touches, and to read them and the matching sections of the architecture doc. The doc map SHALL be the only index. If a reading list names a doc the map has no row for, the role SHALL say so in its report and go on.

#### Scenario: A page's subject is touched
- **WHEN** a role starts work that touches the subject named by a knowledge row
- **THEN** the README tells it to read that page and the matching architecture sections first

#### Scenario: A doc has no row
- **WHEN** a reading list names a doc the doc map has no row for
- **THEN** the README tells the role to say so in its report and continue

### Requirement: The check for lasting knowledge is never skipped
Every agent before it reports, and a session when work wraps up or the user says they are done, SHALL check what it learned against the Knowledge pages test. Only the edit MAY be declined; the check SHALL NOT be. A missing page or doc-map row SHALL NOT be a reason to find nothing.

#### Scenario: The user wants no edit
- **WHEN** the user has said they do not want knowledge pages edited and a piece of work ends
- **THEN** the README still has the check made and its result reported

#### Scenario: No page fits
- **WHEN** something passes the test and no page or row fits it
- **THEN** it is listed with a new page and row, and is not reported as none

### Requirement: The lead names the pages and collects the items
With the delivery layer, `team-lead` SHALL name in each handoff the architecture sections and knowledge pages the change touches, by doc-map subject. It SHALL copy each report's knowledge items, and any the owner's answers gave, into the change's notes file under "Knowledge to promote". The notes template SHALL have that heading, above "Owner decisions", for the items or `none` and why.

#### Scenario: A handoff
- **WHEN** the lead hands a step to a role
- **THEN** the handoff names the architecture sections and knowledge pages the change touches

#### Scenario: A report lists an item
- **WHEN** a role's report, or an answer from the owner, gives a knowledge item
- **THEN** the item is in the change's notes under "Knowledge to promote"

### Requirement: The profile carries the vision in short
The profile template SHALL ask the project to give its vision and strategy in a few lines and to link the vision doc, so every role starts with them.

#### Scenario: A project fills in its profile
- **WHEN** a project reads the template's "Vision and strategy" section
- **THEN** it is asked for a few lines of vision and strategy and a link to the vision doc, and is not told to keep them out of the profile

