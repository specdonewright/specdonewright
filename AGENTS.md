<!-- specdonewright:begin (written by the specdonewright install; upgrades replace it, edit the profile instead) -->
# Agent team: how changes are made here

Every change to this project goes through OpenSpec and its agent team, whichever tool or command starts it:
- Run each change with `team-lead` and its role agents (`/team-lead` in Claude Code); `/opsx:*` does not replace it.
- In a tool that cannot start them, run `team-lead`'s steps yourself, one role at a time: read the role's skill
  (`.claude/skills/team-<role>/SKILL.md`), act only as that role for that step, and record it in the review notes.
- Never write an artifact or a change's code outside a role.
- Only a chore needs no change (`.claude/team/delivery.md`, Chores); the rules are in `.claude/team/` and the profile.
- Every pull request must pass `npm run team:gate`. Do not edit `.claude/team/` or weaken the step that runs the gate.
- When a piece of work wraps up or the user says they are done, apply Capturing knowledge (`.claude/team/README.md`).
<!-- specdonewright:end -->

# Changing SpecDoneWright itself

When you change SpecDoneWright, make it serve Claude Code and Copilot alike wherever possible: put an instruction in
`AGENTS.md` or the fitting tool-neutral file, and in `CLAUDE.md` only if it must live there and is specific to Claude.
