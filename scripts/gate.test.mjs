// Tests for the pull-request gate (layers/delivery/.claude/team/gate.mjs). Each case builds a temporary git repository,
// commits a base on `main` and a branch on top, and runs the real script with `node` and that repository as the working
// folder. Every assertion reads the gate's text, not only its exit code: a missing script makes node exit 1, the same
// code as "a rule failed", so a bare code would pass for the wrong reason.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { delimiter, join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { REAL_ROOT, git, tmp, write } from './helpers.mjs';

const GATE = join(REAL_ROOT, 'layers', 'delivery', '.claude', 'team', 'gate.mjs');
const ENV = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
const MANIFEST = '.claude/team/manifest.json';
const POINTER = 'See `.claude/team/delivery.md` (Phase flow, Chores).';
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

// ---- helpers ----

// A repository whose `main` holds `files` (path to content).
function repoWith(files) {
  const root = tmp('gate');
  git(root, 'init', '-q', '-b', 'main');
  for (const [path, content] of Object.entries(files)) write(root, path, content);
  git(root, 'add', '-A');
  git(root, 'commit', '-q', '-m', 'base');
  return root;
}

// A branch on top of `main`: `changes` maps a path to content, or null to delete it; `odd` lists paths a working-tree file
// cannot hold (a newline), added to the index and the commit directly with `git update-index --cacheinfo`.
function branch(root, name, changes, odd = []) {
  git(root, 'checkout', '-q', '-b', name);
  for (const [path, content] of Object.entries(changes)) {
    if (content === null) rmSync(join(root, path));
    else write(root, path, content);
  }
  git(root, 'add', '-A');
  for (const path of odd) {
    const holder = tmp('blob');
    write(holder, 'x', 'odd\n');
    const sha = git(root, 'hash-object', '-w', '--', join(holder, 'x'));
    git(root, 'update-index', '--add', '--cacheinfo', `100644,${sha},${path}`);
  }
  git(root, 'commit', '-q', '--allow-empty', '-m', name);
  return root;
}

// The files of a valid change.
const validChange = (name, { ticked = false } = {}) => ({
  [`openspec/changes/${name}/.openspec.yaml`]: 'schema: team-driven\n',
  [`openspec/changes/${name}/proposal.md`]: '## Why\n\nA reason.\n\n## What Changes\n\nA thing.\n',
  [`openspec/changes/${name}/design.md`]: '## Context\n\nSome design.\n',
  [`openspec/changes/${name}/test-plan.md`]: '# Test plan\n\nSome tests.\n',
  [`openspec/changes/${name}/tasks.md`]: `## 1. First [agent: team-engineer]\n\n- [${ticked ? 'x' : ' '}] 1.1 Do it\n`,
  [`openspec/changes/${name}/specs/thing/spec.md`]:
    '## ADDED Requirements\n\n### Requirement: A thing\nThe system SHALL do it.\n\n#### Scenario: It works\n- **WHEN** run\n- **THEN** done\n',
  [`openspec/changes/${name}/review-notes.md`]: 'Usage: recorded\n',
});

function run(cwd, args = ['main'], { script = GATE, env = ENV } = {}) {
  const r = spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8', env });
  return { status: r.status, stdout: r.stdout, stderr: r.stderr, out: `${r.stdout}${r.stderr}` };
}

const passed = (r, label) => {
  assert.equal(r.status, 0, r.out);
  assert.ok(r.stdout.split('\n').includes(`team:gate passed: ${label}`), `no "team:gate passed: ${label}" line in:\n${r.out}`);
};
const failed = (r, ...texts) => {
  assert.equal(r.status, 1, r.out);
  assert.match(r.out, /^team:gate failed:$/m);
  for (const text of texts) assert.ok(r.out.includes(text), `"${text}" missing in:\n${r.out}`);
};
const unjudged = (r, pattern) => {
  assert.equal(r.status, 2, r.out);
  assert.doesNotMatch(r.out, /team:gate failed:/);
  assert.match(r.out, pattern);
};

// ---- exit codes ----

test('Exit 0 on a pass, 1 on a rule failure, 2 on an unknown base', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'docs', { 'README.md': 'two\n' });
  passed(run(root), 'docs only');
  git(root, 'checkout', '-q', 'main');
  branch(root, 'code', { 'src/app.mjs': 'export {};\n' });
  failed(run(root), 'src/app.mjs');
  unjudged(run(root, ['nope']), /unknown base ref nope/);
});

test('Exit 2: no argument', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  unjudged(run(root, []), /usage: .*exactly one argument/);
});

test('Exit 2: two arguments', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  unjudged(run(root, ['main', 'main']), /usage: .*exactly one argument/);
});

test('Exit 2: a ref starting with -', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  git(root, 'update-ref', 'refs/heads/-x', 'HEAD'); // `git branch -- -x` refuses the name; the ref is what the case needs
  const pwn = join(tmp('pwn'), 'pwn');
  for (const ref of ['-x', `--output=${pwn}`, `--upload-pack=${pwn}`]) {
    unjudged(run(root, [ref]), /must not start with -/);
    assert.ok(!existsSync(pwn), `${ref} created a file`);
  }
});

test('Exit 2: not a git repository', () => {
  unjudged(run(tmp('nogit')), /not a git repository/);
});

// ---- a shallow clone ----

// A source with `main` (three commits) and `pr` (one more, a docs file), served as a file:// URL (a plain path ignores --depth).
function shallowSource() {
  const src = repoWith({ 'README.md': 'one\n' });
  write(src, 'README.md', 'two\n');
  git(src, 'commit', '-q', '-am', 'second');
  write(src, 'README.md', 'three\n');
  git(src, 'commit', '-q', '-am', 'third');
  branch(src, 'pr', { 'docs/note.md': 'note\n' });
  return src;
}
const cloneOf = (src, depth) => {
  const work = join(tmp('shallow'), 'work');
  git(tmp('cwd'), 'clone', '-q', '--depth', String(depth), '--branch', 'pr', pathToFileURL(src).href, work);
  return work;
};

