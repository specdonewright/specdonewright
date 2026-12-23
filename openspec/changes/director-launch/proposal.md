## Why

The owner cannot keep track of several team-lead sessions by hand, and a change's cost is often recorded as missing,
because nothing starts a lead in a way that gives it its own usage record. R41 (the spike) found that a Director session
can start a lead with no window, in a change's worktree, end it by its recorded process id, and read its usage by session
id ([findings](../../../docs/planning/2026-12-22-spike-director-launch.md#findings)). This change delivers **R42**, the
first Director build: the smallest loop that proves the rest of M5 can sit on it.

It serves **S9** ("the owner steers many changes from one place ... so that cost goes down while quality and output
hold"), and only the first half of it. This change gives the owner one place to start and watch changes, and a clean
cost per change. Stopping the owner less, on evidence, is not in it (R43 and R44).

## What Changes

What the owner can do afterwards, in one Director session:

- **Launch a change.** Tell the Director "run change X". It starts a team-lead session for X in X's worktree, with the
  model the profile sets, a known session id and a recorded process id, and no window.
- **See where each change is.** Each lead writes a small status file: its change, its step, what it waits on, and when
  it last moved. The Director shows them together. A state "unfinished, environment dead" exists for a run that stopped
  for the reason R29 names.
- **See a stall.** A run that has not moved for longer than a set time is flagged, whether it crashed or is stuck at a
  permission prompt it cannot show.
- **See what each change cost.** Usage is read per session id, so each change gets its own record instead of "missing".
- **End a session at archive.** When the status file says the change is archived, the Director ends that lead by its
  recorded process id, never by name or pattern.

Each launched lead gets a narrow set of allowed commands per role, each a single command (`git add`, `git commit`,
`gh pr create`), a spend cap, and a rule that it does one command per call. A refusal is read from the session's result,
not its exit code, as the spike found.

**First slice (thin, end to end):** one real small change in a scratch project, launched by the Director, run by a lead
through a whole step, shown in the status view, read for usage, and ended at archive. The spike showed only one tiny
task, not a whole delivery step, so this slice is where that is proved. Nothing else is wired before it works.

**Left to later changes (not in this one):** the owner queue and word-for-word relay of a lead's question, the
start-of-day briefing, and the spike on messaging a running lead (R43); provisional answers and calibration (R44); cost
beside retro scores, outlier flags, and the budget (R45); patterns across retros; the planning inbox; Copilot's own
launcher (R36). This change must not block them: the status file is plain files and git, with nothing Claude-specific in
it, and only the launcher knows `claude`.

**Size.** One change, verified end to end by the slice above. If the Architect finds the launcher and the status-file
rule too much for one change, the split is: (1) the lead's status file and the stall flag, testable with no launcher;
(2) the launcher, usage reading and end at archive. Propose it at the first review rather than later.

**Possible BREAKING:** none for existing projects. Which files the installer writes depends on question 1 below.

## Capabilities

### New Capabilities

- `director-launch`: the Director starts a lead per change with a known session id and recorded process id, flags a
  stalled run, reads usage per session id, and ends the session at archive.
- `lead-status`: a lead writes a status file (change, step, waiting on, last moved, and an unfinished state), in plain
  files that any tool can read.

### Modified Capabilities

- None known. If the Architect finds that `team-lead`'s handoff or the usage skill has a spec, the status-file rule and
  the usage reader change it, and the spec phase lists it then.

## Impact

- **Installer (owner escalation trigger):** a new `director` layer would change what the installer writes. Question 1.
- **Production code and a possible hard stop (owner escalation trigger):** a launcher script starts a process that is not
  `git` or a shell, with arguments that include a change name. Question 2. A usage reader that totals transcripts by
  session id would go in or beside `usage.mjs`, which is production code, if it ships.
- **Delivery layer text:** the lead gains a rule to write the status file. Principle 9 caps added lines in core and skill
  text at 10 net, or the owner says yes; the design names the count.
- **Principles:** none broken as drafted. Principle 7 applies to the launcher (Security reviews it); principle 5 holds
  (no agent handles credentials; skipping all permission checks is not used, and is disabled by managed policy on this
  machine).
- **Tests:** a scratch project only; never a real change, remote or this repository's worktrees.
- **Roadmap:** the answer to question 1 closes the "Before R42" line in ROADMAP "Open for the owner". Proposed line
  under R36: the status file stays plain files so Copilot's lead can write the same one.
