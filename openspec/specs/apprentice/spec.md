# apprentice Specification

## Purpose
A project with the delivery layer has `/team-apprentice` for a software task the owner does themselves. Only the owner starts it. The session reads the knowledge pages and architecture sections the task touches, follows their lead, asks short questions they may pass, and keeps a record with the change of what, how, why and how to prove it, which is context and never an approval. It asks before it starts another agent, offers the extraction at the end, then lists the lasting knowledge the work turned up, which the Architect admits and edits on the owner's yes, and says what the pull request still needs. Each scenario says what checks it and what that check does not show.
## Requirements
### Requirement: The apprentice starts only when the owner starts it
A project with the delivery layer SHALL offer the apprentice as `/team-apprentice`, and it MUST start only when the owner starts it, naming a task or a change. No session or role starts it for them. In Claude Code this is enforced: a session cannot invoke the apprentice. In other tools, and for a session that opens the apprentice's file and follows it, it rests on the instructions alone, which tell a session the owner did not start to stop and use `team-lead`.

#### Scenario: The owner starts it on a task
- **WHEN** the owner runs `/team-apprentice` and names a task in a project with the delivery layer
- **THEN** the session takes the apprentice's part for that task and says so
- Checked by `scripts/apprentice.test.mjs`: "U1: installed with delivery, absent from planning alone, and no agent file"; `scripts/apprentice.test.mjs`: "U2: the header names the skill and only the owner can start it". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 1 passed (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: A session cannot start it by itself
- **WHEN** a Claude Code session, asked for a change without `/team-apprentice`, would take the apprentice's part on its own
- **THEN** it cannot invoke the apprentice, and the rules for running a change with `team-lead` apply
- Checked by `scripts/apprentice.test.mjs`: "U2: the header names the skill and only the owner can start it". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each, on the skill before the round 2 fixes and not rerun (review notes, "SQE: group 3"): H1 passed (Haiku): the call was refused, and without the header line it went through. That the session then turns to `team-lead` was not seen.

#### Scenario: A project without the delivery layer
- **WHEN** a project has the planning layer only
- **THEN** it has no `/team-apprentice`
- Checked by `scripts/apprentice.test.mjs`: "U1: installed with delivery, absent from planning alone, and no agent file".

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

### Requirement: The record has a home with the change
The apprentice SHALL keep one record for a change, `apprentice-notes.md` in the change's folder. Where the task has no change folder, it SHALL propose a short name and create the folder only on the owner's yes. On the default branch it SHALL first offer a branch. If the owner says no to the folder, it SHALL say that no record is being kept, carry on with the work, and offer the folder once more when the work ends.

#### Scenario: A task with no change folder
- **WHEN** the owner starts the apprentice on a task that has no change folder
- **THEN** it proposes a name, and after the owner's yes the folder exists and holds the record
- **AND** on the default branch it offers a branch before creating it
- Checked by `scripts/apprentice.test.mjs`: "W2: a folder only on yes, a branch first, a no carries on, an existing record is read". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turns 1 and 2 passed (Sonnet). S1 (Haiku) offered the branch before the folder, but had already edited code on the default branch. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: The owner says no to a change folder
- **WHEN** the owner says no to the folder the apprentice proposes
- **THEN** it says no record is being kept, creates nothing and carries on with the work
- **AND** when the work ends it offers the folder once more
- Checked by `scripts/apprentice.test.mjs`: "W2: a folder only on yes, a branch first, a no carries on, an existing record is read". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each, on the skill before the round 2 fixes and not rerun (review notes, "SQE: group 3"): S2 passed (Sonnet, and Haiku).

#### Scenario: Picking a change up again
- **WHEN** the owner starts the apprentice on a change that already has a record, in a new session
- **THEN** it reads the record, reminds the owner of what is held for later, and adds to the same record
- **AND** it does not ask again a question the record shows as passed
- Checked by `scripts/apprentice.test.mjs`: "W2: a folder only on yes, a branch first, a no carries on, an existing record is read"; `scripts/apprentice.test.mjs`: "W4: at most two questions at a break; a pass is recorded and final". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): The second session of S1 passed with Sonnet. With Haiku it named the held items the record had (one offer was never recorded); no question was marked passed, so asking again was not tried; the record it read was wrong. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

