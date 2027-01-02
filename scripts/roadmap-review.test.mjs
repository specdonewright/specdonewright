// The roadmap-review mode test: install the planning layer alone at HEAD, then check the text the roles would read.
// It guards the required fields the roadmap-review-mode and first-run specs name, and nothing more.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { REAL_ROOT, makeProject } from './helpers.mjs';

function installPlanning() {
  const project = makeProject();
  const script = join(REAL_ROOT, 'scripts', 'install.mjs');
  const r = spawnSync(process.execPath, [script, 'install', '--target', project, '--layers', 'planning', '--ref', 'HEAD'],
    { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  return project;
}

const flat = (s) => s.replace(/\s+/g, ' ');
const paragraphs = (s) => s.split(/\r?\n\s*\r?\n/).map(flat);

// One checker over a planning.md text: returns the list of what is missing (empty when the text is right).
function checkPlanning(text) {
  const bad = [];
  const at = text.search(/^## Roadmap review\s*$/m);
  if (at < 0) bad.push('no "## Roadmap review" section');
  const rest = at < 0 ? '' : text.slice(at + 1);
  const next = rest.search(/^## /m);
  const section = next < 0 ? rest : rest.slice(0, next);

  const pos = ['Strategy', 'Milestones', 'Order', 'Knowledge'].map((w) => section.indexOf(`**${w}`));
  if (pos.some((p) => p < 0) || pos.some((p, i) => i && p < pos[i - 1])) bad.push('Strategy, Milestones, Order, Knowledge not in that order');

  const flatSection = flat(section);
  for (const phrase of [
    'is there an architecture doc, and a row naming the subject of each page',
    'is anything stale',
    'what archived since the last review is missing from them',
    'Give the number of pages and the lines in each and in the architecture doc',
    'propose what to merge, shorten, move out or drop',
    'A split since the last review is flagged',
    'Each idea: place, keep or drop, for the owner to decide',
    'writing one-line proposals with a reason to the notes file',
  ]) if (!flatSection.includes(phrase)) bad.push(`review lacks "${phrase}"`);
  if (!flat(text).includes('Product and the Architect propose; the human orders')) bad.push('lacks "the human orders"');
  if (!flatSection.includes('for the owner to order and approve')) bad.push('lacks "for the owner to order"');

  const milestones = section.split(/\r?\n/).find((l) => l.includes('**Milestones')) ?? '';
  if (!/gives? a user a result/.test(flat(milestones))) bad.push('Milestones line lacks "gives a user a result"');

  const paras = paragraphs(section);
  if (!flat(section).includes('names its milestone and the strategy point')) bad.push('lacks "names its milestone and the strategy point"');
  const rule = paras.find((p) => p.includes('names its milestone and the strategy point')) ?? '';
  if (!rule.includes('listed as such, not ordered')) bad.push('that paragraph lacks "listed as such, not ordered"');

  const first = paras.find((p) => p.startsWith('**First run**'));
  if (!first) bad.push('no **First run** paragraph');
  else {
    for (const phrase of [
      'top ready item',
      'It ends there',
      'It also seeds what roles will read, each with its doc-map row',
      'only from what the owner said and the repository shows, for the owner to approve',
      'the Architect drafts an architecture doc (`## Shape`, `## Data`, `## Stack`, `## Decisions`)',
      'Product a knowledge page (`## Who uses it`, `## Their words`, `## How their world works`)',
      'A doc the map already names is kept, never overwritten or doubled',
      'An unknown stays a one-line question, never a guess',
    ]) if (!first.includes(phrase)) bad.push(`First run paragraph lacks "${phrase}"`);
  }

  const spikes = text.slice(text.search(/^## Spikes\s*$/m));
  if (!flat(spikes).includes('Lasting facts and decisions in the findings are captured (README)')) bad.push('Spikes lacks the capture sentence');
  return bad;
}

const checkSkill = (text) => (text.includes('Roadmap review') ? [] : ['skill does not name "Roadmap review"']);
const checkScope = (text) => (flat(text).includes('Write only to the notes file, and, when asked, to the vision, roadmap, idea docs and first knowledge page.')
  ? [] : ['Product may not write the first knowledge page']);

// One checker over the lead skill text: a numbered step names the meeting run and says it calls no agents.
function checkLeadSkill(text) {
  const step = text.split(/\r?\n/).find((l) => /^\d+\. /.test(l) && /meeting run/i.test(l) && /call no agents/i.test(l));
  return step ? [] : ['no numbered step says a meeting run calls no agents'];
}

const project = installPlanning();
const lead = readFileSync(join(project, '.claude/skills/team-planning-lead/SKILL.md'), 'utf8');
const planning = readFileSync(join(project, '.claude/team/planning.md'), 'utf8');
const architect = readFileSync(join(project, '.claude/skills/team-architect/SKILL.md'), 'utf8');
const product = readFileSync(join(project, '.claude/skills/team-product/SKILL.md'), 'utf8');

// A planted copy must differ from the text, so a planted change that hits nothing cannot pass.
const plant = (text, from, to) => {
  const out = text.replace(from, to);
  assert.notEqual(out, text, `planting ${from} changed nothing`);
  return out;
};
const reports = (text, message) => {
  const bad = checkPlanning(text);
  assert.ok(bad.some((b) => b.includes(message)), `expected a report of "${message}", got ${JSON.stringify(bad)}`);
};

test('planning.md has the Roadmap review section', () => {
  assert.match(planning, /^## Roadmap review\s*$/m);
});

test('Strategy, Milestones, Order and Knowledge come in that order', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.includes('in that order')), []);
});

test('the Milestones line asks for the result a user gets (review-notes 23)', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.includes('gives a user a result')), []);
});

test('the text names the milestone and the strategy point of an item', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.startsWith('lacks "names')), []);
});

