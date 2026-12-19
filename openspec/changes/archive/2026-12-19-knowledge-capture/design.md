## Context

R40 (issue #18): knowledge learned outside a change is lost at the session's end. R39 gave it a home: the `knowledge`
doc role and the README's **Knowledge pages** paragraph (the admission test, the size limit, checks (a) to (c)). This
change adds the step that feeds that home. Owner decisions 1 and 2 allow one line in the `AGENTS.md` block and fix the
trigger (a piece of work wraps up, or the user says they are done; shown only when something passes the test).

Constraints found in the review (notes rows 5 to 8):

- `layers/delivery/blocks/AGENTS.md` is 9 lines; `scripts/block.test.mjs` caps it at `<= 9`. The block may not say
  "stop", "send", "post", "upload" or a web address, and each backticked `.claude/` path must exist in an install.
- The planning README may not say `review-notes.md`, "pre-archive", `delivery.md` or `team-lead`
  (`scripts/installed-tree.test.mjs`), nor name a delivery-only doc role (`scripts/doc-roles.test.mjs`).
- `scripts/knowledge-home.test.mjs` finds the **Knowledge pages** paragraph by its first words, split on blank lines:
  that paragraph stays as it is.
- `CLAUDE.md`'s block is the single line `@AGENTS.md` (pinned by a test). It imports `AGENTS.md`, so it needs no line
  of its own: a Claude Code session gets the new line through the import, a Copilot session from `AGENTS.md` itself.

## Goals / Non-Goals

**Goals:** one rule, in the README, that every session that ends a piece of work can reach; inside a change the items
wait in the change and are written at archive; outside one they become a chore with a named builder and reader.

**Non-Goals:** as the proposal says. Also: no session-end hook (owner decision 2), no edit to either lead skill, no new
template section in `review-notes.md`.

## Decisions

### 1. The rule lives once, in the planning README, beside Knowledge pages

Add a paragraph right after **Knowledge pages** (`layers/planning/.claude/team/README.md`, after line 63), with a blank
line before it:

```
**Capturing knowledge.** When a piece of work wraps up or the user says they are done, and something learned passes
the test above, list it, one line an item naming its page (a new one, with its doc-map row, if none fits) and its
source, and ask once; one yes applies the list. Inside a change, the items go in the change's notes file under
**Knowledge to promote**; outside one, they are a docs edit in its own pull request. If nothing passes, say nothing.
```

"The test above" points to R39's paragraph; the three checks apply when the line is written, as that paragraph already
says, so nothing is repeated. "A new one, with its doc-map row" covers a project whose profile maps no page yet (this
repository). The text names no delivery file, so a planning-only install reads true.

Rejected: the rule in `delivery.md` (a planning-only install and the planning lead would not have it); the rule in each
lead skill (two copies, and a plain session reads no skill).

### 2. One block line reaches the plain session

Add as the block's last line (`layers/delivery/blocks/AGENTS.md`, after line 9):

```
- When a piece of work wraps up or the user says they are done, apply Capturing knowledge (`.claude/team/README.md`).
```

It points, in the style of the Chores line, and passes the block tests' word and path rules. In `scripts/block.test.mjs`
line 38, change `<= 9` to `<= 10`. The test's number is the block's size; owner decision 1 is the yes to the line, so
the cap follows it.

Rejected: folding into an existing line (each is 107 to 118 characters and carries a phrase a test pins); a separate
always-loaded file (a second block the installer must write, a larger change to what it writes).

### 3. Inside a change, the pre-archive review writes the items

`layers/delivery/.claude/team/delivery.md`, phase flow step 7: add a line after "repeats; if not, it goes to the
roadmap." (line 59):

```
   It writes the **Knowledge to promote** items in `review-notes.md` to the knowledge pages, as the README says.
```

The items ride in the archive pull request with the other doc edits, and the final check (step 10) sees them. Where
the heading sits in `review-notes.md` is not prescribed: `Rounds:` stays last as the README already says.

Rejected: writing the page mid-change (breaks "project docs change at archive"); SQE promoting them in step 8 (the
Architect owns the role).

### 4. Outside a change, a chore built by the session, read by the Architect (settles Q3)

`delivery.md`, Chores: add a line after "The next change's retro lists it." (line 115):

```
A knowledge capture outside a change (README) is a chore the session builds; the Architect reads the diff.
```

The session holds the exact items the user said yes to, and a plain session has no lead to hand to. The Architect owns
the pages, and the yes approved one-line items, not the edit with check (c)'s trims, so the owner's-ask exception for a
status doc does not fit. Pages are Markdown outside `.claude/` and `openspec/`, so the gate passes it as docs only; a
new page's doc-map row is an edit to the profile, also docs.

Rejected: Product's form of Q3 (lead for small, Engineer or Product for larger: a hand-off that adds a run and loses
the context); no reader (the page owner never sees what lands on its page).

### 5. No edit to `team-lead` or `team-planning-lead`

In a delivery install the block is loaded by every session, the leads' main sessions included; a planning-only install
has no block, and the planning lead's first step reads the README. A line in each skill would be a third copy.

### 6. Lines added and cut (skills and core files; blocks count as core)

| File | Added | Cut | Net |
|------|-------|-----|-----|
| `layers/planning/.claude/team/README.md` | 5 (4 text, 1 blank) | 0 | +5 |
| `layers/delivery/.claude/team/delivery.md` | 2 | 0 | +2 |
| `layers/delivery/blocks/AGENTS.md` | 1 | 0 | +1 |
| `layers/delivery/blocks/CLAUDE.md` | 0 | 0 | 0 |
| `team-lead`, `team-planning-lead` skills | 0 | 0 | 0 |
| **Total** | 8 | 0 | **+8** |

Under the 10-line limit. Not counted (not core): one changed line in `scripts/block.test.mjs`, and the key-phrase tests
the tasks add for the new spec. All new lines measure 106 to 117 characters (awk).

### 7. Specs

One new capability, `knowledge-capture`, as the proposal says. Its requirements cover: the README paragraph (trigger,
silence when nothing passes, one-line items with page and source, one yes); the block line; step 7's promotion; the
Chores line. No existing spec is modified (notes row 8). Each is checkable by a key-phrase read of the shipped file;
whether a model asks at the right moment is a manual check, as for the other block rules (R36).

## Risks / Trade-offs

- [A long session forgets a rule it read at the start] → The block is re-sent each turn in a delivery install; that is
  the strongest reach without tooling. A hook is out of scope (owner decision 2).
- [The step nags] → It speaks only when something passes the test, and asks once per wrap-up.
- [A change abandoned with items in its notes] → They are lost with the folder. Rare; whoever abandons it can offer
  them as a chore. Not worth a core line.
- [Block cap raised] → Exactly one line, under owner decision 1; the next block line needs its own yes.
- [Planning-only plain sessions are not covered] → By design that install writes no block; its planning lead is.

## Migration Plan

Installed projects get the block line and the README paragraph when they next reinstall (a reinstall pull request,
which the gate already passes). This repository gets them only when the owner reinstalls after a release (profile);
until then its plain sessions are not covered. Its profile maps `knowledge` as "Not used yet", so its first capture
starts a page and the doc-map row. Rollback: revert the three files and the test's number.

## Open Questions

None. Q3 is settled in Decision 4 (notes row 4).
