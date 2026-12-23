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
   Detail: [Fit to layers](../../../../docs/planning/2026-12-22-place-director-visionary.md).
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

Architect, proposal review, round 1.

10. **[blocks this change; owner escalation trigger] Architect on Q1: agree with (c), on two conditions.** Risks:
    (a) the installer, manifest and `check.mjs` change to ship a role no project has tried, and a trial that changes its
    shape means rework in shipped code; (b) every installed team carries a role and lines most never use (principle 9,
    S4); (c) adopters get nothing until a later `director` layer change. (c) does not conflict with "the installed copy
    is never edited" or `team:check` if no Director file sits where the check walks: `check.mjs` fails on any unlisted
    file in `.claude/team/`, `.claude/skills/team-*/`, `.claude/agents/team-*.md` and `openspec/schemas/team-driven/`, and
    the installer removes only files its old manifest lists, so a reinstall leaves other files alone. Conditions: (i) the
    files are named outside those paths (a skill at `.claude/skills/director/`, not `team-director`; scripts under
    `scripts/director/`, not `.claude/team/`); (ii) the lead's status-file rule goes in the launcher's fixed prompt, not
    in `layers/delivery`: nothing shipped changes, principle 9 counts no core lines, no adopter's lead writes a file
    nothing reads, and this repository's own leads can use it with no release or reinstall. The rule moves into the
    layer with the later `director` layer change. **The owner's yes must cover:** "a skill at `.claude/skills/director/`
    and scripts under `scripts/director/` in this repository, in no manifest or layer and shipped by no install; the
    lead's status rule in the launch prompt only; ROADMAP's 'Before R42' line closes, and a new row (team, `later`) is
    added for the `director` layer" (the new row is itself an owner trigger, so the same yes covers it).
