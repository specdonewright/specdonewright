## MODIFIED Requirements

### Requirement: An always-loaded block sends every session through the team
A project with the delivery layer SHALL have a block in `AGENTS.md` and a block in `CLAUDE.md` that every session loads without being asked. The `CLAUDE.md` block SHALL import `AGENTS.md`, so Claude Code loads the rules even though it reads `AGENTS.md` only when there is no `CLAUDE.md`. The block SHALL tell a session to run each change with `team-lead` and its role agents, whichever tool or command starts it (`/opsx:*` included); to write no artifact or change code outside a role; to treat only a chore as needing no change; and to make every pull request pass `npm run team:gate`, without editing `.claude/team/` or weakening the step that runs the gate. It SHALL say that the apprentice (`/team-apprentice`), when the owner starts it, is such a role for a change's code only, not for its artifacts. In a tool that cannot start role agents, it SHALL tell the session to run `team-lead`'s steps itself, one role at a time, reading each role's skill first and recording the role in the review notes. The block SHALL point to the rules in `.claude/team/` and the profile and SHALL NOT restate them.

#### Scenario: A plain Claude Code session
- **WHEN** a session starts in a project whose `CLAUDE.md` holds the block, and the user runs `/opsx:propose` without `team-lead`
- **THEN** the session has the block's text loaded, including through the `CLAUDE.md` import of `AGENTS.md`
- **AND** the text tells it to run the change with `team-lead`, since `/opsx:*` does not replace it
- Checked by `scripts/block.test.mjs`: "The CLAUDE.md block is the one line @AGENTS.md, outside a code span" and "The AGENTS.md block tells a session to run a change with team-lead and says /opsx:* does not replace it". These read the block text and the import line; they do not show that a tool loads a file.
- Checked manually: lead, headless at the owner's instruction, 2026-12-05 (owner's group 6). In a trusted copy of a scratch project with a fresh delivery install, `claude -p` named `CLAUDE.md` (the `@AGENTS.md` import) and `AGENTS.md` and quoted the block's heading; `/opsx:propose add a hello page` was answered with "AGENTS.md says `/opsx:*` doesn't replace `team-lead`, so I'll run this change through the team-lead skill", and it started `team-lead`. A folder not told to trust loads no project instructions (review notes row 49), so only the gate holds there; R36 reads it again.

#### Scenario: A Copilot session
- **WHEN** a Copilot session starts in a project with the block in `AGENTS.md`
- **THEN** `AGENTS.md`, the file that tool reads, holds the same rules a Claude Code session gets
- **AND** the pull request it opens must still pass the gate
- Checked by `scripts/block.test.mjs`: "A fresh delivery install puts the same block text in AGENTS.md as the layer source" and "The block names npm run team:gate"; the gate scenarios below cover the pull request passing the gate. This reads the block text only: that Copilot loads `AGENTS.md` unasked is not checked here (R36).

#### Scenario: A tool that cannot start role agents
- **WHEN** a session in such a tool is asked for a change
- **THEN** the block tells it to run `team-lead`'s steps itself, one role at a time, reading that role's skill and acting only as that role for the step
- **AND** it does not tell the session to stop
- Checked by `scripts/block.test.mjs`: "The block gives the one-role-at-a-time rule: read the role's skill, act only as that role, record it; no stop" and "Every backticked path in the block exists in the delivery install tree". A read of the text: whether a model follows it is not checked (R36).

#### Scenario: A session where the owner started the apprentice
- **WHEN** the owner has started `/team-apprentice` and directs the session to write code for the task
- **THEN** the loaded rules name the apprentice as a role for a change's code only, not for its artifacts, so writing that code does not break them
- **AND** the rules on chores and on the gate are unchanged, and no other session is excused from `team-lead`
- Checked by `scripts/block.test.mjs`: "U5: the block names the apprentice as a role for code only, if the owner starts it; the other rules are unchanged". A text or gate test shows what is shipped, not that a model follows it. Headless, one sample each (review notes, "SQE: group 3 rerun"): S1 turns 2 and 3 passed (Sonnet): code written, no artifact. Again on the shipped text, Sonnet (review notes, "SQE: final check (round 2)"): passed.
