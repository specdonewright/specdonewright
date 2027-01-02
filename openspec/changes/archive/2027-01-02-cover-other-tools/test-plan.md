# Test plan delta

Draft; nothing here has been run. The block's limit is soft at 10 lines, with a ceiling of 12 (`any-session-rules`
delta). The installed block is 10 lines without the `director` layer and 11 with it. There is no living test plan
(profile): the checks are `npm test` and `npm run team:check`. Installed-tree tests install `HEAD`, so commit before
running them.

## Scenario coverage

| Spec scenario | How verified (unit / integration / device / manual) | Notes |
|---------------|------------------------------------------------------|-------|
| `any-session-rules`: A block past the soft limit | Manual, by the task group's reviewer: read "Block line review" in [the review notes](review-notes.md) | No test checks that the review happened. Expect each of the 10 delivery lines looked at, with a result, and the delivery source still those 10 lines; if it changed, the review is redone. The owner is not asked. No task: the record already exists (Q30) |
| `any-session-rules`: A block past the ceiling | Unit, `scripts/block.test.mjs`: "The block sizes hold to Decision 12" (and U5, same `BLOCK_CEILING`); integration, `scripts/installed-tree.test.mjs`: "Director: the real CLAUDE.md block is the two imports, ..." | Tasks 1.5 and 1.2; seen failing in 1.6. Fails past 12 only; nothing asserts 10. That the owner is asked is not tested |
| `director-layer`: The layer is asked for | Integration, `scripts/installed-tree.test.mjs`: "Director: the real layer installs its three files with planning and delivery and the check passes" (existing) and "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line" (renamed, extended) | Task 1.2. `AGENTS.md` block equals the delivery block plus the exact line, the named file exists, at most 12 lines. Import loading: the earlier headless sample, not rerun. Following the pointer: not checked in any tool |
| `director-layer`: A plain install | Integration, same file: "Director: a plain planning,delivery install of the real layers has no director file and a one-line block" (extended) | Task 1.3. `AGENTS.md` does not contain `director-session.md` |
| `director-layer`: Dropping the layer | Integration, new: "Director: dropping the layer from a real install leaves both blocks as a plain install's"; existing `scripts/install.test.mjs`: "Reinstalls leave .director/ alone; ..." and "Joined block: dropping director ..." | Task 1.4. Both blocks equal a plain install's, `AGENTS.md` does not contain `director-session.md` (Q31), and the check passes; kept data and outside text from the existing tests |

## Beyond unit tests

- **Each size and pointer assertion seen failing, or passing where it must** (task 1.6), each on a temporary commit that
  is then removed. Record the result in the review notes.

| Breakage | Must fail | Must not fail |
|----------|-----------|---------------|
| A second line in the director source (installed 12) | 1.2's equality | the size assertions |
| The director source removed | 1.2's equality | |
| One line added to the delivery source (installed 12) | | any size assertion |
| Two lines added (delivery 12, installed 13) | 1.2's ceiling | the size assertions in `scripts/block.test.mjs` |
| Three lines added (delivery 13) | both size assertions in `scripts/block.test.mjs` | |
| The pointer line also in the delivery source | 1.3, and 1.4's "does not contain" (equality alone would pass) | |

  In the last row, "Every backticked path in the block exists in the delivery install tree" in `scripts/block.test.mjs`
  is expected to fail too, since a plain install has no session rules file.
- **Regression:** `npm test` (join, upgrade, edited-block and hash handling stay covered by the "Joined block" tests),
  `npm run team:check`, `openspec validate cover-other-tools --strict` (task 1.7).
- **Docs (tasks 2.1 to 2.5), by review of the diff, no scenario:** the new README command has `director` in `--layers`, the
  current tag, and says the pointer comes after v0.1.9; the planning-only command is unchanged; `AGENTS.md` text is after
  the end marker; README and CHANGELOG claim nothing about Copilot.
- **Not verified:** that Copilot or any other tool loads the block or follows the pointer; that a later change past the
  soft limit records its review, or that the owner is asked past 12.

## Promote at archive

None: no living test plan. The installed-tree and block tests are the lasting record; help docs: none.
