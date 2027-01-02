# knowledge-home Specification

## Purpose
The core README gives lasting facts about the domain and how a product works a home: a `knowledge` doc role with an owner and a doc-map row for each page, an admission test for what a page may hold, and a soft size limit per page. This keeps knowledge pages short and linked to their sources, so a future session reads less and finds more.
## Requirements
### Requirement: The core README names a knowledge role with an owner
The core README's doc roles SHALL include a `knowledge` role for lasting facts about the domain and how the product works, each linked to its source, with a doc-map row for each page whose link text is the page's subject. The README SHALL name the Architect as its owner and Product as its reviewer, and SHALL name the Architect as the owner of the architecture doc, with engineers proposing. The role SHALL be in the planning layer's README, not in a delivery file.

#### Scenario: A role finds the knowledge role
- **WHEN** a role reads the doc roles in the core README
- **THEN** it finds a `knowledge` role described as lasting facts about the domain and how the product works, linked to their source, a row a page named by subject
- **AND** the Architect is named as owner and Product as reviewer

#### Scenario: Who owns the architecture doc
- **WHEN** a role reads the architecture row of the doc roles
- **THEN** it finds the Architect as owner, and engineers proposing

#### Scenario: A planning-only install
- **WHEN** only the planning layer is installed
- **THEN** its README still names the `knowledge` role

### Requirement: The README states the admission test
The core README SHALL state, beside its rule of one home per fact, that a knowledge page holds a fact only if it is lasting, a future session needs it, in that a role not knowing it would likely decide or build something wrong, and it links to its source, or names it where no file holds it. It SHALL say the line states the fact no more firmly than its source, that the detail stays in the spec, design, finding or change, and that what the code plainly shows is not written. A fact a spec, finding or change's notes already hold SHALL NOT be refused for that reason. It SHALL say that method, run narrative, dated logs, commands and one change's reasoning stay in the change, linked, and that nothing is dropped silently.

#### Scenario: A fact a spec already holds
- **WHEN** a role holds a lasting fact that a spec already holds, which a role would likely build wrong without
- **THEN** the README lets it add a short line that links to the spec and states it no more firmly than the spec does

#### Scenario: A fact fails the test
- **WHEN** a role holds a fact that the code plainly shows, or one whose absence would change nothing a role decides or builds
- **THEN** the README tells it not to add the fact

#### Scenario: Run narrative stays in the change
- **WHEN** a role holds a dated log or a command that matters to one change
- **THEN** the README tells it to leave that in the change and link to it
- **AND** says nothing is dropped silently

### Requirement: The README states a soft size limit per page
The core README SHALL state a soft limit of about 250 lines a page, SHALL say a profile may set another number, and SHALL say a page over the limit may not grow: it is split by subject, a row each, or flagged. It SHALL give three checks before any line is added: the line passes the admission test and is worth a future session's tokens; it belongs on the knowledge page and not in the architecture doc, which a line may point to; and the page has been read, with anything stale or no longer earning its place removed or shortened. It SHALL say the architecture doc takes the first and third checks too, and SHALL give that doc no size number. The README SHALL NOT require any automated check of size.

#### Scenario: Adding to a page or the architecture doc
- **WHEN** a role is about to add a line to a knowledge page or to the architecture doc
- **THEN** the README tells it to make the three checks for a page, and the first and third for the architecture doc

#### Scenario: A page over the limit
- **WHEN** a knowledge page is over the limit
- **THEN** the README says it may not grow, and is to be split by subject or flagged
- **AND** the README's third check has the role remove or shorten stale text before adding

#### Scenario: A profile changes the limit
- **WHEN** a project's profile sets a different page limit
- **THEN** the README's rule applies with the profile's number

### Requirement: The profile template prompts for a knowledge row
The profile template's doc map hint SHALL tell the project to add a knowledge row for each page of lasting domain or product facts, its link text naming the subject, or to write the role as not used. It SHALL say that not used means no page is kept and the check still runs.

#### Scenario: A project fills in its doc map
- **WHEN** a project reads the template's doc map hint
- **THEN** the hint says to add a row for each page, named by subject, or to write `| knowledge | Not used |`
- **AND** says the check still runs where no page is kept

