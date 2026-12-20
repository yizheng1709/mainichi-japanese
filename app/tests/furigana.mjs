// Furigana: kanji shown on screen can be tapped to show its reading, and no raw {漢字|かな} markup leaks out.
// Also: clickable cards lift on hover.
// usage: node tests/furigana.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), page = await browser.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1');
  localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: {} }));
});
await page.goto(url);
await page.waitForSelector('#tabs button');
const raw = () => page.evaluate(() => (document.body.innerText.match(/\{[^{}|]*\|[^{}]*\}/g) || []).slice(0, 3).join(' '));
const tabs = await page.$$eval('#tabs button[data-t]', b => b.map(x => x.dataset.t));
for (const t of tabs) { await page.click(`#tabs button[data-t="${t}"]`); await page.waitForTimeout(150); const r = await raw(); check(`no raw markup on ${t}`, !r, r); }
// a ruby can be tapped to show/hide its reading
const tap = async sel => { const el = await page.$(sel); if (!el) return 'missing'; const a = await el.evaluate(e => e.classList.contains('on')); await el.click(); const b = await el.evaluate(e => e.classList.contains('on')); return a !== b; };
await page.click('#tabs button[data-t="badges"]');
check('badge names have furigana', (await tap('#v-badges .ach .jn ruby')) === true);
check('rank name has furigana', (await tap('#v-badges .rankc ruby')) === true);
await page.click('#tabs button[data-t="tango"]');
check('every tab has its Japanese name', await page.$$eval('#tabs button[data-t]', b => b.every(x => /[\u3040-\u30ff\u4e00-\u9fff]/.test(x.textContent))));
for (const t of ['badges','deck','tango','media','library','read','culture','quiz','build','rp','kanji','tutor']) { await page.click(`#tabs button[data-t="${t}"]`); await page.waitForTimeout(80); const h = await page.textContent(`#v-${t} h1.ptitle`).catch(() => ''); check(`${t} page title has its Japanese name`, /[\u3040-\u30ff\u4e00-\u9fff]/.test(h), h); }
check('kanji tab names have furigana', (await page.$$('#tabs button[data-t] ruby')).length >= 10);
await page.click('#tabs button[data-t="tango"]');
check('Tango page title has furigana', (await tap('#v-tango h1 ruby')) === true);
// hover lift on a word-list card
const card = await page.$('#v-tango .vcard');
await card.hover(); await page.waitForTimeout(300);
const tf = await card.evaluate(e => getComputedStyle(e).transform);
check('word-list card lifts on hover', tf !== 'none' && /-2\)$/.test(tf), tf);
await page.click('#tabs button[data-t="quiz"]'); await page.waitForTimeout(150);
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
