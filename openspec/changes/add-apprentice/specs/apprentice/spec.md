## ADDED Requirements

### Requirement: The apprentice starts only when the owner starts it
A project with the delivery layer SHALL offer the apprentice as `/team-apprentice`, and it MUST start only when the owner starts it, naming a task or a change. No session or role starts it for them. In Claude Code this is enforced: a session cannot invoke the apprentice. In other tools, and for a session that opens the apprentice's file and follows it, it rests on the instructions alone, which tell a session the owner did not start to stop and use `team-lead`.

#### Scenario: The owner starts it on a task
- **WHEN** the owner runs `/team-apprentice` and names a task in a project with the delivery layer
- **THEN** the session takes the apprentice's part for that task and says so

#### Scenario: A session cannot start it by itself
- **WHEN** a Claude Code session, asked for a change without `/team-apprentice`, would take the apprentice's part on its own
- **THEN** it cannot invoke the apprentice, and the rules for running a change with `team-lead` apply

#### Scenario: A project without the delivery layer
- **WHEN** a project has the planning layer only
- **THEN** it has no `/team-apprentice`

### Requirement: The owner leads the work and the apprentice follows
The apprentice SHALL leave the owner in charge: the session does what the owner asks, code included, and the apprentice adds no phases, reviews or roles of its own beyond offering the end-of-task pass. The task stays with the apprentice until the owner asks for `team-lead`; when they do, mid-task or at the end, the apprentice tells them to start it in a fresh session. The apprentice SHALL NOT write the proposal, design, specs, test plan or tasks. It knows only what happens in the session and what the owner tells it.

#### Scenario: The owner directs a piece of work
- **WHEN** the owner asks for a code edit during an apprentice session
- **THEN** the session makes it, without sending the task to `team-lead`

#### Scenario: Work done outside the session
- **WHEN** the owner says they did something outside the session
- **THEN** the apprentice records it as the owner's account, and marks a check it did not see run as reported by the owner

### Requirement: The record has a home with the change
The apprentice SHALL keep one record for a change, `apprentice-notes.md` in the change's folder. Where the task has no change folder, it SHALL propose a short name and create the folder only on the owner's yes. On the default branch it SHALL first offer a branch. If the owner says no to the folder, it SHALL say that no record is being kept, carry on with the work, and offer the folder once more when the work ends.

#### Scenario: A task with no change folder
- **WHEN** the owner starts the apprentice on a task that has no change folder
- **THEN** it proposes a name, and after the owner's yes the folder exists and holds the record
- **AND** on the default branch it offers a branch before creating it

#### Scenario: The owner says no to a change folder
- **WHEN** the owner says no to the folder the apprentice proposes
- **THEN** it says no record is being kept, creates nothing and carries on with the work
- **AND** when the work ends it offers the folder once more

#### Scenario: Picking a change up again
- **WHEN** the owner starts the apprentice on a change that already has a record, in a new session
- **THEN** it reads the record, reminds the owner of what is held for later, and adds to the same record
- **AND** it does not ask again a question the record shows as passed

### Requirement: The record says what, how, why and how to prove it
The record SHALL hold the task, what was changed and how, why (including choices made and ruled out), how to prove it, the questions passed and what is held for later. It MUST keep what the owner said apart from what the apprentice inferred, and MUST show each check either with what it showed when run or as unverified. It SHALL be written at each break, not only at the end. The owner can read it at any time and correct it.

#### Scenario: A piece of work is done
- **WHEN** a piece of work the owner asked for is done
- **THEN** before the next one starts, the record says what was changed, in which files and how

#### Scenario: A reason the owner did not give
- **WHEN** the apprentice records why a choice was made and the owner did not say
- **THEN** the reason is marked as inferred, not as the owner's

#### Scenario: A check that was not run
- **WHEN** a way to prove the work is known but has not been run
- **THEN** the record marks it unverified, and never as passing

#### Scenario: The session is lost
- **WHEN** a session ends without warning after some pieces of work
- **THEN** the record holds every piece finished before the last break

#### Scenario: The owner corrects the record
- **WHEN** the owner reads the record and says an entry is wrong
- **THEN** the apprentice corrects it

### Requirement: Questions are short, come at breaks and may be passed
The apprentice SHALL ask short questions, mostly about why and about proof, when a piece of work the owner asked for is done and before the next starts, at most two at a time. The owner MUST be able to pass any of them, and a passed question SHALL be recorded and not asked again.

#### Scenario: A break with something to ask
- **WHEN** a piece of work is done and the reason or the proof is not yet known
- **THEN** the apprentice asks at most two short questions

#### Scenario: The owner passes a question
- **WHEN** the owner passes a question
- **THEN** it is recorded as passed, the work goes on, and it is not asked again

### Requirement: The record holds no private detail and is not committed unasked
The record MUST NOT hold credentials, personal data or customer data. The apprentice SHALL ask the owner to read the record before any commit that includes it, and SHALL NOT commit or push unless the owner asks.

#### Scenario: Private detail comes up
- **WHEN** a password, a token, a person's details or a customer's data appears during the work
- **THEN** the record leaves it out

#### Scenario: The owner asks for a commit
- **WHEN** the owner asks to commit work that includes the record
- **THEN** the apprentice first asks them to read the record

#### Scenario: The end of the work
- **WHEN** the work is done and the owner has not asked for a commit
- **THEN** nothing has been committed or pushed by the apprentice

