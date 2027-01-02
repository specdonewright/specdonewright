// The installed-tree test: install the real layers at HEAD into a fixture project, then read what the project would see.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { REAL_ROOT, EXISTING_PROJECT_CONFIG, check, listFiles, makeProject } from './helpers.mjs';

function installReal(layers, project = makeProject()) {
  const script = join(REAL_ROOT, 'scripts', 'install.mjs');
  const r = spawnSync(process.execPath, [script, 'install', '--target', project, '--layers', layers, '--ref', 'HEAD'],
    { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  return project;
}

// The text files the roles and the owner read: the core folders, and the profile the install created.
const isText = (p) => /\.(md|mjs|yaml)$/.test(p);
const coreFiles = (project) => treeFiles(project).filter((p) => p !== 'docs/team-profile.md');
const treeFiles = (project) =>
  listFiles(project).filter((p) => isText(p) && /^(\.claude\/|openspec\/schemas\/|docs\/team-profile\.md$)/.test(p));

const FORBIDDEN = [
  /review-notes\.md/, /team-driven/, /team-lead/,
  /team-(engineer|data|backend|sqe|security)\b/i,
  /\b(Engineers?|Data|Backend|SQE|Security)\b/,
  /\b(at archive|archive pull request|pre-archive|before archiving)\b/,
  /delivery\.md/,
  /team-usage/,
];

// The first run's architecture heading is not the Data role: drop that exact code span, in that file only.
const saidIn = (path, text) => (path === '.claude/team/planning.md' ? text.replaceAll('`## Data`', '') : text);

const forbidden = (path, line) => FORBIDDEN.some((re) => re.test(saidIn(path, line)));

// The three things a planning-only tree may say.
function allowed(path, line) {
  if (path === '.claude/team/check.mjs') return true;
  if (path === '.claude/team/README.md' && line.startsWith('**Layers:**')) return true;
  if (/^\.claude\/skills\/team-(product|architect)\/SKILL\.md$/.test(path)
    && line === 'For a step in a change, also read `delivery.md` beside this file.') return true;
  return false;
}

const linksOf = (text) => [...text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)].map((m) => m[1])
  .filter((l) => !/^([a-z]+:|#)/i.test(l) && !l.includes('<'));
const filesSaidOf = (text) => [...text.matchAll(/`([\w./-]+\.(?:md|mjs|yaml|json))`/g)].map((m) => m[1]);

// A skill says 'beside' the team README for the process docs: they sit in .claude/team/.
const TEAM_DIR = '.claude/team';

// Files that a skill or the README names that are written later, or live in the project: not part of the tree.
const PROJECT_OR_LATER = new Set(['manifest.json', 'package.json', 'config.yaml', 'review-notes.md', 'tasks.md', 'apprentice-notes.md',
  'handoff.md', 'parked.md']); // in a project: the Director's record, and an old parked file it sorts out

function unresolved(project, layers) {
  const bad = [];
  for (const path of treeFiles(project)) {
    const text = readFileSync(join(project, path), 'utf8');
    const dir = dirname(join(project, path));
    for (const link of linksOf(text)) {
      if (!existsSync(resolve(dir, decodeURI(link.split('#')[0])))) bad.push(`${path}: link ${link}`);
    }
    if (path === 'docs/team-profile.md') continue; // a template: its own names are placeholders
    const kept = text.split(/\r?\n/).filter((l) => layers !== 'planning' || !allowed(path, l)).join('\n');
    for (const name of filesSaidOf(kept)) {
      if (PROJECT_OR_LATER.has(name.split('/').pop())) continue;
      if (!existsSync(resolve(dir, name)) && !existsSync(resolve(project, name)) && !existsSync(resolve(project, TEAM_DIR, name))) bad.push(`${path}: file \`${name}\``);
    }
  }
  return bad;
}

test('Planning alone: every relative link and every file a skill or README says to read resolves, except the delivery.md read', () => {
  const project = installReal('planning');
  const bad = unresolved(project, 'planning');
  const rest = bad.filter((b) => !/^\.claude\/skills\/team-(product|architect)\/SKILL\.md: file `delivery\.md`$/.test(b));
  assert.deepEqual(rest, []);
});

test('Planning alone: the tree mentions no review-notes.md, team-driven, team-lead or delivery role, but for three places', () => {
  const project = installReal('planning');
  const hits = [];
  for (const path of coreFiles(project)) {
    readFileSync(join(project, path), 'utf8').split(/\r?\n/).forEach((line, i) => {
      if (forbidden(path, line) && !allowed(path, line)) hits.push(`${path}:${i + 1}: ${line.trim().slice(0, 110)}`);
    });
  }
  assert.deepEqual(hits, []);
});

test('The exemptions are narrow, and the check can fail: a planted mention is caught', () => {
  assert.equal(allowed('.claude/team/README.md', '**Layers:** x team-lead'), true);
  assert.equal(allowed('.claude/team/planning.md', '**Layers:** x team-lead'), false);
  assert.equal(allowed('.claude/skills/team-product/SKILL.md', 'Ask the team-lead.'), false);
  assert.ok(FORBIDDEN.some((re) => re.test('Ask the Engineer.')));
  assert.ok(FORBIDDEN.some((re) => re.test('checked at archive.')));
  assert.ok(!FORBIDDEN.some((re) => re.test('from proposal to archive')));
  assert.ok(FORBIDDEN.some((re) => re.test('See delivery.md.')));
  assert.equal(allowed('.claude/skills/team-planning-lead/SKILL.md', 'See delivery.md.'), false);
  assert.ok(FORBIDDEN.some((re) => re.test('Record with the `team-usage` skill.')));
  const planning = '.claude/team/planning.md';
  assert.equal(forbidden(planning, 'an architecture doc (`## Data`)'), false);
  assert.equal(forbidden(planning, 'an architecture doc (`## Data`) that Data writes'), true);
  assert.equal(forbidden('.claude/team/README.md', 'an architecture doc (`## Data`)'), true);
});

// The planning lead is a skill only: it must reach the owner and call the roles, which an agent cannot.
const LEAD_SKILL = '.claude/skills/team-planning-lead/SKILL.md';
const LEAD_AGENT = '.claude/agents/team-planning-lead.md';
const planningLeadProblems = (project) => [
  ...(existsSync(join(project, LEAD_SKILL)) ? [] : [`missing: ${LEAD_SKILL}`]),
  ...(existsSync(join(project, LEAD_AGENT)) ? [`must not exist: ${LEAD_AGENT}`] : []),
];

test('Planning alone: the planning lead is a skill with no agent file, and the check can fail', () => {
  const project = installReal('planning');
  assert.deepEqual(planningLeadProblems(project), []);
  // Planted copy 1: the skill folder removed.
  const noSkill = installReal('planning');
  rmSync(join(noSkill, '.claude/skills/team-planning-lead'), { recursive: true, force: true });
  assert.deepEqual(planningLeadProblems(noSkill), [`missing: ${LEAD_SKILL}`]);
  // Planted copy 2: an agent file added.
  const withAgent = installReal('planning');
  writeFileSync(join(withAgent, LEAD_AGENT), 'agent\n');
  assert.deepEqual(planningLeadProblems(withAgent), [`must not exist: ${LEAD_AGENT}`]);
});

test('Both layers: every relative link and every file a skill or README says to read resolves, delivery.md included', () => {
  const project = installReal('planning,delivery');
  assert.ok(existsSync(join(project, '.claude/team/delivery.md')));
  for (const role of ['team-product', 'team-architect']) {
    assert.ok(existsSync(join(project, '.claude/skills', role, 'delivery.md')), role);
  }
  assert.deepEqual(unresolved(project, 'planning,delivery'), []);
});

// Every `/team-…` slash name a core file says must be a skill the install has (a stale pointer is caught here).
const slashNamesOf = (text) => [...text.matchAll(/`\/(team-[\w-]+)`/g)].map((m) => m[1]);
function staleSkillNames(project, files = coreFiles(project)) {
  const bad = [];
  for (const path of files) {
    for (const name of slashNamesOf(readFileSync(join(project, path), 'utf8'))) {
      if (!existsSync(join(project, '.claude/skills', name, 'SKILL.md'))) bad.push(`${path}: /${name}`);
    }
  }
  return bad;
}

test('Every /team-… skill a core file names exists, in both installs, and the check can fail', () => {
  for (const layers of ['planning', 'planning,delivery']) {
    const project = installReal(layers);
    assert.deepEqual(staleSkillNames(project), [], layers);
    // Planted core file naming a skill that does not exist: it must be reported.
    writeFileSync(join(project, '.claude/team/planted.md'), 'Run `/team-nobody` first.\n');
    assert.deepEqual(staleSkillNames(project, ['.claude/team/planted.md']), ['.claude/team/planted.md: /team-nobody']);
  }
  // A renamed skill folder leaves the pointers to it stale (team-lead's pointer, with delivery installed).
  const renamed = installReal('planning,delivery');
  rmSync(join(renamed, '.claude/skills/team-planning-lead'), { recursive: true, force: true });
  assert.ok(staleSkillNames(renamed).length > 0);
});

// team-lead step 6 names `team-usage` without a slash, so the slash-name test above does not cover it.
const usageProblems = (project) => [
  ...(readFileSync(join(project, '.claude/skills/team-lead/SKILL.md'), 'utf8').includes('team-usage') ? [] : ['team-lead does not name team-usage']),
  ...(existsSync(join(project, '.claude/skills/team-usage/SKILL.md')) ? [] : ['missing: .claude/skills/team-usage/SKILL.md']),
];

test('team-usage: absent from the planning-only tree; in the both-layers tree team-lead names it and the folder exists; the check can fail', () => {
  const planning = installReal('planning');
  assert.ok(!existsSync(join(planning, '.claude/skills/team-usage')));
  const project = installReal('planning,delivery');
  assert.deepEqual(usageProblems(project), []);
  rmSync(join(project, '.claude/skills/team-usage'), { recursive: true, force: true });
  assert.deepEqual(usageProblems(project), ['missing: .claude/skills/team-usage/SKILL.md']);
  const lead = join(project, '.claude/skills/team-lead/SKILL.md');
  writeFileSync(lead, readFileSync(lead, 'utf8').replaceAll('team-usage', 'team-other'));
  assert.deepEqual(usageProblems(project), ['team-lead does not name team-usage', 'missing: .claude/skills/team-usage/SKILL.md']);
});

// The Slow checks setting in the profile: off in a new install, and never written into a profile the project already has.
const PROFILE = 'docs/team-profile.md';
const sectionOf = (text, heading) => text.split(/^(?=## )/m).find((s) => s.split(/\r?\n/)[0] === heading) ?? null;

test('Slow checks, new install: the profile has the section, and its only after-merge example is inside a comment', () => {
  const project = installReal('planning,delivery');
  const section = sectionOf(readFileSync(join(project, PROFILE), 'utf8'), '## Slow checks');
  assert.ok(section, 'no ## Slow checks section');
  const comments = section.match(/<!--[\s\S]*?-->/g) ?? [];
  assert.ok(!section.replace(/<!--[\s\S]*?-->/g, '').includes('after-merge'), 'after-merge outside a comment');
  const isExample = (line) => /^- .*: after-merge, cap \d+ minutes\./.test(line);
  const examples = section.split(/\r?\n/).filter(isExample);
  assert.equal(examples.length, 1);
  assert.match(examples[0], /emulator/);
  assert.ok(comments.some((c) => c.split(/\r?\n/).includes(examples[0])), 'the example is not inside a comment');
});

test('Slow checks, upgrade: an existing profile is left byte for byte, and the install check passes', () => {
  const own = '# Our profile\n\nOur own text, with no section on slow tests.\n';
  const config = EXISTING_PROJECT_CONFIG.replace('context: |\n', `context: |\n  Team profile: ${PROFILE}\n`);
  assert.notEqual(config, EXISTING_PROJECT_CONFIG);
  const project = makeProject({ config, extraFiles: { [PROFILE]: own } });
  installReal('planning,delivery', project);
  assert.deepEqual(readFileSync(join(project, PROFILE)), Buffer.from(own));
  const r = check(project);
  assert.equal(r.status, 0, r.out);
});

// The block sources (layers/<layer>/blocks/) are written as marked blocks into AGENTS.md and CLAUDE.md, never as files.
const MANIFEST_PATH = '.claude/team/manifest.json';
const rootManifest = (project) => JSON.parse(readFileSync(join(project, MANIFEST_PATH), 'utf8'));
const innerBetweenMarkers = (text) => {
  const lines = text.split('\n');
  const at = lines.findIndex((l) => l.startsWith('<!-- specdonewright:begin'));
  const to = lines.findIndex((l) => l === '<!-- specdonewright:end -->');
  return `${lines.slice(at + 1, to).join('\n')}\n`;
};

test('blocks/ is not installed as a file in the tree; planning-only has no AGENTS.md', () => {
  const both = installReal('planning,delivery');
  const all = listFiles(both);
  assert.ok(all.includes('AGENTS.md') && all.includes('CLAUDE.md'), 'the two root files are written');
  assert.deepEqual(all.filter((p) => p.split('/').includes('blocks')), []);
  assert.deepEqual(Object.keys(rootManifest(both).files).filter((p) => p.split('/').includes('blocks')), []);
  const planning = installReal('planning');
  const root = listFiles(planning);
  assert.ok(!root.includes('AGENTS.md') && !root.includes('CLAUDE.md'));
});

test('gate.mjs is a core file in the manifest and the manifest holds blocks only with delivery', () => {
  const both = installReal('planning,delivery');
  const m = rootManifest(both);
  assert.deepEqual(Object.keys(m.blocks ?? {}).sort(), ['AGENTS.md', 'CLAUDE.md']);
  for (const name of ['AGENTS.md', 'CLAUDE.md']) {
    const hash = createHash('sha256').update(innerBetweenMarkers(readFileSync(join(both, name), 'utf8'))).digest('hex');
    assert.equal(m.blocks[name], hash, name);
  }
  assert.ok('.claude/team/gate.mjs' in m.files);
  const planning = installReal('planning');
  assert.ok(!('blocks' in rootManifest(planning)));
});

// The core's scripts run inside a project and must pass its lint as installed. ESLint's recommended no-control-regex
// rejects a control character in a regular expression, so the core's scripts hold none.
test('No core script holds a control character in a regular expression', () => {
  const project = installReal('planning,delivery');
  const scripts = treeFiles(project).filter((p) => p.endsWith('.mjs'));
  assert.ok(scripts.length > 0);
  const escape = /\\(x[01][0-9a-f]|u00[01][0-9a-f]|x7f|u007f|x[89][0-9a-f]|u00[89][0-9a-f])/i;
  for (const file of scripts) {
    const lines = readFileSync(join(project, file), 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const literal of line.match(/\/(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n[])+\/[a-z]*/g) ?? []) {
        assert.doesNotMatch(literal, escape, `${file}:${i + 1} ${literal}`);
      }
    });
  }
});

// The director layer (director-launch): the real layer installs with delivery, and the check passes.
const DIRECTOR_FILES = ['.claude/team/director.mjs', '.claude/skills/team-director/SKILL.md', '.claude/team/director-session.md'];
const blockOf = (project, name) => innerBetweenMarkers(readFileSync(join(project, name), 'utf8').replace(/\r\n/g, '\n'));

test('Director: the real layer installs its three files with planning and delivery and the check passes', () => {
  const project = installReal('planning,delivery,director');
  for (const p of DIRECTOR_FILES) {
    assert.ok(existsSync(join(project, p)), p);
    assert.ok(p in rootManifest(project).files, p);
  }
  assert.deepEqual(rootManifest(project).layers, ['planning', 'delivery', 'director']);
  const r = check(project);
  assert.equal(r.status, 0, r.out);
  assert.deepEqual(staleSkillNames(project), []);
});

const POINTER = '- Talking with the owner, not acting as a lead or role: follow `.claude/team/director-session.md`; read it if not loaded.';

test('Director: the real CLAUDE.md block is the two imports, each file exists, and AGENTS.md adds the one pointer line', () => {
  const project = installReal('planning,delivery,director');
  const block = blockOf(project, 'CLAUDE.md');
  assert.equal(block, '@AGENTS.md\n@.claude/team/director-session.md\n');
  for (const line of block.trim().split('\n')) assert.ok(existsSync(join(project, line.slice(1))), line);
  const agents = blockOf(project, 'AGENTS.md');
  assert.equal(agents, `${blockOf(installReal('planning,delivery'), 'AGENTS.md')}${POINTER}\n`);
  assert.ok(existsSync(join(project, POINTER.match(/`([^`]+)`/)[1])), 'the file the pointer names is missing');
  // The installed block's ceiling: the rule is beside BLOCK_CEILING in scripts/block.test.mjs.
  const lines = agents.replace(/\n$/, '').split('\n').length;
  assert.ok(lines <= 12, `installed AGENTS.md block is ${lines} lines`);
});

test('Director: dropping the layer from a real install leaves both blocks as a plain install\'s', () => {
  const project = installReal('planning,delivery,director');
  installReal('planning,delivery', project);
  const plain = installReal('planning,delivery');
  for (const name of ['AGENTS.md', 'CLAUDE.md']) assert.equal(blockOf(project, name), blockOf(plain, name), name);
  assert.ok(!readFileSync(join(project, 'AGENTS.md'), 'utf8').includes('director-session.md'), 'AGENTS.md still names the file');
  const r = check(project);
  assert.equal(r.status, 0, r.out);
});

test('Director: every relative link and every file a skill or README says to read resolves with all three layers', () => {
  assert.deepEqual(unresolved(installReal('planning,delivery,director'), 'planning,delivery,director'), []);
});

test('Director: a plain planning,delivery install of the real layers has no director file and a one-line block', () => {
  const project = installReal('planning,delivery');
  for (const p of DIRECTOR_FILES) assert.ok(!existsSync(join(project, p)), p);
  assert.ok(!existsSync(join(project, '.claude/skills/team-director')));
  assert.equal(blockOf(project, 'CLAUDE.md'), '@AGENTS.md\n');
  assert.ok(!readFileSync(join(project, 'AGENTS.md'), 'utf8').includes('director-session.md'), 'AGENTS.md names the file');
});
