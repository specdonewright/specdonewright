## Context

The [proposal](proposal.md) is approved and holds the exact wording of every item. This design does not repeat it: it
says where each text lands, what it costs, which tests move, what the wording collides with, and what must wait.

Everything here is Markdown that agents read, plus the tests that pin it. Text tests show that the words ship, not that a
model follows them.

Two open changes matter. `amend-line-cap` and `add-apprentice` have their code on `main` already; only their archives
are open. So `layers/` already holds every file this change edits. The `apprentice` spec is not yet under
`openspec/specs/`.

## Goals / Non-Goals

**Goals:**

- Land all 24 items in the files the proposal names, in the approved words.
- A check for each new rule that fails if the rule's words go.
- Build as much as possible before `add-apprentice` is archived.

**Non-Goals:** everything under the proposal's "Not in this change". Also no edit to the installed `.claude/` copies, no
test that a model obeys the rules, and no shortening of approved text to save a line.

## Decisions

### 1. Lines added and cut, per file

Counted by wrapping the approved text at 120 characters into the source as it is now. The build may differ by a line in a
file; the pre-archive review compares with `git diff --numstat`.

| File | Items | Added | Cut | Net | Proposal |
|---|---|---|---|---|---|
| `layers/planning/.claude/team/README.md` | 2-7, 17, 18, 22 | 34 | 16 | 18 | 18 |
| `layers/planning/.claude/team/planning.md` | 8, 13, 14, 21 | 9 | 2 | 7 | 10 |
| `layers/delivery/.claude/team/delivery.md` | 9, 12, 18, 19, Q21 | 8 | 2 | 6 | 6 |
| `team-lead` skill | 10 | 8 | 6 | 2 | 2 |
| schema template `review-notes.md` | 11 | 3 | 0 | 3 | 3 |
| `team-apprentice` skill | 15, 25, 26 | 7 | 1 | 6 | 6 |
| `team-planning-lead` skill | 27 | 5 | 3 | 2 | 3 |
| `team-product` skill (planning) | 8 | 1 | 1 | 0 | 0 |
| **Skills and core** | | **75** | **31** | **44** | **48** |

`templates/team-profile.md` (items 7, 16) gains about 1 line. It is a project's own file after install, so it is not
counted, as in the proposal. The total is inside the 48 the owner accepted. `team-apprentice` lands on exactly 91 lines,
its new limit: nothing else may be added there.

*Rejected:* trimming elsewhere to come nearer 10. The owner accepted the cost, and nothing read here had stopped earning
its place, beyond the sentences the items replace.

### 2. Q12: no shipped line for Security

Security reads the core README, so it runs the check. Its skill limits its edits to the change's `review-notes.md`, and
the Architect alone writes pages, so Security cannot put weakness detail on one. "One home per fact" sends security facts
to the `security` doc, and an open weakness fails the test's first word: it is fixed, not lasting.

*Rejected:* a line in the Security skill. It would forbid what its write scope already prevents.

### 3. Q15: no shipped line for the Architect's skill

Its write scope in a change is already "the change folder and project docs", and tasks are already tagged by role. A task
whose work is the architecture doc or a page is tagged `[agent: team-architect]`.

*Rejected:* a line in its tasks mode. Item 18 already says who edits.

### 4. Q21: one line, in `delivery.md`, Chores

The sentence says the Architect reads the diff of a capture made outside a change. Items 26 and 27 have the Architect
make that edit, so it would review its own work, against principle 3. It becomes:

> A knowledge capture outside a change (README) is a chore the session builds; the Architect reads the diff, or Product
> where the Architect made the edit.

The session still opens the pull request. +1 line, counted above. In an apprentice session the skill's own rule holds:
the edit stays uncommitted until the owner asks for a commit.

*Rejected:* a second, fresh Architect as reader (same role); leaving it (the sentence would be untrue).

### 5. Item 8's `## Data` trips a test, and the test yields

