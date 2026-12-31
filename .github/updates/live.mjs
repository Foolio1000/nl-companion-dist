/** Tells David by email what just went live. live.yml runs it. Claude has no part in it. */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const SHAPE = /^\d+\.\d+\.\d+$/;
const json = (text) => JSON.parse(text).version;

/** Each file that puts a version in someone's hands, how to read its version, and what to say. */
export const FILES = [
  { file: 'version.json', read: json, says: (v) => `**${v} is live for players.** Their copies update by themselves.` },
  { file: 'early.json', read: json, says: (v) => `**${v} is live in your Chrome.** Players don’t have it yet.` },
  { file: 'nl-companion.user.js', read: (text) => /^\/\/ @version\s+(\S+)/m.exec(text)?.[1], says: (v) => `**New installs now get ${v}.**` },
];

/** What changed between two commits, as [{ file, version, read, says }]. `then` and `now` give a file's text, or null when it isn't there. */
export function changes(then, now) {
  const version = (f, text) => {
    if (text === null) return null;
    const v = f.read(text);
    if (!SHAPE.test(v)) throw new Error(`${f.file} holds no version`);
    return v;
  };
  const all = FILES.map((f) => ({ ...f, before: version(f, then(f.file)), version: version(f, now(f.file)) }));
  const players = all[0].version;
  return all.filter((f) => f.version !== null && f.version !== f.before)
    // When players get the same version, the line about them says it all.
    .filter((f) => f.file !== 'early.json' || f.version !== players);
}

/** Asks for each file until it holds its new version. True when all do. GitHub keeps old copies for about 5 minutes. */
export async function served(list, base, ask = fetch, wait = (ms) => new Promise((r) => { setTimeout(r, ms); }), tries = 40) {
  let left = list;
  for (let n = 1; ; n++) {
    const still = [];
    for (const f of left) {
      const text = await ask(`${base}/${f.file}`, { signal: AbortSignal.timeout(20_000) }).then((r) => (r.ok ? r.text() : null)).catch(() => null);
      let v = null;
      // A half-written answer counts as not there yet.
      try { v = text && f.read(text); } catch { /* asked again */ }
      if (v !== f.version) still.push(f);
    }
    left = still;
    if (!left.length) return true;
    if (n === tries) return false;
    await wait(20_000);
  }
}

export function mail(list, ok, who, test) {
  const lines = [`${test ? 'TEST, nothing went live. ' : ''}@${who}`, ...list.map((f) => f.says(f.version))];
  if (!ok) lines.push('GitHub’s download address still shows the old version after a quarter of an hour, so it may arrive later.');
  return lines.join('\n\n');
}

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const { BEFORE, SHA, REF, REPO, OWNER, GH_TOKEN } = process.env;
  try {
    const then = (file) => { try { return execFileSync('git', ['show', `${BEFORE}:${file}`], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
    // Without the commit before, every file would look new.
    execFileSync('git', ['cat-file', '-e', `${BEFORE}^{commit}`]);
    const list = changes(then, (file) => readFileSync(file, 'utf8'));
    if (!list.length) console.log('No version changed, so nothing is sent.');
    else {
      const ok = await served(list, `https://raw.githubusercontent.com/${REPO}/${REF}`);
      const body = mail(list, ok, OWNER, REF !== 'main');
      console.log(body);
      // A comment on the release's commit that names someone is an email to them.
      const res = await fetch(`https://api.github.com/repos/${REPO}/commits/${SHA}/comments`, { method: 'POST', headers: { authorization: `Bearer ${GH_TOKEN}`, accept: 'application/vnd.github+json' }, body: JSON.stringify({ body }) });
      if (!res.ok) throw new Error(`GitHub refused the comment: ${res.status} ${await res.text()}`);
      console.log('Sent.');
    }
  } catch (e) {
    console.error(`::error::${e.message}`);
    process.exitCode = 1;
  }
}
