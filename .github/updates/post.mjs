/** Posts the release notes of the version that players just got. update-posts.yml runs it. */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

/** Discord refuses a longer message. */
export const MOST = 2000;
const NOTES = 'https://github.com/Foolio1000/nl-companion-dist/blob/main/CHANGELOG.md';
const SHAPE = /^\d+\.\d+\.\d+$/;

export function newer(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
}

/** The version a line is the heading of, null for another heading, undefined for any other line. */
const heading = (line) => (/^##? /.test(line) ? (/^## (\d+\.\d+\.\d+)\s*$/.exec(line)?.[1] ?? null) : undefined);

/**
 * The notes of `now` and of every older version that wasn't in the notes players had, as lines.
 * Numbers alone don't tell: after going back, players can have a higher number than a version they never got.
 */
export function notesOf(changelog, now, old) {
  const had = old === null ? null : new Set(old.split(/\r?\n/).map(heading));
  const out = [];
  let on = false;
  for (const line of changelog.split(/\r?\n/)) {
    const v = heading(line);
    if (v !== undefined) on = v !== null && (v === now || (had !== null && !had.has(v) && newer(now, v)));
    else if (on && line.trim()) out.push(line);
  }
  return out;
}

/** The post. Notes that don't fit are left out after a whole line. */
export function postOf(version, notes) {
  const first = `**Companion ${version} is out**`;
  const last = `Your copy updates itself. All release notes: <${NOTES}>`;
  const more = '- And more';
  const text = (lines) => [first, ...lines, last].join('\n');
  if (text(notes).length <= MOST) return text(notes);
  let n = notes.length;
  while (n && text([...notes.slice(0, n), more]).length > MOST) n--;
  return text(n ? [...notes.slice(0, n), more] : []);
}

/** Never says the address: whoever has it can post in the channel. */
export async function send(webhook, content, ask = fetch, wait = (ms) => new Promise((r) => { setTimeout(r, ms); })) {
  if (!/^https:\/\/((canary|ptb)\.)?discord(app)?\.com\/api\/(v\d+\/)?webhooks\/\d+\/[\w-]+$/.test(webhook)) throw new Error('The secret isn’t a Discord webhook address');
  // Pings nobody, whatever the notes say, and shows no previews of links.
  const message = { username: 'Nexus Legacy Companion', content, allowed_mentions: { parse: [] }, flags: 4 };
  for (let n = 1; ; n++) {
    let res;
    try {
      res = await ask(`${webhook}?wait=true`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(message), redirect: 'error', signal: AbortSignal.timeout(20_000) });
    } catch {
      // It may have arrived, so it isn't sent again.
      throw new Error('Discord didn’t answer. Look in the channel before you run this again');
    }
    if (res.ok) return;
    // The post may be there all the same, as with no answer.
    if (res.status >= 500) throw new Error(`Discord had a fault: ${res.status}. Look in the channel before you run this again`);
    const answer = await res.json().catch(() => null);
    // A forum channel wants a title. The first line is that, and the rest is the post.
    if (answer?.code === 220001 && !message.thread_name) {
      const [first, ...rest] = content.split('\n');
      message.thread_name = first.replaceAll('*', '').slice(0, 100);
      message.content = rest.join('\n').trim();
      continue;
    }
    // Discord's own number for the fault says what to change.
    const why = Number.isInteger(answer?.code) ? `, Discord's code ${answer.code}` : '';
    if (n === 4 || res.status !== 429) throw new Error(`Discord refused the post: ${res.status}${why}${res.status === 404 || res.status === 401 ? '. The webhook was deleted or its address is wrong' : ''}`);
    const said = Number(answer?.retry_after ?? NaN);
    await wait(Math.min(Number.isFinite(said) ? said * 1000 + 500 : 5000 * n, 60_000));
  }
}

/** What to post, or null when players got nothing newer. `before` holds the version and notes from before, or null when it is run by hand. */
export function plan(changelog, now, before) {
  if (!SHAPE.test(now)) throw new Error('version.json holds no version');
  if (before !== null && !newer(now, before.version)) return null;
  const notes = notesOf(changelog, now, before && before.changelog);
  if (!notes.length) throw new Error(`CHANGELOG.md has no notes for ${now}`);
  return postOf(now, notes);
}

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const { CHANNEL, WEBHOOK, BEFORE } = process.env;
  try {
    if (!WEBHOOK) {
      const text = `No address in the secret ${CHANNEL}, so nothing is posted.`;
      if (!BEFORE) throw new Error(text);
      // The public channel comes later, so its secret may be missing.
      console.log(CHANNEL === 'DISCORD_WEBHOOK' ? `::warning::${text}` : text);
    } else {
      const version = (text) => JSON.parse(text).version;
      const now = version(readFileSync('version.json', 'utf8'));
      const then = (file) => execFileSync('git', ['show', `${BEFORE}:${file}`], { encoding: 'utf8' });
      const before = BEFORE ? { version: version(then('version.json')), changelog: then('CHANGELOG.md') } : null;
      const post = plan(readFileSync('CHANGELOG.md', 'utf8'), now, before);
      if (!post) console.log(`Players had ${before.version} already, so nothing is posted.`);
      else {
        console.log(post);
        await send(WEBHOOK.trim(), post);
        console.log('Posted.');
      }
    }
  } catch (e) {
    console.error(`::error::${e.message}`);
    process.exitCode = 1;
  }
}
