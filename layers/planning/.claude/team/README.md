# Agent team (core)

**Status: experimental, version 0.** A small framework of role agents, each backed by a skill. The human owns vision,
strategy and roadmap order; the agents do the rest and escalate what they should not decide.

**Layers:** this README and `planning.md` beside it, read together, are the planning layer (Product and the Architect with their planning modes, and the planning lead); the delivery layer requires it and adds `delivery.md` (running an OpenSpec change from proposal to archive), `team-lead`, the other roles, Product's and the Architect's change modes, and the `team-driven` schema.
Agent definitions load when a session starts, so after adding or changing one, restart the session. Keep these
files LF (`.gitattributes`), and quote any description containing a colon.

## Prerequisites

Git, Node 22 or later, and an OpenSpec project: `openspec/config.yaml`, and `@fission-ai/openspec` in `package.json` at a
version this release supports. The install checks each one before it writes anything, and says how to fix it.

## Core and profile

Everything in this framework is **core**: portable to another project, with no project names, paths or domain
rules in it. A project supplies a **profile**:

- **Where it is:** `openspec/config.yaml`'s `context` names it on a line `Team profile: <path>`.
- **What it holds:** the vision and strategy in short, the doc map (which file plays each doc role below), the enabled roles and any project
  additions per role, the escalation triggers, what counts as production code, the hard stops, the checkpoints where the human
  reviews, the token budgets for a change and a spike, the model for each role if they differ, and, for a trial, the rubric.
- **Which model:** whoever calls a role always passes a model: the tier the profile names for it, if any, otherwise
  the tier of the agent file's `model:`. Pass it as the tool you run in names it; a profile's own table overrides a row.

  | Tier | Claude Code | GitHub Copilot |
  |------|-------------|----------------|
  | Sonnet | `sonnet` | `claude-sonnet-5.5` |
  | Opus | `opus` | `claude-opus-5.5` |

Core files are `.claude/team/`, the skills `.claude/skills/team-*/`, the agents `.claude/agents/team-*.md`, and
the schema the layers sentence above names. To keep them portable, none may name the project; project knowledge
goes in the profile or the project docs. Check with a search for the project's name across those paths.

## Doc roles

The skills refer to docs by role; the profile maps each role to files.

| Role | Holds | Owner |
|------|-------|-------|
| vision | Vision and strategy | Product, with the human |
| roadmap | Milestones (goal, exit test, rows) and the ordered next-up list | Product and Architect propose; the human orders |
| principles | Rules every change keeps | The human |
| architecture | The system's shape, data and stack | Architect; engineers propose |
| branching | Branch, pull request and CI rules | Architect |
| ux | UX guidelines: principles, formats, visual tokens, accessibility floor | Product, with the human |
| planning-notes | The folder for planning runs' dated notes files; `docs/planning/` if the profile names none | Product and Architect write; the human decides |
| trials | The trials log: each trial run and its rubric scores, when the profile has a Trial section | The main session writes; the human scores |
| knowledge | Lasting facts about the domain and how the product works, each linked to its source; a row a page, its link text the subject | Architect; Product reviews |

**One home per fact.** A status, a decision or a next step lives in one doc; the others link to it. Repeats are what go
stale. A row or decision records what it is, whom it serves, its owner and state, and a decision's date and owner in one
clause; history stays in the notes file and the archive, linked. Shared docs state the decision and link to detail; the
roadmap review flags what grows past it.

**Keep what lasts.** An agent starts with only what it is told to read, so every role extracts the lasting knowledge
its work turns up. Domain knowledge and technical facts go on knowledge pages; how the system is shaped, and why, goes
in the architecture doc. Each is a line or two, linked to the spec, design or archived change that holds the detail.
Specs are the home of behaviour; do not copy them.

**Knowledge pages.** A page holds a fact only if it is lasting, a future session needs it, in that a role not knowing it
would likely decide or build something wrong, and it links to its source, or names it where no file holds it. The line
states the fact, no more firmly than its source; the detail stays in the spec, design, finding or change. What the code
plainly shows is not written. Method, run narrative, dated logs, commands and one change's reasoning stay in the change,
linked; nothing is dropped. **Soft size limit:** about 250 lines a page; a profile may set another number. Before adding
a line: (a) it passes the test above and is worth a future session's tokens; (b) it belongs here, not in the
architecture doc (a line may point to architecture or an OpenSpec change for detail); (c) read the page, and remove or
shorten what is stale or no longer earns its place. A page over the limit may not grow: split it by subject, a row each,
or flag it. The architecture doc takes checks (a) and (c) too.

