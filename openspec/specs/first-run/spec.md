# first-run Specification

## Purpose
A new project starts from an empty doc map to an approved vision, strategy and roadmap with the top ready item named, and to a seeded architecture doc and first knowledge page for roles to read, using only the planning layer, and a planning-only install is never pointed at a step it does not have.
## Requirements
### Requirement: A new project has a first run
The planning layer SHALL define a first run for a new project: after the install and once the profile's doc map names the vision and roadmap files, a planning run drafts the vision and strategy, in short, and then a first roadmap using the roadmap-review mode. The owner SHALL approve the vision, the strategy and the roadmap, and SHALL order the roadmap.

#### Scenario: From an empty project to approved docs
- **WHEN** a project with only the planning layer, and empty vision and roadmap files named in its doc map, runs the first run
- **THEN** Product drafts the vision and strategy, and the owner approves them
- **AND** both roles draft the roadmap in the review mode, and the owner orders and approves it

#### Scenario: Nothing is approved by an agent
- **WHEN** an agent reports a draft as done
- **THEN** the draft is not approved until the owner says so

### Requirement: The first run ends at a named top ready item
The first run SHALL end at the approved vision, strategy and roadmap, and the approved docs it seeded for roles to read, with the roadmap's top ready item named. It SHALL stop there. Its text SHALL NOT name a delivery step or `team-lead`; starting work on an item belongs to the delivery layer.

#### Scenario: The run ends at the handover
- **WHEN** the owner has approved the vision, strategy, roadmap and seeded docs
- **THEN** the run names the roadmap's top ready item and ends
- **AND** it starts no work on that item

#### Scenario: The first-run text names no delivery step
- **WHEN** the first-run text in a planning-only install is searched for `team-lead` and for delivery steps
- **THEN** nothing is found

### Requirement: Planning-only text names only installed steps
Planning-layer text (the core README, the planning process doc, the planning skills and agent, and their descriptions) SHALL name only steps a planning-only project has. A delivery step, such as an archive step, SHALL be named only in text that the delivery layer adds.

#### Scenario: Planning-only install
- **WHEN** a planning-only install is searched for archive steps (at archive, the archive pull request, pre-archive, before archiving) and for `team-lead`
- **THEN** nothing is found, apart from the README's Layers line, which says what the delivery layer adds
- **AND** the search finds a planted archive step in a test copy, so it can fail

#### Scenario: Every named skill exists
- **WHEN** an install, planning only or with delivery, has core text naming a `/team-` skill
- **THEN** that skill is installed
- **AND** a planted name of a skill that does not exist is reported

### Requirement: With delivery installed, a project with no ready item is sent to planning
With the delivery layer installed, `team-lead` SHALL point a project whose roadmap has no ready item to the planning lead, and SHALL NOT run planning itself. The planning lead stays the one owner of the first run.

#### Scenario: No ready item
- **WHEN** `team-lead` is started on a project whose roadmap has no ready item
- **THEN** it stops and names the planning lead as the next step
- **AND** it drafts no vision, strategy or roadmap

#### Scenario: A ready item exists
- **WHEN** `team-lead` is started on a project whose roadmap has a ready item
- **THEN** it works as it does today, and the pointer to the planning lead does not apply

### Requirement: The first run seeds what roles will read
Before it ends, the first run SHALL have the Architect draft an architecture doc (shape, data, stack, decisions) and Product a first knowledge page (who uses the product, their words, how their world works), each short, with its doc-map row, for the owner to approve. Both SHALL hold only what the owner said and the repository shows. An unknown SHALL stay a one-line question and SHALL NOT be guessed. A doc the map already names SHALL be kept, never overwritten or doubled. Product's planning skill SHALL let it write that first page when asked.

#### Scenario: A new project
- **WHEN** the first run reaches its end on a project whose map names no architecture doc and no knowledge page
- **THEN** both are drafted, each with its doc-map row, and put to the owner for approval

#### Scenario: A doc already named
- **WHEN** the doc map already names an architecture doc or knowledge page
- **THEN** that doc is left as it is and no second one is made

#### Scenario: Something is unknown
- **WHEN** neither the owner nor the repository says what a section needs
- **THEN** the doc holds a one-line question, not a guess

