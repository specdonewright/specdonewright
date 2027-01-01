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

test('Doc roles table has a knowledge row: lasting facts, linked, Architect owns, Product reviews', () => {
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
  assert.match(p, /a future session needs it, in that a role not knowing it would likely decide or build something wrong/);
  assert.match(p, /links to its source, or names it where no file holds it/);
  assert.match(p, /What the code plainly shows is not written/);
  assert.doesNotMatch(p, /no code, spec or evidence record/);
  assert.match(p, /Method, run narrative, dated logs, commands and one change's reasoning stay in the change, linked/);
  assert.match(p, /nothing is dropped/);
});

test('The line states the fact no more firmly than its source, and the detail stays where it is', () => {
  const p = paragraph();
  assert.match(p, /The line states the fact, no more firmly than its source/);
  assert.match(p, /the detail stays in the spec, design, finding or change/);
});

test('A page over the limit is split or flagged; the architecture doc takes checks (a) and (c)', () => {
  const p = paragraph();
  assert.match(p, /may not grow: split it by subject, a row each, or flag it/);
  assert.match(p, /The architecture doc takes checks \(a\) and \(c\) too/);
});

test('The knowledge row covers the domain, a row a page, its link text the subject', () => {
  const row = docRolesRow(read(README_PATH), 'knowledge');
  assert.match(row, /about the domain and how the product works/);
  assert.match(row, /a row a page, its link text the subject/);
});

test('The architecture doc: the Architect owns it, engineers propose', () => {
  assert.match(docRolesRow(read(README_PATH), 'architecture'), /\| Architect; engineers propose \|/);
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
  const hint = flat(t);
  assert.match(hint, /Add a knowledge row for each page of lasting domain or product facts, its link text naming the subject, or write it as not used/);
  assert.match(hint, /\| knowledge \| Not used \|/);
  assert.match(hint, /Not used means no page is kept; the check still runs\./);
});
