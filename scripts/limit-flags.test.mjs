// The limit-flags test: the README's section is the approved text, whole, and two restored sentences stay whole.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REAL_ROOT } from './helpers.mjs';

const read = (p) => readFileSync(join(REAL_ROOT, p), 'utf8');
const flat = (t) => t.replace(/\s+/g, ' ').trim();
const sections = (p, heading) => read(p).split(new RegExp(`^## ${heading}$`, 'm')).slice(1)
  .map((rest) => flat(rest.split(/^## /m)[0]));

// The owner's wording: any change to the section is a change to this string.
const RULE = 'Never weaken, cut or blur text that adds value to fit a limit on written text, such as a line cap on a ' +
  'skill, core file or doc, whatever a handoff says. Keep it whole, stop on that item and flag it: the limit, what it ' +
  'costs here, and what an exception would take. The owner decides, or the lead where the profile says so; until then ' +
  'the limit holds, and an exception covers that case only. A limit that names the owner stays the owner\'s. Trimming ' +
  'what no longer earns its place, with nothing of value lost, comes first and needs no flag. Other work goes on. ' +
  'If refused, do not reword it to fit: if it cannot be written whole within the limit, report it as not done. A cap ' +
  'held in a test is a limit, not a check: leave the test as it is until the yes, then change the number in the same ' +
  'change, with the reason beside it. This covers written text only: the gate, checks, reviews, round caps, ' +
  'approvals, role boundaries, security, safety, credentials and what may be made public stay firm.';

test('The core README states the limit rule, the whole approved section and nothing else', () => {
  const found = sections('layers/planning/.claude/team/README.md', 'Limits on written text serve the team');
  assert.equal(found.length, 1, 'README.md needs exactly one "## Limits on written text serve the team"');
  assert.equal(found[0], RULE);
});

test('Shared machine: never take over what the human is using', () => {
  const [body] = sections('layers/delivery/.claude/team/delivery.md', 'Shared machine');
  assert.ok(body.includes('stop and report. Never take over what the human is using. Record the pid'));
});

test('The Director confirms branch protection covers all branches before launching', () => {
  const text = flat(read('layers/director/.claude/skills/team-director/SKILL.md'));
  assert.ok(text.includes('Forced and delete pushes are not fully blocked: before launching, confirm branch ' +
    'protection covers all branches.'));
});
