// The Director's launcher. Starts a team-lead for one change, and shows where every change stands.
//   director.mjs launch <change> [<tier> [<mode>]]  start a lead in .claude/worktrees/<change>
//                                         (tier: haiku, sonnet, opus; mode: default, allow-all, manual)
//   director.mjs status                     one row per change; ends a lead whose change is archived
// Inputs: a change name that matches a fixed pattern and names a worktree, a tier and a mode from fixed lists, and a
// session id it generates itself. The mode only picks constants (allow string, prompt line, program). It starts
// `claude` (or, in `manual`, `gnome-terminal` running that `claude`) with no shell and fixed arguments. It ends a
// process only by its recorded pid, after checking that the pid's command line still holds
// `--session-id <recorded id>`. In `manual` the pid is found by that session id among the user's own processes.
// Data goes in <root>/.director/, not under .claude/ (Claude Code refuses writes there):
// runs/<change>.json, results/<session>.{json,err}, status/<change>.json.
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, realpathSync, statSync,
  writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const CAP = 15; // USD per launch: stops a runaway, is not a budget
const STALL = 60; // minutes without a status write while the process is alive
const FIND_WAIT = 10; // seconds `manual` waits for its claude process to appear
const TIERS = ['haiku', 'sonnet', 'opus'];
const MODES = ['default', 'allow-all', 'manual'];
const NAME = /^[a-z0-9][a-z0-9-]{0,62}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ALLOW = ['Read', 'Edit', 'Write', 'Glob', 'Grep', 'Skill', 'Agent', 'Bash(git status:*)', 'Bash(git diff:*)',
  'Bash(git log:*)', 'Bash(git show:*)', 'Bash(git add:*)', 'Bash(git commit:*)', 'Bash(git switch:*)',
  'Bash(git branch:*)', 'Bash(git merge:*)', 'Bash(git push:*)', 'Bash(git worktree:*)',
  'Bash(git rev-parse:*)', 'Bash(git checkout -b:*)', 'Bash(git fetch:*)', 'Bash(git pull --ff-only:*)',
  'Bash(git mv:*)', 'Bash(git rm:*)', 'Bash(gh pr create:*)', 'Bash(gh pr view:*)', 'Bash(gh pr checks:*)',
  'Bash(npm test:*)',
  'Bash(npm run team:check:*)', 'Bash(npm run team:gate:*)', 'Bash(openspec:*)',
  'Bash(node .claude/skills/team-usage/usage.mjs:*)'].join(' ');
const ALLOW_ALL = 'Read Edit Write Glob Grep Skill Agent Bash';
const DENY = ['Bash(git push --force:*)', 'Bash(git push -f:*)', 'Bash(git push --delete:*)',
  'Bash(git push * --force*)', 'Bash(git push * -f*)', 'Bash(git push * +*)', 'Bash(git push * --delete*)'];
const USAGE = 'node .claude/skills/team-usage/usage.mjs';

const MODE_LINE = {
  default: 'Mode default: started with no window; no one answers prompts; only a fixed list of single commands is '
    + 'allowed. Use git switch <branch> to change branch and git switch -c <new> to create one (not git checkout), '
    + 'git fetch to read the remote, git merge to bring main in, and Glob, Read or Grep, not ls, cat or grep.',
  'allow-all': 'Mode allow-all: started with no window; no one answers prompts; any single shell command is allowed '
    + 'except forced and delete pushes.',
  manual: 'Mode manual: the owner watches this terminal and answers permission prompts; wait for the answer, '
    + 'never route around a refusal.',
};

const prompt = (change, session, statusFile, mode) => [
  `You are team-lead for the change \`${change}\`. Run the change from where its notes stand.`,
  MODE_LINE[mode],
  `Your session id is ${session}; use it for the usage record at archive.`,
  'Run one shell command per call, never chained (no &&, ;, |). '
    + 'A refused command is not a ban on Bash; use Glob or Read to list files.',
  `Rewrite ${statusFile} as plain JSON {change, step, waiting_on, state, reason} at each phase-flow step, each task`,
  'group and each stop. state is one of:',
  'running; waiting (an escalation or checkpoint: write the notes as the process says, then this file, then end);',
  'unfinished (with the reason, as Honest results says);',
  'archived (only after the archive merge has happened, never before).',
  'Write the file before you stop, whatever the reason.',
].join('\n');

