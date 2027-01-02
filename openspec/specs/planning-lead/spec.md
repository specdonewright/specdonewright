# planning-lead Specification

## Purpose
Planning runs have one runner: the planning lead names the run, calls Product and the Architect (except in a meeting run, which calls no agent until the close and then only Product), keeps the notes and the round cap (a meeting run has neither), asks the owner one question at a time, and hands over at approved docs. Its handoffs name the knowledge pages and architecture sections a run touches, and before stopping it lists what was said that lasts, which the Architect admits and edits on the owner's yes.
## Requirements
### Requirement: The planning lead runs planning
The planning layer SHALL include a planning lead that runs these planning runs: vision and strategy creation, roadmap creation (the first run), reviews of the roadmap, vision and strategy using the roadmap-review mode, and the meeting run, which the owner asks for when planning with the team in the room. In every run except the meeting run it SHALL call Product and the Architect for their work and SHALL NOT do their work itself. In a meeting run it SHALL call no agent during the meeting, as set out in the requirement "The meeting run calls no agents during the meeting".

#### Scenario: Each run is named and handed off
- **WHEN** the owner asks to plan, or the project has no roadmap
- **THEN** the planning lead names the run (first run, roadmap review, a vision or strategy draft, or a meeting)
- **AND** unless the run is a meeting, hands it to Product and the Architect, each a fresh agent, with the notes file and the round

#### Scenario: A new project
- **WHEN** the project has no roadmap
- **THEN** the planning lead runs the first run

#### Scenario: The owner plans with the team in the room
- **WHEN** the owner asks to plan with the team in the room
- **THEN** the planning lead names the run a meeting run
- **AND** does not name it a first run, a roadmap review or a vision or strategy draft

### Requirement: The planning lead applies the questions rules
In a planning run other than a meeting run, the planning lead SHALL keep the notes file, apply the README's triage and the round cap of two, start the notes file at `Rounds: 0` and add 1 after each review. It SHALL put each question to the owner one at a time, with a recommendation, and SHALL record each owner answer under Owner decisions with the date. It SHALL record each agent's model, tokens and duration in the notes file. An agent's report SHALL NOT count as the owner's approval. In a meeting run it SHALL keep no notes file, so there is no `Rounds:` line and no round cap, and Product's one review at the close is not a round. In a meeting run the approval that counts is the owner's, who is in the room; an agent's report never counts as approval.

#### Scenario: Questions go one at a time
- **WHEN** a planning run has three open questions for the owner
- **THEN** the planning lead asks one, with a recommendation, and waits for the answer before the next
- **AND** records each answer with its date

#### Scenario: Blockers after the cap
- **WHEN** a blocker is left after two rounds
- **THEN** the planning lead takes it to the owner and does not run a third round

#### Scenario: The README names one runner
- **WHEN** the README's section on questions is read
- **THEN** it names the planning lead as the one who applies the triage and the round cap in a planning run

#### Scenario: A meeting run has no notes file and no rounds
- **WHEN** a meeting run is held and closed
- **THEN** no notes file and no `Rounds:` line is created for it
- **AND** Product's review at the close is not counted as a round

#### Scenario: An agent's report is not approval in a meeting run
- **WHEN** Product's report at the close says an edit fits the strategy and vision
- **THEN** the planning lead does not treat the edit as approved on that report
- **AND** the edit stands only because the owner in the room approved it

### Requirement: The planning lead hands over at approved docs
The planning lead SHALL end a run when the owner has approved what the run drafted and the roadmap's top ready item is named. It SHALL hand over the approved docs, the top ready item and what is open, and SHALL stop. In a run other than a meeting run, what is open is what the notes file says; in a meeting run it is the misfits left open, listed in the closing message. Its text SHALL NOT name a delivery step.

#### Scenario: The run is done
- **WHEN** the owner has approved the drafted docs
- **THEN** the planning lead reports the docs, the top ready item and the open questions, and stops
- **AND** it starts no work on the item

#### Scenario: A meeting run ends the same way
- **WHEN** the person running a meeting closes it
- **THEN** the closing message names the roadmap's top ready item and lists what is left open
- **AND** the planning lead starts no work on the item

#### Scenario: Its text names no delivery step
- **WHEN** the planning lead's text is searched for `team-lead`, delivery files, delivery roles and archive steps
- **THEN** nothing is found