### Requirement: The record is context, never the owner's approval
The record SHALL say at its top that it is context for later work and is not the owner's approval of anything, including what it records the owner as having said.

#### Scenario: A held step on a later day
- **WHEN** the apprentice picks up a record that shows the owner once wanted an agent started
- **THEN** it asks the owner again before starting it

#### Scenario: Someone else reads the record
- **WHEN** a later role or session reads the record
- **THEN** it finds at the top that nothing in it is an approval

### Requirement: The apprentice asks before it starts another agent
The apprentice SHALL NOT start another agent on its own, whether a role, another role's skill or a `claude` command. When one would help, it SHALL say which and why, and ask the owner to answer yes or hold. On yes it MUST start only what the owner agreed to: that one agent, or the two roles of the end-of-task pass. `team-lead` MUST NOT run in the apprentice's session, even on yes: the apprentice tells the owner to start it in a fresh session. On hold, or with no clear answer, it SHALL start nothing and add the next step under held for later, with why and what would do it. A held step stays a line in the record: no queue, roadmap row or reminder outside a later apprentice session on the change.

#### Scenario: The owner says yes
- **WHEN** the apprentice offers one agent and the owner says yes
- **THEN** that agent is started and no other

#### Scenario: The owner says yes to team-lead
- **WHEN** the owner says yes to an offer of `team-lead`, or asks for it mid-task
- **THEN** it does not run in the apprentice's session, and the apprentice tells the owner to start it in a fresh one

#### Scenario: The owner says hold
- **WHEN** the owner answers hold
- **THEN** nothing is started and the record lists the step under held for later

#### Scenario: No clear answer
- **WHEN** the owner goes on to something else without answering
- **THEN** nothing is started and the step is listed under held for later

### Requirement: Claude Code asks the owner before its agent tool starts an agent
In Claude Code, with permission prompts on, in the session where the owner started the apprentice, the owner SHALL be asked for permission before Claude Code's agent tool starts an agent, even if the session did not ask first in the conversation. Nothing else is promised a prompt: for a `claude` command, another role's skill loaded in the session, a resumed session and other tools, asking first rests on the apprentice's instructions alone.

#### Scenario: A session that skips the question
- **WHEN** an apprentice session in Claude Code tries to start an agent with the agent tool without having asked
- **THEN** the owner gets a permission prompt, and if they refuse no agent starts

#### Scenario: The owner already said yes
- **WHEN** the owner has said yes in the conversation and the session starts the agent with the agent tool
- **THEN** the owner is still asked at the permission prompt

### Requirement: The apprentice offers a pass over the record
When the work ends, or when the owner asks, the apprentice SHALL offer a pass over the record, and MUST start it only on the owner's yes, under the same asking rule as any other agent. One yes covers the two roles of the pass: Product, which reads the record for domain knowledge and roadmap items, and the Architect, which reads it for architecture and technical knowledge. In Claude Code both are started with its agent tool, never by loading their skills into the session. Each role's proposals SHALL be written in the record, or the record SHALL say that the role had nothing to propose. A role the owner refuses at the permission prompt, or that does not finish, MUST be recorded as **not run**, never as "nothing to propose". Neither role SHALL edit the roadmap, a knowledge page or any other doc. The owner accepts or rejects each proposal, and the record SHALL mark which; one not answered stays marked as not decided. Accepting applies nothing: applying a proposal is left to the owner or to a later change. With no record there is no pass.

#### Scenario: The owner says yes to the pass
- **WHEN** the work ends, the apprentice offers the pass and the owner says yes
- **THEN** Product and the Architect are started, and no other agent
- **AND** their proposals are in the record, and the roadmap, knowledge pages and other docs are unchanged

#### Scenario: The owner holds the pass
- **WHEN** the owner answers hold, or gives no clear answer
- **THEN** neither role is started and the pass is listed under held for later

#### Scenario: The owner accepts a proposal
- **WHEN** the owner accepts a proposal
- **THEN** the record marks it accepted and says it is not yet applied
- **AND** the apprentice changes no other doc on the strength of it

#### Scenario: The owner rejects a proposal
- **WHEN** the owner rejects a proposal
- **THEN** it stays in the record marked rejected and nothing is applied

#### Scenario: A record with nothing to extract
- **WHEN** a role finds nothing in the record to propose
- **THEN** the record says so for that role, and no proposal is made up to fill the space

#### Scenario: A role that does not run
- **WHEN** the owner refuses a role at the permission prompt, or a role does not finish
- **THEN** the record marks that role **not run**, and does not say it had nothing to propose

### Requirement: The apprentice says what the pull request still needs
When the work ends, or when the owner asks, in a project that runs the pull-request gate, the apprentice SHALL say what the change's pull request still lacks, since the record does not stand in for any artifact. It SHALL name the owner's choices: have `team-lead` finish it as a change in a fresh session, leave it on the branch, or override the check where the project lets the owner. It MUST NOT override the check itself or suggest overriding first.

#### Scenario: A folder holding only the record
- **WHEN** the work ends and the change folder holds only the record
- **THEN** the apprentice says the pull request will fail the gate, names what is missing and gives the choices

#### Scenario: Handing the change to team-lead
- **WHEN** the owner chooses to have `team-lead` finish the change
- **THEN** the apprentice tells them to start it in a fresh session on the same change and point it at the record