const fail = (msg, code = 1) => { console.error(msg); process.exit(code); };
const readJson = (p) => {
  try {
    const v = JSON.parse(readFileSync(p, 'utf8'));
    return v && typeof v === 'object' ? v : null;
  } catch { return null; }
};
const root = () => resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
// Text from a lead-written file, shown on one line: first line only, escape sequences and control characters gone.
const oneLine = (v) => (typeof v === 'string'
  ? v.split(/[\r\n\u2028\u2029]/)[0].replace(/\u001b\][^\u0007\u001b]*(\u0007|\u001b\\)?/g, '')
    .replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, '').replace(/\u001b[^[]?/g, '')
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, '').trim().slice(0, 200)
  : '');
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

// The pid-session check. Reads <proc>/<pid>/cmdline; the process is the recorded one only if its arguments hold
// `--session-id` followed by the recorded id. Returns 'ours', 'not-ours' (gone, other, or unreadable) or 'no-proc'.
export function checkPid(pid, session, proc = '/proc') {
  if (!Number.isInteger(pid) || pid <= 0 || !UUID.test(session)) return 'not-ours';
  if (!existsSync(join(proc, 'self'))) return 'no-proc';
  let args;
  try { args = readFileSync(join(proc, String(pid), 'cmdline'), 'utf8').split('\0'); } catch { return 'not-ours'; }
  const i = args.indexOf('--session-id');
  return i >= 0 && args[i + 1] === session ? 'ours' : 'not-ours';
}

// Ends the recorded process only if checkPid says it is ours. By pid alone; never by name or pattern.
export function endSession(pid, session, proc = '/proc') {
  const c = checkPid(pid, session, proc);
  if (c === 'no-proc') return { ended: false, message: 'cannot check this process here; nothing ended' };
  if (c !== 'ours') return { ended: false, message: 'already ended' };
  try { process.kill(pid, 'SIGTERM'); } catch { return { ended: false, message: 'already ended' }; }
  return { ended: true, message: 'ended' };
}

// The pid of the one `claude` process of a session, found by its exact id: the user's own processes only, the
// arguments hold `--session-id <id>` and no `--` comes before it (that leaves out the gnome-terminal client).
// Exactly one match gives its pid; none, several or no process table give null. It only finds a candidate: a
// recorded pid still goes through checkPid before anything is ended.
export function findSession(session, proc = '/proc') {
  if (!UUID.test(session) || !existsSync(join(proc, 'self'))) return null;
  const uid = typeof process.getuid === 'function' ? process.getuid() : null;
  let names;
  try { names = readdirSync(proc); } catch { return null; }
  const found = [];
  for (const n of names) {
    if (!/^[0-9]+$/.test(n)) continue;
    try {
      if (uid !== null && statSync(join(proc, n)).uid !== uid) continue;
      const args = readFileSync(join(proc, n, 'cmdline'), 'utf8').split('\0');
      const i = args.indexOf('--session-id');
      if (i >= 0 && args[i + 1] === session && !args.slice(0, i).includes('--')) found.push(Number(n));
    } catch { /* gone or unreadable */ }
  }
  return found.length === 1 ? found[0] : null;
}

const paths = () => {
  const r = root();
  const d = join(r, '.director');
  return { root: r, dir: d, runs: join(d, 'runs'), results: join(d, 'results'), status: join(d, 'status'),
    worktrees: join(r, '.claude', 'worktrees') };
};
const modeOf = (s) => (MODES.includes(s?.mode) ? s.mode : 'default');
// The change's recorded sessions. A `manual` record whose pid is still null is looked up again by its session id;
// a pid found is written back to the record (one write, like `ended`).
const sessionsOf = (change, proc = '/proc') => {
  const file = join(paths().runs, `${change}.json`);
  const rec = readJson(file);
  const list = rec && Array.isArray(rec.sessions) ? rec.sessions : [];
  let wrote = false;
  const resolved = list.map((s) => {
    if (!s || s.mode !== 'manual' || s.pid !== null || !UUID.test(s.session)) return s;
    const pid = findSession(s.session, proc);
    if (pid === null) return s;
    wrote = true;
    return { ...s, pid };
  });
  if (wrote) writeFileSync(file, `${JSON.stringify({ change, sessions: resolved }, null, 2)}\n`);
  return resolved.filter((s) => s && UUID.test(s.session)
    && (Number.isInteger(s.pid) || (modeOf(s) === 'manual' && s.pid === null)));
};