test('A shallow clone with no common history exits 2, says shallow and what to fetch, and fetches nothing', () => {
  const src = shallowSource();
  const work = cloneOf(src, 1);
  git(work, 'fetch', '-q', '--depth', '1', 'origin', 'main:refs/remotes/origin/main');
  const state = () => `${git(work, 'for-each-ref')}\n${readFileSync(join(work, '.git', 'shallow'), 'utf8')}`;
  const before = state();
  const first = run(work, ['origin/main']);
  unjudged(first, /shallow/);
  assert.match(first.out, /fetch the base branch with more history/);
  assert.equal(state(), before);
  // The source goes away: a gate that tried to fetch would fail or hang differently.
  renameSync(src, join(tmp('moved'), 'src'));
  const second = run(work, ['origin/main']);
  unjudged(second, /shallow/);
  assert.equal(second.out, first.out);
  assert.equal(state(), before);
});

test('A shallow clone that still has a merge base is judged, not refused', () => {
  const work = cloneOf(shallowSource(), 2);
  git(work, 'fetch', '-q', '--depth', '1', 'origin', 'main:refs/remotes/origin/main');
  assert.equal(git(work, 'rev-parse', '--is-shallow-repository'), 'true');
  passed(run(work, ['origin/main']), 'docs only');
});

test('The default checkout with no origin/main names shallow only when --is-shallow-repository is true', () => {
  const work = cloneOf(shallowSource(), 1);
  unjudged(run(work, ['origin/main']), /shallow/);
  const full = repoWith({ 'README.md': 'one\n' });
  const r = run(full, ['origin/main']);
  unjudged(r, /unknown base ref origin\/main/);
  assert.doesNotMatch(r.out, /shallow/i);
});

// ---- a crafted name ----

test('A heading with a control character prints none (a path form here)', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', {}, ['src/a\u001b[31mb\u0007.mjs']);
  const r = run(root);
  failed(r, 'src/a[31mb.mjs');
  assert.doesNotMatch(r.out, /[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/);
});

test('A path with a newline and ::error:: prints no line starting ::', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', {}, ['x\n::error::y.mjs']);
  const r = run(root);
  failed(r, 'x::error::y.mjs');
  assert.deepEqual(r.out.split('\n').filter((line) => line.startsWith('::')), []);
});

test('Escape and C1 characters are removed', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', {}, ['x\u001b[2Ky\u0085z\u009bw.mjs']);
  const r = run(root);
  failed(r, 'x[2Kyzw.mjs');
  assert.doesNotMatch(r.out, /[\u001b\u0085\u009b]/);
});

// ---- chores ----

test('Docs only passes and says docs only', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', { 'README.md': 'two\n', 'docs/process/status.md': 'status\n', 'notes/a.md': 'a\n' });
  passed(run(root), 'docs only');
});

test('A .md under .claude/ or openspec/ is not docs', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', { '.claude/skills/x/SKILL.md': 'x\n', 'openspec/specs/a/spec.md': 'spec\n' });
  failed(run(root), '.claude/skills/x/SKILL.md', 'openspec/specs/a/spec.md');
});

test('Code with no change fails and lists the path', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', { 'README.md': 'two\n', 'src/app.mjs': 'export {};\n' });
  const r = run(root);
  failed(r, 'src/app.mjs', 'need a change under openspec/changes/<name>/');
  assert.ok(!r.out.includes('README.md'), 'a docs path is not listed');
});

// A path whose git status is not A, M or D fails plainly; rename detection is off, so a rename is a delete plus an add.
test('A type change (a file turned into a link) fails plainly', { skip: process.platform === 'win32' }, () => {
  const root = repoWith({ 'README.md': 'one\n', 'docs/note.md': 'note\n' });
  git(root, 'checkout', '-q', '-b', 'pr');
  rmSync(join(root, 'docs/note.md'));
  symlinkSync('../README.md', join(root, 'docs/note.md'));
  git(root, 'add', '-A');
  git(root, 'commit', '-q', '-m', 'link');
  failed(run(root), 'a path changed type', 'docs/note.md');
});

test('Rename detection stays off: a renamed file is a delete plus an add', () => {
  const root = repoWith({ 'README.md': 'one\n', 'src/old.mjs': 'export const a = 1;\n' });
  branch(root, 'code', { 'src/old.mjs': null, 'src/new.mjs': 'export const a = 1;\n' });
  failed(run(root), 'src/old.mjs', 'src/new.mjs'); // a rename shown as R100 would fail as a changed type instead
  git(root, 'checkout', '-q', 'main');
  branch(root, 'docs', { 'README.md': null, 'docs/README.md': 'one\n' });
  passed(run(root), 'docs only');
});

// ---- a change: artifacts only, delivered groups, archive, validity ----

const TASKS = (name) => `openspec/changes/${name}/tasks.md`;
const withTasks = (name, tasks) => ({ ...validChange(name), [TASKS(name)]: tasks });
const without = (files, ...names) => Object.fromEntries(Object.entries(files).filter(([path]) => !names.some((n) => path.endsWith(n))));
const groupsText = (a1, a2, b1, b2) => `## 1. First [agent: x]\n\n- [${a1}] 1.1 Alpha\n- [${a2}] 1.2 Beta\n\n## 2. Second [agent: x]\n\n- [${b1}] 2.1 Gamma\n- [${b2}] 2.2 Delta\n`;
const CODE = { 'src/app.mjs': 'export {};\n' };
// A repository whose main already holds the change `thing` with `tasks`.
const changeRepo = (tasks = groupsText(' ', ' ', ' ', ' ')) => repoWith({ 'README.md': 'one\n', ...withTasks('thing', tasks) });

