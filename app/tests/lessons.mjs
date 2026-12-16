// Lessons tab: the list (phrase lessons, grammar by level, culture, JLPT), a grammar lesson page, practice
// (typed conjugations, multiple choice, fix-the-mistake, translations, hints, retries) until done, your own
// sentence (Claude faked), the scored quiz, a fill-the-blank lesson, a JLPT mini mock, and opening from Today.
// usage: node tests/lessons.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  window.__judged = 0;
  const sample = { json: async p => {
    window.__judged++;
    if (/wrote their own sentence/.test(p)) return { verdict: 'close', feedback: 'Good try; use ます.', natural: '毎日コーヒーを飲みます。' };
    return { verdict: 'correct', feedback: 'Natural.', natural: '' };
  } };
  window.claude = { use: async n => (n === 'sample' && window.__withClaude ? sample : null) };
  window.__withClaude = !!sessionStorage.getItem('claude');
});
await page.goto(url); await page.click('#skip-place');
const L = '#v-library', txt = s => page.textContent(s), count = s => page.evaluate(s => document.querySelectorAll(s).length, s);
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
const isPrompt = async () => !!(await page.$(`${L} #ai, ${L} [data-m]`)) && !/your own sentence/.test(await page.textContent(`${L} .ctop`).catch(() => ''));

/* answer the current question: typed → the remembered answer, else "I don't know" (then remember the answer shown);
   multiple choice → the remembered right option, else the first one */
const memory = new Map();
async function answerOne(mode) {
  const key = (await page.textContent(`${L} .cbody`)).slice(0, 160);
  if (await page.$(`${L} [data-m]`)) {
    const opts = await page.$$eval(`${L} [data-m]`, b => b.map(x => x.textContent));
    const known = memory.get(key), j = known != null && opts.includes(known) ? opts.indexOf(known) : 0;
    await page.click(`${L} [data-m="${(await page.$$eval(`${L} [data-m]`, b => b.map(x => x.dataset.m)))[j]}"]`);
    const right = await page.$eval(`${L} [data-m].right`, b => b.textContent).catch(() => null);
    if (right) memory.set(key, right);
  } else {
    const known = memory.get(key);
    if (known) { await page.fill('#ai', known); await page.click(`${L} #af .pri`); }
    else { if (mode === 'practice' && await page.$(`${L} #hint`)) { await page.click(`${L} #hint`); hints++; } await page.click('#idk'); }
    await page.waitForSelector(`${L} .verdict, ${L} #sy`);
    if (await page.$(`${L} #sy`)) { selfChecks++; await page.click('#sy'); }
    const ans = await page.$eval(`${L} #rev > .jp`, d => d.childNodes.length ? [...d.childNodes].map(n => n.nodeName === 'RUBY' ? n.firstChild.textContent : n.textContent).join('') : d.textContent).catch(() => null);
    if (ans) memory.set(key, ans);
  }
  await page.waitForSelector('#nx');
  const v = await page.$eval(`${L} .verdict`, d => d.className);
  await page.click('#nx');
  return v;
}
let hints = 0, selfChecks = 0;

/* the list */
await page.click('#tabs button[data-t="library"]');
check('phrase lessons by theme', (await count(`${L} [data-pl]`)) > 20);
const all = await count(`${L} [data-gl]`);
await page.click(`${L} [data-lv="5"]`);
check('grammar filtered by level', (await count(`${L} [data-gl]`)) < all && (await page.getAttribute(`${L} [data-lv="5"]`, 'aria-pressed')) === 'true');
await page.click(`${L} [data-lv="0"]`);
check('culture lessons listed', (await count(`${L} [data-cl]`)) > 50);
check('JLPT table with 5 mocks', (await count(`${L} [data-mock]`)) === 5);

/* a grammar lesson with a verb table */
await page.click(`${L} [data-gl="masu"]`);
check('lesson page: title, pattern, how, table, examples', /Polite verbs/.test(await txt(`${L} .prompt`)) && !!(await page.$(`${L} table.vt`)) && (await count(`${L} [data-ex]`)) > 2);
check('header: lesson number, level, no quiz yet', /Grammar \d+ of \d+ · JLPT N5/.test(await txt(`${L} .ctop`)) && /No quiz yet/.test(await txt(`${L} .ctop`)));
await page.click(`${L} #back`);
check('back to all lessons', (await count(`${L} [data-gl]`)) === all);
await page.click(`${L} [data-gl="masu"]`);

