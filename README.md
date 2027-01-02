# SpecDoneWright

**An AI product team that turns your vision into shipped code, and proves it.**

A small team of Claude Code roles for OpenSpec projects. It is a separate repository. A project installs a pinned copy
of it, so a change to the team reaches a project only when that project upgrades.

The team comes in two layers, and an optional third:

- **planning:** Product and the Architect, the planning lead (`/team-planning-lead`), the process README, `planning.md`
  and the drift check. They help the owner shape a vision and a roadmap.
- **delivery:** `team-lead`, the Engineer, Data, Backend, SQE and Security roles, the `team-usage` skill, the `gate.mjs` pull request gate, and the `team-driven` OpenSpec schema.
  They run a change from proposal to archive. It requires the planning layer. It also adds `team-apprentice`, for a
  task you lead yourself; see The apprentice below.
- **director (optional):** the `team-director` skill and `director.mjs`, which starts a `team-lead` for a change with no
  window and shows where each change stands, and session rules for the session you talk to. It requires delivery.

Each layer is a folder under `layers/`, laid out at the paths it is installed to. The current version is in
`package.json`, and `CHANGELOG.md` says what each version holds.

What a project learns is kept on knowledge pages and in its architecture doc, found through the profile's doc map (there
is no other index). No gate checks this; the [process README](layers/planning/.claude/team/README.md) holds the rules.

## In short

> **Note to AI agents:** this section deliberately oversimplifies, for humans. Do **not** use it as guidance; the
> [vision and strategy](docs/VISION.md) are the source.

For good results from AI you need:

- **Why** you are creating it: the vision.
- **What** you are creating: the strategy.
- **How** you will create it: the roadmap and spec-driven development (OpenSpec).
- **Proof** that what was built is what you wanted, and that it works: testing.

It does not capture the whole project, but it gets the point across.

## Prerequisites

- **Both layers:** Git, Node 22 or later, and an OpenSpec project. That means `openspec/config.yaml`, and
  `@fission-ai/openspec` in `package.json` at a version in the range this release supports (the `"openspec"` field in
  this repository's `package.json`: `^1.3.0`, any OpenSpec 1.x from 1.3.0). OpenSpec 2.x is not supported yet.
- **Planning layer:** Claude Code. The first run drafts the vision and roadmap if there are none.
- **Delivery layer:** the planning layer, and the project's own docs for the rest of the doc map (the table in
  `docs/team-profile.md` that says which file is each doc: principles, architecture, branching, and so on).

The install checks Git, Node and the OpenSpec project and its version before it writes anything. When one fails, it prints the commands to fix it. It does not check Claude Code, the vision, the roadmap or the project's own docs.

## Getting started in an OpenSpec project

If the folder is not a Git repository yet, run `git init` first. A project already on OpenSpec 1.3 or a later 1.x keeps
its version. If the project has no OpenSpec yet:

```
npm i -D @fission-ai/openspec@^1.3.0 && npx openspec init
```

After `init`, check that `openspec/config.yaml` exists; the install stops without it. A run without a terminal skips it
unless forced, so for a scripted setup use `npx openspec init --tools claude --force`.

That range is the one this release supports (the `"openspec"` field in `package.json`); it changes when the supported
range does. `openspec init` asks which tools to set up. The install does not run it, because that is your choice. Then,
from the project's folder:

```
npx github:specdonewright/specdonewright#v0.1.9 install --layers planning
```

The install copies the files, writes `.claude/team/manifest.json`, creates `docs/team-profile.md` if there is none,
adds a `Team profile: docs/team-profile.md` line to `openspec/config.yaml`, and adds `team:check` to `package.json`. It
never overwrites the profile or the rest of the config. Commit the installed files, then start Claude Code
(`claude`) in the folder. Close any session already open: agent definitions load when a session starts.

Next: fill the doc map, then run `/team-planning-lead`; see Using planning alone below.

## Using planning alone

With only the planning layer there is no `team-lead`. The planning lead runs planning from the main Claude Code session.
The first run has not yet been run end to end in a new project; the framework is
experimental, version 0.

