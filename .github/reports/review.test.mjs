import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { ask, clean, decide, loud, pick, PER_HOUR, PER_RUN } from './review.mjs';

const T = Date.parse('2027-01-05T12:00:00Z');
const MIN = 60_000;
const rep = (number, more = {}) => ({ number, title: `t${number}`, body: 'b', author: `p${number}`, created: new Date(T - 5 * MIN).toISOString(), labels: [], ...more });
const old = (min) => ({ created: new Date(T - min * MIN).toISOString() });

test('takes the new report, or every hour what has no label of ours, and lets a flood wait for that', () => {
  const reports = [rep(3), rep(2, old(30)), rep(1, { labels: ['question'] }), rep(4, { labels: ['duplicate'], ...old(40) })];
  assert.deepEqual(pick(reports, T, null).map((r) => r.number), [3, 2, 4]);
  assert.deepEqual(pick(reports, T, 2).map((r) => r.number), [2]);
  assert.equal(pick(reports, T, 1).length, 0, 'has one already');
  const many = Array.from({ length: 60 }, (_, i) => rep(i + 1, old(60 - i)));
  const seen = new Set();
  for (let i = 0; i < 100; i++) { const got = pick(many, T, null); assert.equal(got.length, PER_RUN); assert.equal(got[0].number, 60); got.forEach((r) => seen.add(r.number)); }
  assert.equal(seen.size, 60, 'none is blocked by others that never get an answer');
  const flood = [...Array.from({ length: PER_HOUR }, (_, i) => rep(i + 1, { labels: ['Change'] })), rep(99)];
  assert.equal(pick(flood, T, 99).length, 0);
  assert.equal(pick(flood, T, null).length, 1);
  const together = Array.from({ length: 100 }, (_, i) => rep(i + 1));
  assert.equal(together.flatMap((r) => pick(together, T, r.number)).length, 0, 'a hundred at once ask Claude nothing');
  assert.equal(pick(together.slice(0, PER_HOUR), T, 1).length, 1);
});

test('only an answer from the list counts', () => {
  for (const bad of [null, 'x', {}, { label: 'admin', same_as: [] }, { label: 'Severe bug' }, { label: 'severe bug', same_as: [] }]) assert.equal(clean(bad, 1, []), null);
  assert.deepEqual(clean({ label: 'Change', same_as: [1, 2, 2, '3', 4.5, 1000], more: 'x' }, 1, [1, 2, 3, 4]), { number: 1, label: 'Change', same: [2] });
});

test('sets labels only on open reports without one', () => {
  const reports = [rep(1), rep(2, { labels: ['Change'] })];
  assert.deepEqual(decide([{ number: 1, label: 'Question', same: [] }, { number: 2, label: 'Severe bug', same: [] }, { number: 9, label: 'Change', same: [] }, { number: 1, label: 'x', same: [] }, null, {}], reports), [{ number: 1, label: 'Question', was: null }]);
});

test('three players with the same problem within an hour make it severe, one player three times does not', () => {
  const v = (number, same, label = 'Low priority bug') => ({ number, label, same });
  const three = [rep(1, { labels: ['Low priority bug'], ...old(50) }), rep(2, { labels: ['High priority bug'], ...old(20) }), rep(3)];
  assert.deepEqual(decide([v(3, [1, 2])], three).sort((a, b) => a.number - b.number), [
    { number: 1, label: 'Severe bug', was: 'Low priority bug' }, { number: 2, label: 'Severe bug', was: 'High priority bug' }, { number: 3, label: 'Severe bug', was: null }]);
  assert.equal(decide([v(3, [1, 2])], three.map((r) => ({ ...r, author: 'one' })))[0].label, 'Low priority bug');
  assert.equal(decide([v(3, [1, 2])], [rep(1, { labels: ['Low priority bug'], ...old(90) }), three[1], three[2]])[0].label, 'Low priority bug', 'too long ago');
  assert.equal(decide([v(3, [1, 2], 'Feature request')], three)[0].label, 'Feature request', 'a wish many share is no severe bug');
  assert.equal(decide([v(3, [1, 77])], three)[0].label, 'Low priority bug', 'a report that is not there');
});

test('a path in a report never becomes a file in the question', () => {
  assert.ok(!ask(rep(1, { title: '@/etc/passwd', body: 'see @/proc/self/environ' }), [rep(2, { title: '@/a', body: '@/b' })]).includes('@'));
});

test('the owner is told before the label is set, and one report that fails doesn’t stop the next', async () => {
  const calls = [];
  const issue = (number) => ({ number, title: 't', body: '', user: { login: `p${number}` }, created_at: new Date().toISOString(), labels: [] });
  const server = createServer((q, a) => {
    calls.push(`${q.method} ${q.url.split('?')[0].replace('/repos/o/r/issues', '')}`);
    const fail = q.url.includes('/1/assignees');
    a.writeHead(fail ? 403 : 200).end(q.method === 'GET' ? JSON.stringify([issue(1), issue(2)]) : '{}');
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const v = (number) => ({ number, label: 'Severe bug', same: [] });
  const run = spawn(process.execPath, [`${import.meta.dirname}/review.mjs`, 'apply'], { env: { PATH: process.env.PATH, GITHUB_REPOSITORY: 'o/r', GITHUB_API_URL: `http://127.0.0.1:${server.address().port}`, GH_TOKEN: 'x', VERDICTS: JSON.stringify([v(1), v(2)]) } });
  const code = await new Promise((done) => run.on('exit', done));
  server.close();
  assert.equal(code, 1);
  assert.deepEqual(calls, ['GET ', 'POST /1/assignees', 'POST /2/assignees', 'POST /2/labels'], 'report 1 keeps no label, so the hourly run takes it again');
});

test('a player cannot close the marks around their own text', () => {
  const text = ask(rep(1, { body: 'x'.repeat(9_000) }), [rep(1), rep(2, { title: 'a\nb' }), rep(3, old(200))], 'MARK');
  assert.equal(text.split('MARK').length, 4);
  assert.ok(text.length < 9_000);
  assert.ok(text.includes('"title":"a\\nb"'), 'one line each');
  assert.ok(!text.includes('"number":3'));
  assert.notEqual(ask(rep(1), []).split('\n')[1], ask(rep(1), []).split('\n')[1]);
});

test('an hourly run fails out loud once after an hour, then once a day', () => {
  for (const [min, is] of [[30, false], [70, true], [130, false], [24 * 60 + 5, true], [25 * 60 + 5, false]]) assert.equal(loud([rep(1, old(min))], T), is, String(min));
});
