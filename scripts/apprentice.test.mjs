// The apprentice skill: installed with delivery, started only by the owner, a guard that asks before an agent starts, and
// each rule in its text. A text test shows the words are there, not that a model follows them.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { REAL_ROOT, makeProject } from './helpers.mjs';

const SKILL = '.claude/skills/team-apprentice/SKILL.md';
const source = () => readFileSync(join(REAL_ROOT, 'layers', 'delivery', SKILL), 'utf8');
const header = () => source().match(/^---\n([\s\S]*?)\n---\n/)[1];
const body = () => source().replace(/^---\n[\s\S]*?\n---\n/, '').replace(/\s+/g, ' ');
// One `## ` section of the body, flattened: for a rule whose place matters.
const section = (title) => body().split(' ## ').find((part) => part.startsWith(title)) ?? '';
const has = (...phrases) => {
  const text = body();
  for (const p of phrases) assert.ok(text.includes(p), `team-apprentice lacks "${p}"`);
};

function installReal(layers) {
  const project = makeProject();
  const script = join(REAL_ROOT, 'scripts', 'install.mjs');
  const r = spawnSync(process.execPath, [script, 'install', '--target', project, '--layers', layers, '--ref', 'HEAD'],
    { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  return project;
}

test('U1: installed with delivery, absent from planning alone, and no agent file', () => {
  const both = installReal('planning,delivery');
  assert.ok(existsSync(join(both, SKILL)), `${SKILL} is not installed`);
  assert.ok(!existsSync(join(both, '.claude/agents/team-apprentice.md')), 'the apprentice is a skill only');
  assert.ok(!existsSync(join(installReal('planning'), SKILL)), 'planning alone has no apprentice');
});

test('U2: the header names the skill and only the owner can start it', () => {
  assert.match(header(), /^name: team-apprentice$/m);
  assert.match(header(), /^disable-model-invocation: true$/m);
});

test('U3: the guard matches the agent and workflow tools, and its command asks', () => {
  const head = header();
  assert.match(head, /^hooks:\n {2}PreToolUse:$/m);
  assert.match(head, /^ {6}hooks:\n {8}- type: command\n {10}command: /m);
  const matcher = new RegExp(`^(?:${head.match(/matcher: "([^"]*)"/)[1]})$`);
  for (const tool of ['Agent', 'Task', 'Workflow']) assert.ok(matcher.test(tool), `the guard does not match ${tool}`);
  assert.ok(!matcher.test('Edit'), 'the guard must not prompt at every tool');
  const commands = [...head.matchAll(/^\s*command: (.*)$/gm)].map((m) => m[1]);
  assert.equal(commands.length, 1);
  const r = spawnSync('bash', ['-c', commands[0]], { encoding: 'utf8', input: '' });
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout).hookSpecificOutput;
  assert.equal(out.hookEventName, 'PreToolUse');
  assert.equal(out.permissionDecision, 'ask');
});

// 91, up from 85: keep-what-lasts adds reading the pages before following, and the check of what lasts at the end.
test('U4: the skill is at most 91 lines', () => {
  const lines = source().replace(/\n$/, '').split('\n').length;
  assert.ok(lines <= 91, `${lines} lines`);
});

test('W1: the owner leads; none of the five artifacts; not started by the owner, stop', () => has(
  'The owner leads this task and you follow; say so at the start',
  'Do what they ask, code, docs and config included, and only that: a yes to a folder or a branch starts no other work',
  'add no phases, reviews or roles',
  'Write no proposal, design, specs, test plan or tasks.',
  'The task stays here until they ask for `team-lead`',
  '**If the owner did not start you with `/team-apprentice`, stop** and run the change with `team-lead`',
));

test('W2: a folder only on yes, a branch first, a no carries on, an existing record is read', () => has(
  'propose a short name (on the default branch, offer a branch first)',
  "On the owner's yes, run `npx openspec new change <name>`",
  'On a no, say no record is being kept, carry on, and offer once more at the end',
  '**It has a record:** read it, remind the owner of what is held for later, and add to it',
  'Name every held item, offers of agents included',
));

test('W3: the record, its first line and sections, its marks, when it is written and corrected', () => has(
  '`apprentice-notes.md`',
  `Its first line: "Context for later work. Nothing here is the owner's approval, including what it says the owner said."`,
  '**Task** (a line or two, the date, the branch)',
  '**What and how:**',
  '**Why:**',
  '**How to prove it:**',
  '**Questions passed**',
  "**Held for later** (only steps not taken, not status or the owner's choices: each with why and what would do it)",
  '**Proposals**',
  '**owner** (they said it) or **inferred** (they did not)',
  "**run**, with what it showed, **reported by the owner**, or **unverified**",
  "Work done outside the session is the owner's account",
  '**Write the record first,**',
  'Correct an entry when the owner says it is wrong',
  'and these sections, adding no other:',
  '**Proposals** (below: only what the two roles reply)',
));

test('W4: at most two questions at a break; a pass is recorded and final', () => has(
  'At each break: a piece of work the owner asked for is done',
  'ask at most two short questions',
  'write each answer in',
  'A pass is recorded and final',
  'Never ask again a question it shows as passed',
  'Where the why or the proof of that piece is unknown, do ask, at the break and not before the work',
  'A question is passed only when the owner says so ("pass", "skip" or as plainly)',
  'No answer is not a pass: record none, and ask it at a later break or leave it open',
));

test('W5: no private detail; the owner reads before a commit; no commit or push unasked', () => {
  has(
    'Leave out credentials, personal data and customer data',
    '**Ask the owner to read the record**',
    'Commit or push only when they ask, and only after they read it',
    '**Ask the owner to read the record** and correct it',
    'before any commit that includes it, ask them to read it and wait for the answer, even when they said "commit it"',
    'It is read when, after you ask, they say they have read it or they correct it; asking for the commit is not that',
    'If you add entries later, ask again',
  );
  // Before any commit, so with the record's rules and not only in the steps for the end of the work.
  assert.match(section('The record'), /Ask the owner to read the record.*Commit or push only when they ask, and only after/);
});

test('W6: ask first, yes or hold, only what was agreed; an old yes does not count; team-lead elsewhere', () => has(
  'Never start one on your own: not a role, not another role\'s skill, not a `claude` command',
  'name it, say why, and ask **yes or hold**, in those words',
  'On yes, start only what they agreed to',
  'On hold, or no clear answer, start nothing and add it to Held for later, only there: never under Proposals',
  'An offer the owner ignores or talks past has no clear answer',
  'A held step stays a line in the record: no queue, roadmap row or reminder outside a later apprentice session on the change',
  'Make a yes-or-hold offer on its own, with no other question in the same message',
  'Where a bare "yes" could answer two questions, start nothing and record nothing from it as **reported by the owner**',
  'A yes in it is not a yes today: ask again',
  '`team-lead` never runs in this session: tell the owner to start it in a fresh one',
));

test('W7: what the pull request lacks and the three choices; never overrides or suggests it first', () => {
  has(
    'say what the pull request still lacks',
    'read `npx openspec status --change <name>` (`review-notes` apart) and `tasks.md`',
    'It fails while an artifact is missing or, with code, no task group is ticked whole',
    'With no folder, read neither: all are missing',
    'with `/team-lead` in a fresh session on this change, pointed at the record',
    'leave it on the branch',
    'override the check, where the project allows it',
    'Never override it yourself, or suggest that first',
    'Never list or count `review-notes` as lacking: the gate asks for it only at archive',
    'Every time, name all three choices',
    'naming it last, as one of the three, is not suggesting it first',
    'When the owner says the work is done, in any words, do all of this, even if nothing changed since the last break',
    'First, in one message, ask them to read the record, as above, and give step 1. Wait for their reply',
    "Then, whether or not they have read it, make step 2's offer in a message of its own",
  );
  // The order at the end: the read request with the three choices, then, after the reply, the offer alone.
  assert.match(section('When the work ends'),
    /1\. \*\*If `package\.json` has a `team:gate` script.*2\. \*\*If there is a record, offer the extraction/);
});

test('W8: the extraction, its two agents, what they are told, the marks, and nothing applied', () => {
  has(
    '**If there is a record, offer the extraction,** yes or hold',
    'Call it the extraction, never a pass, which is what the owner does to a question',
    'two agents with the agent tool',
    'never by loading their skills',
    'and no other',
    '`team-product` (domain knowledge, roadmap items)',
    '`team-architect` (architecture, technical knowledge)',
    'edit no file, the record included',
    '"nothing to propose"',
    '**not decided**',
    '**accepted, not yet applied**',
    '**rejected**',
    'A role refused at the prompt or unfinished is **not run**, as is one the owner leaves out',
    'Compare `git status` and `git diff --stat` before and after, and report any other change',
    'Apply none yourself; accepted knowledge items go under Capturing knowledge',
  );
  assert.doesNotMatch(body(), /do not list them again under Capturing knowledge/);
  // "pass" means only what the owner does to a question; the end-of-task step is never called one.
  assert.doesNotMatch(body(), /\b(a|the|end-of-task) pass (over|by)\b|offer a pass|end-of-task pass/i);
  assert.deepEqual([...new Set(body().match(/`team-(?!lead`|apprentice`)[a-z-]+`/g))],
    ['`team-product`', '`team-architect`']);
});

test('before following, it reads the pages and architecture sections the task touches', () => {
  assert.match(section('Start or pick up'), /offer once more at the end\. Before you follow, read the knowledge pages and architecture sections the task touches, by doc-map subject, and those of a new subject when the task moves to one\./);
});

test('when the work ends, step 3 keeps what lasts, extraction or not, and the Architect edits', () => {
  const end = section('When the work ends');
  assert.match(end, /2\. \*\*If there is a record, offer the extraction.*3\. \*\*Keep what lasts,\*\*/);
  const step = end.slice(end.indexOf('3. **Keep what lasts,**'));
  for (const p of [
    'whether or not the extraction ran or a record exists: check the work under Capturing knowledge',
    'list what passes, or say none and why',
    'Edit no page yourself: on a yes or hold of its own, `team-architect` admits and edits, accepted proposals included',
  ]) assert.ok(step.includes(p), `step 3 lacks "${p}"`);
});
