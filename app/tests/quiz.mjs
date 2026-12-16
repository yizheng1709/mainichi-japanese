// Quiz tab: settings, multiple choice (culture), typed phrases (exact match, "I don't know", check yourself),
// typed answers checked by Claude (faked), the score, and what goes back to reviews.
// usage: node tests/quiz.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const KNOWN = { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: 1e13 };
const seed = claude => ([KNOWN, claude]) => {
  if (!sessionStorage.getItem('s')) {
    sessionStorage.setItem('s', 1);
    localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, savedAt: 1, items: { sumimasen: KNOWN, arigatou: KNOWN, 'v:一つ': KNOWN },
      vKnown: { 'v:二つ': 1 }, kanji: { 日: { f: '2026-12-01', n: 2, w: [] } }, gDone: ['masu'], cDone: ['kuuki', 'honne'] }));
  }
  if (claude) {
    window.__asked = 0;
    const sample = { json: async () => { window.__asked++; return { verdict: 'close', feedback: 'Almost: add ございます.', natural: 'ありがとうございます' }; } };
    window.claude = { use: async n => (n === 'sample' ? sample : null) };
  }
};
const V = '#v-quiz';
const only = async (page, t) => { for (const x of ['w', 'k', 'g', 'p', 'c']) { const on = (await page.getAttribute(`${V} [data-qzt="${x}"]`, 'aria-pressed')) === 'true'; if (on !== (x === t)) await page.click(`${V} [data-qzt="${x}"]`); } };
const st = page => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));

/* without Claude */
{
  const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(seed(false), [KNOWN, false]);
  await page.goto(url); await page.click('#tabs button[data-t="quiz"]');
  const counts = await page.$$eval(`${V} [data-qzt] small`, s => s.map(x => +x.textContent).join());
  check('counts per type (words, kanji, grammar, phrases, culture)', counts === '2,1,1,2,2', counts);
  check('typed answers checked by you without Claude', /you check them yourself/.test(await page.textContent(V)));
  await page.click(`${V} [data-qzn="20"]`);
  check('length chip', (await page.getAttribute(`${V} [data-qzn="20"]`, 'aria-pressed')) === 'true');
  await only(page, 'c');
  check('total follows the types', /^2 known things/.test(await page.textContent(`${V} .row .small`)));
  await page.click('#qzgo');
  check('culture: multiple choice, 2 questions', !!(await page.$(`${V} [data-qc]`)) && /1 \/ 2/.test(await page.textContent(`${V} .ctop`)));
  await page.click(`${V} [data-qc="0"]`);
  const ok1 = !!(await page.$(`${V} .verdict.correct`));
  check('verdict with the answer', /Correct|Not yet · back to reviews/.test(await page.textContent(`${V} .verdict`)));
  await page.click('#qzn');
  await page.click(`${V} [data-qc="0"]`);
  const ok2 = !!(await page.$(`${V} .verdict.correct`));
  await page.click('#qzn');
  const score = (ok1 ? 1 : 0) + (ok2 ? 1 : 0);
  check('score screen', new RegExp(`^${score} / 2$`).test((await page.textContent(`${V} p.jp`)).trim()));
  const s1 = await st(page);
  check('score saved', s1.kqz && s1.kqz.last === score && s1.kqz.of === 2);
  check('missed culture lessons go back to not done', s1.cDone.length === score, JSON.stringify(s1.cDone));
  await page.click('#qzd');
  check('Done goes to settings, with the last score', /Last quiz .*: \d\/2/.test(await page.textContent(V)));

  // typed phrases
  await only(page, 'p');
  await page.click(`${V} [data-qzn="10"]`);
  await page.click('#qzgo');
  check('phrases are typed', !!(await page.$('#ai')) && (await page.getAttribute('#ai', 'placeholder')) === 'type romaji or Japanese');
  const prompt = await page.textContent(`${V} p.prompt`);
  const ans = /Thank you/.test(prompt) ? 'arigatougozaimasu' : 'sumimasen';
  await page.type('#ai', ans);
  check('romaji turns into kana while typing (a final n waits for Check)', /^[ぁ-ゖ]+n?$/.test(await page.inputValue('#ai')), await page.inputValue('#ai'));
  check('kanji choices bar', !!(await page.$(`${V} .kbar`)));
  await page.click(`${V} #af .pri`);
  check('exact answer is right', /Exactly right/.test(await page.textContent(`${V} .verdict`)) && !(await page.$('#af')));
  await page.click('#qzn');
  await page.click('#idk');
  check("I don't know → missed", /Not yet · back to reviews/.test(await page.textContent(`${V} .verdict`)) && /No problem\./.test(await page.textContent(`${V} .verdict`)));
  await page.click('#qzn');
  const s2 = await st(page);
  const missedId = Object.keys(s2.items).find(id => s2.items[id].relearn);
  check('missed phrase is due again', !!missedId && s2.items[missedId].ivl === 0);

  // check yourself: a wrong answer with no Claude
  await page.click('#qza').catch(() => {});
  if (!(await page.$('#ai'))) { await page.click('#qzd'); await only(page, 'p'); await page.click('#qzgo'); }
  await page.type('#ai', 'nanika');
  await page.click(`${V} #af .pri`);
  check('no exact match and no Claude: check yourself', /Check yourself/.test(await page.textContent(`${V} #rev`)) && !!(await page.$('#qzy')));
  await page.click('#qzy');
  check('I got it counts as right', !!(await page.$(`${V} .verdict.correct`)));
  await page.click('#qzx');
  check('Quit goes to settings', !!(await page.$('#qzgo')));
  await page.close();
}

/* with Claude (faked) */
{
  const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(seed(true), [KNOWN, true]);
  await page.goto(url); await page.waitForTimeout(300); await page.click('#tabs button[data-t="quiz"]');
  check('typed answers checked by Claude', /checked by Claude/.test(await page.textContent(V)));
  await only(page, 'p'); await page.click('#qzgo');
  await page.type('#ai', 'konnichiha'); // wrong for both phrases, so Claude is asked
  await page.click(`${V} #af .pri`);
  await page.waitForSelector(`${V} .verdict`);
  const v = await page.textContent(`${V} .verdict`);
  check('Claude checks a near miss ("close" counts as missed)', (await page.evaluate(() => window.__asked)) === 1 && /Not yet/.test(v) && /You typed: こんにちは/.test(v) && /Natural: ありがとうございます/.test(v), v);
  await page.close();
}
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
