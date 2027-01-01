# roadmap-review-mode Specification

## Purpose
A roadmap is reviewed or first drafted in one order, strategy then milestones then items then knowledge, and every item names its milestone and strategy point or is left unordered.
## Requirements
### Requirement: The roadmap review works in a fixed order
The planning layer SHALL define one roadmap-review mode, used by both Product and the Architect to review a roadmap or draft a first one. The mode SHALL work in this order: strategy first, then the milestones and the value each gives a user, then the order of items. It SHALL write its proposals to the notes file, one line each with a reason, and SHALL NOT reorder the roadmap itself; the owner orders it.

#### Scenario: The three steps come in order
- **WHEN** a reader opens the mode's text in a planning-only install
- **THEN** it names strategy, milestones and order, in that order
- **AND** the milestones step asks for the result each milestone gives a user
- **AND** both Product's and the Architect's planning skills point to this one mode

#### Scenario: A review proposes, the owner orders
- **WHEN** a review finds an item in the wrong place
- **THEN** the reviewer writes a one-line proposal with a reason to the notes file
- **AND** the roadmap's order is unchanged until the owner approves it

### Requirement: Every item names its milestone and strategy point
In the mode, every roadmap item SHALL name the milestone it belongs to and the strategy point it serves. An item that cannot name both SHALL be reported as such and SHALL NOT be given a place in the order.

#### Scenario: An item names both
- **WHEN** the mode orders an item
- **THEN** the item names a milestone and a strategy point

#### Scenario: An item cannot name both
- **WHEN** an item has no milestone, or serves no strategy point
- **THEN** the review lists it as unplaced, with what is missing
- **AND** the item is not ordered

#### Scenario: The checks can fail
- **WHEN** a copy of the mode's text has order before strategy, or lacks the milestone-and-strategy-point rule
- **THEN** the check on the mode's text reports it