function checkWorktree(change) {
  const p = paths();
  if (!NAME.test(change)) {
    fail(`Not a change name (lowercase letters, digits, hyphens; at most 63): ${JSON.stringify(change)}. `
      + 'Nothing was started.', 2);
  }
  let real;
  try {
    const base = realpathSync(p.worktrees);
    real = realpathSync(join(p.worktrees, change));
    if (dirname(real) !== base || !statSync(real).isDirectory()) real = null;
  } catch { real = null; }
  const marker = real && join(real, '.git');
  if (!real || basename(real) !== change || !existsSync(marker) || !statSync(marker).isFile()) {
    fail(`No worktree for ${change} directly under .claude/worktrees/. Nothing was started.`, 2);
  }
  return real;
}

// The reason a launch must not go ahead (a recorded session is live, or cannot be checked), or null.
export function launchRefusal(change, proc = '/proc') {
  for (const s of sessionsOf(change, proc)) {
    const c = s.pid === null && !existsSync(join(proc, 'self')) ? 'no-proc' : checkPid(s.pid, s.session, proc);
    if (c === 'ours') return `${change} is already running (session ${s.session}). Nothing was started.`;
    if (c === 'no-proc') {
      return 'cannot check this process here; nothing started. Once you have checked that the old lead is gone, '
        + `remove .director/runs/${change}.json (its cost history goes with it) and launch again.`;
    }
  }
  return null;
}

async function launch(args) {
  if (args.length < 1 || args.length > 3) {
    fail('Usage: director.mjs launch <change> [haiku|sonnet|opus [default|allow-all|manual]]', 2);
  }
  const [change, tier = 'sonnet', mode = 'default'] = args;
  const cwd = checkWorktree(change);
  if (!TIERS.includes(tier)) fail(`Not a tier (${TIERS.join(', ')}): ${JSON.stringify(tier)}. Nothing was started.`, 2);
  if (!MODES.includes(mode)) fail(`Not a mode (${MODES.join(', ')}): ${JSON.stringify(mode)}. Nothing was started.`, 2);
  const p = paths();
  const refusal = launchRefusal(change);
  if (refusal) fail(refusal, 2);
  const session = randomUUID();
  const statusFile = join(p.status, `${change}.json`);
  for (const d of [p.runs, p.results, p.status]) mkdirSync(d, { recursive: true });
  writeFileSync(join(p.dir, '.gitignore'), '*\n');
  const manual = mode === 'manual';
  const text = prompt(change, session, statusFile, mode);
  const out = manual ? null : openSync(join(p.results, `${session}.json`), 'w');
  const err = openSync(join(p.results, `${session}.err`), 'w');
  const tail = ['--model', tier, '--session-id', session];
  const rules = ['--disallowedTools', ...DENY, '--add-dir', p.status];
  const [program, argv, stdio] = manual
    ? ['gnome-terminal', ['--working-directory', cwd, '--', 'claude', text, ...tail, '--permission-mode', 'manual',
      '--allowedTools', ALLOW, ...rules], ['ignore', 'ignore', err]]
    : ['claude', ['-p', text, ...tail, '--max-budget-usd', String(CAP), '--output-format', 'json',
      '--permission-mode', 'dontAsk', '--allowedTools', mode === 'allow-all' ? ALLOW_ALL : ALLOW, ...rules],
    ['ignore', out, err]];
  const child = program === 'claude'
    ? spawn('claude', argv, { cwd, shell: false, detached: true, stdio })
    : spawn('gnome-terminal', argv, { cwd, shell: false, detached: true, stdio });
  const spawned = await new Promise((done) => { child.once('spawn', () => done(null)); child.once('error', done); });
  if (out !== null) closeSync(out);
  closeSync(err);
  if (spawned) fail(`Could not start ${program}: ${spawned.code ?? spawned.message}. No run was recorded.`);
  child.unref();
  let pid = child.pid;
  if (manual) {
    pid = findSession(session);
    for (let end = Date.now() + FIND_WAIT * 1000; pid === null && Date.now() < end && existsSync('/proc/self');) {
      await delay(500);
      pid = findSession(session);
    }
  }
  const rec = readJson(join(p.runs, `${change}.json`)) ?? { change, sessions: [] };
  const sessions = Array.isArray(rec.sessions) ? rec.sessions : [];
  sessions.push({ session, pid, tier, mode, cap: manual ? null : CAP, started: new Date().toISOString() });
  writeFileSync(join(p.runs, `${change}.json`), `${JSON.stringify({ change, sessions }, null, 2)}\n`);
  if (!manual) console.log(`Started ${change} on ${tier} (${mode}): session ${session}, pid ${pid}, cap $${CAP}.`);
  else if (pid !== null) console.log(`Started ${change} on ${tier} (manual, no cap): session ${session}, pid ${pid}.`);
  else {
    console.log(`Started ${change} on ${tier} (manual, no cap): session ${session}. No claude process found yet; `
      + 'status will look again.');
  }
}