`scripts/installed-tree.test.mjs` forbids the capitalised word "Data" in a planning-only install, as the Data role's
name. Item 8 names a heading, `` `## Data` ``. The test drops that exact code span from `planning.md` before it matches,
and a planted line naming the Data role beside the span must still be reported.

*Rejected:* renaming the heading (approved wording, and the plain word is right); allowing the whole line (it would hide a
real role name there).

### 6. Item 12 opens with "Either way,"

Step 9 says that with a profile command the lead runs "that and nothing else", so the new sentence, read after it, could
be skipped there. It goes on its own line after "Write no script.", as: "Either way, repoint links to the moved folder from
other docs too (`git grep` its name)." A clarity fix; the meaning is the approved one.

### 7. Item 27 in a meeting run comes after the close

The `planning-lead` spec says a meeting run calls no agent before the close, and that its closing message lists Product
as the only agent called. Item 27 may start the Architect, on the owner's yes. Both hold if the order is: close, closing
message with the lasting facts listed, the owner's yes, then the Architect. Item 27's text goes in "Done when", just
before "Hand that over and stop", which gives that order. The spec delta states it; the two meeting-run rules are not
loosened.

*Rejected:* leaving a meeting run out of item 27: it is the run whose facts are otherwise lost.

### 8. The apprentice's items are not review notes

The apprentice may work in a change folder that has only its record, whose sections are fixed. Its knowledge items are
therefore listed in the message to the owner, not in `review-notes.md` or a new record section, and the Architect edits on
the yes. An accepted roadmap proposal stays "accepted, not yet applied": item 15 covers knowledge items only. Step 3 comes
after step 2 is answered, in its own message, as the skill's rule on offers already requires.

### 9. Tests

Changed, because the old words go:

| Test file | Change |
|---|---|
| `knowledge-capture.test.mjs` | "Nothing passes: say nothing" becomes `Knowledge: none, <why…>`, a missing page is no why, and "say nothing" is gone; step 7 also names the architecture doc; the Chores sentence (decision 4) |
| `knowledge-home.test.mjs` | the admission test's words, with the old "no code, spec or evidence record" gone; the template hint |
| `apprentice.test.mjs` | U4: 85 becomes 91, with the reason in a comment beside it; W8: `Apply none yourself; accepted knowledge items go under Capturing knowledge`, and the old sentence gone |
| `installed-tree.test.mjs` | decision 5 |

W8's title stays: the `apprentice` spec cites it by name.

Added:

| Where | Checks |
|---|---|
| `keep-what-lasts.test.mjs` (new) | the rule paragraph (2), before "Knowledge pages"; reading by doc-map subject, and the missing-row sentence (6); lead steps 3 and 4 (10); the template heading above Owner decisions (11); other docs' links (12); planning-lead step 4 and Done when (27); the profile template's vision text (16) |
| `knowledge-capture.test.mjs` | never skipped, only the edit declined; `none` is a good answer (17); roles propose, the Architect admits (18); step 7's design decisions, `none: <why>` and growth over 10 (9, 19) |
| `knowledge-home.test.mjs` | the higher bar (17); no more firmly than its source (22); split or flag, and checks (a) and (c) for the architecture doc (4); "domain" and "link text the subject" in the row (7); the architecture row's owner (18) |
| `roadmap-review.test.mjs` | Knowledge is the fourth step, with the count and what to cut (14, 21); the First run paragraph seeds both docs, keeps a mapped doc and never guesses (8); the Product write scope (8); spikes (13). Each with a planted copy that fails, as that file does |
| `apprentice.test.mjs` | item 25 in "Start or pick up"; item 26 as step 3 of "When the work ends", after step 2 |

Checked and unaffected: `block` (the block is unchanged), `gate` (the template keeps its `Usage:` placeholder),
`doc-roles`, `limit-flags`, `own-environment`, `honest-run-results`, `director`.

No headless run is asked for. That a role follows the rules is **unverified**, and the test plan says so; this change's
own archive is the first trial.

### 10. What can go now, and what waits

