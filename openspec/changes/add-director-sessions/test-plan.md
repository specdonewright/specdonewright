# Test plan delta

**Unit** is a text test of a shipped file. **Integration** installs into a throwaway project with the real installer.
**Model** is one headless run (design decision 6). A text test shows only that a rule ships, not that a model follows it.
Task numbers are in [tasks.md](tasks.md). No device or screen testing: nothing here has a screen.

## Scenario coverage

### director-session

Every unit row is one named test in `scripts/director-session.test.mjs`, on the phrase that carries that rule (2.1).

| Spec scenario | How verified (unit / integration / device / manual) | Notes |
|---------------|------------------------------------------------------|-------|
| A lead or role loads the rules | unit + model | run 3 (2.12) |
| A plan is agreed | unit | text only |
| Past midnight | unit | text only |
| A new day | unit + model | run 2 (2.11) |
| The plan is changed | unit | text only |
| An unwrapped plan from a short while ago | unit | text only; phrase holds "4 hours" |
| An older unwrapped plan | unit | text only |
| Nothing to start from | unit | text only |
| Work is proposed | unit | text only |
| Something outside the goal | unit | text only |
| Swapped in | unit | text only |
| Parked | unit | text only |
| Taken to a new session | unit | text only |
| A status question | unit | text only |
| Several open questions | unit | text only |
| Passing on a decision | unit | text only |
| Work that is not the Director's | unit | text only |
| Something unread is about to merge | unit | text only |
| Posting outside the project | unit | text only |
| A wrap-up | unit | text only |
| Lasting facts | unit | text only |
| A mark is not given | unit | text only |
| The first record in a project | unit | text only |
| A later session | unit | text only |
| A spoken opening | unit | text only; no voice run |
| A changed default | unit | text only |
| Turned off | unit | text only |
| A profile that claims too much | unit | text only |
| The template hint | unit | on `templates/team-profile.md`: comment only, before `## Trial` (2.2) |

### director-layer

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| The layer is asked for | integration + model | three files, exact two-line block, `AGENTS.md` block as delivery (2.3, 2.4); run 1 shows the import loads (2.10) |
| A plain install | integration | no director file, one-line block (2.4) |
| Dropping the layer | integration | files and line gone, outside text byte for byte, `.director/` and `docs/ideas/parked.md` stay (2.3) |

### specdonewright-core

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| Two layers supply one block | integration | fixture with both sources: one marker pair, layer order however typed, team check passes (1.1); real text (2.4) |
| Installing again | integration | `unchanged` (1.2) |
| A joined block was edited | integration | check names the file; install writes nothing; `--force` replaces (1.2). Edit the line from each source |
| One of the layers is dropped | integration | `updated`, outside text unchanged (1.2) |
| Two layers supply the same file | integration | stops, nothing written (1.3) |

## Beyond unit tests

- **Seen failing:** join tests on the unchanged installer (1.4); director tests before the layer files exist (2.5); a
  61st line, a planted `@` and each removed phrase (2.7).
- **Run 1 must have tools off.** With file tools, the session can find the rules file on disk and answer although the
  import did not load. The delivery project, asked the same way, must not know the answer.
- **Runs 2 and 3** need file tools. Run 2 passes only if the record was read, one goal and lines were proposed, a
  question was asked and the project is unchanged. Run 3 passes only if the task is done and no goal is proposed.
  Each is a single sample.
- **Regression:** `npm test`, `npm run team:check` and strict validate (1.6, 2.8); single-source blocks keep their bytes
  and hash; upgrade, CRLF, planning-only removal and older-tag installs (1.2, 1.3); the Director skill, `director.mjs`,
  `check.mjs` and `gate.mjs` unchanged (2.8); links resolve in a three-layer tree (2.4).
- **Security:** the installer diff is read by Security (1.7). Both leak passes come before any push.
- **Cost:** the rules file is at most 60 lines (2.1).
- **Not checked:** interactive sessions, agents started inside a session, spoken use, the older script with a new tag
  (design, Engineering notes), and any run of the scenarios marked text only.

## Promote at archive

None. The project keeps no living test plan; the tests in `scripts/` are the lasting record, and `README.md` (3.1) is
the help text.
