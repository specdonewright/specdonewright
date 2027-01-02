## ADDED Requirements

### Requirement: The planning lead names the pages and keeps what was said
The planning lead SHALL name in its handoffs the architecture sections and knowledge pages the run touches. Before stopping, it SHALL check for lasting facts the owner or the room said and list them under the README's capture rule, or say none and why. It SHALL edit no knowledge page or architecture doc itself; on the owner's yes the Architect admits and edits. In a meeting run the facts SHALL be listed in the closing message, and the Architect MAY be called only after that message and the owner's yes, so no agent is called during the meeting and the closing message still lists Product as the only agent called.

#### Scenario: A handoff in a planning run
- **WHEN** the planning lead hands work to Product or the Architect
- **THEN** the handoff names the architecture sections and knowledge pages the run touches

#### Scenario: Facts at the end of a run
- **WHEN** the owner has said something lasting and the run is about to stop
- **THEN** the planning lead lists it and asks, and starts the Architect only on a yes

#### Scenario: A meeting run
- **WHEN** a meeting is closed in which the room said something lasting
- **THEN** the closing message lists it and shows Product as the only agent called
- **AND** the Architect starts only after that message and the owner's yes
