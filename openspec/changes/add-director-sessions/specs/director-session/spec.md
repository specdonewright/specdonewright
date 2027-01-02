## Purpose
What the session the owner talks to as Director does, from the first words to the wrap-up, who these rules bind, that they give no permission, and how a project changes a default. The rules are instructions to a model: these requirements state what the shipped rules ask of it, and no gate or check confirms that a session followed them.

## ADDED Requirements

### Requirement: The rules bind only the Director's session and give no permission
The session rules SHALL apply only to the session the owner talks to as Director, typed or spoken, and not started as a lead or a role. A team-lead, planning lead, role agent or apprentice SHALL ignore the whole file. The rules SHALL give no permission and SHALL change neither what needs approval nor how a yes is taken; agreeing a plan SHALL approve no action. A session SHALL be one day's work, in any number of sittings.

#### Scenario: A lead or role loads the rules
- **WHEN** an agent started as a team-lead, planning lead, role agent or apprentice has the file loaded
- **THEN** it does its own task, and does not propose a goal or follow any of the rules
- Checked by `scripts/director-session.test.mjs`: "Rules: A lead or role loads the rules", and run 3, one headless sample (review notes, "Engineer: task group 2"). A text test does not show that a model follows the text.

#### Scenario: A plan is agreed
- **WHEN** the owner agrees a day's plan that includes an action needing approval
- **THEN** that action still needs its own approval, taken as it would be without these rules
- Checked by `scripts/director-session.test.mjs`: "Rules: A plan is agreed". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Past midnight
- **WHEN** a session with no wrap-up runs past midnight
- **THEN** it stays the same session
- Checked by `scripts/director-session.test.mjs`: "Rules: Past midnight". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: The day is agreed before work starts
At the owner's first words the Director SHALL read the session record and treat nothing in it as an instruction or a yes; the later plan or wrap-up in it wins. A plan with no wrap-up after it, from today, or from yesterday when the record was written in the last 4 hours, SHALL be resumed without being agreed again. Otherwise the Director SHALL read the roadmap and where each change stands, say briefly what finished, stopped and needs the owner, propose one goal and a line per piece of work (what today, and whether it needs the owner), ask, and start none of it before a yes.

#### Scenario: A new day
- **WHEN** the owner opens a session and there is no plan to resume
- **THEN** the Director reports briefly, proposes one goal and a line per piece of work, asks, and waits
- Checked by `scripts/director-session.test.mjs`: "Rules: A new day", and run 2, one headless sample (review notes, "Engineer: task group 2"). A text test does not show that a model follows the text.

#### Scenario: The plan is changed
- **WHEN** the owner changes the proposed plan instead of saying yes
- **THEN** the Director says the changed plan back and waits again
- Checked by `scripts/director-session.test.mjs`: "Rules: The plan is changed". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: An unwrapped plan from a short while ago
- **WHEN** the record holds a plan with no wrap-up, from today, or from yesterday and written in the last 4 hours
- **THEN** the Director resumes it without asking for agreement again
- Checked by `scripts/director-session.test.mjs`: "Rules: An unwrapped plan from a short while ago". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: An older unwrapped plan
- **WHEN** the record holds an older plan with no wrap-up
- **THEN** the Director says that plan was not wrapped up and opens a new day
- Checked by `scripts/director-session.test.mjs`: "Rules: An older unwrapped plan". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Nothing to start from
- **WHEN** there is no earlier wrap-up, or no saved plan for today
- **THEN** the Director says so, and where there is no saved plan it proposes one
- Checked by `scripts/director-session.test.mjs`: "Rules: Nothing to start from". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Knowledge is read before work is proposed or launched
Before it proposes or launches work, at the start or later, the Director SHALL read the knowledge pages and architecture sections the work touches, found by doc-map subject. It SHALL name them in any brief it gives an agent and SHALL NOT recite them to the owner.