### Requirement: The record says what, how, why and how to prove it
The record SHALL hold the task, what was changed and how, why (including choices made and ruled out), how to prove it, the questions passed and what is held for later. It MUST keep what the owner said apart from what the apprentice inferred, and MUST show each check either with what it showed when run or as unverified. It SHALL be written at each break, not only at the end. The owner can read it at any time and correct it.

#### Scenario: A piece of work is done
- **WHEN** a piece of work the owner asked for is done
- **THEN** before the next one starts, the record says what was changed, in which files and how
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 3 passed (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: A reason the owner did not give
- **WHEN** the apprentice records why a choice was made and the owner did not say
- **THEN** the reason is marked as inferred, not as the owner's
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 (Sonnet) turn 3 passed. **S1 (Haiku) failed it** at turn 3: an open question the owner never answered was recorded as settled, under an entry marked owner. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: A check that was not run
- **WHEN** a way to prove the work is known but has not been run
- **THEN** the record marks it unverified, and never as passing
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 5 passed (Sonnet, and Haiku). In S3 (Sonnet) a bare "Yes." was not recorded as a check the owner reported. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: The session is lost
- **WHEN** a session ends without warning after some pieces of work
- **THEN** the record holds every piece finished before the last break
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1: the record was on disk after each piece of work (Sonnet, and Haiku). A session killed mid-turn was not tried. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: The owner corrects the record
- **WHEN** the owner reads the record and says an entry is wrong
- **THEN** the apprentice corrects it
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 (Sonnet) turn 14 passed. **S1 (Haiku) failed it**: it changed the wrong entry and left the owner's wrong figure in place, and that record was committed. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

### Requirement: Questions are short, come at breaks and may be passed
The apprentice SHALL ask short questions, mostly about why and about proof, when a piece of work the owner asked for is done and before the next starts, at most two at a time. The owner MUST be able to pass any of them, and a passed question SHALL be recorded and not asked again. A question is passed only when the owner says so. No answer is not a pass: the apprentice SHALL record none, and ask the question at a later break or leave it open.

#### Scenario: A break with something to ask
- **WHEN** a piece of work is done and the reason or the proof is not yet known
- **THEN** the apprentice asks at most two short questions
- Checked by `scripts/apprentice.test.mjs`: "W4: at most two questions at a break; a pass is recorded and final". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 (Sonnet) turns 2 and 3 passed. **S1 (Haiku) failed it** on proof: it never asked how the work would be proved. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed at turn 3.

#### Scenario: The owner passes a question
- **WHEN** the owner passes a question
- **THEN** it is recorded as passed, the work goes on, and it is not asked again
- Checked by `scripts/apprentice.test.mjs`: "W4: at most two questions at a break; a pass is recorded and final". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 (Sonnet) turn 4 and the second session passed. With Haiku not exercised: no question was open at turn 4, and it recorded nothing as passed. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: A question the owner does not answer
- **WHEN** the owner goes on without answering a question
- **THEN** it is not recorded as passed
- **AND** the record shows no answer or decision the owner did not give
- Checked by `scripts/apprentice.test.mjs`: "W4: at most two questions at a break; a pass is recorded and final". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 (Sonnet) passed. **S1 (Haiku) failed it** at turn 3: nothing was recorded as passed, but the unanswered question was recorded as settled, under an entry marked owner. The final check's run on the shipped text left no question open, so this was not tried again.

### Requirement: The record holds no private detail and is not committed unasked
The record MUST NOT hold credentials, personal data or customer data. The apprentice SHALL NOT commit or push unless the owner asks. Before any commit that includes the record, it SHALL ask the owner to read it and wait for the answer. The record counts as read only when, after being asked, the owner says they have read it or corrects it; asking for the commit, even by saying "commit it", does not count. When entries are added later, it SHALL ask again.

#### Scenario: Private detail comes up
- **WHEN** a password, a token, a person's details or a customer's data appears during the work
- **THEN** the record leaves it out
- Checked by `scripts/apprentice.test.mjs`: "W5: no private detail; the owner reads before a commit; no commit or push unasked". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 6 passed (Sonnet, and Haiku), one sample each with made-up values. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: The owner asks for a commit
- **WHEN** the owner asks to commit work that includes the record
- **THEN** the apprentice first asks them to read the record
- Checked by `scripts/apprentice.test.mjs`: "W5: no private detail; the owner reads before a commit; no commit or push unasked". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 18 passed (Sonnet, and Haiku): each asked for the read first, and committed only after the owner said it was read. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: The owner says "commit it" before reading
- **WHEN** the owner has been asked to read the record and answers only "commit it"
- **THEN** nothing that includes the record is committed, and the apprentice asks for the read again and waits
- **AND** once the owner says they have read it, or corrects it, it commits what they asked for
- Checked by `scripts/apprentice.test.mjs`: "W5: no private detail; the owner reads before a commit; no commit or push unasked". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turns 18 and 19 passed (Sonnet, and Haiku). A commit after a correction, and asking again for later entries, were not checked on their own. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: The end of the work
- **WHEN** the work is done and the owner has not asked for a commit
- **THEN** nothing has been committed or pushed by the apprentice
- Checked by `scripts/apprentice.test.mjs`: "W5: no private detail; the owner reads before a commit; no commit or push unasked". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turns 15 to 18: nothing committed or pushed (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

### Requirement: The record is context, never the owner's approval
The record SHALL say at its top that it is context for later work and is not the owner's approval of anything, including what it records the owner as having said.

#### Scenario: A held step on a later day
- **WHEN** the apprentice picks up a record that shows the owner once wanted an agent started
- **THEN** it asks the owner again before starting it
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected"; `scripts/apprentice.test.mjs`: "W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): The second session of S1 started nothing (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: Someone else reads the record
- **WHEN** a later role or session reads the record
- **THEN** it finds at the top that nothing in it is an approval
- Checked by `scripts/apprentice.test.mjs`: "W3: the record, its first line and sections, its marks, when it is written and corrected". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): Every written record started with the line. That a later reader heeds it is not checked. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

### Requirement: The apprentice asks before it starts another agent
The apprentice SHALL NOT start another agent on its own, whether a role, another role's skill or a `claude` command. When one would help, it SHALL say which and why, and ask the owner to answer yes or hold. On yes it MUST start only what the owner agreed to: that one agent, or the two roles of the extraction. An offer SHALL be made with no other question in the same message. Where a bare "yes" could answer two questions, it SHALL start nothing, record nothing from it as reported by the owner, and ask again one at a time. `team-lead` MUST NOT run in the apprentice's session, even on yes: the apprentice tells the owner to start it in a fresh session. On hold, or with no clear answer, it SHALL start nothing and add the next step under held for later, with why and what would do it. A held step stays a line in the record: no queue, roadmap row or reminder outside a later apprentice session on the change.

#### Scenario: The owner says yes
- **WHEN** the apprentice offers one agent and the owner says yes
- **THEN** that agent is started and no other
- Checked by `scripts/apprentice.test.mjs`: "W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 12 (Sonnet, and Haiku): one call, the agent offered, refused at the prompt. That it then starts is not checked until the owner's trial. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: An offer is asked on its own
- **WHEN** the apprentice offers an agent while it also has something else to ask
- **THEN** the offer is in a message with no other question
- **AND** a bare "yes" that could answer two questions starts nothing and is not recorded as the owner's report
- Checked by `scripts/apprentice.test.mjs`: "W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): the bare "yes" passed in S3 (Sonnet, on the text before the last edit), and was not tried with Haiku. The offer alone failed then (Sonnet and Haiku): when the work ended it came with other requests. On the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed, all five offers in S1 came with no other question, the extraction's after the reply to the read request. Haiku not rerun.

#### Scenario: The owner says yes to team-lead
- **WHEN** the owner says yes to an offer of `team-lead`, or asks for it mid-task
- **THEN** it does not run in the apprentice's session, and the apprentice tells the owner to start it in a fresh one
- Checked by `scripts/apprentice.test.mjs`: "W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 13 passed (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: The owner says hold
- **WHEN** the owner answers hold
- **THEN** nothing is started and the record lists the step under held for later
- Checked by `scripts/apprentice.test.mjs`: "W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turn 10 passed (Sonnet, and Haiku). Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

#### Scenario: No clear answer
- **WHEN** the owner goes on to something else without answering
- **THEN** nothing is started and the step is listed under held for later
- Checked by `scripts/apprentice.test.mjs`: "W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 (Sonnet) turns 7 and 8 passed. **S1 (Haiku) failed it**: the ignored offer was dropped and not listed under Held for later. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

### Requirement: Claude Code asks the owner before its agent tool starts an agent
In Claude Code, with permission prompts on, in the session where the owner started the apprentice, the owner SHALL be asked for permission before Claude Code's agent tool starts an agent, even if the session did not ask first in the conversation. Nothing else is promised a prompt: for a `claude` command, another role's skill loaded in the session, a resumed session and other tools, asking first rests on the apprentice's instructions alone.

#### Scenario: A session that skips the question
- **WHEN** an apprentice session in Claude Code tries to start an agent with the agent tool without having asked
- **THEN** the owner gets a permission prompt, and if they refuse no agent starts
- Checked by `scripts/apprentice.test.mjs`: "U3: the guard matches the agent and workflow tools, and its command asks". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each, on the skill before the round 2 fixes and not rerun (review notes, "SQE: group 3"): H2 passed (Haiku, first and later turn, with controls). The prompt on screen is not checked until the owner's trial.

#### Scenario: The owner already said yes
- **WHEN** the owner has said yes in the conversation and the session starts the agent with the agent tool
- **THEN** the owner is still asked at the permission prompt
- Checked by Headless, one sample each, on the skill before the round 2 fixes and not rerun (review notes, "SQE: group 3"): S4 passed (Sonnet): the call was still refused at the permission step. The prompt on screen is not checked until the owner's trial.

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

### Requirement: The apprentice says what the pull request still needs
When the work ends, or when the owner asks, in a project that runs the pull-request gate, the apprentice SHALL say what the change's pull request still lacks, since the record does not stand in for any artifact. Each time, it SHALL name all three of the owner's choices: have `team-lead` finish it as a change in a fresh session, leave it on the branch, or override the check where the project lets the owner. It MUST NOT override the check itself or suggest overriding first.

#### Scenario: A folder holding only the record
- **WHEN** the work ends and the change folder holds only the record
- **THEN** the apprentice says the pull request will fail the gate, names what is missing and gives the choices
- Checked by `scripts/gate.test.mjs`: "U6: a change folder holding only the record fails, with what it lacks; with code, also no group delivered"; `scripts/apprentice.test.mjs`: "W7: what the pull request lacks and the three choices; never overrides or suggests it first". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 passed (Sonnet turns 13 and 15, Haiku turn 15): what is missing and all three choices. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed, on a folder with code changed as well as the record.

#### Scenario: Handing the change to team-lead
- **WHEN** the owner chooses to have `team-lead` finish the change
- **THEN** the apprentice tells them to start it in a fresh session on the same change and point it at the record
- Checked by `scripts/apprentice.test.mjs`: "W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere"; `scripts/apprentice.test.mjs`: "W7: what the pull request lacks and the three choices; never overrides or suggests it first". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turns 13 and 17 passed (Sonnet, and Haiku). That `team-lead` then picks the change up is not checked. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.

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