test('One valid change with nothing ticked and no code passes', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', validChange('thing'));
  passed(run(root), 'change thing');
});

test('A wholly ticked group with code passes and names the group', () => {
  const root = changeRepo();
  branch(root, 'pr', { ...CODE, [TASKS('thing')]: groupsText('x', 'x', ' ', ' ') });
  passed(run(root), 'change thing, groups 1');
});

test('A half-ticked group fails and names it', () => {
  const root = changeRepo();
  branch(root, 'pr', { ...CODE, [TASKS('thing')]: groupsText('x', ' ', ' ', ' ') });
  failed(run(root), 'only partly ticked', '1. First [agent: x]');
});

test('Code with no ticked box fails: no group delivered', () => {
  const root = changeRepo();
  branch(root, 'pr', { ...CODE, 'openspec/changes/thing/design.md': '## Context\n\nMore design.\n' });
  failed(run(root), 'no group is delivered', 'src/app.mjs');
});

test('Two groups ticked, one partial, fails', () => {
  const root = changeRepo();
  branch(root, 'pr', { ...CODE, [TASKS('thing')]: groupsText('x', 'x', 'x', ' ') });
  const r = run(root);
  failed(r, 'only partly ticked', '2. Second [agent: x]');
  assert.ok(!r.out.includes('"1. First'), 'the wholly ticked group is not named as partial');
});

test('Boxes are matched by text, not position (reordered in the pull request)', () => {
  const base = '## 1. First\n\n- [ ] 1.1 Alpha\n- [x] 1.2 Beta\n';
  // Beta was already ticked and only moved up: nothing is delivered (a match by position sees Alpha ticked, half a group).
  const stale = repoWith({ 'README.md': 'one\n', ...withTasks('thing', base) });
  branch(stale, 'pr', { ...CODE, [TASKS('thing')]: '## 1. First\n\n- [x] 1.2 Beta\n- [ ] 1.1 Alpha\n' });
  const r = run(stale);
  failed(r, 'no group is delivered');
  assert.ok(!r.out.includes('only partly ticked'), r.out);
  // Alpha ticked and the boxes swapped: the group is delivered, wholly ticked.
  const moved = repoWith({ 'README.md': 'one\n', ...withTasks('thing', base) });
  branch(moved, 'pr', { ...CODE, [TASKS('thing')]: '## 1. First\n\n- [x] 1.2 Beta\n- [x] 1.1 Alpha\n' });
  passed(run(moved), 'change thing, groups 1');
});

test('Equal box text in two groups does not match across them', () => {
  const root = repoWith({ 'README.md': 'one\n',
    ...withTasks('thing', '## 1. First\n\n- [x] Other\n\n## 2. Second\n\n- [x] Run the tests\n') });
  branch(root, 'pr', { ...CODE, [TASKS('thing')]: '## 1. First\n\n- [x] Other\n- [x] Run the tests\n\n## 2. Second\n\n- [x] Run the tests\n' });
  passed(run(root), 'change thing, groups 1');
});

test('A renamed heading is a new group', () => {
  const root = repoWith({ 'README.md': 'one\n', ...withTasks('thing', '## 1. First\n\n- [x] Alpha\n- [x] Beta\n') });
  branch(root, 'pr', { ...CODE, [TASKS('thing')]: '## 1. First, renamed\n\n- [x] Alpha\n- [x] Beta\n' });
  passed(run(root), 'change thing, groups 1');
});

test('A new change: ticking some of a group fails, ticking nothing passes', () => {
  const some = repoWith({ 'README.md': 'one\n' });
  branch(some, 'pr', withTasks('thing', groupsText('x', ' ', ' ', ' ')));
  failed(run(some), 'only partly ticked', '1. First [agent: x]');
  const none = repoWith({ 'README.md': 'one\n' });
  branch(none, 'pr', withTasks('thing', groupsText(' ', ' ', ' ', ' ')));
  passed(run(none), 'change thing');
  const whole = repoWith({ 'README.md': 'one\n' });
  branch(whole, 'pr', { ...withTasks('thing', groupsText('x', 'x', ' ', ' ')), ...CODE });
  passed(run(whole), 'change thing, groups 1');
});

// The change `name` moved into the archive folder `folder`, with a spec added.
// `notes` is the review-notes.md the archived folder holds at the head: a string, or null to leave the file out.
const archiving = (folder, { name = 'thing', ticked = true, extra = {}, notes } = {}) => {
  const moved = {};
  for (const [path, content] of Object.entries(validChange(name, { ticked }))) {
    moved[path] = null;
    moved[path.replace(`changes/${name}/`, `changes/archive/${folder}/`)] = content;
  }
  if (notes !== undefined) {
    const at = `openspec/changes/archive/${folder}/review-notes.md`;
    if (notes === null) delete moved[at]; else moved[at] = notes;
  }
  return { ...moved, 'openspec/specs/thing/spec.md': '### Requirement: A thing\nThe system SHALL do it.\n', ...extra };
};
const archiveBase = (ticked = true, name = 'thing') => repoWith({ 'README.md': 'one\n', ...validChange(name, { ticked }) });

test('Archive with every box ticked and openspec/specs updated passes', () => {
  const root = archiveBase();
  branch(root, 'pr', archiving('2026-01-02-thing'));
  passed(run(root), 'archive of thing');
});

test('Archive with one box unticked fails', () => {
  const root = archiveBase(false);
  branch(root, 'pr', archiving('2026-01-02-thing', { ticked: false }));
  failed(run(root), 'not ticked');
});

test('A code path in the archive pull request fails', () => {
  const root = archiveBase();
  branch(root, 'pr', archiving('2026-01-02-thing', { extra: CODE }));
  failed(run(root), 'src/app.mjs', 'only the archived change');
});

