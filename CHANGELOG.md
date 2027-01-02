# Changelog

Each version says what it contains, whether a project's profile must change, and which OpenSpec versions it supports.
The supported range is the `openspec` field in `package.json`.

## v0.1.10

- **A pointer to the session rules:** the director layer adds one line to the installed `AGENTS.md` block, naming
  `.claude/team/director-session.md` and telling a session that talks with you, and is not acting as a lead or role, to
  follow it and to read it if it is not loaded. The `CLAUDE.md` import stays. A pointer asks a model to read the file;
  it does not load it.
- **Breaking: "park" is gone, and so is the next-session list.** What outlasts a Director session is kept in the roadmap:
  an idea, an item marked next, or a note under the row it belongs to. The Director asks once when something outside the
  goal comes up, holds the answer in the session record, and has the roadmap written at wrap-up in one pull request.
  Lines parked before are sorted with you, once.
- **Ideas are gone through:** the roadmap review's order step now has you place, keep or drop each idea. This is in the
  planning layer, so installs without the director layer get it too.
- **Checked only this far:** in headless samples of the new session rules, both samples failed on the small model
  (Haiku), and each passed once on a larger one (Sonnet). The wrap-up write-up has never been run end to end.
- **To get it,** reinstall with the layers you have (`planning,delivery,director` for the session rules), then restart
  open sessions. From an older clone, check out the new tag first: an installer older than v0.1.9 stops, before writing
  anything, at `Two layers both provide blocks/AGENTS.md.` Installs without the director layer get no new block line.
- **Profile change needed:** none. A profile's parked-file setting now only names the old parked file.
- **Supported OpenSpec:** `^1.3.0`.
- **Not run under Copilot:** nothing here shows that it loads the block, follows the pointer or follows the rules, and
  no other tool was tried either.

## v0.1.9

- **Keep what lasts (R52):** every role now lists the lasting domain and architecture knowledge its work turns up, or
  says `Knowledge: none, <why>`, and reads the knowledge pages and architecture sections its work touches, found by
  subject in the profile's doc map. Roles propose and the Architect admits and edits. A fact a spec already holds may go
  on a page as a short linked line, and only if a role would likely get something wrong without it. The first run also
  seeds an architecture doc and a first knowledge page, and the roadmap review has a knowledge step.
- **The apprentice** reads the pages its task touches, checks for lasting knowledge when the work ends, and accepted
  knowledge items are now applied, by the Architect, on your yes.
- **After upgrading, run a roadmap review.** The install never rewrites your profile, so the review is what finds a
  missing architecture doc or knowledge row. No gate checks any of this; it rests on roles following instructions, and
  no run has yet shown that they do.
- **Director session rules (R53):** the director layer adds `.claude/team/director-session.md`, imported by one new line
  in the installed `CLAUDE.md` block. The session you talk to, typed or spoken, and not started as a lead or a role, is
  to agree a goal and plan before work starts, read the knowledge pages and architecture the work touches, ask one
  question about anything new, hand the work to leads and roles, and wrap up with a record the next session starts from.
  The rules give no permission. Team-leads and role agents load the file too and are told to skip it. Only Claude Code
  follows the import.
- **To get it,** reinstall with `planning,delivery,director`, then restart Claude Code. From an older clone, check out
  the new tag first: an older installer stops, before writing anything, at `Two layers both provide blocks/CLAUDE.md.`
  Installs without the director layer get no new core file and no new block line.
- **Profile change needed:** none. To change a default or turn the rules off, add a `## Director session` section to your
  profile (new profiles get it as a comment; an existing profile is not rewritten). If you move the session record there,
  have Git ignore the new path yourself.
- **Supported OpenSpec:** `^1.3.0`.
- **Not run as written** in earlier use: reading the pages before proposing or launching work; listing your lasting facts
  at wrap-up; what a brief to a role holds; quoting you and labelling the Director's own reading; telling you before
  something it has not read merges; one question at a time with a recommendation; short updates; and the rule on posting
  outside the project.
- **What was checked:** tests show the words are shipped. One headless sample each, on Haiku: the file loads, a greeting
  gets a proposed plan and no work, and a session told it is a role skips the rules. In the greeting sample the model
  asked two questions at once, against the rules. **Not checked:** interactive sessions, agents started inside a session,
  spoken use, and that a model follows the rules beyond those samples.

## v0.1.8

