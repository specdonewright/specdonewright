## Why

Delivers roadmap item **R30**: agents get their own ports, devices and data, never use what the human is using, never kill
by pattern, and run long jobs detached from the lead's shell. It serves **S5** (changes stay small and every one is
tested, so wrong AI output is caught early) and is on the path to **R42**, the first Director build.

Today nothing in the installed team says how an agent treats the machine it shares with the owner. A search of
`layers/` for port, kill, detach, background and device finds no rule on the subject (the hits are about role skills, a
background review run, and device-testing docs). So an agent that wants to start a dev server may take the port the owner
is already using, may stop a process by name and take the owner's with it, and may start a long run inside the lead's
shell, where an interrupted shell ends it. M4's goal is "delivery you can leave running"; an owner cannot leave a run
alone if it might wreck what they have open.

## What Changes

What the agents of an installed team do differently, in plain terms:

- **Own port, device and data.** Before an agent starts a server, an emulator or a test that writes data, it takes a port,
  device or data folder of its own that nothing else is using. If the one it wants is held, it uses another; if it cannot
  find one, it stops and reports. It never takes over something the human is using, and never uses the human's real data
  for a test.
- **Kill by recorded pid only.** When an agent starts a process it records the pid at launch. It stops a process only by
  that pid, never by name or pattern (no `pkill`, `killall`, or a `pgrep` piped into `kill`). A process it did not start
  is never stopped. The rule is stated so any launcher, including the Director's in R42, can rely on it.
- **Long jobs detached.** A server, an emulator or a long run the lead needs to outlive one command starts detached from
  the lead's shell, with a log file and a recorded pid. If the lead's shell is interrupted, the job keeps running, and the
  lead picks it up again from the pid and the log. "Long" reuses the Slow checks limit: the profile's long-run limit,
  else 30 minutes. A server or emulator left running between commands is always detached.
- **The staged check.** The M4 exit test for R30 is a staged run: the owner holds a port; the agent uses another or stops,
  and the owner's process survives; and a long run outlives an interrupted lead shell. It is a planned manual step
  (`[manual: owner]`), run after merge as Slow checks describes, so it is unverified at merge, never passing.

The rule is written as outcomes, not as commands, because how to detach or pick a free port differs by system; a project
that needs specifics puts them in its device-testing doc.

Expected layer files (the Architect decides in design): `layers/delivery/.claude/team/delivery.md` (one new short section,
and a pointer from Slow checks), and the skills `team-engineer`, `team-sqe` and `team-lead` (`layers/delivery/.claude/skills/*/SKILL.md`),
each with a line or two. No script, no schema change, no change to what the installer writes.

**Left out:**

- **R29** (check the environment is alive before counting failures; stop after two crashes of one kind; trust no count
  alone). It edits the same area of `delivery.md`, so it comes after this change.
- **R42** and the Director. This change only guarantees that "kill by recorded pid only, never by pattern" is a rule R42's
  launcher can lean on; it builds no launcher, no allow-list and no status file.
- **Enforcement.** The rule is guidance to agents, not a sandbox or a permissions hook. Per-role allow-lists belong to R42.

**Size.** The roadmap row holds three rules, but they are one small piece of guidance with one staged check, all in the
delivery layer, so it is **one change** and not a split. If the design finds that detaching needs a helper script (which
would change what the installer writes, an owner trigger), split the detached-run rule into its own change and stop.

## Capabilities

### New Capabilities
- `own-environment`: agents use their own port, device and data, stop only processes they recorded by pid, and start long
  jobs detached from the lead's shell with a log and a recorded pid.

### Modified Capabilities
- None expected. The Architect checks whether `lead-run-rules` or `slow-check-gates` gains a requirement and says so in
  design.

## Impact

- Delivery layer only: `layers/delivery/.claude/team/delivery.md` and the engineer, SQE and lead skills. Every installed
  team gets the rule at its next install; this repository's own team does not change until the owner reinstalls.
- Not production code (no `scripts/` change), so Security is not called unless design adds a script.
- Roadmap: R30 ends `next`; R29 and R42 are unblocked from it. Their order does not change.
- Does not touch the planning layer, the schema or the installer, so the Architect's model stays Sonnet unless design finds
  otherwise.