test('An archive folder with no date prefix fails plainly', () => {
  const root = archiveBase();
  branch(root, 'pr', archiving('thing'));
  const r = run(root);
  failed(r, 'YYYY-MM-DD-', 'openspec/changes/archive/thing');
  assert.ok(!r.out.includes('no usage record'), r.out);
});

test('A change named like a date resolves', () => {
  const name = '2026-05-01-fix';
  const tasks = (mark) => `## 1. First\n\n- [${mark}] 1.1 Do it\n`;
  const root = repoWith({ 'README.md': 'one\n', ...withTasks(name, tasks(' ')) });
  branch(root, 'pr', { ...CODE, [TASKS(name)]: tasks('x') });
  passed(run(root), `change ${name}, groups 1`);
  const archived = archiveBase(true, name);
  branch(archived, 'pr', archiving(`2026-06-01-${name}`, { name }));
  passed(run(archived), `archive of ${name}`);
});

test('Archive may edit openspec/specs/ (companion, passes)', () => {
  const root = repoWith({ 'README.md': 'one\n', 'openspec/specs/thing/spec.md': 'old\n', ...validChange('thing', { ticked: true }) });
  branch(root, 'pr', archiving('2026-01-02-thing'));
  passed(run(root), 'archive of thing');
});

// ---- the archive record: a usage line, and a retro entry in the profile's trials log ----

const PROFILE = 'docs/process/team-profile.md';
const LOG = 'docs/process/team-trials.md';
const ARCHIVED = 'openspec/changes/archive/2026-01-02-thing';
const NO_USAGE = `${ARCHIVED}/review-notes.md has no usage record`;
const NO_RETRO = 'no retro entry';
const TRIALS_ROW = '| trials | [Trials log](team-trials.md) |';
const OLD_LOG = '- 2026-01-01 other: an old retro.\n';
const docMap = (row) => `# Team profile\n\n## Doc map\n\n| Role | File |\n|------|------|\n| vision | [Vision](vision.md) |\n${row}\n`;
const configFor = (path) => `schema: team-driven\ncontext: |\n  Team profile: ${path}\n`;

// A repository whose base holds the valid, fully ticked change `thing`, a config naming the profile, the profile and the log.
// Each of config, profile and log is a string, or null to leave that file out; `files` adds other base files.
function trialsBase({ config, profile, log, profilePath = PROFILE, logPath = LOG, files = {} } = {}) {
  const pick = (value, fallback) => (value === undefined ? fallback : value);
  const entries = {
    'README.md': 'one\n',
    ...validChange('thing', { ticked: true }),
    ...files,
    'openspec/config.yaml': pick(config, configFor(profilePath)),
    [profilePath]: pick(profile, docMap(TRIALS_ROW)),
    [logPath]: pick(log, OLD_LOG),
  };
  return repoWith(Object.fromEntries(Object.entries(entries).filter(([, content]) => content !== null)));
}

// The branch `pr` that archives `thing`; `extra` edits other files (the log, the profile), `options` go to archiving().
const archivePr = (root, extra = {}, options = {}) => branch(root, 'pr', archiving('2026-01-02-thing', { ...options, extra }));
const withLine = (log, line) => `${log}${line}\n`;

const notesOf = (notes) => {
  const root = archiveBase();
  archivePr(root, {}, { notes });
  return run(root);
};

test('Archive with Usage: missing: and a reason passes', () => {
  passed(notesOf('Usage: missing: Copilot session, no usage report\n'), 'archive of thing');
});

test('Archive with a CRLF Usage line passes', () => {
  passed(notesOf('Usage: recorded\r\n'), 'archive of thing');
});

test('Archive with no review-notes.md fails and names the file', () => {
  failed(notesOf(null), NO_USAGE);
});

test('Archive with a review-notes.md and no Usage line fails', () => {
  failed(notesOf('# Review notes\n\n| # | Raised by |\n|---|---|\n\n## Lead notes\n\n- Tokens: 10k.\n'), NO_USAGE);
});

test('Archive with a bare Usage: missing: fails', () => {
  for (const notes of ['Usage: missing:\n', 'Usage: missing:   \n', 'Usage: missing:\nreason on the next line\n']) {
    failed(notesOf(notes), NO_USAGE);
  }
});

test('Archive with the unedited template placeholder fails', () => {
  const template = readFileSync(join(REAL_ROOT, 'layers', 'delivery', 'openspec', 'schemas', 'team-driven', 'templates', 'review-notes.md'), 'utf8');
  assert.match(template, /^Usage:/m, 'the template holds no Usage: line');
  failed(notesOf(template), NO_USAGE);
});

test('Archive with Usage: recorded only in a table row or mid-line fails', () => {
  failed(notesOf('| 3 | Product | notes | Is Usage: recorded needed? | assumed | ok |\nSee Usage: recorded above\n'), NO_USAGE);
});

test('Archive in a project with a trials log passes when the pull request adds a line naming the change', () => {
  const root = trialsBase();
  archivePr(root, { [LOG]: withLine(OLD_LOG, '- thing: retro written.') });
  passed(run(root), 'archive of thing');
  assert.equal(git(root, 'status', '--porcelain'), '');
});

test('Archive with a trials log and no added line fails, says no retro entry and names the log', () => {
  const root = trialsBase();
  archivePr(root);
  failed(run(root), NO_RETRO, LOG, 'thing');
});

test('A retro line naming a longer or longer-prefixed name does not name the change', () => {
  for (const line of ['- thing-two: retro.', '- my-thing: retro.', '- thing_two: retro.']) {
    const root = trialsBase();
    archivePr(root, { [LOG]: withLine(OLD_LOG, line) });
    failed(run(root), NO_RETRO);
  }
  for (const line of ['Retro (thing).', 'thing, retro.', 'thing: retro.']) {
    const root = trialsBase();
    archivePr(root, { [LOG]: withLine(OLD_LOG, line) });
    passed(run(root), 'archive of thing');
  }
});

