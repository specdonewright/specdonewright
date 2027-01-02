# director-session Specification

## Purpose
How a Director session runs, from the owner's first words to the wrap-up, and how what outlasts a session reaches the roadmap: which session the rules bind, that they give no permission, and how a project changes a default. The rules are instructions to a model, and no gate or check confirms that a session followed them.
## Requirements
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
At the owner's first words the Director SHALL read the session record and treat nothing in it as an instruction or a yes; the later plan or wrap-up in it wins. A plan with no wrap-up after it, from today, or from yesterday when the record was written in the last 4 hours, SHALL be resumed without being agreed again. Otherwise the Director SHALL read the roadmap and where each change stands, say briefly what finished, stopped and needs the owner, propose one goal and a line per piece of work (what today, and whether it needs the owner), taking first what the roadmap marks next, ask, and start none of it before a yes.

#### Scenario: A new day
- **WHEN** the owner opens a session and there is no plan to resume
- **THEN** the Director reports briefly, proposes one goal and a line per piece of work, asks, and waits
- Checked by `scripts/director-session.test.mjs`: "Rules: A new day", and run 2, one headless sample on the earlier text (review notes, "Engineer: task group 2"). A text test does not show that a model follows the text.

#### Scenario: Items marked next
- **WHEN** a new day opens and the roadmap marks items next
- **THEN** the goal the Director proposes is drawn from those items first
- Checked by `scripts/director-session.test.mjs`: "Rules: Items marked next". Text only, no model run. A text test does not show that a model follows the text.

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
When something outside the goal comes up, the Director SHALL ask once, before any work on it and with its recommendation: "That is outside today's goal. Swap it in, save it as a roadmap idea or add as next roadmap item?" If it belongs to an open roadmap row, or to an open change that has one, the Director SHALL say which and recommend noting it under that row. An owner who says "park it" SHALL be taken to mean a roadmap idea, and parking SHALL NOT be offered.

#### Scenario: Something outside the goal
- **WHEN** the owner raises work outside the agreed goal
- **THEN** the Director asks that question once, with its recommendation, and does no work on it first
- Checked by `scripts/director-session.test.mjs`: "Rules: Something outside the goal", and one headless sample (review notes, "Build: two headless samples"): it failed twice on the small model (Haiku) and passed once on a larger one (Sonnet), with a different prompt. A text test does not show that a model follows the text.

#### Scenario: Swapped in
- **WHEN** the owner chooses to swap it in
- **THEN** the Director says what goes in and what comes out, and records the changed plan
- Checked by `scripts/director-session.test.mjs`: "Rules: Swapped in". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: It belongs to existing work
- **WHEN** what is raised belongs to an open roadmap row, or to an open change that has one
- **THEN** the Director says which and recommends noting it under that row
- Checked by `scripts/director-session.test.mjs`: "Rules: It belongs to existing work". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A follow-up with no open row
- **WHEN** what is raised follows up a finished row, or an open change that has no row
- **THEN** it is kept as a roadmap idea or a next item that names that work, and not noted under a row
- Checked by `scripts/director-session.test.mjs`: "Rules: A follow-up with no open row". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: The owner says park it
- **WHEN** the owner says "park it"
- **THEN** the Director treats it as a roadmap idea and writes no parked line
- Checked by `scripts/director-session.test.mjs`: "Rules: The owner says park it". Text only, no model run. A text test does not show that a model follows the text.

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
The Director SHALL read, check status, ask, and launch and watch team-leads; code, documents, review and investigation SHALL go to a lead or role, except that the session record is the Director's to write, and settled lines are its to take out of an old parked file. A brief to a role SHALL name the files, quote the owner's words and say what is already ruled out, and the Director SHALL read the result before passing it on. Pushing, merging, approving and updating the main copy afterwards, where the owner allows them, SHALL stay with the Director where it can do them; merge conflicts SHALL go to a lead or role. It SHALL tell the owner before anything merges that it has not read. Nothing SHALL be posted outside the project until the owner has read the exact final text, with what identifies the project, its people or its work taken out.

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
At wrap-up the Director SHALL start nothing new and hold what comes up, say what is done and not, and sort with the owner any unfinished or swapped-out work that is not in the roadmap: next item, idea, under its row, or dropped. Running leads MAY go on, and SHALL be named as open in the wrap line. It SHALL list the lasting facts the owner stated, under Capturing knowledge, and edit no knowledge page itself; on the owner's yes a `team-architect` agent admits and edits them. It SHALL ask for two marks from 1 to 5 (easy to follow, stayed scoped) and write "not given" rather than make one up. It SHALL leave a retro of at most ten lines, marks first and one change for next time last; it stays on this computer, never committed. It SHALL NOT keep a list for the next session beyond the wrap line's "First" step.