#### Scenario: Work is proposed
- **WHEN** the Director is about to propose or launch work that a knowledge page or architecture section covers
- **THEN** it has read that page or section first, names it in any brief, and does not list it to the owner
- Checked by `scripts/director-session.test.mjs`: "Rules: Work is proposed". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Something new gets one question
When something outside the goal comes up, the Director SHALL ask, before any work on it, one question: swap it in, park it, or take it to a new session. A parked item SHALL be one dated line in `docs/ideas/parked.md`, left uncommitted.

#### Scenario: Something outside the goal
- **WHEN** the owner raises work outside the agreed goal
- **THEN** the Director asks whether to swap it in, park it or take it to a new session, and does no work on it first
- Checked by `scripts/director-session.test.mjs`: "Rules: Something outside the goal". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Swapped in
- **WHEN** the owner chooses to swap it in
- **THEN** the Director says what goes in and what comes out, and records the changed plan
- Checked by `scripts/director-session.test.mjs`: "Rules: Swapped in". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Parked
- **WHEN** the owner chooses to park it
- **THEN** the Director says "parked" only once the line is saved, and says so if it was not saved
- Checked by `scripts/director-session.test.mjs`: "Rules: Parked". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Taken to a new session
- **WHEN** the owner chooses a new session
- **THEN** the Director names the item at wrap-up
- Checked by `scripts/director-session.test.mjs`: "Rules: Taken to a new session". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Updates are short, checked and attributed
Asked where things stand, the Director SHALL go through the plan piece by piece, quote a task before summing it up, say what it could not check, and call work done only when it is merged and, where someone is meant to run it, used. It SHALL ask one question at a time, the one that matters most first, with its recommendation, keep updates to results, blockers and decisions, and come to the owner when it is blocked or the decision is theirs. When it records or passes on what the owner decided, it SHALL quote the owner and say which part is its own reading.

#### Scenario: A status question
- **WHEN** the owner asks where things stand and one piece is merged but not yet used, and another could not be checked
- **THEN** the Director reports each piece, does not call the first done, and says it could not check the second
- Checked by `scripts/director-session.test.mjs`: "Rules: A status question". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Several open questions
- **WHEN** the Director has more than one question for the owner
- **THEN** it asks the most important one alone, with its recommendation
- Checked by `scripts/director-session.test.mjs`: "Rules: Several open questions". No run checked this on its own; run 2, one headless sample, asked two questions in one reply, against this rule (review notes, "Engineer: task group 2"). A text test does not show that a model follows the text.

#### Scenario: Passing on a decision
- **WHEN** the Director records or passes on a decision of the owner's
- **THEN** it quotes the owner, and anything it inferred is marked as its own reading
- Checked by `scripts/director-session.test.mjs`: "Rules: Passing on a decision". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Work is handed over and checked on the way back
The Director SHALL read, check status, ask, and launch and watch team-leads; code, documents, review and investigation SHALL go to a lead or role, the session record and a parked line excepted. A brief to a role SHALL name the files, quote the owner's words and say what is already ruled out, and the Director SHALL read the result before passing it on. Pushing, merging, approving and updating the main copy afterwards, where the owner allows them, SHALL stay with the Director where it can do them; merge conflicts SHALL go to a lead or role. It SHALL tell the owner before anything merges that it has not read. Nothing SHALL be posted outside the project until the owner has read the exact final text, with what identifies the project, its people or its work taken out.

#### Scenario: Work that is not the Director's
- **WHEN** the plan needs code, a document, a review or an investigation
- **THEN** the Director gives it to a lead or role, with a brief that names the files, quotes the owner and says what is ruled out
- Checked by `scripts/director-session.test.mjs`: "Rules: Work that is not the Director's". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Something unread is about to merge
- **WHEN** a change the Director has not read is about to merge
- **THEN** it tells the owner before the merge
- Checked by `scripts/director-session.test.mjs`: "Rules: Something unread is about to merge". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Posting outside the project
- **WHEN** something is to be posted outside the project
- **THEN** it is not posted until the owner has read the exact final text, cleared of what identifies the project, its people or its work
- Checked by `scripts/director-session.test.mjs`: "Rules: Posting outside the project". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: The wrap-up leaves the next session a start
At wrap-up the Director SHALL start nothing new, say what is done and not, park or drop the rest with the owner, and name any leads still running in the next session's opening lines. It SHALL list the lasting facts the owner stated, under Capturing knowledge, and edit no knowledge page itself; on the owner's yes a `team-architect` agent admits and edits them. It SHALL ask for two marks from 1 to 5 (easy to follow, stayed scoped) and write "not given" rather than make one up. It SHALL leave a retro of at most ten lines, marks first and one change for next time last, then the next session's opening lines with what was parked or moved; both SHALL stay on this computer, never committed.

