import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, unlinkSync, utimesSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { addProfileLine, sha256 } from './install.mjs';
import { satisfies } from './semver.mjs';
import {
  REAL_ROOT, EXISTING_PROJECT_CONFIG, check, commitChange, git, install, listFiles, makeClone, makeProject, read, tmp,
  topLevelBlocks, write,
} from './helpers.mjs';

const MANIFEST = '.claude/team/manifest.json';
const manifestOf = (project) => JSON.parse(read(project, MANIFEST));
const USAGE_FILES = ['.claude/skills/team-usage/SKILL.md', '.claude/skills/team-usage/usage.mjs'];
const PROFILE_LINE = '  Team profile: docs/team-profile.md';

// ---- layers and refusals ----

test('Delivery layer without planning: refused with the message, nothing written', () => {
  const clone = makeClone();
  const project = makeProject();
  const before = listFiles(project);
  const r = install(clone, project, '--layers', 'delivery', '--ref', 'v0.1.0');
  assert.notEqual(r.status, 0);
  assert.match(r.out, /delivery layer requires the planning layer/);
  assert.deepEqual(listFiles(project), before);
});

test('An unknown layer, or no layers, is refused', () => {
  const clone = makeClone();
  const project = makeProject();
  assert.notEqual(install(clone, project, '--layers', 'bogus', '--ref', 'v0.1.0').status, 0);
  assert.notEqual(install(clone, project, '--ref', 'v0.1.0').status, 0);
});

test('Planning layer alone: expected files only, and the manifest lists them', () => {
  const clone = makeClone();
  const project = makeProject();
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  const files = listFiles(project).filter((p) => p.startsWith('.claude/') || p.startsWith('openspec/schemas'));
  assert.deepEqual(files, [
    '.claude/agents/team-product.md',
    '.claude/skills/team-product/SKILL.md',
    '.claude/team/README.md',
    '.claude/team/check.mjs',
    '.claude/team/manifest.json',
    '.claude/team/planning.md',
  ]);
  const m = manifestOf(project);
  assert.deepEqual(m.layers, ['planning']);
  assert.equal(m.version, '0.1.0');
  assert.deepEqual(Object.keys(m.files).sort(), files.filter((p) => p !== MANIFEST));
  assert.equal(m.files['.claude/team/README.md'], sha256('readme v1\nline two\n'));
  for (const p of USAGE_FILES) assert.ok(!files.includes(p) && !(p in m.files), `planning alone: ${p}`);
});

