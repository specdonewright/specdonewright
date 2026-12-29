// Tests for the director launcher (layers/director/.claude/team/director.mjs).
// Safety: PATH holds only the stand-in `claude` folder and node's folder, and a test asserts `claude` resolves to the
// stand-in. The script is copied into a temp root's .claude/team/ and run from there, so no data lands in layers/.
// No test starts a real `claude` or uses the network. Every process a test starts is ended by its pid in after().
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { accessSync, constants, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, realpathSync,
  statSync, symlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { delimiter, dirname, join, resolve } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { REAL_ROOT, listFiles, tmp } from './helpers.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(HERE, '..', 'layers/director/.claude/team/director.mjs');
const FIXTURE_DIR = join(HERE, 'fixtures/director');
const PATH = [FIXTURE_DIR, dirname(process.execPath)].join(delimiter);
const PROC = existsSync('/proc/self/cmdline');
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ALLOW = 'Read Edit Write Glob Grep Skill Agent Bash(git status:*) Bash(git diff:*) Bash(git log:*) '
  + 'Bash(git show:*) Bash(git add:*) Bash(git commit:*) Bash(git switch:*) Bash(git branch:*) Bash(git merge:*) '
  + 'Bash(git push:*) Bash(git worktree:*) Bash(git rev-parse:*) Bash(git checkout -b:*) '
  + 'Bash(git fetch:*) Bash(git pull --ff-only:*) Bash(git mv:*) Bash(git rm:*) Bash(gh pr create:*) '
  + 'Bash(gh pr view:*) Bash(gh pr checks:*) Bash(npm test:*) Bash(npm run team:check:*) '
  + 'Bash(npm run team:gate:*) Bash(openspec:*) '
  + 'Bash(node .claude/skills/team-usage/usage.mjs:*)';
const DENY = ['Bash(git push --force:*)', 'Bash(git push -f:*)', 'Bash(git push --delete:*)',
  'Bash(git push * --force*)', 'Bash(git push * -f*)', 'Bash(git push * +*)', 'Bash(git push * --delete*)'];

const started = []; // [{ pid, label }] every process a test started, ended by pid in after()
const cmdline = (pid) => {
  try { return readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0'); } catch { return []; }
};
const alive = (pid) => {
  try { process.kill(pid, 0); return cmdline(pid).length > 0 || !PROC; } catch { return false; }
};
after(() => {
  for (const { pid } of started) {
    if (!alive(pid)) continue;
    const c = cmdline(pid).join(' ');
    if (!PROC || c.includes('--session-id') || /^sleep\b/.test(c) || c.includes('fixtures/director/claude')) {
      try { process.kill(pid, 'SIGTERM'); } catch { /* already gone */ }
    }
  }
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, what, ms = 8000) {
  const end = Date.now() + ms;
  while (Date.now() < end) { const v = fn(); if (v) return v; await sleep(25); }
  assert.fail(`timed out waiting for ${what}`);
}

function world() {
  const top = realpathSync(tmp('director'));
  const root = join(top, 'proj');
  mkdirSync(join(root, '.claude/team'), { recursive: true });
  mkdirSync(join(root, '.claude/worktrees'), { recursive: true });
  const script = join(root, '.claude/team/director.mjs');
  if (existsSync(SOURCE)) copyFileSync(SOURCE, script);
  return { top, root, script, log: join(top, 'claude.log'), dir: join(root, '.director') };
}
function worktree(w, name) {
  const p = join(w.root, '.claude/worktrees', name);
  mkdirSync(p, { recursive: true });
  writeFileSync(join(p, '.git'), 'gitdir: /nowhere\n');
  return p;
}
const env = (w, mode, more = {}) =>
  ({ PATH, DIRECTOR_FIXTURE_LOG: w.log, ...(mode ? { DIRECTOR_FIXTURE_MODE: mode } : {}), ...more });
function run(w, args, mode = 'sleep', more = {}) {
  const r = spawnSync(process.execPath, [w.script, ...args], { cwd: w.top, env: env(w, mode, more), encoding: 'utf8' });
  const rec = join(w.dir, 'runs', `${args[1]}.json`);
  if (args[0] === 'launch' && existsSync(rec)) {
    for (const s of JSON.parse(readFileSync(rec, 'utf8')).sessions) started.push(s);
  }
  return r;
}
const logLines = (w) => (existsSync(w.log)
  ? readFileSync(w.log, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const runRec = (w, c) => JSON.parse(readFileSync(join(w.dir, 'runs', `${c}.json`), 'utf8'));
const lastSession = (w, c) => runRec(w, c).sessions.at(-1);
const setRec = (w, c, sessions) => {
  mkdirSync(join(w.dir, 'runs'), { recursive: true });
  writeFileSync(join(w.dir, 'runs', `${c}.json`), JSON.stringify({ change: c, sessions }));
};
const setStatus = (w, c, obj, minutesAgo = 0) => {
  mkdirSync(join(w.dir, 'status'), { recursive: true });
  const p = join(w.dir, 'status', `${c}.json`);
  writeFileSync(p, JSON.stringify({ change: c, step: '', waiting_on: '', state: 'running', reason: '', ...obj }));
  const t = new Date(Math.floor((Date.now() - minutesAgo * 60000) / 1000) * 1000);
  utimesSync(p, t, t);
  return t;
};
const setResult = (w, session, obj) => {
  mkdirSync(join(w.dir, 'results'), { recursive: true });
  writeFileSync(join(w.dir, 'results', `${session}.json`), JSON.stringify(obj));
};
const result = (o = {}) => ({ type: 'result', subtype: 'success', terminal_reason: 'completed', total_cost_usd: 0.5,
  usage: { input_tokens: 10, output_tokens: 20, cache_read_input_tokens: 30, cache_creation_input_tokens: 40 },
  permission_denials: [], ...o });
const UUIDS = ['11111111-1111-4111-8111-111111111111', '22222222-2222-4222-8222-222222222222',
  '33333333-3333-4333-8333-333333333333'];
const deadPid = async () => {
  const c = spawn(process.execPath, ['-e', '0'], { stdio: 'ignore' });
  await new Promise((r) => c.on('exit', r));
  return c.pid;
};
const goneSession = async (session = UUIDS[0]) => ({ session, pid: await deadPid(), tier: 'sonnet', cap: 15,
  started: new Date(Date.now() - 3600000).toISOString() });
async function launched(w, change, mode = 'sleep', more = {}) {
  if (!existsSync(join(w.root, '.claude/worktrees', change))) worktree(w, change);
  const r = run(w, ['launch', change], mode, more);
  assert.equal(r.status, 0, r.stderr);
  await until(() => logLines(w).length > 0, 'the stand-in to log');
  return lastSession(w, change);
}
const rowOf = (out, change) =>
  out.split('\n').find((l) => l.startsWith(`${change} `) || l.startsWith(`${change}\t`)) ?? '';
const status = (w, more = {}) => {
  const r = run(w, ['status'], 'sleep', more);
  assert.equal(r.status, 0, r.stderr);
  return r.stdout;
};
const fixtureSpawn = (w, args) => {
  const c = spawn(join(FIXTURE_DIR, 'claude'), args, { env: env(w, 'sleep'), stdio: 'ignore', cwd: w.top });
  started.push({ pid: c.pid });
  return c;
};

test('the test PATH holds only the stand-in folder and node, and `claude` resolves to the stand-in', () => {
  assert.deepEqual(PATH.split(delimiter), [FIXTURE_DIR, dirname(process.execPath)]);
  const found = PATH.split(delimiter).map((d) => join(d, 'claude')).find((p) => existsSync(p));
  assert.equal(found, join(FIXTURE_DIR, 'claude'));
  accessSync(found, constants.X_OK); // without the exec bit, a real `claude` further along the path could start
  assert.ok(statSync(found).mode & 0o111);
  assert.equal(existsSync(join(dirname(process.execPath), 'claude')), false);
});

test('the script is run from a copy in a temp root, so nothing lands in layers/', () => {
  const w = world();
  assert.equal(existsSync(w.script), true, 'layers/director/.claude/team/director.mjs exists');
  assert.ok(w.script.startsWith(w.top));
  assert.deepEqual(listFiles(join(REAL_ROOT, 'layers/director')).filter((p) => p.startsWith('.director/')), []);
});

for (const bad of ['../x', 'A', 'a b', '-rf', '', 'x'.repeat(64), '-x', 'x_y']) {
  test(`launch refuses the name ${JSON.stringify(bad)}: starts nothing, writes no run record`, () => {
    const w = world();
    worktree(w, 'x');
    const r = run(w, ['launch', bad]);
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /change name/i);
    assert.deepEqual(logLines(w), []);
    assert.equal(existsSync(w.dir), false);
  });
}

test('launch refuses a name that has no worktree', () => {
  const w = world();
  const r = run(w, ['launch', 'nope']);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /worktree/i);
  assert.deepEqual(logLines(w), []);
  assert.equal(existsSync(w.dir), false);
});

test('launch refuses a folder with no .git file', () => {
  const w = world();
  mkdirSync(join(w.root, '.claude/worktrees/plain'));
  const r = run(w, ['launch', 'plain']);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /worktree/i);
  assert.deepEqual(logLines(w), []);
  assert.equal(existsSync(w.dir), false);
});

test('launch refuses a worktree that is a symlink pointing outside the root, even to a folder of the same name', () => {
  const w = world();
  const outside = join(w.top, 'elsewhere', 'x');
  mkdirSync(outside, { recursive: true });
  writeFileSync(join(outside, '.git'), 'gitdir: /nowhere\n');
  symlinkSync(outside, join(w.root, '.claude/worktrees/x'));
  const r = run(w, ['launch', 'x']);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /worktree/i);
  assert.deepEqual(logLines(w), []);
  assert.equal(existsSync(w.dir), false);
});

test('launch refuses worktrees/x linked to worktrees/y', () => {
  const w = world();
  worktree(w, 'y');
  symlinkSync(join(w.root, '.claude/worktrees/y'), join(w.root, '.claude/worktrees/x'));
  const r = run(w, ['launch', 'x']);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /worktree/i);
  assert.deepEqual(logLines(w), []);
  assert.equal(existsSync(w.dir), false);
});

