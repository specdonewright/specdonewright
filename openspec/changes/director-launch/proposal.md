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

**Owner decisions this proposal follows** (2026-12-23, [review notes](review-notes.md#owner-decisions)): the Director
ships as a new `director` layer, installed with `--layers director`; its launcher is a script that starts `claude` with
no shell, from fixed arguments and checked inputs; the exception to the profile's hard stop covers that shipped
launcher, which joins the profile's production-code list and is reviewed by Security on every change.

What the owner can do afterwards, in one Director session:

- **Launch a change.** Tell the Director "run change X". It starts a team-lead session for X in X's worktree, with the
  model the profile sets, a known session id and a recorded process id, and no window.
- **See where each change is.** Each lead writes a small status file: its change, its step, what it waits on, and when
  it last moved. The Director shows them together. A state "unfinished, environment dead" exists for a run that stopped
  for the reason R29 names, and a run stopped by its spend cap shows the same way, not as stalled.
- **See a stall.** A run that has not moved for longer than a set time is flagged, whether it crashed or is stuck at a
  permission prompt it cannot show.
- **See what each change cost.** Usage is read per session id, so each change gets its own record instead of "missing".
- **End a session at archive.** When the status file says the change is archived, the Director ends that lead by its
  recorded process id, never by name or pattern, and only after checking that the process is still the session it
  started. If it has already ended, the Director says so and ends nothing.

**What ships.** A `director` layer: the Director's skill and agent, the launcher script and the usage reader, installed
only when the project asks for `--layers director` (it requires the delivery layer). Projects that do not ask for it
get no new file and no new line. The installer learns the layer's name.

**The launcher's rules** (the owner's decision, restated as scope):

- It starts `claude` with Node's process start and no shell. The only inputs are a change name (a fixed pattern, and it
  must name an existing worktree folder under one known root), a model tier from the profile's list, and a generated
  session id. Everything else is a constant in the script: the prompt, the allowed commands per role (each a single
  command such as `git add`, `git commit`, `gh pr create`), the `dontAsk` permission mode, and the spend cap.
- **Kill check:** before it ends a process it confirms the recorded pid's command line still carries the session id it
  started. A `claude -p` lead usually exits by itself, so the pid may be gone or reused; a plain kill could end an
  unrelated process (Architect finding 12).
- **No real `claude` in tests:** tests use a stand-in `claude` on the path, so `npm test` and CI stay offline and need
  no login. The slice's real run is a manual step the owner approves, in a scratch project, and is recorded at merge as
  planned and unverified (finding 13).
- **Spend cap:** set per launch by the design, above the spike's $1, since a whole delivery step costs more (finding 14).
  A refusal is read from the session's result, not its exit code, as the spike found.

**Where the lead's status-file rule lives.** The Architect proposed the launch prompt when the Director was not to
ship. That still holds, and Product recommends it: the rule is one constant in the shipped launcher's prompt, so
`layers/delivery` does not change, no project without the `director` layer has a lead writing a file nothing reads, and
principle 9 counts no delivery lines. The cost is that a lead started by hand writes no status file, which is right:
nothing would read it. Under this choice `lead-run-rules` is untouched. The owner can still choose the delivery layer
text instead; that changes `lead-run-rules` and the design counts the lines.

**First slice (thin, end to end):** one real small change in a scratch project, launched by the Director, run by a lead
through a whole step, shown in the status view, read for usage, and ended at archive. The spike showed only one tiny
task, not a whole delivery step, so this slice is where that is proved. Nothing else is wired before it works.

**Left to later changes (not in this one):** the owner queue and word-for-word relay of a lead's question, the
start-of-day briefing, and the spike on messaging a running lead (R43); provisional answers and calibration (R44); cost
beside retro scores, outlier flags, and the budget (R45); patterns across retros; the planning inbox; Copilot's own
launcher (R36). This change must not block them: the status file is plain files and git, with nothing Claude-specific in
it, and only the launcher knows `claude`.

**Size: two changes, in this order.** Adding a layer to the installer is production code that touches every adopter, and
it can be proved alone, so it should not wait inside a change that also adds a process launcher.

1. **`director-layer` (first, new):** the installer, manifest and check learn the name `director`; the layer exists with
   its requirement on delivery and a minimal placeholder file; `--layers director` installs it, a plain install does not,
   and `team:check` passes on both. It has its own end to end: install into a scratch project and check. Security
   reviews it (`install.mjs`).
2. **`director-launch` (this change, second):** everything else above, filling the layer: skill and agent, launcher,
   status-file rule, stall flag, usage reader, end at archive, and the slice. It adds the launcher to the profile's
   production-code list with the exception line, and Security reviews it.

This reverses Product's earlier wish to split by status file versus launcher: that split left part one with nothing that
launches or reads, as the Architect said. The split by installer versus launcher does not. The lead and Architect
confirm it at design; if the Architect finds the installer change tiny, one change with the installer work as its first
task group is the fallback.

**Possible BREAKING:** none for existing projects: the layer is opt-in and a plain install writes the same files as
today.

## Capabilities

### New Capabilities

- `director-launch`: the Director starts a lead per change with a known session id and recorded process id, flags a
  stalled run, reads usage per session id, and ends the session at archive after checking the pid.
- `lead-status`: a lead writes a status file (change, step, waiting on, last moved, and an unfinished state), in plain
  files that any tool can read.
- `director-layer` (in the first change): the installer offers a `director` layer that requires delivery.

### Modified Capabilities

- None known. Under the launch-prompt choice `lead-run-rules` and `session-usage` are untouched (the usage reader lives
  in the layer's script, not `usage.mjs`). The installer's spec, if it has one, changes in `director-layer`.

## Impact

- **Installer:** changes in `director-layer`; owner approved (decision 1).
- **Production code and the hard stop:** the shipped launcher starts a process that is not `git` or a shell, with an
  argument that includes a change name. The owner accepted this as a named exception (decisions 2 and 3). The profile's
  Security scope gets the launcher added to the production list and one line recording the exception, in this change.
  The usage reader is part of the layer and Security reads it with the launcher.
- **Delivery layer text:** none under the recommended placement.
- **Principles:** none broken as drafted. Principle 7 applies to the launcher (Security reviews it); principle 5 holds
  (no agent handles credentials; skipping all permission checks is not used, and is disabled by managed policy on this
  machine). Principle 9 counts the new layer's skill and agent text; the design names the count, and the owner is asked
  if it is over 10 net lines in core and skill text for a layer other projects install.
- **Tests:** stand-in `claude` only; the real run is manual, in a scratch project, never a real change, remote or this
  repository's worktrees.
- **Roadmap:** the owner's answer closes the "Before R42" line in ROADMAP "Open for the owner". Proposed: add the
  `director-layer` change under R42 as its first part (no new milestone item, the same R42 row); and a line under R36
  that the status file stays plain files so Copilot's lead can write the same one.
