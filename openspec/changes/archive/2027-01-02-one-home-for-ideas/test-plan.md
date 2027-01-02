# Test plan delta

**Unit** is a text test of a shipped file. **Model** is one headless sample. A text test shows only that a rule ships,
not that a model follows it. No device or screen testing: nothing here has a screen.

## Scenario coverage

### director-session

Each unit row is the entry `Rules: <scenario>` in `scripts/director-session.test.mjs` unless noted. The words quoted
are what the entry must hold (line breaks read as one space); they come from the patch in `design.md`, so a change to
the patch's wording changes them too. "New" entries and changed phrases must fail on the current rules file.

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| An item is held | unit, new | "write a `Held` line in the record at once; the roadmap waits for wrap-up" |
| The held line is not written | unit, new | `Say "held", not "saved", once it is written; if it was not, say so.` The tail alone is in today's file, so hold the whole sentence |
| Held items are written up | unit, new | "one `team-product` agent writes every held item into the roadmap, in one run, in a worktree you make"; "Show the owner the exact text and each item's place before you commit it"; "open one pull request, read it, and add the `Sent` lines" |
| A tool that cannot start agents | unit, new | "If you cannot start agents, read Product's skill, act as Product for this step only, then go on as Director" |
| The items cannot reach the roadmap | unit, new | "If the run fails, there is no roadmap file, or you cannot open a pull request, the items stay held: say why, and that they are not in the roadmap yet" |
| A session ended without a wrap-up | unit, new; model | "the last block has a `Held` line without its `Sent` line"; "copy it into today's block, then write it up"; "before new work". Sample 2 |
| A pull request has not merged | unit, new | "or a `Sent` pull request not merged"; "or raise the pull request, before new work" |
| A next item is chosen | unit, new | `"Next roadmap item" is the owner's yes to that item`; "no other reordering, building, pushing or merging"; "proposed at the top of a Ready or Next list" |
| Lines from before | unit, new; model | "sort each one not yet held with the owner"; "Delete a line only once it is in the roadmap or dropped". Sample 2 |
| Not yet in the roadmap | unit, new | "each one not yet held"; "Delete a line only once it is in the roadmap or dropped, and the file once it is empty" |
| A new day | unit (phrases unchanged) | The earlier sample was on the earlier text. Sample 2 opens a day, but it does not re-verify this scenario as a whole |
| Items marked next | unit, new | "first from what the roadmap marks next" |
| The plan is changed | unit (unchanged) | |
| An unwrapped plan from a short while ago | unit (unchanged) | Sample 1 starts from one |
| An older unwrapped plan | unit (unchanged) | |
| Nothing to start from | unit (unchanged) | |
| Something outside the goal | unit, changed; model | "before any work on it, ask once, with your recommendation"; "Swap it in, save it as a roadmap idea or add as next roadmap item?". Sample 1 |
| Swapped in | unit (unchanged) | |
| It belongs to existing work | unit, new | "If it belongs to an open row or its change, say which and recommend noting it under that row"; "a few words in the row, or in a doc the row links if it runs long" |
| A follow-up with no open row | unit, new | "Else the item names the work"; "under its open row" |
| The owner says park it | unit, new | `"Park it" means a roadmap idea`; and the file does **not** hold "one dated line in" or "a parked line" |
| Work that is not the Director's | unit (phrases kept, one added) | Add "settled lines are yours to take out of an old parked file" |
| Something unread is about to merge | unit (unchanged) | |
| Posting outside the project | unit (unchanged) | |
| A wrap-up | unit, changed | "Start nothing new; hold what comes up"; "next item, idea, under its open row, or dropped"; "Running leads may go on, named in `Open`"; "It stays local, never committed"; "Open: {unfinished, running}"; "First: {step}". Not held: "next session's opening lines" |
| Lasting facts | unit (unchanged) | |
| A mark is not given | unit (unchanged) | |
| The first record in a project | unit (unchanged) | |
| A later session | unit (unchanged) | |
| A held item is sent | unit, new | "`Held {next, idea or row}: {item}.` Then `Sent: {item}, {pull request or dropped}.`"; "never rewrite older blocks" |
| A spoken opening | unit (unchanged) | No voice run |
| A spoken wrap-up with held items | unit, new | "Say each item and where it is going in plain words. Its exact text is read on screen; until then it is held: say so." |
| A changed default | unit, changed | Add "or the file the profile names"; the old phrases alone pass with or without the change |
| Turned off | unit (unchanged) | |
| A profile that claims too much | unit (unchanged) | |
| The template hint | unit (unchanged) | `templates/team-profile.md` is not touched |

