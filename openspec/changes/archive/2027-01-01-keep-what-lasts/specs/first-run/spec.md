## MODIFIED Requirements

### Requirement: The first run ends at a named top ready item
The first run SHALL end at the approved vision, strategy and roadmap, and the approved docs it seeded for roles to read, with the roadmap's top ready item named. It SHALL stop there. Its text SHALL NOT name a delivery step or `team-lead`; starting work on an item belongs to the delivery layer.

#### Scenario: The run ends at the handover
- **WHEN** the owner has approved the vision, strategy, roadmap and seeded docs
- **THEN** the run names the roadmap's top ready item and ends
- **AND** it starts no work on that item

#### Scenario: The first-run text names no delivery step
- **WHEN** the first-run text in a planning-only install is searched for `team-lead` and for delivery steps
- **THEN** nothing is found

## ADDED Requirements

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