11. **[blocks this change; owner escalation trigger] Architect on Q2: agree with (a).** Risks: (a) a new script starts
    processes on the owner's machine and its checks are the only guard, so a loose pattern or path check lets an agent
    start `claude` in any folder; (b) the Director agent may run `claude` with any arguments (another allow-list, no
    budget cap) and nothing checks them. Scope: the hard stop's text names no scope, but it sits under the Security
    scope, whose production list and principle 7's reason ("run inside other people's projects") leave a repository-only
    script outside it. Read narrowly, (a) under Q1 (c) needs no exception; read as written, it does. A reading should not
    settle a hard stop, so the owner says which. **The owner's yes must cover:** "`scripts/director/` is outside the
    profile's production list; its launcher may start `claude` with Node's spawn and no shell, from a fixed argument list
    whose only inputs are a change name matching a fixed pattern and naming an existing worktree under one known root, a
    tier from the profile's model list, and a generated UUID; the prompt, per-role allow-list, `--permission-mode
    dontAsk` and the spend cap are constants; it ends a process only by its recorded pid, after checking that pid is
    still the session it started; Security reads it before merge; and the profile's Security scope gets one line
    recording this exception for this folder only."
12. **[assumed; high]** Pid reuse: a `claude -p` lead usually exits by itself, so at archive its recorded pid may be gone
    or reused, and a plain `kill <pid>` could end an unrelated process. The design checks, before any kill, that the
    pid's command line (`/proc/<pid>/cmdline`) carries the recorded session id, and otherwise reports "already ended" and
    kills nothing. Security checks it.
13. **[assumed; high]** No test starts a real `claude`: tests use a stand-in on `PATH`, as the spike did, so `npm test`
    and CI stay offline and need no login. The slice's real run is an owner-approved manual step in a scratch project,
    recorded at merge as planned and unverified (honest-run-results).
14. **[assumed]** The spend cap is set per launch by the design, above the spike's $1 (a whole step costs more); a lead
    stopped by the cap shows as unfinished in the status view, not as stalled.
15. **[assumed]** Modified capabilities: none under Q1 (c) with condition (ii) (`session-usage` is untouched while the
    reader lives in the Director's script). If the owner puts the status rule in the delivery layer instead,
    `lead-run-rules` is modified and the design counts its lines under principle 9.
16. **[non-issue]** One change: yes. Product's split leaves part (1) with no end to end (a status file nothing launches
    or reads), against the thin-slice-first rule; the slice needs all five pieces and each is small. Split only if the
    tasks pass the profile's build-group budget.

Product, proposal revise, round 1.

17. **[non-issue]** Q1 resolved by owner decision 1 (shipped `director` layer, option (a)); Q2 resolved by decisions 2 and
    3 (option (a), exception for the shipped launcher). Architect entries 10 and 11 assumed Q1 (c) and a
    repository-only script; their conditions (files outside the layer paths, no manifest, "outside the production list")
    no longer apply, and their risks are met by the decisions and by entries 12 to 14, now in the proposal's scope.
    Q5 and Q6 follow: the usage reader lives in the layer's script, not `usage.mjs`, and the new layer's text is counted
    under principle 9 in the design. Entry 15 stands: with the status rule in the launch prompt, no modified capability.
18. **[assumed]** The status-file rule stays in the launcher's fixed prompt, not `layers/delivery` (the Architect's
    proposal, still sound with a shipped layer; reasons in the proposal). A wrong guess moves one rule into delivery text
    later, and the design then counts the lines.
19. **[blocks this change; Architect to confirm at design, not the owner]** Split into `director-layer` (installer,
    manifest, check, empty layer; first) and `director-launch` (launcher, skill, status, usage, kill, slice; second).
    Entry 16's "one change" was for the repository-only option; the installer change now has its own end to end and its
    own Security review. Fallback: one change with the installer as its first task group, if the Architect finds it tiny.
    Owner not needed (the roadmap row is the same R42).
20. **[assumed]** The `director-layer` change's placeholder is one file, so the check has something to list; its content
    is the layer's README line only.
21. **[defer to roadmap]** The profile's production-code list and exception line change in `director-launch`, not before;
    until it merges the launcher is not on the list, and Security is called on that pull request by its own touch of
    `install.mjs` or the new layer files (owner: team, Architect to word it).

Architect, proposal review round 2 and design. Blockers and high only.

22. **[high; resolved in design]** "Allowed commands per role" cannot hold: the Director launches only `team-lead`, and
    every agent it calls is bound by that session's rules. Design decision 3 sets one constant allow-list per launched
    session as a floor, and the project's own settings add to it (for example `gh pr merge` here). The proposal's
    wording is left as it is; the specs should say "per launched session".
23. **[high; resolved in design]** The slice runs a whole step "never with a real remote", but the delivery flow
    creates, checks and merges pull requests. Design decision 10 uses a local bare `origin` and a throwaway `gh`
    stand-in in the scratch folder, never shipped. The owner approves the manual run.
24. **[high; resolved in design]** "Last moved" cannot be written by the lead: a headless lead has no clock in its
    allow-list. Design decision 4 takes it from the status file's modification time.
25. **[blocks the skill's task group; owner's yes, principle 9]** The new layer adds at most +40 net lines of skill and
    prompt text: `team-director/SKILL.md` at most 30, and the launch prompt at most 10. The shared layers' core files
    get 0. This is the principle's own yes path (as meeting-run's Q8 was), so it is not an escalation, and design,
    specs, tasks and the `director.mjs` and installer groups can go ahead. The question for the owner: "Yes to up to 40
    net lines in the opt-in `director` layer's skill and launch prompt (0 in planning and delivery)?" To the owner
    queue.
26. **[non-issue; decided] Split: one change.** The installer work is about 6 lines in `install.mjs`. `check.mjs` and the
    manifest need no change, because the layer's files sit in folders the check already walks and the manifest records
    any layer list. Product's fallback applies (entry 19). Proposal edited to match: "Size" now says one change;
    `director-layer` is a capability of this change, not a change; the Impact entries for the installer and the roadmap
    no longer name a `director-layer` change; "skill and agent" is now "skill", because the design ships no agent file
    (decision 2). Entry 20 lapses. No roadmap edit.

Product, specs draft, round 0.

27. **[blocks this change; Architect to settle in design, not the owner]** A lead that writes `waiting` then ends (design
    decision 4: "before ending") has a gone process and a status that is not archived, so decision 6's last rule shows it
    as "unfinished, environment dead", which is wrong: it is waiting on the owner. Specs follow decision 6 as written, and
    cover only `unfinished` with a reason. Suggest: process gone and status `waiting` shows `waiting` (not dead).
    **Architect, design revise, round 3: resolved.** Decision 6's order now has three gone-process rules: status
    `waiting` shows **waiting** with what it waits on; `unfinished` with a reason shows that reason; anything else
    (`running`, no file, no reason) shows **unfinished, environment dead**. Spec `director-launch` follows (the status
    requirement's order, and a new scenario "Gone while waiting on the owner").
28. **[assumed]** Specs say "per launched session" for the allow-list (entry 22) and a spend cap of $15 as the design sets;
    the specs do not list the commands, the design's constant does.
29. **[assumed]** "A session that exited 0 with refusals is not counted clean" comes from honest-run-results; decision 6 only
    says refusals are counted and shown. The specs state both.
30. **[assumed]** Stall is 60 minutes and the spend cap is $15, as constants in the design; the specs name them, so a
    changed constant is a spec edit as well.
31. **[non-issue]** No modified capabilities: `lead-run-rules` and `session-usage` are untouched (entry 15, 18). The slice
    is `[manual: owner]` in `director-launch`; the SQE maps it in the test plan.

Architect, specs review, round 3. Blockers and high only.

32. **[non-issue]** Specs are behaviour, testable and match the design after entry 27. No blockers, no high findings.
    Noted for the tasks: "A command outside the list" and "A project that lets its lead do more" are behaviour of
    `claude`; the stand-in tests assert the arguments (allow-list, `dontAsk`), and the behaviour is shown only by the
    slice. The tasks say so; the SQE confirms.

SQE, test plan, round 4. Blockers and high only.

33. **[high; triaged: Engineer, task 1.2 wording, applied]** Two ways a test could touch the real machine. (a) Fixture
    "first on `PATH`": if it lost its exec bit, `spawn('claude')` falls through to a real `claude` on the developer's
    machine. Tests must set `PATH` to the fixture folder and node's folder only, and assert `claude` resolves to the
    fixture. (b) The script finds `<root>` three folders up from itself: run from `layers/director/`, its runtime data
    would land inside the shipped layer. Tests must copy the script into a temp root's `.claude/team/` and run that
    copy. Task 1.2 now says both.
34. **[high; settled: Architect, accepted, applied]** "A machine with no process table" cannot be shown
    on Linux unless the check can be pointed at a missing `/proc`. A flag or environment variable would be a new input
    to a security-reviewed script. Suggest: `director.mjs` exports its check as a function with the proc folder as a
    parameter (a default of `/proc`, never read from the command line or the environment), run only when the file is
    the entry point, and the test imports it. Without this the scenario is unverified here. Task 1.7 is waiting on it.
    Resolution: accepted as suggested. Decision 5 and task 1.7 now say it; the proc folder is a function parameter
    only, so the script gains no flag or environment input.
35. **[high; triaged: Engineer, task 1.7 and 2.2 wording, applied]** Task 1.7 covers three kill cases; "nothing is ended
    unless the cmdline holds the recorded session" also needs: another live stand-in with a different session id (so
    the uuid is compared, not the program), the uuid present but not after `--session-id`, and an unrecorded stand-in
    left alive when another is ended (no name or pattern). Task 2.2's reinstall must run with and without `director`
    (spec "A reinstall"). Both added as wording; the test plan lists them.

Group 1 reviews, round 6 (PR #38; the reviewers did not edit files, the lead records them):

36. **[Security; none]** No critical or high findings: input reaches the arguments only checked, no shell, no escape
    from the worktree root, writes only under `.claude/director/`, ends a process only after the pid-session check.
    Note, not a finding: `ALLOW` has `Write` and `Edit` with no path scope; under `dontAsk` a misled lead might write
    outside the worktree. Triage: **defer to roadmap** (owner): checked in the slice (group 4), then a path-scoped
    list if it can.
37. **[SQE mutation run and Engineer review, high; blocks the group]** Five mutations of six were caught. The
    survivor: with the root-containment check (`dirname(real) !== base`) removed, all 46 tests pass, because test 13's
    link target is named `outside`, so the basename check alone refuses it. The code is right; the test does not prove
    it. Fix: link `worktrees/x` to an outside folder named `x` holding a `.git` file; add `worktrees/x` linked to
    `worktrees/y`.
38. **[Engineer, medium]** `status` prints `step`, `waiting_on` and `reason` from a lead-written file raw: strip control
    characters and cut each to one line, with a test. Applied in the fix round.
39. **[Engineer, medium]** The live-process `status` tests (running, waiting alive, last moved) lack `skip: !PROC`.
    Applied in the fix round.
40. **[Engineer, medium]** The launch refusal when the pid check cannot be made and a session is recorded is untested
    and its message does not say how to clear the record: add a test and the clearing step to the message; the
    Architect names the refusal and the worktree-name rule (`basename(real) === change`) in the design at pre-archive.
41. **[Engineer, low]** The fixture's line 13 is 124 characters. Applied in the fix round. Other low notes (the
    detached test leans on the source check; a live lead whose file says `unfinished` shows `running`) are non-issues.
42. **[Round 7 confirmations]** Security: no critical or high findings in 3d4da53 (`oneLine` only cleans printed text;
    `launchRefusal` unchanged in substance). Engineer: findings 1 to 4 and the fixture line confirmed fixed; the lead
    re-ran the containment mutation on a copy and test 13 now fails (49 of 50). Two new test titles over 120
    characters: the lead shortened them (small fix).
43. **[Group 2 reviews, round 8, PR #39; the lead records them]** Security: no critical or high findings (the refusal
    runs in `parseArgs` before any write; a reinstall removes only old-manifest paths, and the empty-folder prune
    never reaches `.claude/director/`; no new subprocess). Engineer: no blockers or high findings; every director-layer
    scenario has a test; the placeholder skill is 3 lines; no `check.mjs` or manifest-format change.
44. **[Group 3 review, round 9, PR #40; Engineer; no blockers or high]** Medium: the skill left out two states `status`
    shows (`archived, already ended`, `archived, not checked`) and copied the cap and stall numbers from the code;
    low: two refusals (bad tier, cannot check) and "last moved" before the first write. The lead fixed all four in
    the skill as a small fix (now 29 lines; with the prompt, 39 of the owner's 40). The description line's length
    follows the other skills: non-issue.

Design rework after slice run 1, round 10 (Architect):

45. **[Architect, high; blocks the change]** Slice run 1's refused status write. Likely cause: `.claude/` is a
    protected path in Claude Code. Writes there are denied in `dontAsk` before allow rules are read, and `--add-dir`
    grants no exception; only `.claude/worktrees/` is exempt, which is why the lead's cwd works (docs: permission
    modes, "Protected paths"; permissions, "Allow a file tool outside the working directories"). Triage: **fix in this
    change**. The runtime data moves to `<root>/.director/` (design "Fix after slice run 1"; tasks group 5, Security
    reviews). Inputs, `ALLOW`, mode, cap, installer, skill and profile exception are unchanged, so it is within the
    owner's decisions and nothing is escalated. Rejected: a path-scoped allow rule (the docs say rules do not open
    protected paths), and the status file in the worktree (lost when the worktree is removed). Before building, the
    lead runs the experiment in the design: E1 (the new folder) and E2 (a write inside a real worktree, which run 1
    never made) must both show no `permission_denials`; E3 (the rejected rule) is optional. Side effect for finding
    36: protected paths mean a launched lead also cannot write `.claude/` or `.git/` inside its worktree, so a change
    to a project's installed team or Claude settings cannot run headless. This is not R42's slice; **defer to roadmap**
    (R43, or a backlog line), with a line in the skill when it is next edited.
46. **[Group 5 reviews, round 11, PR #42; the lead records them]** Security: no critical or high findings; a symlink
    planted at `<root>/.director` would be followed, as one at the old path would have been, and planting it needs
    write access to the project root; `.director/` lacks the `.claude/` write guard, so a run record could be
    tampered with, but a kill still needs the pid-session check. Triage: **non-issue** for this change; it joins
    entry 36's deferred path-scoping. Engineer: no blockers or high; no `.claude/director` left in code, tests,
    README, specs or test plan; the new test fails if the old path returns.

47. **[Architect, high; triaged: Engineer, tasks group 6, design "Fix after slice run 3"; in scope]** Slice run 3's
    refused `git checkout -b` (and run 2's `ls` read as a ban on Bash). Added to `ALLOW`: `git checkout -b`,
    `git fetch`, `git pull --ff-only`, `git mv`, `git rm`; left out: bare `git checkout`, `restore`, `rebase`, `stash`,
    `reset`, `clean`, `gh pr merge`. One sentence in the prompt line, still 10 lines. Within the owner's decisions (no
    new input, no permission skip). Security to weigh, not fixed here: prefix rules also admit `push --force` and
    `branch -D`; a deny rule would be a new argument.
48. **[Group 6 reviews, round 13, PR #44; the lead records them]** Engineer: no blockers or high; only `ALLOW` and one
    prompt line changed; the new tests check the five rules and the excluded ones; the design's re-wrapped `ALLOW`
    line was over 120 characters (the lead re-wrapped it). Security: the five new rules, no critical or high.
    **High, on the existing `Bash(git push:*)` (group 1):** a misled headless lead could run `git push --force`,
    `-f`, `origin +main` or `origin :main` and overwrite or delete a remote branch. Fix: a fixed deny list passed with
    `--disallowedTools` (constants, no new input; deny wins over allow and project settings), patterns tested on a
    launched session first; branch protection on the remote stays the real bound. Owner decision 6. Triage: **fix in
    this change**, group 7, before slice run 4.
49. **[Architect, design revise, round 14; triage: Engineer, group 7; in scope]** Entry 48's design. Deny list: the
    experiment's seven rules, one argument each. `branch -D` and `branch -f` **not added** (local, disposable worktree,
    reflog, untried patterns; reconsider if a run loses work). Colon form: (a) narrowing the push rule **cannot be done**
    (a prefix admits extra arguments such as ` :main`); **(b) recommended**: known risk bounded by branch protection, one
    skill line for the owner to confirm it. Same bound covers `origin <branch>:main`, `--mirror` and `--prune`
    (untried). **[assumed]** the owner's yes to (b): it adds no lead permission and is one skill line, so not escalated;
    say so if you want the choice put to the owner. Nothing escalated.
50. **[Group 7 reviews, round 15, PR #45; the lead records them]** Engineer: no blockers or high. Security: the deny
    list is placed and passed correctly; **high:** force forms the experiment never tried may pass. Experiment 2
    confirmed it. Owner decision 7: keep the list as a partial guard and require branch protection on all branches.
    The lead reworded the skill line (still 30 lines) and corrected the design's "caught by `--force*`" claim.

Design rework for owner decisions 8 and 9, round 16 (Architect):

51. **[Architect; triaged: Engineer, tasks group 8, design "Permission modes"; in scope]** A `mode` input from
    `default`, `allow-all`, `manual`. `default` keeps today's exact list. `allow-all` swaps `ALLOW` for `Read Edit Write
    Glob Grep Skill Agent Bash` and keeps `DENY` and `dontAsk`. `manual` spawns `gnome-terminal --working-directory <wt>
    -- claude <prompt> --model --session-id --permission-mode manual --allowedTools ALLOW --disallowedTools DENY
    --add-dir`, with no shell. The lead learns its mode from one constant prompt line, and the `default` line names
    `git switch`. The prompt stays 10 lines (two old lines merged), the skill 30. Nothing escalated.
52. **[Architect, high; triaged: in scope, design "Manual mode"]** The task assumed the manual pid is the terminal's
    child. It is not: `gnome-terminal` is a D-Bus client, and the command runs under `gnome-terminal-server` (this
    session's own process tree shows it), so the spawned pid is neither the lead nor its parent. Smallest honest form:
    find the pid by the exact `--session-id <uuid>`, among the user's own processes, with no `--` before it. Record it
    only if exactly one matches, and keep the unchanged `checkPid` before any kill. Otherwise record nothing and end
    nothing. Rejected: the client pid, the terminal's `children`, and a pid-writing wrapper (needs a shell).
53. **[assumed; owner to confirm, not escalated]** `manual` has **no spend cap**: `--max-budget-usd` works only with
    `--print`. It follows from decision 8 (an ordinary interactive session) but departs from decision 5's $15 per
    launch. The skill says "no cap"; the owner watches the window. Say so if you want `manual` refused instead.
54. **[Security to weigh; owner's risk under decision 8; not blocking]** `allow-all` lets a lead get round `DENY`
    (`bash -c`, git aliases, `env`), reach the network, write outside the project, and use `gh` with the owner's token.
    With an admin token, `gh api` can turn off the branch protection that decision 7 relies on. In slice run 6, a real
    `gh` reached by its full path is the one way out of the scratch setup. Triage: **record**; Security reviews group
    8; a guard beyond the owner's preset would be a new decision, so it is not designed here.
55. **[assumed; the slice checks]** Two CLI facts from `claude --help` only, never run: `--permission-mode manual` is
    the asking mode, and an interactive `claude` takes the prompt as its first positional argument. Also unverified:
    whether gnome-terminal passes `PATH` to the new tab so `claude` resolves. Run 6 uses `allow-all`, so `manual` stays
    unverified until the owner opens one.
56. **[Group 8 reviews, round 17, PR #46; the lead records them]** Security: no critical or high findings (the mode
    only picks constants and is checked before any write or start; both spawns have no shell and fixed vectors;
    `findSession` is uid-checked, needs the exact session id after `--session-id` and exactly one match; nothing is
    ended without `checkPid`; the profile line matches the code). `--permission-mode manual` is a valid choice
    (`claude --help`). Engineer: no blockers or high; tests 77 of 77; stand-in processes 0 before and after both runs.
    Low: the skill's description said "with no window" (the lead fixed it); a `manual` record whose pid matches two
    processes does not block a relaunch (as designed: nothing guessed). The lead also ended 33 stand-in processes left
    by the group 5 test runs (by pid; the current suite leaks none).

57. **[Architect, pre-archive review, round 18; no blockers or high]** Checked against README, PRINCIPLES, VISION (S9),
    ROADMAP, the profile, both idea docs and CHANGELOG. Docs-only gaps fixed in the archive pull request: CHANGELOG entry
    (opt-in layer, profile change none unless used); README "Adding the director layer" says the deny list is partial
    and the remote needs branch protection (the skill already did); `director-role.md` gets a status line. No gap needs
    code. Principle 9 holds: 40 net lines in the opt-in layer with the owner's yes (decision 4), 0 in planning and
    delivery. Principle 5 holds: no permission skip, no credential handled; `allow-all` and the owner's `gh` token is
    the owner's recorded risk (decision 10). Hard stops: the profile's exception matches the shipped modes. Left
    open, none blocking, all **defer to roadmap** (owner: team): path-scoped writes (entry 36); a launched lead cannot
    write `.claude/` or `.git/` in its worktree (entry 45); the unblockable push forms (`git push origin :branch`,
    `--force-with-lease`, `-fu`) with branch protection the only bound; leads learn the allow-list only by refusals
    (run 5); the unseen states (stall, spend cap, SIGTERM at archive, `manual` mode, gnome-terminal `PATH`, entry 55).
    **Knowledge to promote:** proposed to the owner, not written: start a knowledge page, "what a headless Claude Code
    lead can and cannot do" (protected paths `.claude/` and `.git/` refuse writes under `dontAsk` even with `--add-dir`;
    agents are bound by the session's allow-list; refusals read from `permission_denials` not exit code; `--max-budget-usd`
    counts agents' spend and works only with `-p`; deny rules cannot match a colon form and miss force variants; the
    session's JSON cost equals `usage.mjs`'s), each linked to Slice runs 1 to 7 and the two deny experiments.

## Lead notes

- Started 2026-12-23 at the owner's word, run unattended overnight ("Recommended and don't wait for me. I'm going to
  bed"), in the same long session as R41, R30 and R29, with the main session on Opus: two deviations from the
  profile's "Main session" rule. Provisional decisions go to `docs/process/owner-queue.md`; an escalation trigger
  stops the run for the owner.
- Complexity (from the drafted proposal): **Complex**: it may change what the installer writes, may add a script that
  starts processes, and has real open questions (Q1, Q2). Architect on Opus for the first review and design. Product
  has no shell: the lead committed its proposal and notes as written.

- Slice run sheet: scratch project built 2026-12-23 (task 4); the owner runs it, after merge. Scratch folder
  `S=/tmp/claude-1000/-home-jlevsen-projects-agent-team/023daa38-db6b-4b8c-b94c-0d8f4990e060/scratchpad/r42-slice`
  (outside every repository; delete it after). Project `$S/proj`, `origin` the bare `$S/origin.git`, change
  `contributing-line` (worktree `$S/proj/.claude/worktrees/contributing-line`, branch `change/contributing-line`), item S1
  in `ROADMAP.md`. Throwaway `gh` at `$S/bin/gh` logs to `$S/gh.log`, answers `pr create`, `pr view`, `pr checks` as
  passing, and merges with `git` into the bare repository; `gh pr merge` is allowed in the project's
  `.claude/settings.local.json`. No credentials, no real remote, no network `gh`. Needs Claude Code logged in as usual.
  1. **Launch** (one terminal; the launcher returns at once):
     `export S=<the path above>; export PATH=$S/bin:$PATH; cd $S/proj; node .claude/team/director.mjs launch contributing-line sonnet`
     Record the printed session id and pid. Cap is $15 for the session; stop earlier by hand if the spend looks wrong
     (`kill <recorded pid>` only, never by name).
  2. **Watch** (second terminal, same `export`/`cd`): `node .claude/team/director.mjs status`, every few minutes. Note each
     row's state, step and last moved; expect `running` with step names changing, then `archived, ended` after the
     archive merge. Also `cat $S/proj/.claude/director/status/contributing-line.json` and `cat $S/gh.log`.
  3. **Usage:** from the worktree (the script reads records by the folder it runs in, and the lead ran there):
     `cd $S/proj/.claude/worktrees/contributing-line; node .claude/skills/team-usage/usage.mjs <session id>`
     (`status` also prints cost from the result JSON).
  4. **End at archive:** nothing to run: `status` ends the session itself once the file says `archived` and the pid is
     still that session. Run `status` again and expect `already ended`.
  5. **Read back and record in the notes, each marked seen, not seen, or unverified (never "passing"):**
     - the result JSON, `$S/proj/.claude/director/results/<session id>.json`: `total_cost_usd`, `permission_denials`,
       `terminal_reason` (or `subtype`), `is_error`, `usage` and its four token fields: are these the names `status`
       reads (the stand-in's output came from the spike)?
     - cost: the JSON's `total_cost_usd` against `usage.mjs`'s total for the session id (tokens; dollars only if the
       session's cost-state was written); whether `--max-budget-usd` counted the subagents' spend (the lead's agents: is
       their usage in the JSON total?).
     - the real `claude` accepted the fixed argument list (no error in `results/<id>.err`, session started).
     - **A command outside the list** and **A project that lets its lead do more:** each refusal in
       `permission_denials` (the exact command), whether any prompt appeared or the run hung, and whether `gh pr merge`
       ran under `dontAsk` (a line in `gh.log`); if the lead never tries a command outside the list, say unverified.
     - the five lead-status behaviours, read from the status file and `status`: moved to a new step; stopped (with a
       reason); escalated (state `waiting`, notes written first; likely never reached, then unverified); unfinished
       (with a reason); archived (only after the archive merge). Whether it ran one command per call, never chained.
     - the lead outlived the launcher (still running after the launch command returned, `ps -p <pid>`), and the end at
       archive (SIGTERM from `status`) ended it: `ps -p <pid>` gone and the row `archived, ended`.
     - the whole step: did a headless lead get through a step (nested worktrees, missing commands)? Elapsed time, and
       the final `git log` of `$S/origin.git` main.
  6. If the run goes wrong: `kill <recorded pid>`, record what happened, leave the folder for the notes.

- Slice run 1 (2026-12-23 07:01, at the owner's word "You run it now"; the lead launched it from this session): session
  `54c6c6d2-5cf9-4a43-a7cd-9253ad35b8b8`, pid 1414342, Sonnet, cap $15. Read back:
  - **Seen:** the real `claude` accepted the fixed argument list (empty `.err`, session started); the lead outlived the
    launcher (alive after `launch` returned); the result JSON has the fields `status` reads (`subtype: success`,
    `is_error`, `terminal_reason: completed`, `total_cost_usd` 0.168, `usage` with the four token fields,
    `permission_denials`, `modelUsage` naming `claude-sonnet-5-5`); `status` read it: "unfinished, environment dead",
    cost $0.17, "refusals: 1 (not clean)"; the run never hung under `dontAsk`; the lead did not route around the
    refusal and said why it stopped (Honest results).
  - **Defect (blocks the change):** the lead's first act, a `Write` of the status file
    `.claude/director/status/contributing-line.json`, was refused in `dontAsk` ("Permission to use Write has been
    denied because Claude Code is running in don't ask mode"), though `Write` is in `ALLOW` and the folder is passed
    with `--add-dir`. With no status file, every run shows "environment dead" and no step. 17 turns, 21 s; the lead
    created the change folder and stopped before the proposal. Cause not yet known: the path is under `.claude/`, or
    `--add-dir` does not grant writes under `dontAsk`.
  - **Not reached, unverified:** the whole step, `gh pr merge` under `dontAsk`, a command outside the list, the five
    lead-status behaviours, the end at archive by SIGTERM, `--max-budget-usd` counting subagents (no agent was
    called), cost against `usage.mjs`.
  - Scope question (lead): this change needs it, so it becomes new tasks and the cycle repeats from design.
- Fix experiment (design "Fix after slice run 1"), run by the lead 2026-12-23 on Haiku, about $0.01 in all: **E1**
  (`<root>/.director/status/`) written, `permission_denials` `[]`; **E2** (a file inside the worktree) written, `[]`;
  **E3** (`.claude/director/status/` with the path-scoped `Write(...)` rule) refused. The cause is the protected
  `.claude/` path; the `.director/` fix is confirmed. Group 5 may start.

- Slice run 2 (07:12, after group 5; session `63b33e40...`): the lead wrote its status file at each step (the
  `.director/` fix works); it stopped before the proposal on a real escalation (the scratch roadmap had one ready item;
  the core asks for three) and `status` showed **waiting** with the question; $0.18. It also took one refused `ls`
  (not in `ALLOW`) to mean all Bash was denied. Owner: fix the scratch roadmap and relaunch.
- Slice run 3 (07:20, session `740ff25b...`, 9 min, $0.89): the lead cleared the escalation from the notes and ran the
  whole planning flow headless: five agent runs (Product 2, Architect 2, SQE 1), six artifacts committed, two review
  rounds, a status write at every step; `status` summed two sessions ($1.08). It stopped at apply: `git checkout -b`
  is not in `ALLOW`, and the Engineer agent was refused too (agents are bound by the session's list, as designed). The
  lead marked it unfinished and said what it needed; refusals 4 (also a chained `cd ... && cat`). Not yet shown: push,
  `gh pr merge` under the project's settings, archive and the end of the session, `--max-budget-usd` and agents.
  Owner: "Fix the list, run 4".

- Deny-pattern experiment (lead, 2026-12-23, Haiku, about $0.04; scratch repository with a local bare origin; each
  session allowed `Bash(git push:*)` and denied the list under test with `--disallowedTools`, one rule an argument):
  **refused:** `git push --force origin main`, `git push origin --force main`, `git push origin +main`,
  `git push origin --delete tmp2`, `git push -f origin main` (rules `Bash(git push --force:*)`, `Bash(git push -f:*)`,
  `Bash(git push --delete:*)`, `Bash(git push * --force*)`, `Bash(git push * -f*)`, `Bash(git push * +*)`,
  `Bash(git push * --delete*)`); **allowed, as wanted:** `git push origin main`, `git push origin main:tmp3`.
  **Not blockable:** `git push origin :tmp` (deletes the remote branch) passed every rule tried:
  `Bash(git push * :*)`, `Bash(git push *:*)` and even `Bash(git push origin :*)`; a colon inside a rule's command
  seems not to work. The remote branch was really deleted (scratch only). So the deny list covers six of seven
  forms; the colon form needs another bound (branch protection on the remote, or a narrower push allow rule).
- Deny-pattern experiment 2 (lead, after Security's round 15 finding; Haiku, a few cents): with the seven `DENY` rules,
  and again with three more (`Bash(git push --force*:*)`, `Bash(git push -*f*:*)`, `Bash(git push * -*f*)`), these
  were **allowed** (the push ran and failed only on a missing local branch): `--force-with-lease`,
  `--force-if-includes`, `-fu`, `-uf`. Plain `-u` pushes stayed allowed. No rule set tried covers every force form.

- Slice run 4 (08:01, after groups 6 and 7; session `3004f058...`, $0.42): the lead built task group 1 headless: an
  Engineer and an SQE agent ran, the lead created a branch, pushed, opened a pull request, saw checks pass and merged
  (`gh pr merge` ran under `dontAsk` through the project's own settings). It stopped because the `gh` stand-in merged
  into `main`, not the pull request's base (a fixture fault), and it could not verify the target (`git ls-remote` not
  allowed; it did not try the allowed `git fetch`). The lead fixed the stand-in and repaired the scratch remote.
- Slice run 5 (08:25, session `0a962ff1...`, $0.17): the lead verified the merge with `git fetch`, then stopped: its
  `git checkout change/contributing-line` was refused, and it did not know `git switch` is allowed. Finding: launched
  leads learn the allow-list only by refusals. Owner, asked how to move faster: three permission presets (owner
  decisions 8 and 9).

- Slice run 6 (08:48, `allow-all`, session `0d72b97d...`, $0.30, no refusals; the real `gh` unauthenticated: its config
  folder empty, no token variable, the stand-in first on `PATH`): the lead synced its worktree, ran the Architect's
  pre-archive review (no blockers) and stopped before the archive on a real escalation (two ready items once S1 is
  done). `status` showed **waiting**, mode `allow-all`, cost summed over five sessions. Owner: accept two.
- Slice run 7 (08:51, `allow-all`, session `f03cb799...`, $0.39): the lead ticked S1, recorded usage, ran
  `openspec archive`, the final-check agent, and opened and merged the archive pull request, verified on the remote;
  status file `archived`. The lead exited by itself, so `status` showed **archived, already ended** and ended
  nothing (the SIGTERM path at archive was not needed; the R41 spike showed a recorded-pid kill on a real `claude`).
  The result JSON's `total_cost_usd` ($0.39) equals `usage.mjs`'s recorded cost for the session, which includes the
  final-check agent: the session's cost counts its agents' spend.
- **Run sheet read back:** seen: fixed arguments accepted; lead outlives launcher; status file at every step; the
  states running, waiting, unfinished (with reason) and archived; refusals counted; cost summed over sessions; a whole
  change headless (planning, build, push, pull request, merge, archive); `gh pr merge` under the project's settings;
  JSON fields as read; cost agrees with the usage reader. Not seen: a stall (no run went silent an hour); the
  `unfinished: spend cap` state (no run neared $15); SIGTERM at archive (leads exit by themselves); `manual` mode
  (never launched). Slice total: about $2.52 over seven runs (run 1, $0.17, outside the summed record).
- Task 7.4 (done late, after slice run 7: a lead slip, it was due before run 4): the launcher's real argument list,
  captured from `launch chk sonnet` with an argv-recording stand-in (24 arguments, `--disallowedTools` present), was
  replayed against a real `claude` with only the prompt, session id and model (Haiku) swapped: `git push --force
  origin change/chk` **refused**, `git push origin change/chk` **allowed**. About $0.002.
- Pre-archive (round 18, Architect): no blockers; changelog entry, a README line and an idea-doc status line added.
  Owner approved the roadmap edits as listed: R42 `done` and reworded to what shipped; R43 and R45 `next`; a new later
  row R48 "Director hardening"; "Before R42" closed; two lines added to "Open for the owner" (branch protection on all
  branches before launching; `allow-all` and `manual` as accepted risks). The owner also approved the repository's first
  knowledge page, `docs/knowledge/headless-claude-lead.md`, written by the Architect from these notes. The states the
  slice did not reach (manual, stall) go to the owner queue.
- Skipped: phase flow step 8's living test plan (none in this repository); nothing to promote but the knowledge page.
- Merges: PR #37 (planning), #38 (group 1), #39 (group 2), #40 (group 3), #41 (group 4), #42 (group 5, the `.director/`
  fix), #44 (group 6, the allow-list), #45 (group 7, the deny list), #46 (group 8, the modes); each after CI `checks`
  passed and the reviews left no blocker. The lead made small fixes in #38, #40, #44, #45 and #46, each noted above.

- Archive links repointed (each `../../../docs/planning/...` to `../../../../docs/planning/...`):
  `design.md` and `proposal.md`: `../../../docs/planning/2026-12-22-spike-director-launch.md#findings`;
  `review-notes.md`: `../../../docs/planning/2026-12-22-place-director-visionary.md`. None left unresolved. The
  knowledge page's link was pointed at the archived notes.

