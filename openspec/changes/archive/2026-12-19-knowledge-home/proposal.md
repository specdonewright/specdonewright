## Why

The doc roles have no home for "how the product works". With no rule for what to keep or how big a page may grow, a
project's knowledge page reached about 600 lines with about 60 dated entries, full of run narrative, commands and
reasoning that belongs to one change, with few links to where the detail lives
([issue #18](https://github.com/specdonewright/specdonewright/issues/18)). Knowledge learned outside a change is
also lost. Agents then read more and find less.

Delivers roadmap item **R39**. Serves **S8** (knowledge captured and kept short), **S4** (each role reads only its own
docs, so few tokens and little noise) and **S6** (findings go back into the plan).

## What Changes

- The core README's doc roles table gets a **knowledge** role: lasting facts about how the product works, with an owner.
- Beside "One home per fact", the README states the **admission test**. A page holds a fact only if all are true:
  - it is lasting, and a future session needs it;
  - it is not already in code, a spec or an evidence record (a trial log, a finding, a change's notes);
  - it links to its source.
  Method, run narrative, dated logs, commands and reasoning that matters only to one change stay in the change.
  Nothing is dropped silently: what is kept out stays where it is, linked.
- The README also states a **soft size limit per page**: shorten before adding, and a page over the limit may not
  grow. The limit is a default the profile can change.
- The template profile's doc map says to add a row for the knowledge role, or to say it is not used.

## Capabilities

### New Capabilities
- `knowledge-home`: the knowledge doc role, its owner, the admission test and the soft size limit per page, as the
  core README states them.

### Modified Capabilities
<!-- None: no existing spec covers the doc roles. Architect to confirm against openspec/specs/. -->

## Impact

- Likely files: `layers/planning/.claude/team/README.md` (one table row and one short paragraph),
  `templates/team-profile.md` (a line in the doc map hint), and `docs/process/team-profile.md` (a doc map row, at
  archive). No code and no installer change. `layers/delivery/.claude/team/delivery.md` stays as it is.
- Size: about +8 net lines in core files (README about +7, template about +1), none in skills. Under the 10-line
  limit; the design lists the exact counts.
- Installed projects get it when they next reinstall.

## Non-goals

- **R40**, capturing knowledge at the end of a session (and the chore path for edits made outside a change), is out of
  scope. It is `blocked by R39` and comes next.
- Tidying any project's existing knowledge pages, and any automated check of page size.
- Naming a project's own labels (such as which variant a fact applies to): that is project knowledge, for the profile.