- **The apprentice (R49):** a new skill in the delivery layer, `team-apprentice`, for a task you do yourself with a
  session helping. Start it with `/team-apprentice <task or change>`. You lead and it does what you ask. At breaks it
  asks at most two short questions, on why and on how to prove it, which you may pass. It keeps a record with the change,
  `openspec/changes/<name>/apprentice-notes.md`: what and how, why (what you said kept apart from what it inferred), how
  to prove it (run, reported by you, or unverified) and steps held for later. It is to ask yes or hold before starting
  another agent, and to leave `team-lead` to a fresh session. When the work ends it asks you to read the record, then
  offers **the extraction**: on yes, `team-product` and `team-architect` read the record and propose what to keep from it
  (two agent runs; about 15,000 and 17,000 tokens in one small test). You accept or reject each proposal, and none is
  applied.
- **The record replaces no artifact.** At the pull request, a project that runs the gate still needs the proposal, specs,
  design, test plan and tasks, and with code a task group ticked whole, or the gate fails. The apprentice is to say what
  is missing and give you three choices: finish it with `/team-lead` in a fresh session pointed at the record, leave it
  on the branch, or override the check where your project allows it.
- **Use Sonnet or better. Nothing enforces this.** The skill was shown to work on Sonnet in staged runs (Claude Code
  2.1.358, `claude-sonnet-5-6`, one sample each, after fixes) and failed on Haiku, which recorded as the owner's decision
  a question they never answered and left in a figure they had said was wrong. A skill can ask for a model only for the
  turn that starts it, so this one asks for none: pick the model before you start it.
- **The guard, and what it covers.** The skill's header runs one fixed `echo` command (no input; it reads and sends
  nothing) that has Claude Code ask you before its **agent tool** or **workflow tool** starts anything, in a session
  where you started the apprentice. In headless runs, where nobody can answer, the call was refused, in the first turn
  and in a later one.
