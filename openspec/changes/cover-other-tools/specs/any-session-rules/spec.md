## ADDED Requirements

### Requirement: The installed AGENTS.md block has a soft size limit
The `AGENTS.md` block, as installed with all the layers a project asked for, SHALL have a soft size limit of 10 lines. This requirement is where that limit is stated; the tests hold only its ceiling. Up to 2 lines more (12) are allowed after a review of whether anything in the block can be removed or compressed without losing valuable information. A change that takes the block past 10 lines, or adds a line to one already past it, SHALL record that review and its result in the change's notes. Trimming what no longer earns its place, with nothing of value lost, comes first; text that adds value SHALL NOT be weakened, cut or blurred to fit. Beyond 12 lines the owner SHALL be asked, and until the owner agrees the limit holds. The tests SHALL fail an installed block of more than 12 lines, and SHALL NOT fail one of 12 or fewer for its size.

#### Scenario: A block past the soft limit
- **WHEN** a change makes the installed block 11 or 12 lines
- **THEN** the change's notes record what was looked at for removal or compression, and the result
- **AND** the owner is not asked
- Checked by reading the change's notes. No test checks that the review happened.

#### Scenario: A block past the ceiling
- **WHEN** an installed block is more than 12 lines
- **THEN** its size test fails
- **AND** the owner is asked before the number moves
- Checked by `scripts/block.test.mjs`: "The block sizes hold to Decision 12" (the delivery text, which is the whole block without the `director` layer); and by `scripts/installed-tree.test.mjs`: "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line" (with it). These check the count only; that the owner is asked is not tested.
