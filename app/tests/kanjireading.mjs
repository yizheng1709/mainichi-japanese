// Kanji readings: kanji you keep seeing get "how is X read in this word?" review cards (2 a day), with every reading
// and an example word after you answer; the Kanji tab card lists readings and can add them to reviews.
// usage: node tests/kanjireading.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(() => {
  if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1');
  const e = n => ({ f: '2026-12-01', n, w: [] });
  localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: {}, kanji: { 生: e(9), 大: e(7), 食: e(5), 一: e(1) } }));
  speechSynthesis.speak = () => {};
});
await page.goto(url);
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
await page.waitForFunction(() => Object.keys(JSON.parse(localStorage.getItem('mainichi-jp-v1')).items).some(k => k.startsWith('kr:')), null, { timeout: 5000 }).catch(() => {});
let s = await st();
const kr = Object.keys(s.items).filter(k => k.startsWith('kr:'));
check('2 kanji readings added today', kr.length === 2, kr.join(','));
check('most-seen kanji first', kr.includes('kr:生') && kr.includes('kr:大'), kr.join(','));
check('rarely seen kanji not added', !kr.includes('kr:一'));
// reload: still only 2 for today
await page.reload(); await page.waitForTimeout(800);
s = await st();
check('no more than 2 a day', Object.keys(s.items).filter(k => k.startsWith('kr:')).length === 2);
// review them
await page.click('#v-today button.step[data-step="review"]');
await page.waitForSelector('#kr .krw', { timeout: 5000 });
check('card asks how the kanji is read in a word', /How is (生|大) read in this word\?/.test(await page.textContent('#kr')));
check('label says Kanji reading', /Kanji reading/.test(await page.textContent('#v-today .ctop')));
const n = (await page.$$('#kr .opts button')).length;
check('3–4 reading options', n >= 3 && n <= 4, String(n));
const opts = await page.$$eval('#kr .opts button', b => b.map(x => x.textContent));
check('options are all different', new Set(opts).size === opts.length, opts.join(','));
await page.click('#kr .opts button');
await page.waitForSelector('#krv');
check('verdict shows the word with its reading', /[ぁ-ゖ]/.test(await page.textContent('#krv')));
check('every reading with an example word', (await page.$$('#kr .kre')).length >= 2 && /音 on/.test(await page.textContent('#kr .krlist')));
await page.click('#kr button[data-g]');
await page.waitForSelector('#kr .krw', { timeout: 5000 });
check('second kanji reading card', /How is/.test(await page.textContent('#kr')));
// Kanji tab: readings on a kanji's card, + Review its readings
await page.click('#tabs button[data-t="kanji"]');
await page.click('#v-kanji [data-kv="seen"], #v-kanji .kseg button:first-child').catch(() => {});
await page.waitForTimeout(200);
const btn = await page.$('#v-kanji .kgrid button');
await btn.click();
await page.waitForSelector('#kreads', { timeout: 5000 }).catch(() => {});
check('kanji card shows its readings', !!(await page.$('#kreads')) && /Readings/.test(await page.textContent('#kreads')));
const add = await page.$('#kradd');
if (add && !(await add.isDisabled())) { await add.click(); await page.waitForTimeout(100); check('+ Review its readings', /in reviews/.test(await page.textContent('#kradd'))); }
else check('add button present or already added', !!add);
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