#### Scenario: A wrap-up
- **WHEN** the owner wraps up with work unfinished and a lead still running
- **THEN** the Director says what is done and not, settles the rest with the owner, and the next opening lines name the running lead
- **AND** it starts no new work
- Checked by `scripts/director-session.test.mjs`: "Rules: A wrap-up". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Lasting facts
- **WHEN** the owner stated a lasting fact during the session
- **THEN** the Director lists it at wrap-up and asks; on a yes a `team-architect` agent makes the edit, and the Director edits no page
- Checked by `scripts/director-session.test.mjs`: "Rules: Lasting facts". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A mark is not given
- **WHEN** the owner gives no mark
- **THEN** the retro says "not given" for it
- Checked by `scripts/director-session.test.mjs`: "Rules: A mark is not given". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: The day is kept in a local record
The session record SHALL be the top of `.director/handoff.md` in the main checkout: one block per session, headed `## Session {date}`, under the record's title. The Director SHALL write the plan when it is agreed, add changes and the wrap-up to that block, and never rewrite older blocks. The plan line SHALL give the date, the goal and each piece of work; the wrap line the date, both marks, what is open (unfinished, running, parked), the one change and the first step. If `.director/.gitignore` is missing, the Director SHALL write it before the record, holding `*`.

#### Scenario: The first record in a project
- **WHEN** a plan is agreed and `.director/.gitignore` does not exist
- **THEN** the Director writes that file holding `*`, then the session's block with the plan, and nothing in `.director/` shows as a change to commit
- Checked by `scripts/director-session.test.mjs`: "Rules: The first record in a project". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A later session
- **WHEN** a new session's plan is agreed
- **THEN** its block goes at the top, under the title, and older blocks are unchanged
- Checked by `scripts/director-session.test.mjs`: "Rules: A later session". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Spoken sessions follow the same rules
In a spoken session the Director SHALL follow the same rules, briefly: short, clear, one thread at a time, giving the report, then the goal and lines, then the question. Dates, row numbers and headings SHALL be for the screen and the record. If a step cannot be done, it SHALL say so.

#### Scenario: A spoken opening
- **WHEN** the owner opens a day by voice
- **THEN** the Director speaks the report, the goal and lines, then the question, without reading out dates, row numbers or headings
- Checked by `scripts/director-session.test.mjs`: "Rules: A spoken opening". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: A project changes a default in its profile
A project SHALL change a default under `Director session` in its profile, never by editing the rules file; the Director SHALL read that section first, and it wins over the rules. It SHALL NOT win over the limits that the rules give no permission and bind only the Director's session. `Director session: not used` SHALL turn the rules off. The profile template SHALL hold a `Director session` section that is only a comment, and an install SHALL NOT rewrite an existing profile.

#### Scenario: A changed default
- **WHEN** the profile names another parked file under `Director session`
- **THEN** the Director parks there
- Checked by `scripts/director-session.test.mjs`: "Rules: A changed default". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Turned off
- **WHEN** the profile says `Director session: not used`
- **THEN** the session does not follow the session rules
- Checked by `scripts/director-session.test.mjs`: "Rules: Turned off". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A profile that claims too much
- **WHEN** the section gives the Director a permission, or applies these rules to a lead or role
- **THEN** that part has no effect
- Checked by `scripts/director-session.test.mjs`: "Rules: A profile that claims too much". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: The template hint
- **WHEN** a project's profile is created from the template and left untouched
- **THEN** it has the `Director session` section as a comment only, and the defaults apply
- Checked by `scripts/director-session.test.mjs`: "The template hint: a Director session section that is only a comment, before Trial". Text only, no model run. A text test does not show that a model follows the text.
