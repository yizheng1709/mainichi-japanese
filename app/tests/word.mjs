// Word of the day on Today: a step and a button open it; word, strokes, origin, examples; quiz; misses go to reviews.
// usage: node tests/word.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 390, height: 844 } }), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(() => {
  if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1');
  localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: {} }));
  speechSynthesis.speak = () => {};
});
await page.goto(url);
const step = await page.waitForSelector('#v-today button.step[data-step="word"]', { timeout: 5000 }).catch(() => null);
check('Word of the day step on Today', !!step);
const stepText = step ? await step.textContent() : '';
check('step names the word and level', /N[123]/.test(stepText), stepText);
check('button on Today', !!(await page.$('#go-word')));
await step.click();
await page.waitForSelector('#wd');
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')).wd);
const s1 = await st();
check('word saved for today', !!s1.id && !!s1.date, JSON.stringify(s1));
check('word shown with meaning', (await page.textContent('#wdw')).length > 0 && (await page.textContent('#wd .en')).length > 2);
const hasKanji = await page.evaluate(() => /\p{Script=Han}/u.test(document.querySelector('#wdw').textContent));
if (hasKanji) {
  await page.waitForSelector('#wd .kw svg', { timeout: 5000 }).catch(() => {});
  check('stroke viewer shown', !!(await page.$('#wd .kw svg')));
  await page.click('#wd .kseg button[data-m="trace"]');
  check('trace mode works', !!(await page.waitForSelector('#wd .kw svg', { timeout: 3000 }).catch(() => null)));
  const kb = await page.$$('#wd button.kb');
  if (kb.length > 1) { const c = await kb[1].textContent(); await kb[1].click(); await page.waitForTimeout(200); check('switch kanji', (await page.textContent('#wd .kch')) === c); }
}
check('three examples, word in bold', (await page.$$('#wd .wdex')).length === 3 && (await page.$$('#wd .wdex .wdhl')).length === 3);
// tapping the word toggles its reading
if (hasKanji) { const r = await page.$('#wdw ruby'); await r.click(); check('tap shows reading', await r.evaluate(e => e.classList.contains('on'))); }
// same word after going home and coming back
await page.click('#v-today [data-home]'); await page.click('#v-today button.step[data-step="word"]'); await page.waitForSelector('#wd');
check('same word all day', (await st()).id === s1.id);
// Another word
await page.click('#wdother'); await page.waitForTimeout(150);
const s2 = await st();
check('Another word picks a different one', s2.id !== s1.id, s2.id);
// quiz: answer wrong on the first question, right on the rest
await page.click('#wdquiz');
check('meaning hidden during the quiz', !(await page.$('#wd .en')) && !(await page.$('#wdw')));
let n = 0, wrong = false;
while (await page.$('#wdq')) {
  const right = await page.evaluate(() => { const b = [...document.querySelectorAll('#wdq .opts button')]; return b.length; });
  // find the right one by answering and checking: first question pick a wrong one on purpose
  const opts = await page.$$('#wdq .opts button');
  check(`question ${n + 1} has 4 options`, opts.length === 4 && right === 4, String(opts.length));
  if (!wrong) { await opts[0].click(); const ok = await opts[0].evaluate(e => e.classList.contains('right')); if (!ok) wrong = true; }
  else await opts[0].click();
  check(`question ${n + 1} marks an answer`, !!(await page.$('#wdq .opts button.right')));
  await page.click('#wdnext'); n++;
  if (n > 6) break;
}
check('3–4 questions', n >= 3 && n <= 4, String(n));
await page.waitForSelector('#wdres');
const res = await page.textContent('#wdres');
check('score shown', /\d \/ \d/.test(res), res);
const s3 = await page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
check('quiz recorded', s2.id in s3.wd.done);
const missed = !/^(\d) \/ \1/.test(res.trim());
if (missed) check('missed word goes to reviews', !!s3.items['wd:' + s2.id]);
else { await page.click('#wdadd'); await page.waitForTimeout(100); check('+ Add to reviews', !!(await page.evaluate(id => JSON.parse(localStorage.getItem('mainichi-jp-v1')).items[id], 'wd:' + s2.id))); }
check('add button shows In reviews', /In reviews/.test(await page.textContent('#wdadd')));
await page.click('#wddone');
await page.waitForSelector('#v-today button.step[data-step="word"].done', { timeout: 3000 }).catch(() => {});
check('step done on Today', !!(await page.$('#v-today button.step[data-step="word"].done')));
check('button hidden once done', !(await page.$('#go-word')));
// after a reload it comes up in reviews, labelled Word of the day
await page.reload(); await page.click('#v-today button.step[data-step="review"]');
await page.waitForSelector('#v-today .ctop', { timeout: 3000 }).catch(() => {});
let lab = '';
for (let k = 0; k < 6; k++) { // kanji-reading cards (kanji from the word's sentences) may come first
  lab = await page.evaluate(() => document.querySelector('#v-today .card')?.textContent || '');
  if (/Word of the day/.test(lab) || !(await page.$('#kr .opts button'))) break;
  await page.click('#kr .opts button'); await page.click('#kr button[data-g]'); await page.waitForTimeout(150);
}
check('review card for the word', /Word of the day/.test(lab), lab.slice(0, 120));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
