#!/usr/bin/env node
// Installs layers of the specdonewright core into an OpenSpec project, pinned to one version. No dependencies.
//
//   npx github:<owner>/specdonewright#v0.5.0 install --layers planning[,delivery[,director]]
//                                                                  (from the project's folder)
//   node <clone>/scripts/install.mjs install --layers planning,delivery --target <project> --ref v0.5.0 [--force]
//
// The developer form (--ref) reads every file from that tag of the clone with git ls-tree and git show, so later or
// uncommitted work is never installed. The npx form copies from the fetched package and reads its commit from npm's
// .package-lock.json beside it, falling back to git ls-remote.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmdirSync, statSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseVersion, satisfies } from './semver.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST = '.claude/team/manifest.json';
const LAYER_ORDER = ['planning', 'delivery', 'director'];
const OPENSPEC_PACKAGE = '@fission-ai/openspec';
const DEFAULT_PROFILE = 'docs/team-profile.md';

// Hashes are over LF text, so a CRLF checkout matches. The same rule is in .claude/team/check.mjs.
export const sha256 = (buffer) =>
  createHash('sha256').update(Buffer.from(buffer).toString('utf8').replace(/\r\n/g, '\n')).digest('hex');

class Stop extends Error {}

function git(cwd, args, options = {}) {
  return execFileSync('git', args, {
    cwd, maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }, ...options,
  });
}

// ---- arguments ----

const USAGE = `Usage: specdonewright install --layers planning[,delivery[,director]] [--target <project>]
                           [--ref <tag>] [--force]
  --ref    developer form: read the files from that tag of the specdonewright clone this script is in
  --force  continue even when installed core files were edited`;

export function parseArgs(argv) {
  const args = { command: null, layers: null, target: process.cwd(), ref: null, force: false };
  const rest = [...argv];
  const take = (name) => {
    const value = rest.shift();
    if (value === undefined || value.startsWith('--')) throw new Stop(`${name} needs a value.`);
    return value;
  };
  while (rest.length > 0) {
    const arg = rest.shift();
    if (arg === 'install' && args.command === null) args.command = 'install';
    else if (arg === '--layers') args.layers = take(arg).split(',').map((s) => s.trim()).filter(Boolean);
    else if (arg === '--target') args.target = resolve(take(arg));
    else if (arg === '--ref') args.ref = take(arg);
    else if (arg === '--force') args.force = true;
    else throw new Stop(`Unknown argument: ${arg}\n${USAGE}`);
  }
  if (args.command !== 'install') throw new Stop(USAGE);
  if (!args.layers || args.layers.length === 0) throw new Stop(`--layers is required.\n${USAGE}`);
  for (const l of args.layers) {
    if (!LAYER_ORDER.includes(l)) throw new Stop(`Unknown layer "${l}". The layers are: ${LAYER_ORDER.join(', ')}.`);
  }
  args.layers = LAYER_ORDER.filter((l) => args.layers.includes(l));
  if (args.layers.includes('director') && !args.layers.includes('delivery')) {
    throw new Stop('The director layer requires the delivery layer. ' +
      'Install them together: --layers planning,delivery,director');
  }
  if (args.layers.includes('delivery') && !args.layers.includes('planning')) {
    throw new Stop('The delivery layer requires the planning layer. Install both: --layers planning,delivery');
  }
  if (args.ref !== null && args.ref.startsWith('-')) throw new Stop(`Bad --ref: ${args.ref}`);
  return args;
}

// ---- where the files come from ----

function repositoryUrl(repository) {
  let url = typeof repository === 'string' ? repository : repository?.url;
  if (!url) return null;
  url = url.replace(/^git\+/, '');
  const hub = /^github:(.+)$/.exec(url);
  if (hub) url = `https://github.com/${hub[1]}.git`;
  return url;
}

