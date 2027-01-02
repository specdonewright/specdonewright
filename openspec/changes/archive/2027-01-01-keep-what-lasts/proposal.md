## Why

AI agents fail in two ways at the start of a step. An agent starts cold and guesses what the project already knows. Or it
is handed everything and the part that matters is buried. The team avoids both only if domain knowledge and architecture
are written down as they are learned, and each role is pointed at the parts its step needs. That is a large part of why
SpecDoneWright works.

Today nothing makes that happen. No rule tells a role to look for lasting knowledge, no skill's reading list names a
knowledge page, and no step creates the architecture doc. The admission test also turns facts away when a change's notes
already hold them, and notes and archives are read only when something points there.

Without such a rule, changes can each record nothing to promote for want of a page, the architecture doc is never
created, and pages seeded later by hand can state facts more firmly than their source or repeat them. Review is still
needed.

The fix carries a risk of its own. AI agents are eager and wordy: told to capture what lasts, they will tend to count too
much as lasting, and pages and the architecture doc could grow until they bury what matters, which is the second failure
above. So the same change keeps them small ([group I](#i-keeping-it-small)).

Serves S8 and S4. Delivers R52, below.

**Approved by the owner** ([review notes](review-notes.md#owner-decisions), decision 14), with the Director's items moved
to the Director change.

## What Changes

A rule the roles follow, and seeded architecture and knowledge files. No gate and no hard check. Three points hold
throughout:

- The check for lasting knowledge is never skipped. Only the edit may be declined. "No page exists" is never a reason
  for none.
- A new page is fine when lasting knowledge fits no current page.
- Specs and archived changes hold the detail. A knowledge or architecture line states the lasting fact briefly and links
  to them.

### Scope, and where to cut

| Group | Items | Smallest tier | Net core lines |
|---|---|---|---|
| A. The why | 1 | 1 | 0 |
| B. The rule | 2, 3, 4 | 2, 3 | 7 |
| C. Capture and the never-skipped check | 5, 9, 10, 11 | 5, 9 | 11 |
| D. What each role reads, and how it finds the page | 6, 7 | 6, 7 | 3 |
| E. The first-run seed | 8 | 8 | 5 |
| F. Archive and links | 12 | none | 1 |
| G. Upkeep and existing installs | 13, 14, 16 | none | 3 |
| I. Keeping it small | 17, 18, 19, 21, 22 | 17, 18, 22 | 9 |
| J. The agents that start other agents | 15, 25-27 | 15, 25, 26 | 9 |
| **All 24** | | **items 1-3, 5-9, 15, 17, 18, 22, 25 and 26** | **48 (smallest: 31)** |

The owner took all items, 24 of them; the smallest tier was not chosen. Item 20 is withdrawn, items 23 and 24 moved to
the Director change, and group H (item 15) is now in J; the other numbers are kept.

Line counts are estimates. The design counts them per file.

### A. The why

**1. Strategy point S8** in [VISION](../../../../docs/VISION.md), replaced. 0 core lines. The owner has approved the words.

> **S8** Domain knowledge and architecture are gathered as they are learned, kept short and linked to the specs that hold
> the detail, so that each agent role starts with well scoped and relevant information, neither cold nor handed
> everything.

### B. The rule

**2. The rule.** Planning `README.md`, a new paragraph before "Knowledge pages". +5.

> **Keep what lasts.** An agent starts with only what it is told to read, so every role extracts the lasting knowledge
> its work turns up. Domain knowledge and technical facts go on knowledge pages; how the system is shaped, and why, goes
> in the architecture doc. Each is a line or two, linked to the spec, design or archived change that holds the detail.
> Specs are the home of behaviour; do not copy them.

**3. The admission test.** Planning `README.md`, "Knowledge pages", first two sentences replaced. +1.
**This loosens the current rule.** A fact that a spec, finding or change's notes already hold may now go on a page.

> **Knowledge pages.** A page holds a fact only if it is lasting, a future session needs it, in that a role not knowing
> it would likely decide or build something wrong, and it links to its source, or names it where no file holds it. The
> line states the fact, no more firmly than its source; the detail stays in the spec, design, finding or change. What the
> code plainly shows is not written.

The higher bar is item 17 and "no more firmly" is item 22; their lines are counted in group I.

The sentences on method and run narrative, the size limit and checks (a) to (c) stay.

**4. The limit, and the architecture doc.** Same paragraph. +1. The first sentence replaces "A page over the limit may
not grow."

> A page over the limit may not grow: split it by subject, a row each, or flag it. The architecture doc takes checks
> (a) and (c) too.

The architecture doc gets no size number: it needs more explanation by nature.

### C. Capture and the never-skipped check

**5. Capturing knowledge.** Planning `README.md`, the paragraph replaced. +3.

> **Capturing knowledge.** Every agent before it reports, and a session when work wraps up or the user says they are
> done, checks what it learned against the test above, for a knowledge page or the architecture doc. The check is never
> skipped; only the edit may be declined. Where something passes the test, list it, one line an item naming its page (a
> new one, with its doc-map row, if none fits) and its source; otherwise say `Knowledge: none, <why, about this work>`.
> A missing page or row is not a why. A session then asks: ask once; one yes applies the list. Inside a change, the items
> go in the change's notes file under **Knowledge to promote**; outside one, they are a docs edit in its own pull
> request.

This replaces "If nothing passes, say nothing". Silence and "checked, nothing" no longer look the same.

**9. Pre-archive.** `delivery.md` step 7, after the sentence that writes the items. +3.

> It adds design decisions that still shape the system to the architecture doc, a line and a link, and corrects or
> removes lines the change made untrue. With nothing to promote, it writes `none: <why>` under that heading.

**10. The lead.** `team-lead` skill. +2.

- Step 3, to what the handoff names: "the architecture sections and knowledge pages the change touches, by doc-map
  subject".
- Step 4: "Copy each report's knowledge items, and any the owner's answers gave you, into `review-notes.md` under
  **Knowledge to promote**."

**11. The notes template.** The schema's `review-notes.md`, above "Owner decisions". +3.

> ## Knowledge to promote
> <!-- item, page, source; or none: why -->

### D. What each role reads, and how it finds the page

**6. Reading.** Planning `README.md`, end of "What to read". +3. It reaches every role whose skill reads that README;
[group J](#j-the-agents-that-start-other-agents) adds lines where that is not enough.

> Before working, find in the doc map the knowledge pages whose subject the work touches, and read them and the matching
> sections of the architecture doc. If a reading list names a doc the map has no row for, say so in the report and go on.

**7. The index is the doc map.** Every role already reads the profile, so there is no new index file. 0.

- Doc roles table, planning `README.md`: "Lasting facts about the domain and how the product works, each linked to its
  source; a row a page, its link text the subject". "Domain" is new: today a fact about the users' world has no home.
- `templates/team-profile.md`, the knowledge hint: "Add a knowledge row for each page of lasting domain or product
  facts, its link text naming the subject, or write it as not used: `| knowledge | Not used |`. Not used means no page is
  kept; the check still runs."

### E. The first-run seed

**8. The first run.** `planning.md`, "First run", before "It ends there". +5. No installer change.

> It also seeds what roles will read, each with its doc-map row, only from what the owner said and the repository shows,
> for the owner to approve, in short: the Architect drafts an architecture doc (`## Shape`, `## Data`, `## Stack`,
> `## Decisions`), Product a knowledge page (`## Who uses it`, `## Their words`, `## How their world works`). A doc the
> map already names is kept, never overwritten or doubled. An unknown stays a one-line question, never a guess.

Product's planning skill lets it write only notes, vision and roadmap. Its line is reworded in place, 0 lines:
"Write only to the notes file, and, when asked, to the vision, roadmap and first knowledge page."

### F. Archive and links

**12. Links.** `delivery.md` step 9. +1.

> Repoint links to the moved folder from other docs too (`git grep` its name).

### G. Upkeep and existing installs

**13. Spikes.** `planning.md`, "Spikes", step 4. +1.

> Lasting facts and decisions in the findings are captured (README).

**14. Roadmap review.** `planning.md`, a fourth step. +2. It gives Product its review of the pages.

> 4. **Knowledge:** is there an architecture doc, and a row naming the subject of each page; is anything stale; what
>    archived since the last review is missing from them?

The installer never rewrites a profile, so `CHANGELOG.md` tells existing projects to run a roadmap review after
upgrading.

**16. The vision in the profile.** `templates/team-profile.md`, "Vision and strategy". 0. The template says to keep it
out of the profile; the core README says the profile holds it in short.

> Every role works toward this. Give the vision and strategy in a few lines and link [the vision doc](<path to the
> vision doc>).

### I. Keeping it small

No gate and no count that fails anything. Guards that stay: the page test; about 250 lines a page; checks (a) to (c)
before adding a line; one home per fact; method and run narrative stay in the change; the roadmap review flags shared
docs that grow; one yes in a session. The rest of this change admits more, asks every agent on every report and lets
pages split, so these are added.

**17. A higher bar, and `none` is normal.** Planning `README.md`. +1.

- In the page test (item 3), after "a future session needs it": ", in that a role not knowing it would likely decide or
  build something wrong". The architecture doc meets it through check (a).
- In Capturing knowledge (item 5), after the `Knowledge: none` sentence:

> Much work turns up none, and `Knowledge: none` is a good answer.

The check is still never skipped, and `none` still says why.

**18. Roles propose, the Architect admits and edits.** Planning `README.md`, end of Capturing knowledge. +3.

> After the first run, roles propose and the Architect admits and makes the edit, to knowledge pages and the
> architecture doc; a session outside a change writes its own, which the Architect reads, unless its skill or session
> rules hand them over. What fails the test is left out or removed, with a few words why, in the notes where there are any. That is expected, and no fault in the lister.

Product still drafts the first domain page at the first run (item 8) and reviews pages at the roadmap review
(item 14). Two lines change in place, 0 net:

- Doc roles table, planning `README.md`, the architecture row's owner: "Architect and engineers" becomes "Architect;
  engineers propose". The knowledge row's owner already reads "Architect; Product reviews".
- `delivery.md` step 7: the noted items are written "to the knowledge pages and the architecture doc", not to the pages
  alone.

No skill line lets an engineer edit the architecture doc, so no engineering skill changes. An engineer's design note reaches the doc
at pre-archive, which the Architect already runs; no extra run.

**19. Growth is stated.** `delivery.md` step 7, after item 9's sentences. +2.

> It does check (c) on each page and the architecture doc it edits, states in the notes the lines added and removed in
> each, and says why where one grew by more than 10.

**20. Withdrawn.** It was a soft size for the architecture doc. What guards that doc instead: checks (a) and (c)
(item 4), growth stated at archive (item 19) and its size reported at the roadmap review (item 21).

**21. The total is reviewed.** `planning.md`, item 14's step, added at its end. +2.

> Give the number of pages and the lines in each and in the architecture doc, and propose what to merge, shorten, move out or drop.
> A split since the last review is flagged.

**22. At the source's strength.** In the page test (item 3): "The line states the fact, no more firmly than its source".
+1. One home per fact is already a rule and is not repeated.

### J. The agents that start other agents

What the source says they are:

- **Director** (`director` layer): unchanged here. Items 23 and 24 (the Director reads the pages first; it keeps what the
  owner says) moved to the Director change (`add-director-sessions`, GitHub issue 58), which writes them once, for a
  Director session, and points to this change's core rule (items 2 and 5). The shipped launcher skill is not touched.
- **apprentice** (`delivery` layer, from the open `add-apprentice`): an owner-started session that follows a task the
  owner leads, does what they ask, and records what, how, why and proof with the change. It starts agents only on the
  owner's yes, with the agent tool: at the end `team-product` and `team-architect` read the record and propose. It never
  runs `team-lead`.

What already reaches them. The `AGENTS.md` block (delivery layer, at its 10 of 10 lines, unchanged) sends every session
to Capturing knowledge at wrap-up, so item 5 reaches both. The apprentice's skill also reads the core README, so items 2,
6 and 18 reach it. It has no line that makes reading pages, or passing on what the owner said, a step.

**15. Accepted proposals get applied.** `team-apprentice` skill, reworded in place. 0. This **changes what the open
`add-apprentice` change intended**, which applies nothing.

> Apply none yourself; accepted knowledge items go under Capturing knowledge.

It replaces "Apply none, and do not list them again under Capturing knowledge."

**23 and 24. Moved** to the Director change (above). Their agreed wording is kept in the
[review notes](review-notes.md#handed-to-the-director-change).

**25. The apprentice reads before following.** `team-apprentice` skill, "Start or pick up", after the two bullets. +3.

> Before you follow, read the knowledge pages and architecture sections the task touches, by doc-map subject, and those
> of a new subject when the task moves to one.

**26. The apprentice keeps what lasts.** Same skill, "When the work ends", a third step. +3.

> 3. **Keep what lasts,** whether or not the extraction ran or a record exists: check the work under Capturing knowledge,
>    and list what passes, or say none and why. Edit no page yourself: on a yes or hold of its own, `team-architect`
>    admits and edits, accepted proposals included.

The extraction is an offer the owner may decline; this check is not. The skill is at its tested limit of 85 lines. The
limit becomes **91**, and `scripts/apprentice.test.mjs` changes in this change, with the reason beside it.

**27. The planning lead.** `team-planning-lead` skill. +3.

- Step 4, to what the handoff names: "with the architecture sections and knowledge pages the run touches".
- Under "Done when": "Before stopping, list the lasting facts the owner or the room said, under Capturing knowledge; on
  the owner's yes, the Architect admits and edits them." A meeting run's facts would otherwise go only to Ideas.

team-lead starts agents too: item 10 covers it, and a launched lead runs the same skill.

### What each role starts with

Every role also gets the project's `CLAUDE.md` or `AGENTS.md`. "Pages" means the knowledge pages and architecture
sections the work touches. The rows are every agent and skill the layers ship; a mode, such as the final check or the
after-merge run, is its role's row.

| Role | Always read today (beyond README and profile) | After |
|---|---|---|
| Architect | notes, principles, architecture, the change | and pages |
| Product | notes, principles, the change | and pages |
| Engineer | design, specs, test plan, tasks, code; architecture when relevant | and pages |
| Backend | the change, principles; architecture when relevant | and pages |
| Data | the change, principles, real data, schemas; architecture when relevant | and pages |
| SQE | proposal, design, specs, living test plan | and pages |
| Security | security doc, diff | the same lists, and pages the diff touches |
| team-lead | `delivery.md`, notes | also names the pages in each handoff (item 10) |
| planning-lead | `planning.md` | also names the pages in each handoff (item 27) |
| Director | the profile only | unchanged here; see the Director change |
| apprentice | the record | and pages, before following (item 25) |
| usage (`team-usage`) | nothing | left out: a procedure the lead runs for cost; it reads no project doc |

Visionary and Muse (R46, R47) are not shipped, so they have no row.

### Who extracts what, and when

Everyone checks and proposes; the Architect admits and edits (item 18). Outside a change, a session asks for one yes
first.

| Role | What and when | Who writes it |
|---|---|---|
| Product | Domain: proposal, specs, planning, the owner's answers | Architect; Product drafts the first page (item 8) |
| Architect | Technical: design, spike, pre-archive | Architect |
| Engineer, Backend, Data | Technical, and domain met in real code or data | Architect |
| SQE | Environment and test behaviour (the device-testing doc where that is its home) | SQE there, else Architect |
| Security | Checks too; security facts stay in the security doc, with no weakness detail on a page | Security in the security doc, else Architect |
| team-lead | Each report's items and the owner's answers, into the notes (item 10) | Architect, at pre-archive |
| planning-lead | What the owner or the room said, before stopping (item 27) | Architect |
| Director | Unchanged here; see the Director change | |
| apprentice | What the task taught, and accepted extraction items, at the end (items 15, 26) | Architect |
| plain session | What it learned, at wrap-up (item 5) | The session; the Architect reads the diff |
| usage | Left out: it learns nothing about the product | none |

Product reviews the pages at each roadmap review (item 14).

### Roadmap row (approved, not yet added)

| ID | Item | Serves | Owner | State |
|----|------|--------|-------|-------|
| R52 | Every role extracts lasting domain and architecture knowledge and starts with the pages its work touches: a rule, a first-run seed and a roadmap-review check, no gate | S8, S4 | team | `next` |

Place: under "Unscheduled", first on the Ready list. The next tagged release holds this change and the Director change
together; the tag and the release stay the owner's.

### Cost

**48 net lines in skills and core files, where principle 9 allows 10.** The wording is not trimmed to fit. The owner has
accepted the line cost and the rise in the apprentice's tested limit, 85 to 91.

| File | Items | Net lines |
|---|---|---|
| planning `README.md` | 2-6, 17, 18, 22 | 18 |
| `planning.md` | 8, 13, 14, 21 | 10 |
| `delivery.md` | 9, 12, 19 | 6 |
| `team-lead` skill | 10 | 2 |
| schema `review-notes.md` template | 11 | 3 |
| `team-apprentice` skill (tested limit 85 to 91) | 15, 25, 26 | 6 |
| `team-planning-lead` skill | 27 | 3 |

- What the lines buy: every role is told to look, what to read and how to find it, and a new project starts with both
  docs.
- Each agent reads more on each run. Pages split by subject keep that small.
- An engineer no longer edits the architecture doc in a task group's pull request, so it catches up at pre-archive.
- The rule rests on roles following it. No check proves it; the `none` line and reviews are the backstop.
- Growth: pages and the architecture doc may still grow past what helps. The guards are judgement, not a count that
  fails. Too high a bar risks the opposite, every report saying `none` again; no run has shown where it falls.

### Not in this change

- No gate check or other hard enforcement.
- No installer change.
- No change to the launcher, `director.mjs`, or its launch prompt.
- No Director session rules and no change to the Director skill, its reading or what it keeps (items 23 and 24): all are
  the Director change's (issue 58), next after this one. Nor any change to a project's own Director rules.
- No new principle.
- No change to the proposal step: who drafts, reviews and approves it.
- No size number for the architecture doc.
- No limit on the number of pages or on total lines.
- No back-fill of any project's pages.

## Capabilities

### New Capabilities

- `keep-what-lasts`: what the core tells every role to extract, what to read before working, that the check is never
  skipped, and what the lead names and collects.

### Modified Capabilities

- `knowledge-capture`: every agent checks; `Knowledge: none, <why>` replaces saying nothing and is a good answer; the
  Architect admits and edits; pre-archive writes to the architecture doc too and states lines added and removed.
- `knowledge-home`: the changed admission test and its higher bar, the source's strength, domain facts, the architecture
  doc's checks and owner, the row per page, what "not used" means.
- `first-run`: it seeds the architecture doc and a first knowledge page.
- `lead-run-rules`: links into an archived folder from other docs are repointed.
- `roadmap-review-mode`: a fourth step, which also counts the pages and lines and proposes what to cut.
- `apprentice`: it reads the pages its task touches before following; it checks for lasting knowledge at the end,
  extraction or not; on the owner's yes the Architect admits and edits. The spec is still in `add-apprentice`.
- `planning-lead`: its handoffs name the pages, and it lists what was said that lasts before it stops.

## Impact

- **Depends on:** `add-apprentice`, whose `apprentice` spec this change modifies. It and `amend-line-cap` have all tasks
  ticked but are not archived; this change modifies no spec of `amend-line-cap`.
- Every role: the rule, the capture and reading lines in the core README. Planning-only installs get items 2-8, 13, 14,
  16-18, 21, 22 and 27.
- Director layer: unchanged here.
- The open `add-apprentice` change: items 15, 25 and 26 change its skill and what it said it would not do (apply an
  accepted proposal). It is archived first, as above.
- Projects already installed: they get the rules with the release. Their profile and pages do not change until a roadmap
  review or a capture adds them.
- Tests that pin old wording change: `scripts/knowledge-capture.test.mjs` ("say nothing"),
  `scripts/knowledge-home.test.mjs` (the old test's words, the knowledge row, the template hint). The design checks the
  others. Each new rule gets a check of its words. One tested size limit rises, with its reason beside it
  (`scripts/apprentice.test.mjs`).
- Project docs: `docs/VISION.md` (S8), `ROADMAP.md` (R52), `CHANGELOG.md` at release.
- Technical: Markdown under `layers/` and `templates/`, and tests. No script, installer or production code, so no
  Security review.