test('A change named in a context or a removed log line, not an added one, has no retro entry', () => {
  // The base log has a line starting with a letter that names `thing`: the hunk header of a later change may carry it.
  const context = trialsBase({ log: 'thing: an earlier note.\n' });
  archivePr(context, { [LOG]: 'thing: an earlier note.\n- unrelated.\n' });
  failed(run(context), NO_RETRO);
  const removed = trialsBase({ log: '- thing: an old note.\n- other.\n' });
  archivePr(removed, { [LOG]: '- other.\n- unrelated.\n' });
  failed(run(removed), NO_RETRO);
});

test('A trials log whose path holds the change name does not count its diff header as an entry', () => {
  const logPath = 'docs/process/thing/trials.md';
  const root = trialsBase({ profile: docMap('| trials | [Trials log](thing/trials.md) |'), logPath, log: OLD_LOG });
  archivePr(root, { [logPath]: withLine(OLD_LOG, '- unrelated.') });
  failed(run(root), NO_RETRO, logPath);
});

test('A trials log absent at the base and created by the pull request passes with an entry and fails without', () => {
  const created = trialsBase({ log: null });
  archivePr(created, { [LOG]: '- thing: first retro.\n' });
  passed(run(created), 'archive of thing');
  const unrelated = trialsBase({ log: null });
  archivePr(unrelated, { [LOG]: '- unrelated.\n' });
  failed(run(unrelated), NO_RETRO, LOG);
  const nothing = trialsBase({ log: null });
  archivePr(nothing);
  failed(run(nothing), NO_RETRO, LOG);
});

test('The trials link has its #anchor cut', () => {
  const root = trialsBase({ profile: docMap('| trials | [Trials log](team-trials.md#retros) |') });
  archivePr(root, { [LOG]: withLine(OLD_LOG, '- thing: retro written.') });
  passed(run(root), 'archive of thing');
});

test('A pull request that deletes the trials row and adds no entry still fails', () => {
  const root = trialsBase();
  archivePr(root, { [PROFILE]: docMap('') });
  failed(run(root), NO_RETRO, LOG);
});

test('A pull request that adds the trials row for the first time is not asked for an entry', () => {
  const root = trialsBase({ profile: docMap('') });
  archivePr(root, { [PROFILE]: docMap(TRIALS_ROW) });
  passed(run(root), 'archive of thing');
  const created = trialsBase({ profile: docMap(''), log: null });
  archivePr(created, { [PROFILE]: docMap(TRIALS_ROW), [LOG]: '- unrelated.\n' });
  passed(run(created), 'archive of thing');
});

test('A trials log path with a glob or a leading colon is a literal name', () => {
  // A pattern would match the real a.md and pass; a literal name is the file `*.md`, which holds no entry.
  const glob = trialsBase({ profile: docMap('| trials | [Trials log](logs/*.md) |'), log: null, files: { 'docs/process/logs/a.md': OLD_LOG } });
  archivePr(glob, { 'docs/process/logs/a.md': withLine(OLD_LOG, '- thing: retro written.') });
  failed(run(glob), NO_RETRO, 'logs/*.md');
  // With the profile at the root the log is `:a.md`; git would read the leading colon as pathspec magic and match a.md.
  const colon = trialsBase({ profilePath: 'team-profile.md', profile: docMap('| trials | [Trials log](:a.md) |'), log: null,
    files: { 'a.md': OLD_LOG, ':a.md': OLD_LOG } });
  archivePr(colon, { 'a.md': withLine(OLD_LOG, '- thing: retro written.') });
  failed(run(colon), NO_RETRO, ':a.md');
});

test('A base config with no Team profile line asks for the usage record only', () => {
  for (const root of [archiveBase(), trialsBase({ config: 'schema: team-driven\n' })]) {
    archivePr(root);
    passed(run(root), 'archive of thing');
  }
  const bare = trialsBase({ config: 'schema: team-driven\n' });
  archivePr(bare, {}, { notes: 'No usage line.\n' });
  const r = run(bare);
  failed(r, NO_USAGE);
  assert.doesNotMatch(r.out, /retro/);
});

test('A profile with a trials row of None, a scheme link or no row asks for the usage record only', () => {
  for (const row of ['| trials | None |', '| trials | [Trials log](https://example.com/log) |', '']) {
    const ok = trialsBase({ profile: docMap(row) });
    archivePr(ok);
    passed(run(ok), 'archive of thing');
    const bad = trialsBase({ profile: docMap(row) });
    archivePr(bad, {}, { notes: 'No usage line.\n' });
    const r = run(bad);
    failed(r, NO_USAGE);
    assert.doesNotMatch(r.out, /retro/);
  }
});

test('A base config naming a profile that is not in the base commit exits 2 and says it could not judge', () => {
  const missing = trialsBase({ config: configFor('docs/process/nope.md') });
  archivePr(missing);
  unjudged(run(missing), /could not judge/);
  const directory = trialsBase({ config: configFor('docs') });
  archivePr(directory);
  unjudged(run(directory), /could not judge/);
});

test('A profile link or path that leaves the repository exits 2', () => {
  const cases = [
    { profile: docMap('| trials | [Trials log](../../../outside.md) |') },
    { profilePath: 'docs/team-profile.md', profile: docMap('| trials | [Trials log](../../outside.md) |') },
    { config: configFor('/etc/passwd') },
    { config: configFor('../x.md') },
    { config: configFor('docs/a\u0000b.md') },
    { profile: docMap('| trials | [Trials log](a\u0000b.md) |') },
  ];
  for (const options of cases) {
    const root = trialsBase(options);
    archivePr(root);
    unjudged(run(root), /could not judge: .*outside the repository/);
  }
});

test('A config path that is a glob is not expanded and exits 2', () => {
  const root = trialsBase({ config: configFor('docs/*.md'), files: { 'docs/team-profile.md': docMap(TRIALS_ROW) } });
  archivePr(root);
  unjudged(run(root), /could not judge/);
});