const isCap = (r) => /budget/i.test(`${r.terminal_reason ?? ''} ${r.subtype ?? ''}`);
const usd = (v) => `$${v.toFixed(2)}`;

function row(change) {
  const p = paths();
  const sessions = sessionsOf(change);
  const last = sessions.at(-1);
  const st = readJson(join(p.status, `${change}.json`));
  const stat = st && statSync(join(p.status, `${change}.json`));
  const results = sessions.map((s) => ({ s, r: readJson(join(p.results, `${s.session}.json`)) }));
  const moved = stat ? stat.mtime : new Date(last.started);
  const lastResult = results.at(-1).r;
  const notes = [];
  let state;
  const stateOf = typeof st?.state === 'string' ? st.state : '';
  const unknown = last.pid === null;
  const live = !unknown && checkPid(last.pid, last.session) === 'ours';
  if (unknown) {
    notes.push(`${change}: manual: no claude process found for session ${last.session} (none, or more than one)`);
  }
  if (lastResult && isCap(lastResult)) state = 'unfinished: spend cap';
  else if (stateOf === 'archived') {
    if (last.ended) state = 'archived, ended';
    else if (unknown) state = 'archived, not checked';
    else {
      const e = endSession(last.pid, last.session);
      notes.push(`${change}: ${e.message}`);
      if (e.ended) {
        const marked = sessions.map((s) => (s === last ? { ...s, ended: new Date().toISOString() } : s));
        writeFileSync(join(p.runs, `${change}.json`), `${JSON.stringify({ change, sessions: marked }, null, 2)}\n`);
      }
      if (e.ended) state = 'archived, ended';
      else state = e.message === 'already ended' ? 'archived, already ended' : 'archived, not checked';
    }
  } else if (live && Date.now() - moved.getTime() > STALL * 60000) state = 'stalled';
  else if (live) state = stateOf === 'waiting' ? 'waiting' : 'running';
  else if (stateOf === 'waiting') state = 'waiting';
  else if (stateOf === 'unfinished' && oneLine(st.reason)) {
    state = `unfinished: ${oneLine(st.reason)}`;
  }
  else state = 'unfinished, environment dead';

  const tok = { input_tokens: 0, output_tokens: 0, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 };
  let cost = 0, denials = 0;
  for (const { s, r } of results) {
    if (!r) {
      const what = modeOf(s) === 'manual' ? '(manual) has no result file' : 'has no result yet';
      notes.push(`${change}: session ${s.session} ${what}; in the worktree run: ${USAGE} ${s.session}`);
      continue;
    }
    cost += num(r.total_cost_usd);
    for (const k of Object.keys(tok)) tok[k] += num(r.usage?.[k]);
    denials += Array.isArray(r.permission_denials) ? r.permission_denials.length : 0;
  }
  const waiting = oneLine(st?.waiting_on);
  const tokens = `in ${tok.input_tokens}, out ${tok.output_tokens}, cache read ${tok.cache_read_input_tokens}, `
    + `cache write ${tok.cache_creation_input_tokens}`;
  const parts = [`${change}`, `step: ${oneLine(st?.step) || '-'}`, `waiting on: ${waiting || '-'}`,
    `last moved: ${moved.toISOString()}`, `state: ${state}`, `mode: ${modeOf(last)}`, `cost: ${usd(cost)} (${tokens})`];
  if (denials) parts.push(`refusals: ${denials} (not clean)`);
  return [parts.join('  '), ...notes];
}

function status(args) {
  if (args.length) fail('Usage: director.mjs status', 2);
  const p = paths();
  const files = existsSync(p.runs) ? readdirSync(p.runs) : [];
  const changes = files.filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
  const lines = changes.filter((c) => NAME.test(c) && sessionsOf(c).length).sort().flatMap(row);
  console.log(lines.length ? lines.join('\n') : 'No changes launched yet.');
}

// Runs only when this file is the entry point, so a test can import the checks.
let entry = false;
try {
  entry = Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
} catch { /* not the entry */ }
if (entry) {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === 'launch') await launch(rest);
  else if (cmd === 'status') status(rest);
  else fail('Usage: director.mjs launch <change> [haiku|sonnet|opus [default|allow-all|manual]] | status', 2);
}