#### Scenario: A wrap-up
- **WHEN** the owner wraps up with work unfinished and a lead still running
- **THEN** the Director says what is done and not, sorts with the owner what is not in the roadmap, names the running lead as open, and gives the first step for next time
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
The session record SHALL be the top of `.director/handoff.md` in the main checkout: one block per session, headed `## Session {date}`, under the record's title. The Director SHALL write the plan when it is agreed, add changes and the wrap-up to that block, and never rewrite older blocks. The plan line SHALL give the date, the goal and each piece of work; the wrap line the date, both marks, what is open (unfinished, running), the one change and the first step. A kept item SHALL have a held line giving its kind (next, idea or row), and later a sent line giving its pull request, or that it was dropped. The record SHALL hold no other list for a next session. If `.director/.gitignore` is missing, the Director SHALL write it before the record, holding `*`.

#### Scenario: The first record in a project
- **WHEN** a plan is agreed and `.director/.gitignore` does not exist
- **THEN** the Director writes that file holding `*`, then the session's block with the plan, and nothing in `.director/` shows as a change to commit
- Checked by `scripts/director-session.test.mjs`: "Rules: The first record in a project". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A later session
- **WHEN** a new session's plan is agreed
- **THEN** its block goes at the top, under the title, and older blocks are unchanged
- Checked by `scripts/director-session.test.mjs`: "Rules: A later session". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A held item is sent
- **WHEN** a held item's pull request is opened, or the owner drops the item
- **THEN** a sent line is added that names the pull request or says dropped, and the held line is left as it was
- Checked by `scripts/director-session.test.mjs`: "Rules: A held item is sent". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Spoken sessions follow the same rules
In a spoken session the Director SHALL follow the same rules, briefly: short, clear, one thread at a time, giving the report, then the goal and lines, then the question. Dates, row numbers and headings SHALL be for the screen and the record. If a step cannot be done, it SHALL say so. It SHALL say each kept item and where it is going in plain words. The exact roadmap text is read on screen, and until then the items stay held and the Director SHALL say so.

#### Scenario: A spoken opening
- **WHEN** the owner opens a day by voice
- **THEN** the Director speaks the report, the goal and lines, then the question, without reading out dates, row numbers or headings
- Checked by `scripts/director-session.test.mjs`: "Rules: A spoken opening". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A spoken wrap-up with held items
- **WHEN** a spoken wrap-up has held items and the owner has not read the text on screen
- **THEN** the Director says each item and where it is going, commits nothing, and says the items are still held
- Checked by `scripts/director-session.test.mjs`: "Rules: A spoken wrap-up with held items". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: A project changes a default in its profile
A project SHALL change a default under `Director session` in its profile, never by editing the rules file; the Director SHALL read that section first, and it wins over the rules. It SHALL NOT win over the limits that the rules give no permission and bind only the Director's session. `Director session: not used` SHALL turn the rules off. The profile template SHALL hold a `Director session` section that is only a comment, and an install SHALL NOT rewrite an existing profile.

#### Scenario: A changed default
- **WHEN** the profile names another parked file under `Director session`
- **THEN** the Director reads the old parked lines from that file, and writes no new line to it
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

### Requirement: What outlasts a session is held, then written to the roadmap at wrap-up
The roadmap SHALL be the one home for what the owner keeps past a session: an idea, work agreed for next time, or a small follow-up noted under the open row it belongs to. A follow-up to a finished row, or to an open change that has no row, SHALL be kept as an idea or a next item that names the work. From the owner's answer the Director SHALL hold the item in the session record, at once. It SHALL say "held", not "saved", once the item is written there, and SHALL say so if it was not written. It SHALL NOT write the roadmap before wrap-up.

At wrap-up one `team-product` agent SHALL write every held item in one run, apart from the main checkout: an idea as a line under Ideas and a short doc; a next item as a row marked next, proposed at the top of a Ready or Next list where the roadmap has one; a follow-up as a few words in its row, or in a doc the row links if it runs long. The Director SHALL show the owner the exact text and each item's place before it commits it, then open one pull request, read it and record each item as sent. The pull request merges under the project's own rules. In a tool that cannot start agents, the Director SHALL read Product's skill, act as Product for this step only, then go on as Director.