test('Both layers: every file of both layers, the schema and team-lead', () => {
  const clone = makeClone();
  const project = makeProject();
  const r = install(clone, project, '--layers', 'delivery,planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  const files = listFiles(project);
  for (const p of ['.claude/skills/team-lead/SKILL.md', '.claude/team/delivery.md', '.claude/team/planning.md',
    'openspec/schemas/team-driven/schema.yaml', MANIFEST]) assert.ok(files.includes(p), p);
  assert.deepEqual(manifestOf(project).layers, ['planning', 'delivery']);
  for (const p of USAGE_FILES) {
    assert.ok(files.includes(p), p);
    assert.equal(manifestOf(project).files[p], sha256(read(project, p)), p);
  }
});

test('The real layers at HEAD: both layers match the import commit plus the split, and the check passes', () => {
  const project = makeProject();
  const script = join(REAL_ROOT, 'scripts', 'install.mjs');
  const r = spawnSync(process.execPath, [script, 'install', '--target', project, '--layers', 'planning,delivery', '--ref', 'HEAD'],
    { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(check(project).status, 0);
  const installed = listFiles(project).filter((p) => /^(\.claude|openspec\/schemas)\//.test(p));
  let imported;
  try {
    imported = execFileSync('git', ['ls-tree', '-r', '--name-only', 'df58eef', '--', 'layers'], { cwd: REAL_ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      .split('\n').filter(Boolean).map((p) => p.replace(/^layers\//, ''));
  } catch {
    return; // a clone without the import commit: the check above is all there is
  }
  const expected = [...imported, '.claude/team/planning.md', '.claude/team/delivery.md', '.claude/team/check.mjs',
    MANIFEST, '.claude/skills/team-product/delivery.md', '.claude/skills/team-architect/delivery.md',
    '.claude/skills/team-planning-lead/SKILL.md', '.claude/skills/team-usage/SKILL.md', '.claude/skills/team-usage/usage.mjs', '.claude/team/gate.mjs'].sort();
  assert.deepEqual(installed, expected);
});

// ---- pinning ----

test('Install from a tag with a local clone: later and uncommitted work is not installed', () => {
  const clone = makeClone();
  const tagCommit = git(clone, 'rev-parse', 'v0.1.0');
  commitChange(clone, { 'layers/planning/.claude/team/README.md': 'readme LATER\n', 'layers/planning/.claude/team/extra.md': 'later file\n' });
  write(clone, 'layers/planning/.claude/team/planning.md', 'planning UNCOMMITTED\n');
  write(clone, 'layers/planning/.claude/team/untracked.md', 'untracked\n');
  const project = makeProject();
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, '.claude/team/README.md'), 'readme v1\nline two\n');
  assert.equal(read(project, '.claude/team/planning.md'), 'planning v1\n');
  assert.ok(!existsSync(join(project, '.claude/team/extra.md')));
  assert.ok(!existsSync(join(project, '.claude/team/untracked.md')));
  assert.equal(manifestOf(project).commit, tagCommit);
  assert.equal(check(project).status, 0);
});

test('A clone without --ref is refused: it would read the working tree', () => {
  const clone = makeClone();
  const project = makeProject();
  const r = install(clone, project, '--layers', 'planning');
  assert.notEqual(r.status, 0);
  assert.match(r.out, /--ref/);
  assert.ok(!existsSync(join(project, '.claude')));
});

test('A ref that does not exist is refused before any write', () => {
  const clone = makeClone();
  const project = makeProject();
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v9.9.9');
  assert.notEqual(r.status, 0);
  assert.ok(!existsSync(join(project, '.claude')));
});

test('Upgrade: changed files updated, dropped files removed, manifest says the new version', () => {
  const clone = makeClone();
  const project = makeProject();
  assert.equal(install(clone, project, '--layers', 'planning,delivery', '--ref', 'v0.1.0').status, 0);
  assert.ok(existsSync(join(project, '.claude/skills/team-lead/old.md')));
  const v2 = commitChange(clone, {
    'layers/planning/.claude/team/README.md': 'readme v2\n',
    'layers/delivery/.claude/skills/team-lead/old.md': null,
    'layers/delivery/.claude/skills/team-lead/new.md': 'new in v2\n',
  }, { version: '0.2.0' });
  const r = install(clone, project, '--layers', 'planning,delivery', '--ref', 'v0.2.0');
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, '.claude/team/README.md'), 'readme v2\n');
  assert.ok(!existsSync(join(project, '.claude/skills/team-lead/old.md')));
  assert.equal(read(project, '.claude/skills/team-lead/new.md'), 'new in v2\n');
  const m = manifestOf(project);
  assert.equal(m.version, '0.2.0');
  assert.equal(m.commit, v2);
  assert.ok(!('.claude/skills/team-lead/old.md' in m.files));
  assert.equal(check(project).status, 0);
});

test('Upgrade to fewer layers removes the dropped layer files and their empty folders', () => {
  const clone = makeClone();
  const project = makeProject();
  install(clone, project, '--layers', 'planning,delivery', '--ref', 'v0.1.0');
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.ok(!existsSync(join(project, '.claude/skills/team-lead')));
  assert.ok(!existsSync(join(project, 'openspec/schemas')));
  assert.ok(existsSync(join(project, 'openspec/config.yaml')));
});

test('Upgrade when a dropped file and its folder were already deleted by hand', () => {
  const clone = makeClone();
  const project = makeProject();
  install(clone, project, '--layers', 'planning,delivery', '--ref', 'v0.1.0');
  rmSync(join(project, '.claude/skills/team-lead'), { recursive: true });
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.ok(!existsSync(join(project, 'openspec/schemas')));
  assert.ok(!('.claude/skills/team-lead/SKILL.md' in manifestOf(project).files));
});

test('A local edit before an upgrade: stops and names the file; --force continues', () => {
  const clone = makeClone();
  const project = makeProject();
  install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  write(project, '.claude/skills/team-product/SKILL.md', 'my edit\n');
  commitChange(clone, { 'layers/planning/.claude/team/README.md': 'readme v2\n' }, { version: '0.2.0' });
  const refused = install(clone, project, '--layers', 'planning', '--ref', 'v0.2.0');
  assert.notEqual(refused.status, 0);
  assert.match(refused.out, /\.claude\/skills\/team-product\/SKILL\.md/);
  assert.equal(read(project, '.claude/team/README.md'), 'readme v1\nline two\n');
  assert.equal(read(project, '.claude/skills/team-product/SKILL.md'), 'my edit\n');
  assert.equal(manifestOf(project).version, '0.1.0');
  const forced = install(clone, project, '--layers', 'planning', '--ref', 'v0.2.0', '--force');
  assert.equal(forced.status, 0, forced.out);
  assert.equal(read(project, '.claude/skills/team-product/SKILL.md'), 'product skill v1\n');
  assert.equal(manifestOf(project).version, '0.2.0');
});

test('A CRLF checkout is not a local edit to the install', () => {
  const clone = makeClone();
  const project = makeProject();
  install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  write(project, '.claude/team/README.md', 'readme v1\r\nline two\r\n');
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
});

// ---- the npx form ----

function npxCopy(clone, repository) {
  const dir = tmp('npx');
  for (const p of ['package.json', 'layers', 'templates', 'scripts']) cpSync(join(clone, p), join(dir, p), { recursive: true });
  const pkg = JSON.parse(read(dir, 'package.json'));
  pkg.repository = repository;
  write(dir, 'package.json', JSON.stringify(pkg, null, 2));
  return dir;
}

function runNpx(dir, project, ...args) {
  const r = spawnSync(process.execPath, [join(dir, 'scripts', 'install.mjs'), 'install', ...args],
    { cwd: project, encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
  return { status: r.status, out: r.stdout + r.stderr };
}

test('The npx form (no .git): the commit comes from git ls-remote of the repository', () => {
  const clone = makeClone();
  const tagCommit = git(clone, 'rev-parse', 'v0.1.0');
  const bare = tmp('remote');
  git(clone, 'clone', '-q', '--bare', clone, bare);
  const dir = npxCopy(clone, bare);
  assert.ok(!existsSync(join(dir, '.git')));
  const project = makeProject();
  const r = runNpx(dir, project, '--layers', 'planning');
  assert.equal(r.status, 0, r.out);
  assert.equal(manifestOf(project).commit, tagCommit);
  assert.equal(check(project).status, 0);
});

test('The npx form resolves an annotated tag to its commit', () => {
  const clone = makeClone();
  git(clone, 'tag', '-d', 'v0.1.0');
  git(clone, 'tag', '-a', 'v0.1.0', '-m', 'annotated');
  const commit = git(clone, 'rev-parse', 'HEAD');
  const dir = npxCopy(clone, clone);
  const project = makeProject();
  const r = runNpx(dir, project, '--layers', 'planning');
  assert.equal(r.status, 0, r.out);
  assert.equal(manifestOf(project).commit, commit);
});

test('The npx form with ls-remote failing records the commit as unknown, warns, and still installs', () => {
  const clone = makeClone();
  const dir = npxCopy(clone, join(tmp('nowhere'), 'no-such-repository'));
  const project = makeProject();
  const r = runNpx(dir, project, '--layers', 'planning');
  assert.equal(r.status, 0, r.out);
  assert.equal(manifestOf(project).commit, 'unknown');
  assert.match(r.out, /WARNING.*unknown/s);
  assert.equal(check(project).status, 0);
});

test('The npx form reads the commit from the .package-lock.json of the node_modules folder holding the package', () => {
  const clone = makeClone();
  const sha = 'ab'.repeat(20);
  const outer = tmp('npxlock');
  const dir = join(outer, 'node_modules', 'specdonewright');
  for (const p of ['package.json', 'layers', 'templates', 'scripts']) cpSync(join(clone, p), join(dir, p), { recursive: true });
  const pkg = JSON.parse(read(dir, 'package.json'));
  pkg.repository = join(tmp('nowhere'), 'no-such-repository');
  write(dir, 'package.json', JSON.stringify(pkg, null, 2));
  const lock = { packages: { 'node_modules/specdonewright': { resolved: `git+ssh://git@github.com/o/specdonewright.git#${sha}` } } };
  write(outer, 'node_modules/.package-lock.json', JSON.stringify(lock));
  const project = makeProject();
  let r = runNpx(dir, project, '--layers', 'planning');
  assert.equal(r.status, 0, r.out);
  assert.equal(manifestOf(project).commit, sha);
  unlinkSync(join(outer, 'node_modules', '.package-lock.json'));
  const project2 = makeProject();
  r = runNpx(dir, project2, '--layers', 'planning');
  assert.equal(r.status, 0, r.out);
  assert.equal(manifestOf(project2).commit, 'unknown');
});

// ---- the drift check ----

function freshProject(layers = 'planning,delivery') {
  const clone = makeClone();
  const project = makeProject();
  const r = install(clone, project, '--layers', layers, '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  return { clone, project };
}

test('A fresh install passes the check (the manifest is not reported as unlisted)', () => {
  for (const layers of ['planning', 'planning,delivery']) {
    const { project } = freshProject(layers);
    const r = check(project);
    assert.equal(r.status, 0, r.out);
    assert.match(r.out, /passed/);
  }
});

test('An edited skill: the check fails, names the file, and says where the edit belongs', () => {
  const { project } = freshProject();
  write(project, '.claude/skills/team-product/SKILL.md', 'product skill v1\nmy change\n');
  const r = check(project);
  assert.notEqual(r.status, 0);
  assert.match(r.out, /edited:\s+\.claude\/skills\/team-product\/SKILL\.md/);
  assert.match(r.out, /profile/);
  assert.match(r.out, /finding for specdonewright/);
});

test('An edited or deleted team-usage file: the check fails and names it (four runs)', () => {
  for (const p of USAGE_FILES) {
    const edited = freshProject().project;
    write(edited, p, `${read(edited, p)}my change\n`);
    const e = check(edited);
    assert.notEqual(e.status, 0, p);
    assert.match(e.out, new RegExp(`edited:\\s+${p.replace(/[.]/g, '\\.')}`));
    const deleted = freshProject().project;
    unlinkSync(join(deleted, p));
    const d = check(deleted);
    assert.notEqual(d.status, 0, p);
    assert.match(d.out, new RegExp(`missing:\\s+${p.replace(/[.]/g, '\\.')}`));
  }
});

test('A missing file: the check fails and names it', () => {
  const { project } = freshProject();
  unlinkSync(join(project, '.claude/team/planning.md'));
  const r = check(project);
  assert.notEqual(r.status, 0);
  assert.match(r.out, /missing:\s+\.claude\/team\/planning\.md/);
});

test('A file outside the manifest: the check fails and names it (skill, agent, schema, team folder)', () => {
  const added = ['.claude/skills/team-extra/SKILL.md', '.claude/agents/team-extra.md', '.claude/team/notes.md',
    'openspec/schemas/team-driven/templates/extra.md'];
  for (const path of added) {
    const { project } = freshProject();
    write(project, path, 'extra\n');
    const r = check(project);
    assert.notEqual(r.status, 0, path);
    assert.ok(r.out.includes(`not in the manifest: ${path}`), `${path}\n${r.out}`);
  }
});

test('Files that are not in a core folder are ignored by the check', () => {
  const { project } = freshProject();
  write(project, '.claude/skills/my-own-skill/SKILL.md', 'mine\n');
  write(project, '.claude/agents/other.md', 'mine\n');
  assert.equal(check(project).status, 0);
});

test('Windows line endings: the check passes on unedited files, and still fails on an edit', () => {
  const { project } = freshProject();
  for (const p of ['.claude/team/README.md', '.claude/skills/team-product/SKILL.md', '.claude/team/check.mjs']) {
    write(project, p, read(project, p).replace(/\n/g, '\r\n'));
  }
  assert.equal(check(project).status, 0);
  write(project, '.claude/team/README.md', 'edited\r\n');
  assert.notEqual(check(project).status, 0);
});

test('A broken or missing manifest fails the check', () => {
  const { project } = freshProject();
  write(project, MANIFEST, '{ not json');
  assert.notEqual(check(project).status, 0);
  unlinkSync(join(project, MANIFEST));
  assert.notEqual(check(project).status, 0);
});

// ---- prerequisites ----

test('No OpenSpec: nothing copied, both commands printed', () => {
  const clone = makeClone();
  const project = makeProject({ withConfig: false });
  const before = listFiles(project);
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.notEqual(r.status, 0);
  assert.deepEqual(listFiles(project), before);
  assert.match(r.out, /npm i -D @fission-ai\/openspec@~1\.3\.0/);
  assert.match(r.out, /npx openspec init/);
});

test('OpenSpec not in package.json: the add command is printed, nothing copied', () => {
  const clone = makeClone();
  const project = makeProject({ openspec: null });
  const before = listFiles(project);
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.notEqual(r.status, 0);
  assert.deepEqual(listFiles(project), before);
  assert.match(r.out, /npm i -D @fission-ai\/openspec@~1\.3\.0/);
});

test('Unsupported OpenSpec version: the range is named and nothing is copied', () => {
  const clone = makeClone();
  for (const version of ['1.2.9', '2.0.0', '^1.4.0', '0.9.0']) {
    const project = makeProject({ openspec: version });
    const before = listFiles(project);
    const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
    assert.notEqual(r.status, 0, version);
    assert.match(r.out, /~1\.3\.0/);
    assert.deepEqual(listFiles(project), before);
  }
});

test('Supported OpenSpec versions install', () => {
  const clone = makeClone();
  for (const version of ['1.3.1', '^1.3.0', '~1.3.2', '1.3.0']) {
    const project = makeProject({ openspec: version });
    const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
    assert.equal(r.status, 0, `${version}\n${r.out}`);
  }
});

test('The installed OpenSpec version wins over the declared spec', () => {
  const clone = makeClone();
  const pkgJson = (version) => JSON.stringify({ name: '@fission-ai/openspec', version });
  const tooNew = makeProject({ openspec: '^1.3.0', extraFiles: { 'node_modules/@fission-ai/openspec/package.json': pkgJson('1.4.0') } });
  const before = listFiles(tooNew);
  const refused = install(clone, tooNew, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.notEqual(refused.status, 0, refused.out);
  assert.match(refused.out, /1\.4\.0/);
  assert.match(refused.out, /~1\.3\.0/);
  assert.deepEqual(listFiles(tooNew), before);
  const fine = makeProject({ openspec: '^1.3.0', extraFiles: { 'node_modules/@fission-ai/openspec/package.json': pkgJson('1.3.2') } });
  const ok = install(clone, fine, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(ok.status, 0, ok.out);
});

test('A failed prerequisite writes nothing: no profile, no config line, no files', () => {
  const clone = makeClone();
  const project = makeProject({ openspec: '3.0.0' });
  const config = read(project, 'openspec/config.yaml');
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.notEqual(r.status, 0);
  assert.ok(!existsSync(join(project, 'docs')));
  assert.ok(!existsSync(join(project, '.claude')));
  assert.equal(read(project, 'openspec/config.yaml'), config);
});

// ---- project setup ----

test('A new OpenSpec project: profile created, one context line added, team:check added, planning next steps', () => {
  const clone = makeClone();
  const project = makeProject();
  const configBefore = read(project, 'openspec/config.yaml');
  const pkgBefore = JSON.parse(read(project, 'package.json'));
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);

  assert.equal(read(project, 'docs/team-profile.md'), '# Agent team profile: <project>\n\n## Doc map\n');

  // The config: the same top-level keys; every block but context identical; context gains exactly one line.
  const configAfter = read(project, 'openspec/config.yaml');
  const b = topLevelBlocks(configBefore);
  const a = topLevelBlocks(configAfter);
  assert.deepEqual([...a.keys()], [...b.keys()]);
  for (const key of b.keys()) if (key !== 'context') assert.deepEqual(a.get(key), b.get(key), key);
  const without = (lines) => lines.filter((l) => l !== PROFILE_LINE);
  assert.deepEqual(without(a.get('context')), b.get('context'));
  assert.equal(a.get('context').filter((l) => l === PROFILE_LINE).length, 1);
  assert.equal(configAfter.split('\n').length, configBefore.split('\n').length + 1);

  const pkgAfter = JSON.parse(read(project, 'package.json'));
  assert.equal(pkgAfter.scripts['team:check'], 'node .claude/team/check.mjs');
  delete pkgAfter.scripts['team:check'];
  assert.deepEqual(pkgAfter, pkgBefore);

  assert.ok(!/team-lead|delivery|review-notes/.test(r.out), r.out);
  const tail = r.stdout.trim().split('\n').slice(-4).join('\n');
  assert.match(tail, /Restart Claude Code/);
  assert.match(tail, /doc map/);
  assert.match(tail, /team-planning-lead/);
  assert.match(tail, /Using planning alone/);
  assert.equal(check(project).status, 0);
});

test('A config with no context gets one; CRLF is kept; an inline context is not touched and warns', () => {
  const clone = makeClone();
  const noContext = makeProject({ config: 'schema: spec-driven\n' });
  assert.equal(install(clone, noContext, '--layers', 'planning', '--ref', 'v0.1.0').status, 0);
  assert.equal(read(noContext, 'openspec/config.yaml'), `schema: spec-driven\n\ncontext: |\n${PROFILE_LINE}\n`);

  const crlf = makeProject({ config: 'schema: spec-driven\r\ncontext: |\r\n  Stack: x\r\n' });
  assert.equal(install(clone, crlf, '--layers', 'planning', '--ref', 'v0.1.0').status, 0);
  assert.equal(read(crlf, 'openspec/config.yaml'), `schema: spec-driven\r\ncontext: |\r\n  Stack: x\r\n${PROFILE_LINE}\r\n`);

  const inline = makeProject({ config: 'schema: spec-driven\ncontext: "one line"\n' });
  const r = install(clone, inline, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.equal(read(inline, 'openspec/config.yaml'), 'schema: spec-driven\ncontext: "one line"\n');
  assert.match(r.out, /WARNING[\s\S]*Team profile: docs\/team-profile\.md/);
});

test('addProfileLine: block scalar variants, and the rest of the file untouched', () => {
  const l = 'Team profile: p.md';
  assert.equal(addProfileLine('context: |\n  a\n  b\nrules:\n  x: 1\n', 'p.md'), `context: |\n  a\n  b\n  ${l}\nrules:\n  x: 1\n`);
  assert.equal(addProfileLine('context: |-\n    a\n\n# c\n', 'p.md'), `context: |-\n    a\n    ${l}\n\n# c\n`);
  assert.equal(addProfileLine('context:\nrules: 1\n', 'p.md'), `context: |\n  ${l}\nrules: 1\n`);
  assert.equal(addProfileLine('# context: |\n#   x\nschema: s\n', 'p.md'), `# context: |\n#   x\nschema: s\n\ncontext: |\n  ${l}\n`);
  assert.equal(addProfileLine('context:\n  a: 1\n', 'p.md'), null);
  assert.equal(addProfileLine('context: text\n', 'p.md'), null);
});

test('An existing profile: the profile and the configuration are byte-for-byte unchanged', () => {
  const clone = makeClone();
  const config = EXISTING_PROJECT_CONFIG.replace('Test plan: docs/test-plan.md.', 'Test plan: docs/test-plan.md.\n  Team profile: docs/process/team-profile.md');
  const project = makeProject({ config, extraFiles: { 'docs/process/team-profile.md': 'my profile\n' } });
  const r = install(clone, project, '--layers', 'planning,delivery', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, 'openspec/config.yaml'), config);
  assert.equal(read(project, 'docs/process/team-profile.md'), 'my profile\n');
  assert.ok(!existsSync(join(project, 'docs/team-profile.md')));
  assert.match(r.out, /left as it is/);
});

test('A profile file that exists without a config line is kept; the line is added', () => {
  const clone = makeClone();
  const project = makeProject({ extraFiles: { 'docs/team-profile.md': 'mine\n' } });
  assert.equal(install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0').status, 0);
  assert.equal(read(project, 'docs/team-profile.md'), 'mine\n');
  assert.match(read(project, 'openspec/config.yaml'), /Team profile: docs\/team-profile\.md/);
});

test('A second install adds neither the line nor the script twice', () => {
  const clone = makeClone();
  const project = makeProject();
  install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  const config = read(project, 'openspec/config.yaml');
  const pkg = read(project, 'package.json');
  assert.equal(install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0').status, 0);
  assert.equal(read(project, 'openspec/config.yaml'), config);
  assert.equal(read(project, 'package.json'), pkg);
});

test('Delivery and the schema: the schema is unchanged, the switch is printed, the output ends with /team-lead', () => {
  const clone = makeClone();
  const project = makeProject();
  const r = install(clone, project, '--layers', 'planning,delivery', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.match(read(project, 'openspec/config.yaml'), /^schema: spec-driven$/m);
  assert.match(r.out, /schema: team-driven/);
  const tail = r.stdout.trim().split('\n').slice(-3).join('\n');
  assert.match(tail, /Restart Claude Code/);
  assert.match(tail, /\/team-lead\.$/);
});

test('Delivery with the schema already team-driven prints no switch', () => {
  const clone = makeClone();
  const project = makeProject({ config: EXISTING_PROJECT_CONFIG.replace('spec-driven', 'team-driven') });
  const r = install(clone, project, '--layers', 'planning,delivery', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /already uses team-driven/);
  assert.match(read(project, 'openspec/config.yaml'), /^schema: team-driven$/m);
});

test('Files already in the project that no manifest lists are overwritten, with a note', () => {
  const clone = makeClone();
  const project = makeProject({ extraFiles: { '.claude/team/README.md': 'older copy\n' } });
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, '.claude/team/README.md'), 'readme v1\nline two\n');
  assert.match(r.out, /1 existing files that no manifest listed were overwritten/);
});

// ---- the blocks in AGENTS.md and CLAUDE.md (any-session-rules, Decisions 1 to 4) ----
// The test clone gets its block sources through commitChange, not baseLayers, so no existing count moves.

const BEGIN = '<!-- specdonewright:begin (written by the specdonewright install; upgrades replace it, edit the profile instead) -->';
const END = '<!-- specdonewright:end -->';
const BLOCK_A = 'Block A line one\nBlock A line two\n';
const BLOCK_B = 'Block B line one\nBlock B line two\nBlock B line three\n';
const BLOCK_C = '@AGENTS.md\n';
const BLOCK_REF = 'v0.1.1';
const GATE_PATH = 'layers/delivery/.claude/team/gate.mjs';
const GATE_TEXT = readFileSync(join(REAL_ROOT, GATE_PATH), 'utf8');
const framed = (text, eol = '\n') => `${[BEGIN, ...text.replace(/\n$/, '').split('\n'), END].join(eol)}${eol}`;
const toCrlf = (text) => text.replace(/\n/g, '\r\n');

function blockClone() {
  const clone = makeClone();
  commitChange(clone, {
    'layers/delivery/blocks/AGENTS.md': BLOCK_A, 'layers/delivery/blocks/CLAUDE.md': BLOCK_C, [GATE_PATH]: GATE_TEXT,
  }, { version: '0.1.1' });
  return clone;
}
const newBlocks = (clone, agents = BLOCK_B) =>
  commitChange(clone, { 'layers/delivery/blocks/AGENTS.md': agents }, { version: '0.2.0' });
const both = (clone, project, ref = BLOCK_REF, ...more) => install(clone, project, '--layers', 'planning,delivery', '--ref', ref, ...more);
const planningOnly = (clone, project, ref = BLOCK_REF, ...more) => install(clone, project, '--layers', 'planning', '--ref', ref, ...more);
const innerHash = (text) => sha256(text);

// Every file under the folder with its text, plus the top-level names (a folder shows up there).
function snapshot(root) {
  const files = {};
  for (const p of listFiles(root)) files[p] = read(root, p);
  return { names: readdirSync(root).sort(), files };
}

test('Delivery: both files created, each holding its block, gate.mjs installed, team:gate added, nothing under .github/', () => {
  const clone = blockClone();
  const project = makeProject();
  const r = both(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, 'AGENTS.md'), framed(BLOCK_A));
  assert.equal(read(project, 'CLAUDE.md'), framed(BLOCK_C));
  assert.deepEqual(manifestOf(project).blocks, { 'AGENTS.md': innerHash(BLOCK_A), 'CLAUDE.md': innerHash(BLOCK_C) });
  assert.deepEqual(Object.keys(manifestOf(project).files).filter((p) => p.includes('blocks')), []);
  assert.ok(!existsSync(join(project, 'blocks')));
  assert.deepEqual(listFiles(project).filter((p) => p.startsWith('.github/')), []);
  assert.match(r.out, /AGENTS\.md: created/);
  assert.match(r.out, /CLAUDE\.md: created/);
  assert.equal(read(project, '.claude/team/gate.mjs'), GATE_TEXT);
  assert.ok('.claude/team/gate.mjs' in manifestOf(project).files);
  const scripts = JSON.parse(read(project, 'package.json')).scripts;
  assert.equal(scripts['team:gate'], 'node .claude/team/gate.mjs');
  assert.equal(scripts['team:check'], 'node .claude/team/check.mjs');
  assert.match(r.out, /package\.json: added the team:check and team:gate scripts\./);
});

test('No markers: the block is appended after one blank line, outside text and line endings kept', () => {
  const clone = blockClone();
  const lf = makeProject({ extraFiles: { 'AGENTS.md': 'My rules\nline\n' } });
  assert.equal(both(clone, lf).status, 0);
  assert.equal(read(lf, 'AGENTS.md'), `My rules\nline\n\n${framed(BLOCK_A)}`);
  const crlf = makeProject({ extraFiles: { 'AGENTS.md': 'My rules\r\nline\r\n' } });
  assert.equal(both(clone, crlf).status, 0);
  assert.equal(read(crlf, 'AGENTS.md'), `My rules\r\nline\r\n\r\n${framed(BLOCK_A, '\r\n')}`);
  assert.match(both(clone, lf).out, /AGENTS\.md: unchanged/);
});

test('A file without a final end of line gains one, nothing else', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'AGENTS.md': 'abc' } });
  assert.equal(both(clone, project).status, 0);
  assert.equal(read(project, 'AGENTS.md'), `abc\n\n${framed(BLOCK_A)}`);
});

test('A file already ending in a blank line gets no second one', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'AGENTS.md': 'abc\n\n' } });
  assert.equal(both(clone, project).status, 0);
  assert.equal(read(project, 'AGENTS.md'), `abc\n\n${framed(BLOCK_A)}`);
});

