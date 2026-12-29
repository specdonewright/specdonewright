## Context

The change adds one rule to the planning layer's README, one sentence to principle 9, and puts two weakened sentences
back ([proposal](proposal.md)). It is Markdown and one test file: no script, installer, schema or profile change.

The owner's rule applies to the change itself: each text is written whole, and a cap it would pass is flagged, not met
by shortening. The owner narrowed the rule to limits on written text (review notes, Owner decisions); the development
flow and security stay firm. Built already: the first section text (heading "Limits and rules serve the team"), the two
restored sentences and the Director's 31st line. This revision replaces the section.

## Goals / Non-Goals

**Goals:** the exact text of each edit; line counts; a test per shipped sentence that fails if a qualifier is dropped.

**Non-Goals:** changing any cap's number but the Director skill's; checking that a role follows the rule (no check can;
reviews are the backstop); the doubtful shortenings left to R51.

## Decisions

### 1. The section, `layers/planning/.claude/team/README.md`

Between the end of "Questions and the round cap" and "## Credentials", with one blank line after it, in place of the
built section. The [proposal](proposal.md#what-changes)'s text, wrapped at 120 like the rest of the file: heading,
blank, 9 text lines, blank.

```
## Limits on written text serve the team

Never weaken, cut or blur text that adds value to fit a limit on written text, such as a line cap on a skill, core file
or doc, whatever a handoff says. Keep it whole, stop on that item and flag it: the limit, what it costs here, and what
an exception would take. The owner decides, or the lead where the profile says so; until then the limit holds, and an
exception covers that case only. A limit that names the owner stays the owner's. Trimming what no longer earns its
place, with nothing of value lost, comes first and needs no flag. Other work goes on. If refused, do not reword it to fit:
if it cannot be written whole within the limit, report it as not done. A cap held in a test is a limit, not a check:
leave the test as it is until the yes, then change the number in the same change, with the reason beside it. This covers
written text only: the gate, checks, reviews, round caps, approvals, role boundaries, security, safety, credentials and
what may be made public stay firm.
```

The same text, once line wrapping is flattened, is in the proposal's quote and the test's string. A change to one is a
change to all three.

**A cap on code is not a limit on written text** (Q16, decided): the gate's 320 lines and other script caps are
development flow, so they stay firm under this rule; the owner's scope was doc edits, not development flow.

Why here: the README is read by every role on every run and is installed with planning alone. Rejected:
`delivery.md` (planning-only projects would not get it); a line in each role skill (copies drift); folding it into the
round-cap section (it is not about rounds).

### 2. The launch warning, `layers/director/.claude/skills/team-director/SKILL.md`

"confirm branch protection first." becomes "before launching, confirm branch protection covers all branches." No other
word changes. The owner approved a 31st line, so the launch command stays whole on one source line: 31 lines, +1 net
(as built). The cap's number in `scripts/director.test.mjs` is 31 in both tests that hold it, the reason beside it.
Rejected: rewrapping into 30 lines, which breaks the command inside its code span; trimming other words.

### 3. The shared-machine rule, `layers/delivery/.claude/team/delivery.md`

One sentence, "Never take over what the human is using.", after "stop and report." It goes after that sentence and not
after "real data", where the following "If it is held" would read as the thing the human is using. +1 line:

```
Before starting a server, an emulator or a test that writes data, take a port, device and data folder nothing else uses,
never the human's real data. If it is held, use another; if none is free, stop and report. Never take over what the
human is using. Record the pid at launch; stop only by that pid, never by name or pattern (`pkill`); never stop one you
did not start. A server or emulator left running between commands, or a run over Slow checks' long-run limit, starts
detached with a log file and a recorded pid, so the lead resumes from the pid and log if its shell is interrupted.
Specifics: the project's device-testing doc.
```

### 4. Principle 9, `docs/PRINCIPLES.md` (in the archive pull request)

Heading and figure unchanged. A new first bullet, before **Why** (+2):

```
- The limit serves the team: a role that cannot do the required work within it writes the work in full, flags what the
  limit costs and what an exception would take, and the owner decides. Nothing is weakened to fit.
```

**Enforced** names the new section (rewrapped, 0 net):

```
- **Enforced:** `delivery.md` step 11 (each design names, per file, the lines added and cut; a rule that no longer earns
  its place is deleted); the Architect's design and tasks name the counts, and the SQE and the final check verify them;
  the core README's "Limits on written text serve the team" states the rule for every role. Stated by the owner (an
  earlier "no net lines" rule relaxed to a cap of +10 per change); added as a principle by the owner.
```

### 5. Line counts

Counted with `git diff --numstat` against `origin/main`: the built `delivery.md` and Director skill, and the README
with the built section replaced by decision 1's in a scratch copy. `main` has not changed these three files since the
branch point.

| File | Added | Cut | Net |
|------|-------|-----|-----|
| core README | 12 | 0 | +12 |
| `delivery.md` | 5 | 4 | +1 |
| director `SKILL.md` | 2 | 1 | +1 |
| **Skills and core files** | | | **+14** |
| `docs/PRINCIPLES.md` (project doc, at archive; estimate) | 6 | 4 | +2 |

Caps:

- **Principle 9, 10 net lines: passed, 14, 4 over.** The narrowed section is as long as the built one. The lines buy the
  rule stated whole to every role (the README) and two restored sentences. Flagged: the owner approved 13 and then the
  31st line; the lead records the owner's word on 14 (Q12) before merge.
- **Director skill, test-held:** 31 of 31, the owner's yes.
- **AGENTS.md block, gate and check script caps, launch prompt.** Files not touched.

### 6. Tests

`scripts/limit-flags.test.mjs` reads the layer sources, whitespace flattened. The only existing test changed is the
Director skill's cap number (decision 2).

- **Section:** exactly one `## Limits on written text serve the team` heading, and its whole body **equals** decision
  1's text. Equality fails if any qualifier is dropped or a loophole is
  added.
- **Shared machine:** the section includes `stop and report. Never take over what the human is using. Record the pid`.
  The neighbouring words stop a qualifier being appended to the sentence.
- **Director:** the skill includes `Forced and delete pushes are not fully blocked: before launching, confirm branch
  protection covers all branches.`, full stop included.

Rejected: asserting two key words (how both sentences were shortened with tests green). Rejected: a test of principle 9
(a project doc, the owner's). These check the text a role is given, not that the role follows it.

### 7. What takes effect when

- **At merge of the archive pull request:** principle 9's sentence, for work in this repository.
- **After a release, and the owner's reinstall from its tag:** the README section and the shared-machine sentence, for
  the team working here and for other projects on their own reinstall. The launch warning reaches only a project that
  installs the director layer. `CHANGELOG.md` is written at release.

## Risks / Trade-offs

- A role does not notice it is weakening something → reviews; no check can prove it.
- "Adds value" is not defined → "weaken, cut or blur" catches the case that prompted this; a role calling a behaviour
  of no value is for review to catch.
- More flags reach the owner (works against S9) → only text that would be weakened is flagged, and other work goes on.
- The equality test makes any later rewording of the section a test edit → intended: its wording is the owner's.

## Migration Plan

None beyond release and reinstall. Rollback is a revert.

## Open Questions

None block the rework. Before merge, the owner's word on the new section's words (Q15) and the line figure (Q12), in
[review-notes.md](review-notes.md).

## Engineering notes