### Requirement: A planning-only install has the planning lead as a skill only
A planning-only install SHALL include the planning lead as a skill, and SHALL NOT include an agent file for it. The planning lead SHALL be run from the main session, because it must reach the owner and call the roles.

#### Scenario: Planning-only install
- **WHEN** a project installs only the planning layer
- **THEN** the planning lead's skill is installed and the manifest lists it
- **AND** no agent file for the planning lead is installed
- **AND** the planning-only checks (no `team-lead`, no delivery role, no archive step) still pass

#### Scenario: The checks can fail
- **WHEN** a test copy of the planning-only install lacks the skill, or has an agent file for it
- **THEN** the check reports it

### Requirement: The meeting run calls no agents during the meeting
In a meeting run the planning lead SHALL call no agent during the meeting. The people in the room do Product's and the Architect's thinking; the lead only facilitates and writes down what the room decides. The skill SHALL state this as its own numbered step, not as a note. The lead SHALL keep no attendee list.

#### Scenario: Nothing is called during the meeting
- **WHEN** a meeting is running and the room discusses a roadmap item, a milestone or the strategy
- **THEN** the planning lead calls neither Product nor the Architect nor any other agent
- **AND** keeps no attendee list

#### Scenario: The skill carries the rule as a step
- **WHEN** the planning lead's skill text is read
- **THEN** a numbered step names the meeting run and says it calls no agents

#### Scenario: A copy without the step is reported
- **WHEN** a test copy of the skill lacks the numbered step that says the meeting run calls no agents
- **THEN** the check reports it

#### Scenario: The closing message shows who was called
- **WHEN** a meeting is closed
- **THEN** the closing message lists every agent called, and the list shows Product only
- **AND** an agent called before the close is a breach that the retro reads from the usage record and the closing message

### Requirement: The meeting run writes only where the room says
In a meeting run the planning lead SHALL write into `ROADMAP.md` and `VISION.md` only what the room approves and only where someone in the chat says it goes. It SHALL mark each roadmap row or vision heading it adds or changes with the text `[not final]` appended to that row or heading. It SHALL keep no dated notes file and no attendee list.

#### Scenario: The room says where a thing goes
- **WHEN** someone in the chat says a thing goes in a named roadmap row
- **THEN** the planning lead writes it in that row and appends `[not final]` to the row
- **AND** asks for no formal notes file or list of people

#### Scenario: An edit to a vision heading is marked
- **WHEN** the room approves a change under a vision heading
- **THEN** the planning lead writes the change and appends `[not final]` to that heading

#### Scenario: Nothing is written the room has not approved
- **WHEN** a thing has been said in the chat but the room has not approved it
- **THEN** the planning lead writes nothing to the roadmap or vision for it

### Requirement: The meeting run captures anything unplaced as an idea
In a meeting run, when something is said with no clear place, the planning lead SHALL capture it at once, without asking the room where it goes, as one line in the `## Ideas` section of `ROADMAP.md` that links to its own doc under `docs/ideas/`. The line SHALL be a title in the room's words and the link only, and SHALL NOT be an item, SHALL NOT be ordered, and SHALL NOT be the top ready item. The idea doc SHALL fix only a `# Title` heading, the same words as the line; the rest SHALL be what the room said, in its words, with no required front matter, date, owner, state or sections. The line SHALL carry no `[not final]` mark. When the room returns to an idea, the lead SHALL append the new context to the existing doc, in the room's words, without asking and without rewriting or deleting earlier text, and SHALL NOT write a second doc for the same idea. The lead SHALL NOT place or drop an idea on its own. When the room places an idea, the lead SHALL write the row or vision text marked `[not final]`, link the idea doc from it, remove the line from Ideas and keep the doc as it is. When the room drops an idea, the lead SHALL remove the line from Ideas and append one line to the doc, `Dropped: <the room's reason>`. The lead SHALL NOT delete an idea doc.

#### Scenario: A thing is said with no place
- **WHEN** someone in the room says an idea and nobody says where it goes
- **THEN** the planning lead adds a line `- [Title](docs/ideas/<slug>.md)` to the Ideas section and writes the doc, with the `# Title` heading and the room's words
- **AND** does not ask the room where it should go

#### Scenario: The idea line is not an item
- **WHEN** the Ideas section holds a line
- **THEN** the line has no ID, milestone, strategy point, owner, state or date
- **AND** it is not counted toward a milestone's exit test and is never named the top ready item

