# lead-run-rules Specification

## Purpose
What the lead does around a merge and for a role with no shell: merge only once the project's checks are seen registered and passed, remove the builder's worktree and branch afterwards, keep small fixes in the builder's worktree and shared status docs out of builders' hands, commit for a role with no shell as written, keep its notes above Owner decisions with Rounds last, and repoint an archived change's relative links with the profile's command, or by a fixed rule when it names none, and repoint links to the moved folder from other docs, so no one repeats these steps by hand. Two tests (`names.test.mjs` and `installed-tree.test.mjs`) read the skill's file, but only for project names, relative links and backticked file names. `keep-what-lasts.test.mjs` pins the text of the other-docs repoint in `delivery.md`; no test checks the other rules, and each scenario is checked by a read or a named git command.
## Requirements
### Requirement: The lead merges only after the project's checks are seen registered and passed
The lead SHALL merge a pull request only once the project's checks have shown up and then passed, if the project has any. A "no checks" result SHALL NOT count as a pass. A project with no checks SHALL NOT be blocked from merging. If checks never show, the lead SHALL look for a merge conflict with the main branch instead of waiting as if it hung.

#### Scenario: Checks not yet registered
- **WHEN** a pull request shows no checks yet and the project has checks
- **THEN** the lead does not merge, and does not treat the empty result as a pass
- **AND** a reviewer reads the Merge bullet in `layers/delivery/.claude/skills/team-lead/SKILL.md` and finds that rule (review step)

#### Scenario: Checks never appear
- **WHEN** checks never show on a pull request
- **THEN** the lead looks for a conflict with the main branch before waiting longer
- **AND** the same Merge bullet says so (review step)

#### Scenario: Project has no checks
- **WHEN** a project has no checks at all
- **THEN** the lead can still merge, as the profile allows
- **AND** the Merge bullet's wording says "if it has any" or equivalent (review step)

#### Scenario: Wait command is the project's
- **WHEN** a reader looks at the profile template's Checkpoints comment in `templates/team-profile.md`
- **THEN** it asks for the command that waits for a pull request's checks, and the skill names no host command (review step)

### Requirement: After a merge the worktree and local branch are removed
After an agent's pull request merges, the lead SHALL remove that agent's worktree and its local branch, so no person cleans up by hand.

#### Scenario: Merge then cleanup
- **WHEN** the lead merges an agent's pull request
- **THEN** `git worktree list` and `git branch` show neither that agent's worktree nor its local branch (review step: run both after the merge)

#### Scenario: The rule is in the skill
- **WHEN** a reviewer reads the Merge bullet in the `team-lead` skill
- **THEN** it says to remove the builder's worktree and its local branch after the merge (review step)

### Requirement: A small fix goes inside the builder's worktree
If the lead makes a small fix to a builder's work, it SHALL make it inside the builder's own worktree, not by a checkout of the builder's branch elsewhere.