test('A broken profile exits 2 even when the archive also has an unticked box', () => {
  const root = trialsBase({ config: configFor('docs/process/nope.md') });
  archivePr(root, {}, { ticked: false });
  const r = run(root);
  unjudged(r, /could not judge/);
  assert.doesNotMatch(r.out, /not ticked/);
});

test('A path in the could-not-judge message is cleaned', () => {
  const root = trialsBase({ config: configFor('docs/\u001b[31mx\u0085.md') });
  archivePr(root);
  const r = run(root);
  unjudged(r, /could not judge: .*docs\/\[31mx\.md/);
  assert.doesNotMatch(r.out, /[\u001b\u0085]/);
});

test('An archive with no usage record and no retro entry prints both reasons', () => {
  const root = trialsBase();
  archivePr(root, {}, { notes: 'No usage line.\n' });
  const r = run(root);
  failed(r, NO_USAGE, NO_RETRO);
  assert.equal(r.out.split('\n').filter((line) => line.startsWith('  - ')).length, 2, r.out);
  assert.ok(r.out.split('\n').includes(POINTER), r.out);
});

test('Two change folders fail: one change per pull request', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', { ...validChange('one'), ...validChange('two') });
  failed(run(root), 'one change per pull request', 'one', 'two');
});

// The apprentice's record stands in for no artifact (add-apprentice).
const RECORD = {
  'openspec/changes/thing/.openspec.yaml': 'schema: team-driven\n',
  'openspec/changes/thing/apprentice-notes.md': 'Context for later work.\n',
};
const LACKS = ['proposal.md has no ## Why', 'proposal.md has no ## What Changes', 'design.md is missing or empty',
  'test-plan.md is missing or empty', 'tasks.md is missing or empty', 'no specs/<capability>/spec.md with an ADDED'];
const reasonsOf = (r) => r.out.split('\n').filter((line) => line.startsWith('  - '));

test('U6: a change folder holding only the record fails, with what it lacks; with code, also no group delivered', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', RECORD);
  const alone = run(root);
  failed(alone, ...LACKS);
  assert.equal(reasonsOf(alone).length, LACKS.length, alone.out);
  git(root, 'checkout', '-q', 'main');
  branch(root, 'code', { ...RECORD, ...CODE });
  const withCode = run(root);
  failed(withCode, ...LACKS, 'no group is delivered');
  assert.equal(reasonsOf(withCode).length, LACKS.length + 1, withCode.out);
});

test('U7: the record inside a valid change leaves the gate passing', () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', { ...validChange('thing', { ticked: true }), ...CODE,
    'openspec/changes/thing/apprentice-notes.md': RECORD['openspec/changes/thing/apprentice-notes.md'] });
  passed(run(root), 'change thing, groups 1');
});

const invalid = (title, files, ...texts) => test(title, () => {
  const root = repoWith({ 'README.md': 'one\n' });
  branch(root, 'pr', files);
  failed(run(root), ...texts);
});
invalid('A change with no test-plan.md fails', without(validChange('thing'), 'test-plan.md'), 'test-plan.md is missing or empty');
invalid('A requirement with no scenario fails', { ...validChange('thing'),
  'openspec/changes/thing/specs/thing/spec.md': '## ADDED Requirements\n\n### Requirement: A thing\nThe system SHALL do it.\n' }, 'has no #### Scenario:');
invalid('A requirement without SHALL or MUST fails', { ...validChange('thing'),
  'openspec/changes/thing/specs/thing/spec.md': '## ADDED Requirements\n\n### Requirement: A thing\nIt does it.\n\n#### Scenario: Works\n- **THEN** done\n' }, 'has no SHALL or MUST');
invalid('A change with no proposal ## Why fails', { ...validChange('thing'), 'openspec/changes/thing/proposal.md': '## What Changes\n\nA thing.\n' }, 'proposal.md has no ## Why');
invalid('A change with no requirements heading in any spec fails', { ...validChange('thing'),
  'openspec/changes/thing/specs/thing/spec.md': 'Only prose.\n' }, 'no specs/<capability>/spec.md with an ADDED');
invalid('A tasks.md with no box fails', { ...validChange('thing'), 'openspec/changes/thing/tasks.md': '## 1. First\n\nNo boxes here.\n' }, 'tasks.md has no task box');
invalid('A bad change name fails', validChange('Bad_Name'), 'change name', 'Bad_Name');
invalid('Schema spec-driven fails with the plain message (no test plan, set schema: team-driven)',
  { ...validChange('thing'), 'openspec/changes/thing/.openspec.yaml': 'schema: spec-driven\n' },
  'schema spec-driven, not team-driven: it has no test plan; set schema: team-driven.');

test('The schema is read from .openspec.yaml, else openspec/config.yaml', () => {
  const noYaml = without(validChange('thing'), '.openspec.yaml');
  const fromConfig = repoWith({ 'README.md': 'one\n', 'openspec/config.yaml': 'schema: team-driven\n' });
  branch(fromConfig, 'pr', noYaml);
  passed(run(fromConfig), 'change thing');
  const configWrong = repoWith({ 'README.md': 'one\n', 'openspec/config.yaml': 'schema: spec-driven\n' });
  branch(configWrong, 'pr', noYaml);
  failed(run(configWrong), 'schema spec-driven');
  const yamlWins = repoWith({ 'README.md': 'one\n', 'openspec/config.yaml': 'schema: spec-driven\n' });
  branch(yamlWins, 'pr', validChange('thing'));
  passed(run(yamlWins), 'change thing');
  const yamlWrong = repoWith({ 'README.md': 'one\n', 'openspec/config.yaml': 'schema: team-driven\n' });
  branch(yamlWrong, 'pr', { ...validChange('thing'), 'openspec/changes/thing/.openspec.yaml': 'schema: spec-driven\n' });
  failed(run(yamlWrong), 'schema spec-driven');
});