#### Scenario: The doc is loose
- **WHEN** the room gives one sentence for an idea
- **THEN** the planning lead writes the doc with the heading and that sentence, and adds no front matter, date or required section

#### Scenario: The room returns to an idea
- **WHEN** the room adds context to an idea whose doc already exists
- **THEN** the planning lead appends the new context below the old, in the room's words, without asking
- **AND** earlier text is unchanged and no second doc is written

#### Scenario: The room places an idea
- **WHEN** the room says where an idea goes
- **THEN** the planning lead writes the row or vision text marked `[not final]`, linked to the idea doc
- **AND** the line is gone from Ideas, moved and not copied, and the doc is kept unchanged

#### Scenario: The room drops an idea
- **WHEN** the room drops an idea
- **THEN** the planning lead removes its line from Ideas and appends `Dropped: <the room's reason>` to the doc
- **AND** the doc is kept

#### Scenario: The lead never decides an idea's fate
- **WHEN** an idea sits in the Ideas section and the room has said nothing about it
- **THEN** the planning lead neither places nor drops it

### Requirement: The meeting run names gaps without filling them
In a meeting run the planning lead SHALL check the result against the roadmap rules in the planning layer's `planning.md` and SHALL name each gap for the room to settle. It SHALL NOT fill a gap.

#### Scenario: A milestone has no exit test
- **WHEN** the roadmap after the room's edits has a milestone with no exit test
- **THEN** the planning lead lists that milestone as a gap for the room to settle
- **AND** writes no exit test

#### Scenario: The rules come from planning.md
- **WHEN** the lead checks the roadmap
- **THEN** it applies the roadmap rules as `planning.md` states them, and does not rely on a separate list of its own

### Requirement: The close of a meeting run
A meeting run SHALL end when the person running the session closes it by saying so in the chat. The planning lead SHALL then, in this order: hand Product, one fresh agent, the rows and headings marked `[not final]`, the vision and the strategy; print Product's lines to the room; and remove every `[not final]` and name the roadmap's top ready item. Product's review SHALL run at every close. Product SHALL review only the marked edits, reading the vision and strategy only to judge them, and SHALL answer in one line each, with a reason: whether a marked edit affects the vision or strategy, whether it fits them, and whether anything is missing in the strategy or roadmap. Product SHALL NOT draft work items or proposals and SHALL NOT edit any doc. The planning lead SHALL NOT write a fix on Product's word; the room settles a misfit by its usual direction in the chat, and a misfit the room leaves open SHALL be listed in the closing message as open. The closing message SHALL list Product as the only agent called, with its model, tokens and duration. A session that ends without a close leaves its marks, and the next meeting run SHALL start by listing any `[not final]` it finds and asking the room to close or settle them.

#### Scenario: Product reviews at every close
- **WHEN** the person running the session closes a meeting, even a short one
- **THEN** the planning lead hands Product the marked edits, the vision and the strategy
- **AND** Product answers one line each with a reason

#### Scenario: Product reads only the marked edits
- **WHEN** Product reviews at the close
- **THEN** Product reads the edits marked `[not final]`, the vision and the strategy
- **AND** does not read the Ideas section or the idea docs

#### Scenario: Product drafts nothing and edits nothing
- **WHEN** Product reports at the close
- **THEN** its report contains no work item or proposal drafted from the meeting
- **AND** no doc has been edited by Product

#### Scenario: The room settles a misfit
- **WHEN** Product names a marked edit that does not fit the strategy or vision
- **THEN** the planning lead prints the line to the room and writes no fix on Product's word
- **AND** the room settles it by direction in the chat, or the misfit is listed in the closing message as open

#### Scenario: Marks are removed after the review
- **WHEN** the review is done and the room has settled or left open each misfit
- **THEN** the planning lead removes every `[not final]` from the roadmap and vision
- **AND** names the roadmap's top ready item in the closing message

#### Scenario: Product runs before the marks go
- **WHEN** the close is run
- **THEN** Product is handed the marked edits before any mark is removed

#### Scenario: The closing message lists Product only
- **WHEN** the meeting is closed
- **THEN** the closing message lists Product as the only agent called, with its model, tokens and duration
- **AND** no `Rounds:` line is written

#### Scenario: A session ends without a close
- **WHEN** a session ends with `[not final]` still in the roadmap
- **THEN** the next meeting run starts by listing each `[not final]` it finds
- **AND** asks the room to close or settle them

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

