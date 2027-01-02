# Planning

Read with `README.md` beside this file.

## Product levels

Work moves down through levels, and what is learned moves back up.

**Vision → strategy → roadmap → changes → test → done**

- **Vision and strategy** say why the project exists and how it gets there. The human decides them; Product proposes
  edits.
- **The roadmap** turns them into ordered work, in milestones: a goal (what a user gets), an exit test someone can run
  or observe that proves the goal and covers every row, and the rows in approved order. A milestone holds a release row
  or a user-result row; a recurring track may state it has no exit test and is then exempt from the exit test and the
  user-result rule. Replace a too-big row, never split it into 4a and 4b. A row's item text, links excluded, is about 250
  characters; the review flags, never fails. Product and the Architect propose; the human orders.
- **Each change** delivers one roadmap item through test to done.
- **Findings** the human puts in `docs/findings/` are input, never requirements; Product proposes a row or a decline.
- **Every role serves the level above.** The profile gives the project's vision and strategy in short.

## Roadmap review

One mode, for Product and the Architect, to review a roadmap or draft a first one. Each reads the vision, the roadmap
and the profile, and works in this order, writing one-line proposals with a reason to the notes file:

1. **Strategy:** does each point still hold, and is one missing?
2. **Milestones:** does each give a user a result, its exit test observe every row, and no row hold history or run long?
3. **Order:** is each item still wanted, one change, and placed after what it depends on and the risks it spikes? Each
   idea: place, keep or drop, for the owner to decide.
4. **Knowledge:** is there an architecture doc, and a row naming the subject of each page; is anything stale; what
   archived since the last review is missing from them? Give the number of pages and the lines in each and in the
   architecture doc, and propose what to merge, shorten, move out or drop. A split since the last review is flagged.

Every item names its milestone and the strategy point it serves; one that cannot is listed as such, not ordered. An idea with no place yet is a line linking to a doc under `docs/ideas/`: not an item, not ordered, not counted toward an exit test, and never first on the ready list.

**First run** of a new project, led by the planning lead, once the profile's doc map names the vision and roadmap files:
Product drafts the vision and strategy, in short, for the owner to approve; then both roles draft the roadmap in this
mode, for the owner to order and approve. It also seeds what roles will read, each with its doc-map row, only from what
the owner said and the repository shows, for the owner to approve, in short: the Architect drafts an architecture doc
(`## Shape`, `## Data`, `## Stack`, `## Decisions`), Product a knowledge page (`## Who uses it`, `## Their words`,
`## How their world works`). A doc the map already names is kept, never overwritten or doubled. An unknown stays a
one-line question, never a guess. It ends there, with the top ready item named.

**Meeting run:** the owner plans with the team in the room, and the lead calls no agents until the close. It writes only
what the room approves, where it says, and marks each changed row or heading `[not final]`. At the close one fresh
Product agent reviews the marked edits against the vision and strategy, with no work items or proposals; the lead
removes the marks. The lead checks the result against these rules and names each gap, such as a milestone without an
exit test, without filling it. A meeting run has no notes file and no `Rounds:` line.

## Keep a change small

A change delivers one thing. Most of what it specifies is verified by that change; if most of it could only be verified
by later changes, it is too big, so split it before design. Looking ahead is a short list of what this change must not
block, not a design for later work.

**Risks first, then end to end early.** The riskiest questions are spikes. The first build goes thin through every layer, so
there is something to test against early, and later changes flesh it out.

## Spikes

A spike answers a question; a change delivers behaviour. So a spike is not an OpenSpec change, and has no specs, test plan
or tasks.

1. **Brief.** The Architect writes one short doc, `<date>-spike-<topic>.md`, in the planning-notes folder: the question,
   what counts as yes or no, the limits, the human's manual steps, when to stop, and the token budget.
2. **Approve.** The human approves the brief, and that is the only checkpoint.
3. **Run.** One role works on a spike branch. Spike code is throwaway and is never merged.
4. **Findings.** They go in the same doc. Product proposes any roadmap, strategy or vision edits, and the human decides.
   Only that doc is merged, in one pull request. Lasting facts and decisions in the findings are captured (README).

Anything worth keeping is built properly by a later change. The manual step rules, escalations and token recording apply
as they do to a change.
