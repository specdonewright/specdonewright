# Test plan delta

**When the checks were written:** the first build's plan was written after the build (tasks 1.1 to 2.5). In the rework to
the narrowed rule the section test was changed first and seen failing (tasks 3.1 and 3.2); this plan was brought to the
specs after that build.

No living test plan exists; `npm test` and `npm run team:check` are the checks.

**What these checks can show.** The changed texts are instructions to models. A string test shows that the words are in
the shipped source. It does not show that any role reads, understands or follows them. All 16 scenarios below are of
that kind: each is **written, not shown followed**. None of the behaviour is verified.

## Scenario coverage

Tests are in `scripts/limit-flags.test.mjs`. "Section" is "The core README states the limit rule, the whole approved
section and nothing else" (the section equals the approved text). "Launch" is "The Director confirms branch protection
covers all branches before launching" (one whole sentence). The quoted words are the ones that carry the scenario. The
last column marks a part of a scenario that no shipped words state outright (no test can fail for it on its own), or a
limit on what the row shows.

| Spec scenario | How verified | Words that carry it | Implied, or not shown |
|---------------|--------------|---------------------|-----------------------|
| Required work does not fit a line limit | Text: Section (unit) | "Never weaken, cut or blur ... Keep it whole, stop on that item and flag it" | Implied: not reporting a weaker wording as wording only |
| A handoff calls the limit a hard wall | Text: Section | "whatever a handoff says" | |
| Something that no longer earns its place | Text: Section | "Trimming what no longer earns its place, with nothing of value lost, comes first and needs no flag" | |
| The owner reads a flag | Text: Section | "the limit, what it costs here, and what an exception would take" | Not checkable until a flag exists: that it can be answered as written |
| Other work while the flag waits | Text: Section | "stop on that item"; "Other work goes on" | Implied: work "that does not depend on the answer" |
| The flag is refused | Text: Section | "until then the limit holds"; "If refused, do not reword it to fit ... report it as not done" | Implied: nothing over it is merged |
| The profile lets the lead decide | Text: Section | "or the lead where the profile says so"; "A limit that names the owner stays the owner's" | No profile says so today, so no run here can reach it |
| The profile says nothing | Text: Section | "The owner decides ... until then the limit holds" | Implied: no role takes silence as a yes |
| A cap held in a test | Text: Section | "A cap held in a test is a limit, not a check: leave the test as it is until the yes" | |
| A second case later | Text: Section | "an exception covers that case only" | |
| A test-held cap after the yes | Text: Section | "then change the number in the same change, with the reason beside it" | |
| The gate, a review or a round cap in the way | Text: Section | "This covers written text only: the gate, checks, reviews, round caps ... stay firm" | |
| Security, credentials or public material | Text: Section | "security, safety, credentials and what may be made public stay firm" | Implied: no way to ask for an exception. Existing credential and hard-stop rules are not retested |
| Approval is not moved | Text: Section | "approvals ... stay firm" | |
| Before a launch | Text: Launch | "before launching, confirm branch protection covers all branches" | |
| Only some branches are protected | Text: Launch | "covers all branches" | Implied: does not launch until it does |

Not in either delta: `own-environment` already requires that an agent not take over what the human is using.
"Shared machine: never take over what the human is using" checks the restored sentence with its neighbours (text only).

## Beyond unit tests

- **Seen failing** (SQE, scratch copy outside the worktree, 2026-12-28, on the narrowed text): the unmutated copy passes
  all three tests. The section test fails for each of these, made one at a time: the scope sentence dropped; "security"
  dropped; the refusal sentence with "report it as not done" dropped; a qualifier dropped ("with nothing of value
  lost"); a loophole added; the firm list shortened (gate and reviews); the heading renamed. The shared-machine test
  fails for an added qualifier, and the launch test for "covers the default branch". With `origin/main`'s three layer
  files, all three fail.
- **What that does not show:** the section test is an equality test, so it fails for any change of words, harmless or
  not. It holds the text to what was approved; it does not judge whether the text says enough.
- **Not caught:** a sentence elsewhere that contradicts or excuses these (another README section, a skill, or a later
  sentence in the Director skill). Only the README section is compared as a whole. Reviews are the backstop.
- **Regression:** `npm test` and `npm run team:check`, on the branch with `origin/main` merged in. The Director skill's
  line cap is 31 in both tests that hold it; no other assertion in an existing test changed.
- **What could show the rule working:** a later change, run by a team reinstalled from a release holding this text, in
  which a role meets a limit on written text that required work does not fit, and the notes show a flag naming the
  limit, the cost and the exception, the answer, and the work whole. A diff later found shortened at exactly a cap with
  no flag would show it failing. **No such run exists yet.** This change does not count: its roles did not have the
  installed rule.
- Security, performance, accessibility: no code, script or interface changes.

## Promote at archive

No living test plan exists, so nothing is promoted. `scripts/limit-flags.test.mjs` stays in the suite. The behaviour
stays listed as unverified.
