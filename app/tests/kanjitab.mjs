// Kanji tab: views, level filter, sort, a kanji's card (More words, + Add), the category quiz,
// writing practice's end screen, and practice from a Tango word.
// usage: node tests/kanjitab.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => { if (!sessionStorage.getItem('s')) { sessionStorage.setItem('s', 1); localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, kanji: { 日: { f: '2026-12-01', n: 3, w: ['日本'] }, 水: { f: '2026-12-10', n: 1, w: [] } }, kw: { 日本: { r: 'にほん', p: '日本です' } } })); } });
await page.goto(url);
const V = '#v-kanji', txt = s => page.textContent(s), count = s => page.evaluate(s => document.querySelectorAll(s).length, s);
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
await page.click('#tabs button[data-t="kanji"]');

/* Seen */
check('opens on Seen when you have kanji', (await page.getAttribute(`${V} [data-kv="seen"]`, 'aria-pressed')) === 'true');
check('lists seen kanji, newest first', (await page.$$eval(`${V} [data-k]`, b => b.map(x => x.dataset.k).join(''))) === '水日');
await page.selectOption('#ksort', 'most');
check('sort by most seen', (await page.$$eval(`${V} [data-k]`, b => b.map(x => x.dataset.k).join(''))) === '日水');
await page.click(`${V} [data-k="日"]`);
await page.waitForSelector(`${V} #kdet .kseg`);
check('card: header', /first seen 2026-12-01 · seen ×3/.test(await txt(`${V} #kdet .ctop`)));
check('card: word it appeared in, with reading', /日本にほん/.test(await txt(`${V} #kdet .drow:not(.kre) .j`)) && /in: 日本です/.test(await txt(`${V} #kdet`)));
await page.waitForSelector(`${V} #kcmb h3`);
check('More words loads', /More words with 日/.test(await txt(`${V} #kcmb h3`)) && (await count(`${V} #kcmb [data-kwa]`)) > 0);
const before = Object.keys((await st()).items).length;
await page.click(`${V} #kcmb [data-kwa="0"]`);
check('+ Add puts a word in reviews', Object.keys((await st()).items).length === before + 1 && (await txt(`${V} #kcmb [data-kwa="0"]`)) === '✓' && await page.isDisabled(`${V} #kcmb [data-kwa="0"]`));
await page.click(`${V} [data-klv="1"]`);
check('level filter', (await count(`${V} [data-k]`)) === 0 && /None seen at N1/.test(await txt(V)) && !(await page.$(`${V} #kdet .card`)));
await page.click(`${V} [data-klv="all"]`);

/* By JLPT level */
await page.click(`${V} [data-kv="jlpt"]`);
check('JLPT view starts at N5', /^JLPT N5: \d+ kanji$/.test(await txt(`${V} h2`)));
await page.click(`${V} [data-klv="4"]`);
check('switch level', /^JLPT N4/.test(await txt(`${V} h2`)));
await page.click(`${V} [data-kl]`);
await page.waitForSelector(`${V} #kdet .kseg`);
check('kanji card in JLPT view', /^N4/.test(await txt(`${V} #kdet .ctop span:last-child`)));

/* By category + quiz */
await page.click(`${V} [data-kv="cat"]`);
await page.click(`${V} [data-kc="train"]`);
check('category view', /^Trains & getting around: \d+ kanji/.test(await txt(`${V} h2`)));
await page.click(`${V} [data-kk]`);
await page.waitForSelector(`${V} #kdet .kseg`);
check('category card lists its words', (await count(`${V} #kdet [data-kcs]`)) > 0);
await page.click('#kquiz');
let q = 0, wrong = 0;
while (await page.$(`${V} [data-c]`)) {
  q++;
  // answer the first 3 wrong, the rest right
  const right = await page.$$eval(`${V} [data-c]`, b => b.length);
  await page.click(`${V} [data-c="0"]`);
  if (await page.$(`${V} .verdict.wrong`)) wrong++;
  check(`question ${q}: verdict and next`, !!(await page.$(`${V} .verdict`)) && !!(await page.$('#knx')) && right === 4);
  await page.click('#knx');
  if (q > 12) break;
}
check('quiz has 10 questions', q === 10, q);
check('score screen', new RegExp(`^${10 - wrong} / 10$`).test((await txt(`${V} p.jp`)).trim()), await txt(`${V} p.jp`));
check('score saved', (await st()).kq.train.last === 10 - wrong);
await page.click('#kdone');
check('Done goes back to the category', /Quiz best \d+\/10/.test(await txt(V)) && /^Trains/.test(await txt(`${V} h2`)));

/* writing practice: intro, skip through to the results */
await page.click('#kwrite');
check('practice intro', /How many\?/.test(await txt(V)) && (await count(`${V} [data-kwn]`)) === 3);
await page.click(`${V} .kwtog`);
check('tracing switch on the intro', (await txt(`${V} .kwtog`)) === 'Tracing: On' && /watch the strokes/.test(await txt(V)));
await page.click(`${V} .kwtog`);
await page.click(`${V} [data-kwn="5"]`);
await page.waitForSelector(`${V} svg.draw`);
check('memory step with a cue', /Write the missing kanji/.test(await txt(V)) && /＿/.test(await txt(`${V} p.jp`)));
check('progress', /^1 \/ 5$/.test((await txt(`${V} .ctop span:last-child`)).trim()));
await page.click(`${V} #kback`);
check('back to the category', /^Trains/.test(await txt(`${V} h2`)));

/* Tango: practice a word's kanji */
await page.click('#tabs button[data-t="tango"]');
const tb = await page.$('#v-tango [data-vw]');
if (!tb) { const g = await page.$('#v-tango [data-vg], #v-tango button'); }
await page.evaluate(() => { const b = [...document.querySelectorAll('#v-tango button')].find(x => /Practice kanji|data-vw/.test(x.outerHTML)); b && b.click(); });
let vw = await page.$('#v-tango [data-vw]');
if (!vw) { await page.click('#v-tango [data-vl], #v-tango .vgrid button, #v-tango button.vcard').catch(() => {}); vw = await page.$('#v-tango [data-vw]'); }
if (vw) {
  await vw.click();
  await page.waitForSelector('#v-tango svg.draw');
  check('Tango practice opens directly, with its word as cue', /Write the missing kanji/.test(await txt('#v-tango')));
  await page.click('#v-tango #kback');
  check('Tango practice goes back to the list', !!(await page.$('#v-tango [data-vw]')));
} else check('Tango has a practice button', false);
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