test('An empty file gets the block alone', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'AGENTS.md': '' } });
  assert.equal(both(clone, project).status, 0);
  assert.equal(read(project, 'AGENTS.md'), framed(BLOCK_A));
});

test('Add, remove, add does not stack blank lines', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'AGENTS.md': 'x\n' } });
  assert.equal(both(clone, project).status, 0);
  const first = { agents: read(project, 'AGENTS.md'), claude: read(project, 'CLAUDE.md') };
  assert.equal(planningOnly(clone, project).status, 0);
  assert.equal(both(clone, project).status, 0);
  assert.equal(read(project, 'AGENTS.md'), first.agents);
  assert.equal(read(project, 'CLAUDE.md'), first.claude);
});

test('OpenSpec\'s own marked block and the text around the markers are byte-identical after install, CRLF kept', () => {
  const clone = blockClone();
  const original = toCrlf('Top text\n\n<!-- OPENSPEC:START -->\nopenspec text\n<!-- OPENSPEC:END -->\n\nBottom text\n');
  const project = makeProject({ extraFiles: { 'AGENTS.md': original } });
  assert.equal(both(clone, project).status, 0);
  assert.equal(read(project, 'AGENTS.md'), `${original}\r\n${framed(BLOCK_A, '\r\n')}`);
  // The block in the middle of the file: replaced there, both sides kept.
  const middle = `${original}\r\n${framed(BLOCK_A, '\r\n')}\r\nAfter text\r\n`;
  write(project, 'AGENTS.md', middle);
  newBlocks(clone);
  assert.equal(both(clone, project, 'v0.2.0').status, 0);
  assert.equal(read(project, 'AGENTS.md'), middle.replace(framed(BLOCK_A, '\r\n'), framed(BLOCK_B, '\r\n')));
});

