Both groups may go in one pull request from `change/cover-other-tools`. Build waits for the owner's answer to Q7; the
tasks assume option A. No `install.mjs` or other production code changes, and nothing under `.claude/` or `layers/*/.claude/`:
if one turns out to be needed, stop. How and why: [design](design.md).

## 1. Pointer line and its tests [agent: team-engineer]

- [ ] 1.1 Add `layers/director/blocks/AGENTS.md`: exactly the one line of design Decision 4
- [ ] 1.2 In `scripts/installed-tree.test.mjs`, rename to "Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line"; assert the block equals the `planning,delivery` block plus exactly that line, the backticked path exists, and the block is at most 11 lines
- [ ] 1.3 In "Director: a plain planning,delivery install of the real layers has no director file and a one-line block", also assert `AGENTS.md` does not contain `director-session.md`
- [ ] 1.4 Add "Director: dropping the layer from a real install leaves both blocks as a plain install's": install all three layers, reinstall `planning,delivery` in the same project; both blocks equal a plain install's and the team check passes
- [ ] 1.5 Commit the source and tests before running them (`installReal` installs `--ref HEAD`); leave the delivery limit of 10 in `scripts/block.test.mjs` as it is
- [ ] 1.6 Show the new assertions can fail, each on a temporary commit that is then removed: a second line in the director source; the source removed; an 11th delivery line; the pointer line also in the delivery source (test plan). Record what failed in the review notes
- [ ] 1.7 `npm test`, `npm run team:check` and `openspec validate cover-other-tools --strict` pass

## 2. Docs [agent: team-engineer]

- [ ] 2.1 README "Adding the director layer": a copy-paste command with `--layers planning,delivery,director` at the current tag, saying the pointer comes with the release after v0.1.9
- [ ] 2.2 README: a short note to add `,director` at the delivery, upgrade and developer commands; the planning-only command unchanged
- [ ] 2.3 README: replace "Only Claude Code follows the import, so other tools get no session rules" with: other tools are pointed to the file, and that any follows the pointer is unproven. Do not build on the "GitHub Copilot" section's wording
- [ ] 2.4 `AGENTS.md`, after the end marker: heading `# Changing SpecDoneWright itself` and the proposal's two lines (part 3), without the quote marks; nothing inside the block changes
- [ ] 2.5 CHANGELOG: a `## Unreleased` entry above v0.1.9, in that file's form: the pointer line, how to get it (reinstall with the three layers, restart), that an installer older than v0.1.9 stops at two sources for `blocks/AGENTS.md`, profile change none, the supported OpenSpec range, and that nothing was run under Copilot