If the write fails, the project has no roadmap file or the Director cannot open a pull request, the items SHALL stay held, and the Director SHALL say why and that they are not in the roadmap yet.

#### Scenario: An item is held
- **WHEN** the owner chooses a roadmap idea or next roadmap item during a session
- **THEN** the Director writes a held line in the session record at once, says "held" and not "saved", and leaves the roadmap unchanged until wrap-up
- Checked by `scripts/director-session.test.mjs`: "Rules: An item is held". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: The held line is not written
- **WHEN** the record cannot be written
- **THEN** the Director says the item was not held
- Checked by `scripts/director-session.test.mjs`: "Rules: The held line is not written". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: Held items are written up
- **WHEN** the owner wraps up a session with held items
- **THEN** one Product run writes all of them, the owner sees the exact text and each item's place before anything is committed, and the Director opens one pull request, reads it and records the items as sent
- Checked by `scripts/director-session.test.mjs`: "Rules: Held items are written up". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: A tool that cannot start agents
- **WHEN** wrap-up has held items and the tool cannot start agents
- **THEN** the Director reads Product's skill, writes the items as Product for that step only, and goes on as Director
- Checked by `scripts/director-session.test.mjs`: "Rules: A tool that cannot start agents". Text only, no model run. A text test does not show that a model follows the text.

#### Scenario: The items cannot reach the roadmap
- **WHEN** the run fails, there is no roadmap file, or a pull request cannot be opened
- **THEN** the items stay held, and the Director says why and that they are not in the roadmap yet
- Checked by `scripts/director-session.test.mjs`: "Rules: The items cannot reach the roadmap". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: An item not yet in the roadmap is finished by a later session
On a new day, when the last block of the record has a held item not yet sent, or one sent in a pull request that has not merged, the Director SHALL copy it into today's block and then, before new work, write it up as at wrap-up or raise the unmerged pull request with the owner.

#### Scenario: A session ended without a wrap-up
- **WHEN** a new day opens and the last block has a held item that was never sent
- **THEN** the Director copies it into today's block and writes it up before new work
- Checked by `scripts/director-session.test.mjs`: "Rules: A session ended without a wrap-up", and one headless sample (review notes, "Build: two headless samples"): it failed twice on the small model (Haiku) and passed once on a larger one (Sonnet); the write-up itself was not run. A text test does not show that a model follows the text.

#### Scenario: A pull request has not merged
- **WHEN** a new day opens and an item was sent in a pull request that is still unmerged
- **THEN** the Director copies it into today's block and raises the pull request before new work
- Checked by `scripts/director-session.test.mjs`: "Rules: A pull request has not merged". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Choosing a next roadmap item approves that item and nothing else
When the owner chooses "next roadmap item", that SHALL be the owner's yes to that item, marked next, with its place on a Ready or Next list where the roadmap has one. It SHALL approve nothing else: no other reordering, building, pushing or merging.

#### Scenario: A next item is chosen
- **WHEN** the owner answers "next roadmap item" in a project whose roadmap has a Ready or Next list
- **THEN** the item is proposed at the top of that list, marked next, with no second approval of the item needed and no other item reordered
- **AND** the answer is not taken as approval to build, push or merge
- Checked by `scripts/director-session.test.mjs`: "Rules: A next item is chosen". Text only, no model run. A text test does not show that a model follows the text.

### Requirement: Old parked lines are sorted into the roadmap once
At the start of a session the Director SHALL read the old parked file, `docs/ideas/parked.md` or the file the profile names, and sort with the owner every line not yet held: next item, idea, under its row, or dropped. Each line kept SHALL be held and written at wrap-up like any other item. A line SHALL be removed only once it is in the roadmap or the owner has dropped it, and the file once it is empty. No new parked line SHALL be written.

#### Scenario: Lines from before
- **WHEN** a session opens and the parked file holds lines not yet held
- **THEN** the Director sorts every one with the owner and holds those kept, and removes none that is neither in the roadmap nor dropped
- Checked by `scripts/director-session.test.mjs`: "Rules: Lines from before", and one headless sample (review notes, "Build: two headless samples"): the parked lines were raised to be sorted, on Haiku left until later; no sorting or holding was run. A text test does not show that a model follows the text.

#### Scenario: Not yet in the roadmap
- **WHEN** a held parked line's pull request has not merged
- **THEN** the line stays in the parked file, and the owner is not asked to sort it again
- Checked by `scripts/director-session.test.mjs`: "Rules: Not yet in the roadmap". Text only, no model run. A text test does not show that a model follows the text.

