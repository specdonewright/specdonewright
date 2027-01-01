# knowledge-capture Specification

## Purpose
Every agent before it reports, and a session when work wraps up, checks what it learned against the knowledge-pages test, and lists what passes or says none and why. Roles propose, the Architect admits and edits, and in a session one yes applies the list. This gives lasting facts a route onto the knowledge pages and the architecture doc without a session-end hook.
## Requirements
### Requirement: The core README offers a capture when work wraps up, and only when something passes the test
The core README SHALL say that when a piece of work wraps up or the user says they are done, and something learned passes the Knowledge pages test, the session lists it and asks. If nothing passes, the README SHALL have the session say nothing. The rule SHALL be in the planning layer's README and SHALL name no delivery-only file.

#### Scenario: Work wraps up with something lasting learned
- **WHEN** a session finishes a piece of work and something learned passes the Knowledge pages test
- **THEN** the README tells it to offer the capture

#### Scenario: Nothing passes the test
- **WHEN** a session wraps up and nothing learned passes the Knowledge pages test
- **THEN** the README tells it to say nothing about capture

#### Scenario: A planning-only install
- **WHEN** only the planning layer is installed
- **THEN** its README still holds the capture rule

### Requirement: The offer is one line an item, with one ask
The README SHALL have each item take one line naming the page it goes on and its source. When no page fits, the item SHALL name a new page and its doc-map row. The session SHALL ask once, and one yes SHALL apply the whole list.

#### Scenario: The user says yes
- **WHEN** the user answers yes to a listed capture
- **THEN** every item on the list is applied, with no further ask per item

#### Scenario: No page fits
- **WHEN** an item fits no existing knowledge page
- **THEN** its line names a new page and the doc-map row that page gets

### Requirement: Inside a change the items wait for the pre-archive review
Inside a change, the README SHALL have the items go in the change's notes file under "Knowledge to promote". The delivery flow's pre-archive review SHALL write those items to the knowledge pages, in the archive pull request.

#### Scenario: A yes inside a change
- **WHEN** the user says yes to a capture during a change
- **THEN** the items are in the change's notes under "Knowledge to promote", and no knowledge page changes yet

#### Scenario: The pre-archive review
- **WHEN** the pre-archive review runs for a change whose notes list "Knowledge to promote" items
- **THEN** the delivery flow has it write them to the knowledge pages

### Requirement: Outside a change the capture is a docs chore the session builds
Outside a change, the README SHALL say the items are a docs edit in its own pull request. The delivery chore rules SHALL say the session that offered the capture builds the chore and the Architect reads the diff.

#### Scenario: A yes outside a change
- **WHEN** the user says yes to a capture in a session that is not a change
- **THEN** the session makes the docs edit in its own pull request
- **AND** the Architect reads the diff

### Requirement: The rules block points to the capture rule
The `AGENTS.md` block the delivery layer installs SHALL carry one line that tells a session to apply the README's capture rule when work wraps up or the user says they are done. The line SHALL point to the README and SHALL NOT restate the rule. Claude Code sessions SHALL get it through `CLAUDE.md`'s import of `AGENTS.md`, with no line of their own.

#### Scenario: A plain session
- **WHEN** a session with no skill loads the installed block
- **THEN** the block's last line points it to the capture rule in the README

#### Scenario: A Claude Code session
- **WHEN** a Claude Code session loads `CLAUDE.md`
- **THEN** it reaches the same line through the `AGENTS.md` import

### Requirement: No session-end hook
The capture SHALL NOT depend on a hook or other tooling that fires at the session's end.

#### Scenario: A session ends with no wrap-up
- **WHEN** a session ends without the work wrapping up or the user saying they are done
- **THEN** no capture is offered

