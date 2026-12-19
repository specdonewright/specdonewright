# Review notes

## Open questions

1. (Product, proposal) Who owns the knowledge role? Recommend the Architect, who already owns architecture and works
   with the engineers; Product reviews. Triage: assumed.
   Architect: agree, and the owner's to confirm (a role's owner is the owner's call). The design uses it.
   **Closed** by owner decision 1.
2. (Product, proposal) What is the default page limit? Recommend 150 lines in the core, which a profile may change.
   Triage: assumed.
   Architect: 150 lines is the recommendation; the number is the owner's.
   **Closed** by owner decision 2: about 250 lines, with three checks before adding a line. The core-and-skills net is
   +10, at the limit, so no owner yes is needed for size.
3. (Product, proposal) Leave "labelled by the variant it applies to" (from the issue's fix) out of the core, as
   project-specific? Recommend yes; the profile can add it. Triage: assumed.
   Architect: settled, yes. The core says nothing of variants; the profile may add it.
4. (Product, proposal) Does this repo's own profile add a knowledge row now? Recommend a row saying "not used yet",
   as it has no knowledge pages. Triage: assumed.
   Architect: settled, yes: `| knowledge | Not used yet: no knowledge pages |`, added at archive (this repo's doc map is
   a profile edit, not a core one).
5. (Architect, proposal) No blocker. `openspec/specs/` has no spec on the doc roles' content (`planning-layer` has a
   `trials` role requirement only), so `knowledge-home` is a new capability, as the proposal says. Triage: non-issue.
6. (Architect, design) The tests read the `## Doc roles` table's first cells, so a `knowledge` row is a planning role and
   breaks no test. Triage: non-issue.
7. (Product, specs) Should the spec say what a role does when a page is already over the limit and a fact must be
   added (shorten first, as the scenario says), or leave it to the Architect's read? Recommend the spec stays as
   written: "may not grow" plus "shorten before adding" is enough. Triage: assumed.
   Architect: settled, spec stays. One wording fix made in spec.md: the scenario said the README makes the role
   "shorten it before adding", but design Edit 2 carries that in check (c) ("remove or shorten what is stale"), not as
   a separate sentence. The scenario now says that, so it matches the text the test will read. Other findings: each
   requirement is testable by reading the README or template text; none names a solution (no script, no check); the
   spec matches design Edits 1-3 and owner decisions 1 and 2 (Architect owner, about 250, three checks, no automated
   check). No blocker.

8. (Engineer review, PR #22 g1, round 1) **Blocker (minor):** `scripts/knowledge-home.test.mjs` line 26, the first
   `test(...)` title, is 128 characters; the limit is 120. Wrap or shorten the title. Everything else below is clean.
   Checked: README Edit 1, Edit 2 and template Edit 3 match design wording exactly (+9 README, +1 template); tasks
   1-2 ticked; Node ESM, node:test, no dependencies; `npm test` 279 pass, 0 fail, 2 skipped; `npm run team:check`
   passes. With README and template reverted to main the new test fails (6 of 6), so it is real.
   Closed (lead, small fix): the title shortened to 98 characters; no other change.
   Non-blocking: the second test (planning layer file) repeats the first one's lookup and adds nothing; fine for
   mapping to task 2.3. Task-line ticks in tasks.md exceed 120 only because the lines were already long.
   Triage: fix the title length.

9. (Architect, pre-archive review, round 6) Read every doc in the profile's doc map, README.md, CHANGELOG.md and
   `delivery.md`. No contradiction and no repeat of the new role or paragraph.
   - VISION S8 and PRINCIPLES 4 ("one home per fact"): consistent, and they link to the core README rather than repeat
     it; no edit. Root README.md says nothing on doc roles; no edit.
   - `delivery.md` "Doc roles" adds only security, test-plan, device-testing and help; `knowledge` is a planning role
     and belongs in the core table. No edit.
   - `templates/team-profile.md`: the hint matches the README. Its example row reads `| knowledge | Not used |`, and
     this repo's row (task 3.1) says "Not used yet: no knowledge pages"; both fine.
   - **Fixed (docs-only):** CHANGELOG.md had no entry. Added `## Unreleased` in the v0.1.5 style, with "Profile change
     needed: none" and how to add the row.
   - Open for the lead: task 3.1 (this repo's doc map row) is still unticked and `docs/process/team-profile.md` has no
     knowledge row yet. Do it at archive as planned.
   - Roadmap proposals for the lead (ROADMAP.md not edited): R39 state `next` to `done` (or remove per the roadmap's
     convention for done rows); R40 `blocked by R39` to `next`; ready list: drop item 3 (R39), renumber, and add R40
     (team) after R36 or where the owner orders it; the finding #18 row stays (R39 done, R40 next).
   - No scope question needing code.
   Triage: fixed; proposals to the lead.

10. (Architect, final check, round 7) Read CHANGELOG.md Unreleased, ROADMAP.md (R39 row gone, R40 `next`, ready list
    item 3 is R40, finding #18 row still names R39, R40, true), the profile's knowledge row ("Not used yet", matches
    the template guidance), the core README's role row and "Knowledge pages" paragraph, the archived folder (tasks all
    ticked) and the new spec. No contradictions between them. Fixed: the new spec's Purpose was the TBD placeholder;
    now two plain sentences. Nothing needing a decision. Triage: fixed.

## Lead notes

- Started 2026-12-19 at the owner's word ("Please start on #18 now"), in the session that ran the meeting-run change
  and the v0.1.5 release, not a fresh one, and with the main session on Opus, not Sonnet: two deviations from the
  profile's "Main session" rule, taken because the owner asked to start at once. The retro notes the extra main-session
  cost.
- Delivers R39 (issue #18). R40 (session-end capture) is out of scope: `blocked by R39`.
- Small change (one capability). Rated **not complex** from the proposal: it adds a doc role and two rules to the
  planning layer's README and a template line; it does not change what the installer writes, the schema, handoffs or
  both layers. Architect on Sonnet.
- Product has no shell: the lead committed its proposal and notes as written.
- Skipped roles: Security (docs, core text and a test only; no production code). Data and Backend are not used here.
  Phase flow step 8 (SQE promotes to the living test plan): skipped, as the profile has no living test plan; the new
  test stays in the suite, as the test plan says.
- PR #21 (planning artifacts) and PR #22 (groups 1-2) merged after CI `checks` passed. The lead shortened one test
  title over 120 characters (item 8) on PR #22.
- R40 placed third on the ready list, in R39's old slot, for the owner to confirm.
- Archive: no `../` links in the change folder, so none repointed and none left unresolved.

Usage: missing: the main session ran in another project's session folder, so `team-usage` cannot read it; agents'
completion notices give Product 48k, Architect 96k, SQE 15k, Engineer 40k (builder and reviewer), all Sonnet, about
200k in all; cost not captured.

## Owner decisions

1. (2026-12-19, Q1) The knowledge role's owner is the Architect; Product reviews.
2. (2026-12-19, Q2) The default page limit is about 250 lines, with strict rules before adding any line. In the owner's
   words: "is it valuable, does it belong in domain or does it belong in architecture (it can always add a note to
   point to architecture or an openspec change for detail), must review doc and determine if there is anything that
   should be removed if you want to add a line".

Rounds: 7
