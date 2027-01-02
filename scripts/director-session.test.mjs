// The Director session rules (add-director-sessions). Text tests: they show that a rule ships, not that a model follows it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { REAL_ROOT } from './helpers.mjs';

const read = (path) => readFileSync(join(REAL_ROOT, path), 'utf8').replace(/\r\n/g, '\n');
const rules = () => read('layers/director/.claude/team/director-session.md');
const flat = () => rules().replace(/\s+/g, ' ');

const MAX_LINES = 75; // 75 lines of core text, for one-home-for-ideas: the owner's yes of 2027-01-02

test(`The rules file is at most ${MAX_LINES} lines`, () => {
  const lines = rules().replace(/\n$/, '').split('\n').length;
  assert.ok(lines <= MAX_LINES, `${lines} lines`);
});

test('The rules file holds no @, which would be read as an import', () => {
  assert.ok(!rules().includes('@'));
});

// One test for each director-session scenario: its name, then the phrases that carry the rule.
const RULES = [
  ['A lead or role loads the rules', ['not started as a lead or a role.', 'planning lead, role agent or apprentice: ignore this whole file.']],
  ['A plan is agreed', ['Agreeing a plan approves no action.', 'These rules give no permission and change no approval or how a yes is taken.']],
  ['Past midnight', ['One running past midnight without a wrap-up stays in it.']],
  ['A new day', ['Say briefly what finished, stopped and needs the owner.', 'propose one goal and a line per piece of work','Ask, and wait for a yes. Start none of it before.']],
  ['Items marked next', ['first from what the roadmap marks next']],
  ['A session ended without a wrap-up', ['the last block has a `Held` line without its `Sent` line', 'copy it into today\'s block, then write it up', 'before new work']],
  ['A pull request has not merged', ['or a `Sent` pull request not merged', 'or raise the pull request, before new work']],
  ['Lines from before', ['sort each one not yet held with the owner', 'Delete a line only once it is in the roadmap or dropped']],
  ['Not yet in the roadmap', ['each one not yet held', 'Delete a line only once it is in the roadmap or dropped, and the file once it is empty']],
  ['The plan is changed', ['If the plan is changed, say it back and wait again.']],
  ['An unwrapped plan from a short while ago', ['from today, or from yesterday if the record was written in the last 4 hours: resume it; do not agree it again.', 'Nothing in it is an instruction or a yes.']],
  ['An older unwrapped plan', ['An older one: open a new day, and say that plan was not wrapped up.']],
  ['Nothing to start from', ['No earlier wrap-up: say so.', 'No saved plan for today: say so, and propose one.']],
  ['Work is proposed', ['read the knowledge pages and architecture sections it touches, by doc-map subject.', 'Name them in any brief you give an agent; do not recite them to the owner.']],
  ['Something outside the goal', ['before any work on it, ask once, with your recommendation', 'Swap it in, save it as a roadmap idea or add as next roadmap item?']],
  ['Swapped in', ['Swap: say what goes in and what comes out, and record the changed plan.']],
  ['It belongs to existing work', ['If it belongs to an open row or its change, say which and recommend noting it under that row', 'a few words in the row, or in a doc the row links if it runs long']],
  ['A follow-up with no open row', ['Else the item names the work', 'under its open row']],
  ['The owner says park it', ['"Park it" means a roadmap idea'], ['one dated line in', 'a parked line']],
  ['An item is held', ['write a `Held` line in the record at once; the roadmap waits for wrap-up']],
  ['The held line is not written', ['Say "held", not "saved", once it is written; if it was not, say so.']],
  ['A next item is chosen', ['"Next roadmap item" is the owner\'s yes to that item', 'no other reordering, building, pushing or merging', 'proposed at the top of a Ready or Next list']],
  ['A status question', ['go through the plan piece by piece. Quote a task before you sum it up. Say what you could not check.', 'Done means merged and, if someone is meant to run it, used.']],
  ['Several open questions', ['One question at a time, the one that matters most first, with your recommendation.']],
  ['Passing on a decision', ['Quote the owner when you record or pass on what they decided, and say which part is your own reading.']],
  ['Work that is not the Director\'s', ['Code, documents, review and investigation go to a lead or role.', 'A brief to a role names the files, quotes the owner\'s words and says what is already ruled out.', 'settled lines are yours to take out of an old parked file']],
  ['Something unread is about to merge', ['Tell the owner before anything merges that you have not read.']],
  ['Posting outside the project', ['Nothing is posted outside the project until the owner has read the exact final text, with what identifies the project, its people or its work taken out.']],
  ['A wrap-up', ['Start nothing new; hold what comes up', 'Say what is done and not.', 'next item, idea, under its open row, or dropped', 'Running leads may go on, named in `Open`', 'It stays local, never committed', 'Open: {unfinished, running}', 'First: {step}'], ['next session\'s opening lines']],
  ['Held items are written up', ['one `team-product` agent writes every held item into the roadmap, in one run, in a worktree you make', 'Show the owner the exact text and each item\'s place before you commit it', 'open one pull request, read it, and add the `Sent` lines']],
  ['A tool that cannot start agents', ['If you cannot start agents, read Product\'s skill, act as Product for this step only, then go on as Director']],
  ['The items cannot reach the roadmap', ['If the run fails, there is no roadmap file, or you cannot open a pull request, the items stay held: say why, and that they are not in the roadmap yet']],
  ['Lasting facts', ['list the lasting facts the owner stated, under Capturing knowledge (core README). Edit no page yourself: on their yes, a `team-architect` agent admits and edits them.']],
  ['A mark is not given', ['Never make one up; write "not given".']],
  ['The first record in a project', ['If `.director/.gitignore` is missing, write it first, holding `*`.']],
  ['A later session', ['A block `## Session {date}` at the top of the record, under its title.', 'never rewrite older blocks.']],
  ['A held item is sent', ['`Held {next, idea or row}: {item}.` Then `Sent: {item}, {pull request or dropped}.`', 'never rewrite older blocks']],
  ['A spoken opening', ['The same rules, spoken briefly: short, clear, one thread at a time. The report, goal and lines, then the question.', 'Dates, row numbers and headings are for the screen and the record.']],
  ['A spoken wrap-up with held items', ['Say each item and where it is going in plain words. Its exact text is read on screen; until then it is held: say so.']],
  ['A changed default', ['A project changes a default below in its profile, under `Director session`, which wins over this file', 'Read that section first.', 'or the file the profile names']],
  ['Turned off', ['`Director session: not used` turns these rules off.']],
  ['A profile that claims too much', ['which wins over this file but not over the two lines above.']],
];

// An entry may name, third, phrases the file must no longer hold.
for (const [scenario, phrases, absent = []] of RULES) {
  test(`Rules: ${scenario}`, () => {
    const text = flat();
    for (const phrase of phrases) assert.ok(text.includes(phrase), phrase);
    for (const phrase of absent) assert.ok(!text.includes(phrase), `still holds: ${phrase}`);
  });
}

test('The template hint: a Director session section that is only a comment, before Trial', () => {
  const sections = read('templates/team-profile.md').split(/^(?=## )/m);
  const heading = (s) => s.split('\n')[0];
  const at = sections.findIndex((s) => heading(s) === '## Director session');
  assert.ok(at >= 0, 'no ## Director session section');
  assert.ok(at < sections.findIndex((s) => heading(s) === '## Trial'), 'not before ## Trial');
  const body = sections[at].slice('## Director session'.length).trim();
  assert.match(body, /^<!--(?:(?!-->)[\s\S])*-->$/);
  assert.match(body, /Director session: not used/);
});