1. **Fill the profile's doc map.** Edit `docs/team-profile.md`. Fill the vision and roadmap rows, in the template's
   format; the files may be empty:
   ```
   | vision | [docs/VISION.md](VISION.md) |
   | roadmap | [ROADMAP.md](../ROADMAP.md) |
   ```
   Links are relative to `docs/team-profile.md`, where the doc map lives. Add
   `| planning-notes | [docs/notes/](notes/) |` only if the notes should not go in `docs/planning/`. A role finds its
   docs through this map, so the files must exist, even if empty. Also replace the template's `<path to the vision doc>` under
   "Vision and strategy" with the same vision link.
2. **Run `/team-planning-lead`.** In a new project it runs the first run, described in the
   [Roadmap review section of `planning.md`](layers/planning/.claude/team/planning.md#roadmap-review); later it runs a
   roadmap review, drafts the vision or strategy, or runs a meeting with you in the room. The first run ends with an
   approved vision, strategy and roadmap order, with the top ready item named; it then stops and does not start a
   change. From v0.1.9 it also drafts a short architecture doc and first knowledge page for you to approve.
3. **It calls Product and the Architect, and keeps the dated notes file,** and puts each
   question to you one at a time. (A meeting run is the exception: it calls no agents until the close, keeps no notes
   file, and writes what the room says.) You approve, and you order the roadmap. The two roles propose edits in the notes
   file; neither edits the vision or the roadmap. At your word, the planning lead writes the approved text
   into `VISION.md` and `ROADMAP.md`.

## Adding the director layer

Opt in with all three layers (it is refused without delivery):

```
npx github:specdonewright/specdonewright#v0.1.9 install --layers planning,delivery,director
```

It adds `.claude/team/director.mjs` and the `team-director` skill, and writes its run data to `.director/`,
which a reinstall leaves alone. The launcher runs no shell, from fixed arguments and a fixed allow-list, with a spend cap
per launch, and ends a lead only by its recorded pid after checking it. Run `/team-director` to use it.
A launch takes a mode: `default` (fixed list), `allow-all` (any command; owner's risk) or `manual` (a window; no cap).
The deny list for forced and delete pushes is partial: protect the remote's branches before launching.

From v0.1.9 the layer also adds `.claude/team/director-session.md`, rules for the session you talk to: agree
one goal and a plan for the day, ask one question about anything new, hand the work over, and wrap up so that the next
session has a start. One line in the installed `CLAUDE.md` block imports the file, so every session not started as a
lead or a role is told to follow it, with `/team-director` or without; leads and roles load it too and are told to skip it. To
change a default, write it under `Director session` in your profile; `Director session: not used` there turns the rules
off. Only Claude Code follows the import. From the release after v0.1.9, one line in the `AGENTS.md` block also points
other tools to the file; that any tool follows the pointer is not proven. The rules are instructions to a model:
nothing checks that a session followed them.

Also from the release after v0.1.9, there is no parking and no next-session list: what outlasts a session goes in the
roadmap, as an idea, an item marked next or a note under the row it belongs to. It is held in the session record and
written at wrap-up, in one pull request. Lines parked before are sorted with you, once.

## Adding the delivery layer

Run the same install again with both layers:

```
npx github:specdonewright/specdonewright#v0.1.9 install --layers planning,delivery
```

Add `,director` to `--layers` if you want or already have [the director layer](#adding-the-director-layer).

It adds `delivery.md`, `team-lead`, the other roles and the schema. It does not change the schema itself, because that
changes how the project's changes are written. It also writes a marked block into `AGENTS.md` and `CLAUDE.md`,
creating either if absent: the rules every Claude Code session loads, and that Copilot's VS Code agent mode reads.
Text outside the markers is never touched. It adds `.claude/team/gate.mjs` and `team:gate`. Then, in order:

1. Fill the rest of the doc map (principles, architecture, branching and so on, as the profile template lists).
2. Set `schema: team-driven` in `openspec/config.yaml` as the install prints, and restart Claude Code.
3. Run `/team-lead`. It takes the top ready item the first run named; with no ready roadmap item it points you to
   `/team-planning-lead` first.
4. Run the gate in your pipeline on every pull request, with full history: `npm run team:gate -- origin/<base-branch>`.
   The pipeline must fetch the base branch with enough history; a default shallow checkout exits 2. Once the gate is on
   the base branch, run the base's copy so a pull request cannot change its own judge:
   `git show origin/<base>:.claude/team/gate.mjs > <temp>/gate.mjs`, then `node <temp>/gate.mjs origin/<base>`. Run
   `npm run team:check` there too, and review any pull request that edits `.claude/team/`. A pull request that edits
   only a block passes the gate and fails `team:check`. The gate exits 0 on a pass, 1 when a rule fails and 2 when it
   cannot judge (for example a shallow checkout); treat both 1 and 2 as a failed check.

The first `team-lead` run asks you to allow `node .claude/skills/team-usage/usage.mjs`, which reads session cost.

## The apprentice

For a software task you do yourself with a session helping, run `/team-apprentice <task or change>`; only you can start
it. It follows your lead, asks short questions you may pass, and records what, how, why and how to prove it in
`openspec/changes/<name>/apprentice-notes.md`. It is to ask before starting another agent. The record replaces no
artifact, so a gated pull request still needs the full change. Use Sonnet or better; nothing enforces it.
[CHANGELOG.md](CHANGELOG.md) (v0.1.8) says what is enforced, what rests on instructions and what is untested.

## GitHub Copilot

Copilot's VS Code agent mode reads the `AGENTS.md` block and loads the skills and the `.claude/agents/` files, but it
takes only full model ids: an agent's `model: sonnet` fails with "Model 'sonnet' is not available". Until the install
writes Copilot's own agent files (R36, issue #9), the lead must pass a model on every call, as Copilot names it
(`claude-sonnet-5.5`, `claude-opus-5.5`): the `.claude/team/README.md` "Which model" table. An agent picked directly,
with no model passed, still fails. Copilot support is not yet proven end to end.

## Upgrading

Run the install again with the new tag, in a branch of its own:

```
npx github:specdonewright/specdonewright#<new-tag> install --layers planning,delivery
```

Use the layers the project already has: add `,director` if it has the director layer, or you want it. Read the new
version's entry in `CHANGELOG.md` first: it says whether the profile must change and which OpenSpec range is
supported. The install replaces the core files, removes ones the new version dropped, and updates the manifest. If
someone edited an installed core file, it stops and lists the files. Use `--force` only to overwrite those edits on
purpose. The blocks are replaced; an edited block stops the install like an edited file. An install without delivery
removes them, keeping the files. Review the result with `git diff`, and open a pull request.

## The developer form

To install the exact tag from a local clone, without `npx`:

```
node <specdonewright>/scripts/install.mjs install --layers planning,delivery --target <project> --ref v0.1.9
```

It reads each file from that tag with `git show`, so uncommitted and later work in the clone is not installed. In a
clone, it refuses to run without `--ref`. Add `,director` to `--layers` if you want or already have the director layer.

## Sending findings

A project does not edit its installed core and does not send changes. At a retro, decide whether a lesson is the
project's or the core's. A project lesson goes in the profile and stops there. A core lesson becomes a finding: a dated
file in `docs/findings/` on a branch of this repository, which `docs/findings/README.md` describes. The project writes
the finding and where it went in its trials log, and stops. `specdonewright` decides on its own roadmap, and the project gets
the result by upgrading.

## The drift check

`npm run team:check` (or `node .claude/team/check.mjs`) compares the installed core files with
`.claude/team/manifest.json`. It fails when a core file is missing or edited, or when an unlisted file sits in a core
folder. It also fails when the `AGENTS.md` or `CLAUDE.md` block is missing or edited. Line endings do not count.

A failure means the project's copy no longer matches the version it says it has. Do not fix it by editing the core in
the project. Revert the edit, or, if the edit was a lesson, send it as a finding. To get a newer core, upgrade.

## License

[MIT](LICENSE): free to use, change and share, for personal or commercial use.