test('launch refuses a worktree that is a symlink pointing outside the root', () => {
  const w = world();
  const outside = join(w.top, 'outside');
  mkdirSync(outside);
  writeFileSync(join(outside, '.git'), 'gitdir: /nowhere\n');
  symlinkSync(outside, join(w.root, '.claude/worktrees/x'));
  const r = run(w, ['launch', 'x']);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /worktree/i);
  assert.deepEqual(logLines(w), []);
  assert.equal(existsSync(w.dir), false);
});

for (const tier of ['gpt', 'Opus', '', '-x', 'sonnet,opus']) {
  test(`launch refuses the tier ${JSON.stringify(tier)}`, () => {
    const w = world();
    worktree(w, 'x');
    const r = run(w, ['launch', 'x', tier]);
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /tier/i);
    assert.deepEqual(logLines(w), []);
    assert.equal(existsSync(w.dir), false);
  });
}

test('launch refuses extra arguments and unknown commands, and there is no end command', async () => {
  const w = world();
  const sess = await launched(w, 'x');
  for (const args of [['launch', 'x', 'opus', 'extra'], ['end', 'x'], ['kill', 'x'], [], ['status', 'x']]) {
    const r = run(w, args);
    assert.notEqual(r.status, 0, args.join(' '));
  }
  assert.equal(alive(sess.pid), true, 'nothing was ended');
  assert.equal(logLines(w).length, 1);
});

