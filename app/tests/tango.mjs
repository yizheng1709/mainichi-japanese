// Tango tab: level filter, a list (add, add all, known, how to write, practice kanji), and the list quiz.
// usage: node tests/tango.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage({ viewport: { width: 800, height: 700 } }); page.on('pageerror', e => errors.push(e.message));
await page.goto(url); await page.click('#skip-place');
const V = '#v-tango', txt = s => page.textContent(s), count = s => page.evaluate(s => document.querySelectorAll(s).length, s);
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
await page.click('#tabs button[data-t="tango"]');

/* lists + level filter */
const lists = await count(`${V} [data-vl]`);
check('all lists shown', lists > 20, lists);
await page.click(`${V} [data-vlv="1"]`);
check('N1 filter hides lists without N1 words', (await count(`${V} [data-vl]`)) < lists && (await st()).vLv === 1);
await page.click(`${V} [data-vlv="0"]`);
check('All levels', (await count(`${V} [data-vl]`)) === lists);

/* a list */
await page.click(`${V} [data-vl="food"]`);
const words = await count(`${V} .vrow`);
check('list opens', /^Food/.test(await txt(`${V} h2`)) && words > 5 && /words · tap kanji/.test(await txt(`${V} p.mute`)), await txt(`${V} h2`));
check('its kanji are logged as seen', Object.keys((await st()).kanji).length > 0);
await page.click(`${V} [data-vr]`);
check('+ Review adds one', Object.keys((await st()).items).length === 1 && (await txt(`${V} [data-vr]`)) === 'In reviews ✓');
await page.click(`${V} .vrow:nth-child(2) [data-vk]`);
check('I know it', (await txt(`${V} .vrow:nth-child(2) [data-vk]`)) === 'Known ✓' && (await page.getAttribute(`${V} .vrow:nth-child(2)`, 'class')) === 'vrow kn');
const toAdd = +(await txt('#vall')).match(/\d+/)[0];
check('add-all count leaves out added and known', toAdd === words - 2, toAdd);
await page.click('#vall');
check('+ Add all', Object.keys((await st()).items).length === words - 1 && await page.isDisabled('#vall'));
await page.click(`${V} .vrow:nth-child(2) [data-vk]`);
check('unmark known', (await txt(`${V} .vrow:nth-child(2) [data-vk]`)) === 'I know it');

/* how to write */
const kb = `${V} .vrow .kb`;
await page.click(kb);
await page.waitForSelector(`${V} .vrow .kwbox .kseg`);
check('how to write opens the stroke viewer', (await page.getAttribute(kb, 'aria-pressed')) === 'true' && (await count(`${V} .kwbox .kw`)) === 1);
await page.click(kb);
check('…and closes', (await count(`${V} .kwbox .kw`)) === 0 && (await page.getAttribute(kb, 'aria-pressed')) === 'false');

/* practice kanji, then back to the same place */
const vw = await page.$$(`${V} [data-vw]`);
await vw[vw.length - 1].scrollIntoViewIfNeeded();
const y = await page.evaluate(() => scrollY);
await vw[vw.length - 1].click();
await page.waitForSelector(`${V} svg.draw`);
check('practice opens directly with the word as cue', /Write the missing kanji/.test(await txt(V)));
await page.click(`${V} #kback`);
await page.waitForTimeout(200);
check('back to the list, same scroll', !!(await page.$(`${V} [data-vw]`)) && Math.abs((await page.evaluate(() => scrollY)) - y) < 5, `${y} vs ${await page.evaluate(() => scrollY)}`);

/* quiz */
await page.click('#vquiz');
let q = 0, wrong = 0;
while (await page.$(`${V} [data-c]`) && q < 12) {
  q++;
  await page.click(`${V} [data-c="0"]`);
  if (await page.$(`${V} .verdict.wrong`)) wrong++;
  check(`question ${q}`, !!(await page.$('#vnx')) && (await count(`${V} .opts .right`)) === 1);
  await page.click('#vnx');
}
check('10 questions', q === 10, q);
check('score', new RegExp(`^${10 - wrong} / 10$`).test((await txt(`${V} p.jp`)).trim()) && (await st()).vq.food.last === 10 - wrong);
const relearn = Object.values((await st()).items).filter(x => x.relearn).length;
check('missed words come back in reviews', relearn === wrong, `${relearn} vs ${wrong}`);
await page.click('#vagain');
check('retake', !!(await page.$(`${V} [data-c]`)) && /^1 \/ 10$/.test((await txt(`${V} .ctop span:last-child`)).trim()));
await page.click('#vback');
check('back to the list', /^Food/.test(await txt(`${V} h2`)) && /Best \d+\/10/.test(await txt(V)));
await page.click('#vback');
check('back to all lists, quiz score on the card', /Quiz best \d+\/10/.test(await txt(`${V} [data-vl="food"]`)));
await page.click('#tabs button[data-t="today"]'); await page.click('#tabs button[data-t="tango"]');
check('reopening the tab shows all lists', (await count(`${V} [data-vl]`)) === lists);
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