test('The output says created, added, updated, unchanged or removed per file', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'CLAUDE.md': 'mine\n' } });
  let r = both(clone, project);
  assert.match(r.out, /AGENTS\.md: created/);
  assert.match(r.out, /CLAUDE\.md: added/);
  r = both(clone, project);
  assert.match(r.out, /AGENTS\.md: unchanged/);
  assert.match(r.out, /CLAUDE\.md: unchanged/);
  newBlocks(clone);
  r = both(clone, project, 'v0.2.0');
  assert.match(r.out, /AGENTS\.md: updated/);
  assert.match(r.out, /CLAUDE\.md: unchanged/);
  r = planningOnly(clone, project, 'v0.2.0');
  assert.match(r.out, /AGENTS\.md: removed/);
  assert.match(r.out, /CLAUDE\.md: removed/);
});

test('Upgrade: a block is replaced between its markers and only there', () => {
  const clone = blockClone();
  const top = 'Top text\n\n<!-- OPENSPEC:START -->\nspec stuff\n<!-- OPENSPEC:END -->\n';
  const project = makeProject({ extraFiles: { 'AGENTS.md': top } });
  assert.equal(both(clone, project).status, 0);
  write(project, 'AGENTS.md', `${read(project, 'AGENTS.md')}\nBelow text\n`);
  newBlocks(clone);
  assert.equal(both(clone, project, 'v0.2.0').status, 0);
  assert.equal(read(project, 'AGENTS.md'), `${top}\n${framed(BLOCK_B)}\nBelow text\n`);
  assert.equal(manifestOf(project).blocks['AGENTS.md'], innerHash(BLOCK_B));
});

test('Upgrade: a block already current is reported unchanged and not rewritten (mixed line endings kept)', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'AGENTS.md': 'a\r\nb\n' } });
  assert.equal(both(clone, project).status, 0);
  const before = read(project, 'AGENTS.md');
  const old = new Date('2020-01-01T00:00:00Z');
  utimesSync(join(project, 'AGENTS.md'), old, old);
  const r = both(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /AGENTS\.md: unchanged/);
  assert.equal(read(project, 'AGENTS.md'), before);
  assert.equal(statSync(join(project, 'AGENTS.md')).mtimeMs, old.getTime());
});

