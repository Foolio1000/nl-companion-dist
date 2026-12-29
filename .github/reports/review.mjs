/**
 * The three steps behind .github/workflows/reports.yml.
 *
 *   gather  picks the new report, or once an hour every report that has no label of ours yet
 *   judge   asks Claude for one label for each. Claude gets no tools and can only answer in the form below
 *   apply   checks the answers against the list of labels, sets them, and assigns severe reports to the owner
 */
import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { appendFileSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const LABELS = ['Severe bug', 'High priority bug', 'Low priority bug', 'Change', 'Feature request', 'Question', 'Not planned'];
const [SEVERE] = LABELS;
const BUGS = LABELS.slice(0, 3);
const HOUR = 3_600_000;
/** Reports judged in one hourly run, and how many may come in an hour before new ones wait for it. Labelled or not: their runs start together. */
export const PER_RUN = 20;
export const PER_HOUR = 30;
/** This many different players with the same problem within an hour make it severe. */
export const SAME = 3;
/** The hourly run stops asking after this time, so what it has is written before GitHub ends the job. */
export const BUDGET = 9 * 60_000;
const TEXT = 8_000;
const START = 300;

const labelOf = (r) => LABELS.find((l) => r.labels.some((x) => x.toLowerCase() === l.toLowerCase())) ?? null;
const at = (r) => Date.parse(r.created);
const near = (a, b) => a.number !== b.number && Math.abs(at(a) - at(b)) <= HOUR;

/**
 * What this run judges: the new report `only`, or for the hourly run (null) the newest half and a random choice of the others,
 * so reports that never get an answer can't block the rest. In a flood, new reports wait for the hourly run.
 */
export const pick = (reports, now, only) => {
  const waiting = reports.filter((r) => !labelOf(r)).sort((a, b) => at(b) - at(a));
  if (only !== null) return reports.filter((r) => now - at(r) < HOUR).length > PER_HOUR ? [] : waiting.filter((r) => r.number === only);
  const newest = waiting.slice(0, PER_RUN / 2);
  const others = waiting.slice(PER_RUN / 2).map((r) => [Math.random(), r]).sort(([a], [b]) => a - b).map(([, r]) => r);
  return [...newest, ...others.slice(0, PER_RUN / 2)];
};

/** The other reports that are named in the question. */
export const offered = (report, reports) => reports.filter((r) => near(r, report)).slice(0, 30);

/** What Claude reads about one report. The marks around players' text can't be guessed by who wrote it. */
export const ask = (report, reports, mark = randomUUID()) => {
  const others = offered(report, reports);
  const text = [
    `The report to sort is between the two lines with ${mark}.`,
    mark,
    `Title: ${report.title}`,
    report.body.slice(0, TEXT),
    mark,
    others.length ? `Other reports from about the same hour, also written by players, one per line as JSON:` : 'There are no other reports from the same hour.',
    ...others.map((r) => JSON.stringify({ number: r.number, title: r.title, start: r.body.slice(0, START) })),
  ].join('\n');
  // Claude's command line puts a file in place of "@/path", also in what a player wrote.
  return text.replaceAll('@', '(at)');
};

/** Only answers in the right form count. Anything else leaves the report for the next run. */
export const clean = (answer, number, known) => {
  if (!answer || !LABELS.includes(answer.label) || !Array.isArray(answer.same_as)) return null;
  return { number, label: answer.label, same: [...new Set(answer.same_as.filter((n) => n !== number && known.includes(n)))] };
};

/** Which reports get which label. `reports` is fresh from GitHub, so the answers can't name anything that isn't there. */
export const decide = (verdicts, reports) => {
  const by = new Map(reports.map((r) => [r.number, r]));
  const set = new Map();
  const valid = verdicts.map((v) => clean({ label: v?.label, same_as: v?.same }, v?.number, [...by.keys()])).filter((v) => v && by.has(v.number) && !labelOf(by.get(v.number)));
  for (const v of valid) set.set(v.number, v.label);
  const now = (n) => set.get(n) ?? labelOf(by.get(n));
  for (const v of valid) {
    if (!BUGS.includes(v.label)) continue;
    const group = [v.number, ...v.same.filter((n) => by.has(n) && near(by.get(n), by.get(v.number)) && (now(n) === null || BUGS.includes(now(n))))];
    if (new Set(group.map((n) => by.get(n).author)).size >= SAME) for (const n of group) if (now(n) !== SEVERE) set.set(n, SEVERE);
  }
  return [...set].map(([number, label]) => ({ number, label, was: labelOf(by.get(number)) }));
};

/** GitHub emails the owner when an hourly run fails, so it fails once when a report waits over an hour, then once a day. */
export const loud = (waiting, now) => waiting.some((r) => { const h = Math.floor((now - at(r)) / HOUR); return h === 1 || (h > 0 && h % 24 === 0); });

const REPO = process.env.GITHUB_REPOSITORY;
const github = async (path, method = 'GET', body, tries = 3) => {
  const again = async (why) => {
    if (tries <= 1) throw new Error(why);
    await new Promise((done) => setTimeout(done, 3_000));
    return github(path, method, body, tries - 1);
  };
  const res = await fetch(`${process.env.GITHUB_API_URL ?? 'https://api.github.com'}/repos/${REPO}/${path}`, {
    method,
    headers: { authorization: `Bearer ${process.env.GH_TOKEN}`, accept: 'application/vnd.github+json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  }).catch(() => null);
  if (!res || res.status >= 500) return again(`GitHub couldn't be reached for ${method} ${path}`);
  if (!res.ok) throw new Error(`GitHub answered ${res.status} to ${method} ${path}`);
  return res.json();
};
const open = async () => {
  const all = [];
  for (let page = 1; page <= 5; page++) {
    const got = await github(`issues?state=open&sort=created&direction=desc&per_page=100&page=${page}`);
    all.push(...got.filter((i) => !i.pull_request).map((i) => ({ number: i.number, title: i.title, body: i.body ?? '', author: i.user?.login ?? '', created: i.created_at, labels: i.labels.map((l) => l.name) })));
    if (got.length < 100) break;
  }
  return all;
};
const say = (name, value) => { if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${value}\n`); };
const file = join(process.env.RUNNER_TEMP ?? tmpdir(), 'reports.json');
const only = process.env.REPORT ? Number(process.env.REPORT) : null;

const SHAPE = JSON.stringify({ type: 'object', properties: { label: { type: 'string', enum: LABELS }, same_as: { type: 'array', items: { type: 'integer' } } }, required: ['label', 'same_as'], additionalProperties: false });
/** One question to Claude, without tools, settings or files of this repository. Null when no usable answer came. */
export const claude = (question, number, known) => {
  const run = spawnSync('claude', ['-p', '--tools', '', '--strict-mcp-config', '--setting-sources', '', '--no-session-persistence', '--disable-slash-commands', '--output-format', 'json', '--json-schema', SHAPE, '--system-prompt', readFileSync(join(import.meta.dirname, 'rules.md'), 'utf8')], { input: question, encoding: 'utf8', timeout: 90_000, cwd: mkdtempSync(join(tmpdir(), 'report-')) });
  try {
    return clean(JSON.parse(run.stdout).structured_output, number, known);
  } catch {
    return null;
  }
};

const steps = {
  async gather() {
    const reports = await open();
    const waiting = pick(reports, Date.now(), only);
    writeFileSync(file, JSON.stringify({ reports, waiting }));
    say('count', waiting.length);
    console.log(`${waiting.length} to judge`);
  },
  judge() {
    const { reports, waiting } = JSON.parse(readFileSync(file, 'utf8'));
    const verdicts = [];
    const missed = [];
    const start = Date.now();
    for (const r of waiting) {
      if (Date.now() - start > BUDGET) break;
      const v = claude(ask(r, reports), r.number, offered(r, reports).map((o) => o.number));
      if (v) verdicts.push(v); else missed.push(r);
      console.log(`#${r.number}: ${v ? v.label : 'no answer, it waits for the next run'}`);
    }
    if (verdicts.length) say('verdicts', JSON.stringify(verdicts));
    if (loud(missed, Date.now())) {
      console.log('::warning::Reports are waiting without an answer. The owner has the steps to check');
      if (!verdicts.length) process.exitCode = 1;
    }
  },
  async apply() {
    const [owner] = REPO.split('/');
    for (const { number, label, was } of decide(JSON.parse(process.env.VERDICTS), await open())) {
      try {
        // The label comes after the owner is told: a report that has one is never looked at again.
        if (label === SEVERE) await github(`issues/${number}/assignees`, 'POST', { assignees: [owner] });
        await github(`issues/${number}/labels`, 'POST', { labels: [label] });
        if (was) await github(`issues/${number}/labels/${encodeURIComponent(was)}`, 'DELETE');
        console.log(`#${number}: ${label}`);
      } catch (e) {
        console.log(`#${number}: ${e.message}`);
        process.exitCode = 1;
      }
    }
  },
};
if (import.meta.main ?? process.argv[1] === import.meta.filename) await steps[process.argv[2]]();
