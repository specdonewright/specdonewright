// The knowledge-capture test: the README paragraph, the block line and delivery.md name the capture step.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REAL_ROOT } from './helpers.mjs';

const README_PATH = 'layers/planning/.claude/team/README.md';
const DELIVERY_PATH = 'layers/delivery/.claude/team/delivery.md';
const read = (p) => readFileSync(join(REAL_ROOT, p), 'utf8');
const flat = (t) => t.replace(/\s+/g, ' ');
const paragraph = () => {
  const p = read(README_PATH).split(/\r?\n\r?\n/).find((b) => b.startsWith('**Capturing knowledge.**'));
  assert.ok(p, 'README has no "Capturing knowledge." paragraph');
  return flat(p);
};
const blockLines = () => read('layers/delivery/blocks/AGENTS.md').split(/\r?\n/).filter((l) => l.trim());

test('Trigger: the work wraps up or the user says they are done; offered when it passes the test', () => {
  const p = paragraph();
  assert.match(p, /wraps up/);
  assert.match(p, /done/);
  assert.match(p, /passes the test/);
  assert.match(p, /list it/);
});

test('The check is never skipped; only the edit may be declined', () => {
  const p = paragraph();
  assert.match(p, /Every agent before it reports, and a session when work wraps up or the user says they are done, checks/);
  assert.match(p, /for a knowledge page or the architecture doc/);
  assert.match(p, /The check is never skipped; only the edit may be declined/);
});

test('Nothing passes: `Knowledge: none` with a why about this work, and it is a good answer', () => {
  const p = paragraph();
  assert.match(p, /otherwise say `Knowledge: none, <why, about this work>`/);
  assert.match(p, /Much work turns up none, and `Knowledge: none` is a good answer/);
  assert.doesNotMatch(p, /say nothing/);
});

test('No page fits: a missing page or row is not a why', () => {
  assert.match(paragraph(), /A missing page or row is not a why/);
});

test('Roles propose, the Architect admits and edits; what fails the test is left out with why, no fault', () => {
  const p = paragraph();
  assert.match(p, /After the first run, roles propose and the Architect admits and makes the edit, to knowledge pages and the architecture doc/);
  assert.match(p, /a session outside a change writes its own, which the Architect reads, unless its skill or session rules hand them over/);
  assert.match(p, /What fails the test is left out or removed, with a few words why, in the notes where there are any/);
  assert.match(p, /no fault in the lister/);
});

test('The paragraph names no delivery-only file, and sits in the planning README', () => {
  const p = paragraph();
  for (const bad of ['review-notes.md', 'pre-archive', 'delivery.md', 'team-lead']) {
    assert.ok(!p.includes(bad), `paragraph names ${bad}`);
  }
});

test('Items: one line an item, page and source, new page with doc-map row, ask once, one yes', () => {
  const p = paragraph();
  assert.match(p, /one line an item/);
  assert.match(p, /its page/);
  assert.match(p, /its source/);
  assert.match(p, /a new one, with its doc-map row/);
  assert.match(p, /ask once/);
  assert.match(p, /one yes applies the list/);
  // Save what the Architect leaves out, with why.
  assert.match(p, /the Architect admits.*What fails the test is left out or removed, with a few words why/);
});

test('Inside a change the items go under Knowledge to promote', () => {
  assert.match(paragraph(),
    /Inside a change, the items go in the change's notes file under \*\*Knowledge to promote\*\*/);
});

test('delivery.md step 7: the pre-archive review writes the items to the knowledge pages', () => {
  const t = flat(read(DELIVERY_PATH));
  assert.match(t, /It writes the \*\*Knowledge to promote\*\* items in `review-notes\.md` to the knowledge pages/);
  assert.ok(t.indexOf('Knowledge to promote') > t.indexOf('7. **Pre-archive review.**'));
  assert.ok(t.indexOf('Knowledge to promote') < t.indexOf('8. **Test plan and findings.**'));
});

const step7 = () => {
  const t = flat(read(DELIVERY_PATH));
  return t.slice(t.indexOf('7. **Pre-archive review.**'), t.indexOf('8. **Test plan and findings.**'));
};

test('delivery.md step 7: design decisions go to the architecture doc, and none says why', () => {
  const s = step7();
  assert.match(s, /to the knowledge pages and the architecture doc, as the README says/);
  assert.match(s, /adds design decisions that still shape the system to the architecture doc, a line and a link/);
  assert.match(s, /corrects or removes lines the change made untrue/);
  assert.match(s, /With nothing to promote, it writes `none: <why>` under that heading/);
});

test('delivery.md step 7: check (c), lines added and removed, and why where one grew by more than 10', () => {
  const s = step7();
  assert.match(s, /It does check \(c\) on each page and the architecture doc it edits/);
  assert.match(s, /states in the notes the lines added and removed in each/);
  assert.match(s, /says why where one grew by more than 10/);
});

test('Outside a change: a docs edit in its own PR; the session builds it, the Architect reads the diff, or Product', () => {
  assert.match(paragraph(), /a docs edit in its own pull request/);
  assert.match(
    flat(read(DELIVERY_PATH)),
    /A knowledge capture outside a change \(README\) is a chore the session builds; the Architect reads the diff, or Product where the Architect made the edit\./,
  );
});

test('Block: last line holds the trigger and the README path, without restating the rule', () => {
  const last = blockLines().at(-1);
  assert.match(last, /wraps up/);
  assert.match(last, /done/);
  assert.match(last, /Capturing knowledge/);
  assert.match(last, /`\.claude\/team\/README\.md`/);
  assert.doesNotMatch(last, /list it|ask once/i);
});

test('CLAUDE.md block is still the single line @AGENTS.md', () => {
  assert.deepEqual(blockLinesOf('CLAUDE.md'), ['@AGENTS.md']);
});
function blockLinesOf(f) {
  return read(`layers/delivery/blocks/${f}`).split(/\r?\n/).filter((l) => l.trim());
}

test('No session-end hook is mentioned in the paragraph or the block line', () => {
  assert.doesNotMatch(paragraph(), /hook/i);
  assert.doesNotMatch(blockLines().at(-1), /hook/i);
});
