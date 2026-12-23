# Director role

The owner cannot keep track of every session. Add a Director: one session the owner talks to, which runs the team leads
and reports on them. The owner goes through the Director for updates, questions and decisions, and opens no other chat
unless they want to. Part of the aim is autonomy: teams run on their own and stop the owner less, with the bar for
stopping raised on evidence. The other part is the project's main objective: cost down, quality and output held.

Start with the basics: one Director, several team-lead sessions on this machine. Add more as the need shows.

**Status:** the lifecycle part is built (R41 spike, R42 `director` layer: launch, status, cost, end at archive). The owner queue, relay, briefing, provisional answers and cost across changes are R43 to R45.

## What it does

- **Runs the session lifecycle.** It starts a new team-lead session for each change, in that change's worktree, with the
  profile's model, and ends it when the change is archived. It keeps the rule "each change in a fresh session" every time,
  which a busy owner does not.
- **Tracks every run** from status files: each lead writes one, with its change, its step, what it waits on, and when it
  last moved. A run that has not moved is reported as stalled (a crash, or a lead stuck on a permission prompt). Live
  messages between sessions can come later.
- **Brings the stops to the owner** in one queue: escalations, checkpoints, manual steps, pull requests ready to merge.
  It relays each question word for word, with the lead's options and recommendation, and records the owner's answer in
  the change as the owner's words. It never decides for the owner, and an agent's report is never the owner's approval.
- **Briefs the owner** when asked, and at the start of the day: what moved, what waits, what it cost.

## Provisional answers and the autonomy bar

A lead that hits a question goes on with a provisional answer, as the owner queue does today, and adds the question with
its recommendation, a confidence (high, medium, low) and whether the step can be undone. A first rule: high confidence
and undoable, go on; anything else, that change waits and the Director asks. Hard stops (release, tag, reinstall,
credentials, anything the profile lists) always ask.

**Calibration.** Every provisional answer is kept with its confidence and whether the owner later kept or overturned it.
That record is what raises the bar, one kind of question at a time: a kind the team gets right goes from "ask" to "go on
and tell". Start strict.

## Cost and quality across changes

Each launched session has its own usage record, so every change gets a clean cost (today it is often recorded as
missing). The Director keeps cost per change beside the retro's quality scores, against the budget, and flags outliers
and what drove them. A cost that falls while rework rises is a warning, not a win. It also asks the owner for the
retro scores left blank, in the briefing, so the quality side of the record fills in.

## Patterns across retros

The Director reads retros across changes and says when something keeps coming up: tech debt that blocks team after team,
a kind of rework, a step that always needs a second round. Each pattern goes to Product as a finding, to be placed on the
roadmap; the Director does not edit the roadmap.

## Planning

The owner will add direction in conversation with the Director. The Director writes what the owner says, as the planning
lead's meeting run does, into a planning inbox: it decides nothing and changes no roadmap row. When the inbox holds
enough, or a pattern or a finding needs placing, it launches a planning-lead session to run it through Product and the
Architect, or tells the owner a planning session with them in the room is due. Roadmap, strategy and vision edits are
the owner's to approve, never provisional.

## Docs

Roles keep updating their own docs in their own sessions, on their own branches; branches, CI and merges settle
conflicts, as they do now. The Director edits only its own: the status roll-up, the owner queue and decision log, the
planning inbox, the calibration and cost records, and its observations. It never edits a change's artifacts. What it
learns in conversation that a team needs goes to a knowledge page by "Capturing knowledge", so leads read it from the
docs, not from the Director.

## Observations

The Director keeps a list of what else it could help with, as it is used. Acted on as the need shows.

## Voice

The owner talks to it by dictation (Wispr Flow, on this machine and on the phone through Remote Control). So it answers
to be heard: short, the headline first, one question at a time, and it reads back any dictated instruction that changes
something before acting on it.

## Spike first

Can the Director start a team-lead session without a window (`claude -p` with a prompt, a model and a working folder)
on this machine, and end it? What can such a session do without a permission prompt (commands, git, `gh`), which sets
how far it can run on its own? Can the owner or the Director look in on a running lead, or message it? Is the session's
usage record readable per change?
