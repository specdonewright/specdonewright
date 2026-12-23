// The Director's launcher. Starts a team-lead for one change with no window, and shows where every change stands.
//   director.mjs launch <change> [<tier>]   start a lead in .claude/worktrees/<change> (tier: haiku, sonnet, opus)
//   director.mjs status                     one row per change; ends a lead whose change is archived
// Inputs: a change name that matches a fixed pattern and names a worktree, a tier from a fixed list, and a session
// id it generates itself. It starts `claude` with no shell and fixed arguments. It ends a process only by its
// recorded pid, after checking that the pid's command line still holds `--session-id <recorded id>`.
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
const TIERS = ['haiku', 'sonnet', 'opus'];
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
const DENY = ['Bash(git push --force:*)', 'Bash(git push -f:*)', 'Bash(git push --delete:*)',
  'Bash(git push * --force*)', 'Bash(git push * -f*)', 'Bash(git push * +*)', 'Bash(git push * --delete*)'];
const USAGE = 'node .claude/skills/team-usage/usage.mjs';

const prompt = (change, session, statusFile) => [
  `You are team-lead for the change \`${change}\`, started with no window: no one answers prompts.`,
  'Run the change from where its notes stand.',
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

const paths = () => {
  const r = root();
  const d = join(r, '.director');
  return { root: r, dir: d, runs: join(d, 'runs'), results: join(d, 'results'), status: join(d, 'status'),
    worktrees: join(r, '.claude', 'worktrees') };
};
const sessionsOf = (change) => {
  const rec = readJson(join(paths().runs, `${change}.json`));
  const list = rec && Array.isArray(rec.sessions) ? rec.sessions : [];
  return list.filter((s) => s && Number.isInteger(s.pid) && UUID.test(s.session));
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
  for (const s of sessionsOf(change)) {
    const c = checkPid(s.pid, s.session, proc);
    if (c === 'ours') return `${change} is already running (session ${s.session}). Nothing was started.`;
    if (c === 'no-proc') {
      return 'cannot check this process here; nothing started. Once you have checked that the old lead is gone, '
        + `remove .director/runs/${change}.json (its cost history goes with it) and launch again.`;
    }
  }
  return null;
}

async function launch(args) {
  if (args.length < 1 || args.length > 2) fail('Usage: director.mjs launch <change> [haiku|sonnet|opus]', 2);
  const [change, tier = 'sonnet'] = args;
  const cwd = checkWorktree(change);
  if (!TIERS.includes(tier)) fail(`Not a tier (${TIERS.join(', ')}): ${JSON.stringify(tier)}. Nothing was started.`, 2);
  const p = paths();
  const refusal = launchRefusal(change);
  if (refusal) fail(refusal, 2);
  const session = randomUUID();
  const statusFile = join(p.status, `${change}.json`);
  for (const d of [p.runs, p.results, p.status]) mkdirSync(d, { recursive: true });
  writeFileSync(join(p.dir, '.gitignore'), '*\n');
  const out = openSync(join(p.results, `${session}.json`), 'w');
  const err = openSync(join(p.results, `${session}.err`), 'w');
  const argv = ['-p', prompt(change, session, statusFile), '--model', tier, '--session-id', session,
    '--max-budget-usd', String(CAP), '--output-format', 'json', '--permission-mode', 'dontAsk',
    '--allowedTools', ALLOW, '--disallowedTools', ...DENY, '--add-dir', p.status];
  const child = spawn('claude', argv, { cwd, shell: false, detached: true, stdio: ['ignore', out, err] });
  const spawned = await new Promise((done) => { child.once('spawn', () => done(null)); child.once('error', done); });
  closeSync(out); closeSync(err);
  if (spawned) fail(`Could not start claude: ${spawned.code ?? spawned.message}. No run was recorded.`);
  child.unref();
  const rec = readJson(join(p.runs, `${change}.json`)) ?? { change, sessions: [] };
  const sessions = Array.isArray(rec.sessions) ? rec.sessions : [];
  sessions.push({ session, pid: child.pid, tier, cap: CAP, started: new Date().toISOString() });
  writeFileSync(join(p.runs, `${change}.json`), `${JSON.stringify({ change, sessions }, null, 2)}\n`);
  console.log(`Started ${change} on ${tier}: session ${session}, pid ${child.pid}, cap $${CAP}.`);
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
  const check = checkPid(last.pid, last.session);
  const live = check === 'ours';
  if (lastResult && isCap(lastResult)) state = 'unfinished: spend cap';
  else if (stateOf === 'archived') {
    if (last.ended) state = 'archived, ended';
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
      notes.push(`${change}: session ${s.session} has no result yet; in the worktree run: ${USAGE} ${s.session}`);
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
    `last moved: ${moved.toISOString()}`, `state: ${state}`, `cost: ${usd(cost)} (${tokens})`];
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
  else fail('Usage: director.mjs launch <change> [haiku|sonnet|opus] | status', 2);
}
