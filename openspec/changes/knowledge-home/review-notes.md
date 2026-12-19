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

## Owner decisions

1. (2026-12-19, Q1) The knowledge role's owner is the Architect; Product reviews.
2. (2026-12-19, Q2) The default page limit is about 250 lines, with strict rules before adding any line. In the owner's
   words: "is it valuable, does it belong in domain or does it belong in architecture (it can always add a note to
   point to architecture or an openspec change for detail), must review doc and determine if there is anything that
   should be removed if you want to add a line".

Rounds: 5