| Work | Before `add-apprentice` is archived? |
|---|---|
| Design, all spec deltas, test plan, tasks | Yes. The `apprentice` delta is written from `openspec/changes/add-apprentice/specs/apprentice/spec.md` |
| Group 1: everything but the apprentice skill | Yes, and it can merge |
| Group 2: the apprentice skill and its test | Waits. Its text would break what that change's archive review checks (85 lines, nothing applied) |
| This change's archive | Waits. A MODIFIED requirement needs its base spec in `openspec/specs/` |

After the rebase, compare each MODIFIED `apprentice` requirement with the archived one before building group 2: a MODIFIED
block replaces the whole requirement, so a late edit there would be lost. `amend-line-cap` blocks nothing.

### 11. Task groups: two, then the archive

1. **Core text, `[agent: team-engineer]`:** every file in decision 1 but `team-apprentice`, the profile template, and
   their tests. One agent: the texts refer to each other.
2. **The apprentice, `[agent: team-engineer]`:** the skill and `apprentice.test.mjs`, after the rebase.

If `add-apprentice` is archived by the time group 1 is ready, both go in one branch and pull request. No production code
changes (the apprentice skill's header is untouched), so Security is not called.

The archive pull request carries the project docs: S8 in `docs/VISION.md`, the R52 row in `ROADMAP.md` with its state as
it then is, `CHANGELOG.md` under a new "Unreleased" heading (v0.1.8 is tagged), with the note to run a roadmap review
after upgrading, and the profile's `knowledge` row, whose link text becomes its subject. It also corrects the Purpose
lines that go stale: `knowledge-capture`, `knowledge-home`, `first-run`, `roadmap-review-mode` and `planning-lead`.

*Rejected:* a group per layer or per item letter. Each group costs a builder, a reviewer and a CI run.

### 12. For the spec deltas

- Two scenarios must be replaced, not added beside: `knowledge-capture` "Nothing passes the test" and `knowledge-home` "A
  fact fails the test" (a fact a spec already holds).
- No scenario may require the architecture doc to have item 8's four headings, or to be a file of its own. In this
  repository it is the `README.md`. The headings are for a doc the first run creates.
- For `apprentice`, evidence lines from headless runs describe the old text. A scenario whose text changes cites the
  text test only, and says its behaviour is not rerun.

## Risks / Trade-offs

- [Roles read the rule and still write `none`, or list too much] → `none` must say why about this work; the Architect
  admits; the roadmap review counts. Judgement, as the owner chose.
- [The lead copies an item a role already wrote in the notes] → the lead copies only what is not there. The Architect
  drops repeats at pre-archive.
- [Group 1 merges and group 2 is delayed: the core says "the Architect admits" while the apprentice skill still says
  "Apply none"] → harmless: no release is cut between them, and projects see only tagged versions.
- [An approved text wraps to a line more than counted] → accept it and report the count; only the apprentice's 91 is a
  hard number. If it does not fit there, stop and flag it.

## Migration Plan

Projects get this with the next tagged release, which the owner cuts. Nothing rewrites their profile or pages. To roll
back, revert the pull requests.

## Engineering notes

- Edit `layers/` and `templates/` only. Copy the proposal's quoted text whole, without the `> `.
- Write or change the tests first and see each fail on the old text, then edit the text.
- Several tests install from `HEAD`: commit the text before running them, or they read the old version.
- Match on text with whitespace flattened, as the existing tests do, so wrapping cannot break a check. Where place
  matters (a step, a section, an order), cut out that part first.
- The "Knowledge pages" and "Capturing knowledge" paragraphs must each stay one paragraph that starts with its bold name:
  the tests find them that way. The same holds for **First run**, which must still contain "top ready item".
- Planning files must not say `team-lead`, `delivery.md`, `review-notes.md`, "pre-archive" or "at archive", or name a
  delivery role with a capital letter.
- In item 3 only the first full sentence ("A page holds a fact only if…") is replaced; "Method, run narrative…" stays.
- Run `npm test` and `npm run team:check`, then report `git diff --numstat` against decision 1.

## Open Questions

None blocks. What was settled here is in the [review notes](review-notes.md).