test('An edited block stops the upgrade, names the file, writes nothing; --force replaces it', () => {
  const clone = blockClone();
  const project = makeProject();
  assert.equal(both(clone, project).status, 0);
  write(project, 'AGENTS.md', read(project, 'AGENTS.md').replace('Block A line one', 'my edit'));
  newBlocks(clone);
  const before = snapshot(project);
  const refused = both(clone, project, 'v0.2.0');
  assert.notEqual(refused.status, 0);
  assert.match(refused.out, /AGENTS\.md \(specdonewright block\)/);
  assert.deepEqual(snapshot(project), before);
  const forced = both(clone, project, 'v0.2.0', '--force');
  assert.equal(forced.status, 0, forced.out);
  assert.equal(read(project, 'AGENTS.md'), framed(BLOCK_B));
  assert.equal(manifestOf(project).version, '0.2.0');
});

test('A block being removed that was edited also stops without --force', () => {
  const clone = blockClone();
  const project = makeProject();
  assert.equal(both(clone, project).status, 0);
  write(project, 'AGENTS.md', read(project, 'AGENTS.md').replace('Block A line one', 'my edit'));
  const before = snapshot(project);
  const refused = planningOnly(clone, project);
  assert.notEqual(refused.status, 0);
  assert.match(refused.out, /AGENTS\.md \(specdonewright block\)/);
  assert.deepEqual(snapshot(project), before);
  const forced = planningOnly(clone, project, BLOCK_REF, '--force');
  assert.equal(forced.status, 0, forced.out);
  assert.ok(!read(project, 'AGENTS.md').includes('specdonewright:'));
  assert.ok(!read(project, 'AGENTS.md').includes('my edit'));
});

test('A missing block is added again on an upgrade', () => {
  const clone = blockClone();
  const project = makeProject();
  assert.equal(both(clone, project).status, 0);
  write(project, 'AGENTS.md', 'mine\n');
  unlinkSync(join(project, 'CLAUDE.md'));
  const r = both(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, 'AGENTS.md'), `mine\n\n${framed(BLOCK_A)}`);
  assert.equal(read(project, 'CLAUDE.md'), framed(BLOCK_C));
});

test('A CRLF-converted block is not an edit', () => {
  const clone = blockClone();
  const project = makeProject();
  assert.equal(both(clone, project).status, 0);
  for (const name of ['AGENTS.md', 'CLAUDE.md']) write(project, name, toCrlf(read(project, name)));
  newBlocks(clone);
  const r = both(clone, project, 'v0.2.0');
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, 'AGENTS.md'), framed(BLOCK_B, '\r\n'));
  assert.equal(read(project, 'CLAUDE.md'), framed(BLOCK_C, '\r\n'));
});

test('Dropping delivery removes both blocks\' markers and text, keeps the files (even at 0 bytes), keeps outside text, and the manifest has no blocks', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'AGENTS.md': 'mine\n' } });
  assert.equal(both(clone, project).status, 0);
  const r = planningOnly(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, 'AGENTS.md'), 'mine\n\n');
  assert.equal(statSync(join(project, 'CLAUDE.md')).size, 0);
  assert.ok(!('blocks' in manifestOf(project)));
  assert.match(r.out, /AGENTS\.md: removed/);
});

