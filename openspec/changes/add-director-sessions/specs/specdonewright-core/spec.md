## ADDED Requirements

### Requirement: A block may be made from more than one layer
When more than one chosen layer supplies text for the block in `AGENTS.md` or `CLAUDE.md`, the install SHALL write one marked block holding each layer's text in layer order, whatever order the layers were asked for in, with no blank line added between them. The manifest SHALL hold one hash for that block, and the rules for installed blocks (drift, local edits, upgrade, removal, refusals) SHALL apply to it as a whole. A block supplied by one layer SHALL be written as that layer's text alone. Two layers that supply the same file SHALL still stop the install, writing nothing.

#### Scenario: Two layers supply one block
- **WHEN** the project installs layers of which two supply the `CLAUDE.md` block
- **THEN** the file has one pair of markers with both texts in layer order, and the team check passes
- Checked by `scripts/install.test.mjs`: "Joined block: one pair of markers, both texts in layer order, no blank line, one manifest hash, check passes" and "Joined block: the order is the layer order however --layers is typed"; `scripts/installed-tree.test.mjs`: "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md is as with delivery".

#### Scenario: Installing again
- **WHEN** the same version and layers are installed again
- **THEN** the block is reported unchanged
- Checked by `scripts/install.test.mjs`: "Joined block: a second install reports unchanged".

#### Scenario: A joined block was edited
- **WHEN** any line of a joined block is edited by hand
- **THEN** the team check fails and names the file, and an install without `--force` stops, names it and writes nothing
- Checked by `scripts/install.test.mjs`: "Joined block: a hand-edited line from either source fails the check and stops the install; --force replaces it".

#### Scenario: One of the layers is dropped
- **WHEN** a reinstall asks for only one of the two layers
- **THEN** the block is reported updated and holds only that layer's text, and text outside the markers is unchanged
- Checked by `scripts/install.test.mjs`: "Joined block: dropping director reports updated, keeps the delivery text and the text outside byte for byte".

#### Scenario: Two layers supply the same file
- **WHEN** two chosen layers hold a file at the same install path
- **THEN** the install stops and writes nothing
- Checked by `scripts/install.test.mjs`: "Two layers with the same file path are still refused, nothing written".
