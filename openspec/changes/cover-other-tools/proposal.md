## Why

The director layer's session rules (how the session you talk to agrees a plan, hands work over and wraps up) reach
only Claude Code, and a copied README install command leaves them out. The owner asked for both to be fixed now, and for
SpecDoneWright to say how a change serves Claude Code and GitHub Copilot alike.

No roadmap row covers this; it is the owner's request (R36, Copilot's role agent files, is separate and unchanged). It
serves S1 (the same process whichever tool starts the work) and S9 (the owner steers from one place).

## What Changes

**1. Other tools are pointed to the session rules.**

- A project that installs the director layer gets one more line in its `AGENTS.md` block, naming
  `.claude/team/director-session.md` and telling the session the owner talks to, not a lead or a role, to follow it.
  Suggested wording, for the design to settle:
  "- If the owner is talking to you, and you were not started as a lead or role, follow `.claude/team/director-session.md`."
- A project without the director layer gets no new line. The session rules file itself does not change.
- A pointer asks a model to read a file; it does not load it. Claude Code keeps loading the file as surely as it does
  today. Whether its existing import in `CLAUDE.md` stays beside the pointer is for the design.

**The block's size limit.** The installed `AGENTS.md` block is 10 lines today, and its tested limit is a flat 10. With
the director layer it becomes **11**; without it, it stays 10. The owner has decided that the limit is soft, like the
docs files' limit, so that a valuable addition is not lost to a number (review notes, Q7):

- The soft limit is 10 lines.
- Up to 2 lines more (12) are allowed after a review of whether anything can be removed or compressed without losing
  valuable information. The review is recorded in the change's notes. Trimming what no longer earns its place, with
  nothing of value lost, comes first; nothing is weakened to fit.
- Beyond 12, the owner is asked.
- The test reads the installed block and fails only past 12. No test checks that the review happened.

This change makes that review before it adds the line: each of the 10 delivery lines is looked at for removal or
compression, and the result is recorded in the notes. The 11th line is allowed once that is done.

**2. The README shows the three-layer command.**

- "Adding the director layer" gets its own copy-paste command with `--layers planning,delivery,director`.
- The delivery layer's command, the upgrade command and the developer form stay as they are, each with a short note
  saying to add `,director` if you want or already have that layer. The planning-only command is unchanged.
- The README sentence saying other tools get no session rules is replaced: they are pointed to the file, and that a
  tool follows the pointer is not proven.

**3. Guidance for serving both tools.** These two lines go in this repository's own `AGENTS.md`, outside the installed
block, where every tool reads them and an upgrade never overwrites them:

> When you change SpecDoneWright, make it serve Claude Code and Copilot alike wherever possible: put an instruction in
> `AGENTS.md` or the fitting tool-neutral file, and in `CLAUDE.md` only if it must live there and is specific to Claude.

It is for whoever changes SpecDoneWright. Projects that install it get no new rule from it, and no principle changes.

**A tool that cannot start agents.** Its session is already told to run `team-lead`'s steps itself, one role at a time.
With the pointer it also reads the session rules. The intended reading:

- While doing a lead's or role's step, it is that role and ignores the session rules, as the rules file says.
- When talking with the owner, the plan, the question about new work, parking, the record and the wrap-up apply.
- Where the rules say to hand work to a lead or role, it takes that role itself. It cannot launch or watch a
  background lead.

This is unproven and no shipped sentence says it in so many words. If the design finds it needs saying, it goes on the
pointer line, not in the rules file.

**What cannot be tool-neutral.** The launcher (`/team-director`) starts headless Claude Code sessions only. Copilot's
own role agent files are not built (R36).

**Not proven.** Nothing here has been run under Copilot: not that it loads the block, follows the pointer or follows the
rules. The changelog entry says so.

**Out of scope.** Copilot's agent files and the check of what Copilot loads (R36), including the README's "GitHub
Copilot" section; a launcher for other tools; a release, which the owner times. Installed projects get the pointer only
when a release holds it and they upgrade.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `director-layer`: the layer also adds one line to the `AGENTS.md` block, pointing to the session rules; without the
  layer, or after dropping it, the line is absent. Its Purpose and the "block is the same" scenario change with it. If
  the design removes the `CLAUDE.md` import, that requirement changes too.
- `any-session-rules`: gains the block's size limit as a requirement. It is the block's rule, whichever layer adds a
  line, and no spec states it today.

## Impact

- **Users with the director layer:** after upgrading, one more line in `AGENTS.md`. No change to the profile.
- **Users without it:** no change.
- **This repository:** two lines in `AGENTS.md` for contributors, and the README and changelog text above.
- **Technical (Architect):** one new source, `layers/director/blocks/AGENTS.md`, joined by the installer as it stands: no
  change to `install.mjs` or other production code, and nothing under `layers/*/.claude/`. Tests in
  `scripts/installed-tree.test.mjs` and the block size test in `scripts/block.test.mjs` change. Core text grows by 1 net
  line, unless the review finds lines to remove or compress. The `CLAUDE.md` import stays (design, Decision 2).