test('an item that cannot name both is listed, not ordered (review-notes 23)', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.includes('not ordered')), []);
});

test('a First run paragraph names the top ready item', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.includes('First run')), []);
});

test('the Knowledge step asks what is missing or stale, counts, and proposes what to cut', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.startsWith('review lacks')), []);
});

test('the review proposes to the notes file and the owner orders', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => /the human orders|owner to order|proposals/.test(b)), []);
});

test('the First run seeds both docs, keeps a mapped doc, never guesses, and stops', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.startsWith('First run')), []);
});

test('Spikes capture lasting facts', () => {
  assert.deepEqual(checkPlanning(planning).filter((b) => b.startsWith('Spikes')), []);
});

test('Product may write the first knowledge page', () => {
  assert.deepEqual(checkScope(product), []);
});

test('both planning skills name the Roadmap review', () => {
  assert.deepEqual(checkSkill(architect), [], 'Architect SKILL.md');
  assert.deepEqual(checkSkill(product), [], 'Product SKILL.md');
});

test('the whole planning.md text passes the checker', () => {
  assert.deepEqual(checkPlanning(planning), []);
});

test('planted copy: Order before Strategy is reported', () => {
  const lines = planning.split('\n');
  const s = lines.findIndex((l) => /^1\. \*\*Strategy/.test(l));
  const o = lines.findIndex((l) => /^3\. \*\*Order/.test(l));
  assert.ok(s >= 0 && o >= 0, 'the Strategy and Order lines exist');
  [lines[s], lines[o]] = [lines[o], lines[s]];
  reports(lines.join('\n'), 'in that order');
});

test('planted copy: the milestone sentence removed is reported', () => {
  reports(plant(planning, 'names its milestone and the strategy point', 'names its place'), 'lacks "names');
});

test('planted copy: the "not ordered" clause removed is reported', () => {
  reports(plant(planning, 'listed as such, not ordered', 'listed as such'), 'not ordered');
});

test('planted copy: "gives a user a result" removed is reported', () => {
  reports(plant(planning, /gives? a user a result/, 'is worth doing'), 'gives a user a result');
});

test('planted copy: Knowledge before Order is reported', () => {
  reports(plant(planning, /^3\. \*\*Order/m, '3. **Knowledge** moved\n3. **Order'), 'in that order');
});

const words = (phrase) => new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'));
const planted = [
  ['is there an architecture doc', 'review lacks'],
  ['is anything stale', 'review lacks'],
  ['what archived since the last review', 'review lacks'],
  ['the lines in each', 'review lacks'],
  ['merge, shorten, move out or drop', 'review lacks'],
  ['A split since the last review is flagged', 'review lacks'],
  ['Each idea: place, keep or drop, for the owner to decide', 'review lacks'],
  ['one-line proposals with a reason', 'review lacks'],
  ['the human orders', 'the human orders'],
  ['for the owner to order and approve', 'owner to order'],
  ['It ends there', 'lacks "It ends there"'],
  ['It also seeds what roles will read', 'It also seeds'],
  ['for the owner to approve, in short', 'for the owner to approve'],
  ['the Architect drafts an architecture doc', 'the Architect drafts'],
  ['Product a knowledge page', 'Product a knowledge page'],
  ['never overwritten or doubled', 'A doc the map already names'],
  ['never a guess', 'An unknown stays'],
  ['are captured (README)', 'Spikes lacks'],
];
for (const [phrase, message] of planted) {
  test(`planted copy: "${phrase}" removed is reported`, () => {
    reports(plant(planning, words(phrase), 'x'), message);
  });
}

test('planted copy: the old Product write scope is reported', () => {
  assert.notDeepEqual(checkScope(plant(product, 'first knowledge page', 'profile')), []);
});

test('planted copy: no First run paragraph is reported', () => {
  reports(plant(planning, /^\*\*First run\*\*[^\n]*(\n[^\n]+)*\n?/m, ''), 'no **First run**');
});

test('planted copy: a First run paragraph without "top ready item" is reported', () => {
  reports(plant(planning, 'top ready item', 'result'), 'lacks "top ready item"');
});

test('planted copy: Architect SKILL.md without "Roadmap review" is reported', () => {
  assert.notDeepEqual(checkSkill(plant(architect, /Roadmap review/g, 'the review')), []);
});

test('planted copy: Product SKILL.md without "Roadmap review" is reported', () => {
  assert.notDeepEqual(checkSkill(plant(product, /Roadmap review/g, 'the review')), []);
});

test('the installed lead skill has a numbered step: a meeting run calls no agents', () => {
  assert.deepEqual(checkLeadSkill(lead), []);
});

test('planted copy: a lead skill without that step is reported', () => {
  const bad = checkLeadSkill(plant(lead, /^2\. \*\*In a meeting run, call no agents\.\*\*/m, '2. **Be brief.**'));
  assert.equal(bad.length, 1);
});
