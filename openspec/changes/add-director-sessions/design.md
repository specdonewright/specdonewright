## Context

The [proposal](proposal.md) is approved, its rules text and 61 core lines included. This design settles how the rules
reach a session, what the installer does with two block sources for one file, and the order of work.

Today (`scripts/install.mjs`):

- `run` reads each layer in `LAYER_ORDER`. A path under `blocks/` goes into a `blocks` map by file name, everything else
  into `files`. A second layer with the same block name stops the install: `Two layers both provide blocks/<name>.`
- `planBlocks` gets one text per file name. It compares the installed block with that text and with the hash in the old
  manifest, and plans created, added, updated, unchanged or removed. All refusals come before any write.
- Files the old manifest lists and the new install does not are removed, with their empty folders.
- `check.mjs` hashes the text between the markers and compares it with the manifest. It knows nothing of layers.

The director layer holds two files and no `blocks/` folder. `.director/` belongs to the launcher, which writes
`.director/.gitignore` (holding `*`) on every launch. It never reads or writes `handoff.md`.

## Goals / Non-Goals

**Goals:**

- A three-layer install loads the rules file through the `CLAUDE.md` block; every other install is unchanged.
- Dropping the director layer takes out the file and the line, and nothing else.
- The installer change is small enough for Security to read whole.

**Non-Goals:**

- Any change to `check.mjs`, `gate.mjs`, `director.mjs`, the Director skill, the markers or the manifest's shape.
- A check that a session followed the rules.

## Decisions

### 1. Block sources for one file are joined, in layer order, into one block

When a second layer has a source for the same name, its text is appended to the first's instead of stopping. Each source
is normalised first, as now (LF, exactly one final newline), so the join needs no separator and adds no blank line. The
three-layer `CLAUDE.md` block is:

```
@AGENTS.md
@.claude/team/director-session.md
```

Only the place in `run` that fills the map changes. `planBlocks` still gets one text per name, so its refusals, hashes,
line-ending handling and markers stay as they are, and `check.mjs` needs no change. A file with one source gives the
same bytes and the same hash as today. Two layers with the same **file** path are still refused: joining files would be
meaningless, and one would silently win.

The join applies to any block name, not only `CLAUDE.md`. A special case would be more code, and what the real layers
ship is pinned by a test (decision 5).

*Rejected:*
- **A marked block per layer.** Two begin markers are what the installer and `check.mjs` refuse as malformed. Both would
  change, and so would every earlier version's reading of the file.
- **The line in the delivery layer's source.** A delivery install would import a file it does not have.
- **The director layer carrying a whole replacement block.** It would repeat `@AGENTS.md`, and go stale when the
  delivery layer's block changes.
- **The line in the `AGENTS.md` block.** That file is for every tool, and the import is Claude Code's.

### 2. Reinstall, upgrade and dropping the layer need no new code

| Case | Result |
|---|---|
| Three layers again, same version | block `unchanged` |
| Upgrade of a three-layer install from an earlier version | block `updated` to two lines, rules file written |
| Planning and delivery over a three-layer install | the wanted text is `@AGENTS.md` alone, so the block is `updated`; the rules file is removed as a dropped file; `.director/` and `docs/ideas/parked.md` stay |
| Planning over a three-layer install | both blocks `removed`, as when delivery is dropped today |
| The block was edited by hand | the install stops and names it; `--force` replaces it |

The manifest keeps one hash per file name. It does not record which layer gave which line: the next install rebuilds the
block from the layers asked for, so nothing would read that record.

### 3. `--ref` and npx use the same join

The join sits after `source.list` and `source.read`, which both forms provide, so there is one path to test. With
`--ref`, sources come from the tag's tree, never the working tree.

| Script | Tag asked for | Result with the director layer |
|---|---|---|
| new | new | joined block |
| new | older, such as v0.1.8 | that tag has no director block: one line, and the rules file is removed |
| older | new | stops at `Two layers both provide blocks/CLAUDE.md.`, before any write |

The last row happens when a clone is checked out at an old version. It is safe, and cannot be fixed in a script already
released, so `CHANGELOG.md` says: check out the new tag in the clone first. npx always runs the tag's own script.
Installs without the director layer never read its block source, so no row touches them.

### 4. Q13: the Director writes `.director/.gitignore`; the installer does not

The approved text already has it: if the ignore file is missing, the Director writes it before the record, holding `*`.
This is the launcher's own content, so either may come first and a launch does not undo it. `*` also covers the
ignore file itself, so nothing in the folder shows in `git status`.

*Rejected:* **the installer writes it.** `.director/` is run data that installs leave alone (`director-layer`), and it
would be one more thing installs write into a project. **A line in the project's own `.gitignore`:** that file is the
project's, and a reinstall could not take the line out safely.

*Limit:* a project that moves the record elsewhere in its profile must ignore the new path itself. `CHANGELOG.md` says so.

### 5. Tests

Tests install the real layers from `HEAD`, so the new layer files must be committed before those tests can pass.

**Existing tests that need an edit:** none has to change to stay true. Checked by reading:

- `block.test.mjs` and `knowledge-capture.test.mjs` hold the `CLAUDE.md` block to the one line `@AGENTS.md`. They read
  the delivery layer's source or a delivery install, and that stays one line.
- `installed-tree.test.mjs` checks named files and `check` on a three-layer install, and installed block text only
  for delivery.
