# Spike: Copilot custom agents (R36)

Branch `spike/r36-copilot`. Source: issue #9, ROADMAP R36. Findings go in this doc under "Findings"; nothing else merges.

Approved by the owner, 2026-12-18.

## Questions and what counts as yes or no

Each answer is a lead until a manual step confirms it. Public docs may supply leads for Q2 and Q3 only.

1. **Same name in both folders.** With `team-x` in `.claude/agents/` and `.github/agents/` in VS Code, which does Copilot run, or does it list both?
   - Answer: one of "`.github` wins", "`.claude` wins", "both listed (say how they are told apart)".
   - Yes for R36 means a defined single winner or a clear separation. Both listed with no way to tell them apart is a no: the install must then write only one folder per tool.
2. **Model fallbacks.** Does the `.agent.md` `model:` accept a list, and in what syntax? When the first model is unavailable, does the next one run?
   - Yes: a list syntax is named and the second entry runs when the first is not available. No: only a single id, or a list that is read but not used as a fallback.
3. **Tool names.** What names in `tools:` give Read, Glob, Grep, Write, Edit and Bash?
   - Answer: a table, Claude name to Copilot name, with "none" where Copilot has no match. Each confirmed means an agent given only that name could do the thing.
4. **AGENTS.md block.** Do Copilot's coding agent and Copilot CLI each load the AGENTS.md block, as the installer writes it?
   - Answer per tool: loaded or not. Yes means the tool, asked what its instructions say about the team, quotes the block. For the coding agent, the proof is that its pull request or session follows a rule only the block states.

## Limits

- No core code and no edits outside this doc. Throwaway agent files exist only in the owner's Copilot project.
- Use the model ids in the README table (`claude-sonnet-5.5`, `claude-opus-5.5`).
- The brief and findings name no project of the owner's.

## Leads from public docs (2026-12-18; leads only, the manual steps confirm)

Read through a fetcher that summarises pages, so wording may be paraphrased.

- **Q2.** VS Code's custom agent file reference (dated 2026-12-15) says `model` takes "a string or an array":
  "Preferred model or ordered list of alternatives. Selecting the agent uses the first available model." A
  `model-policy` field (default `preferred`; `required` blocks sending when none is available) also exists. GitHub's
  custom agents configuration page shows `model` as a single string only, so the list may be VS Code only. Unknown ids:
  not documented.
- **Q3.** VS Code's built-in aliases are `execute`, `read`, `edit`, `search`, `agent`, `web`, `todo` (`*` is all).
  GitHub's configuration page lists Claude names as compatible aliases, case insensitive, and ignores unknown names:

  | Claude | Copilot |
  |--------|---------|
  | Read | `read` |
  | Glob, Grep | `search` |
  | Write, Edit | `edit` |
  | Bash | `execute` |

- **Q1.** Not documented. GitHub dedups agents by file name without `.md` or `.agent.md` across repo, organisation and
  enterprise levels; nothing on `.claude/agents` beside `.github/agents`.
- **Q4.** GitHub's repository instructions page says Copilot reads `AGENTS.md` anywhere in the repository, the nearest
  one winning; it does not name the coding agent or the CLI.
- **New lead, for issue #9.** The same VS Code reference says Claude-format agents in `.claude/agents/` have "supported
  Claude tool and model names" mapped to VS Code's, with `model` accepting `sonnet`, `opus`, `haiku` and `inherit`. That
  conflicts with the error in #9, so it may be a newer VS Code. Step B now also records the version and retries a team
  agent picked directly.

Sources: code.visualstudio.com/docs/agents/reference/custom-agent-file-reference,
code.visualstudio.com/docs/copilot/customization/custom-agents, docs.github.com/en/copilot/reference/custom-agents-configuration,
docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions.

## Manual steps (owner, one sitting, in the owner's Copilot project)

Report back as plain text. Say "not seen" if something does not appear; do not guess.

