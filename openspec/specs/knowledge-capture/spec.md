# knowledge-capture Specification

## Purpose
Every agent before it reports, and a session when work wraps up, checks what it learned against the knowledge-pages test, and lists what passes or says none and why. Roles propose, the Architect admits and edits, and in a session one yes applies the list. This gives lasting facts a route onto the knowledge pages and the architecture doc without a session-end hook.
## Requirements
### Requirement: The core README offers a capture when work wraps up, and only when something passes the test
The core README SHALL say that when something learned passes the Knowledge pages test, it is listed, one line an item, for a knowledge page or the architecture doc, and that a session then asks. If nothing passes, the README SHALL have the agent or session say `Knowledge: none, <why, about this work>`, and SHALL say that much work turns up none and that this is a good answer. The rule SHALL be in the planning layer's README and SHALL name no delivery-only file.

#### Scenario: Work wraps up with something lasting learned
- **WHEN** a session finishes a piece of work and something learned passes the Knowledge pages test
- **THEN** the README tells it to offer the capture

#### Scenario: Nothing passes the test
- **WHEN** a session wraps up or an agent reports, and nothing learned passes the test
- **THEN** the README tells it to say `Knowledge: none` with a reason about this work, and to ask nothing
- **AND** a missing page or row is not accepted as the reason

#### Scenario: A planning-only install
- **WHEN** only the planning layer is installed
- **THEN** its README still holds the capture rule

### Requirement: The offer is one line an item, with one ask
The README SHALL have each item take one line naming the page it goes on, or the architecture doc, and its source. When no page fits, the item SHALL name a new page and its doc-map row. The session SHALL ask once, and one yes SHALL apply the whole list, save what the Architect leaves out as failing the test, with a few words why.

#### Scenario: The user says yes
- **WHEN** the user answers yes to a listed capture
- **THEN** every item on the list is applied, save any the Architect leaves out with why, with no further ask per item

#### Scenario: No page fits
- **WHEN** an item fits no existing knowledge page
- **THEN** its line names a new page and the doc-map row that page gets

### Requirement: Inside a change the items wait for the pre-archive review
Inside a change run with the delivery flow, the items SHALL go in the change's notes file under "Knowledge to promote", as the README says, and wait for the pre-archive review. An apprentice session is not such a run, even where it has a change folder: a yes there goes to the Architect, who admits and edits then. The delivery flow's pre-archive review SHALL write those items to the knowledge pages and the architecture doc, in the archive pull request. It SHALL add to the architecture doc the design decisions that still shape the system, a line and a link each, and correct or remove lines the change made untrue. With nothing to promote, it SHALL write `none: <why>` under that heading. It SHALL apply the third size check to each page and to the architecture doc it edits, state in the notes the lines added and removed in each, and say why where one grew by more than 10.

#### Scenario: A yes inside a change
- **WHEN** the user says yes to a capture during a change run with the delivery flow
- **THEN** the items are in the change's notes under "Knowledge to promote", and no knowledge page or architecture doc changes yet

#### Scenario: A yes in an apprentice session
- **WHEN** the owner says yes to listed items in an apprentice session that has a change folder
- **THEN** the Architect is started to admit and edit them, without waiting for a pre-archive review

#### Scenario: The pre-archive review
- **WHEN** the pre-archive review runs for a change
- **THEN** it writes the listed items and still-shaping design decisions to the knowledge pages and the architecture doc, and states the lines added and removed in each
- **AND** with nothing to promote, it writes `none:` and the reason under "Knowledge to promote"

### Requirement: Outside a change the capture is a docs chore the session builds
Outside a change, the README SHALL say the items are a docs edit in its own pull request. The delivery chore rules SHALL say a knowledge capture outside a change is a chore the session builds, and that the Architect reads the diff, or Product where the Architect made the edit.

#### Scenario: A yes outside a change
- **WHEN** the user says yes to a capture in a session that is not a change
- **THEN** the docs edit goes in its own pull request
- **AND** the Architect reads the diff

#### Scenario: The Architect made the edit
- **WHEN** the Architect made the edit for a capture outside a change
- **THEN** Product reads the diff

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

### Requirement: Roles propose and the Architect admits and edits
The README SHALL say that after the first run, roles propose and the Architect admits and makes the edit, to knowledge pages and the architecture doc. A session outside a change SHALL write its own, which the Architect reads, unless its skill or session rules hand them over. What fails the test SHALL be left out or removed, with a few words why in the notes where there are any, and SHALL NOT count as a fault of whoever listed it.

#### Scenario: An engineer learns something
- **WHEN** an engineer's work turns up a lasting fact during a change
- **THEN** the engineer lists it and edits neither a knowledge page nor the architecture doc

#### Scenario: An item fails the test
- **WHEN** the Architect finds a listed item that fails the test
- **THEN** it leaves the item out and says why in a few words in the change's notes

