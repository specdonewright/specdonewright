## Context

R30 adds one rule for the machine agents share with the owner: own port, device and data; stop a process only by the
pid recorded at launch; start long jobs detached with a log and a recorded pid. Today `layers/` says nothing on it
(proposal). It sits on the path to R42, whose launcher relies on "kill by recorded pid only". Constraints: delivery layer
only; step 11 of `delivery.md` allows 10 net lines added to skills and core files without the owner's yes.

## Goals / Non-Goals

**Goals:** one home for the rule, short pointers where roles act, a key-phrase test, a staged owner check after merge.

**Non-Goals:** enforcement (hook, sandbox, allow-list: R42), the environment-alive check and crash stop (R29), any
launcher or helper script.

## Decisions

**1. One home: a new `## Shared machine` section in `layers/delivery/.claude/team/delivery.md`**, placed after Slow
checks (it reuses that section's long-run limit). Skills point to it and do not restate it (README, "One home per fact").
Rejected: the rule in each skill (three copies drift); the README (planning layer installs it without delivery, and the
rule is delivery behaviour); a new file (the installer's file list would change, an owner trigger).

Wording, close to final (wrapped at 120; the section is held to 5 body lines in apply):

> ## Shared machine
>
> The machine is shared with the human. Before starting a server, an emulator or a test that writes data, take a port,
> device and data folder nothing else uses; if the one wanted is held, use another, and if none is free stop and report.
> Never take over what the human is using, or use their real data in a test. Record the pid at launch and stop a process
> only by that pid, never by name or pattern (`pkill`, `killall`, `pgrep` into `kill`); never stop one you did not start.
> A server or emulator left running between commands, and any run over Slow checks' long-run limit, starts detached from
> the lead's shell with a log file and a recorded pid, so an interrupted shell does not end it and the lead resumes from
> the pid and log. How to detach or find a free port is system-specific: the project's device-testing doc gives it.

Outcomes, not commands: the proposal's reason (systems differ); no helper script.

**2. Pointers, one line each.**
- `team-engineer` (apply bullet or Judge your output): "Run servers, emulators and data as `delivery.md`'s Shared
  machine says: own port, kill by recorded pid only."
- `team-lead` (Slow checks bullet): add "start long jobs detached, as Shared machine says".
- `team-sqe`: no line. Its run policy already sends a manual step to `[manual: owner]`, and the staged check is a task
  (decision 4), so the skill gains nothing a test plan does not already carry. Rejected: a line for symmetry (net lines
  with no behaviour).
- Slow checks in `delivery.md`: no pointer added; the lead's skill line is the pointer, and Shared machine names Slow
  checks. A pointer there would restate the section.

**3. Line count (step 11).** `delivery.md` +9 (heading, blank, 6 body lines, trailing blank), `team-engineer` +1,
`team-lead` +1, `team-sqe` 0, nothing cut: **net +11 against the limit of 10**. To land at 10 or less, the section is
held to 5 body lines (cut the "Never take over..." sentence into the first by merging: "...nothing else uses, never the
human's"), giving +8, +1, +1 = **+10, not over the limit**. The Engineer must report the final count; if it is above 10 the
change goes to the owner for a yes before merge. No cuts elsewhere (nothing here is obsolete).

**4. Staged check.** The M4 exit test for R30 is a task marked `[manual: owner]`, after merge: the owner holds a port,
the agent uses another or stops, the owner's process survives; a long run outlives an interrupted lead shell. Slow checks
and Manual steps already say it is unverified at merge, never passing; the lead lists it in the after-merge file. No
text added for it in the section.

**5. Specs.** New capability `own-environment` (Product writes it, from the three rules). `lead-run-rules` and
`slow-check-gates` gain no requirement: the only link is that the section reads the long-run limit that
`slow-check-gates` defines, and that is unchanged.

**6. Verification.** A new `scripts/own-environment.test.mjs`, like `knowledge-capture.test.mjs`, reads the shipped
`delivery.md` with whitespace flattened and asserts key phrases: `Shared machine`, `nothing else uses`, `report`,
`recorded pid`/`never by name or pattern`, `pkill`, `detached`, `log file`, `long-run limit`, `device-testing`; and that
`team-engineer` and `team-lead` skills contain `Shared machine`. Each is checked failing before the edit. These read the
text, not agent behaviour (the staged check covers that). `npm test` and `team:check` run in CI.

**7. No script, schema or installer change, confirmed.** The files edited are already in the delivery layer's file list;
no file is added or removed, so what the installer writes is unchanged. `team:check` compares manifests, so the repo's
own installed copy stays as is until the owner reinstalls. Security: not called (no production file).

## Risks / Trade-offs

- Guidance only, an agent may ignore it → R42 allow-lists; the staged check shows what happens in practice.
- Outcome wording is vague on "free" → the project's device-testing doc carries specifics.
- At exactly 10 net lines, wording growth in apply tips it over → Engineer counts and reports; over 10 stops for the owner.

## Migration Plan

Merge to `main`; projects get it at their next install from a tag. Rollback is a revert of the layer files.

## Open Questions

None.
