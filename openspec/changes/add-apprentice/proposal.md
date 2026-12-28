## Why

When an owner does a software task themselves, with a session helping as they direct it, what was done, how, why and how
to show it works mostly stays in that session and is lost. This delivers roadmap item R49 and serves S8 (knowledge is
captured as it is learned).

## What Changes

- **A new role the owner starts:** the owner runs `/team-apprentice` in their own session and names the task. It never
  starts by itself. The owner leads the work; the session does what they ask, as usual, and the apprentice follows.
- **It asks, and the owner may pass.** At natural breaks it asks short questions, mostly about why and about proof. A
  question the owner passes is recorded as passed and not asked again.
- **One record, kept with the change:** `apprentice-notes.md` in the change's folder, which the apprentice creates if
  there is none. It holds:
  - **What** was changed, and **how**;
  - **Why**, including choices made and ruled out;
  - **How to prove it:** each check, and whether it was run and what it showed. A check not run is marked unverified;
  - what the owner said, kept apart from what the apprentice inferred;
  - **Held for later:** each next step not taken now, with why and what would do it.
- **It never starts another agent on its own.** When a role or other agent would help, it says which and why, and the
  owner answers yes or hold. On yes it starts only what was agreed to; `team-lead` it never runs itself, and the owner
  starts it in a fresh session. Hold, or no clear answer, adds a line under Held for later.
- **It offers the extraction** when the work ends, or when the owner asks: two roles read the record and propose what to
  keep from it. On yes, Product reads it for domain knowledge and roadmap items, and the Architect for architecture and
  technical knowledge. Their proposals are written in the record, and the owner accepts or rejects each. The extraction
  edits no roadmap, knowledge page or other doc.
- **It can be picked up again:** started on the same change, it reads the record and reminds the owner of what is held.
- **The owner checks the record** at the end, or whenever they ask, and corrects it. It is committed with the change,
  so credentials, personal data and customer data are never recorded, and the owner reads it before any commit; asking
  for the commit does not count as reading it.
- **It says what the pull request still needs:** at the end, in a project that runs the pull-request gate, it names
  what the change still lacks, so a failing check is not a surprise.

### Left out of this first version

- Writing the proposal, design, specs, test plan or tasks from the record.
- Any change to the pull-request gate. The owner has decided that the record is extra: a project that runs the gate
  still needs those artifacts before the change's pull request passes.
- Having `team-lead` or other roles read the record unprompted.
- Applying an accepted proposal. It is marked accepted in the record, and applying it is left to the owner or to a
  later change.
- Seeing work done outside the session, unless the owner tells it; watching in the background.
- Work that is not a software change; comparing or learning across tasks; usage and cost records; launching from the
  Director.

The first two would each be a change of their own, proposed after the owner has used this one.

## Capabilities

### New Capabilities

- `apprentice`: an owner-started session that follows the owner's task, asks questions they may pass, records what, how,
  why and how to prove it with the change, holds next steps for later, offers the extraction of proposals from the record,
  and starts no agent without the owner's yes.

### Modified Capabilities

- `any-session-rules`: the rules every session loads still forbid writing a change's code outside a role, and now say
  that the apprentice, when the owner starts it, is such a role.

## Impact

- **Delivery layer** (`layers/delivery/`): one new skill, `team-apprentice`, and as little as possible elsewhere so that
  a session knows a task under the apprentice is not one to run through `team-lead`.
- **Technical:** one line of the `AGENTS.md` block is reworded (no line added); the tests in `scripts/` gain a file for
  the skill and small additions beside it.
- **Installed projects:** installing or reinstalling the delivery layer adds that skill, once a release holds it. The
  owner has decided to release as soon as this merges; the tag and each reinstall stay the owner's.
- **A command the skill runs by itself:** in other projects, once the owner has started it, the skill runs one fixed
  command of its own, taking no input, so that Claude Code asks the owner before its agent tool starts an agent. No skill
  here does that today. The owner has approved it, with a Security read.
- **Not changed:** the installer's code, the gate, the schema and the other roles. No new dependencies.
- **Size:** a new skill goes over the limit of 10 net lines per change (principle 9). The owner allowed up to 65 net
  lines in all, and later more where a line adds value.
