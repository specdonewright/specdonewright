// The knowledge-home test: the planning README names a knowledge role and its rules; the template prompts for a row.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REAL_ROOT } from './helpers.mjs';

const README_PATH = 'layers/planning/.claude/team/README.md';
const read = (p) => readFileSync(join(REAL_ROOT, p), 'utf8');
const flat = (t) => t.replace(/\s+/g, ' ');

function docRolesRow(text, role) {
  let inSection = false;
  for (const line of text.split(/\r?\n/)) {
    if (/^## /.test(line)) { inSection = /^## Doc roles\s*$/.test(line); continue; }
    if (inSection && line.startsWith('|') && line.split('|')[1].replace(/[`\s]/g, '') === role) return line;
  }
  return null;
}
const paragraph = () => {
  const p = read(README_PATH).split(/\r?\n\r?\n/).find((b) => b.startsWith('**Knowledge pages.**'));
  assert.ok(p, 'README has no "Knowledge pages." paragraph');
  return flat(p);
};

test('The planning README Doc roles table has a knowledge row: lasting facts, linked, Architect owns, Product reviews', () => {
  const row = docRolesRow(read(README_PATH), 'knowledge');
  assert.ok(row, 'no knowledge row in the planning README');
  assert.match(row, /lasting facts/i);
  assert.match(row, /linked to (its|their) source/i);
  assert.match(row, /Architect/);
  assert.match(row, /Product reviews/);
});

test('The knowledge row is in the planning layer file, not only a delivery file', () => {
  assert.ok(docRolesRow(read(README_PATH), 'knowledge'));
});

test('The README holds the admission test and what stays in the change', () => {
  const p = paragraph();
  assert.match(p, /lasting/);
  assert.match(p, /a future session needs it/);
  assert.match(p, /no code, spec or evidence record/);
  assert.match(p, /links to its source/);
  assert.match(p, /Method, run narrative, dated logs, commands and one change's reasoning stay in the change, linked/);
  assert.match(p, /nothing is dropped/);
});

test('The README holds the soft limit, profile override, three checks and may-not-grow', () => {
  const p = paragraph();
  assert.match(p, /about 250 lines a page/);
  assert.match(p, /a profile may set another number/);
  assert.match(p, /\(a\) .*worth a future session's tokens/);
  assert.match(p, /\(b\) .*not in the architecture doc/);
  assert.match(p, /\(c\) .*remove or shorten what is stale/);
  assert.match(p, /may not grow/);
});

test('The README does not require an automated size check', () => {
  const p = paragraph();
  assert.doesNotMatch(p, /\b(script|automated|npm run|must be checked by)\b/i);
});

test('The profile template doc map hint says to add a knowledge row or write it as not used', () => {
  const t = read('templates/team-profile.md');
  assert.match(t, /Add a knowledge row for each page of lasting product facts, or write it as not used/);
  assert.match(t, /\| knowledge \| Not used \|/);
});
