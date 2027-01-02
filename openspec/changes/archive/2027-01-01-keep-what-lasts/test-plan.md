# Test plan delta

Every change is Markdown that agents read, so "unit" means a text test in `scripts/` that fails when the rule's words go.
**That roles and sessions follow the text is unverified** (design decision 9); this holds for every row. No headless run.

Files: `kw` = `keep-what-lasts.test.mjs` (new), `kc` = `knowledge-capture`, `kh` = `knowledge-home`, `rr` =
`roadmap-review`, `ap` = `apprentice`, `it` = `installed-tree` (all `.test.mjs`). **G2** = task group 2, after the rebase
onto the archived `add-apprentice`. Each new or changed assertion is seen failing on the old text first; one that only
keeps old words is shown able to fail with a planted copy.

## Scenario coverage

| Spec scenario | How verified (unit / integration / device / manual) | Notes |
|---------------|------------------------------------------------------|-------|
| **apprentice** | | G2 |
| The owner directs a piece of work | unit: `ap` W1, `block` U5 | existing |
| Work done outside the session | unit: `ap` W3 | existing |
| The owner says yes to the extraction | unit: `ap` W8 | |
| The owner holds the extraction | unit: `ap` W8 | |
| The owner accepts a proposal | unit: `ap` W8 | new sentence present, "apply none" wording gone |
| The owner rejects a proposal | unit: `ap` W8 | |
| A record with nothing to extract | unit: `ap` W8 | |
| A role that does not run | unit: `ap` W8 | |
| The task starts or moves | unit: `ap`, new | item 25, inside "Start or pick up" |
| The extraction is declined | unit: `ap`, new | item 26 is step 3 of "When the work ends", after step 2; covers no record; says none and why |
| The owner says yes to the items | unit: `ap`, new | Architect edits on yes or hold; apprentice edits nothing |
| **first-run** | | |
| The run ends at the handover | unit: `rr` First run paragraph | assert both "top ready item" and the stop |
| The first-run text names no delivery step | integration: `it` planning-only mention check | installs from `HEAD`: commit first |
| A new project | unit: `rr` | both docs, each with a row, owner approves; Product's write scope; planted copy |
| A doc already named | unit: `rr` | kept, never overwritten or doubled; planted copy |
| Something is unknown | unit: `rr` | one-line question, no guess; planted copy |
| **keep-what-lasts** | | |
| A role learns something lasting | unit: `kw` | the rule paragraph, before "Knowledge pages" |
| A spike ends | unit: `rr` | spikes sentence in `planning.md`; planted copy |
| A page's subject is touched | unit: `kw` | by doc-map subject, pages and architecture sections |
| A doc has no row | unit: `kw` | says so in the report and goes on |
| The user wants no edit | unit: `kc` | check never skipped, only the edit declined |
| No page fits | unit: `kc` | missing page or row is no reason; new page and row |
| A handoff | unit: `kw` | `team-lead` step 3 |
| A report lists an item | unit: `kw` | step 4, owner's answers too; template heading above "Owner decisions" |
| A project fills in its profile | unit: `kw` | asks for the few lines and the link; old wording gone |
| **knowledge-capture** | | |
| Work wraps up with something lasting learned | unit: `kc` "Trigger" | |
| Nothing passes the test | unit: `kc`, replaces "say nothing" | `Knowledge: none, <why>`; a good answer; ask nothing; "say nothing" gone |
| A planning-only install | unit: `kc`; integration: `it` | |
| The user says yes | unit: `kc` "Items" | add: save what the Architect leaves out, with why (not in design 9's table) |
| No page fits | unit: `kc` "Items" | new page and doc-map row on the line |
| A yes inside a change | unit: `kc` "Inside a change" | |
| A yes in an apprentice session | unit: `ap`, new; `kc` | G2 for the skill; `kc` asserts the README's "Inside a change" sentence, and that a skill or session rules may hand edits over (Q26) |
| The pre-archive review | unit: `kc` step 7 | architecture doc, design decisions, `none: <why>`, lines added and removed, over 10 |
| A yes outside a change | unit: `kc` "Outside a change" | |
| The Architect made the edit | unit: `kc` "Outside a change" | Product reads the diff |
| An engineer learns something | unit: `kc` | roles propose, Architect admits and edits |
| An item fails the test | unit: `kc` | left out, why in a few words, no fault |
| **knowledge-home** | | |
| A role finds the knowledge role | unit: `kh` doc roles row | adds "domain", link text the subject |
| Who owns the architecture doc | unit: `kh`, new | Architect owns, engineers propose |
| A planning-only install | unit: `kh` planning-layer file | |
| A fact a spec already holds | unit: `kh` admission test | old "no code, spec or evidence record" gone; no more firmly than its source |
| A fact fails the test | unit: `kh` admission test | higher bar; code shows it plainly |
| Run narrative stays in the change | unit: `kh` admission test | |
| Adding to a page or the architecture doc | unit: `kh` limit test | checks (a) and (c) for the architecture doc |
| A page over the limit | unit: `kh` limit test | may not grow; split or flag |
| A profile changes the limit | unit: `kh` limit test | existing |
| A project fills in its doc map | unit: `kh` template hint | row a page by subject, `Not used`, check still runs |
| **lead-run-rules** | | |
| Another doc links into the change | unit: `kw` | `delivery.md` step 9, `git grep` sentence |
| The profile names a command | unit: `kw`; manual: reviewer | "Either way," inside step 9; reviewer reads step 9 whole (spec: review step) |
| **planning-lead** | | |
| A handoff in a planning run | unit: `kw` | planning lead step 4 |
| Facts at the end of a run | unit: `kw` | "Done when": list or none and why; Architect only on yes |
| A meeting run | unit: `kw`, `rr` meeting step | text sits before "Hand that over and stop"; meeting rules unchanged |
| **roadmap-review-mode** | | |
| The steps come in order | unit: `rr` order checks | Knowledge fourth; planted copy out of order |
| The knowledge step | unit: `rr` | missing, stale, page and line counts, split, what to cut; planted copy |
| A review proposes, the owner orders | unit: `rr` | new: one line with a reason to the notes file, roadmap not reordered; planted copy |

## Beyond unit tests

- **Gate checks:** `npm test` and `npm run team:check` on each group's pull request, and
  `openspec validate keep-what-lasts --strict` (it passed on 2027-01-01, before `add-apprentice` was archived).
- **Regression:** `it` drops only the code span `## Data` from `planning.md`, and a planted Data-role mention beside it is
  still reported. `ap` U4 moves to 91 with the reason beside it; W8 keeps its title. `block`, `gate`, `doc-roles`,
  `limit-flags`, `own-environment`, `honest-run-results` and `director` pass unedited. An upgrade leaves a profile byte
  for byte (`it`).
- **Line cost** (manual, reviewer): `git diff --numstat` against design decision 1.
- **Approved wording** (manual, reviewer): each shipped text against the proposal's quote; a text test pins only phrases.
- **Rebase** (manual, before G2): each MODIFIED `apprentice` requirement against the archived one, so no late edit is lost.
- **Public repository:** two leak passes by fresh readers before any push or pull request (review notes).
- **First trial** (manual, at archive, not a merge check): this change's own capture under the new rule, reported as one
  sample and not as proof that roles follow it.
- No production code, screen or stored data: no device, accessibility or performance check.

## Promote at archive

Nothing: this repository has no living test plan. The text tests stay in `npm test`. There is no help doc to update.