**Capturing knowledge.** Every agent before it reports, and a session when work wraps up or the user says they are
done, checks what it learned against the test above, for a knowledge page or the architecture doc. The check is never
skipped; only the edit may be declined. Where something passes the test, list it, one line an item naming its page (a
new one, with its doc-map row, if none fits) and its source; otherwise say `Knowledge: none, <why, about this work>`.
Much work turns up none, and `Knowledge: none` is a good answer. A missing page or row is not a why. A session then
asks: ask once; one yes applies the list. Inside a change, the items go in the change's notes file under
**Knowledge to promote**; outside one, they are a docs edit in its own pull request. After the first run, roles propose
and the Architect admits and makes the edit, to knowledge pages and the architecture doc; a session outside a change
writes its own, which the Architect reads, unless its skill or session rules hand them over. What fails the test is left
out or removed, with a few words why, in the notes where there are any. That is expected, and no fault in the lister.

## What to read

Reading is most of an agent's cost, so read what the step needs and no more. In the notes file, read the open entries
and those the handoff names. A skill's **Always** list is read every time; its **When relevant** list only if the step
calls for it. Read long docs by section, specs only for the capabilities the change names, and archived changes only
when something points there. A long doc is rewritten section by section, within the profile's token budget.
Before working, find in the doc map the knowledge pages whose subject the work touches, and read them and the matching
sections of the architecture doc. If a reading list names a doc the map has no row for, say so in the report and go on.

## Questions and the round cap

**First, the scope question:** do we need this for the work at hand? If not, where on the roadmap does it go? Defer is
the default, and a small risk can wait. Only "this work is wrong without it" blocks.

**The notes file.** A planning run (the first run, a vision or roadmap proposal, a roadmap review, a spike brief) logs
its questions to a dated file, `<date>-<topic>.md`, in the folder the profile's `planning-notes` doc-map row names,
`docs/planning/` if it names none: one file per run.

Every open question goes in the notes file, one short line each, linking to detail rather than holding it, triaged as
exactly one of:

- **blocks this change** — must be settled before the next phase;
- **defer to roadmap** — goes to the roadmap as an open item, with an owner;
- **assumed** — a real question this change must answer, closed by an assumption that the artifact states; never a way
  to take on more work. An assumption that decides the order of work or a proof step is not assumed: it blocks until the
  owner answers it or a read-only check settles it, and the entry says which;
- **non-issue** — closed with a line saying why.

**The cap is two rounds per artifact**; blockers left after it go to the human. A first draft is round 0; a round is one
review. The notes file ends with a `Rounds:` line.

**In a planning run, the planning lead (`team-planning-lead`) applies the triage and the round cap.** (A meeting run has no notes file, triage or round cap; see `planning.md`.) It starts the notes
file at `Rounds: 0`, adds 1 after each review, names the round in each prompt, and puts each question to the owner
one at a time, with a recommendation. Each answer of the owner's goes in the notes file's **Owner decisions** section,
just above the `Rounds:` line: one line each, with the date and the owner's words in short.

**Reviews stay short.** A reviewer reports blockers and high-severity findings. Anything else is one line, or dropped.

**Reviewers add, they do not rewrite.** A reviewer never edits or re-triages another role's entry; a disagreement is a
new entry. In the artifact under review, a reviewer may fix wording, meaning typos and clarity that leave the meaning
unchanged. Anything else is an entry for the author.

## Limits on written text serve the team

Never weaken, cut or blur text that adds value to fit a limit on written text, such as a line cap on a skill, core file
or doc, whatever a handoff says. Keep it whole, stop on that item and flag it: the limit, what it costs here, and what
an exception would take. The owner decides, or the lead where the profile says so; until then the limit holds, and an
exception covers that case only. A limit that names the owner stays the owner's. Trimming what no longer earns its
place, with nothing of value lost, comes first and needs no flag. Other work goes on. If refused, do not reword it to fit:
if it cannot be written whole within the limit, report it as not done. A cap held in a test is a limit, not a check:
leave the test as it is until the yes, then change the number in the same change, with the reason beside it. This covers
written text only: the gate, checks, reviews, round caps, approvals, role boundaries, security, safety, credentials and
what may be made public stay firm.

## Credentials

- **Agents never handle credentials.** No agent types, stores or replays a password, a one-time code or a session
  token; the human enters them.

## Escalation to the human

Always, whatever the profile says:

- blockers left after the round cap, or two roles that still disagree;
- a change to the roadmap's order, or a new milestone item;
- a change to the vision or strategy, or a choice that works against a strategy point;
- a critical or high security finding, or a hard stop where the profile says it stops the work;
- anything that would break a principle;
- fewer than three ready items in the roadmap's next-up list.

The profile adds its own triggers. To escalate: stop, write the question in the notes file marked
**ESCALATED**, and say so in the reply, with the options and a recommendation.
