// Culture: the tab (filters, reader, previous/next, answering) and a lesson from Today and from Lessons.
// usage: node tests/culture.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.goto(url); await page.click('#skip-place');
const V = '#v-culture', txt = s => page.textContent(s), count = s => page.evaluate(s => document.querySelectorAll(s).length, s);
const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')).cDone);

/* the tab */
await page.click('#tabs button[data-t="culture"]');
const total = await count(`${V} [data-cuo]`);
check('lists every lesson', total > 50 && new RegExp(`^${total} short lessons`).test(await txt(`${V} p.mute`)), total);
await page.click(`${V} [data-cut="Pop culture"]`);
const pop = await count(`${V} [data-cuo]`);
check('topic filter', pop > 0 && pop < total && /^0\/\d+$/.test((await txt(`${V} [data-cut="Pop culture"] small`)).trim()));
await page.click(`${V} [data-cus="read"]`);
check('nothing read yet', /Nothing here/.test(await txt(V)));
await page.click(`${V} [data-cus="all"]`);
await page.click(`${V} [data-cuo]:nth-of-type(1)`);
check('reader shows position', /^1 of \d+$/.test((await txt(`${V} .row .small`)).trim()), await txt(`${V} .row .small`));
check('furigana are tappable', await page.evaluate(() => { const r = document.querySelector('#v-culture ruby'); if (!r) return false; r.click(); return r.classList.contains('on'); }));
await page.click(`${V} [data-cw="0"]`);
check('no Previous on the first', !(await page.$(`${V} #cprev`)));
const opts = await page.$$eval(`${V} [data-o]`, b => b.map(x => x.textContent));
await page.click(`${V} [data-o="0"]`);
const marks = await page.$$eval(`${V} [data-o]`, b => b.map(x => x.className));
check('answer marks right (and wrong)', marks.includes('right') && (marks[0] === 'right' || marks[0] === 'bad'), marks.join());
check('answered once only', (await page.getAttribute(`${V} .opts`, 'data-done')) === '1');
check('read is saved', (await saved()).length === 1);
await page.click(`${V} #cnext`);
check('next lesson', /^2 of/.test((await txt(`${V} .row .small`)).trim()) && !!(await page.$(`${V} #cprev`)));
await page.click(`${V} #cprev`);
check('previous lesson', /^1 of/.test((await txt(`${V} .row .small`)).trim()));
await page.click(`${V} #back`);
check('back to the list, filter kept', (await count(`${V} [data-cuo]`)) === pop && /^1\//.test((await txt(`${V} [data-cut="Pop culture"] small`)).trim()));
check('read lesson marked', (await txt(`${V} [data-cuo]:nth-of-type(1) .st`)) === 'read');
await page.click(`${V} [data-cus="new"]`);
check('unread filter', (await count(`${V} [data-cuo]`)) === pop - 1);
await page.click(`${V} #cunext`);
check('next unread opens a lesson', !!(await page.$(`${V} .cbody`)));
await page.click('#tabs button[data-t="today"]'); await page.click('#tabs button[data-t="culture"]');
check('reopening the tab shows the list', !!(await page.$(`${V} [data-cuo]`)) && (await page.getAttribute(`${V} [data-cus="all"]`, 'aria-pressed')) === 'true');
await page.click(`${V} #curand`);
check('random opens a lesson', !!(await page.$(`${V} .cbody`)));
await page.click(`${V} #back`); await page.click(`${V} [data-cut="all"]`);
await page.click(`${V} [data-cuo]:last-of-type`); await page.click(`${V} [data-o="1"]`);
check('last lesson: back to the list', (await txt(`${V} #cnext`)) === 'Back to the list');
await page.click(`${V} #cnext`);
check('…which goes to the list', !!(await page.$(`${V} [data-cuo]`)));

/* from Lessons */
await page.click('#tabs button[data-t="library"]');
await page.click('#v-library [data-cl]');
check('lesson opens in Lessons', !!(await page.$('#v-library .cbody')) && (await txt('#v-library #back')) === 'Lessons');
await page.click('#v-library [data-o="0"]');
check('no Done button there', !(await page.$('#v-library #cb')));
await page.click('#v-library #back');
check('back to Lessons', !!(await page.$('#v-library [data-cl]')));

/* from Today: the culture step */
await page.click('#tabs button[data-t="today"]');
const step = await page.$('#v-today [data-step="culture"]');
if (step) {
  await step.click();
  check('lesson opens on Today', !!(await page.$('#v-today .cbody')) && !!(await page.$('#v-today .steps')));
  check('no Done before answering', !(await page.$('#v-today #cb')));
  await page.click('#v-today [data-o="0"]');
  await page.click('#v-today #cb');
  check('Done goes back home', !!(await page.$('#v-today [data-th]')));
} else check('Today has a culture step', false);
check('every read is saved (Today\'s lesson is one already read in Lessons)', (await saved()).length === 3, JSON.stringify(await saved()));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