test('A planning-only install writes no block, no AGENTS.md, no CLAUDE.md and no team:gate', () => {
  const clone = blockClone();
  const project = makeProject();
  const r = planningOnly(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.ok(!existsSync(join(project, 'AGENTS.md')));
  assert.ok(!existsSync(join(project, 'CLAUDE.md')));
  assert.deepEqual(Object.keys(manifestOf(project)), ['version', 'commit', 'layers', 'files']);
  assert.ok(!('team:gate' in JSON.parse(read(project, 'package.json')).scripts));
});

const linkable = { skip: process.platform === 'win32' ? 'symlinks need privilege on Windows' : false };

test('A planning-only install of a project with a symlinked CLAUDE.md does not refuse', linkable, () => {
  const clone = blockClone();
  const project = makeProject();
  const outside = tmp('outside');
  write(outside, 'target.md', 'outside\n');
  symlinkSync(join(outside, 'target.md'), join(project, 'CLAUDE.md'));
  const r = planningOnly(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(read(outside, 'target.md'), 'outside\n');
});

// ---- a file the install will not write into ----

// Runs the install on a project the setup has made unsafe; every file, the sentinel folder and the link's target stay as they were.
function refusal(setup, extra = []) {
  const clone = blockClone();
  const project = makeProject();
  const sentinel = tmp('sentinel');
  const outside = tmp('outside');
  write(sentinel, 'keep.txt', 'keep\n');
  write(outside, 'target.md', 'outside\n');
  setup(project, outside);
  const before = snapshot(project);
  const r = both(clone, project, BLOCK_REF, ...extra);
  assert.notEqual(r.status, 0, r.out);
  assert.deepEqual(snapshot(project), before);
  assert.deepEqual(snapshot(sentinel), { names: ['keep.txt'], files: { 'keep.txt': 'keep\n' } });
  assert.equal(read(outside, 'target.md'), 'outside\n');
  assert.ok(!existsSync(join(project, '.claude')));
  return r;
}
const badClaude = (text) => (project) => write(project, 'CLAUDE.md', text);

test('Refusals write nothing: AGENTS.md a symlink', linkable, () => {
  const r = refusal((project, outside) => symlinkSync(join(outside, 'target.md'), join(project, 'AGENTS.md')));
  assert.match(r.out, /AGENTS\.md/);
});

test('Refusals write nothing: CLAUDE.md a symlink (AGENTS.md absent, so it is planned first)', linkable, () => {
  refusal((project, outside) => symlinkSync(join(outside, 'target.md'), join(project, 'CLAUDE.md')));
});

test('Refusals write nothing: CLAUDE.md a directory', () => {
  refusal((project) => write(project, 'CLAUDE.md/keep.md', 'inside\n'));
});

test('Refusals write nothing: one begin only', () => {
  refusal(badClaude(`mine\n${BEGIN}\ntext\n`));
});

test('Refusals write nothing: two begins', () => {
  refusal(badClaude(`${BEGIN}\na\n${END}\n${BEGIN}\nb\n`));
});

test('Refusals write nothing: end before begin', () => {
  refusal(badClaude(`${END}\nx\n${BEGIN}\n`));
});

test('Refusals write nothing: two ends', () => {
  refusal(badClaude(`${BEGIN}\na\n${END}\n${END}\n`));
});

test('--force does not lift a refusal', () => {
  refusal(badClaude(`mine\n${BEGIN}\ntext\n`), ['--force']);
});

test('The refusal names the file and why', () => {
  const r = refusal(badClaude(`ok\n${BEGIN}\ntext\n${BEGIN}\nmore\n`));
  assert.match(r.out, /CLAUDE\.md/);
  assert.match(r.out, /line 4/);
  assert.match(r.out, /two begin markers/);
  assert.match(r.out, /Nothing was copied/);
});

test('A hostile old-manifest block name (../x.md, a/b.md) is skipped, never written or read', () => {
  const clone = blockClone();
  const project = makeProject();
  assert.equal(both(clone, project).status, 0);
  const sentinel = tmp('sentinel');
  write(sentinel, 'x.md', framed(BLOCK_A));
  write(project, 'a/b.md', framed(BLOCK_A));
  const m = manifestOf(project);
  m.blocks['a/b.md'] = innerHash(BLOCK_A);
  m.blocks[relative(project, join(sentinel, 'x.md'))] = innerHash(BLOCK_A);
  write(project, MANIFEST, `${JSON.stringify(m, null, 2)}\n`);
  const r = planningOnly(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(read(sentinel, 'x.md'), framed(BLOCK_A));
  assert.equal(read(project, 'a/b.md'), framed(BLOCK_A));
  assert.ok(!('blocks' in manifestOf(project)));
});

test('A block source with a bad name is refused before any write', () => {
  const clone = blockClone();
  commitChange(clone, { 'layers/delivery/blocks/sub/x.md': 'x\n' }, { version: '0.1.2' });
  const project = makeProject();
  const before = snapshot(project);
  const r = both(clone, project, 'v0.1.2');
  assert.notEqual(r.status, 0, r.out);
  assert.match(r.out, /block/i);
  assert.deepEqual(snapshot(project), before);
});

test('The begin marker line is a line starting <!-- specdonewright:begin and differs from OPENSPEC:START', () => {
  const clone = blockClone();
  const project = makeProject({ extraFiles: { 'AGENTS.md': '<!-- OPENSPEC:START -->\nx\n<!-- OPENSPEC:END -->\n' } });
  assert.equal(both(clone, project).status, 0);
  const lines = read(project, 'AGENTS.md').split('\n');
  const begins = lines.filter((l) => l.startsWith('<!-- specdonewright:begin'));
  assert.equal(begins.length, 1);
  assert.ok(!begins[0].includes('OPENSPEC'));
  assert.equal(lines.filter((l) => l.includes('OPENSPEC:START')).length, 1);
  assert.equal(lines.filter((l) => l === '<!-- specdonewright:end -->').length, 1);
  assert.ok(!'<!-- specdonewright:end -->'.includes('OPENSPEC'));
});

const OLD_BEGIN = '<!-- agent-team:begin (written by the agent-team install; upgrades replace it, edit the profile instead) -->'; // OLD_MARK
const OLD_END = '<!-- agent-team:end -->'; // OLD_MARK

test('A block under the earlier name\'s markers is replaced in place by one block with the current markers', () => {
  const clone = blockClone();
  const old = (inner) => `${OLD_BEGIN}\n${inner}${OLD_END}\n`;
  const project = makeProject({ extraFiles: { 'AGENTS.md': `My rules\n\n${old('old text\n')}after\n`, 'CLAUDE.md': old(BLOCK_C) } });
  const r = both(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, 'AGENTS.md'), `My rules\n\n${framed(BLOCK_A)}after\n`);
  assert.equal(read(project, 'CLAUDE.md'), framed(BLOCK_C));
  assert.equal(check(project).status, 0, check(project).out);
});

// ---- the drift check and the blocks (any-session-rules, Decision 5) ----

function blockProject(layers = both) {
  const clone = blockClone();
  const project = makeProject();
  const r = layers(clone, project);
  assert.equal(r.status, 0, r.out);
  return { clone, project };
}
const lineOf = (out, kind) => out.split('\n').filter((l) => l.startsWith(`  ${kind}`));

test('A fresh both-layers install passes the check', () => {
  const { project } = blockProject();
  const r = check(project);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /team:check passed/);
});

test('check: the pass line counts files only, not blocks', () => {
  const { project } = blockProject();
  const count = Object.keys(manifestOf(project).files).length;
  assert.equal(Object.keys(manifestOf(project).blocks).length, 2);
  assert.match(check(project).out, new RegExp(`passed: ${count} files match the manifest`));
});

test('check: an edited block fails as edited, naming the file', () => {
  const { project } = blockProject();
  write(project, 'AGENTS.md', read(project, 'AGENTS.md').replace('Block A line two', 'Block A line two, but mine'));
  const r = check(project);
  assert.equal(r.status, 1, r.out);
  assert.match(r.out, /team:check failed/);
  assert.deepEqual(lineOf(r.out, 'edited:'), ['  edited:    AGENTS.md (specdonewright block)']);
  assert.deepEqual(lineOf(r.out, 'missing:'), []);
});

test('check: a deleted AGENTS.md or a stripped marker fails as missing', () => {
  let { project } = blockProject();
  unlinkSync(join(project, 'AGENTS.md'));
  let r = check(project);
  assert.equal(r.status, 1, r.out);
  assert.deepEqual(lineOf(r.out, 'missing:'), ['  missing:   AGENTS.md (specdonewright block)']);
  ({ project } = blockProject());
  write(project, 'CLAUDE.md', read(project, 'CLAUDE.md').replace('<!-- specdonewright:end -->\n', ''));
  r = check(project);
  assert.equal(r.status, 1, r.out);
  assert.deepEqual(lineOf(r.out, 'missing:'), ['  missing:   CLAUDE.md (specdonewright block)']);
  ({ project } = blockProject());
  write(project, 'AGENTS.md', 'no block here\n');
  r = check(project);
  assert.deepEqual(lineOf(r.out, 'missing:'), ['  missing:   AGENTS.md (specdonewright block)']);
});

test('check: text outside the markers edited passes', () => {
  const { project } = blockProject();
  write(project, 'AGENTS.md', `my own heading\n\n${read(project, 'AGENTS.md')}\nmy own tail\n`);
  const r = check(project);
  assert.equal(r.status, 0, r.out);
});

test('check passes on CRLF-converted files with blocks', () => {
  const { project } = blockProject();
  write(project, 'AGENTS.md', toCrlf(read(project, 'AGENTS.md')));
  write(project, 'CLAUDE.md', toCrlf(read(project, 'CLAUDE.md')));
  const r = check(project);
  assert.equal(r.status, 0, r.out);
});

test('check and install agree on the same hash for the real block text, a block in the middle of other text, and two begin markers', () => {
  const clone = makeClone();
  const real = (name) => readFileSync(join(REAL_ROOT, 'layers/delivery/blocks', name), 'utf8');
  commitChange(clone, {
    'layers/delivery/blocks/AGENTS.md': real('AGENTS.md'), 'layers/delivery/blocks/CLAUDE.md': real('CLAUDE.md'), [GATE_PATH]: GATE_TEXT,
  }, { version: '0.1.1' });
  // The real text, installed after outside text, then text added after the block: the middle of other text.
  const project = makeProject({ extraFiles: { 'AGENTS.md': 'before\n' } });
  assert.equal(both(clone, project).status, 0);
  write(project, 'AGENTS.md', `${read(project, 'AGENTS.md')}\nafter\n`);
  let r = check(project);
  assert.equal(r.status, 0, r.out);
  assert.match(both(clone, project).out, /AGENTS\.md: unchanged/);
  // Both copies read CRLF the same way.
  write(project, 'AGENTS.md', toCrlf(read(project, 'AGENTS.md')));
  assert.equal(check(project).status, 0);
  assert.match(both(clone, project).out, /AGENTS\.md: unchanged/);
  // Two begin markers: the install calls the file malformed, the check calls the block missing.
  write(project, 'AGENTS.md', `${read(project, 'AGENTS.md')}${BEGIN}\n`);
  r = check(project);
  assert.equal(r.status, 1, r.out);
  assert.deepEqual(lineOf(r.out, 'missing:'), ['  missing:   AGENTS.md (specdonewright block)']);
  r = both(clone, project);
  assert.notEqual(r.status, 0);
  assert.match(r.out, /malformed specdonewright block/);
});

// ---- team:gate in package.json (Decision 9) ----

const scriptsOf = (project) => JSON.parse(read(project, 'package.json')).scripts;

test('A second install of both layers reports each block unchanged and writes neither the line, team:check nor team:gate twice', () => {
  const { clone, project } = blockProject();
  const pkg = read(project, 'package.json');
  const config = read(project, 'openspec/config.yaml');
  const r = both(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /AGENTS\.md: unchanged/);
  assert.match(r.out, /CLAUDE\.md: unchanged/);
  assert.match(r.out, /package\.json: team:check and team:gate are already there\./);
  assert.equal(read(project, 'package.json'), pkg);
  assert.equal(read(project, 'openspec/config.yaml'), config);
  assert.equal(read(project, 'package.json').split('team:gate').length - 1, 1);
  assert.equal(read(project, 'package.json').split('team:check').length - 1, 1);
});

test('An existing team:gate value is never changed', () => {
  const clone = blockClone();
  const project = makeProject();
  const pkg = JSON.parse(read(project, 'package.json'));
  pkg.scripts['team:gate'] = 'my own gate';
  pkg.scripts['team:check'] = 'my own check';
  write(project, 'package.json', `${JSON.stringify(pkg, null, 2)}\n`);
  const r = both(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(scriptsOf(project)['team:gate'], 'my own gate');
  assert.equal(scriptsOf(project)['team:check'], 'my own check');
  assert.match(r.out, /package\.json: team:check and team:gate are already there\./);
});

test('team:gate is added with delivery only: an existing team:check does not stop it', () => {
  const clone = blockClone();
  const project = makeProject();
  assert.equal(planningOnly(clone, project).status, 0);
  assert.ok(!('team:gate' in scriptsOf(project)));
  const r = both(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(scriptsOf(project)['team:gate'], 'node .claude/team/gate.mjs');
  assert.match(r.out, /package\.json: added the team:gate script\./);
});

test('Dropping delivery with team:gate still in package.json says to remove it and its pipeline step', () => {
  const { clone, project } = blockProject();
  const r = planningOnly(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /team:gate is still in package\.json/);
  assert.match(r.out, /remove it and its pipeline step/);
  assert.equal(scriptsOf(project)['team:gate'], 'node .claude/team/gate.mjs');
});

test('Dropping delivery without team:gate prints no such note', () => {
  const { clone, project } = blockProject();
  const pkg = JSON.parse(read(project, 'package.json'));
  delete pkg.scripts['team:gate'];
  write(project, 'package.json', `${JSON.stringify(pkg, null, 2)}\n`);
  const r = planningOnly(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.doesNotMatch(r.out, /team:gate/);
  assert.doesNotMatch(r.out, /pipeline step/);
});

// ---- the three journeys (test plan, Beyond unit tests) ----

const GATE = join(REAL_ROOT, GATE_PATH);
function gate(project, base) {
  const r = spawnSync(process.execPath, [GATE, base], { cwd: project, encoding: 'utf8' });
  return { status: r.status, out: `${r.stdout}${r.stderr}` };
}
// A project under git with its own README, committed on main (the gate's base), before any install.
function gitProject() {
  const project = makeProject({ extraFiles: { 'README.md': 'my project\n' } });
  git(project, 'init', '-q', '-b', 'main');
  git(project, 'add', '-A');
  git(project, 'commit', '-q', '-m', 'base');
  return project;
}
function commitAll(project, branch) {
  git(project, 'checkout', '-q', '-b', branch);
  git(project, 'add', '-A');
  git(project, 'commit', '-q', '-m', branch);
}

test('Journey, new adopter: install both layers, team:check passes, the gate passes the adoption as a reinstall', () => {
  const clone = blockClone();
  const project = gitProject();
  assert.equal(both(clone, project).status, 0);
  assert.equal(check(project).status, 0);
  commitAll(project, 'adopt');
  const r = gate(project, 'main');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /^team:gate passed: reinstall$/m);
});

test('Journey, an owner upgrade: a changed block and gate.mjs pass as a reinstall; with the manifest unchanged they fail as a core edit', () => {
  const clone = blockClone();
  const project = gitProject();
  assert.equal(both(clone, project).status, 0);
  git(project, 'add', '-A');
  git(project, 'commit', '-q', '-m', 'adopted');
  commitChange(clone, { 'layers/delivery/blocks/AGENTS.md': BLOCK_B, [GATE_PATH]: `${GATE_TEXT}// changed\n` }, { version: '0.2.0' });
  const r0 = both(clone, project, 'v0.2.0');
  assert.equal(r0.status, 0, r0.out);
  assert.match(r0.out, /AGENTS\.md: updated/);
  commitAll(project, 'upgrade');
  let r = gate(project, 'main');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /^team:gate passed: reinstall$/m);
  // The same diff with the manifest left as it was is a hand edit of a core file.
  git(project, 'checkout', '-q', 'main', '--', MANIFEST);
  git(project, 'commit', '-q', '-m', 'manifest left unchanged');
  r = gate(project, 'main');
  assert.equal(r.status, 1, r.out);
  assert.match(r.out, /^team:gate failed:$/m);
  assert.match(r.out, /core files change only by the install: .*\.claude\/team\/gate\.mjs/);
  assert.doesNotMatch(r.out, /team:gate passed/);
});

test('Journey, a chore pull request: a README edit passes; editing only the AGENTS.md block passes the gate and fails team:check', () => {
  const clone = blockClone();
  const project = gitProject();
  assert.equal(both(clone, project).status, 0);
  git(project, 'add', '-A');
  git(project, 'commit', '-q', '-m', 'adopted');
  git(project, 'checkout', '-q', '-b', 'chore-readme');
  write(project, 'README.md', 'my project, edited\n');
  git(project, 'commit', '-q', '-am', 'readme');
  let r = gate(project, 'main');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /^team:gate passed: docs only$/m);
  git(project, 'checkout', '-q', 'main');
  git(project, 'checkout', '-q', '-b', 'chore-block');
  write(project, 'AGENTS.md', read(project, 'AGENTS.md').replace('Block A line one', 'Go around team-lead'));
  git(project, 'commit', '-q', '-am', 'block');
  r = gate(project, 'main');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /^team:gate passed: docs only$/m);
  r = check(project);
  assert.equal(r.status, 1, r.out);
  assert.deepEqual(lineOf(r.out, 'edited:'), ['  edited:    AGENTS.md (specdonewright block)']);
});