Usage: missing: the main session ran in another project's session folder, so `team-usage` cannot read it; agents'
completion notices give, in thousands of tokens: Product 107 (Sonnet); Architect 276 on Opus (first review, design,
two design reworks) and 176 on Sonnet plus the knowledge page; SQE 64; Engineer 430 building (nine groups and fixes)
and 248 reviewing; Security 146; about 1.45M in all. Launched sessions in the slice cost about $2.52 over seven runs,
and the experiments about $0.05, from their result JSON. Cost of the agents not captured. No cost budget is set.

- Final check: round 19, Architect; no blockers. Three spec Purposes written; the trials entry's rounds set to 19.
- Final check: the M5 exit test asks for a deliberately stalled change flagged (R42), but the stall state was not seen
  in any run, and R48 (outside the milestone) is where it is checked. Before M5 is called done, either move the stall
  check into R43 or R45's slice, or let the owner say R48's stall check counts toward the exit test. Needs the owner.
- Final check: the trials entry says "eight groups after the first four" while the Engineer's note says nine groups;
  the count was left as written (not a doc contradiction, a counting convention).

## Owner decisions

1. (2026-12-23, Q1) The Director ships as a new `director` layer, not repository-only: the owner's yes to changing what
   the installer writes (the installer learns the `director` layer name).
