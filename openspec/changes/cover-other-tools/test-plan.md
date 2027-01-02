# Test plan delta

Draft; nothing here has been run. Assumes Q7 is answered A (11 lines). There is no living test plan (profile): the checks
are `npm test` and `npm run team:check`. Installed-tree tests install `HEAD`, so commit before running them.

## Scenario coverage

| Spec scenario | How verified (unit / integration / device / manual) | Notes |
|---------------|------------------------------------------------------|-------|
| The layer is asked for | Integration, `scripts/installed-tree.test.mjs`: "Director: the real layer installs its three files with planning and delivery and the check passes" (existing) and "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line" (renamed, extended) | Task 1.2. `AGENTS.md` block equals the delivery block plus the exact line, the named file exists, at most 11 lines. Import loading: the earlier headless sample, not rerun. Following the pointer: not checked in any tool |
| A plain install | Integration, same file: "Director: a plain planning,delivery install of the real layers has no director file and a one-line block" (extended) | Task 1.3. `AGENTS.md` does not contain `director-session.md` |
| Dropping the layer | Integration, new: "Director: dropping the layer from a real install leaves both blocks as a plain install's"; existing `scripts/install.test.mjs`: "Reinstalls leave .director/ alone; ..." and "Joined block: dropping director ..." | Task 1.4. Equal blocks and a passing check from the new test, which also asserts `AGENTS.md` no longer names the file; kept data and outside text from the existing ones |

## Beyond unit tests

- **Each new assertion seen failing** (task 1.6), on temporary commits that are then removed: a second line in the
  director source and the source removed (1.2); an 11th delivery line (the limit in `scripts/block.test.mjs`, and 1.2's);
  the pointer line also put in the delivery source (1.3, and 1.4's "no longer names the file": equality alone would pass).
- **Regression:** `npm test` (delivery limit of 10 unchanged; join, upgrade, edited-block and hash handling stay covered
  by the "Joined block" tests), `npm run team:check`, `openspec validate cover-other-tools --strict` (task 1.7).
- **Docs (tasks 2.1 to 2.5), by review of the diff, no scenario:** the new README command has `director` in `--layers`, the
  current tag, and says the pointer comes after v0.1.9; the planning-only command is unchanged; `AGENTS.md` text is after
  the end marker; README and CHANGELOG claim nothing about Copilot.
- **Not verified:** that Copilot or any other tool loads the block or follows the pointer.

## Promote at archive

None: no living test plan. The installed-tree tests are the lasting record; help docs: none.
