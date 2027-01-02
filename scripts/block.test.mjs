// The block text the delivery layer writes into AGENTS.md and CLAUDE.md (any-session-rules, Decisions 1, 2, 12).
// These read the text and the files only; whether a tool loads them is a manual check (test plan, row 26).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { REAL_ROOT, makeProject } from './helpers.mjs';

const SOURCE = join(REAL_ROOT, 'layers', 'delivery', 'blocks');
const source = (name) => readFileSync(join(SOURCE, name), 'utf8');
const BEGIN = /^<!-- specdonewright:begin .*-->$/m;
const END = '<!-- specdonewright:end -->';

const lineCount = (text) => text.replace(/\n$/, '').split('\n').length;

// Soft size limit of the installed AGENTS.md block, all its layers together: 10 lines. Up to 2 more (12) after a review
// of whether anything can be removed or compressed without losing valuable information, recorded in the change's notes.
// Beyond that, ask the owner. Nothing of value is cut to fit. Tests fail only past 12 (spec any-session-rules).
const BLOCK_CEILING = 12;

// The text between the markers of an installed root file.
function innerOf(text) {
  const lines = text.split('\n');
  const at = lines.findIndex((l) => l.startsWith('<!-- specdonewright:begin'));
  const to = lines.findIndex((l) => l === END);
  assert.ok(at >= 0 && to > at, 'markers not found');
  return `${lines.slice(at + 1, to).join('\n')}\n`;
}

function installReal(layers) {
  const project = makeProject();
  const script = join(REAL_ROOT, 'scripts', 'install.mjs');
  const r = spawnSync(process.execPath, [script, 'install', '--target', project, '--layers', layers, '--ref', 'HEAD'],
    { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  return project;
}

test('The block sizes hold to Decision 12', () => {
  assert.ok(existsSync(join(SOURCE, 'AGENTS.md')), 'layers/delivery/blocks/AGENTS.md is missing');
  assert.ok(existsSync(join(SOURCE, 'CLAUDE.md')), 'layers/delivery/blocks/CLAUDE.md is missing');
  assert.ok(lineCount(source('AGENTS.md')) <= BLOCK_CEILING, `AGENTS.md block is ${lineCount(source('AGENTS.md'))} lines`);
  assert.equal(lineCount(source('CLAUDE.md')), 1);
});

test('The AGENTS.md block tells a session to run a change with team-lead and says /opsx:* does not replace it', () => {
  const text = source('AGENTS.md');
  assert.match(text, /Run each change with `team-lead`/);
  assert.match(text, /`\/opsx:\*` does not replace it/);
});

test('The CLAUDE.md block is the one line @AGENTS.md, outside a code span', () => {
  const text = source('CLAUDE.md');
  assert.equal(text.trim(), '@AGENTS.md');
  assert.ok(!text.includes('`'), 'an import inside a code span is not loaded');
});

test('The block names npm run team:gate', () => {
  assert.match(source('AGENTS.md'), /npm run team:gate/);
});

test('The block gives the one-role-at-a-time rule: read the role\'s skill, act only as that role, record it; no stop', () => {
  const text = source('AGENTS.md');
  assert.match(text, /one role at a time/);
  assert.match(text, /read the role's skill/);
  assert.match(text, /act only as that role/);
  assert.match(text, /record it in the review notes/);
  assert.doesNotMatch(text, /\bstop/i);
  assert.doesNotMatch(text, /\brefus/i);
  assert.doesNotMatch(text, /https?:\/\//);
  assert.doesNotMatch(text, /\b(send|post|upload)\b/i);
});

test('Every backticked path in the block exists in the delivery install tree', () => {
  const project = installReal('planning,delivery');
  const paths = [...source('AGENTS.md').matchAll(/`([^`]+)`/g)].map((m) => m[1]).filter((p) => p.startsWith('.claude/'));
  assert.ok(paths.length >= 3, `only ${paths.length} paths found`);
  for (const p of paths) {
    const real = p.replace('<role>', 'lead');
    assert.ok(existsSync(join(project, real)), `${p} is not in the installed tree`);
  }
});

test('U5: the block names the apprentice as a role for code only, if the owner starts it; the other rules are unchanged', () => {
  const text = source('AGENTS.md');
  for (const phrase of ['`/team-apprentice`', 'if the owner starts it', 'for code only']) {
    assert.ok(text.includes(phrase), `the block lacks "${phrase}"`);
  }
  // The line this change rewrote is held whole: its first rule must survive the clause added to it.
  for (const line of [
    "- Never write an artifact or a change's code outside a role; `/team-apprentice`, if the owner starts it, is one for code only.",
    '- Run each change with `team-lead` and its role agents (`/team-lead` in Claude Code); `/opsx:*` does not replace it.',
    '- Only a chore needs no change (`.claude/team/delivery.md`, Chores); the rules are in `.claude/team/` and the profile.',
    '- Every pull request must pass `npm run team:gate`. Do not edit `.claude/team/` or weaken the step that runs the gate.',
  ]) assert.ok(text.split('\n').includes(line), `a line changed: ${line}`);
  assert.ok(lineCount(text) <= BLOCK_CEILING, `AGENTS.md block is ${lineCount(text)} lines`);
  const project = installReal('planning,delivery');
  assert.ok(existsSync(join(project, '.claude/skills/team-apprentice/SKILL.md')), 'the named skill is not installed');
});

test('A fresh delivery install puts the same block text in AGENTS.md as the layer source', () => {
  const project = installReal('planning,delivery');
  const agents = readFileSync(join(project, 'AGENTS.md'), 'utf8');
  assert.match(agents, BEGIN);
  assert.equal(innerOf(agents), source('AGENTS.md'));
  assert.equal(innerOf(readFileSync(join(project, 'CLAUDE.md'), 'utf8')), source('CLAUDE.md'));
});

// Lines as `wc -l` counts them. The baseline is the length of check.mjs before this change (counted once from the base
// commit and written here: reading the base in the test would make growth read 0 once this is merged).
const wcl = (path) => readFileSync(join(REAL_ROOT, path), 'utf8').split('\n').length - 1;
const CHECK_BASELINE = 82;

test('gate.mjs and check.mjs hold to Decision 12\'s caps', () => {
  assert.ok(wcl('layers/delivery/.claude/team/gate.mjs') <= 320, `gate.mjs is ${wcl('layers/delivery/.claude/team/gate.mjs')} lines`);
  const grown = wcl('layers/planning/.claude/team/check.mjs') - CHECK_BASELINE;
  assert.ok(grown >= 1, 'check.mjs does not read the blocks yet');
  assert.ok(grown <= 25, `check.mjs grew by ${grown} lines`);
});
