// The honest-run-results test: delivery.md holds one Honest results section; the lead and SQE skills point to it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REAL_ROOT } from './helpers.mjs';

const DELIVERY_PATH = 'layers/delivery/.claude/team/delivery.md';
const skill = (r) => `layers/delivery/.claude/skills/team-${r}/SKILL.md`;
const read = (p) => readFileSync(join(REAL_ROOT, p), 'utf8');
const flat = (t) => t.replace(/\s+/g, ' ');
const section = () => {
  const t = read(DELIVERY_PATH);
  assert.equal(t.match(/^## Honest results$/gm)?.length, 1, 'delivery.md needs exactly one "## Honest results"');
  const rest = t.split(/^## Honest results$/m)[1];
  return flat(rest.split(/^## /m)[0]);
};
const has = (...phrases) => {
  const s = section();
  for (const p of phrases) assert.ok(s.includes(p), `Honest results lacks "${p}"`);
};

test('An installed team reads the rule: one section after Shared machine with the key phrases', () => {
  const t = read(DELIVERY_PATH);
  assert.ok(t.indexOf('## Honest results') > t.indexOf('## Shared machine'));
  has('still up', 'no pass or fail counts', 'second crash of the same kind', 'permission_denials',
    'Exit 0 or 0 failures is never enough', 'unfinished is never a pass', 'device-testing');
});

test('The environment is still up, or has died: unfinished, no counts, say what stopped', () => {
  has('still up');
  has('no pass or fail counts', 'say what stopped');
});
test('A first crash is retried once, alone; a second of the same kind ends the run, the kind named', () => {
  has('retry a crash once, alone');
  has('second crash of the same kind', 'the kind named');
});
test("The lead's own run is held to the same cap", () => has("an agent's or the lead's"));
test('Exit 0 with a refusal; zero failures with a dead environment; a count with a second source', () => {
  has('permission_denials', 'Exit 0 or 0 failures is never enough', 'whether the environment is up');
});
test('An unfinished run is not a pass; an agent reports what was and was not checked', () => {
  has('unfinished is never a pass', 'what was and was not checked');
});

test('A role skill: lead and SQE point to Honest results without restating it', () => {
  for (const r of ['lead', 'sqe']) {
    const t = read(skill(r));
    assert.ok(t.includes('Honest results'), `team-${r} lacks Honest results`);
    assert.ok(!t.includes('permission_denials'), `team-${r} restates the rule`);
    assert.ok(!t.includes('second crash'), `team-${r} restates the rule`);
  }
});