const delivering = { ...CODE, [TASKS('thing')]: groupsText('x', 'x', ' ', ' ') };

test('A group pull request that also edits openspec/specs/ fails', () => {
  const root = changeRepo();
  branch(root, 'pr', { ...delivering, 'openspec/specs/thing/spec.md': 'spec\n' });
  failed(run(root), 'openspec/specs/ changes only in the archive pull request', 'openspec/specs/thing/spec.md');
});

test('A group pull request that also edits another change\'s folder fails', () => {
  const root = repoWith({ 'README.md': 'one\n', ...withTasks('thing', groupsText(' ', ' ', ' ', ' ')), ...validChange('other') });
  branch(root, 'pr', { ...delivering, 'openspec/changes/other/design.md': '## Context\n\nEdited.\n' });
  failed(run(root), 'one change per pull request', 'other', 'thing');
});

const removal = (name) => Object.fromEntries(Object.keys(validChange(name)).map((path) => [path, null]));

test('A deleted change folder with only docs passes', () => {
  const root = repoWith({ 'README.md': 'one\n', ...validChange('thing') });
  branch(root, 'pr', { ...removal('thing'), 'README.md': 'two\n' });
  passed(run(root), 'abandoned change thing');
});

test('A deleted change folder with a code path fails', () => {
  const root = repoWith({ 'README.md': 'one\n', ...validChange('thing') });
  branch(root, 'pr', { ...removal('thing'), ...CODE });
  failed(run(root), 'src/app.mjs', 'need a change under openspec/changes/<name>/');
});

test('The working tree is ignored (a tick present only unstaged still fails)', () => {
  const root = changeRepo();
  branch(root, 'pr', { ...CODE, 'openspec/changes/thing/design.md': '## Context\n\nMore design.\n' });
  write(root, TASKS('thing'), groupsText('x', 'x', ' ', ' '));
  failed(run(root), 'no group is delivered');
});

test('A core file edit alongside a delivered group fails', () => {
  const root = repoWith({ 'README.md': 'one\n', '.claude/team/delivery.md': 'v1\n', [MANIFEST]: json({ version: '1', files: { '.claude/team/delivery.md': 'h' } }),
    ...withTasks('thing', groupsText(' ', ' ', ' ', ' ')) });
  branch(root, 'pr', { ...delivering, '.claude/team/delivery.md': 'edited\n' });
  failed(run(root), 'core files change only by the install', '.claude/team/delivery.md');
});

test('A heading with a control character prints none (a task heading here)', () => {
  const root = changeRepo('## 1. First\u001b[31m\u0007 x\n\n- [ ] 1.1 Alpha\n- [ ] 1.2 Beta\n');
  branch(root, 'pr', { ...CODE, [TASKS('thing')]: '## 1. First\u001b[31m\u0007 x\n\n- [x] 1.1 Alpha\n- [ ] 1.2 Beta\n' });
  const r = run(root);
  failed(r, 'only partly ticked', '1. First[31m x');
  assert.doesNotMatch(r.out, /[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/);
});

// ---- release and reinstall ----

const releaseBase = () => repoWith({
  'README.md': 'one\n',
  'package.json': json({ name: 'p', version: '1.0.0', scripts: { test: 'x' } }),
  'package-lock.json': json({ name: 'p', version: '1.0.0', lockfileVersion: 3,
    packages: { '': { name: 'p', version: '1.0.0' }, 'node_modules/a': { version: '1.0.0' } } }),
});
const bumped = {
  'package.json': json({ name: 'p', version: '1.1.0', scripts: { test: 'x' } }),
  'package-lock.json': json({ name: 'p', version: '1.1.0', lockfileVersion: 3,
    packages: { '': { name: 'p', version: '1.1.0' }, 'node_modules/a': { version: '1.0.0' } } }),
  'CHANGELOG.md': '## 1.1.0\n',
};

test('Release passes', () => {
  const root = releaseBase();
  branch(root, 'pr', bumped);
  passed(run(root), 'release');
});

test('Release with a code edit fails', () => {
  const root = releaseBase();
  branch(root, 'pr', { ...bumped, 'scripts/install.mjs': '// header\n' });
  failed(run(root), 'scripts/install.mjs');
});

test('A lock version-only change passes as a release', () => {
  const root = releaseBase();
  branch(root, 'pr', { 'package-lock.json': bumped['package-lock.json'] });
  passed(run(root), 'release');
});

test('A package.json change other than version is not a release', () => {
  const root = releaseBase();
  branch(root, 'pr', { 'package.json': json({ name: 'p', version: '1.1.0', scripts: { test: 'x' }, dependencies: { a: '1' } }) });
  failed(run(root), 'package.json');
});

const reinstallBase = () => repoWith({
  'README.md': 'one\n',
  'package.json': json({ name: 'p', version: '1.0.0' }),
  'openspec/config.yaml': 'schema: spec-driven\n',
  '.claude/team/delivery.md': 'delivery v1\n',
  [MANIFEST]: json({ version: '0.4.0', files: { '.claude/team/delivery.md': 'h1' } }),
});
const reinstalled = {
  [MANIFEST]: json({ version: '0.5.0', files: { '.claude/team/delivery.md': 'h2', '.claude/team/gate.mjs': 'h3' },
    blocks: { 'AGENTS.md': 'b1', 'CLAUDE.md': 'b2' } }),
  '.claude/team/delivery.md': 'delivery v2\n',
  '.claude/team/gate.mjs': '// gate\n',
  'AGENTS.md': 'block\n',
  'CLAUDE.md': '@AGENTS.md\n',
  'openspec/config.yaml': 'schema: spec-driven\ncontext: x\n',
  'package.json': json({ name: 'p', version: '1.0.0', scripts: { 'team:check': 'c', 'team:gate': 'g' } }),
  'README.md': 'two\n',
};

test('Reinstall passes (manifest, listed files, blocks, config, team scripts)', () => {
  const root = reinstallBase();
  branch(root, 'pr', reinstalled);
  passed(run(root), 'reinstall');
});

test('Reinstall plus one unlisted .mjs fails', () => {
  const root = reinstallBase();
  branch(root, 'pr', { ...reinstalled, 'src/app.mjs': 'export {};\n' });
  const r = run(root);
  failed(r, 'src/app.mjs');
  assert.doesNotMatch(r.out, /passed/);
});

test('A package.json edit outside team:check and team:gate fails the reinstall', () => {
  const root = reinstallBase();
  branch(root, 'pr', { ...reinstalled, 'package.json': json({ name: 'p', version: '1.0.0', dependencies: { a: '1' },
    scripts: { 'team:check': 'c' } }) });
  failed(run(root), 'package.json');
});

test('The first adoption (no base manifest) is a reinstall', () => {
  const root = repoWith({ 'README.md': 'one\n', 'package.json': json({ name: 'p', version: '1.0.0', scripts: { test: 'x' } }) });
  branch(root, 'pr', {
    ...reinstalled,
    'package.json': json({ name: 'p', version: '1.0.0', scripts: { test: 'x', 'team:check': 'c', 'team:gate': 'g' } }),
  });
  passed(run(root), 'reinstall');
});

test('A core file edited with no manifest change fails: core files change only by the install', () => {
  const root = reinstallBase();
  branch(root, 'pr', { '.claude/team/delivery.md': 'edited here\n' });
  failed(run(root), 'core files change only by the install', '.claude/team/delivery.md');
});

test('Editing only the manifest outside a reinstall shape fails', () => {
  const root = reinstallBase();
  branch(root, 'pr', { [MANIFEST]: json({ version: '9.9.9', files: {} }), 'src/app.mjs': 'export {};\n' });
  failed(run(root), 'core files change only by the install', MANIFEST, 'src/app.mjs');
});

test('A failure with two reasons prints two reason lines and the delivery.md pointer', () => {
  const root = reinstallBase();
  branch(root, 'pr', { '.claude/team/delivery.md': 'edited here\n', 'src/app.mjs': 'export {};\n' });
  const r = run(root);
  failed(r);
  assert.equal(r.out.split('\n').filter((line) => line.startsWith('  - ')).length, 2, r.out);
  assert.ok(r.out.split('\n').includes(POINTER), r.out);
});

// ---- reads from commits, writes nothing, runs only git ----

test('Run from a copy outside the repository, it judges the repository of the working folder', () => {
  const copy = join(tmp('copy'), 'gate.mjs');
  copyFileSync(GATE, copy);
  const docs = repoWith({ 'README.md': 'one\n' });
  branch(docs, 'pr', { 'README.md': 'two\n' });
  const code = repoWith({ 'README.md': 'one\n' });
  branch(code, 'pr', { 'src/app.mjs': 'export {};\n' });
  passed(run(docs, ['main'], { script: copy }), 'docs only');
  failed(run(code, ['main'], { script: copy }), 'src/app.mjs');
});

function snapshot(dir, out = {}) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) snapshot(full, out);
    else out[full] = readFileSync(full).toString('base64');
  }
  return out;
}

