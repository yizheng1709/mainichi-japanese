// Real media tab: log minutes, typed minutes, delete, daily goal, the timer, and the ring on Today.
// usage: node tests/media.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.clock.install({ time: new Date('2026-12-16T10:00:00') });
await page.goto(url); await page.click('#skip-place');
const M = '#v-media', txt = s => page.textContent(s), msg = () => txt('#imsg');
const ring = () => page.textContent(`${M} #ring b`);
await page.click('#tabs button[data-t="media"]');

// buttons and typed minutes
await page.click(`${M} [data-ik="r"]`); await page.fill('#ititle', 'NHK Easy');
await page.click(`${M} [data-iadd="5"]`);
check('+5 min logs reading', (await msg()) === 'Logged 5 min of reading.', await msg());
check('ring counts it', (await ring()) === '5 / 15 min', await ring());
check('entry with title in Recent', /NHK Easy.*Reading · 5 min/.test(await txt(`${M} .drow`)));
check('title box cleared', (await page.inputValue('#ititle')) === '');
await page.fill('#imin', '0'); await page.click('#iaddc');
check('bad minutes rejected', (await msg()) === 'Type a number of minutes from 1 to 600.');
await page.fill('#imin', '12'); await page.click('#iaddc');
check('typed minutes + goal met', (await msg()) === 'Logged 12 min of reading. Goal met for today.', await msg());
check('stats: today', (await txt(`${M} .istats div:first-child b`)) === '17');
check('chart has a bar today', await page.evaluate(() => [...document.querySelectorAll('#v-media .ichart .ic')].pop().querySelectorAll('.icb i').length === 1));
await page.click(`${M} [data-idel="0"]`);
check('delete removes its minutes', (await ring()) === '5 / 15 min', await ring());

// goal
await page.selectOption('#igoal', '30');
check('goal changes the ring', (await ring()) === '5 / 30 min');

// timer
await page.click(`${M} [data-ik="p"]`); await page.fill('#ititle', 'Teppei');
await page.click('#istart');
check('kind buttons locked while timing', await page.evaluate(() => [...document.querySelectorAll('#v-media [data-ik]')].every(b => b.disabled)));
await page.clock.runFor(125000);
check('timer ticks', (await txt('#iel')) === '2:05', await txt('#iel'));
await page.fill('#ititle', 'Teppei #120');
await page.reload(); await page.click('#tabs button[data-t="today"]');
check('Today ring shows the running timer', /timer running/.test(await txt('#v-today #ring')));
check('steps show minutes', /5 \/ 30 min/.test(await txt('#v-today')));
await page.click('#v-today #ring');
check('Today ring opens Real media', await page.evaluate(() => !document.querySelector('#v-media').classList.contains('hidden')));
check('timer and title survive a reload', (await page.inputValue('#ititle')) === 'Teppei #120' && !!(await page.$('#istop')));
check('goal survives a reload', (await page.inputValue('#igoal')) === '30');
await page.clock.runFor(60000);
await page.click('#istop');
check('stop logs passive listening', (await msg()) === 'Logged 3 min of passive listening.', await msg());
check('stopped entry keeps the title', /Teppei #120.*Passive listening · 3 min/.test(await txt(`${M} .drow`)));
await page.click('#istart'); await page.click('#istop');
check('under a minute logs nothing', (await msg()) === 'Under a minute, so nothing was logged.' && (await ring()) === '8 / 30 min', await msg());
await page.click('#istart'); await page.click('#icancel');
check('discard', !!(await page.$('#istart')) && (await ring()) === '8 / 30 min');
await page.click(`${M} #ring`);
// (fixed in the React version: the old code wired the Today ring instead, so this failed there)
check('ring focuses the title box', await page.evaluate(() => document.activeElement.id === 'ititle'));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
