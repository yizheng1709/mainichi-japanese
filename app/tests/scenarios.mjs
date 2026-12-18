// Culture scenarios: list, a wrong pick explains why and shows the better choice, phrases, saved result,
// "Practice it" opens the matching roleplay in Mission mode, Next scenario.
// usage: node tests/scenarios.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 390, height: 844 } }), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(() => {
  if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: {} })); }
  speechSynthesis.speak = () => {};
  const sample = { json: async () => null };
  window.claude = { use: async n => (n === 'sample' ? sample : null) };
});
await page.goto(url);
await page.click('#tabs button[data-t="culture"]');
const V = '#v-culture';
check('lessons shown by default', !!(await page.$(`${V} [data-cuo]`)));
await page.click(`${V} [data-cmode="scenarios"]`);
check('12 scenarios listed', (await page.$$(`${V} [data-sc]`)).length === 12);
await page.click(`${V} [data-sc="ramen"], ${V} [data-sc="slurp"]`);
await page.waitForSelector('#sc');
check('situation and 4 choices', (await page.$$('#sc .opts button')).length === 4 && /ramen/.test(await page.textContent('#sc')));
check('phrases hidden before choosing', !(await page.$('#sc .drow')));
await page.click('#sc .opts button:not([data-right])');
check('wrong pick: explains why', /Not quite/.test(await page.textContent('#scwhy')));
check('shows the better choice', /いただきます/.test(await page.textContent('#scbest')));
check('right answer highlighted', !!(await page.$('#sc .opts button.right[data-right]')));
check('three phrases with audio', (await page.$$('#sc .drow')).length === 3);
check('tip shown', /ticket/.test(await page.textContent('#sc .note')));
const st = await page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')).cs);
check('first try saved as missed', st.slurp === false, JSON.stringify(st));
// practice in a roleplay
check('Practice it names the roleplay', /Ramen shop/.test(await page.textContent('#scrp')));
await page.click('#scrp');
await page.waitForSelector('#v-rp:not(.hidden) #rpgo');
check('roleplay opens on the scene', (await page.textContent('#rpgo')) === 'Start: Ramen shop');
check('in Mission mode', (await page.getAttribute('#v-rp [data-rpm="mission"]', 'aria-pressed')) === 'true');
// back to culture: scenarios mode is remembered; a right pick
await page.click('#tabs button[data-t="culture"]');
check('scenarios mode remembered', !!(await page.$(`${V} #sclist`)));
check('missed one marked ○', /○/.test(await page.textContent(`${V} [data-sc="slurp"]`)));
await page.click(`${V} [data-sc="gift"]`);
await page.click('#sc .opts button[data-right]');
check('right pick: Good choice', /Good choice/.test(await page.textContent('#scwhy')) && !(await page.$('#scbest')));
await page.click('#scnext');
await page.waitForSelector('#sc');
check('Next scenario opens a new one', !/someone's home/.test(await page.textContent('#sc .prompt')), await page.textContent('#sc .prompt'));
await page.click('#scback');
check('done one marked ✓', /✓/.test(await page.textContent(`${V} [data-sc="gift"]`)));
await page.reload(); await page.click('#tabs button[data-t="culture"]'); await page.click(`${V} [data-cmode="scenarios"]`);
check('saved after reload', /✓/.test(await page.textContent(`${V} [data-sc="gift"]`)) && /○/.test(await page.textContent(`${V} [data-sc="slurp"]`)));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