// npm records the exact commit it fetched in the node_modules folder that holds this package (the npx cache folder).
function lockedCommit() {
  try {
    const lock = JSON.parse(readFileSync(join(ROOT, '..', '.package-lock.json'), 'utf8'));
    const resolved = lock.packages?.['node_modules/specdonewright']?.resolved;
    return typeof resolved === 'string' ? (/#([0-9a-f]{40})$/i.exec(resolved)?.[1] ?? null) : null;
  } catch {
    return null;
  }
}

function remoteCommit(packageJson) {
  const url = repositoryUrl(packageJson.repository);
  const tag = `v${packageJson.version}`;
  if (!url) return null;
  try {
    const out = git(ROOT, ['ls-remote', url, `refs/tags/${tag}`, `refs/tags/${tag}^{}`], { timeout: 30000 }).toString();
    const lines = out.split('\n').map((l) => l.split('\t')).filter((p) => p.length === 2);
    const peeled = lines.find(([, ref]) => ref.endsWith('^{}'));
    return (peeled ?? lines[0])?.[0] ?? null;
  } catch {
    return null;
  }
}

function walkFiles(dir, base = dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walkFiles(full, base, out);
    else out.push(full.slice(base.length + 1).split(sep).join('/'));
  }
  return out;
}

function openSource(ref) {
  if (ref !== null) {
    try {
      git(ROOT, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`]);
    } catch {
      throw new Stop(`--ref ${ref} is not a tag or commit in ${ROOT}.`);
    }
    const show = (path) => git(ROOT, ['show', `${ref}:${path}`]);
    const packageJson = JSON.parse(show('package.json').toString('utf8'));
    return {
      packageJson,
      commit: () => git(ROOT, ['rev-parse', `${ref}^{commit}`]).toString().trim(),
      list: (layer) =>
        git(ROOT, ['ls-tree', '-r', '-z', '--name-only', ref, '--', `layers/${layer}`])
          .toString('utf8').split('\0').filter(Boolean).map((p) => p.slice(`layers/${layer}/`.length)),
      read: (layer, path) => show(`layers/${layer}/${path}`),
      template: () => show('templates/team-profile.md'),
    };
  }
  if (existsSync(join(ROOT, '.git'))) {
    throw new Stop('This is a clone of specdonewright: pass --ref <tag> so the install reads that tag, not the working tree.');
  }
  const packageJson = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
  return {
    packageJson,
    commit: () => lockedCommit() ?? remoteCommit(packageJson),
    list: (layer) => walkFiles(join(ROOT, 'layers', layer)),
    read: (layer, path) => readFileSync(join(ROOT, 'layers', layer, path)),
    template: () => readFileSync(join(ROOT, 'templates', 'team-profile.md')),
  };
}

// ---- prerequisites ----

function checkPrerequisites(target, supportedRange) {
  const failures = [];
  try {
    git(target, ['--version']);
  } catch {
    failures.push('git is not installed or not on the PATH.\n    Install it from https://git-scm.com/downloads');
  }
  if (Number(process.versions.node.split('.')[0]) < 22) {
    failures.push(`Node ${process.versions.node} is too old; Node 22 or later is required.\n    Install it from https://nodejs.org`);
  }
  const add = `npm i -D ${OPENSPEC_PACKAGE}@${supportedRange}`;
  if (!existsSync(join(target, 'openspec', 'config.yaml'))) {
    failures.push(`This folder is not an OpenSpec project (no openspec/config.yaml). Run:\n    ${add}\n    npx openspec init`);
  } else {
    let declared = null;
    try {
      const pkg = JSON.parse(readFileSync(join(target, 'package.json'), 'utf8'));
      declared = pkg.devDependencies?.[OPENSPEC_PACKAGE] ?? pkg.dependencies?.[OPENSPEC_PACKAGE] ?? null;
    } catch { /* no package.json, or not JSON: reported below */ }
    if (declared === null) {
      failures.push(`${OPENSPEC_PACKAGE} is not in this project's package.json. Run:\n    ${add}`);
    } else {
      // The installed version wins when node_modules has it; else the first x.y.z of the declared spec.
      let installed = null;
      try {
        const v = JSON.parse(readFileSync(join(target, 'node_modules', OPENSPEC_PACKAGE, 'package.json'), 'utf8')).version;
        if (typeof v === 'string' && parseVersion(v)) installed = v;
      } catch { /* not installed: fall back to the declared spec */ }
      const found = /\d+(\.\d+){0,2}/.exec(declared);
      const version = installed ?? (found && parseVersion(found[0]) ? found[0] : null);
      if (version === null || !satisfies(version, supportedRange)) {
        const what = `${OPENSPEC_PACKAGE} ${installed ? `${installed} (installed in node_modules)` : `${declared} in package.json`}`;
        // A newer major is not fixed by a downgrade, which can break the OpenSpec files the project generated with it.
        const newer = version !== null && parseVersion(version)[0] > parseVersion(/\d+/.exec(supportedRange)[0])[0];
        failures.push(newer
          ? `${what} is newer than ${supportedRange}, the range this specdonewright version supports. Do not downgrade: ` +
            `wait for a specdonewright version that supports it (CHANGELOG.md says which do).`
          : `${what} is outside ${supportedRange}, the range this specdonewright version supports. Run:\n    ${add}`);
      }
    }
  }
  return failures;
}

// ---- the project's OpenSpec configuration and package.json ----

const PROFILE_LINE = /^[ \t]*Team profile:[ \t]*(\S+)/m;

// Adds "Team profile: <path>" to the context of config.yaml text and changes nothing else. Returns the new text, or null
// when the context has a shape this cannot edit safely (an inline value, or a mapping).
export function addProfileLine(text, profilePath) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(/\r?\n/);
  const line = `Team profile: ${profilePath}`;
  const at = lines.findIndex((l) => /^context:/.test(l));
  if (at === -1) {
    while (lines.length > 0 && lines[lines.length - 1].trim() === '') lines.pop();
    if (lines.length > 0) lines.push('');
    lines.push('context: |', `  ${line}`, '');
    return lines.join(eol);
  }
  const value = lines[at].slice('context:'.length).replace(/\s+#.*$/, '').trim();
  let end = at;
  for (let i = at + 1; i < lines.length; i++) {
    if (lines[i].trim() === '') continue;
    if (/^\s/.test(lines[i])) end = i;
    else break;
  }
  if (/^[|>][+-]?\d*$/.test(value)) {
    const indent = end > at ? /^\s*/.exec(lines[end])[0] : '  ';
    lines.splice(end + 1, 0, `${indent}${line}`);
    return lines.join(eol);
  }
  if ((value === '' || value === 'null' || value === '~') && end === at) {
    lines[at] = 'context: |';
    lines.splice(at + 1, 0, `  ${line}`);
    return lines.join(eol);
  }
  return null;
}

// Adds each wanted script ({ name: command }) that is missing and returns the names added; an existing value is never
// changed. One parse, one write, and only when something was added.
function addScripts(target, wanted) {
  const path = join(target, 'package.json');
  const text = readFileSync(path, 'utf8');
  const pkg = JSON.parse(text);
  const added = Object.keys(wanted).filter((name) => !pkg.scripts?.[name]);
  if (added.length === 0) return added;
  pkg.scripts = { ...(pkg.scripts ?? {}), ...Object.fromEntries(added.map((name) => [name, wanted[name]])) };
  const indent = /^([ \t]+)"/m.exec(text)?.[1] ?? '  ';
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  let out = JSON.stringify(pkg, null, indent);
  if (eol === '\r\n') out = out.replace(/\n/g, '\r\n');
  if (/\n$/.test(text)) out += eol;
  writeFileSync(path, out);
  return added;
}

// ---- the blocks in AGENTS.md and CLAUDE.md ----
// A layer's top-level blocks/ folder holds block sources: each file is written as a marked block into the project's root
// file of the same name, never copied as a file. Sources of the same name are joined, in layer order, into that one
// block. Everything outside the markers is kept byte for byte.

const BLOCK_NAME = /^[\w.-]+\.md$/;
const BEGIN = '<!-- specdonewright:begin (written by the specdonewright install; upgrades replace it, edit the profile instead) -->';
const END = '<!-- specdonewright:end -->';
// Blocks written under the product's earlier name are still found, and rewritten with the markers above.
const OLD_MARK = { begin: '<!-- agent-team:begin', end: '<!-- agent-team:end -->' };
const isBegin = (text) => text.startsWith(BEGIN.slice(0, BEGIN.indexOf(':begin') + 6)) || text.startsWith(OLD_MARK.begin);
const isEnd = (text) => text.trimEnd() === END || text.trimEnd() === OLD_MARK.end;

// A block source ends in exactly one LF, so the hash of the text between the markers is the same everywhere.
const normaliseBlock = (buffer) => Buffer.from(buffer).toString('utf8').replace(/\r\n/g, '\n').replace(/\n*$/, '\n');
const frame = (source, eol) => `${BEGIN}${eol}${source.replace(/\n/g, eol)}${END}${eol}`;

// Lines as { text, eol }, so what is outside a block is rebuilt exactly, mixed endings included.
function splitLines(text) {
  const parts = text.split(/(\r\n|\n)/);
  const lines = [];
  for (let i = 0; i < parts.length; i += 2) lines.push({ text: parts[i], eol: parts[i + 1] ?? '' });
  if (lines.at(-1).text === '' && lines.at(-1).eol === '') lines.pop();
  return lines;
}
const joinLines = (lines) => lines.map((l) => l.text + l.eol).join('');

// A begin line starts with a begin marker at column 0; an end line is an end marker after trailing space. The same
// rule is in .claude/team/check.mjs. One of each, begin first, is a block; none is no block; anything else is malformed.
function findBlock(text) {
  const lines = splitLines(text);
  const begins = [];
  const ends = [];
  lines.forEach((l, i) => {
    if (isBegin(l.text)) begins.push(i);
    else if (isEnd(l.text)) ends.push(i);
  });
  const at = (list) => list.map((i) => `line ${i + 1}`).join(' and ');
  let problem = null;
  if (begins.length > 1) problem = `two begin markers (${at(begins)})`;
  else if (ends.length > 1) problem = `two end markers (${at(ends)})`;
  else if (begins.length !== ends.length) {
    problem = begins.length > 0 ? `a begin marker (${at(begins)}) with no end marker` : `an end marker (${at(ends)}) with no begin marker`;
  } else if (begins.length === 1 && ends[0] < begins[0]) {
    problem = `the end marker (${at(ends)}) before the begin marker (${at(begins)})`;
  }
  return { lines, begin: begins[0] ?? -1, end: ends[0] ?? -1, problem };
}

// Decides every block before anything is written; every refusal is a Stop here. A file is looked at only for a name in
// the new blocks or in the old manifest's blocks (and only if that name is a bare *.md name). Returns the plan per file.
function planBlocks(target, blocks, old, edited) {
  const oldBlocks = old?.blocks && typeof old.blocks === 'object' && !Array.isArray(old.blocks) ? old.blocks : {};
  const names = new Set([...blocks.keys(), ...Object.keys(oldBlocks).filter((n) => BLOCK_NAME.test(n))]);
  const plans = [];
  for (const name of [...names].sort()) {
    const full = join(target, name);
    let stat = null;
    try {
      stat = lstatSync(full);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    if (stat && (stat.isSymbolicLink() || !stat.isFile())) {
      throw new Stop(`${name} is ${stat.isSymbolicLink() ? 'a symbolic link' : 'not a regular file'}; the install will not write into it.\nNothing was copied.`);
    }
    const text = stat ? readFileSync(full, 'utf8') : null;
    const found = text === null ? null : findBlock(text);
    if (found?.problem) {
      throw new Stop(`${name} has a malformed specdonewright block: ${found.problem}.\nFix or remove the markers by hand, then run the install again (--force does not lift this).\nNothing was copied.`);
    }
    const has = found !== null && found.begin >= 0;
    const now = has ? sha256(joinLines(found.lines.slice(found.begin + 1, found.end))) : null;
    if (has && oldBlocks[name] !== undefined && now !== oldBlocks[name]) edited.push(`${name} (specdonewright block)`);
    const eol = found?.lines.find((l) => l.eol)?.eol === '\r\n' ? '\r\n' : '\n';
    if (blocks.has(name)) {
      const source = blocks.get(name);
      const hash = sha256(source);
      if (text === null) plans.push({ name, action: 'created', next: frame(source, '\n'), hash });
      else if (!has) {
        let next = text;
        if (next !== '') {
          if (!/\n$/.test(next)) next += eol;
          if (!/\n\r?\n$/.test(next)) next += eol;
        }
        plans.push({ name, action: 'added', next: next + frame(source, eol), hash });
      } else if (!found.lines[found.begin].text.startsWith(BEGIN) || found.lines[found.end].text.trimEnd() !== END) {
        const next = joinLines(found.lines.slice(0, found.begin)) + frame(source, eol) + joinLines(found.lines.slice(found.end + 1));
        plans.push({ name, action: 'updated', next, hash });
      } else if (now === hash) plans.push({ name, action: 'unchanged', next: null, hash });
      else {
        const next = joinLines(found.lines.slice(0, found.begin + 1)) + source.replace(/\n/g, eol) + joinLines(found.lines.slice(found.end));
        plans.push({ name, action: 'updated', next, hash });
      }
    } else if (has) {
      plans.push({ name, action: 'removed', next: joinLines(found.lines.slice(0, found.begin)) + joinLines(found.lines.slice(found.end + 1)), hash: null });
    }
  }
  return plans;
}

// ---- the install ----

export function run(argv) {
  const out = [];
  const say = (s = '') => out.push(s);
  const args = parseArgs(argv);
  const { target, layers, force } = args;
  if (!existsSync(target) || !statSync(target).isDirectory()) throw new Stop(`--target ${target} is not a folder.`);
  const source = openSource(args.ref);
  const pkg = source.packageJson;
  const range = pkg.openspec;
  if (typeof range !== 'string') throw new Stop('specdonewright package.json has no "openspec" range.');

  const failures = checkPrerequisites(target, range);
  if (failures.length > 0) {
    throw new Stop(`Cannot install yet:\n\n${failures.map((f) => `  - ${f}`).join('\n\n')}\n\nNothing was copied.`);
  }

  // Everything is read, and every refusal made, before anything is written.
  const files = new Map();
  const blocks = new Map();
  for (const layer of layers) {
    for (const path of source.list(layer)) {
      if (path.startsWith('blocks/')) {
        const name = path.slice('blocks/'.length);
        if (!BLOCK_NAME.test(name)) throw new Stop(`Bad block source name in the ${layer} layer: ${path}\nNothing was copied.`);
        blocks.set(name, (blocks.get(name) ?? '') + normaliseBlock(source.read(layer, path)));
        continue;
      }
      if (files.has(path)) throw new Stop(`Two layers both provide ${path}.`);
      files.set(path, source.read(layer, path));
    }
  }
  const commit = source.commit();
  const hashes = Object.fromEntries([...files].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, b]) => [p, sha256(b)]));

  const manifestPath = join(target, MANIFEST);
  let old = null;
  if (existsSync(manifestPath)) {
    try {
      old = JSON.parse(readFileSync(manifestPath, 'utf8'));
    } catch {
      throw new Stop(`${MANIFEST} is not valid JSON; fix or delete it, then run the install again.`);
    }
  }
  const inside = (p) => resolve(target, p).startsWith(target + sep);
  const oldHashes = old?.files ?? {};
  const oldFiles = Object.keys(oldHashes).filter(inside);
  const edited = oldFiles.filter((p) => existsSync(join(target, p)) && sha256(readFileSync(join(target, p))) !== oldHashes[p]);
  const blockPlans = planBlocks(target, blocks, old, edited);
  if (edited.length > 0 && !force) {
    throw new Stop(
      `These installed core files were edited in this project:\n${edited.map((p) => `  ${p}`).join('\n')}\n\n` +
      'Core files are not edited in a project: put the change in the team profile, or send it to specdonewright as a ' +
      'finding. To overwrite the edits with this version, run the install again with --force.\nNothing was copied.');
  }

  const configPath = join(target, 'openspec', 'config.yaml');
  const config = readFileSync(configPath, 'utf8');
  const named = PROFILE_LINE.exec(config)?.[1] ?? null;
  const profilePath = named ?? DEFAULT_PROFILE;
  const newConfig = named === null ? addProfileLine(config, DEFAULT_PROFILE) : null;

  // ---- writes ----
  let written = 0;
  let unchanged = 0;
  let overwritten = 0;
  for (const [path, buffer] of files) {
    const full = join(target, path);
    const exists = existsSync(full);
    if (exists && sha256(readFileSync(full)) === hashes[path]) { unchanged++; continue; }
    if (exists && !(path in oldHashes)) overwritten++;
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, buffer);
    written++;
  }
  let removed = 0;
  for (const path of oldFiles) {
    if (path in hashes) continue;
    const full = join(target, path);
    if (existsSync(full)) { unlinkSync(full); removed++; }
    for (let dir = dirname(full); dir.startsWith(target + sep); dir = dirname(dir)) {
      if (!existsSync(dir) || readdirSync(dir).length > 0) break;
      rmdirSync(dir);
    }
  }
  for (const plan of blockPlans) if (plan.next !== null) writeFileSync(join(target, plan.name), plan.next);
  const blockHashes = Object.fromEntries(blockPlans.filter((p) => p.hash !== null).map((p) => [p.name, p.hash]));
  const manifest = { version: pkg.version, commit: commit ?? 'unknown', layers, files: hashes };
  if (Object.keys(blockHashes).length > 0) manifest.blocks = blockHashes;
  mkdirSync(dirname(manifestPath), { recursive: true });
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  say(`Installed specdonewright ${pkg.version} (${layers.join(' + ')}) in ${target}`);
  say(`  ${written} files written, ${unchanged} unchanged, ${removed} removed; manifest ${MANIFEST}`);
  for (const plan of blockPlans) say(`  ${plan.name}: ${plan.action} (specdonewright block)`);
  if (overwritten > 0) say(`  ${overwritten} existing files that no manifest listed were overwritten; review them with git diff.`);
  if (commit === null) {
    say('  WARNING: could not find the commit of this version with git ls-remote; the manifest records it as "unknown".');
    say('  Drift checks and upgrades compare file hashes, so nothing else is affected.');
  }

  // ---- project setup ----
  if (named !== null) {
    say(`Team profile: left as it is (${named}).`);
  } else {
    const profileFull = join(target, DEFAULT_PROFILE);
    if (existsSync(profileFull)) {
      say(`Team profile: ${DEFAULT_PROFILE} already exists; left as it is.`);
    } else {
      mkdirSync(dirname(profileFull), { recursive: true });
      writeFileSync(profileFull, source.template());
      say(`Team profile: created ${DEFAULT_PROFILE} from the template.`);
    }
    if (newConfig === null) {
      say(`  WARNING: openspec/config.yaml has a context this cannot edit safely. Add this line to its context yourself:\n    Team profile: ${DEFAULT_PROFILE}`);
    } else {
      writeFileSync(configPath, newConfig);
      say(`  Added "Team profile: ${DEFAULT_PROFILE}" to the context in openspec/config.yaml.`);
    }
  }
  const wanted = { 'team:check': 'node .claude/team/check.mjs' };
  if (layers.includes('delivery')) wanted['team:gate'] = 'node .claude/team/gate.mjs';
  const added = addScripts(target, wanted);
  const names = (list) => list.join(' and ');
  if (added.length > 0) say(`package.json: added the ${names(added)} script${added.length > 1 ? 's' : ''}.`);
  else say(`package.json: ${names(Object.keys(wanted))} ${Object.keys(wanted).length > 1 ? 'are' : 'is'} already there.`);
  if (!layers.includes('delivery') && old?.layers?.includes('delivery') && JSON.parse(readFileSync(join(target, 'package.json'), 'utf8')).scripts?.['team:gate']) {
    say('package.json: team:gate is still in package.json, and the delivery layer is no longer installed: remove it and its pipeline step.');
  }

  if (layers.includes('delivery')) {
    const schema = /^schema:[ \t]*(\S+)/m.exec(config)?.[1] ?? null;
    if (schema === 'team-driven') {
      say('Schema: openspec/config.yaml already uses team-driven.');
    } else {
      say(`Schema: openspec/config.yaml uses ${schema ?? 'the default schema'}; the install does not change it. To write changes the`);
      say('  team-driven way, set this line in openspec/config.yaml yourself (it changes how new changes are written):');
      say('    schema: team-driven');
    }
  }

  say();
  say('Next:');
  say('  1. Commit the installed files.');
  say('  2. Restart Claude Code in this folder (agent definitions load when a session starts).');
  if (layers.includes('delivery')) {
    say('  3. Run /team-lead.');
    if (layers.includes('director')) say('  4. To run a change with a launched lead, run /team-director.');
  } else {
    say(`  3. Fill the doc map in ${profilePath}: at least the vision and roadmap rows, then run /team-planning-lead`);
    say('     for the first run. See "Using planning alone" in the specdonewright README.');
  }
  return out.join('\n');
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  try {
    console.log(run(process.argv.slice(2)));
  } catch (error) {
    if (error instanceof Stop) {
      console.error(error.message);
      process.exit(1);
    }
    throw error;
  }
}