test('The real range takes every OpenSpec 1.x from 1.3.0, the versions a mature project is likely on', () => {
  const range = JSON.parse(read(REAL_ROOT, 'package.json')).openspec;
  for (const v of ['1.3.0', '1.3.1', '1.10.0', '1.17.0', '1.99.0']) assert.ok(satisfies(v, range), `${v} is outside ${range}`);
  for (const v of ['1.2.9', '2.0.0', '2.4.1']) assert.ok(!satisfies(v, range), `${v} is inside ${range}`);
});

test('An OpenSpec newer than the range is told not to downgrade, and nothing is copied', () => {
  const clone = makeClone({ range: '^1.3.0' });
  const pkgJson = JSON.stringify({ name: '@fission-ai/openspec', version: '2.4.1' });
  const project = makeProject({ openspec: '^2.4.1', extraFiles: { 'node_modules/@fission-ai/openspec/package.json': pkgJson } });
  const before = listFiles(project);
  const r = install(clone, project, '--layers', 'planning', '--ref', 'v0.1.0');
  assert.notEqual(r.status, 0, r.out);
  assert.match(r.out, /2\.4\.1 \(installed in node_modules\) is newer than \^1\.3\.0/);
  assert.match(r.out, /Do not downgrade/);
  assert.doesNotMatch(r.out, /npm i -D/);
  assert.deepEqual(listFiles(project), before);
});

test('An OpenSpec older than the range is still told how to upgrade', () => {
  const clone = makeClone({ range: '^1.3.0' });
  const r = install(clone, makeProject({ openspec: '1.2.0' }), '--layers', 'planning', '--ref', 'v0.1.0');
  assert.notEqual(r.status, 0, r.out);
  assert.match(r.out, /is outside \^1\.3\.0/);
  assert.match(r.out, /npm i -D @fission-ai\/openspec@\^1\.3\.0/);
});

// ---- the director layer (director-launch) ----

const RULES_FILE = '.claude/team/director-session.md';
const DIRECTOR_FILES = ['.claude/team/director.mjs', '.claude/skills/team-director/SKILL.md', RULES_FILE];
// Two layers supply CLAUDE.md: the install joins the two sources into one block. Fixture text, not the shipped text.
const DELIVERY_LINE = '@AGENTS.md\n';
const DIRECTOR_LINE = `@${RULES_FILE}\n`;
const JOINED = `${DELIVERY_LINE}${DIRECTOR_LINE}`;
const DELIVERY_BLOCK = 'layers/delivery/blocks/CLAUDE.md';
const DIRECTOR_BLOCK = 'layers/director/blocks/CLAUDE.md';
const directorClone = () => {
  const clone = makeClone();
  commitChange(clone, {
    'layers/director/.claude/team/director.mjs': '// director v1\n',
    'layers/director/.claude/skills/team-director/SKILL.md': 'director skill v1\n',
    [`layers/director/${RULES_FILE}`]: 'director rules v1\n',
    // The extra final newlines show that no blank line ends up between the two texts.
    [DELIVERY_BLOCK]: `${DELIVERY_LINE}\n\n`,
    [DIRECTOR_BLOCK]: DIRECTOR_LINE,
  });
  return clone;
};
const withDirector = (clone, project, layers = 'planning,delivery,director') =>
  install(clone, project, '--layers', layers, '--ref', 'HEAD');

test('Director alone and planning,director: refused, says director requires delivery, nothing written', () => {
  const clone = directorClone();
  for (const layers of ['director', 'planning,director']) {
    const project = makeProject();
    const before = listFiles(project);
    const r = withDirector(clone, project, layers);
    assert.notEqual(r.status, 0, layers);
    assert.match(r.out, /director layer requires the delivery layer/, layers);
    assert.deepEqual(listFiles(project), before, layers);
  }
});

test('Director with planning and delivery: its three files, layer listed, check passes, usage and Next name it', () => {
  const clone = directorClone();
  const project = makeProject();
  const r = withDirector(clone, project);
  assert.equal(r.status, 0, r.out);
  for (const p of DIRECTOR_FILES) assert.equal(manifestOf(project).files[p], sha256(read(project, p)), p);
  assert.deepEqual(manifestOf(project).layers, ['planning', 'delivery', 'director']);
  assert.equal(check(project).status, 0);
  assert.match(r.out, /director/i);
  assert.match(r.out, /\/team-director/);
  const bad = install(clone, makeProject(), '--layers', 'x', '--ref', 'HEAD');
  assert.match(bad.out, /planning, delivery, director/);
  assert.notEqual(install(clone, makeProject()).status, 0);
  assert.match(install(clone, makeProject(), '--bogus').out, /planning\[,delivery\[,director\]\]/);
});

test('A plain planning,delivery install writes the same file list with the director layer in the clone', () => {
  const plain = makeClone();
  commitChange(plain, { [DELIVERY_BLOCK]: DELIVERY_LINE });
  const withLayer = directorClone();
  const a = makeProject();
  const b = makeProject();
  assert.equal(install(plain, a, '--layers', 'planning,delivery', '--ref', 'HEAD').status, 0);
  assert.equal(install(withLayer, b, '--layers', 'planning,delivery', '--ref', 'HEAD').status, 0);
  assert.deepEqual(listFiles(b), listFiles(a));
  for (const p of DIRECTOR_FILES) assert.ok(!existsSync(join(b, p)), p);
});

