# Claude Code skill headers

What a skill's header settings do in a session. Seen on Claude Code 2.1.358 in headless runs; recheck after an upgrade.
Source: the [review notes](../../openspec/changes/archive/2027-01-01-add-apprentice/review-notes.md) of the `add-apprentice` change.

- A `PreToolUse` hook in a skill's header takes effect when the skill is started and lasts for later turns of the same
  process. After `--resume` it is off until the skill is started again.
- Its matcher must name each tool. `Agent|Task` did not fire on a workflow call; `Workflow` has to be listed.
- `model:` holds only for the turn that starts the skill; the next turn is back on the session's model. It cannot
  require a model for a session.
