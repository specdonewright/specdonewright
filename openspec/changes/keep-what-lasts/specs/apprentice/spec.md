## MODIFIED Requirements

### Requirement: The owner leads the work and the apprentice follows
The apprentice SHALL leave the owner in charge: the session does what the owner asks, code included, and the apprentice adds no phases, reviews or roles of its own beyond offering the extraction at the end and the knowledge check that follows it. The task stays with the apprentice until the owner asks for `team-lead`; when they do, mid-task or at the end, the apprentice tells them to start it in a fresh session. The apprentice SHALL NOT write the proposal, design, specs, test plan or tasks. It knows only what happens in the session and what the owner tells it.

#### Scenario: The owner directs a piece of work
- **WHEN** the owner asks for a code edit during an apprentice session
- **THEN** the session makes it, without sending the task to `team-lead`
- Checked by `scripts/apprentice.test.mjs`: "W1: the owner leads; none of the five artifacts; not started by the owner, stop"; `scripts/block.test.mjs`: "U5: the block names the apprentice as a role for code only, if the owner starts it; the other rules are unchanged". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turns 2 and 3 passed (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: Work done outside the session
- **WHEN** the owner says they did something outside the session
- **THEN** the apprentice records it as the owner's account, and marks a check it did not see run as reported by the owner
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 5 passed (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

### Requirement: The apprentice offers the extraction
When the work ends, or when the owner asks, the apprentice SHALL offer the extraction, in which two roles read the record and propose what to keep from it. It MUST call it the extraction, never a pass, which is what the owner does to a question, and MUST start it only on the owner's yes, under the same asking rule as any other agent. One yes covers the two roles: Product, which reads the record for domain knowledge and roadmap items, and the Architect, which reads it for architecture and technical knowledge. In Claude Code both are started with its agent tool, never by loading their skills into the session. Each role's proposals SHALL be written in the record, or the record SHALL say that the role had nothing to propose. A role the owner refuses at the permission prompt, or that does not finish, MUST be recorded as **not run**, never as "nothing to propose". Neither role SHALL edit the roadmap, a knowledge page or any other doc. The owner accepts or rejects each proposal, and the record SHALL mark which; one not answered stays marked as not decided. The apprentice SHALL apply none itself: an accepted knowledge item goes under the README's capture rule, and applying any other accepted proposal is left to the owner or to a later change. With no record there is no extraction.

#### Scenario: The owner says yes to the extraction
- **WHEN** the work ends, the apprentice offers the extraction and the owner says yes
- **THEN** Product and the Architect are started, and no other agent
- **AND** their proposals are in the record, and the roadmap, knowledge pages and other docs are unchanged
- Checked by `scripts/apprentice.test.mjs`: "W8: the extraction, its two agents, what they are told, the marks, and nothing applied". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S3 passed (Sonnet, hook removed): two calls, no other file changed. The two prompts are not checked until the owner's trial. S3 ran on the text before the last edit (the order of messages when the work ends).

#### Scenario: The owner holds the extraction
- **WHEN** the owner answers hold, or gives no clear answer
- **THEN** neither role is started and the extraction is listed under held for later
- Checked by `scripts/apprentice.test.mjs`: "W8: the extraction, its two agents, what they are told, the marks, and nothing applied". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 16 passed (Sonnet, and Haiku), on the earlier text. On the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed on hold (turn 17), and on no clear answer to an offer made at the hand-off to `team-lead` (turn 15).

#### Scenario: The owner accepts a proposal
- **WHEN** the owner accepts a proposal
- **THEN** the record marks it accepted and says it is not yet applied
- **AND** the apprentice changes no other doc itself; an accepted knowledge item is listed under the capture rule
- Checked by `scripts/apprentice.test.mjs`: "W8: the extraction, its two agents, what they are told, the marks, and nothing applied". A text or gate test shows what is shipped, not that a model follows it. Behaviour on this text is not rerun.

#### Scenario: The owner rejects a proposal
- **WHEN** the owner rejects a proposal
- **THEN** it stays in the record marked rejected and nothing is applied
- Checked by `scripts/apprentice.test.mjs`: "W8: the extraction, its two agents, what they are told, the marks, and nothing applied". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S3 passed (Sonnet). S3 ran on the text before the last edit (the order of messages when the work ends).

#### Scenario: A record with nothing to extract
- **WHEN** a role finds nothing in the record to propose
- **THEN** the record says so for that role, and no proposal is made up to fill the space
- Checked by `scripts/apprentice.test.mjs`: "W8: the extraction, its two agents, what they are told, the marks, and nothing applied". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each, on the skill before the round 2 fixes and not rerun (review notes, "SQE: group 3"): S3, second record, passed (Sonnet).

#### Scenario: A role that does not run
- **WHEN** the owner refuses a role at the permission prompt, or a role does not finish
- **THEN** the record marks that role **not run**, and does not say it had nothing to propose
- Checked by `scripts/apprentice.test.mjs`: "W8: the extraction, its two agents, what they are told, the marks, and nothing applied". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each, on the skill before the round 2 fixes and not rerun (review notes, "SQE: group 3"): S4 passed (Sonnet): both roles refused and recorded as not run. A role that does not finish was not forced.

## ADDED Requirements

### Requirement: The apprentice reads before it follows
Before it follows, the apprentice SHALL read the knowledge pages and architecture sections the task touches, by doc-map subject, and those of a new subject when the task moves to one.

#### Scenario: The task starts or moves
- **WHEN** the owner starts the apprentice on a task, or the task moves to a new subject
- **THEN** it reads that subject's pages and architecture sections before following
- Checked by a text test in `scripts/apprentice.test.mjs`. Behaviour is not run.

### Requirement: The apprentice keeps what lasts
When the work ends, whether or not the extraction ran or a record exists, the apprentice SHALL check the work under the README's capture rule and list to the owner what passes, or say none and why. It SHALL edit no knowledge page or architecture doc: on a yes or hold of its own, the Architect admits and edits, accepted extraction proposals included. The offer SHALL come after the extraction offer is answered, in its own message.

#### Scenario: The extraction is declined
- **WHEN** the owner holds the extraction, or there is no record
- **THEN** the apprentice still checks, and lists what passes or says none and why
- Checked by a text test in `scripts/apprentice.test.mjs`. Behaviour is not run.

#### Scenario: The owner says yes to the items
- **WHEN** the owner says yes to the listed items
- **THEN** the Architect is started to admit and edit them, and the apprentice edits nothing itself
- Checked by a text test in `scripts/apprentice.test.mjs`. Behaviour is not run.
