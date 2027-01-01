# Delivery

The delivery layer runs an OpenSpec change from proposal to archive. It requires the planning layer: read it with
`README.md` and `planning.md` beside this file.

## Notes in a change

A change logs its questions to its own notes file, `review-notes.md` in the change folder. `team-lead`, in the main
session, applies the triage and the round cap from the README's questions section.

A phase ends when no blockers remain.

Project docs change **at archive**, in one pull request, from what the change decided, not mid-change. A change that needs a
project doc changed earlier records it in `review-notes.md`.

## Doc roles

These add to the README's doc roles.

| Role | Holds | Owner |
|------|-------|-------|
| security | Security guidelines and review checklist | Security |
| test-plan | The living test plan | SQE |
| device-testing | How the app is run on emulators and devices, and what runs where | SQE |
| help | User-facing help | SQE (none until there is a product) |

## Roles (version 0)

The roles in a change, and what each writes and reviews.

| Role | Skill | Writes | Reviews |
|------|-------|--------|---------|
| Product | `team-product` | proposal, the user-facing parts of specs | screens |
| Architect | `team-architect` | design, tasks; the pre-archive review | proposal, specs |
| Engineer | `team-engineer` | the design's engineering notes; code and tests for its task groups | another engineer's task group |
| Data engineer | `team-data` | the design's data notes; schemas, mappings and migrations | any change to stored data |
| Backend engineer | `team-backend` | the design's backend notes; server code | what the server will depend on |
| SQE | `team-sqe` | the test-plan delta; the living test plan and help at archive | tasks (every scenario has a task) |
| Security | `team-security` | critical and high findings only | production pull requests |

Profiles may add engineer disciplines (`team-engineer` plus a discipline section in the profile) when a project
needs them.

## Phase flow

1. **Proposal.** Product drafts, naming the roadmap item it delivers and the strategy points it serves; Architect
   reviews.
2. **Design.** Architect writes; each engineering role the profile enables adds its notes under `## Engineering
   notes` when the change touches its area. Design comes first because it settles what is possible.
3. **Specs.** Product writes requirements; Architect checks they are testable and describe behaviour, not the solution.
4. **Test plan.** SQE writes the delta.
5. **Tasks.** Architect writes, tagging each group `[agent: team-<role>]`; SQE checks every test-plan scenario
   has a task.
6. **Apply.** One branch and pull request per task group (a docs-only change may batch them), by the tagged role; another role reviews, and Security
   too on a production pull request, as the profile defines it. A pull request with a screen gets a UI review: SQE captures it,
   and Product checks it against the ux doc.
7. **Pre-archive review.** Architect, in review mode, checks the change against every project doc. A docs-only gap
   is fixed. A gap that needs code gets the scope question: if this change needs it, it becomes new tasks and the cycle
   repeats; if not, it goes to the roadmap.
   It writes the **Knowledge to promote** items in `review-notes.md` to the knowledge pages and the architecture doc, as
   the README says. It adds design decisions that still shape the system to the architecture doc, a line and a link, and
   corrects or removes lines the change made untrue. With nothing to promote, it writes `none: <why>` under that heading.
   It does check (c) on each page and the architecture doc it edits, states in the notes the lines added and removed in
   each, and says why where one grew by more than 10.
8. **Test plan and findings.** SQE promotes the marked entries to the living test plan and updates help. The pre-archive
   review lists roadmap edits; Product joins only when vision or strategy may change. The human decides.
