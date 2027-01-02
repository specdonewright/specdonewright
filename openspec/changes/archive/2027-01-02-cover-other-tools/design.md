## Context

Why and what: [the proposal](proposal.md). `scripts/install.mjs` already joins the block sources of each installed layer
by file name, in layer order, into one marked block with one manifest hash. Only `CLAUDE.md` has a director source today.

The owner answered Q7 (review notes): the installed block's limit is soft at 10 lines, up to 12 after a recorded review,
and beyond that the owner is asked. The `any-session-rules` delta states it; Decision 3 says how it is tested.

## Goals / Non-Goals

**Goals:** a director install points every tool that reads `AGENTS.md` to the session rules; Claude Code loads them as
surely as today; an install without the layer is unchanged; the installed block's size is tested.

**Non-Goals:** proving anything under Copilot (R36); editing the session rules file; changing `install.mjs`; a release.

## Decisions

**1. The pointer is a new one-line source, `layers/director/blocks/AGENTS.md`.** The installer joins it after the delivery
text with no code change, so upgrade, drop, edited-block and hash handling are the ones already tested.
- Rejected: a line in the delivery source (names a file plain installs lack); an installer condition (new production code
  for what a file does).

**2. The `CLAUDE.md` import stays.** An import loads the file; a pointer asks a model to read it. A file under
`.claude/team/` that nothing imported was seen not to load ([headless lead page](../../../../docs/knowledge/headless-claude-lead.md)),
so dropping the import would weaken Claude Code. The cost is one extra line there, and "read it if not loaded" is meant
to avoid a second read.
- Rejected: an `@` import inside `AGENTS.md` replacing both. It is untried in Claude Code through two files, unknown in
  Copilot, and would put a proven path at risk to save one line.

**3. The tests hold only the ceiling, 12, with the rule's words beside the number.** In `scripts/block.test.mjs`, one
constant replaces both `<= 10` assertions on the delivery source ("The block sizes hold to Decision 12" and U5), which
is the whole block in a plain install:

```js
// Soft size limit of the installed AGENTS.md block, all its layers together: 10 lines. Up to 2 more (12) after a review
// of whether anything can be removed or compressed without losing valuable information, recorded in the change's notes.
// Beyond that, ask the owner. Nothing of value is cut to fit. Tests fail only past 12 (spec any-session-rules).
const BLOCK_CEILING = 12;
```

The installed three-layer block must be at most 12 (`scripts/installed-tree.test.mjs`, a comment pointing to that
constant) and must equal the delivery text plus exactly the pointer line. That equality, not the count, is what catches
a stray director line.
- Rejected: the delivery source stays at 10 (a hard limit for every plain install, which the owner's answer removes);
  a test that fails or warns past 10 (the review is read from the notes, and a warning nobody reads checks nothing);
  a shared constant in `helpers.mjs` (moves the rule's words away from the block's tests to save one repeated number).
- The review this change owes is done: review notes, "Block line review". No line is cut.

**4. The pointer's exact words** (one line, no longer than the longest delivery line):

```
- Talking with the owner, not acting as a lead or role: follow `.claude/team/director-session.md`; read it if not loaded.
```

"Acting as", not the proposal's "started as", settles Q5 without another line or an edit to the rules file. In a tool that
cannot start agents, the block already says to act only as one role for a step. During that step the pointer does not
apply; between steps, with the owner, it does. Where the rules hand work to a lead or role, the block's existing line says
to run those steps itself. The apprentice is a role by the block's own words, and the rules file tells it to skip the file.
- Rejected: spelling out "where you cannot start a role, take it yourself" (repeats a line of the same block, and would
  not fit on one line).

**5. Contributor guidance goes in this repository's `AGENTS.md`, after the end marker,** under a heading
`# Changing SpecDoneWright itself`, in the proposal's words. Text outside the markers is not hashed and an upgrade keeps it.
- Rejected: the principles (the owner's to change) and the block (installed projects do not need it).

**6. README: one added command, short notes.** As the proposal's part 2. The command uses the README's current tag; the
text says the pointer comes with the release after v0.1.9, because v0.1.9 itself does not have it.

## Lines added and cut, skills and core files

| File | Added | Cut |
|------|-------|-----|
| `layers/director/blocks/AGENTS.md` (new) | 1 | 0 |
| Skills, agents, `.claude/team/`, anything under `layers/*/.claude/` | 0 | 0 |

Net **+1** (limit 10). No file under any `.claude/` is edited, so the headless refusal is not met. Outside core: this
repository's `AGENTS.md` about +5, README, CHANGELOG and tests.

## Risks / Trade-offs

- [Another tool ignores the pointer, or does not load the block] → Not claimed; README and changelog say unproven.
- [A role started by another tool takes the pointer as its own] → "not acting as a lead or role", and the file repeats it.
- [A Claude Code session reads the file twice] → "read it if not loaded"; the worst case is one short read.
- [Later layers grow the block unnoticed] → the ceiling is now read on the installed block.
- [The block passes 10 with no review] → no test can see a review; the spec and the comment beside the number ask for it,
  and the change's reviewers read the notes.

## Migration Plan

- **Upgrade with the layer:** `AGENTS.md: updated`, `CLAUDE.md: unchanged`; an edited block stops the install as now. The
  profile does not change. Open sessions see it after a restart.
- **Upgrade without the layer:** nothing changes.
- **Drop the layer** (reinstall with `planning,delivery`): both blocks return to the delivery text, and the rules file goes
  with them, so no pointer is left to a missing file.
- **Older clone as installer** (before v0.1.9): it refuses two sources for one block before writing, as the v0.1.9
  changelog says; the file it names is now `blocks/AGENTS.md`. Say so in the new entry.
- **Rollback:** delete the one source file.

## Open Questions

None.

## Engineering notes

### Engineer

- No edit to `install.mjs` or any other file in the profile's security scope, so no security review is triggered. If one
  turns out to be needed, stop: the design is wrong.
- `installReal` installs `--ref HEAD`: **commit the new source before running the tests**, or they read the old tree.
- `scripts/installed-tree.test.mjs`:
  - The test "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md is as with delivery":
    rename its last clause, and replace the equality with: block = the delivery install's block + the exact pointer line.
    Assert the backticked path exists in the project, and that the block is at most 12 lines.
  - "Director: a plain planning,delivery install ...": also assert `AGENTS.md` does not contain `director-session.md`.
  - New: install all three layers, reinstall `planning,delivery` in the same project; both blocks equal a plain
    install's, and the check passes.
- `scripts/block.test.mjs`: Decision 3's constant and comment; both `<= 10` assertions use it.
- `scripts/install.test.mjs`: no change. Its joined-block tests use fixture text and the join does not depend on the name.
- Show each new assertion can fail: task 1.6 lists the breakages and what each must and must not fail.
- Renaming a test breaks "Checked by" text in the `director-layer` spec; the delta must quote the new names.