#### Scenario: Lead makes a small fix
- **WHEN** the lead makes a small fix to a builder's work
- **THEN** the fix is made in the builder's worktree and noted in the change's notes file as a small fix (review step: read the notes entry and the worktree's commit)
- **AND** the Apply bullet in the `team-lead` skill says to make small fixes inside the builder's worktree (review step)

### Requirement: A builder does not edit a shared status doc
A builder SHALL NOT edit a shared status doc, such as the roadmap. The lead SHALL mark the row done after the merge.

#### Scenario: Two builders, one status row
- **WHEN** two builders' work both bears on one roadmap row
- **THEN** neither builder's pull request edits that row, so the pull requests do not conflict over it
- **AND** after the merge the lead marks the row done
- Checked by reading each builder pull request's diff for the status doc, and the lead's later commit that marks the row (review step)

#### Scenario: The rule is in the skill
- **WHEN** a reviewer reads the Apply bullet in the `team-lead` skill
- **THEN** it says no builder edits a shared status doc and the lead marks rows done after the merge (review step)

### Requirement: The lead commits for a role with no shell, within limits
For a role with no shell, the lead SHALL commit what that role wrote, as written, SHALL say so in the change's notes file, and SHALL run only the OpenSpec commands that role's step needs. The lead SHALL NOT edit that content in the commit, and SHALL NOT commit or run commands for a role that has a shell. A prompt to a role with no shell SHALL NOT ask it to commit. The lead knows a role has no shell from `tools:` in its agent file.

#### Scenario: Product writes a proposal
- **WHEN** Product, which has no shell, finishes writing an artifact
- **THEN** the lead commits those files as written, adds a line saying so to the notes file, and runs only the OpenSpec commands that step needs
- **AND** the handoff to Product did not ask it to commit (review step: read the handoff)

#### Scenario: Role with a shell
- **WHEN** a role has a shell
- **THEN** the lead's notes record no commit it made for that role, and no handoff prompt to that role asks anyone to commit (review step: read the notes file and the handoff prompts; commits cannot show who made them)

#### Scenario: The line is in the skill
- **WHEN** a reviewer reads step 3 in the `team-lead` skill
- **THEN** it says to commit a no-shell role's edits as written, say so in the notes, and run the OpenSpec commands it needs

### Requirement: The lead's notes and the final check sit above the Rounds line
The lead SHALL write its own notes and the final check's result in the change's notes file, above the `Rounds:` line, which stays last.

#### Scenario: Notes file after a run
- **WHEN** a change finishes under the installed skill
- **THEN** in its `review-notes.md` the Lead notes section and the final check's result come before the `Rounds:` line, and `Rounds:` is the last line (review step: read the file)

#### Scenario: The rule is in the skill
- **WHEN** a reviewer reads the opening paragraph of the `team-lead` skill
- **THEN** it says the lead's notes and the final check go above Owner decisions, and `Rounds:` stays last (review step)

### Requirement: At archive the lead repoints a change's relative links
After `openspec archive` moves a change folder one level down, the lead SHALL repoint that folder's relative links. If the profile names a command for it, the lead SHALL run that command and nothing else. If not, the lead SHALL follow one fixed rule: a target starting with `../` that no longer resolves, but resolves with one more `../`, gets one more `../`; a link that resolves from the new place is left; a link that resolves in neither place is left and listed. The lead SHALL skip web addresses, `#` anchors, absolute paths, `mailto:` and links inside code spans or fenced blocks. The lead SHALL report each link changed and each left unresolved in the change's notes file, and SHALL NOT write a script into the repository.

#### Scenario: The profile names a command
- **WHEN** the profile's Checkpoints slot names a repoint command
- **THEN** the lead runs it and nothing else
- **AND** a reader finds that in `delivery.md` step 9, the Archive bullet in the `team-lead` skill, and the Checkpoints comment in `templates/team-profile.md` (review step)

#### Scenario: No command, a link to fix
- **WHEN** the profile names no command and an archived file has a `../` target that fails from the new place but resolves with one more `../`
- **THEN** the lead adds one `../` to that target
- **AND** a reader finds the rule in `delivery.md` step 9 (review step)

#### Scenario: A link that already resolves is left
- **WHEN** a link, such as one to a file in the same change folder, resolves from the new place
- **THEN** the lead leaves it as it is
- **AND** step 9 says so (review step)

#### Scenario: A link broken in both places is left and listed
- **WHEN** a target resolves neither from the new place nor with one more `../`
- **THEN** the lead changes nothing and lists the link as unresolved in the notes
- **AND** step 9 says so (review step)

#### Scenario: Some links are skipped
- **WHEN** a link is a web address, a `#` anchor, an absolute path or `mailto:`
- **THEN** the lead does not change it
- **AND** step 9 names each kind (review step)

#### Scenario: A quoted link is left
- **WHEN** a markdown link sits inside a code span or a fenced block
- **THEN** the lead leaves it, as prose about link syntax
- **AND** step 9 names code spans and fenced blocks (review step)

#### Scenario: The report is in the notes
- **WHEN** the lead has repointed a change's links
- **THEN** the Lead notes in that change's `review-notes.md` list each link changed (old and new) and each left unresolved
- **AND** step 9 says where to list them (review step: read the notes file of a change archived under the rule)

#### Scenario: The worked example
- **WHEN** the Engineer builds a scratch folder outside the repository laid out as an archived change, holding the design's fixture (same-folder, file, anchored, reference-style, directory, broken-in-both-places, resolves-both-ways, web, `#`, absolute-path and quoted links), and follows step 9 as written
- **THEN** the links to files, a link with an anchor, a reference-style definition and a directory link, each broken by the move with its target present, gain one `../` (the anchor kept); the broken-in-both-places link is left and listed; the resolves-both-ways and same-folder links are left; the web, `#`, absolute-path and quoted links are untouched
- **AND** the Engineer's notes record the run and the comparison with an expected copy written first (a manual run, not `npm test`; review step: read the notes)

### Requirement: At archive the lead repoints links to the moved folder from other docs
After `openspec archive` moves a change folder, the lead SHALL also search the other docs for the folder's name (`git grep`) and repoint their links to it. It SHALL do this whether or not the profile names a repoint command: the rule that a named command runs "and nothing else" covers the folder's own links only.

#### Scenario: Another doc links into the change
- **WHEN** a doc outside the change folder links to a file in it and the change is archived
- **THEN** the link is repointed to the archived folder

#### Scenario: The profile names a command
- **WHEN** the profile names a repoint command
- **THEN** step 9 in `delivery.md` still has the lead repoint the links from other docs (review step)