9. **Archive.** `openspec archive` moves the folder one level deeper; repoint its links. If the profile names a command for it,
   run that and nothing else. If not, in each markdown file of the folder, subfolders too, take each link or image target, and
   each `[label]: target` line, that starts with `../`. Skip web addresses, `#` anchors, absolute paths, `mailto:` and anything
   in a code span or fenced block (a target after a label's code span counts). Check the path alone, not `#anchor` or title. If
   it exists from the new place, leave it; if not, but it exists with one more `../` in front, add that (anchor and title stay);
   otherwise leave it. Leave a target unreadable as a path (angle brackets, escapes). Repoint, then list under Lead notes in
   `review-notes.md`, in code spans, each link changed (old and new) and each left unresolved. Write no script.
   Either way, repoint links to the moved folder from other docs too (`git grep` its name).
   Before archiving, record the usage line in `review-notes.md`; when the profile names a trials log, put the retro entry
   naming the change in it, in the archive pull request. The gate fails the pull request without them.
10. **Final check.** After every other edit in the archive pull request, a fresh Architect agent checks the docs as a
    whole and gives each new spec its Purpose.
    A spike's findings, a process pull request and any pull request that rewrites a doc in the doc map get the same check, limited to what they touch and the docs that repeat it.
11. **Retro.** `team-lead` drafts it from data: tokens, rounds, review notes, timings, and each agent's closing line. The
    human decides up to three changes. Each design names, per file, the lines added and cut in skills and core files;
    over 10 net lines per change needs the owner's yes. A rule that no longer earns its place is deleted.
    For a change that alters how work is run, it also records the old figures as a baseline, when to judge the change,
    the figure that reopens the decision, and an escapes line (defects found later that a dropped or moved check would
    have caught); each later retro repeats that line until the judging point.

**A small change** (one capability, no change to stored data or a server) runs in fewer agent runs, with the same
reviews: Product's proposal; one Architect run reviews it and writes the design; Product's specs; one Architect run
reviews them and writes the tasks from the specs; one SQE run writes the test-plan delta and checks the tasks against it.

## Slow checks

A check is `gate` (it runs in the change and blocks the merge) unless the owner marks it `after-merge` in the profile,
with a cap in minutes. Use a cheaper scoped run if one covers the work. Whoever starts a run estimates it first (last
measured run, or say how). One over the profile's long-run limit, else 30 minutes, moves after merge, even in a `gate`
check, unless the owner, shown the estimate, says yes to it in the change (a handoff's "full run" is not that yes); the
lead records each estimate and choice. What only a moved run verifies is unverified at merge, never passing; a screen
only it can capture is reviewed from its captures, pending at merge.

At a change's last code merge, the lead writes `<date>-after-merge-<change>.md` in the planning-notes folder (commit,
runs, caps; the owner gives a missing cap) and starts `team-sqe` in the background on that commit, in its own worktree;
no one waits. The run follows the failure protocol and ends its report, not the file, passed, findings or unfinished
(never a pass: cap reached, could not run, manual step); each finding: failing check, class, rerun, at most ten log
lines, no secret or personal data. The lead copies the result into the file when the run ends and acts on it then or at
its next run; one with no result is unfinished: restart it once, then tell the owner. A machine failure stays in the
file; record each new flow or app finding once in the profile's place, else the issue tracker, else the file, and commit
it. A flow fault is ordinary work, no roadmap row. The Architect judges an app finding (real or not, severity, area); if
real, Product proposes a row, a fix in that area's next change or a decline; the owner decides, at once if it blocks
use, else at the next roadmap review.

## Shared machine

Before starting a server, an emulator or a test that writes data, take a port, device and data folder nothing else uses,
never the human's real data. If it is held, use another; if none is free, stop and report. Never take over what the
human is using. Record the pid at launch; stop only by that pid, never by name or pattern (`pkill`); never stop one you
did not start. A server or emulator left running between commands, or a run over Slow checks' long-run limit, starts
detached with a log file and a recorded pid, so the lead resumes from the pid and log if its shell is interrupted.
Specifics: the project's device-testing doc.

## Honest results

When a run's checks fail, first ask whether what they ran against is still up. If not, report the run unfinished with
no pass or fail counts, and say what stopped. Any run, an agent's or the lead's, may retry a crash once, alone; a
second crash of the same kind (same class and cause) ends it, unfinished, the kind named. Before the lead calls a run
passed or clean, it checks something the count or exit code does not come from: the output, the refusal list
(`permission_denials` in a headless session), whether the environment is up. Exit 0 or 0 failures is never enough. A
report says what was and was not checked; unfinished is never a pass. Method: the project's device-testing doc.

## Spikes

In a spike's run (`planning.md`), Security reads only code that could reach a hard stop, and raises only that.

## Chores

A chore is a docs edit that changes no installed behaviour, such as a typo, a roadmap row or a log entry. It touches no
file under `.claude/` or `openspec/`, and no code, test, config or path the profile names as source: that is a change.
The lead builds a typo or a status-doc edit; Engineer or Product, a larger edit. Another role reads the diff, except
for a status-doc edit the owner asked for or that follows a merge. The lead merges it as a change's pull request and
lists the merge. No notes file: one line in the pull request body says what and why. The next change's retro lists it.
A knowledge capture outside a change (README) is a chore the session builds; the Architect reads the diff, or Product
where the Architect made the edit.

## Handoff

The `team-lead` skill runs a change: it calls each role in turn, in the main session, because agents cannot reach the
human or each other. Its step 3 lists what the prompt holds; the mode is `draft`, `review` or `revise`. An artifact's format
comes from `openspec instructions`, or, for a role with no shell, from `openspec/schemas/<schema>/schema.yaml` and its templates.

Every agent's report ends with one line: what slowed it, or what it did twice. That line feeds the retro.

Start each change in a fresh main session: the session is re-sent on every turn, so a long one costs more than any agent.
Its tokens and cost are recorded with the change, apart from the agents', with the `team-usage` skill.

## Manual steps

Some steps need the human: signing in to a third-party account, using a physical device, a judgement only they can
make. They are planned work, not escalations.

- **Marked where they are written.** In `tasks.md` and test plans, the step ends with `[manual: <who>]` (for
  example `[manual: owner]`) and says exactly what to do and what to report back.
- **The agent stops and reports** at one, and never works around it; `team-lead` prompts the human, batching them.
