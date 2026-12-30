/** Posts the approved announcement, and no other text. announce.yml runs it. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { send } from './post.mjs';

const APPROVED = 'c1cddad0b243a3981e171ad89408399c4567e8cabdd0bef1fc018ec0a0d6b994';
try {
  const { text } = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).inputs;
  if (createHash('sha256').update(text).digest('hex') !== APPROVED) throw new Error('This isn’t the approved text, so nothing is posted');
  if (!process.env.WEBHOOK) throw new Error('No address in the secret DISCORD_WEBHOOK, so nothing is posted');
  await send(process.env.WEBHOOK.trim(), text);
  console.log('Posted.');
} catch (e) {
  console.error(`::error::${e.message}`);
  process.exitCode = 1;
}
