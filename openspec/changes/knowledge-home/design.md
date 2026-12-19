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
   Rejected: Product (further from how the product works). Pending the owner's yes (review-notes question 1).
3. **One short paragraph beside "One home per fact", not a new section.** Both rules are about where a fact lives, and
   it keeps the cost small. Rejected: a new "Knowledge" section (more lines, more to read each session, against S4).
4. **Limit: about 150 lines a page, a default the profile may change.** "Soft": nothing checks it; the rule is
   "shorten before adding; a page over the limit may not grow". Rejected: a hard limit with a check (non-goal) and a
   limit per entry (the issue's page grew by entries, not by one long one). Pending the owner (question 2).
5. **No variant labels in the core** (question 3): they are project knowledge.
6. **This repo's profile gets a row at archive:** `| knowledge | Not used yet: no knowledge pages |`. +1 line, a
   profile edit, not a core file.

## Edits and size

| File | Added | Cut | Net |
|------|-------|-----|-----|
| `layers/planning/.claude/team/README.md` | 7 | 0 | +7 |
| `templates/team-profile.md` | 1 | 0 | +1 |
| skills | 0 | 0 | 0 |
| **Core files and skills, total** | 8 | 0 | **+8** |
| `docs/process/team-profile.md` (profile, at archive) | 1 | 0 | +1 |

Each change is under 10 net lines, so the owner's yes is not needed for size. The owner still confirms the owner and
the number.

### Edit 1: README doc roles table

Add after the `trials` row (1 line):

```
| knowledge | Lasting facts about how the product works, each linked to its source | Architect; Product reviews |
```

### Edit 2: README, after the "One home per fact" paragraph (blank line, then 5 lines)

```
**Knowledge pages.** A page holds a fact only if it is lasting and a future session needs it, it is not already in
code, a spec or an evidence record (a trial log, a finding, a change's notes), and it links to its source. Method, run
narrative, dated logs, commands and reasoning that matters to one change stay in the change, linked; nothing is dropped.
**Soft size limit:** about 150 lines a page. Shorten before adding; a page over the limit may not grow. A profile may
set another number.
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
- 150 may be too small or large → it is a default; a profile changes it.
- Existing installed projects keep long pages until they tidy them → non-goal; reinstall brings the rule only.

## Migration Plan

None. Installed projects get the text at the next reinstall. Rollback: revert the edits.

## Open Questions

Owner: the role's owner (Architect) and the page limit (150). Both in `review-notes.md`.
