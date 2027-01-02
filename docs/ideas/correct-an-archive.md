# Correct or redact an archived change

An archived change sometimes needs a correction or a redaction, for example a local path left in its notes. The process
states no way to do it:

- the [chore rule](../../.claude/team/delivery.md#chores) bars any file under `openspec/`;
- the gate treats any edit in an archive folder as an archive, and wants a retro line naming the change in the trials
  log.

The idea: a stated route for such an edit, which the gate recognises.

To settle:

- What may the route change? It should not let behaviour, specs or scores be rewritten quietly.
- What record does a correction leave?
- A redaction on the main branch leaves the text in history. Does the route say what to do then?
