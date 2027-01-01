# knowledge-home Specification

## Purpose
The core README gives lasting facts about the domain and how a product works a home: a `knowledge` doc role with an owner and a doc-map row for each page, an admission test for what a page may hold, and a soft size limit per page. This keeps knowledge pages short and linked to their sources, so a future session reads less and finds more.
## Requirements
### Requirement: The core README names a knowledge role with an owner
The core README's doc roles SHALL include a `knowledge` role for lasting facts about how the product works, each linked to its source. The README SHALL name the Architect as its owner and Product as its reviewer. The role SHALL be in the planning layer's README, not in a delivery file.

#### Scenario: A role finds the knowledge role
- **WHEN** a role reads the doc roles in the core README
- **THEN** it finds a `knowledge` role described as lasting facts about how the product works, linked to their source
- **AND** the Architect is named as owner and Product as reviewer

#### Scenario: A planning-only install
- **WHEN** only the planning layer is installed
- **THEN** its README still names the `knowledge` role

### Requirement: The README states the admission test
The core README SHALL state, beside its rule of one home per fact, that a knowledge page holds a fact only if the fact is lasting and a future session needs it, no code, spec or evidence record already holds it, and it links to its source. It SHALL say that method, run narrative, dated logs, commands and one change's reasoning stay in the change, linked, and that nothing is dropped silently.

#### Scenario: A fact fails the test
- **WHEN** a role reads the README before adding a fact that a spec already holds
- **THEN** the README tells it not to add the fact

#### Scenario: Run narrative stays in the change
- **WHEN** a role holds a dated log or a command that matters to one change
- **THEN** the README tells it to leave that in the change and link to it
- **AND** says nothing is dropped silently

### Requirement: The README states a soft size limit per page
The core README SHALL state a soft limit of about 250 lines a page, SHALL say a profile may set another number, and SHALL say a page over the limit may not grow. It SHALL give three checks before any line is added: the line passes the admission test and is worth a future session's tokens; it belongs on the knowledge page and not in the architecture doc, which a line may point to; and the page has been read, with anything stale or no longer earning its place removed or shortened. The README SHALL NOT require any automated check of size.

#### Scenario: Adding to a page under the limit
- **WHEN** a role is about to add a line to a knowledge page
- **THEN** the README tells it to make the three checks first

#### Scenario: A page over the limit
- **WHEN** a knowledge page is over the limit
- **THEN** the README says it may not grow
- **AND** the README's third check has the role remove or shorten stale text before adding

#### Scenario: A profile changes the limit
- **WHEN** a project's profile sets a different page limit
- **THEN** the README's rule applies with the profile's number

### Requirement: The profile template prompts for a knowledge row
The profile template's doc map hint SHALL tell the project to add a row for the knowledge role, or to say it is not used.

#### Scenario: A project fills in its doc map
- **WHEN** a project reads the template's doc map hint
- **THEN** the hint says to add a knowledge row for each page of lasting product facts, or to write the role as not used

