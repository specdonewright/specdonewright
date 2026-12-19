# Review notes

## Open questions

1. (Product, proposal) May the change edit the `layers/delivery/blocks/AGENTS.md` block? It changes what the installer
   writes into every project, an escalation trigger. Without it, a plain session (the issue #18 case) is not covered,
   because only the block reaches it. Recommend yes: one line, about +1. Triage: **blocks this change**.
2. (Product, proposal) A plain session has no marked end. Recommend the block line say "when a piece of work wraps up or
   the user signals they are done", not every turn or a hook. If the owner wants a hard end-of-session trigger, it
   is a separate change (it needs tooling). Triage: **assumed** (the proposal states the recommendation).
3. (Product, proposal) Outside a change, who builds the capture chore: the Architect (the knowledge owner) or the
   existing chore rule (lead for a small edit, Engineer or Product for a larger one)? Recommend the existing chore
   rule, with Architect reading the diff since it owns the pages. Triage: **assumed**.

## Lead notes

- Started 2026-12-19 at the owner's word ("please continue with R40"), in the same long session as R39, with the main
  session on Opus: the same two deviations from the profile's "Main session" rule as knowledge-home.
- Delivers R40 (issue #18, with R39 done in knowledge-home). Rated **complex** from the proposal: it edits both layers and the
  `AGENTS.md` block the installer writes. Architect on Opus for the first review and design; tasks on Sonnet.
- Product has no shell: the lead committed its proposal and notes as written.

## Owner decisions

1. (2026-12-19, Q1) Yes: the change may add one line to the `AGENTS.md` block the installer writes.
2. (2026-12-19, Q2) The capture prompt shows when a piece of work wraps up or the user says they are done, and only
   when something passes the Knowledge pages test; no session-end hook.

Rounds: 0