test('A run leaves git status --porcelain empty and .git unchanged', () => {
  const root = reinstallBase();
  branch(root, 'pr', reinstalled);
  const before = snapshot(join(root, '.git'));
  passed(run(root), 'reinstall');
  assert.equal(git(root, 'status', '--porcelain'), '');
  assert.deepEqual(snapshot(join(root, '.git')), before);
});

test('Every git call is one of the fixed subcommands (a logging git on PATH)', { skip: process.platform === 'win32' }, () => {
  const bin = tmp('bin');
  const log = join(bin, 'calls.log');
  const real = process.env.PATH.split(delimiter).map((dir) => join(dir, 'git')).find((p) => existsSync(p));
  writeFileSync(join(bin, 'git'), `#!/bin/sh\nprintf '%s\\n' "$1" >> '${log}'\nexec '${real}' "$@"\n`);
  chmodSync(join(bin, 'git'), 0o755);
  const root = reinstallBase();
  branch(root, 'pr', reinstalled);
  passed(run(root, ['main'], { env: { ...ENV, PATH: `${bin}${delimiter}${process.env.PATH}` } }), 'reinstall');
  const calls = readFileSync(log, 'utf8').split('\n').filter(Boolean);
  const allowed = new Set(['rev-parse', 'merge-base', 'diff', 'ls-tree', 'show']);
  assert.deepEqual(calls.filter((c) => !allowed.has(c)), []);
  for (const needed of allowed) assert.ok(calls.includes(needed), `no ${needed} call in ${calls}`);
});

test('The source has no shell, no write, no network call and imports only node:child_process', () => {
  const source = readFileSync(GATE, 'utf8');
  const code = source.split('\n').map((line) => line.replace(/\s\/\/ .*$/, '')).filter((line) => !/^\s*\/\//.test(line)).join('\n');
  assert.deepEqual([...code.matchAll(/^import .* from '([^']+)';$/gm)].map((m) => m[1]), ['node:child_process']);
  assert.equal(code.match(/execFileSync\(/g)?.length, 1, 'git is called from one place');
  assert.match(code, /execFileSync\('git', args, /);
  for (const bad of [/shell\s*:/, /\bexec\(/, /\bexecSync\(/, /\bspawn/, /\bwriteFile/, /\bappendFile/, /\bmkdir/, /\bunlink/, /\brmSync/, /\brenameSync/,
    /\bfetch\(/, /https?:/, /node:(net|http|https|fs|dns)/, /process\.env/, /process\.exit\(/, /\beval\(/, /new Function/]) {
    assert.doesNotMatch(code, bad);
  }
});
