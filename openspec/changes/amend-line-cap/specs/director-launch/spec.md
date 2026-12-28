## ADDED Requirements

### Requirement: The Director SHALL confirm branch protection on all branches before launching
The Director's skill SHALL say that forced and delete pushes are not fully blocked, and that before launching, the Director confirms that branch protection covers all branches.

#### Scenario: Before a launch
- **WHEN** the Director is about to launch a lead
- **THEN** it first confirms that branch protection covers all branches
- Checked by `scripts/limit-flags.test.mjs`: "The Director confirms branch protection covers all branches before launching" (the words only; no test that the Director does it).

#### Scenario: Only some branches are protected
- **WHEN** branch protection covers the default branch but not all branches
- **THEN** the Director has not confirmed it, and does not launch until protection covers all branches
- Checked by `scripts/limit-flags.test.mjs`: "The Director confirms branch protection covers all branches before launching" (the words only; no test that the Director does it).