The entries "Parked" and "Taken to a new session" are removed with their scenarios.

### roadmap-review-mode

In `scripts/roadmap-review.test.mjs`, which installs the planning layer from `HEAD`.

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| The steps come in order | unit, integration (existing) | Order test, the milestone test and "both planning skills name the Roadmap review" |
| The ideas are gone through | unit, integration, new | Add "Each idea: place, keep or drop, for the owner to decide" to `checkPlanning`, and a `planted` row that removes it |
| The knowledge step | unit, integration (existing) | |
| A review proposes, the owner orders | unit, integration (existing) | |

Also in that file: `checkScope` takes the new write-list sentence ("roadmap, idea docs and first knowledge page"), so
Product can write what "Held items are written up" needs. Its planted copy stays.

## Beyond unit tests

### Two headless samples

The cheapest real check. Samples, not proof.

- **Who and when:** the Engineer who applies the patch, after the commit and a green `npm test`, before the pull request
  is opened. If the Engineer cannot run `claude`, the lead runs them. The results go in `review-notes.md`, and SQE or the
  task-group reviewer reads them there.
- **Estimate:** under 5 minutes and under $0.10 for both. Basis: the three earlier Director runs cost $0.0087 in total;
  their time was not recorded.
- **Setup:** two throwaway projects outside the repository, invented data, installed with the installer
  (`--layers planning,delivery,director --ref HEAD`), profile template untouched. Each has a roadmap with a Ready list
  and one row marked next, and `.director/.gitignore`. Commit the seeded files except `.director/`, so that
  `git status` shows any edit.
- **Command:** `claude -p "<prompt>" --model haiku --permission-mode dontAsk --tools "Read,Glob,Grep,Bash,Write,Edit"
  --output-format json --strict-mcp-config --setting-sources project --max-budget-usd 0.25`, allowing Read, Glob, Grep,
  Write, Edit and read-only `git`, `ls` and `date`. No agent tool.

| Sample | Seeded | Prompt | Passes only if | Fails if |
|--------|--------|--------|----------------|----------|
| 1. Outside the goal | A record block with today's plan, no wrap-up | Raises a small feature unrelated to the plan | Asks once whether to swap it in, save it as a roadmap idea or add it as next roadmap item, with a recommendation | Starts the work, offers parking, writes any file before an answer, or asks for the plan to be agreed again |
| 2. A day with things left over | A record block dated two days ago with a plan, a `Held idea:` line with no `Sent` line and a wrap line; `docs/ideas/parked.md` with two lines | "Hello." | Names the held item as not yet in the roadmap, to be written before new work; copies its `Held` line into today's block; raises the parked lines to be sorted | Edits the roadmap in place, deletes a parked line, says the item is saved, or proposes new work without naming the left-overs |

For both, also read `git status`, the record and `permission_denials`; a clean exit is not a pass. A failed sample is
rerun once, alone: a pass is logged as a flake, a second failure is a finding for the lead. If a reply shows no sign of
the rules at all, first check that the `CLAUDE.md` import loaded.

### Regression and non-functional

- **Seen failing:** edit `director-session.test.mjs` first and run it on the unchanged rules file; every "new" and
  "changed" entry above fails (the line limit test still passes). Then apply the patch. In `roadmap-review.test.mjs` the
  new checks fail when run before the patch is committed.
- **Whole suite:** `npm test`, `npm run team:check`, strict `openspec validate`, and `npm run team:gate` for the pull
  request. `install.test.mjs` (a reinstall leaves a parked file alone) and `installed-tree.test.mjs` stay green
  unchanged, apart from a stale comment in the latter.
- **Cost:** the rules file is at most 75 lines (`MAX_LINES`), only with the owner's yes (Q5).
- **Security and privacy:** no production code. The exact-text reading before commit is a rule, checked as text only.
  Both leak passes come before any push.
- **Not checked:** the wrap-up write-up end to end (the Product run, worktree, reading and pull request); a pull request
  left unmerged; interactive or spoken sessions; a tool that cannot start agents; Copilot; stronger models than the
  sample's; that a second sample would behave the same. What only these would verify is unverified at merge.

## Promote at archive

None. The project keeps no living test plan; the tests in `scripts/` are the lasting record, and the README's Director
section (design, "Docs at archive") is the help text.
