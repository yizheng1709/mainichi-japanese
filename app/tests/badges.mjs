// Badges: a newly earned tier pops up a toast, which opens the Badges tab with the tier and its date.
// usage: node tests/badges.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), page = await browser.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1');
  const day = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  // 4 study days in a row, but the streak badge not recorded yet
  localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: Object.fromEntries([0, 1, 2, 3].map(n => [day(n), { r: 5, n: 0 }])) }));
});
await page.goto(url);
const toast = await page.waitForSelector('#toast button', { timeout: 5000 }).catch(() => null);
const text = toast ? await toast.textContent() : '';
check('toast for the new badge', /Badge unlocked: Daily habit/.test(text), text);
if (toast) await toast.click();
await page.waitForSelector('#v-badges .ach');
check('toast opens the Badges tab', await page.evaluate(() => !document.querySelector('#v-badges').classList.contains('hidden')));
const card = await page.evaluate(() => [...document.querySelectorAll('#v-badges .ach')].find(c => /Daily habit/.test(c.textContent))?.textContent || '');
check('badge shows its tier and date', /Bronze · next: Silver · [A-Z][a-z]{2} \d+/.test(card), card);
check('no stray characters', await page.evaluate(() => [...document.querySelectorAll('#v-badges .ach .small.mute')].every(e => /^(Earned|Not yet|(Not yet|[A-Z][a-z]+) · (complete|next: [A-Z][a-z]+))( · [A-Z][a-z]{2} \d+)?$/.test(e.textContent))));
const before = await page.textContent('#v-badges .rankc');
await page.reload(); await page.click('#tabs button[data-t="badges"]');
check('earned tier is saved', (await page.textContent('#v-badges .rankc')) === before);
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