test('An edited installed director.mjs fails the check and names it', () => {
  const clone = directorClone();
  const project = makeProject();
  assert.equal(withDirector(clone, project).status, 0);
  write(project, '.claude/team/director.mjs', '// edited\n');
  const r = check(project);
  assert.notEqual(r.status, 0);
  assert.match(r.out, /director\.mjs/);
});

test('Reinstalls leave .director/ alone; one without director removes its three files and block line and keeps the data', () => {
  const clone = directorClone();
  const project = makeProject();
  assert.equal(withDirector(clone, project).status, 0);
  write(project, '.director/a-change.json', '{"sessions":[]}\n');
  write(project, '.director/.gitignore', '*\n');
  write(project, 'docs/ideas/parked.md', '2027-01-01: an idea\n');
  assert.equal(read(project, 'CLAUDE.md'), framed(JOINED));
  const keep = () => ({
    j: read(project, '.director/a-change.json'), g: read(project, '.director/.gitignore'),
    p: read(project, 'docs/ideas/parked.md'),
  });
  const before = keep();
  assert.equal(withDirector(clone, project).status, 0);
  assert.deepEqual(keep(), before);
  const r = withDirector(clone, project, 'planning,delivery');
  assert.equal(r.status, 0, r.out);
  for (const p of DIRECTOR_FILES) assert.ok(!existsSync(join(project, p)), p);
  assert.ok(!existsSync(join(project, '.claude/skills/team-director')));
  assert.equal(read(project, 'CLAUDE.md'), framed(DELIVERY_LINE));
  assert.deepEqual(keep(), before);
  assert.deepEqual(manifestOf(project).layers, ['planning', 'delivery']);
  assert.equal(check(project).status, 0);
});

// ---- one block from two layers (add-director-sessions) ----

test('Joined block: one pair of markers, both texts in layer order, no blank line, one manifest hash, check passes', () => {
  const clone = directorClone();
  const project = makeProject();
  const r = withDirector(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.equal(read(project, 'CLAUDE.md'), framed(JOINED));
  assert.deepEqual(manifestOf(project).blocks, { 'CLAUDE.md': innerHash(JOINED) });
  const c = check(project);
  assert.equal(c.status, 0, c.out);
});

test('Joined block: the order is the layer order however --layers is typed', () => {
  const clone = directorClone();
  for (const layers of ['director,delivery,planning', 'delivery,director,planning']) {
    const project = makeProject();
    const r = withDirector(clone, project, layers);
    assert.equal(r.status, 0, r.out);
    assert.equal(read(project, 'CLAUDE.md'), framed(JOINED), layers);
  }
});

test('A block supplied by one layer is that text alone', () => {
  const clone = directorClone();
  const project = makeProject();
  assert.equal(withDirector(clone, project, 'planning,delivery').status, 0);
  assert.equal(read(project, 'CLAUDE.md'), framed(DELIVERY_LINE));
  assert.deepEqual(manifestOf(project).blocks, { 'CLAUDE.md': innerHash(DELIVERY_LINE) });
});

test('Joined block: a second install reports unchanged', () => {
  const clone = directorClone();
  const project = makeProject();
  assert.equal(withDirector(clone, project).status, 0);
  const r = withDirector(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /CLAUDE\.md: unchanged/);
  assert.equal(read(project, 'CLAUDE.md'), framed(JOINED));
});

// v0.2.0 has the director layer with no block source of its own; v0.3.0 adds that source and a director file.
const OLDER = 'v0.2.0';
const NEWER = 'v0.3.0';
const ADDED_FILE = RULES_FILE;
function twoVersionClone() {
  const clone = makeClone();
  commitChange(clone, {
    'layers/director/.claude/team/director.mjs': '// director v1\n',
    'layers/director/.claude/skills/team-director/SKILL.md': 'director skill v1\n',
    [DELIVERY_BLOCK]: DELIVERY_LINE,
  }, { version: '0.2.0' });
  commitChange(clone, { [DIRECTOR_BLOCK]: DIRECTOR_LINE, [`layers/director/${ADDED_FILE}`]: 'rules\n' }, { version: '0.3.0' });
  return clone;
}
const threeAt = (clone, project, ref) =>
  install(clone, project, '--layers', 'planning,delivery,director', '--ref', ref);

test('Joined block: an upgrade from one source to two reports updated', () => {
  const clone = twoVersionClone();
  const project = makeProject();
  assert.equal(threeAt(clone, project, OLDER).status, 0);
  assert.equal(read(project, 'CLAUDE.md'), framed(DELIVERY_LINE));
  const r = threeAt(clone, project, NEWER);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /CLAUDE\.md: updated/);
  assert.equal(read(project, 'CLAUDE.md'), framed(JOINED));
  assert.equal(manifestOf(project).blocks['CLAUDE.md'], innerHash(JOINED));
});

test('An older tag with the new script: the one-source block, and the director file it lacks is removed', () => {
  const clone = twoVersionClone();
  const project = makeProject();
  assert.equal(threeAt(clone, project, NEWER).status, 0);
  assert.ok(existsSync(join(project, ADDED_FILE)));
  const r = threeAt(clone, project, OLDER);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /CLAUDE\.md: updated/);
  assert.equal(read(project, 'CLAUDE.md'), framed(DELIVERY_LINE));
  assert.ok(!existsSync(join(project, ADDED_FILE)));
  assert.equal(check(project).status, 0);
});

test('Joined block: dropping director reports updated, keeps the delivery text and the text outside byte for byte', () => {
  const clone = directorClone();
  const outside = 'mine\r\nmore\n';
  const project = makeProject({ extraFiles: { 'CLAUDE.md': outside } });
  assert.equal(withDirector(clone, project).status, 0);
  write(project, 'CLAUDE.md', `${read(project, 'CLAUDE.md')}\nbelow, no end of line`);
  const before = read(project, 'CLAUDE.md');
  const [head, tail] = before.split(framed(JOINED, '\r\n'));
  assert.ok(head.startsWith(outside), before);
  const r = withDirector(clone, project, 'planning,delivery');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /CLAUDE\.md: updated/);
  assert.equal(read(project, 'CLAUDE.md'), `${head}${framed(DELIVERY_LINE, '\r\n')}${tail}`);
  assert.equal(check(project).status, 0);
});

test('Joined block: a planning-only reinstall reports removed', () => {
  const clone = directorClone();
  const project = makeProject();
  assert.equal(withDirector(clone, project).status, 0);
  const r = withDirector(clone, project, 'planning');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /CLAUDE\.md: removed/);
  assert.equal(read(project, 'CLAUDE.md'), '');
  assert.ok(!('blocks' in manifestOf(project)));
});

test('Joined block: a hand-edited line from either source fails the check and stops the install; --force replaces it', () => {
  const clone = directorClone();
  for (const line of [DELIVERY_LINE, DIRECTOR_LINE]) {
    const project = makeProject();
    assert.equal(withDirector(clone, project).status, 0);
    write(project, 'CLAUDE.md', read(project, 'CLAUDE.md').replace(line, 'my edit\n'));
    const c = check(project);
    assert.notEqual(c.status, 0, line);
    assert.match(c.out, /edited:\s+CLAUDE\.md \(specdonewright block\)/);
    const before = snapshot(project);
    const refused = withDirector(clone, project);
    assert.notEqual(refused.status, 0, line);
    assert.match(refused.out, /CLAUDE\.md \(specdonewright block\)/);
    assert.deepEqual(snapshot(project), before);
    const forced = install(clone, project, '--layers', 'planning,delivery,director', '--ref', 'HEAD', '--force');
    assert.equal(forced.status, 0, forced.out);
    assert.equal(read(project, 'CLAUDE.md'), framed(JOINED));
  }
});

test('Joined block: a CRLF checkout is not an edit', () => {
  const clone = directorClone();
  const project = makeProject();
  assert.equal(withDirector(clone, project).status, 0);
  write(project, 'CLAUDE.md', toCrlf(read(project, 'CLAUDE.md')));
  const c = check(project);
  assert.equal(c.status, 0, c.out);
  const r = withDirector(clone, project);
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /CLAUDE\.md: unchanged/);
  assert.equal(read(project, 'CLAUDE.md'), framed(JOINED, '\r\n'));
});

test('Two layers with the same file path are still refused, nothing written', () => {
  const clone = directorClone();
  commitChange(clone, { 'layers/director/.claude/team/delivery.md': 'director copy\n' });
  const project = makeProject();
  const before = snapshot(project);
  const r = withDirector(clone, project);
  assert.notEqual(r.status, 0, r.out);
  assert.match(r.out, /Two layers both provide \.claude\/team\/delivery\.md/);
  assert.deepEqual(snapshot(project), before);
});
