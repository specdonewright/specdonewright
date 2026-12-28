## Context

The change adds one rule to the planning layer's README, one sentence to principle 9, and puts two weakened sentences
back ([proposal](proposal.md)). It is Markdown and one test file: no script, installer, schema or profile change.

The owner's rule applies to the change itself: each text is written whole, and a cap it would pass is flagged, not met
by shortening. Two answers are open (review notes Q8 and Q10). This design writes Q8 (a) and leaves Q10's sentences
as a separate block, not decided.

## Goals / Non-Goals

**Goals:** the exact text of each edit; line counts; a test per shipped sentence that fails if a qualifier is dropped.

**Non-Goals:** changing any cap's number or any existing test; checking that a role follows the rule (no check can;
reviews are the backstop); the doubtful shortenings left to R51.

## Decisions

### 1. The section, `layers/planning/.claude/team/README.md`

Inserted between the end of "Questions and the round cap" and "## Credentials", with one blank line after it.

Q8 (a), 8 added lines (heading, blank, 5 body, blank):

```
## Limits and rules serve the team

Never weaken, drop or blur required work to fit a limit or a process rule, whatever a handoff says. Keep the work whole
and flag it: the rule, what it costs here, and what an exception would take. The owner decides, or the lead where the
profile says so; until then the rule holds, and an exception covers that case only. This does not open the gate, the
checks, safety, credentials, what may be made public or who approves what: those hold, and changing one is the owner's
call, in a change of its own.
```

Under Q8 (b), 7 added lines: the last sentence is "This does not open the gate, the checks, safety, credentials or
what may be made public: those hold." (4 body lines). Product then removes "who approves what" and "made as its own
change, not argued during another" from `limit-flags`, with the scenario "Approval is not moved" and the last line of "A
firm rule in the way", and tasks 1.1 and 2.1 use the (b) text.

**Q10, not decided.** Neither (a) nor (b) states several requirements of `limit-flags`: trimming first, a limit that
names its outcome, other work going on, a refusal, an owner-named limit and a test-held cap. Without them those
requirements ship nowhere. If the owner says yes, the section under (a) is this, 12 added lines (4 more):

```
## Limits and rules serve the team

Never weaken, drop or blur required work to fit a limit or a process rule, whatever a handoff says. Keep the work whole
and flag it: the rule, what it costs here, and what an exception would take. The owner decides, or the lead where the
profile says so; until then the rule holds, and an exception covers that case only. A limit that names the owner stays
the owner's. Trimming what no longer earns its place, with nothing required lost, comes first and needs no flag, and a
limit that already says what happens at it is followed as written. Work that does not depend on the answer goes on.
Refused, the work is not reworded to fit: if it cannot be done whole within the rule, report it as not done. A cap held
in a test is a limit, not a check: leave the test as it is until the yes, then change the number in the same change,
with the reason beside it. This does not open the gate, the checks, safety, credentials, what may be made public or who
approves what: those hold, and changing one is the owner's call, in a change of its own.
```

Why here: the README is read by every role on every run and is installed with planning alone. Rejected:
`delivery.md` (planning-only projects would not get it); a line in each role skill (copies drift); folding it into the
round-cap section (it is not about rounds).

### 2. The launch warning, `layers/director/.claude/skills/team-director/SKILL.md`

"confirm branch protection first." becomes "before launching, confirm branch protection covers all branches." The
**Launch:** paragraph is rewrapped; no other word changes. 0 net lines, the file stays at 30:

```
**Launch:** run `git worktree add .claude/worktrees/<change> -b change/<change>` from the project root, then `node
.claude/team/director.mjs launch <change> <tier> <mode>`, the model as the tier (`haiku`, `sonnet`, `opus`). Mode, only
as the owner says: `default` (fixed list), `allow-all` (any one command but forced pushes: it trusts the lead with every
shell command, the owner's `gh` token included, and does not stop a determined way round the deny list) or `manual` (a
window; the owner answers prompts; no cap; cost from the usage reader). It refuses a bad input, a missing worktree, or a
change running or unchecked. The project's own Claude Code settings still apply on top: tell the owner; add no rule.
Forced and delete pushes are not fully blocked: before launching, confirm branch protection covers all branches.
```

One cost, stated so it is not hidden: the launch command now breaks between `node` and the script path inside its code
span. It renders the same and the existing tests still match. Keeping the command on one source line takes a 31st line,
which the tests' cap of 30 does not allow without the owner's yes. The design does not ask for it; the owner may.
Rejected: trimming other words.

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
  the core README's "Limits and rules serve the team" states the rule for every role. Stated by the owner (an earlier
  "no net lines" rule relaxed to a cap of +10 per change); added as a principle by the owner.
```

### 5. Line counts

| File | Added | Cut | Net: Q8 (a) | Net: (a) with Q10 |
|------|-------|-----|-------------|-------------------|
| core README (a) | 8, or 12 | 0 | +8 | +12 |
| `delivery.md` | 6 | 5 | +1 | +1 |
| director `SKILL.md` | 7 | 7 | 0 | 0 |
| **Skills and core files** | | | **+9** | **+13** |
| `docs/PRINCIPLES.md` (project doc) | 6 | 4 | +2 | +2 |

Under (b) the core total is +8 (+12 with Q10's sentences).

Caps:

- **Principle 9, 10 net lines.** Not passed under (a) or (b): it counts skills and core text, and `PRINCIPLES.md` is
  neither. (With the project doc counted it would be +11 under (a).) **With Q10 it is passed: +13, 3 over.** The lines
  buy the six requirements listed in decision 1, stated to every role. Flag for the owner; not decided here.
- **Director skill, 30 lines (test-held).** Not passed; see decision 2 for what a 31st would buy.
- **AGENTS.md block, gate and check script caps, launch prompt.** Files not touched.

### 6. Tests

A new `scripts/limit-flags.test.mjs`, reading the layer sources, whitespace flattened. No existing test changes.

- **Section:** exactly one `## Limits and rules serve the team` heading, and its whole body **equals** the approved
  text (the string in decision 1 for the answered variant). Equality fails if any qualifier is dropped or a loophole is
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
- "Required work" is not defined → "weaken, drop or blur" catches the case that prompted this; a role calling a
  behaviour optional is for review to catch.
- More flags reach the owner (works against S9) → only work that would be weakened is flagged, and other work goes on.
- The equality test makes any later rewording of the section a test edit → intended: its wording is the owner's.

## Migration Plan

None beyond release and reinstall. Rollback is a revert.

## Open Questions

Q8 and Q10 in [review-notes.md](review-notes.md). Apply waits for both.

## Engineering notes
