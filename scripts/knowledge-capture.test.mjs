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

test('Nothing passes: say nothing', () => {
  assert.match(paragraph(), /If nothing passes, say nothing/);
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
});

test('Inside a change the items go under Knowledge to promote', () => {
  assert.match(paragraph(), /Inside a change, the items go in the change's notes file under \*\*Knowledge to promote\*\*/);
});

test('delivery.md step 7: the pre-archive review writes the items to the knowledge pages', () => {
  const t = flat(read(DELIVERY_PATH));
  assert.match(t, /It writes the \*\*Knowledge to promote\*\* items in `review-notes\.md` to the knowledge pages/);
  assert.ok(t.indexOf('Knowledge to promote') > t.indexOf('7. **Pre-archive review.**'));
  assert.ok(t.indexOf('Knowledge to promote') < t.indexOf('8. **Test plan and findings.**'));
});

test('Outside a change: a docs edit in its own pull request; the session builds it, the Architect reads the diff', () => {
  assert.match(paragraph(), /a docs edit in its own pull request/);
  assert.match(
    flat(read(DELIVERY_PATH)),
    /A knowledge capture outside a change \(README\) is a chore the session builds; the Architect reads the diff\./,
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
