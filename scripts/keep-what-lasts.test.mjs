// The keep-what-lasts test: what every role is told to extract and to read first, and what the leads name and collect.
// It checks that the words ship, not that a role follows them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REAL_ROOT } from './helpers.mjs';

const read = (p) => readFileSync(join(REAL_ROOT, p), 'utf8');
const flat = (t) => t.replace(/\s+/g, ' ');

const README = read('layers/planning/.claude/team/README.md');
const DELIVERY = read('layers/delivery/.claude/team/delivery.md');
const LEAD = read('layers/delivery/.claude/skills/team-lead/SKILL.md');
const PLANNING_LEAD = read('layers/planning/.claude/skills/team-planning-lead/SKILL.md');
const NOTES = read('layers/delivery/openspec/schemas/team-driven/templates/review-notes.md');
const PROFILE = read('templates/team-profile.md');

// The flattened text from one marker up to the next; both must be there.
function between(text, from, to) {
  const t = flat(text);
  const a = t.indexOf(from);
  assert.ok(a >= 0, `no "${from}"`);
  const b = to ? t.indexOf(to, a + from.length) : t.length;
  assert.ok(b >= 0, `no "${to}" after "${from}"`);
  return t.slice(a, b);
}

test('The rule: every role extracts lasting knowledge, linked, before the Knowledge pages paragraph', () => {
  const p = flat(between(README, '**Keep what lasts.**', '**Knowledge pages.**'));
  assert.match(p, /every role extracts the lasting knowledge its work turns up/);
  assert.match(p, /Domain knowledge and technical facts go on knowledge pages/);
  assert.match(p, /how the system is shaped, and why, goes in the architecture doc/);
  assert.match(p, /a line or two, linked to the spec, design or archived change that holds the detail/);
  assert.match(p, /Specs are the home of behaviour; do not copy them/);
});

test('What to read: pages and architecture sections by doc-map subject; a missing row is reported', () => {
  const s = between(README, '## What to read', '## Questions and the round cap');
  assert.match(s, /find in the doc map the knowledge pages whose subject the work touches/);
  assert.match(s, /read them and the matching sections of the architecture doc/);
  assert.match(s, /a doc the map has no row for, say so in the report and go on/);
});

test('team-lead step 3: the handoff names the sections and pages by doc-map subject', () => {
  const s = between(LEAD, '3. **Hand off**', '4. **Read the report**');
  assert.match(s, /the architecture sections and knowledge pages the change touches, by doc-map subject/);
});

test('team-lead step 4: the reports\' items and the owner\'s go into the notes', () => {
  const s = between(LEAD, '4. **Read the report**', '5. **Loop or move on:**');
  assert.match(s, /Copy each report's knowledge items, and any the owner's answers gave you, into `review-notes\.md` under \*\*Knowledge to promote\*\*/);
});

test('The notes template has the Knowledge to promote heading above Owner decisions', () => {
  const s = between(NOTES, '## Knowledge to promote', '## Owner decisions');
  assert.match(s, /<!-- item, page, source; or none: why -->/);
});

test('delivery.md step 9: links from other docs are repointed, named command or not', () => {
  const s = between(DELIVERY, '9. **Archive.**', '10. **Final check.**');
  assert.match(s, /Write no script\. Either way, repoint links to the moved folder from other docs too \(`git grep` its name\)\./);
});

test('planning lead step 4: the handoff names the sections and pages', () => {
  const s = between(PLANNING_LEAD, '4. **Hand off', '5. **Apply the triage');
  assert.match(s, /with the architecture sections and knowledge pages the run touches/);
});

test('planning lead Done when: list the lasting facts, Architect only on a yes, before stopping', () => {
  const s = between(PLANNING_LEAD, '## Done when', 'Hand that over and stop');
  assert.match(s, /Before stopping, list the lasting facts the owner or the room said, under Capturing knowledge/);
  assert.match(s, /on the owner's yes, the Architect admits and edits them/);
});

test('The profile template asks for the vision in short and the link, not "keep them there"', () => {
  const s = between(PROFILE, '## Vision and strategy', '## Doc map');
  assert.match(s, /Give the vision and strategy in a few lines and link \[the vision doc\]\(<path to the vision doc>\)/);
  assert.doesNotMatch(s, /keep them there/);
});