test('a valid change starts a lead and reports its session id; no tier means sonnet', async () => {
  const w = world();
  const wt = worktree(w, 'x');
  const r = run(w, ['launch', 'x']);
  assert.equal(r.status, 0, r.stderr);
  const [entry] = await until(() => { const l = logLines(w); return l.length ? l : null; }, 'the stand-in to log');
  const id = r.stdout.match(/[0-9a-f]{8}-[0-9a-f-]{27}/)?.[0];
  assert.match(id, UUID);
  assert.equal(entry.argv[entry.argv.indexOf('--model') + 1], 'sonnet');
  assert.equal(entry.cwd, realpathSync(wt));
  const second = worktree(w, 'y');
  assert.equal(run(w, ['launch', 'y', 'opus']).status, 0);
  await until(() => logLines(w).length === 2, 'second log line');
  const e2 = logLines(w).find((l) => l.cwd === realpathSync(second));
  assert.equal(e2.argv[e2.argv.indexOf('--model') + 1], 'opus');
});

test('a launch passes exactly the fixed argument list, in the worktree, with no shell', async () => {
  const w = world();
  const wt = worktree(w, 'x');
  const s = await launched(w, 'x');
  const [entry] = logLines(w);
  assert.match(s.session, UUID);
  const prompt = entry.argv[1];
  assert.deepEqual(entry.argv, ['-p', prompt, '--model', 'sonnet', '--session-id', s.session, '--max-budget-usd', '15',
    '--output-format', 'json', '--permission-mode', 'dontAsk', '--allowedTools', ALLOW,
    '--disallowedTools', ...DENY, '--add-dir', join(w.root, '.director/status')]);
  assert.equal(typeof prompt, 'string');
  assert.equal(entry.cwd, realpathSync(wt));
  const src = readFileSync(SOURCE, 'utf8');
  assert.match(src, /shell:\s*false/);
  assert.doesNotMatch(src, /shell:\s*true|\bexec(Sync)?\(|execFile|pkill|killall|process\.kill\(-/);
  assert.match(src, /detached:\s*true/);
  assert.match(src, /unref\(\)/);
});

test('the lead outlives the launcher', { skip: !PROC }, async () => {
  const w = world();
  const s = await launched(w, 'x');
  assert.equal(alive(s.pid), true);
  assert.ok(cmdline(s.pid).includes(s.session));
  await sleep(200);
  assert.equal(alive(s.pid), true);
});

test('the first launch records pid and session and writes .director/.gitignore holding *', async () => {
  const w = world();
  const s = await launched(w, 'x');
  assert.equal(readFileSync(join(w.dir, '.gitignore'), 'utf8').trim(), '*');
  const rec = runRec(w, 'x');
  assert.equal(rec.sessions.length, 1);
  assert.match(s.session, UUID);
  assert.ok(Number.isInteger(s.pid) && s.pid > 0);
  assert.equal(s.tier, 'sonnet');
  assert.equal(s.cap, 15);
  assert.ok(Number.isFinite(Date.parse(s.started)));
  assert.equal(readdirSync(join(w.dir, 'results')).some((f) => f.startsWith(s.session)), true);
});

test('launch and status write nothing under <root>/.claude/ outside the worktrees', async () => {
  const w = world();
  await launched(w, 'x');
  status(w);
  const files = listFiles(join(w.root, '.claude')).filter((p) => !p.startsWith('worktrees/'));
  assert.deepEqual(files, ['team/director.mjs']);
});

test('a live change refuses a launch; after it ends a relaunch appends', { skip: !PROC }, async () => {
  const w = world();
  const first = await launched(w, 'x', 'sleep');
  const refused = run(w, ['launch', 'x']);
  assert.notEqual(refused.status, 0);
  assert.match(refused.stderr, /already running/i);
  assert.equal(logLines(w).length, 1);
  assert.equal(runRec(w, 'x').sessions.length, 1);
  process.kill(first.pid, 'SIGTERM');
  await until(() => !alive(first.pid), 'the first stand-in to end');
  const again = run(w, ['launch', 'x']);
  assert.equal(again.status, 0, again.stderr);
  const rec = runRec(w, 'x');
  assert.equal(rec.sessions.length, 2);
  assert.equal(rec.sessions[0].session, first.session);
  assert.notEqual(rec.sessions[1].session, first.session);
});

// status: the states, in decision 6's order

test('status: running, with the change, its step and its state', { skip: !PROC }, async () => {
  const w = world();
  await launched(w, 'x');
  setStatus(w, 'x', { step: 'task group 2', state: 'running' }, 5);
  const row = rowOf(status(w), 'x');
  assert.match(row, /task group 2/);
  assert.match(row, /running/);
  assert.doesNotMatch(row, /stalled|unfinished|archived/);
});

test('status: waiting (process alive) shows what it waits on', { skip: !PROC }, async () => {
  const w = world();
  await launched(w, 'x');
  setStatus(w, 'x', { step: 'design', state: 'waiting', waiting_on: 'owner answer on Q3' }, 5);
  const row = rowOf(status(w), 'x');
  assert.match(row, /waiting/);
  assert.match(row, /owner answer on Q3/);
});

test('status: stalled after more than 60 minutes, running at 59', { skip: !PROC }, async () => {
  const w = world();
  await launched(w, 'x');
  setStatus(w, 'x', { step: 'build' }, 61);
  assert.match(rowOf(status(w), 'x'), /stalled/);
  setStatus(w, 'x', { step: 'build' }, 59);
  assert.doesNotMatch(rowOf(status(w), 'x'), /stalled/);
});

test('status: last moved is the file mtime, or the launch time before a write', { skip: !PROC }, async () => {
  const w = world();
  const s = await launched(w, 'x');
  assert.ok(status(w).includes(s.started), 'launch time before any status write');
  const t = setStatus(w, 'x', { step: 'build' }, 10);
  assert.ok(rowOf(status(w), 'x').includes(t.toISOString()));
});

test('status: a result naming the budget shows unfinished: spend cap, not stalled', { skip: !PROC }, async () => {
  const w = world();
  const gone = await goneSession();
  setRec(w, 'x', [gone]);
  setResult(w, gone.session, result({ subtype: 'error_max_budget_usd', terminal_reason: 'max_budget' }));
  setStatus(w, 'x', { state: 'running' }, 200);
  const row = rowOf(status(w), 'x');
  assert.match(row, /unfinished: spend cap/);
  assert.doesNotMatch(row, /stalled|environment dead/);
  // also while the process is alive and long quiet
  const w2 = world();
  const s = await launched(w2, 'x');
  setResult(w2, s.session, result({ subtype: 'error_max_budget_usd', terminal_reason: 'max_budget' }));
  setStatus(w2, 'x', {}, 200);
  assert.match(rowOf(status(w2), 'x'), /unfinished: spend cap/);
});

test('status: gone and unfinished with a reason shows the reason', { skip: !PROC }, async () => {
  const w = world();
  setRec(w, 'x', [await goneSession()]);
  setStatus(w, 'x', { state: 'unfinished', reason: 'tests would not run twice' });
  const row = rowOf(status(w), 'x');
  assert.match(row, /unfinished/);
  assert.match(row, /tests would not run twice/);
  assert.doesNotMatch(row, /environment dead/);
});

test('status: gone with running, no file or no reason: environment dead', { skip: !PROC }, async () => {
  for (const file of [{ state: 'running' }, null, { state: 'unfinished', reason: '' }]) {
    const w = world();
    setRec(w, 'x', [await goneSession()]);
    if (file) setStatus(w, 'x', file);
    assert.match(rowOf(status(w), 'x'), /unfinished, environment dead/, JSON.stringify(file));
  }
});

test('status: gone while waiting on the owner shows waiting and what it waits on', { skip: !PROC }, async () => {
  const w = world();
  setRec(w, 'x', [await goneSession()]);
  setStatus(w, 'x', { state: 'waiting', waiting_on: 'owner: pick option A or B' });
  const row = rowOf(status(w), 'x');
  assert.match(row, /waiting/);
  assert.match(row, /owner: pick option A or B/);
  assert.doesNotMatch(row, /unfinished|environment dead/);
});

test('status: refusals are counted from permission_denials after a clean exit', { skip: !PROC }, async () => {
  const w = world();
  const g = await goneSession();
  setRec(w, 'x', [g]);
  setResult(w, g.session, result({ permission_denials: [{ tool_name: 'Bash' }, { tool_name: 'Bash' }] }));
  setStatus(w, 'x', { state: 'waiting', waiting_on: 'owner' });
  const row = rowOf(status(w), 'x');
  assert.match(row, /refusals:? 2/);
  assert.match(row, /not clean/);
});

// cost

test('cost: one session shows its cost and tokens', { skip: !PROC }, async () => {
  const w = world();
  const g = await goneSession();
  setRec(w, 'x', [g]);
  setResult(w, g.session, result());
  setStatus(w, 'x', { state: 'waiting', waiting_on: 'owner' });
  const row = rowOf(status(w), 'x');
  assert.match(row, /\$0\.50/);
  assert.match(row, /in 10/);
  assert.match(row, /out 20/);
  assert.match(row, /cache read 30/);
  assert.match(row, /cache write 40/);
});

test('cost: the sum over a capped session and a relaunched session', { skip: !PROC }, async () => {
  const w = world();
  const a = await goneSession(UUIDS[0]);
  const b = await goneSession(UUIDS[1]);
  setRec(w, 'x', [a, b]);
  setResult(w, a.session, result({ subtype: 'error_max_budget_usd', terminal_reason: 'max_budget',
    total_cost_usd: 15.25 }));
  setResult(w, b.session, result({ total_cost_usd: 1.5 }));
  setStatus(w, 'x', { state: 'waiting', waiting_on: 'owner' });
  const row = rowOf(status(w), 'x');
  assert.match(row, /\$16\.75/);
  assert.match(row, /in 20/);
  assert.match(row, /out 40/);
});

test('cost: a session with no result prints its id and the usage command', { skip: !PROC }, async () => {
  const w = world();
  const g = await goneSession();
  setRec(w, 'x', [g]);
  const out = status(w);
  assert.ok(out.includes(g.session));
  assert.ok(out.includes(`node .claude/skills/team-usage/usage.mjs ${g.session}`));
});

// kill check (Linux: the pid's command line is read from /proc)

test('archived with a live stand-in ends it and shows archived, ended', { skip: !PROC }, async () => {
  const w = world();
  const s = await launched(w, 'x');
  setStatus(w, 'x', { state: 'archived' });
  const row = rowOf(status(w), 'x');
  assert.match(row, /archived, ended/);
  await until(() => !alive(s.pid), 'the stand-in to end');
  assert.ok(lastSession(w, 'x').ended, 'ended is recorded');
  assert.match(rowOf(status(w), 'x'), /archived, ended/);
});

test('archived, pid swapped for an unrelated sleep: it stays alive, already ended', { skip: !PROC }, async () => {
  const w = world();
  const c = spawn('sleep', ['60'], { stdio: 'ignore' });
  started.push({ pid: c.pid });
  setRec(w, 'x', [{ ...(await goneSession()), pid: c.pid }]);
  setStatus(w, 'x', { state: 'archived' });
  const out = status(w);
  assert.match(rowOf(out, 'x'), /archived, already ended/);
  assert.match(out, /already ended/);
  await sleep(150);
  assert.equal(alive(c.pid), true);
});

test('archived with a gone pid says already ended and signals nothing', { skip: !PROC }, async () => {
  const w = world();
  setRec(w, 'x', [await goneSession()]);
  setStatus(w, 'x', { state: 'archived' });
  const out = status(w);
  assert.match(rowOf(out, 'x'), /archived, already ended/);
  assert.match(out, /already ended/);
});

test('a second stand-in with another session id is left alive', { skip: !PROC }, async () => {
  const w = world();
  const other = await launched(w, 'y');
  const mine = { ...(await goneSession(UUIDS[2])), pid: other.pid };
  setRec(w, 'x', [mine]);
  worktree(w, 'x');
  setStatus(w, 'x', { state: 'archived' });
  assert.match(rowOf(status(w), 'x'), /archived, already ended/);
  await sleep(150);
  assert.equal(alive(other.pid), true, 'the other session was not ended');
});

test('the uuid present but not after --session-id is left alive', { skip: !PROC }, async () => {
  const w = world();
  const c = fixtureSpawn(w, ['-p', UUIDS[0], '--session-id', UUIDS[1]]);
  await until(() => cmdline(c.pid).includes(UUIDS[1]), 'the stand-in to start');
  setRec(w, 'x', [{ ...(await goneSession(UUIDS[0])), pid: c.pid }]);
  setStatus(w, 'x', { state: 'archived' });
  assert.match(rowOf(status(w), 'x'), /archived, already ended/);
  await sleep(150);
  assert.equal(alive(c.pid), true);
});

test('an unrecorded stand-in is left alive when another is ended', { skip: !PROC }, async () => {
  const w = world();
  const mine = await launched(w, 'x');
  const bystander = fixtureSpawn(w, ['--session-id', UUIDS[2]]);
  await until(() => cmdline(bystander.pid).includes(UUIDS[2]), 'the bystander to start');
  setStatus(w, 'x', { state: 'archived' });
  assert.match(rowOf(status(w), 'x'), /archived, ended/);
  await until(() => !alive(mine.pid), 'the recorded stand-in to end');
  assert.equal(alive(bystander.pid), true);
});

test('with no process table: the exported check ends nothing and says so', async () => {
  const w = world();
  assert.equal(existsSync(w.script), true, 'the script exists');
  const mod = await import(pathToFileURL(w.script).href);
  const s = await launched(w, 'x');
  assert.equal(typeof mod.endSession, 'function');
  const r = mod.endSession(s.pid, s.session, join(w.top, 'no-such-proc'));
  assert.match(r.message, /cannot check this process here; nothing ended/);
  assert.equal(alive(s.pid), true);
  assert.equal(mod.endSession(s.pid, s.session, join(w.top, 'no-such-proc')).ended, false);
});

test('status: control characters and escape sequences in lead-written text are stripped, one line each', async () => {
  const w = world();
  setRec(w, 'x', [await goneSession()]);
  setStatus(w, 'x', { step: 'build\x1b[2J\x07 now\nsecond line', waiting_on: '\x1b[31mowner\x1b[0m\r\nmore',
    state: 'unfinished', reason: 'broke\x1b]0;title\x07 here\nnext' });
  const out = status(w);
  assert.equal(/[\u0000-\u0009\u000b-\u001f\u007f]/.test(out), false, 'no control characters');
  const row = rowOf(out, 'x');
  assert.match(row, /step: build now {2}/);
  assert.match(row, /waiting on: owner {2}/);
  assert.match(row, /unfinished: broke here {2}/);
  assert.doesNotMatch(out, /second line|more|next/);
});

test('launch refuses a recorded session it cannot check, and says how to clear it', async () => {
  const w = world();
  const mod = await import(pathToFileURL(w.script).href);
  setRec(w, 'x', [await goneSession()]);
  const msg = mod.launchRefusal('x', join(w.top, 'no-such-proc'));
  assert.match(msg, /cannot check this process here; nothing started/);
  assert.ok(msg.includes('.director/runs/x.json'), msg);
  assert.match(msg, /remove/);
  assert.equal(mod.launchRefusal('y', join(w.top, 'no-such-proc')), null, 'no record, no refusal');
  assert.equal(logLines(w).length, 0);
});

test('importing the script starts nothing and writes nothing', async () => {
  const w = world();
  await import(pathToFileURL(w.script).href);
  assert.equal(existsSync(w.dir), false);
  assert.deepEqual(logLines(w), []);
});

// the launch prompt

test('the launch prompt: at most 10 lines, names change, session and status path, holds both rules', async () => {
  const w = world();
  const s = await launched(w, 'x');
  const prompt = logLines(w)[0].argv[1];
  assert.ok(prompt.split('\n').length <= 10, `${prompt.split('\n').length} lines`);
  assert.ok(prompt.includes('team-lead'));
  assert.ok(prompt.includes(' x') || prompt.includes('`x`'));
  assert.ok(prompt.includes(s.session));
  assert.ok(prompt.includes(join(w.root, '.director/status/x.json')));
  assert.match(prompt, /\{change, step, waiting_on, state, reason\}/);
  assert.match(prompt, /JSON/);
  for (const state of ['running', 'waiting', 'unfinished', 'archived']) assert.ok(prompt.includes(state), state);
  assert.match(prompt, /archived[^\n]*after the archive merge|after the archive merge[^\n]*archived/);
  assert.match(prompt, /one shell command per call/i);
  assert.match(prompt, /never chain/i);
  assert.match(prompt, /usage/i);
  const bare = prompt.replaceAll(join(w.root, '.director/status/x.json'), '<file>');
  assert.doesNotMatch(bare, /claude/i, 'the status file rule names no tool');
});

test('the allow list: five everyday git rules after rev-parse, no discarding or broad rule', async () => {
  const w = world();
  await launched(w, 'x');
  const argv = logLines(w)[0].argv;
  const allow = argv[argv.indexOf('--allowedTools') + 1];
  assert.ok(allow.includes('Bash(git rev-parse:*) Bash(git checkout -b:*) Bash(git fetch:*) '
    + 'Bash(git pull --ff-only:*) Bash(git mv:*) Bash(git rm:*) '));
  const rules = allow.split(/ (?=Bash\()/);
  for (const bad of ['Bash', 'Bash(git:*)', 'Bash(git checkout:*)', 'Bash(git restore:*)', 'Bash(git rebase:*)',
    'Bash(git stash:*)', 'Bash(git reset:*)', 'Bash(git clean:*)', 'Bash(gh pr merge:*)']) {
    assert.ok(!rules.includes(bad), bad);
  }
  assert.ok(!allow.split(' ').includes('Bash'));
});

test('the deny list: seven rules, one argument each, between --allowedTools and --add-dir', async () => {
  const w = world();
  await launched(w, 'x');
  const argv = logLines(w)[0].argv;
  const i = argv.indexOf('--disallowedTools');
  assert.equal(i, argv.indexOf('--allowedTools') + 2);
  assert.deepEqual(argv.slice(i + 1, i + 1 + DENY.length), DENY);
  assert.equal(argv[i + 1 + DENY.length], '--add-dir');
  assert.ok(DENY.every((r) => !/^Bash\(.*\) Bash\(/.test(r)), 'no element holds a joined pair');
  const src = readFileSync(SOURCE, 'utf8');
  assert.doesNotMatch(src, /DENY\.join\(\s*' '\s*\)/);
});

test('the launch prompt tells the lead a refused command is not a ban on Bash', async () => {
  const w = world();
  await launched(w, 'x');
  const prompt = logLines(w)[0].argv[1];
  assert.ok(prompt.split('\n').length <= 10);
  assert.ok(prompt.includes('A refused command is not a ban on Bash; use Glob or Read to list files.'));
});

test('a lead started by hand writes none: the status rule lives only in the launcher, not in the shared layers', () => {
  for (const layer of ['planning', 'delivery']) {
    for (const p of listFiles(join(REAL_ROOT, 'layers', layer))) {
      assert.doesNotMatch(readFileSync(join(REAL_ROOT, 'layers', layer, p), 'utf8'), /director\/status/, p);
    }
  }
});

// the Director's skill

// 31, not 30: the owner's yes (2026-12-28, amend-line-cap), for the all-branches warning with the launch command whole.
test('the skill: at most 31 lines, holds the launch, status and relaunch rules', () => {
  const text = readFileSync(join(REAL_ROOT, 'layers/director/.claude/skills/team-director/SKILL.md'), 'utf8');
  assert.ok(text.trimEnd().split('\n').length <= 31);
  assert.ok(text.includes('git worktree add .claude/worktrees/<change> -b change/<change>'));
  assert.match(text, /model it names for `team-lead`/);
  assert.match(text, /director\.mjs launch <change> <tier>/);
  assert.match(text, /director\.mjs status/);
  assert.match(text, /project's own Claude Code settings still apply/);
  assert.match(text, /Only on the owner's word|only on the owner's word/);
  assert.match(text, /Never on your own/);
  for (const row of ['running', 'waiting', 'stalled', 'spend cap', 'environment dead', 'archived, ended', 'refusals']) {
    assert.ok(text.includes(row), row);
  }
  assert.match(text, /branch protection/);
  assert.doesNotMatch(text, /director\.mjs end|kill/i, 'the skill ends no process itself');
});

// permission modes (owner decisions 8 and 9): the mode only selects constants

const ALLOW_ALL = 'Read Edit Write Glob Grep Skill Agent Bash';
const MODE_LINES = {
  default: 'Mode default: started with no window; no one answers prompts; only a fixed list of single commands is '
    + 'allowed. Use git switch <branch> to change branch and git switch -c <new> to create one (not git checkout), '
    + 'git fetch to read the remote, git merge to bring main in, and Glob, Read or Grep, not ls, cat or grep.',
  'allow-all': 'Mode allow-all: started with no window; no one answers prompts; any single shell command is allowed '
    + 'except forced and delete pushes.',
  manual: 'Mode manual: the owner watches this terminal and answers permission prompts; wait for the answer, '
    + 'never route around a refusal.',
};
const termLog = (w) => join(w.top, 'terminal.log');
const termLines = (w) => (existsSync(termLog(w))
  ? readFileSync(termLog(w), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const termEnv = (w, term = '') =>
  ({ DIRECTOR_TERMINAL_LOG: termLog(w), ...(term ? { DIRECTOR_TERMINAL_MODE: term } : {}) });
async function launchedIn(w, change, mode, term = '') {
  if (!existsSync(join(w.root, '.claude/worktrees', change))) worktree(w, change);
  const r = run(w, ['launch', change, 'sonnet', mode], 'sleep', termEnv(w, term));
  assert.equal(r.status, 0, r.stderr);
  for (const t of termLines(w)) started.push({ pid: t.pid });
  return { r, wt: join(w.root, '.claude/worktrees', change) };
}

for (const args of [['sonnet', 'bogus'], ['sonnet', ''], ['sonnet', 'default', 'extra'], ['sonnet', 'Manual'],
  ['sonnet', '--permission-mode']]) {
  test(`launch refuses the mode arguments ${JSON.stringify(args)}: nothing started, no run record`, () => {
    const w = world();
    worktree(w, 'x');
    const r = run(w, ['launch', 'x', ...args], 'sleep', termEnv(w));
    assert.notEqual(r.status, 0);
    assert.equal(r.status, 2);
    if (args.length === 2) assert.match(r.stderr, /Not a mode \(default, allow-all, manual\)/);
    assert.deepEqual(logLines(w), []);
    assert.deepEqual(termLines(w), []);
    assert.equal(existsSync(w.dir), false);
  });
}

test('a bad tier is still refused when a mode is given', () => {
  const w = world();
  worktree(w, 'x');
  const r = run(w, ['launch', 'x', 'gpt', 'default']);
  assert.match(r.stderr, /tier/i);
  assert.equal(existsSync(w.dir), false);
});

test('no mode and `default` give today\'s exact list and record mode default', async () => {
  const w = world();
  worktree(w, 'x');
  const s1 = await launched(w, 'x');
  assert.equal(s1.mode, 'default');
  const [e1] = logLines(w);
  const argv = (w, s, p) => ['-p', p, '--model', 'sonnet', '--session-id', s, '--max-budget-usd', '15',
    '--output-format', 'json', '--permission-mode', 'dontAsk', '--allowedTools', ALLOW,
    '--disallowedTools', ...DENY, '--add-dir', join(w.root, '.director/status')];
  assert.deepEqual(e1.argv, argv(w, s1.session, e1.argv[1]));
  const w2 = world();
  const wt2 = worktree(w2, 'x');
  const r = run(w2, ['launch', 'x', 'sonnet', 'default']);
  assert.equal(r.status, 0, r.stderr);
  await until(() => logLines(w2).length > 0, 'the stand-in to log');
  const s2 = lastSession(w2, 'x');
  assert.equal(s2.mode, 'default');
  assert.equal(s2.cap, 15);
  const [e2] = logLines(w2);
  assert.deepEqual(e2.argv, argv(w2, s2.session, e2.argv[1]));
  assert.equal(e2.cwd, realpathSync(wt2));
});

test('allow-all: ALLOW_ALL, the same DENY and dontAsk, the cap and the result file, no permission skip', async () => {
  const w = world();
  worktree(w, 'x');
  const r = run(w, ['launch', 'x', 'opus', 'allow-all']);
  assert.equal(r.status, 0, r.stderr);
  await until(() => logLines(w).length > 0, 'the stand-in to log');
  const s = lastSession(w, 'x');
  assert.equal(s.mode, 'allow-all');
  assert.equal(s.cap, 15);
  const [e] = logLines(w);
  assert.deepEqual(e.argv, ['-p', e.argv[1], '--model', 'opus', '--session-id', s.session, '--max-budget-usd', '15',
    '--output-format', 'json', '--permission-mode', 'dontAsk', '--allowedTools', ALLOW_ALL,
    '--disallowedTools', ...DENY, '--add-dir', join(w.root, '.director/status')]);
  assert.equal(readdirSync(join(w.dir, 'results')).some((f) => f === `${s.session}.json`), true);
  assert.equal(e.argv.some((a) => /bypassPermissions|dangerously-skip-permissions/.test(a)), false);
  assert.doesNotMatch(readFileSync(SOURCE, 'utf8').replace(/\/\/.*$/gm, ''),
    /bypassPermissions|dangerously-skip-permissions/);
});

test('manual: the terminal gets its exact list in the worktree; claude gets no -p, cap or output flag', {
  skip: !PROC }, async () => {
  const w = world();
  const { r, wt } = await launchedIn(w, 'x', 'manual');
  const [t] = termLines(w);
  const real = realpathSync(wt);
  const s = lastSession(w, 'x');
  await until(() => logLines(w).length > 0, 'the claude stand-in to log');
  const prompt = t.argv[t.argv.indexOf('--') + 2];
  assert.deepEqual(t.argv, ['--working-directory', real, '--', 'claude', prompt, '--model', 'sonnet',
    '--session-id', s.session, '--permission-mode', 'manual', '--allowedTools', ALLOW,
    '--disallowedTools', ...DENY, '--add-dir', join(w.root, '.director/status')]);
  assert.equal(t.cwd, real);
  const [c] = logLines(w);
  assert.equal(c.cwd, real, 'the lead starts in its worktree');
  assert.equal(c.argv[0], prompt, 'the prompt is the first argument');
  for (const bad of ['-p', '--print', '--max-budget-usd', '--output-format']) assert.ok(!c.argv.includes(bad), bad);
  assert.equal(s.mode, 'manual');
  assert.equal(s.cap, null);
  assert.ok(Number.isInteger(s.pid) && s.pid !== t.pid, 'the lead\'s pid, not the terminal\'s');
  assert.equal(cmdline(s.pid).includes(s.session), true);
  assert.equal(cmdline(s.pid).includes('--'), false);
  assert.equal(existsSync(join(w.dir, 'results', `${s.session}.json`)), false, 'no result file in manual');
  assert.match(r.stdout, /manual/);
  assert.doesNotMatch(r.stdout, /cap \$/);
});

test('manual with a terminal that stays: the recorded pid is still the claude stand-in\'s', {
  skip: !PROC }, async () => {
  const w = world();
  await launchedIn(w, 'x', 'manual', 'stay');
  const [t] = termLines(w);
  const s = lastSession(w, 'x');
  assert.notEqual(s.pid, t.pid);
  assert.equal(alive(t.pid), true);
  assert.equal(cmdline(s.pid).some((a) => a.includes('fixtures/director/claude')), true);
});

test('manual with no window: pid null, a note, nothing ended', { skip: !PROC, timeout: 30000 }, async () => {
  const w = world();
  await launchedIn(w, 'x', 'manual', 'none');
  const s = lastSession(w, 'x');
  assert.equal(s.pid, null);
  assert.equal(s.mode, 'manual');
  assert.deepEqual(logLines(w), []);
  setStatus(w, 'x', { state: 'running' });
  const out = status(w);
  assert.match(out, /no claude process found for session/);
  assert.ok(out.includes(s.session));
  assert.match(rowOf(out, 'x'), /mode: manual/);
  assert.doesNotMatch(rowOf(out, 'x'), /state: running/);
  assert.equal(lastSession(w, 'x').pid, null);
  setStatus(w, 'x', { state: 'archived' });
  assert.doesNotMatch(status(w), /archived, ended/);
  assert.equal(lastSession(w, 'x').ended, undefined);
});

test('status shows the mode in the row, default for a record with none', async () => {
  const w = world();
  setRec(w, 'x', [await goneSession()]);
  assert.match(rowOf(status(w), 'x'), /mode: default/);
});

test('a manual session with no result says so, marked (manual), with the usage command', {
  skip: !PROC }, async () => {
  const w = world();
  await launchedIn(w, 'x', 'manual');
  const s = lastSession(w, 'x');
  const out = status(w);
  assert.match(out, /\(manual\)/);
  assert.ok(out.includes(`node .claude/skills/team-usage/usage.mjs ${s.session}`));
});

for (const mode of ['default', 'allow-all', 'manual']) {
  test(`the prompt in ${mode}: at most 10 lines, line 2 is the mode's constant, every existing rule holds`,
    { skip: mode === 'manual' && !PROC }, async () => {
    const w = world();
    await launchedIn(w, 'x', mode);
    await until(() => logLines(w).length > 0, 'the stand-in to log');
    const s = lastSession(w, 'x');
    const argv = logLines(w)[0].argv;
    const prompt = argv[mode === 'manual' ? 0 : 1];
    const lines = prompt.split('\n');
    assert.ok(lines.length <= 10, `${lines.length} lines`);
    assert.equal(lines[0], 'You are team-lead for the change `x`. Run the change from where its notes stand.');
    assert.equal(lines[1], MODE_LINES[mode]);
    assert.ok(prompt.includes(s.session));
    assert.ok(prompt.includes(join(w.root, '.director/status/x.json')));
    assert.match(prompt, /\{change, step, waiting_on, state, reason\}/);
    for (const st of ['running', 'waiting', 'unfinished', 'archived']) assert.ok(prompt.includes(st), st);
    assert.match(prompt, /after the archive merge/);
    assert.match(prompt, /one shell command per call/i);
    assert.match(prompt, /never chain/i);
    assert.match(prompt, /usage/i);
    assert.ok(prompt.includes('A refused command is not a ban on Bash; use Glob or Read to list files.'));
    assert.equal(prompt.includes('git switch'), mode === 'default');
    assert.equal(prompt.includes('no one answers prompts'), mode !== 'manual');
    const bare = prompt.replaceAll(join(w.root, '.director/status/x.json'), '<file>');
    assert.doesNotMatch(bare, /claude/i);
  });
}

const FS_ID = '44444444-4444-4444-8444-444444444444';
const FS_OTHER = '55555555-5555-4555-8555-555555555555';
test('findSession: one match gives its pid; two matches, none or no proc folder give null', {
  skip: !PROC }, async () => {
  const w = world();
  const mod = await import(pathToFileURL(w.script).href);
  assert.equal(typeof mod.findSession, 'function');
  assert.equal(mod.findSession(FS_ID, join(w.top, 'no-such-proc')), null);
  assert.equal(mod.findSession(FS_ID), null);
  const a = fixtureSpawn(w, ['x', '--session-id', FS_ID]);
  await until(() => cmdline(a.pid).includes(FS_ID), 'the first stand-in');
  assert.equal(mod.findSession(FS_ID), a.pid);
  const t = fixtureSpawn(w, ['--', '--session-id', FS_ID]); // a `--` before the id: the terminal client
  await until(() => cmdline(t.pid).includes(FS_ID), 'the terminal-like stand-in');
  assert.equal(mod.findSession(FS_ID), a.pid, 'a `--` before --session-id is left out');
  const b = fixtureSpawn(w, ['--session-id', FS_ID]);
  await until(() => cmdline(b.pid).includes(FS_ID), 'the second stand-in');
  assert.equal(mod.findSession(FS_ID), null, 'two matches are not guessed');
  assert.equal(mod.findSession(FS_OTHER), null);
  for (const c of [a, t, b]) process.kill(c.pid, 'SIGTERM'); // later tests must not see this session id
  await until(() => ![a, t, b].some((c) => alive(c.pid)), 'the stand-ins to end');
});

test('manual kill check: archived ends the found lead through checkPid; a staying terminal is left alive', {
  skip: !PROC }, async () => {
  const w = world();
  await launchedIn(w, 'x', 'manual', 'stay');
  const s = lastSession(w, 'x');
  const [t] = termLines(w);
  setStatus(w, 'x', { state: 'archived' });
  assert.match(rowOf(status(w), 'x'), /archived, ended/);
  await until(() => !alive(s.pid), 'the lead stand-in to end');
  assert.equal(alive(t.pid), true, 'the terminal stand-in is not ended');
  assert.ok(lastSession(w, 'x').ended);
});

const M_ID1 = '66666666-6666-4666-8666-666666666666';
const M_ID2 = '77777777-7777-4777-8777-777777777777';
test('manual: a null pid is resolved by status and written back', { skip: !PROC }, async () => {
  const w = world();
  worktree(w, 'x');
  const c = fixtureSpawn(w, ['x', '--session-id', M_ID1]);
  await until(() => cmdline(c.pid).includes(M_ID1), 'the stand-in to start');
  setRec(w, 'x', [{ session: M_ID1, pid: null, tier: 'sonnet', mode: 'manual', cap: null,
    started: new Date().toISOString() }]);
  setStatus(w, 'x', { state: 'running', step: 'build' }, 5);
  const row = rowOf(status(w), 'x');
  assert.match(row, /state: running/);
  assert.equal(lastSession(w, 'x').pid, c.pid);
});

test('a live manual session refuses a launch, found by its session id', { skip: !PROC }, async () => {
  const w = world();
  worktree(w, 'x');
  const c = fixtureSpawn(w, ['x', '--session-id', M_ID2]);
  await until(() => cmdline(c.pid).includes(M_ID2), 'the stand-in to start');
  setRec(w, 'x', [{ session: M_ID2, pid: null, tier: 'sonnet', mode: 'manual', cap: null,
    started: new Date().toISOString() }]);
  const r = run(w, ['launch', 'x', 'sonnet', 'allow-all']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /already running/i);
  assert.equal(logLines(w).length, 1, 'only the stand-in the test started');
});

test('the source starts only claude and gnome-terminal, both with shell: false', () => {
  const src = readFileSync(SOURCE, 'utf8');
  assert.equal((src.match(/spawn\(/g) ?? []).length, 2);
  assert.match(src, /spawn\('claude'/);
  assert.match(src, /spawn\('gnome-terminal'/);
  assert.equal((src.match(/shell:\s*false/g) ?? []).length, 2);
  assert.doesNotMatch(src, /x-terminal-emulator/);
});

test('the skill names the mode input, the three modes, "no cap" and the allow-all trust', () => {
  const text = readFileSync(join(REAL_ROOT, 'layers/director/.claude/skills/team-director/SKILL.md'), 'utf8');
  assert.ok(text.trimEnd().split('\n').length <= 31);
  assert.match(text, /director\.mjs launch <change> <tier> <mode>/);
  for (const m of ['`default`', '`allow-all`', '`manual`']) assert.ok(text.includes(m), m);
  assert.match(text, /no cap/);
  const flat = text.replace(/\s+/g, ' ');
  assert.match(flat, /allow-all[^)]*trusts the lead with every shell command, the owner's `gh` token included/);
  assert.ok(text.split('\n').slice(4).every((l) => l.length <= 120), 'lines after the front matter');
});