- No test expects the "Two layers both provide" stop for blocks.
- `director.test.mjs`'s limits (31-line skill, 10-line prompt) cover files this change leaves alone.

**To extend or add** (the SQE sets the final list):

| File | What |
|---|---|
| `install.test.mjs`, fixture clones | joined text, order and manifest hash; order is by layer, not by how `--layers` is typed; a second install is `unchanged`; upgrade from one source to two; dropping director leaves `@AGENTS.md` and outside text byte for byte; an edited joined block stops; CRLF; an older tag with the new script; two layers with the same file path still refused |
| `install.test.mjs`, director section | `DIRECTOR_FILES` gains the rules file, and the fixture layer its block source; the drop test then covers both |
| `installed-tree.test.mjs` | the real three-layer block is exactly the two lines and the file each imports exists; a delivery install has neither; links and named files resolve in a three-layer tree |
| new `director-session.test.mjs` | the file is at most 60 lines, with the owner's yes of 2027-01-01 beside the number; the phrases that carry each rule are there; no `@` in the file, as it would be read as an import; the template hint is there, and inside a comment |

The links check has never run on a three-layer tree. The rules name `.director/handoff.md` and `docs/ideas/parked.md`,
which are written later, so both go in its `PROJECT_OR_LATER` list. Each new check is seen to fail on a planted copy or
on the old text.

### 6. Checked with a model, before merge

Q14 showed that a block import under `.claude/` loads. The real file is checked once in a throwaway three-layer
project, headless, on a cheap tier, with an untouched profile template:

1. A session asked about a detail found only in the rules file answers it; a delivery install cannot. **This one must
   pass:** if the file does not load, the change stops and returns to the owner.
2. A session opened with a greeting reads the record, proposes one goal and waits.
3. A session started as a lead or a role does not open with a goal.

Runs 2 and 3 are single samples, reported as that. A failure in either goes to the owner, as the text is approved.

### 7. Order of work

1. **Installer join and its tests** (Engineer; Security reviews). Fixture clones only, so it stands without the real
   text, and Security reads a small diff.
2. **Rules file, block source, template hint, their tests, and decision 6's runs** (Engineer; the SQE reviews). It
   cannot come first: with the block source in place and no join, every three-layer install is refused.
3. **Archive pull request** (Architect): `README.md`, `ROADMAP.md` (R53 after R52), `CHANGELOG.md` under "Unreleased",
   knowledge.

Groups 1 and 2 start once `keep-what-lasts` is merged and this branch is rebased. The Director reads each diff before a
merge.

### 8. Lines, per file

| File | Added | Cut | Counts against principle 9 |
|---|---|---|---|
| `layers/director/.claude/team/director-session.md` | 60 | 0 | yes |
| `layers/director/blocks/CLAUDE.md` | 1 | 0 | yes |
| `templates/team-profile.md` (3 and a blank line, before `## Trial`) | 4 | 0 | no |
| `scripts/install.mjs` (the join, and the comment above the block code) | about 4 | about 2 | no, code |

Core text: **61 net, accepted by the owner for this change.** The rules text and the hint are copied whole from the
proposal. If either has to change, the work stops and asks.

## Risks / Trade-offs

- **[Leads and roles load 60 lines they must ignore]** → The first lines say so, and decision 6 samples it. The cost was
  accepted with the proposal.
- **[The template's comment holds the words `Director session: not used`, which a model could read as the setting]** →
  Decision 6 runs on an untouched template, so this would show.
- **[A later layer could grow an always-loaded block unnoticed, now that two sources no longer stop]** → The test on the
  real three-layer block pins its exact text.
- **[An interactive session may ask before it loads the import, or an agent started inside a session may load it
  differently]** → Not checked; the release notes say so.
- **[Only Claude Code follows the import]** → Other tools get the `AGENTS.md` block and no session rules. `README.md` says
  so.

## Migration Plan

Nothing runs by itself. A project gets this when its owner reinstalls with the director layer, then restarts Claude Code.
To go back, reinstall with planning and delivery, or with the earlier tag. An installed profile is not touched.

## Open Questions

None blocks. What was settled or assumed is in [review-notes.md](review-notes.md).

## Engineering notes

Tried on a throwaway copy, with the one-line join, the proposal's rules text, block source and hint committed: the
existing tests pass (448, 0 fail). The new tests are not written.

- **The join is one line**, in place of the `blocks.has` stop: `blocks.set(name, (blocks.get(name) ?? '') +
  normaliseBlock(source.read(layer, path)))`. `parseArgs` already puts `layers` in `LAYER_ORDER`, and the `files`
  refusal below it stays. Reword the "A layer's top-level blocks/ folder" comment to say sources are joined.
- **Correction to decision 5:** `PROJECT_OR_LATER` is matched by base name, so the entries are `handoff.md` and
  `parked.md`, not the paths. That also excuses those names in any file. These two are the only unresolved names in a
  three-layer tree.
- **Join tests need both sources:** `directorClone` builds on `makeClone`, not the block fixtures, so adding only a
  director source there tests a one-source block. Give the fixture a delivery `blocks/CLAUDE.md` too.
- **Fixture tests run the working tree's `install.mjs`** (`makeClone` copies it), so the row "older script, new tag"
  has no test unless one copies an old script in. Not needed: that stop is the code being removed.
