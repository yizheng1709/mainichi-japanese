// Phrases tab: search and filters, "I know it" and undo (restoring earlier progress), the order builder box,
// and filters starting fresh when the tab reopens.
// usage: node tests/phrases.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  if (!sessionStorage.getItem('s')) { sessionStorage.setItem('s', 1); localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, savedAt: 1, items: { daijoubu: { ivl: 2, ease: 2.5, reps: 2, lapses: 1, due: 5 } } })); }
});
await page.goto(url);
const V = '#v-deck', count = s => page.evaluate(s => document.querySelectorAll(s).length, s), txt = s => page.textContent(s);
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
const row = id => `${V} .drow:has([data-k="${id}"])`;
await page.click('#tabs button[data-t="deck"]');

const all = await count(`${V} [data-k]`);
check('every phrase listed', all > 400 && new RegExp(`^${all} phrases`).test(await txt(`${V} p.mute`)), all);
await page.fill('#fq', 'excuse me');
check('search by English', (await count(`${V} [data-k]`)) >= 1 && (await count(`${V} [data-k]`)) < 20 && !!(await page.$(row('sumimasen'))));
await page.fill('#fq', 'すみません');
check('search by Japanese', !!(await page.$(row('sumimasen'))));
await page.fill('#fq', 'zzzzqqq');
check('no match message', /No phrases match/.test(await txt(`${V} #dl`)));
await page.fill('#fq', '');
await page.selectOption('#ft', 'konbini');
const kon = await count(`${V} [data-k]`);
check('topic filter', kon > 3 && kon < all);
await page.selectOption('#ft', '_heard');
check("things you'll hear (with the badge)", (await count(`${V} [data-k]`)) > 0 && (await count(`${V} .drow .heard`)) === (await count(`${V} [data-k]`)));
await page.selectOption('#ft', '');
await page.selectOption('#fs', 'learning');
check('status filter', (await count(`${V} [data-k]`)) === 1 && !!(await page.$(row('daijoubu'))));
await page.selectOption('#fs', '');

/* I know it / undo */
await page.click(`${row('sumimasen')} [data-k]`);
let s = await st();
check('I know it: a 7-day interval', s.items.sumimasen.ivl === 7 && s.items.sumimasen.mk && (await txt(`${row('sumimasen')} .st`)) === 'known' && (await txt(`${row('sumimasen')} [data-k]`)) === 'Known ✓');
await page.click(`${row('sumimasen')} [data-k]`);
check('undo: back to new', !(await st()).items.sumimasen && (await txt(`${row('sumimasen')} .st`)) === 'new');
await page.click(`${row('daijoubu')} [data-k]`);
await page.click(`${row('daijoubu')} [data-k]`);
s = await st();
check('undo restores earlier progress', s.items.daijoubu.ivl === 2 && s.items.daijoubu.lapses === 1 && !s.items.daijoubu.mk);
await page.selectOption('#fs', 'known');
check('known filter follows changes', (await count(`${V} [data-k]`)) === 0);
await page.selectOption('#fs', '');

/* order builder box */
await page.click(`${V} [data-ob]`);
check('order builder opens', (await count(`${V} .obwrap .ob`)) === 1 && (await page.getAttribute(`${V} [data-ob]`, 'aria-expanded')) === 'true');
await page.click(`${V} .obwrap [data-obi="0"]`);
check('and works', /お願/.test(await txt(`${V} .obwrap .obout`)));
await page.click(`${V} [data-ob]`);
check('closes', (await count(`${V} .obwrap .ob`)) === 0 && (await page.getAttribute(`${V} [data-ob]`, 'aria-expanded')) === 'false');

/* reopening the tab starts fresh */
await page.selectOption('#ft', 'konbini');
await page.click('#tabs button[data-t="today"]'); await page.click('#tabs button[data-t="deck"]');
check('reopening the tab clears filters', (await count(`${V} [data-k]`)) === all && (await page.inputValue('#ft')) === '');
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
