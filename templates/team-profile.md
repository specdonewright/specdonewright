# Agent team profile: <project>

<!-- The project's own profile for the agent team in .claude/team/. Copied once at install, then the project's to edit.
Each section says which layer reads it: planning, delivery, or both. Fill the planning sections first; a delivery
section can wait until the delivery layer is installed. Keep the profile to decisions and links, not history; milestones
live in the roadmap. Delete these comments as you fill the sections. -->

**Status:** <!-- for example: experimental, version 0, updated <date> -->

## Vision and strategy

*Layer: planning.*

Every role works toward this. Give the vision and strategy in a few lines and link [the vision doc](<path to the
vision doc>).

## Doc map

*Layer: planning; the delivery layer adds its rows.*

| Doc role | File |
|----------|------|

<!-- One row per doc role in .claude/team/README.md, and in .claude/team/delivery.md with the delivery layer. Fill at
least vision and roadmap before calling Product or the Architect. Link paths are relative to this profile
(docs/team-profile.md): docs/VISION.md is written VISION.md, and a ROADMAP.md at the root ../ROADMAP.md. Example rows
(replace <path>):
| vision | [<path>](<path>) |
| roadmap | [<path>](<path>) |
Add planning-notes only if planning runs' notes go somewhere other than docs/planning/:
| planning-notes | [<path>/](<path>/) |
Add a knowledge row for each page of lasting domain or product facts, its link text naming the subject, or write it as
not used: `| knowledge | Not used |`. Not used means no page is kept; the check still runs.
-->

## Roles

*Layer: planning (Product, the Architect); delivery (the other roles).*

<!-- Which roles are enabled, any project additions per role, and any engineer disciplines. -->

**Models.** Edit this rule to suit the project. A profile with no model rule means every role runs on Sonnet. Name
tiers (Sonnet, Opus), not ids: the core README's "Which model" table gives each tool's id. If a tool renames a model,
override its row here, in the same table form.

- Sonnet for every role, Security included.
- Exceptions, on Opus: the Architect's review, design, tasks and design amendments of a Complex change; the Data
  engineer's design notes and amendments.
- **Rating:** the change is rated from the drafted proposal, and again if its scope changes. It is Complex if it adds a
  new technique, touches stored data or sync, sign-in or data leaving the system, spans several modules or changes a
  design decision, or has open questions or a spike.
- The Architect also moves up to Opus on an open design question, at the round cap, or on design rework.

## Security scope

*Layer: planning (hard stops); delivery (production code, what Security reviews).*

**Production code.** <the paths that handle sign-in, payment or user data>. Security reviews only a pull request that
touches them; edit the list to suit the project.

**Hard stops.** A real secret (a password, key, session token or payment detail) written into code, a commit or a log.
A hard stop stops the work until the human clears it.

**Not a finding.** A risk that does not say what real credentials, money or user data it exposes, and how.

## Escalation triggers (in addition to the core's)

*Layer: planning.*

<!-- What the agents stop and ask about in this project. With the delivery layer, also the project's usual manual
steps. -->

## Checkpoints

*Layer: delivery.*

<!-- Where the human reviews before work moves on, if anywhere; how pull requests are merged, and the command that waits for their checks.
Also the command that repoints an archived change's relative links, if the project has one; with none, the lead follows the fixed rule in delivery.md. -->

## Slow checks

*Layer: delivery.*

<!-- Optional, and the owner's choice. Mark each slow check, such as a device suite, a browser run or a long integration
suite: gate (it runs in the change and blocks the merge) or after-merge (it runs in the background on the merged code,
within a cap in minutes, and never blocks). A check not named here is gate. Also optional: a long-run limit in minutes
(30 if unset; a run estimated over it moves after merge unless the owner says yes to it in the change), and where
findings go if not the issue tracker. Example, off until copied out of this comment:
- Device flows on the emulator: after-merge, cap 60 minutes.
- Long-run limit: 30 minutes. -->

## Token budget

*Layer: planning (a spike); delivery (a change).*

Default numbers; keep or change them. Going over stops nothing.

- A planning or review agent past about 100k is not continued; a fresh one starts with a narrow prompt.
- A build group one agent cannot finish in about 150k is split.
- A spike gets about 150k.
- An apply step that edits an existing doc gets about 60k. Rewrite a long doc a few sections per run, not in one pass.

## When to call each role

*Layer: delivery.*

<!-- Which roles run on every change, and which only when a change touches their area. -->

## Director session
<!-- Only with the director layer. Changes to `.claude/team/director-session.md`: paths, defaults, a voice front.
     `Director session: not used` turns the rules off. Delete this section to keep the defaults. -->

## Trial

*Layer: planning and delivery, only while the team is on trial.*

<!-- What is being trialled, where the results are logged, and the rubric. -->

### Rubric

<!-- The items scored, and who scores each. -->