- **The guard's limits.** It does not cover a `claude` command, another role's skill, or tools that schedule, trigger or
  message a session (not tested). **After a resume it is off** until you start `/team-apprentice` again. Nothing is
  promised with prompts switched off, or in tools other than Claude Code, where the whole skill is instructions only. Not
  tested: an allow rule in a settings file, a long or compacted session, Opus. **Not yet seen: the prompt on screen, and
  that allowing it starts the agent** (the owner's trial).
- **Most of the behaviour is instructions to a model.** Claude Code itself enforces two things: the guard, and that a
  session cannot invoke the skill by itself (it can still open the file and follow it). The rest rests on the model,
  including asking you to read the record before a commit, keeping private detail out of it, and the two extraction roles
  editing no file (they hold write tools; the session only compares `git status` and the diff afterwards). Read the
  record before you commit it.
- **What the tests show.** Unit tests show the words and the header are there, not that a model follows them. A staged
  run is one sample, not proof; where the extraction's two agents did run, the guard had been removed, so that they could
  start. Run only on an earlier text of the skill: Haiku, the guard, a session invoking the skill, saying no to a change folder, the
  extraction's two agents and your marks on their proposals, refusing the extraction at the prompt, and an empty record. The
  last edit (the order of messages when the work ends) has had one staged run and its second session, on Sonnet: the request
  to read the record came with the three choices, and the extraction offer alone after the reply; the offer was held, so no
  role ran. No clear answer to the extraction was seen once, to an offer made at the hand-off to `team-lead`.
  Never tried: a role that does not finish, a session killed mid-turn, and a trusted
  project loading the `AGENTS.md` block beside the skill (the runs handed the block to the session).
- **Size:** 85 net lines of skill and core text, with the owner's yes.
- **Reinstall to get it,** then start a new session. One line of the `AGENTS.md` block is reworded (still 10 lines).
  **Profile change needed:** none.

## v0.1.7

- **Director layer (R42):** a new opt-in layer, `--layers planning,delivery,director` (refused without delivery; a plain
  install writes the same files as before). It adds `.claude/team/director.mjs` and the `team-director` skill (40 net
  lines of skill and launch prompt, with the owner's yes; none in planning or delivery). The launcher starts a
  `team-lead` for a change with no shell, headless (`claude -p`; `manual` opens a window), in the change's worktree,
  from fixed arguments:
  a change name that must match a fixed pattern and name an existing worktree, a model tier, a permission mode
  (`default`: a fixed allow-list of single commands and a deny list for forced and delete pushes; `allow-all`: any
  command but the deny list; `manual`: a visible window, the owner answers prompts, no cap), a generated session id,
  and a $15 spend cap per launch (not in `manual`). The lead writes a status file under `.director/status/`; `status`
  shows one row per change (running, stalled, waiting, unfinished with a reason, archived), the cost summed over its
  sessions, and ends a lead at archive only by its recorded pid after checking that the pid is still that session.
  Run data lives in `.director/`, which a reinstall leaves alone. The deny list is a partial guard: turn on branch
  protection for the remote's branches before launching. Verified in a scratch project over seven runs (about $2.52);
  not seen: a stall, the spend-cap state, the SIGTERM at archive and `manual` mode.
- **Profile change needed:** none for a project that does not ask for the layer. A project that does adds its
  `team-lead` model tier to the profile (the skill reads it) and may add `layers/director/.claude/team/director.mjs`
  to its production-code list, with an exception to its hard stop on running anything but `git` or a shell (this
  repository's profile shows the wording).
- **Shared machine rule:** `delivery.md` has a "Shared machine" section (five lines), and the `team-engineer` and
  `team-lead` skills point to it with one line each. An agent starting a server, an emulator or a test that writes data
  takes a port, device and data folder nothing else uses, never the human's real data; if the one it wants is held it
  uses another, and if none is free it stops and reports. It records the pid at launch and stops a process only by that
  pid, never by name or pattern, and never one it did not start. A server or emulator left running between commands, or
  a run over Slow checks' long-run limit, starts detached with a log file and a recorded pid, so the lead resumes from
  them if its shell is interrupted. How to detach or find a free port is left to the project's device-testing doc. It is
  guidance, not enforcement (R42 adds allow-lists). The staged owner check (hold a port; interrupt the lead's shell) is
  unverified until run (roadmap R30).
- **Profile change needed:** none. A project that needs system-specific steps for detaching or finding a free port
  adds them to its device-testing doc.
- **Honest results rule:** `delivery.md` has an "Honest results" section (six lines), and the `team-lead` and `team-sqe`
  skills point to it with one line each. When a run's checks fail, the agent first asks whether what they ran against is
  still up; if not, the run is reported unfinished with no pass or fail counts, and says what stopped. Any run, an
  agent's or the lead's, may retry a crash once; a second crash of the same kind (same class and cause) ends it,
  unfinished, the kind named. Before the lead calls a run passed or clean it checks something the count or exit code does
  not come from (the output, the refusal list, `permission_denials` in a headless session, whether the environment is
  up); exit 0 or 0 failures is never enough. A report says what was and was not checked. How to check an environment is
  left to the project's device-testing doc. It is guidance, not enforcement (R42 adds tooling). The staged owner check
  (stop the environment mid-run; cause two like crashes) is unverified until run (roadmap R29).
- **Profile change needed:** none.

## v0.1.6

- **Knowledge pages:** the core README has a `knowledge` doc role (lasting facts about how the product works, each
  linked to its source; owner the Architect, Product reviews) and a "Knowledge pages" paragraph beside "One home per
  fact". A page holds a fact only if it is lasting, a future session needs it, and no code, spec or evidence record
  holds it. Soft limit of about 250 lines a page (a profile may set another number); before adding a line, check it is
  worth the tokens, belongs here and not in architecture, and that nothing stale can go; a page over the limit may not
  grow. No automated check. The profile template's doc map says to add a knowledge row (issue #18).
- **Profile change needed:** none. To use it, add `| knowledge | [<path>](<path>) |` to the doc map, one row per page,
  or `| knowledge | Not used |`. A profile with no row keeps working.
- **Capturing knowledge:** the core README has a "Capturing knowledge" paragraph. When a piece of work wraps up or the
  user says they are done, and something learned passes the knowledge-pages test, the session lists each item in one
  line (its page and source) and asks once; one yes applies the list. If nothing passes, it says nothing. Inside a
  change, items go under "Knowledge to promote" in the notes file and the pre-archive review writes them to the pages;
  outside one, they are a docs edit in its own pull request, built by the session and read by the Architect. There is
  no session-end hook (issue #18).
- **Reinstall to get it:** projects get the new `AGENTS.md` block line on reinstall, so a plain session is covered; the
  block is now 10 lines (was 9). **Profile change needed:** none.

## v0.1.5

- **Meeting run:** the planning lead has a fourth run, for planning with the team in the room. It calls no agents
  until the close, writes only what the room says, marks changed rows `[not final]`, and at the close has one Product
  agent check them against the vision and strategy. It keeps no notes file and no `Rounds:` line. Anything with no
  place yet goes to a new Ideas section of `ROADMAP.md`, one line linking to a doc under `docs/ideas/`.
- **Profile change needed:** none. Add `[ideas](../ideas/)` to the "Also read when relevant" line if wanted.
- **Roadmap change needed:** add an `## Ideas` section after the roadmap's items table, once, with one line saying what
  it is (a holding place for ideas with no place yet, each line linking to a doc under `docs/ideas/`; not items, not
  ordered). The install does not add it. Do not create `docs/ideas/`: the first idea does.

## v0.1.4

- **Models per tool:** the core README's "Which model" now has a table from tier (Sonnet, Opus) to each tool's model
  id, Claude Code and GitHub Copilot. A lead always passes a model, as the tool it runs in names it, so roles start
  under Copilot, which rejects the `sonnet` alias (issue #9). The profile template says to name tiers, and how to
  override a row.
- **README:** a GitHub Copilot section with the workaround until R36 writes Copilot's own agent files.
- **Supported OpenSpec:** `^1.3.0`.
- **Profile change needed:** none. A profile that names ids instead of tiers keeps working.

## v0.1.3

- **Supported OpenSpec:** `^1.3.0`, any 1.x from 1.3.0 (was `~1.3.0`). A project already on a later 1.x installs
  without a downgrade. Both layers were run on 1.3.1, 1.10.0 and 1.17.0: the `team-driven` schema validates, and a
  change goes from `openspec new change` to `openspec archive` with the same results. OpenSpec 2.x is not supported yet.
- **Install:** a project on a newer OpenSpec major than the range is told not to downgrade, instead of being given the
  downgrade command.
- **Profile change needed:** none.

## v0.1.2

- **Moved:** the repository is now `specdonewright/specdonewright`. Install with
  `npx github:specdonewright/specdonewright#<tag>`. The old address redirects, so earlier installs keep working.
- **Supported OpenSpec:** `~1.3.0`.
- **Profile change needed:** none.

## v0.1.1

- **Fix:** `gate.mjs` now passes a project's ESLint as installed: the filter that drops control characters from what it
  prints no longer writes them in a regular expression (`no-control-regex`). A test keeps every core script free of
  them.
- **Supported OpenSpec:** `~1.3.0`.
- **Profile change needed:** none.

## v0.1.0

The first release.

- **License:** MIT.
- **Supported OpenSpec:** `~1.3.0`.
- **Profile change needed:** none. A new project gets a profile from `templates/team-profile.md`.
- **Planning layer:** the core README and `planning.md`; Product and the Architect (skills and agents); the planning
  lead (`/team-planning-lead`), which runs a new project's first run and drafts and reviews of the vision, strategy and
  roadmap from the main session; milestone-shaped roadmaps, terse docs, the round cap, spike briefs, Owner decisions in
  the notes; and `check.mjs`, the drift check.
- **Delivery layer:** `delivery.md`, `team-lead`, the Engineer, Data, Backend, SQE and Security roles, Product's and
  the Architect's change modes, and the `team-driven` schema. Model defaults (Sonnet unless the profile says otherwise,
  recorded beside each run's tokens); slow checks (`gate` or `after-merge`); the `team-usage` skill, which reads tokens
  and cost from the session records.
- **Any session:** the install writes a marked block into `AGENTS.md` and `CLAUDE.md` (creating either; text outside
  the markers untouched; `CLAUDE.md` imports `AGENTS.md`) telling a session to run a change with `team-lead`, and in a
  tool that cannot start role agents to act as each role in turn. The blocks are replaced on upgrade; an edited block
  fails `team:check` and stops the install without `--force`.
- **Gate:** `.claude/team/gate.mjs` and a `team:gate` script. `npm run team:gate -- origin/<base>` passes docs, release
  and reinstall pull requests and a valid change (test plan, groups ticked, archive all ticked). An archive pull request
  also needs a usage record in the archived review notes (`Usage: recorded` or `Usage: missing: <reason>`) and, when the
  profile names a trials log, a retro entry naming the change. Exit 0 passed, 1 a rule failed, 2 could not judge.
- **Install script:** `npx github:specdonewright/specdonewright#v0.1.0 install --layers planning[,delivery]`, or the developer
  form with `--ref`. It checks Git, Node 22 or later and OpenSpec first, copies the layers, writes
  `.claude/team/manifest.json`, creates the profile, and adds `team:check` (and with delivery, `team:gate`) to
  `package.json`. It refuses to overwrite edited core files without `--force`.
- **Findings:** projects send findings, not changes (`docs/findings/`).
- **Earlier name:** a block written under the product's earlier name (`<!-- agent-team:begin` ... `<!-- agent-team:end -->`) is found and replaced in place with the current markers, so an upgrading project keeps one block.
- **Not yet proven:** Copilot's coding agent and CLI loading `AGENTS.md`; the after-merge flow in a real project.
