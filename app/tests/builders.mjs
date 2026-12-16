// Builders tab: a sentence builder, the order builder, the counter chart and quiz, the Builder badge count,
// and the order builder opened (and closed, and reopened) from the Phrases tab.
// usage: node tests/builders.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.goto(url); await page.click('#skip-place');
const V = '#v-build', txt = s => page.textContent(s), count = s => page.evaluate(s => document.querySelectorAll(s).length, s);
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
const out = () => txt(`${V} .obout`);
await page.click('#tabs button[data-t="build"]');

/* a sentence builder (the first one: reservations) */
check('starts on reservations', (await page.getAttribute(`${V} [data-bt="resv"]`, 'aria-pressed')) === 'true');
const before = await out();
const chips = await page.$$(`${V} #bwrap [data-blg]`);
await chips[chips.length - 1].click();
check('a tap builds a sentence', (await out()) !== before && /。/.test(await txt(`${V} .obout .jp`)), await out());
check('Play is on', !(await page.isDisabled(`${V} [data-bla="play"]`)));
await page.click(`${V} [data-bla="clear"]`);
check('Clear', (await out()) === before);
const ob0 = (await st()).ax?.ob || 0;
await page.click(`${V} [data-bla="rand"]`);
check('Random builds one', /。/.test(await txt(`${V} .obout .jp`)));
await page.click(`${V} [data-bla="play"]`);
await page.waitForTimeout(100);
check('Random and Play count toward the Builder badge', (await st()).ax.ob === ob0 + 2, (await st()).ax.ob);
check('builder hint with furigana markup', (await count(`${V} #bwrap p.small`)) === 1);

/* order builder */
await page.click(`${V} [data-bt="order"]`);
check('orders: café first', (await page.getAttribute(`${V} [data-obp="coffee"]`, 'aria-pressed')) === 'true' && /Pick something|お願/.test(await out()));
await page.click(`${V} [data-obi="1"]`);
check('item builds an order', /お願/.test(await out()) && (await page.getAttribute(`${V} [data-obi="1"]`, 'aria-pressed')) === 'true', await out());
const g = await page.$$(`${V} [data-obg]`); await g[g.length - 1].click();
check('a change is added with で', /で/.test(await txt(`${V} .obout .jp`)));
if (await page.$(`${V} [data-obc="0"]`)) { await page.click(`${V} [data-obc="0"]`); check('count', /×/.test(await txt(`${V} .obout .en`))); }
await page.click(`${V} [data-obp="ramen"]`);
check('switching place starts fresh', (await page.getAttribute(`${V} [data-obp="ramen"]`, 'aria-pressed')) === 'true' && /Ramen shops/.test(await txt(`${V} #bwrap p.small`)));
await page.click(`${V} [data-oba="rand"]`);
check('random order', /お願/.test(await out()));

/* counters */
await page.click(`${V} [data-bt="count"]`);
check('counter chart under the counters builder', /Counter chart/.test(await txt(`${V} #bextra h2`)) && (await count(`${V} [data-ct]`)) > 10);
await page.click(`${V} [data-ct="hon"]`);
check('a counter opens 1–10', (await count(`${V} [data-cts]`)) === 10 && /さんぼん/.test(await txt(`${V} #bextra`)));
await page.click('#cquiz');
let q = 0, right = 0;
while (await page.$(`${V} [data-cc]`) && q < 12) {
  q++;
  await page.click(`${V} [data-cc="0"]`);
  if (await page.$(`${V} .verdict.correct`)) right++;
  if (!(await page.$('#cqn'))) break;
  await page.click('#cqn');
}
check('counter quiz: 10 questions', q === 10, q);
check('score saved', (await st()).cq?.last === right && new RegExp(`^${right} / 10$`).test((await txt(`${V} p.jp`)).trim()));
await page.click('#cqd');
check('back to the chart, with the score', /Best \d+\/10/.test(await txt(`${V} #bextra`)));

/* Random works on every builder (it used to crash on Counters, whose groups are all required) */
{
  const before = errors.length;
  for (const k of await page.$$eval(`${V} [data-bt]`, b => b.map(x => x.dataset.bt))) {
    await page.click(`${V} [data-bt="${k}"]`);
    for (let i = 0; i < 8; i++) await page.click(`${V} #bwrap [data-bla="rand"], ${V} #bwrap [data-oba="rand"]`);
  }
  check('Random on every builder', errors.length === before, errors.slice(before).join('; '));
  await page.click(`${V} [data-bt="count"]`);
}

/* reopening the tab keeps the builder you used */
await page.click('#tabs button[data-t="today"]'); await page.click('#tabs button[data-t="build"]');
check('reopening keeps the last builder', (await page.getAttribute(`${V} [data-bt="count"]`, 'aria-pressed')) === 'true');

/* order builder from the Phrases tab: open, close, reopen */
await page.click('#tabs button[data-t="deck"]');
const D = '#v-deck';
await page.click(`${D} [data-ob]`);
check('opens in Phrases', (await count(`${D} .obwrap .ob`)) === 1 && (await page.getAttribute(`${D} [data-ob]`, 'aria-expanded')) === 'true');
await page.click(`${D} .obwrap [data-obi="0"]`);
check('works there', /お願/.test(await txt(`${D} .obwrap .obout`)));
await page.click(`${D} [data-ob]`);
check('closes', (await count(`${D} .obwrap .ob`)) === 0 && (await page.getAttribute(`${D} [data-ob]`, 'aria-expanded')) === 'false');
await page.click(`${D} [data-ob]`);
check('reopens fresh', (await count(`${D} .obwrap .ob`)) === 1 && /Pick something|お願/.test(await txt(`${D} .obwrap .obout`)));
await page.click(`${D} .obwrap [data-obp="food"]`);
check('and still works', (await page.getAttribute(`${D} .obwrap [data-obp="food"]`, 'aria-pressed')) === 'true');
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
