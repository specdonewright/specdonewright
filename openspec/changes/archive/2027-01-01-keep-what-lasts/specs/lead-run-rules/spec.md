## ADDED Requirements

### Requirement: At archive the lead repoints links to the moved folder from other docs
After `openspec archive` moves a change folder, the lead SHALL also search the other docs for the folder's name (`git grep`) and repoint their links to it. It SHALL do this whether or not the profile names a repoint command: the rule that a named command runs "and nothing else" covers the folder's own links only.

#### Scenario: Another doc links into the change
- **WHEN** a doc outside the change folder links to a file in it and the change is archived
- **THEN** the link is repointed to the archived folder

#### Scenario: The profile names a command
- **WHEN** the profile names a repoint command
- **THEN** step 9 in `delivery.md` still has the lead repoint the links from other docs (review step)
