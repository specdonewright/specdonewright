// The own-environment test: delivery.md holds one Shared machine section; the engineer and lead skills point to it.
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
  assert.equal(t.match(/^## Shared machine$/gm)?.length, 1, 'delivery.md needs exactly one "## Shared machine"');
  const rest = t.split(/^## Shared machine$/m)[1];
  return flat(rest.split(/^## /m)[0]);
};
const has = (phrase) => assert.ok(section().includes(phrase), `Shared machine lacks "${phrase}"`);

test('An installed team reads the rule: one section with the key phrases and the device-testing doc', () => {
  for (const p of ['nothing else uses', 'report', 'recorded pid', 'never by name or pattern', 'pkill',
    'detached', 'log file', 'long-run limit', 'device-testing']) has(p);
});

test('Shared machine follows Slow checks', () => {
  const t = read(DELIVERY_PATH);
  assert.ok(t.indexOf('## Shared machine') > t.indexOf('## Slow checks'));
});

test('The wanted port is held: use another', () => has('use another'));
test('Nothing is free: stop and report', () => has('stop and report'));
test('A test that writes data: a data folder of its own, not real data', () => {
  has('data folder');
  has('real data');
});
test('Stop only by the recorded pid; never one not started', () => {
  has('only by that pid');
  has('never stop one you did not start');
});
test('A server left running or a long run starts detached; the lead resumes', () => {
  has('left running between commands');
  has('Slow checks');
  has('resumes from the pid and log');
});

test('A role skill: engineer and lead point to Shared machine without restating it', () => {
  for (const r of ['engineer', 'lead']) {
    const t = read(skill(r));
    assert.ok(t.includes('Shared machine'), `team-${r} lacks Shared machine`);
    assert.ok(!t.includes('pkill'), `team-${r} restates the rule`);
  }
  assert.ok(!read(skill('sqe')).includes('Shared machine'));
});
