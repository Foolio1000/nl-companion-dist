import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changes, mail, served } from './live.mjs';

const files = (players, early, install) => ({ 'version.json': `{"version":"${players}"}`, 'early.json': `{"version":"${early}"}`, 'nl-companion.user.js': `// ==UserScript==\n// @version      ${install}\n` });
const diff = (a, b) => changes((f) => a[f] ?? null, (f) => b[f] ?? null);
const said = (a, b) => mail(diff(a, b), true, 'D', false);

test('each way a version goes live has its own words', () => {
  const was = files('1.3.0', '1.3.0', '1.3.0');
  assert.equal(said(was, files('1.3.0', '1.3.1', '1.3.0')), '@D\n\n**1.3.1 is live in your Chrome.** Players don’t have it yet.');
  assert.equal(said(files('1.3.0', '1.3.1', '1.3.0'), files('1.3.1', '1.3.1', '1.3.0')), '@D\n\n**1.3.1 is live for players.** Their copies update by themselves.');
  assert.equal(said(was, files('1.3.2', '1.3.2', '1.3.0')), '@D\n\n**1.3.2 is live for players.** Their copies update by themselves.', 'to everyone at once');
  assert.equal(said(was, files('1.3.0', '1.3.0', '1.3.1')), '@D\n\n**New installs now get 1.3.1.**');
  assert.equal(diff(files('1.3.1', '1.3.1', '1.3.1'), files('1.3.1', '1.3.2', '1.3.1')).length, 1);
  assert.equal(diff(files('1.3.0', '1.3.1', '1.3.0'), files('1.3.0', '1.3.2', '1.3.1')).length, 2);
});
test('nothing without a new version, and a fault when a file holds none', () => {
  const was = files('1.3.0', '1.3.1', '1.3.0');
  assert.deepEqual(diff(was, was), []);
  assert.throws(() => diff(was, files('x', '1.3.1', '1.3.0')), /version\.json holds no version/);
});
test('it waits until the file is really served, through faults and old copies', async () => {
  const list = diff(files('1.3.0', '1.3.0', '1.3.0'), files('1.3.0', '1.3.1', '1.3.0'));
  const answers = [() => Promise.reject(new Error('down')), () => new Response('', { status: 503 }), () => new Response('{"ver'), () => new Response('{"version":"1.3.0"}'), () => new Response('{"version":"1.3.1"}')];
  let waits = 0;
  assert.equal(await served(list, 'https://x', async () => answers.shift()(), async () => { waits++; }), true);
  assert.equal(waits, 4);
  assert.equal(await served(list, 'https://x', async () => new Response('{"version":"1.3.0"}'), async () => {}, 3), false);
  assert.match(mail(list, false, 'D', true), /^TEST, nothing went live\. @D[^]*still shows the old version/);
});