**A. Setup.** Create these files, each with body text: "Reply with the single word FROM-<folder> and nothing else."
1. `.claude/agents/spike-dup.md`: frontmatter `name: spike-dup`, `description: spike dup`, `tools: Read`, `model: claude-sonnet-5.5`; body says FROM-CLAUDE.
2. `.github/agents/spike-dup.agent.md`: same name and description, `tools: ['read']`, `model: claude-sonnet-5.5`; body says FROM-GITHUB.
3. `.github/agents/spike-fallback.agent.md`: `name: spike-fallback`, `description: spike fallback`, `model: ['no-such-model', 'claude-sonnet-5.5']`; body: "Reply with FALLBACK-OK."
4. `.github/agents/spike-tools.agent.md`: `name: spike-tools`, `description: spike tools`, no `tools:` line; body: "List every tool you have, by exact name, one per line."
5. In the existing root `AGENTS.md`, add the line "Spike rule: end every reply with the word PINEAPPLE." after the
   `specdonewright:end` marker. Never edit inside the markers (`team:check` would fail); remove the line in step G.

**B. Q1.** Open VS Code Copilot Chat, agent picker. Report: which of the two `spike-dup` entries show (one or two, and any label such as the path). Run the one(s) shown; report the reply (FROM-CLAUDE or FROM-GITHUB). Also report the VS Code version (Help, About) and the Copilot Chat extension version, then pick `team-product` directly in the agent picker, ask "Say hi", and report whether it starts or shows "Model 'sonnet' is not available".

**C. Q2.** Run `spike-fallback`. Report: the reply, or the exact error or warning text. Then change the list to `['claude-sonnet-5.5', 'no-such-model']` and report whether the file shows a validation warning. If the list form is refused, try the string `no-such-model, claude-sonnet-5.5` and report what happens.

**D. Q3.** Run `spike-tools`. Paste its tool list. Then, for each of read, search, edit, execute, list: add it alone to `tools:` of `spike-tools` and ask "Read the file README.md", "Search for the word Spike", "Create a file t.txt", "Run `echo hi`", "List the folder". Report per name: did the agent do it, or not. Also paste any tool names the editor's tool picker offers for the agent.

**E. Q4, coding agent (optional; it may need a paid Copilot plan, so skip it if not already on).** Use a throwaway
private repository, never the project itself: run the install there with `--layers planning,delivery`, add the spike rule
as in A5, push, open an issue "Say hello in README" and assign it to Copilot. Report whether its pull request or session
notes contain PINEAPPLE or mention AGENTS.md. Delete the repository in step G.

**F. Q4, CLI.** In the project folder run `copilot` and ask "What does AGENTS.md tell you to do?" Report the reply, then ask "Say hi" and report whether it ends with PINEAPPLE.

**G. Clean up.** Delete the spike files and the spike line in `AGENTS.md`; run `npm run team:check`; delete the
throwaway repository if E ran. Say so.

## When to stop

- After the run reads public docs and drafts the leads, stop and wait for the owner's report; do not guess at the answers.
- Stop when each of the four has a confirmed answer or a "could not be confirmed, and why".
- Stop and ask if a step needs a paid plan or setting the owner has not agreed to, or if the results suggest the question was wrong. Do not widen it.

## Token budget

About 150k (the profile's spike figure), mostly for reading docs and writing findings. Record the cost with `team-usage`; going over stops nothing.

## Findings

(Written after the owner's report: the four answers, a table for Q3, and what R36 and the issue #9 plan should change. Product proposes roadmap edits; the owner decides.)

### Results so far (owner report, 2026-12-20; C, D, E and the CLI half of F still to run)

- **Versions.** VS Code 1.145.2; Copilot CLI 1.0.128. Copilot Chat extension version not yet read from the Extensions
  view (a cached `github.copilot-chat-0.48.1` package exists, which is not proof of what is installed).
- **Q1, confirmed: `.github` wins.** The picker shows `spike-dup` once, with no label: VS Code merges the two files into
  one entry. Run, it replied FROM-GITHUB, so the `.claude/agents` copy is hidden without a warning. This is a defined
  single winner, so it counts as yes for R36, with the caveat that the hiding is silent.
- **`team-product` in VS Code.** A chat started and replied to "Say hi" with no "Model 'sonnet' is not available"
  error, though its file says `model: sonnet`. Not yet confirmed that the agent selected was `team-product`; to check
  in the picker.
- **Q4, VS Code Chat (not one of the two tools Q4 names).** Replies ended with PINEAPPLE, so VS Code Chat loads the
  root `AGENTS.md`, including a line after the `specdonewright:end` marker. The CLI half of F is still to run.
