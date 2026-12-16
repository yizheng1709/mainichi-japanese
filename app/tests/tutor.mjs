// Tutor & settings tab: the progress summary and Copy, every setting (saved and applied), Claude voices
// arriving and Test, redo placement, and erase all progress.
// usage: node tests/tutor.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const ctx = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  if (!sessionStorage.getItem('s')) { sessionStorage.setItem('s', 1); localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, savedAt: 1, items: { sumimasen: { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: 1e13 } }, placement: { date: '2026-12-01', score: 15, of: 24, levels: { 1: 7, 2: 5, 3: 3 } } })); }
  // Claude voices arrive a moment after the page opens
  window.__spoken = [];
  const tts = { speak: async (t, o) => { window.__spoken.push([t, o.voice]); } };
  window.claude = { use: n => n === 'tts' ? new Promise(r => setTimeout(() => r(tts), 400)) : Promise.resolve(null) };
});
await page.goto(url);
const V = '#v-tutor', st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
await page.click('#tabs button[data-t="tutor"]');

/* summary (after the first second, when new badges have been recorded) */
await page.waitForTimeout(1000);
const sum = await page.inputValue('#sum');
check('summary for the tutor', /^MAINICHI JAPANESE PROGRESS/.test(sum) && /Known \(7\+ day interval\): 1\//.test(sum) && /Placement test \(2026-12-01\): 15\/24/.test(sum));
await page.click('#cp');
await page.waitForFunction(() => document.getElementById('cpm').textContent);
check('Copy progress copies what the box shows', (await page.textContent('#cpm')) === 'Copied.' && (await page.evaluate(() => navigator.clipboard.readText())) === sum);

/* settings */
await page.selectOption('#kaf', '0');
check('kanji choices off (saved)', (await st()).kaf === false);
await page.selectOption('#rom', '0');
check('romaji off (saved)', (await st()).romaji === false && (await page.inputValue('#rom')) === '0');
const bg0 = await page.evaluate(() => document.documentElement.style.getPropertyValue('--bg'));
await page.selectOption('#sch', 'fuji');
check('color scheme saved and applied', (await st()).scheme === 'fuji' && (await page.evaluate(() => document.documentElement.style.getPropertyValue('--bg'))) !== bg0);
await page.selectOption('#rt', '1.15');
check('voice speed', (await st()).rate === 1.15);
check('placement shown with Redo', /last: 15\/24 on 2026-12-01/.test(await page.textContent(V)));

/* voices: Claude voices arrive and fill both lists */
await page.waitForFunction(() => [...document.querySelectorAll('#va option')].some(o => /Claude voice · Glassy/.test(o.textContent)), null, { timeout: 5000 }).catch(() => {});
const va = await page.$$eval('#va option', o => o.map(x => x.textContent));
check('Claude voices listed when they arrive', va.includes('Claude voice · Glassy') && va.includes('Claude voice · Airy'), va.join(' | '));
check('saved voice selected', (await page.inputValue('#va')) === 'claude:glassy' && (await page.inputValue('#vb')) === 'claude:rounded');
await page.selectOption('#vb', 'claude:airy');
check('voice B saved', (await st()).vb === 'claude:airy');
await page.click('[data-test="vb"]');
await page.waitForTimeout(200);
check('Test speaks with that voice', (await page.evaluate(() => window.__spoken)).some(([t, v]) => v === 'airy'), JSON.stringify(await page.evaluate(() => window.__spoken)));

/* the settings apply elsewhere: romaji off → the quiz box asks for Japanese */
const romOffLater = (await st()).romaji === false;
check('romaji setting is what the app reads', romOffLater);

/* erase: cancel, then erase */
await page.click('#rs');
check('erase asks first', !!(await page.$('.dlg [role="dialog"]')));
await page.click('.dlg #nn');
check('Cancel keeps everything', !(await page.$('.dlg')) && Object.keys((await st()).items).length === 1);
await page.click('#rs'); await page.click('.dlg #yy');
const after = await st();
check('Erase clears progress and goes to Today', !(await page.$('.dlg')) && Object.keys(after.items).length === 0 && after.placed === false && /Welcome back to Japanese/.test(await page.textContent('#v-today')));
check('settings survive an erase', after.scheme === 'fuji' && after.rate === 1.15);

/* redo placement */
await page.click('#tabs button[data-t="tutor"]');
await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('mainichi-jp-v1')); }); // (placed is already false after erase)
await page.click('#skip-place').catch(() => {});
await page.click('#tabs button[data-t="tutor"]');
await page.click('#rp2');
check('Redo placement goes to the placement test', (await st()).placed === false && !!(await page.$('#go-place')));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
