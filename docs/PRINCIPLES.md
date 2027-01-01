# Principles

**Status: approved by the owner, 2026-11-20.** These are rules every change keeps. The owner walked through the draft the
same day: all eight proposed principles kept as written (principle 6 with R19 added as enforcement), and a ninth added, the
net-lines rule. Only the owner changes them; a change that would break one escalates (the core README).

## 1. Every change goes through OpenSpec, with a spec

- **Why:** so AI output is production grade, not vibe coded.
- **Enforced:** the `team-driven` schema and `delivery.md`. **Stated** by the owner: S1 in [VISION](VISION.md).

## 2. Changes stay small, and each is reviewed, test-planned and tested

- **Why:** so drift and wrong AI output are caught early.
- **Enforced:** `delivery.md` steps; CI runs `npm test` and `npm run team:check`. **Stated:** S5 in [VISION](VISION.md).

## 3. Another role reviews; a human decides vision, roadmap order, releases and principles

- **Why:** the author does not mark their own work, and agents must not steer the product.
- **Enforced:** the core README's escalation list; the profile's release and reinstall stops. Stated in the README's
  doc-role table (owner: the human) and the profile; reviewing by another role is practice, kept by the owner on 2026-11-20.

## 4. One home per fact; docs stay terse, history lives in the notes and archive

- **Why:** repeats go stale, and every extra line costs tokens on every read (S4).
- **Enforced:** the core README ("One home per fact", "Reviews stay short"); the roadmap review flags growth. Stated in
  the profile's header (kept short on purpose); kept as a principle by the owner on 2026-11-20.

## 5. No agent handles credentials

- **Why:** a leaked password or token is the one mistake that cannot be undone.
- **Enforced:** the core README's Credentials section; `team-lead` and `team-engineer` skills; CI uses no secrets.
  Kept as a principle by the owner on 2026-11-20.

## 6. A check that cannot fail is no check; a read is not a test

- **Why:** a test that always passes gives false confidence.
- **Enforced:** the delivery Architect's tasks mode; since R19, the Engineer, SQE and `team-lead` skills (an unrun check
  is reported as unverified, never as passing; a manual step's result is verified read-only where one exists). Kept by
  the owner on 2026-11-20.

## 7. Production code gets a security review

- **Why:** the installer and `check.mjs` run inside other people's projects.
- **Enforced:** the profile's Security scope and hard stops; a flagged pull request is never merged. Stated in the
  profile (the owner's 2026-11-14 and 2026-11-18 decisions on roles); kept as a principle on 2026-11-20.

## 8. Defer is the default

- **Why:** small risks can wait; only "this work is wrong without it" blocks, so changes stay small.
- **Enforced:** the core README's scope question and the triage of every open question. Kept by the owner on 2026-11-20.

## 9. Skills and core text stay short: a change adds at most 10 net lines, or needs the owner's yes

- The limit serves the team: a role that cannot do the required work within it writes the work in full, flags what the
  limit costs and what an exception would take, and the owner decides. Nothing is weakened to fit.
- **Why:** every line in a skill or core file is read by every agent on every run, so growth costs on every change (S4).
- **Enforced:** `delivery.md` step 11 (each design names, per file, the lines added and cut; a rule that no longer earns
  its place is deleted); the Architect's design and tasks name the counts, and the SQE and the final check verify them;
  the core README's "Limits on written text serve the team" states the rule for every role. Stated by the owner (an
  earlier "no net lines" rule relaxed to a cap of +10 per change); added as a principle by the owner.

