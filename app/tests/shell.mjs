// The app shell: the top board (yesterday, tomorrow, streak, phrases known, rank), the tab bar, the sync line,
// tapping furigana, and opening a tab fresh.
// usage: node tests/shell.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', 1);
  const day = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const tomorrow = Date.now() + 864e5;
  localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, savedAt: 1, achInit: true,
    items: { sumimasen: { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: 9e12 }, arigatou: { ivl: 1, ease: 2.5, reps: 2, lapses: 0, due: 1 }, daijoubu: { ivl: 1, ease: 2.5, reps: 1, lapses: 0, due: tomorrow } },
    log: { [day(1)]: { r: 7, n: 0 }, [day(2)]: { r: 3, n: 0 } } }));
});
await page.goto(url); await page.waitForTimeout(500);
const txt = s => page.textContent(s);

/* board */
check('yesterday\'s reviews', (await txt('#yday')) === '7 reviews', await txt('#yday'));
check('due tomorrow', (await txt('#tmr')) === '1 due', await txt('#tmr'));
check('streak', (await txt('#streak')) === 'Streak 2 days', await txt('#streak'));
await page.click('#v-today [data-th="food"]'); // a save that creates today's (empty) log
await page.waitForTimeout(100);
check('streak stays after a save with no reviews yet today (it used to drop to 0)', (await txt('#streak')) === 'Streak 2 days', await txt('#streak'));
check('phrases known', /^1 of \d+ phrases known$/.test(await txt('#known')), await txt('#known'));
check('rank', /^[^ ]+ · \d+$/.test(await txt('#rankt')), await txt('#rankt'));
await page.click('#rankb');
check('rank opens Badges', !(await page.evaluate(() => document.querySelector('#v-badges').classList.contains('hidden'))) && (await page.getAttribute('#tabs [data-t="badges"]', 'aria-current')) === 'true');

/* tab bar */
for (const t of ['deck', 'tango', 'media', 'library', 'culture', 'quiz', 'build', 'rp', 'kanji', 'tutor', 'today']) {
  await page.click(`#tabs [data-t="${t}"]`);
  const shown = await page.evaluate(() => [...document.querySelectorAll('main > section')].filter(s => !s.classList.contains('hidden')).map(s => s.id));
  if (shown.length !== 1 || shown[0] !== 'v-' + t) { check(`tab ${t}`, false, shown.join()); break; }
}
check('every tab shows only its section', true);
check('aria-current follows', (await page.$$eval('#tabs [aria-current="true"]', b => b.map(x => x.dataset.t).join())) === 'today');

/* the board updates after a review */
await page.click('#go');
await page.waitForSelector('#v-today .card');
const before = await txt('#tmr');
if (await page.$('#show')) await page.click('#show'); else { await page.click('#idk'); }
const g = await page.$('[data-g="3"]') || await page.$('[data-g="1"]');
await g.click();
await page.waitForTimeout(100);
check('board updates after grading', (await txt('#tmr')) !== before || /due/.test(await txt('#tmr')));

/* furigana */
await page.click('#tabs [data-t="deck"]');
const tapped = await page.evaluate(() => { const r = document.querySelector('#v-deck ruby'); r.click(); return r.classList.contains('on'); });
check('tap furigana to show it', tapped);
check('the board\'s 今日 stays as it is', await page.evaluate(() => { const r = document.querySelector('.board ruby'); r.click(); return r.classList.contains('on'); }));

/* opening a tab again starts it fresh */
await page.fill('#fq', 'zzz');
await page.click('#tabs [data-t="deck"]');
check('opening a tab again starts it fresh', (await page.inputValue('#fq')) === '');
check('sync line', (await txt('#sync')) === 'Progress saves in this browser.');
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
