# Review notes
Triage values and the round cap: the questions section of `.claude/team/README.md`.

## Open questions

| # | Raised by | Artifact | Question | Triage | Resolution |
|---|-----------|----------|----------|--------|------------|
| 1 | Product | proposal | Is R30 one change or several (own port/device/data, kill by pid, detached long jobs)? | assumed | One change: one short rule in the delivery layer with one staged check. Proposal states it, and says to split the detached-run rule out if design needs a helper script. |
| 2 | Product | proposal | Does the rule need a helper script (detach, free port)? A script in `layers/` changes what the installer writes (owner trigger). | assumed | No script: the rule is written as outcomes, and project specifics go in the project's device-testing doc. Proposal states it. If design disagrees, escalate before building. |
| 3 | Product | proposal | What counts as a "long" job to detach? | assumed | Reuse Slow checks: the profile's long-run limit, else 30 minutes; a server or emulator left running between commands is always detached. No new number. |
| 4 | Product | proposal | How is the exit test (owner holds a port; run outlives an interrupted shell) verified at merge? | non-issue | The roadmap's M4 exit test already names the staged run, and Slow checks and Manual steps already say how it is run and marked (`[manual: owner]`, after merge, unverified at merge). SQE plans it. |
| 5 | Product | proposal | Should the rule be enforced (hook, sandbox, allow-list), not only guidance? | defer to roadmap | Owner: R42 (per-role allow-lists of single commands). Out of scope here. |
| 6 | Product | proposal | Does the Director's launcher in R42 need more than "kill by recorded pid only"? | non-issue | The spike ([2026-12-22-spike-director-launch.md](../../../docs/planning/2026-12-22-spike-director-launch.md)) already uses recorded pid and `claude stop`; this rule matches it. |

## Lead notes

- Complexity (from the drafted proposal): not Complex. Delivery layer only; no installer, schema or handoff change; open
  questions are all assumed. Architect on Sonnet; re-rate if design adds a script. Security is not called unless a
  production file changes.
- Nothing escalated. The owner asked for the run to go on unattended: questions 1 to 3 would have gone to the owner, and
  are assumed with the recommendation above. None decides the order of work or a proof step.

## Owner decisions

(None yet.)

Rounds: 0
