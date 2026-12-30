import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { MOST, newer, notesOf, plan, postOf, send } from './post.mjs';

const LOG = '# Release notes\n\n## 1.3.2\n\n- Two\n  - More of two\n- Three\n\n## 1.3.1\n\n- One\n\n## 1.3.0\n\nThe first version.\n\n# Test versions\n\n## 1.2.55\n\n- Old\n';
const HOOK = 'https://discord.com/api/webhooks/123/ab-C_d';
const LINK = 'Your copy updates itself. All release notes: <https://github.com/Foolio1000/nl-companion-dist/blob/main/CHANGELOG.md>';

/** The notes as they were when `v` was the newest version. */
const upTo = (v) => { const i = LOG.indexOf(`## ${v}\n`); return `# Release notes\n\n${LOG.slice(i)}`; };
const had = (v) => ({ version: v, changelog: upTo(v) });

test('the approved post', () => {
  const old = '## 1.2.52\n\n- Old\n';
  assert.equal(plan(`# Release notes\n\n## 1.2.53\n\n- Buildings: Cancel.\n\n${old}`, '1.2.53', { version: '1.2.52', changelog: `# Release notes\n\n${old}` }), `**Companion 1.2.53 is out**\n- Buildings: Cancel.\n${LINK}`);
});
test('all versions players skipped are in it, and only those', () => {
  assert.deepEqual(notesOf(LOG, '1.3.2', upTo('1.3.0')), ['- Two', '  - More of two', '- Three', '- One']);
  assert.deepEqual(notesOf(LOG, '1.3.1', upTo('1.3.0')), ['- One']);
  assert.deepEqual(notesOf(LOG, '1.3.0', '# Release notes\n\n## 1.2.55\n\n- Old\n'), ['The first version.']);
  assert.deepEqual(notesOf(LOG, '1.3.0', null), ['The first version.'], 'by hand: the current version alone');
  assert.equal(newer('1.3.10', '1.3.9'), true);
});
test('after going back, a version players never got is still told', () => {
  // 1.3.2 went to the first copy only, then players went back from 1.3.1 as 1.3.3.
  const before = '# Release notes\n\n## 1.3.3\n\n- Back\n\n## 1.3.1\n\n- One\n';
  const now = '# Release notes\n\n## 1.3.4\n\n- Four\n\n## 1.3.3\n\n- Back\n\n## 1.3.2\n\n- Two\n\n## 1.3.1\n\n- One\n';
  assert.match(plan(now, '1.3.4', { version: '1.3.3', changelog: before }), /out\*\*\n- Four\n- Two\nYour/);
});
test('nothing when players got nothing newer, and a fault when there are no notes', () => {
  assert.equal(plan(LOG, '1.3.2', had('1.3.2')), null);
  assert.equal(plan(LOG, '1.3.1', had('1.3.2')), null);
  assert.throws(() => plan(LOG, '1.4.0', had('1.3.2')), /no notes/);
  assert.throws(() => plan(LOG, undefined, null), /no version/);
});
test('too long: cut after a whole line, and never over the limit', () => {
  const lines = Array.from({ length: 40 }, (_, i) => `- ${i} ${'x'.repeat(90)}`);
  const post = postOf('1.3.2', lines);
  assert.ok(post.length <= MOST && post.length > MOST - 120, String(post.length));
  const got = post.split('\n');
  assert.deepEqual(got.slice(1, -2), lines.slice(0, got.length - 3));
  assert.equal(got.at(-2), '- And more');
  assert.equal(got.at(-1), LINK);
  assert.equal(postOf('1.3.2', ['x'.repeat(3000)]), `**Companion 1.3.2 is out**\n${LINK}`);
});
test('it pings nobody, waits when Discord says so, and never sends twice after no answer', async () => {
  const seen = []; const waits = [];
  const answers = [[429, { retry_after: 1.5 }], [429, {}], [200, {}]];
  await send(HOOK, 'hello @everyone', async (url, o) => { seen.push([url, JSON.parse(o.body)]); const [status, j] = answers.shift(); return Response.json(j, { status }); }, async (ms) => { waits.push(ms); });
  assert.equal(seen.length, 3);
  assert.equal(seen[0][0], `${HOOK}?wait=true`);
  assert.deepEqual(seen[0][1], { username: 'Nexus Legacy Companion', content: 'hello @everyone', allowed_mentions: { parse: [] }, flags: 4 });
  assert.deepEqual(waits, [2000, 10_000]);
  let n = 0;
  await assert.rejects(send(HOOK, 'x', async () => { n++; throw new Error(`failed for ${HOOK}`); }), (e) => !e.message.includes('ab-C_d') && /Look in the channel/.test(e.message));
  assert.equal(n, 1);
  await assert.rejects(send(HOOK, 'x', async () => { n++; return new Response('', { status: 404 }); }), /deleted/);
  assert.equal(n, 2, 'a refusal isn’t tried again');
  await assert.rejects(send(HOOK, 'x', async () => { n++; return new Response('', { status: 504 }); }), /504.*Look in the channel/);
  assert.equal(n, 3, 'it may have arrived');
  await assert.rejects(send(HOOK, 'x', async () => { n++; return Response.json({ retry_after: 1 }, { status: 429 }); }, async () => {}), /429/);
  assert.equal(n, 7);
});
test('in a forum channel the first line is the title, and nothing is said twice', async () => {
  const sent = [];
  const forum = async (_, o) => { const b = JSON.parse(o.body); sent.push(b); return b.thread_name ? new Response('{}') : Response.json({ code: 220001 }, { status: 400 }); };
  await send(HOOK, '**Companion 1.3.1 is out**\n- One\n\nLast', forum);
  assert.equal(sent.length, 2);
  assert.equal(sent[1].thread_name, 'Companion 1.3.1 is out');
  assert.equal(sent[1].content, '- One\n\nLast');
  assert.deepEqual(sent[1].allowed_mentions, { parse: [] });
  let n = 0;
  await assert.rejects(send(HOOK, 'a\nb', async () => { n++; return Response.json({ code: 220001 }, { status: 400 }); }), /220001/);
  assert.equal(n, 2, 'only once more');
});
test('only a Discord address gets the post', async () => {
  for (const bad of ['http://discord.com/api/webhooks/1/a', 'https://discord.com.evil.example/api/webhooks/1/a', 'https://example.com/', `${HOOK}?thread_id=1`, `${HOOK}\nx`]) await assert.rejects(send(bad, 'x', async () => assert.fail('asked')), /isn’t a Discord/);
});
test('the whole step: the version before comes from the commit before', () => {
  const dir = mkdtempSync(join(tmpdir(), 'posts-'));
  const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: dir, encoding: 'utf8' }).trim();
  const run = (env) => spawnSync(process.execPath, ['post.mjs'], { cwd: dir, encoding: 'utf8', env: { ...process.env, CHANNEL: 'DISCORD_WEBHOOK', WEBHOOK: '', BEFORE: '', ...env } });
  copyFileSync(new URL('post.mjs', import.meta.url), join(dir, 'post.mjs'));
  git('init', '-q');
  const commit = (v) => { writeFileSync(join(dir, 'version.json'), JSON.stringify({ version: v })); writeFileSync(join(dir, 'CHANGELOG.md'), upTo(v)); git('add', '.'); git('commit', '-qm', v); return git('rev-parse', 'HEAD'); };
  const a = commit('1.3.0');
  commit('1.3.2');
  assert.match(run({ BEFORE: a }).stdout, /::warning::No address in the secret DISCORD_WEBHOOK,/);
  assert.match(run({ BEFORE: a, CHANNEL: 'DISCORD_WEBHOOK_PUBLIC' }).stdout, /^No address/);
  assert.equal(run({}).status, 1, 'by hand, a missing address is a fault');
  // A wrong address stops it after the text is shown, so nothing leaves this machine.
  const r = run({ BEFORE: a, WEBHOOK: 'https://example.com/secret-part' });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /1\.3\.2 is out\*\*\n- Two\n {2}- More of two\n- Three\n- One\nYour copy/);
  assert.match(r.stderr, /::error::The secret isn’t/);
  assert.doesNotMatch(r.stdout + r.stderr, /secret-part/);
  assert.match(run({ BEFORE: git('rev-parse', 'HEAD'), WEBHOOK: 'x' }).stdout, /had 1\.3\.2 already/);
  assert.equal(run({ BEFORE: '0'.repeat(40), WEBHOOK: 'x' }).status, 1);
});