/* practice until done */
await page.click('#lp');
let rounds = 0, wrongs = 0;
while (await isPrompt() && rounds < 60) { rounds++; const v = await answerOne('practice'); if (!/correct/.test(v)) wrongs++; }
check('practice runs to the end (misses come back until right)', rounds > 6 && rounds < 60 && wrongs > 0, `${rounds} rounds, ${wrongs} wrong`);
check('hints shown in practice', hints > 0);
check('practice ends with your own sentence (no Claude: say it aloud)', /your own sentence/.test(await txt(`${L} .ctop`)) && /isn't available here/.test(await txt(L)));
check('the lesson counts as studied', (await st()).gDone.includes('masu'));
const items = Object.keys((await st()).items);
check('misses go into reviews', items.some(id => id.startsWith('c-masu-') || id.startsWith('g-masu-')), items.join());

/* quiz */
await page.click('#toq');
let q = 0, qs = 0; memory.clear();
while (await isPrompt() && q < 12) { q++; await answerOne('quiz'); }
check('quiz: 10 questions', q === 10, q);
check('score saved', !!(await st()).gScores.masu && /Your score: [\d.]+ \/ 10/.test(await txt(`${L} .prompt`)));
await page.click('#tl');
check('back to the lesson, with the score', /Best [\d.]+\/10/.test(await txt(`${L} .ctop`)));
await page.click(`${L} #back`);
check('studied in the list', /Studied/.test(await txt(`${L} tr:has([data-gl="masu"])`)));

/* a fill-the-blank lesson */
await page.click(`${L} [data-gl="kiita"]`);
check('lesson without a verb table', !(await page.$(`${L} table.vt`)));
await page.click('#lq');
check('fill-the-blank questions', /Fill the blank|Say it in Japanese/.test(await txt(`${L} .cbody`)));
await page.click(`${L} #back`);
await page.click(`${L} #back`);

/* JLPT mini mock */
await page.click(`${L} [data-mock="5"]`);
check('mock: instructions and a question', !!(await page.$(`${L} .jins`)) && /Question 1 of \d+/.test(await txt(`${L} .ctop`)));
let m = 0, mw = 0;
while (await page.$(`${L} [data-o]`) && m < 30) { m++; await page.click(`${L} [data-o]`); if (await page.$(`${L} .verdict.wrong`)) mw++; await page.click('#nx'); }
check('mock score screen', /N5 score: \d+ \/ \d+/.test(await txt(`${L} .prompt`)) && (await st()).jScores['5'].of === m);
check('missed mock questions go into reviews', Object.keys((await st()).items).filter(id => id.startsWith('j-5-')).length === mw);
await page.click('#al');
check('mock score in the table', /Best \d+\/\d+/.test(await txt(`${L} table.gl:last-of-type, ${L} .scroll`)));

/* culture from Lessons */
await page.click(`${L} [data-cl]`);
check('culture lesson inside Lessons', !!(await page.$(`${L} .cbody`)) && (await txt(`${L} #back`)) === 'Lessons');
await page.click(`${L} #back`);

/* a phrase lesson starts on Today */
await page.click(`${L} [data-pl]`);
check('phrase lesson opens on Today', !(await page.evaluate(() => document.querySelector('#v-today').classList.contains('hidden'))));

/* with Claude: Today's grammar step opens the lesson, then your own sentence is checked */
await page.evaluate(() => sessionStorage.setItem('claude', 1));
await page.reload(); await page.waitForTimeout(300);
const gram = await page.$('#v-today [data-step="grammar"]');
if (gram) { await gram.click(); check("Today's grammar step opens the lesson in Lessons", !(await page.evaluate(() => document.querySelector('#v-library').classList.contains('hidden'))) && !!(await page.$(`${L} #lp`))); }
else check("Today has a grammar step", false);
await page.click('#lp');
memory.clear(); rounds = 0;
while (await isPrompt() && rounds < 60) { rounds++; await answerOne('practice'); }
check('with Claude: write your own sentence', !!(await page.$(`${L} #ai`)));
await page.fill('#ai', '毎日コーヒーを飲む');
await page.click(`${L} #af .pri`);
await page.waitForSelector(`${L} .verdict`);
check('Claude checks it', /Close/.test(await txt(`${L} .verdict`)) && /Natural: 毎日コーヒーを飲みます/.test(await txt(`${L} .verdict`)) && (await page.inputValue('#ai')) === '');
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
