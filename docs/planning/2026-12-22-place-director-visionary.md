# Roadmap review: place the Director and Visionary ideas (2026-12-22)

Run: roadmap review (`.claude/team/planning.md`), led by the planning lead in the owner's long session, at the owner's
request (a deviation from a fresh session; the main session is on Opus, not Sonnet).

Input: [Director role](../ideas/director-role.md) and [Visionary role](../ideas/visionary-role.md), both in the
roadmap's Ideas section. The owner's priority, given when asking for this run: **the Director first, starting with a spike
on launching team-lead sessions** (the idea doc's "Spike first" section). What the owner said in conversation, before
the run: sessions run on this machine (Ubuntu) and are followed from the phone by Remote Control; the Director should
start and end sessions if it can, so a spike; a lead that hits a question goes on with a provisional answer carrying a
confidence, with a threshold for autonomy raised later; cost across changes is a main objective (cost down, quality and
output held); retro patterns, such as tech debt that keeps blocking teams, should drive the roadmap; roles keep editing
their own docs on their own branches.

## Product

Round 0, propose mode. Nothing in ROADMAP.md or VISION.md is edited; the owner decides each line.

**Strategy**
- Director: add **S9**, proposed wording: "The owner steers many changes from one place, and teams run on their own,
  stopping the owner only where evidence says to, so that cost goes down while quality and output hold." Reason: S1 to
  S8 say nothing on autonomy or cost, and the owner calls cost the main objective.
- Visionary: add **S10**, proposed wording: "New ideas come from a role built to challenge the status quo, and Product and
  the Architect judge them, so that the project does not only extend what exists." Reason: no point covers new ideas, so a
  row would serve none and could not be ordered; without S10 it stays an idea line.

**Milestone**
- Director: a new **M5: One place to run the team.** Goal: the owner has several changes running in team-lead sessions
  started and watched from one Director session. Exit test: from one Director session two changes run in two team-lead
  sessions, each shows its step and last move, a deliberately stalled one is flagged, and each change has its own usage
  record (R41, R42). Reason: it gives the owner a result and follows M4. This differs from the Architect's "unscheduled":
  a milestone lets the exit test prove the loop; see the question below.
- Visionary: unscheduled. Reason: not tied to M5; the owner's open items must be answered first.

**Rows** (next free ID is R41)

| ID | Item | Serves | Owner | State |
|----|------|--------|-------|-------|
| **M5** | | | | |
| R41 | Spike: can a Director session start a team-lead session with no window, in a change's worktree, and end it? What runs without a permission prompt, can it look in on or message the lead, and is usage readable per change? Code thrown away | S9 | team (Architect briefs, owner approves) | `next` |
| R42 | First Director build: one Director starts a team-lead session per change in its worktree, each lead writes a status file (change, step, waiting on, last moved), a stalled one is flagged, each session's usage is kept per change, and a session ends at archive | S9 | team | `blocked by R41` |
| **Unscheduled** | | | | |
| R43 | The Director's owner queue: every escalation, checkpoint, manual step and pull request ready to merge in one list, each relayed word for word with the lead's options, the owner's answer recorded in the change as theirs; a start-of-day briefing | S9 | team | `later` |
| R44 | Provisional answers and calibration: a lead goes on with a provisional answer carrying a confidence and whether it can be undone; the record of kept or overturned answers raises the bar one kind of question at a time | S9 | team | `later` |
| R45 | Cost across changes: usage per change kept beside the retro scores and the budget, outliers flagged with what drove them, and a fall in cost with rising rework shown as a warning | S9 | team | `later` |
| R46 | First Visionary: the Visionary role and its Muse on Sonnet, one random draw and one assigned assumption a run, the lead merges repeats; run on request, no song or deck yet | S10 | team | `blocked by owner answers` |
| R47 | Visionary song and sayings: a song drawn by chance from documented songs redoes the steps; sayings are read only on a doubt; every saying's source checked before release | S10 | team | `later` |

- **First build after the spike is R42:** one Director, several team-lead sessions, status files, usage per change.
  Smallest useful thing, thin through launch, status, usage and stop, so it can be tried. It comes after R30 and R29
  (launched sessions must not use the owner's ports or kill by pattern); it needs the Architect's layer and installer
  approval (escalation trigger).
- **Deferred, each its own later row:** owner queue (R43), calibration (R44), cost across changes (R45). Retro patterns,
  the planning inbox and voice get no row yet: each needs R42 running, and the spike may change them. They stay in the
  idea doc; Product proposes a row when the need shows.
- **Visionary:** after the Director; R46 and R47 wait on S10 and the owner's open items in its idea doc (when it runs,
  who writes `worlds.txt`, the sketchbook doc role, size against principle 9). Not on the ready list.

**Ready list (proposed).** 1 R41 (the owner's priority, and the one risk the Director rests on); 2 R16 (the owner's own
run, so it does not compete with the spike for the team; swap 1 and 2 if wanted); 3 R36; 4 R30; 5 R29; 6 R31; 7 R12.
R42 joins after R30 and R29 are done. R43 to R47 are not ready. Reason R41 can lead: it is a row, a throwaway spike that
touches no installed file, so it blocks nothing; the Architect would keep R16, R30, R29, R31, R36 ahead of it, so this
is the owner's call.

**Questions**
- Add S9 and S10 as worded? Blocks this change (rows cannot name a point otherwise); the owner decides.
- M5 as a new milestone, or R41 and R42 unscheduled as the Architect says? Defer to roadmap, owner.
- R41 first on the ready list, ahead of R36, R30, R29, R31? Defer to roadmap, owner (their stated priority says yes).
- Schedule the Visionary after the Director, or keep it an idea line? Defer to roadmap, owner; R46 is held.
- R42 waits for R30 and R29. Assumed: it may run on the owner's machine, so a held port or killed process is a real risk.

### Round 1 review

No blockers.

## Architect

Triage tags in brackets. Idea docs are not items; nothing here edits ROADMAP.md.

**Director: riskiest questions, in order (spike order).**
1. Headless launch: `claude -p` with a prompt, `--model` and the change's worktree as cwd, run to its end, on Ubuntu. Yes: the lead runs a full step (reads the profile, edits, commits) and exits 0 with the model the profile names; no: it needs a TTY, drops the model or folder, or cannot run `team-lead`. Why first: everything else rests on it. [blocks the Director build; in spike 1]
2. Permissions without prompts: which of commands, git and `gh` a headless session may run, with the repo's allow-list or a permission-mode flag, and what it does at a prompt it cannot show. Yes: a lead completes a step needing git and `gh` with no human and no bypass of the profile's hard stops; no: it hangs or fails silently, or only works with all permissions skipped (then log that as an owner decision, not a default). Why second: sets how far a run goes alone, and bypass is a security call. [blocks; in spike 1]
3. Per-session usage record: yes if one launched session leaves a record (tokens, model) readable by script and tied to its change; no if it needs the human's screen or mixes sessions. Cheap to check beside question 1, and cost is the main objective. [in spike 1]
4. Looking in or messaging a running lead: yes if a second process can read a running session's transcript or status, and can send it one message (or stop it) without killing it; no if only kill and restart work. Why not first: the Director can start with status files and ending a session at a step boundary. [defer to roadmap; try read-only in spike 1, messaging in a later spike]
5. Status-file freshness and stall detection (a lead that dies or waits on a prompt shows as stalled): a design question, not a spike; settled in the first build. [assumed: a status file with change, step, waiting on, last moved, written by the lead; the stall rule is a time limit]

**Fit to layers.**
- Proposal: a new top layer, `director`, installed on its own (`--layers director`), reading the planning and delivery layers but not edited by them. Reason: it launches leads, so it is neither planning nor delivery; putting it in delivery makes every installed team carry a role most will not use. Rejected: inside the planning lead (the planning lead is one run, not a standing session).
- Installer: yes, it changes what the installer writes (a new layer, plus the status-file convention in delivery's lead). That is an escalation trigger and makes the change Complex under the profile; the first build gets Opus Architect and the owner's approval. [blocks the first build, not the spike]
- R36: the status-file base (format, path, fields) must be plain files and git, with no Claude-only hooks, session ids or `claude` output in it. Only the launcher is Claude-specific, behind one thin script, so Copilot can later supply its own launcher against the same files. Tell R36 so the `.github/agents` copy of the lead writes the same status file. [defer to roadmap; a line under R36]

**Dependencies and conflicts.**
- R30: the strongest tie. Detached long jobs and "never kill by pattern" are what a launched session needs; the Director must kill a session by its recorded pid, never by pattern. A headless lead needs R30's own ports and data. Proposal: the spike runs first and does not wait for R30, but the first build comes after R30. [defer to roadmap]
- R29: stops after two like crashes. The Director's stall rule reuses it, so build after R29, not a second copy. [defer]
- R36: shares the status-file base (above); build the file format once. Order R36 before the Director build is not needed; only the format rule. [assumed]
- R13b budgets: the Director reads cost against budgets; it can start with a cost record per change and no budget, and take R13b's budget later. Not blocked. [non-issue: no dependency yet]
- R12: research track could carry "what Claude Code headless supports" as a watched item, so the launcher keeps up with CLI changes. [defer]
- M4's exit test is unchanged: the Director is outside M4. Do not add it to M4 (its exit test would then need a run it cannot do); place it unscheduled, with the spike as the first item. [defer to roadmap; Product's call on the milestone]

**Smallest first build after the spike (one change).**
- A launcher script that starts one lead headless for one change with its model and folder, writes the status file, and records the session's usage by change; ends it on archive. No owner queue, no calibration, no retro patterns, no planning inbox. Thin end to end: launch, status, usage, stop. Why: it proves the loop the other duties sit on.
- Must not be blocked by it: R16, R30, R29, R31, R33 (the M4 release) and R36 stay ahead on the ready list; the Director idea is never first on the ready list until the spike is merged. The spike touches no installed file and merges only its brief and findings. [assumed]
- Later, each its own change: the owner queue and briefing, the provisional-answer record and calibration (a new kind of record, so a spec of its own), cost and retro patterns, the planning inbox.
- Keep the Director's own docs (queue, calibration, cost) under its own folder, so roles keep editing their docs on their own branches as the owner said; the Director never touches a change's artifacts.

**Visionary.**
- Technical needs: web access for the song (with no web, the role works without one, as its doc says), two small scripts (word draw, song draw) in `scripts/` with `node:test`, a new `sketchbook` doc role in the profile's doc map, and a deck file nothing reads. No installer-schema change beyond shipping the role and files, but a new doc role in the doc map is a template change. [defer to roadmap]
- Spike: no for the build; a short one only if the owner wants to know whether the web song is reachable headless and well known enough, and that is cheap to fold into the Director's spike 1 as one extra check. Its value is a judgement the owner makes, which no spike settles. Place it after the Director and unscheduled. [non-issue for the spike; defer placement to Product]

## Lead notes

- Round 0 drafts read side by side. They agree on R41 (spike, three questions: headless launch, permissions, usage
  per session; looking in and messaging deferred), R42 as the thin first build after R30 and R29, a status-file base
  with no Claude-only parts (R36), and the Visionary after the Director. They differ on M5 against unscheduled and on
  R41's place in the ready list: both are owner calls, put to the owner with S9, S10 and the Visionary's placement,
  rather than spending a review round on them.
- The Architect's new `director` layer changes what the installer writes (escalation trigger): it is for the owner
  before R42, not now.
- Usage: Product, Sonnet, 32.5k tokens, 59 s; Architect, Sonnet, 20.4k tokens, 28 s; Product round 1 review, Sonnet,
  19.8k tokens, 14 s. Total about 73k. Main session not captured (it
  runs in another project's session folder).

## Owner decisions

- 2026-12-22: S9 added as Product worded it.
- 2026-12-22: Milestone: "I want to start work on it now. I am fine grouping it all under one milestone": M5 holds R41
  to R45; the lead extended Product's exit test to cover R43 to R45.
- 2026-12-22: R41 first on the ready list.
- 2026-12-22: S10 added, R46 and R47 on the roadmap, held, not on the ready list.

Rounds: 1
