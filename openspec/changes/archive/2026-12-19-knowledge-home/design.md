## Context

The core README (`layers/planning/.claude/team/README.md`) has a doc roles table and a "One home per fact" paragraph,
but no role for lasting facts about how a product works (issue #18). Proposal: `proposal.md`. This is a docs-only
change to the planning layer's README and the profile template. No skill, schema, installer or test changes.

## Goals / Non-Goals

**Goals:** a `knowledge` role with an owner; the admission test; a soft size limit per page; the template doc map hint.

**Non-Goals:** R40 (session-end capture), tidying existing pages, any automated size check, project labels such as
variants.

## Decisions

1. **The role goes in the planning README's table, not delivery.md.** Any project with the planning layer may keep
   knowledge pages, and a planning-only install may not name a delivery-only role. Rejected: a delivery row (breaks
   that rule). The doc-role test reads the table's first cells, so a new row needs no test change.
2. **Owner: Architect, Product reviews.** The Architect already owns architecture and works with the engineers.
   Rejected: Product (further from how the product works). The owner confirmed it (review-notes, Q1 closed).
3. **One short paragraph beside "One home per fact", not a new section.** Both rules are about where a fact lives, and
   it keeps the cost small. Rejected: a new "Knowledge" section (more lines, more to read each session, against S4).
4. **Limit: about 250 lines a page, a default the profile may change, with three checks before any line is added.**
   The owner set 250 (not 150) and strict rules: the line is worth a future session's tokens; it belongs in the
   knowledge page, not the architecture doc (it may point there or to an OpenSpec change); and the page is read first,
   so stale text is removed or shortened. "Soft": nothing checks it; a page over the limit may not grow. Rejected: a
   hard limit with a check (non-goal) and a limit per entry (the issue's page grew by entries, not by one long one).
   Q2 closed.
5. **No variant labels in the core** (question 3): they are project knowledge.
6. **This repo's profile gets a row at archive:** `| knowledge | Not used yet: no knowledge pages |`. +1 line, a
   profile edit, not a core file.

## Edits and size

| File | Added | Cut | Net |
|------|-------|-----|-----|
| `layers/planning/.claude/team/README.md` | 9 | 0 | +9 |
| `templates/team-profile.md` | 1 | 0 | +1 |
| skills | 0 | 0 | 0 |
| **Core files and skills, total** | 10 | 0 | **+10** |
| `docs/process/team-profile.md` (profile, at archive) | 1 | 0 | +1 |

The core-and-skills net is +10: at the limit, not over it, so the owner's yes is not needed for size. The owner has
already confirmed the owner and the number.

### Edit 1: README doc roles table

Add after the `trials` row (1 line):

```
| knowledge | Lasting facts about how the product works, each linked to its source | Architect; Product reviews |
```

### Edit 2: README, after the "One home per fact" paragraph (blank line, then 7 lines)

```
**Knowledge pages.** A page holds a fact only if it is lasting, a future session needs it, no code, spec or evidence
record (a trial log, a finding, a change's notes) already holds it, and it links to its source. Method, run narrative,
dated logs, commands and one change's reasoning stay in the change, linked; nothing is dropped. **Soft size limit:**
about 250 lines a page; a profile may set another number. Before adding a line: (a) it passes the test above and is
worth a future session's tokens; (b) it belongs here, not in the architecture doc (a line may point to architecture or
an OpenSpec change for detail); (c) read the page, and remove or shorten what is stale or no longer earns its place.
A page over the limit may not grow.
```

### Edit 3: `templates/team-profile.md`, doc map comment

Add one line after the `planning-notes` example (inside the comment):

```
Add a knowledge row for each page of lasting product facts, or write it as not used: | knowledge | Not used |
```

### Edit 4: `docs/process/team-profile.md` doc map, at archive

Add after the `trials` row:

```
| knowledge | Not used yet: no knowledge pages |
```

## Risks / Trade-offs

- A soft limit nothing checks may be ignored → the Architect's final check reads pages in the doc map; R40 adds the
  capture step that makes pages grow.
- 250 may be too small or large → it is a default; a profile changes it.
- Existing installed projects keep long pages until they tidy them → non-goal; reinstall brings the rule only.

## Migration Plan

None. Installed projects get the text at the next reinstall. Rollback: revert the edits.

## Open Questions

None. The owner closed both (owner: Architect; limit: about 250 lines) in `review-notes.md`.
