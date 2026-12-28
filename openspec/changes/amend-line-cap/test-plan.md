# Test plan delta

**Written after the build, not before it** (tasks 1.1 to 2.5 were already ticked). It maps the checks that exist; it did
not steer them.

No living test plan exists; `npm test` and `npm run team:check` are the checks.

**What these checks can show.** The changed texts are instructions to models. A text test shows that the words are in
the shipped source, whole. It does not show that any role reads, understands or follows them. Every "Text" row below is
of that kind: the behaviour in the scenario is **not checked**.

## Scenario coverage

Tests are in `scripts/limit-flags.test.mjs`. "Section" is "The core README states the limit rule, the whole approved
section and nothing else" (the section equals the approved text). "Launch" is "The Director confirms branch protection
covers all branches before launching" (one whole sentence).

| Spec scenario | How verified | Notes |
|---------------|--------------|-------|
| Required work does not fit a line limit | Text: Section (unit) | "Never weaken ... flag it" |
| A handoff calls the limit a hard wall | Text: Section | "whatever a handoff says" |
| Something that no longer earns its place | Text: Section | "Trimming ... needs no flag" |
| A limit that already says what happens | Text: Section | "followed as written" |
| The owner reads a flag | Text: Section | Whether a flag can be answered as written is not checkable until one exists |
| Other work while the flag waits | Text: Section | |
| The flag is refused | Text: Section | "what is required changes only by the owner's decision" (requirement text) has no words in the section: review notes Q13 |
| The profile lets the lead decide | Text: Section | No profile says so today, so no run can reach it in this project |
| The profile says nothing | Text: Section | "silence is not a yes" is carried by "until then the rule holds" |
| A cap held in a test | Text: Section | |
| A second case later | Text: Section | |
| A test-held cap after the yes | Text: Section | |
| A firm rule in the way | Text: Section | "no role asks inside the change" and "raises it as a change of its own" are implied by "those hold" and "in a change of its own" |
| Credentials or public material | Text: Section | Existing credential and hard-stop rules also hold; not retested |
| Approval is not moved | Text: Section | |
| Before a launch | Text: Launch | |
| Only some branches are protected | Text: Launch | "does not launch" is implied by "before launching, confirm"; not said |

Not in either delta: `own-environment` already requires that an agent not take over what the human is using.
"Shared machine: never take over what the human is using" checks the restored sentence with its neighbours (text only).

## Beyond unit tests

- **Seen failing:** all three tests fail against `main`'s layer files. Six single edits of the shipped text (a dropped
  qualifier, an added loophole, an added condition) each fail them. Run by SQE on a scratch copy, 2026-12-28.
- **Not caught:** a sentence elsewhere in a file that contradicts or excuses these (another README section, a skill, or
  a later sentence in the Director skill). Only the README section is compared as a whole. Reviews are the backstop.
- **Regression:** `npm test` and `npm run team:check`. The Director skill's line cap is 31 in both tests that hold it;
  no other assertion in an existing test changed. `main` has moved since the branch point (`add-apprentice`): run the
  suite on the merged result.
- **What could show the rule working:** a later change, run by a team reinstalled from a release holding this text, in
  which a role meets a limit that required work does not fit, and the notes show a flag naming the rule, the cost and
  the exception, the owner's answer, and the work whole. A diff later found shortened at exactly a cap with no flag
  would show it failing. **No such run exists yet.** This change does not count: its roles did not have the installed
  rule.
- Security, performance, accessibility: no code, script or interface changes.

## Promote at archive

No living test plan exists, so nothing is promoted. `scripts/limit-flags.test.mjs` stays in the suite. The behaviour
stays listed as unverified.
