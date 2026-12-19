## Why

Knowledge learned in a session that is not a change (ad hoc testing, debugging, investigation) never reaches the docs
([issue #18](https://github.com/specdonewright/specdonewright/issues/18)). Delivery promotes docs only at archive, and
a docs-only edit is a chore that someone has to think to make. So the lesson is lost when the session ends.

Delivers roadmap item **R40**, which was blocked by R39 (done: the knowledge role and its "Knowledge pages" rules).
Serves **S8** (knowledge captured and kept short), **S5** and **S6** (findings go back into the plan).

## What Changes

- At the end of a session, the agent asks itself one question: did we learn something lasting? It applies the README's
  "Knowledge pages" test and does not repeat it. If nothing passes, it says nothing: the step is shown only when
  something lasting was learned.
- If something passes, the agent shows a short list (each item one line, with the page it goes on and its source) and
  asks once. One "yes" applies the whole list.
- **Inside a change**, a "yes" puts the items in the change's `review-notes.md` under a "Knowledge to promote" heading.
  The Architect's pre-archive review writes them to the knowledge pages, in the archive pull request, with the other
  doc edits.
- **Outside a change**, a "yes" makes a docs chore: the edit, a pull request, and the one line the chore rules ask for.
  The user does not have to think of it.
- **Where it applies:** a `team-lead` run (inside a change), a `team-planning-lead` run (outside a change), and a plain
  session with no skill. Only the rules block that every session loads reaches the plain session, so the change adds one
  line to that block. Without it the issue #18 case, a plain ad hoc session, stays uncovered.
- A plain session has no marked end. The line says to ask when a piece of work wraps up or the user signals they are
  done, not after every turn.

## Capabilities

### New Capabilities
- `knowledge-capture`: the end-of-session capture step: when it is shown, what it offers, how one "yes" applies it, and
  where the items go inside and outside a change.

### Modified Capabilities
<!-- None: no existing spec covers the doc roles or sessions. Architect to confirm against openspec/specs/. -->

## Impact

- Likely files, with estimated net lines in skills and core files:
  - `layers/planning/.claude/team/README.md`: a short "Capturing knowledge" paragraph beside "Knowledge pages", about +5.
  - `layers/delivery/.claude/team/delivery.md`: step 7 says the pre-archive review promotes the notes' "Knowledge to
    promote" items; Chores says a capture chore is a chore, about +2.
  - `layers/delivery/blocks/AGENTS.md`: one line, about +1. This is the file the installer writes into a project.
  - Skills (`team-lead`, `team-planning-lead`): none expected; they point to the README rule. The design confirms.
  - Total about +8, under the 10-line limit.
- **The block edit changes what the installer writes into a project.** That is an escalation trigger in the profile;
  see Q1 in the review notes. Installed projects get it when they next reinstall.
- No code and no installer logic change.

## Non-goals

- Tidying existing knowledge pages, or any automated check that capture happened.
- Changing the admission test or the size limit (R39).
- Capturing anything other than lasting knowledge, such as status, decisions or retro points; they have their own homes.
