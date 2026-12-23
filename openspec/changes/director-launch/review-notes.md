# Review notes

## Open questions

Product, proposal, round 0.

1. **[blocks this change; owner escalation trigger: changes what the installer writes]** Where does the Director live?
   Options: (a) a new `director` layer, installed with `--layers director` (the Architect's earlier proposal; the
   installer, manifest and check change, the change is Complex, and every adopter can install it); (b) inside the
   delivery layer (no installer change in kind, but every installed team carries a role most will not use); (c) a skill
   and script in this repository only, not shipped, for a first trial. **Recommend (c):** the first slice is a real small
   change in a scratch project, which the Director can start from this repository; nothing is installed, the installer
   trigger is not reached, and the files are laid out to move into a `director` layer later once the loop has worked.
   The lead's status-file rule is a text edit in the delivery layer either way, and the scratch project gets it by
   installing from this repository's HEAD, as the spike did. (a) comes as its own change after the trial.
   Detail: [Fit to layers](../../../docs/planning/2026-12-22-place-director-visionary.md).
2. **[blocks this change; owner escalation trigger: production code, and a possible hard stop "running anything but
   `git`, or a shell, with arguments built from input"]** How is a lead launched? Options: (a) a script that starts
   `claude` without a shell, from a fixed list of arguments, where the only input values are a change name (checked
   against a fixed pattern and an existing worktree folder), a model tier from the profile's list, and a generated
   session id; the allow-list per role and the prompt are fixed in the script; Security reviews it, shipped or not;
   (b) instructions only: the Director session runs the `claude` command itself, which needs a broad allowed-command rule
   such as `claude` with any arguments, so the arguments are built from input by an agent and nothing checks them.
   **Recommend (a),** and the owner's yes that `claude` with those checked arguments is an accepted exception to the hard
   stop for this script only. Under (c) of question 1 the script is not shipped, but it still starts processes on the
   owner's machine, so Security reads it. (b) leaves the hard stop broken with no check; not recommended.
3. **[assumed]** The stall rule is a time limit on "last moved" in the status file (the Architect's earlier assumption);
   the design sets the number. The proposal states it; a wrong guess is a one-line change.
4. **[assumed]** The Director learns a change is archived from the lead's status file (state "archived"), not from git
   history; this keeps the file the only contract and works for Copilot's lead later.
5. **[assumed]** Where the usage reader lives follows question 1: under (c) it is in the Director's own script, not in
   `usage.mjs` (production code), and moving it into `team-usage` is a later change. The launcher's change-to-session-id
   log is the only link between a change and its usage, as the spike found.
6. **[assumed]** Principle 9 (at most 10 net lines in skill and core text): the lead's status-file rule and any Director
   skill are counted in the design; if over, the owner is asked then. A new Director skill under (c) in this repository
   is not core text, so is not counted unless the owner says otherwise.
7. **[defer to roadmap]** A line under R36 that the status file stays plain files, so the `.github/agents` lead can write
   the same file (owner: team, Architect to word it).
8. **[defer to roadmap]** `--bg` with `claude logs` and `claude stop`, and `--permission-prompts none`, untested in the
   spike; plain `claude -p` met every test, so wait for a need (owner: team).
9. **[non-issue]** Whether a real lead can drive a whole delivery step headless, and whether a role call inside the lead
   needs more allowed commands than `git` and `gh`: this is what the first slice proves, so it is the test, not a
   question to settle before drafting.

## Lead notes

- Started 2026-12-23 at the owner's word, run unattended overnight ("Recommended and don't wait for me. I'm going to
  bed"), in the same long session as R41, R30 and R29, with the main session on Opus: two deviations from the
  profile's "Main session" rule. Provisional decisions go to `docs/process/owner-queue.md`; an escalation trigger
  stops the run for the owner.
- Complexity (from the drafted proposal): **Complex**: it may change what the installer writes, may add a script that
  starts processes, and has real open questions (Q1, Q2). Architect on Opus for the first review and design. Product
  has no shell: the lead committed its proposal and notes as written.

## Owner decisions

Rounds: 0