2. (2026-12-23, Q2) The launcher is a script: Node spawn, no shell, fixed arguments, checked inputs (change name naming
   an existing worktree, a tier from the profile, a generated session id), the prompt, allow-list, `dontAsk` mode and
   spend cap fixed in it, and a kill only after checking the pid is still its session. Accepted as a named exception
   to the hard stop.
3. (2026-12-23, on 1 and 2 together) The exception covers the shipped launcher in `layers/director/`: it joins the
   profile's production-code list and Security reviews every change to it.
4. (2026-12-23, entry 25) Yes to up to 40 net lines in the opt-in `director` layer's skill and launch prompt (0 in
   planning and delivery).
5. (2026-12-23, decision 3) Spend cap $15 per launch, with the question "how does the change continue?". The lead's
   answer, from the design: a capped lead stops and `status` shows "unfinished: spend cap"; nothing is lost, since the
   change's state is in its notes, branches and pull requests; a relaunch starts a new session that runs the change from
   where its notes stand, and the change's cost is the sum over its sessions. The Director does not relaunch on its own:
   the owner decides, so the cap still stops a runaway. An automatic relaunch is not in R42.

6. (2026-12-23, entry 48) Yes to a fixed deny list passed with `--disallowedTools`, added before slice run 4: one more
   fixed argument in the launcher, which narrows what a lead may run.

7. (2026-12-23, entry 50) Keep the deny list as a partial guard; before launching, the owner confirms the remote
   protects all branches from forced and delete pushes; the skill says so.

8. (2026-12-23, after slice run 5) The launcher takes a permission preset from a fixed list: `default` (today's
   allow-list and deny list), `allow-all` (a broad Bash allow plus the deny list, under `dontAsk`; no permission skip),
   and `manual` (the lead opens in a visible terminal as an ordinary interactive session; the owner approves prompts).
   A new launcher input from a fixed list; `allow-all` widens what a lead may run. The profile's exception gains it.
9. (2026-12-23) Build the presets, then finish the slice with `allow-all` (run 6).

10. (2026-12-23, entries 53 and 54) Accepted: `manual` has no spend cap (the cap works only with `-p`; the owner
    watches the window), and `allow-all` trusts the lead with every shell command, the owner's real `gh` token
    included, and does not stop a determined way round `DENY`; the skill says so. Slice run 6 runs with the real `gh`
    unauthenticated.

Rounds: 19
