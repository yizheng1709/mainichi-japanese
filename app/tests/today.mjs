// Today: placement test, the home screen (themes, steps, notes, buttons), a full review session with every card
// type (new phrase, typed answer, listen, sign reading, JLPT review, full order), grading by button and by key,
// "All steps", session complete, the listening dialogue (with and without Claude), and today's culture lesson.
// usage: node tests/today.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const T = '#v-today';
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
async function open(state, claude) {
  const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(([state, claude]) => {
    if (state && !sessionStorage.getItem('s')) { sessionStorage.setItem('s', 1); localStorage.setItem('mainichi-jp-v1', JSON.stringify(state)); }
    if (claude) {
      const sample = { json: async p => {
        if (/short, natural Japanese dialogue/.test(p)) return { title: 'At the station', lines: [{ s: 'A', jp: 'どちらまで？', en: 'Where to?' }, { s: 'B', jp: '{東京|とうきょう}までお{願|ねが}いします', en: 'To Tokyo, please.' }], questions: [{ q: 'Where to?', o: ['Tokyo', 'Kyoto', 'Osaka', 'Nara'], a: 0 }, { q: 'Polite?', o: ['Yes', 'No', 'Maybe', 'Unsure'], a: 0 }] };
        return { verdict: 'close', feedback: 'Almost.', natural: '' };
      } };
      window.claude = { use: async n => (n === 'sample' ? sample : null) };
    }
  }, [state, claude]);
  await page.goto(url); await page.waitForTimeout(300);
  return page;
}
const st = page => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
const txt = (page, s) => page.textContent(s);

/* ---------- placement ---------- */
{
  const page = await open(null);
  check('first visit offers the placement test', /Welcome back to Japanese/.test(await txt(page, T)));
  await page.click('#go-place');
  check('placement: 24 phrases', /1 \/ 24/.test(await txt(page, `${T} .ctop`)));
  await page.fill('#ai', 'nanika');
  await page.click(`${T} #af .pri`);
  await page.waitForSelector('#sp');
  check('no Claude: mark yourself', /Compare yours with the answer/.test(await txt(page, `${T} #rev`)));
  await page.click('#sp');
  check('partly = close, ½ point', /Close · \+½/.test(await txt(page, `${T} .verdict`)));
  await page.click('#nx');
  for (let i = 1; i < 24; i++) { await page.click('#idk'); await page.click('#nx'); }
  check('score screen', /Your score: 0\.5 \/ 24/.test(await txt(page, `${T} h2`)));
  const s = await st(page);
  check('placement saved, every phrase in the review pile', s.placement && s.placement.score === 0.5 && Object.keys(s.items).length === 24 && Object.values(s.items).every(x => x.relearn));
  await page.click('#no');
  check('then today\'s session', /Today's session/.test(await txt(page, `${T} h2`)) && (await st(page)).placed === true);
  await page.close();
}

/* ---------- home screen ---------- */
{
  const page = await open({ placed: true, savedAt: 1, items: {} });
  check('home: pick a theme', /Pick today's theme/.test(await txt(page, `${T} h2`)) && (await page.$$(`${T} [data-th]`)).length > 20);
  check('steps you can tap', (await page.$$(`${T} [data-step]`)).length >= 5);
  await page.click(`${T} [data-step="review"]`);
  check('review step with nothing due: a note', /No reviews due right now/.test(await txt(page, '#stepnote')));
  await page.click(`${T} [data-step="new"]`);
  check('new phrases without a theme: a note', /Pick a theme below first/.test(await txt(page, '#stepnote')));
  check('Start all is off with nothing to do', await page.isDisabled('#go'));
  await page.click(`${T} [data-th="konbini"]`);
  check('picking a theme', (await page.getAttribute(`${T} [data-th="konbini"]`, 'aria-pressed')) === 'true' && (await st(page)).theme === 'konbini' && /Start all: 0 reviews \+ \d+ new/.test(await txt(page, '#go')));
  await page.click(`${T} #ring`);
  check('the ring opens Real media', !(await page.evaluate(() => document.querySelector('#v-media').classList.contains('hidden'))));
  await page.click('#tabs button[data-t="today"]');
  await page.click('#go-lessons');
  check('All lessons opens Lessons', !(await page.evaluate(() => document.querySelector('#v-library').classList.contains('hidden'))));
  await page.click('#tabs button[data-t="today"]');

  /* today's culture lesson */
  const cult = await page.$(`${T} [data-step="culture"]`);
  if (cult) {
    await cult.click();
    check('culture on Today, with the steps', !!(await page.$(`${T} .cbody`)) && !!(await page.$(`${T} .steps`)) && !!(await page.$(`${T} [data-home]`)));
    await page.click(`${T} [data-o="0"]`); await page.click('#cb');
    check('Done goes home, the step is done', !!(await page.$(`${T} [data-th]`)) && /done/.test(await page.getAttribute(`${T} [data-step="culture"]`, 'class')));
  } else check('a culture step today', false);

  /* listening without Claude */
  await page.click('#go-listen');
  await page.waitForSelector(`${T} #lp`);
  check('listening: a dialogue with questions, transcript hidden', (await page.$$(`${T} [data-q]`)).length >= 4 && (await page.getAttribute('#tx', 'class')) === 'hidden');
  await page.click('#tr');
  check('transcript on tap', (await page.getAttribute('#tx', 'class')) === '');
  await page.click('#tr');
  const qs = await page.$$eval(`${T} .q`, q => q.length);
  for (let i = 0; i < qs; i++) await page.click(`${T} [data-q="${i}"][data-o="0"]`);
  check('answering every question shows the transcript', (await page.getAttribute('#tx', 'class')) === '');
  await page.click(`${T} [data-home]`);
  check('"All steps" goes home; listen step done', /done/.test(await page.getAttribute(`${T} [data-step="listen"]`, 'class')));
  await page.close();
}

/* ---------- listening with Claude ---------- */
{
  const page = await open({ placed: true, savedAt: 1, items: {} }, true);
  await page.click('#go-listen');
  await page.waitForSelector(`${T} #lp`);
  check('Claude writes the dialogue', (await txt(page, `${T} .prompt`)) === 'At the station' && (await page.$$(`${T} .q`)).length === 2);
  await page.close();
}

/* ---------- a full session ---------- */
{
  const due = { ivl: 1, ease: 2.5, reps: 0, lapses: 0, due: 1 };
  const page = await open({ placed: true, savedAt: 1, theme: 'konbini', themeDate: today(),
    items: { fukuro: { ...due }, atatame: { ...due, reps: 1 }, pointcard: { ...due, reps: 2, due: 9e12 }, 'r-deguchi': { ...due }, 'j-5-0': { ...due } } });
  check('home: today\'s session', /Today's session/.test(await txt(page, `${T} h2`)) && /Start all: 4 reviews \+ \d+ new/.test(await txt(page, '#go')));
  await page.click('#go');
  // "All steps" mid-session goes home, and the session can start again
  check('session card with steps and "All steps"', !!(await page.$(`${T} .card`)) && !!(await page.$(`${T} [data-home]`)));
  await page.click(`${T} [data-home]`);
  check('"All steps" goes home', !!(await page.$('#go')));
  await page.click('#go');
  const memory = new Map(), kinds = new Set();
  let rounds = 0, keyed = 0, knew = 0;
  while (rounds < 80) {
    if (await page.$(`${T} [data-th]`)) break; // home: the session is over
    rounds++;
    const kind = await page.$eval(`${T} .ctop`, d => d.className.replace('ctop ', ''));
    const key = (await txt(page, `${T} .cbody`)).slice(0, 120);
    kinds.add(kind);
    if (kind === 'new') {
      if (!knew) { knew++; await page.click('#knew'); } else await page.click('#ok');
      continue;
    }
    if (await page.$(`${T} [data-o]`)) { // JLPT review
      await page.click(`${T} [data-o="0"]`);
      await page.click(`${T} [data-g]`);
      continue;
    }
    if (await page.$('#show')) { // listen
      await page.click('#show');
      await page.click(`${T} [data-g="3"]`);
      continue;
    }
    // typed: the answer we saw last time, else "I don't know"
    const known = memory.get(key);
    if (known) { await page.fill('#ai', known); await page.click(`${T} #af .pri`); }
    else await page.click('#idk');
    await page.waitForSelector(`${T} #rev .verdict, ${T} #sy`);
    if (await page.$('#sy')) await page.click('#sy');
    // the answer shown: kanji for phrases, the reading (kana) for signs
    const ans = await page.$eval(`${T} #rj`, (d, reading) => [...d.childNodes].map(n => n.nodeName === 'RUBY' ? (reading ? n.querySelector('rt').textContent : n.firstChild.textContent) : n.textContent).join(''), kind === 'read');
    memory.set(key, ans);
    if (await page.$('#nx')) { await page.click('#nx'); continue; } // order card
    if (await page.$(`${T} [data-g="3"]`)) { await page.keyboard.press('3'); keyed++; } // grade by key
    else await page.click(`${T} [data-g="1"]`);
  }
  check('session runs to the end', rounds > 6 && rounds < 80, rounds);
  check('every card type came up', ['new', 'speak', 'listen', 'read', 'place'].every(k => kinds.has(k)), [...kinds].join());
  check('grading by key 3', keyed > 0);
  check('session complete note', /Session complete/.test(await txt(page, `${T} .note`)));
  const s = await st(page);
  check('reviews logged and graded', s.log[today()].r >= 5 && s.items.fukuro.ivl > 0.9 && !s.items.fukuro.relearn /* about a day (intervals get ±5% jitter) */, JSON.stringify({ r: s.log[today()], fukuro: s.items.fukuro }));
  check('I already know this: 7 days', Object.values(s.items).some(x => x.ivl === 7 && x.ease === 2.6));
  check('today\'s new phrases lesson logged', (s.lDone && s.lDone.keys.some(k => k.startsWith('p:konbini:'))));
  await page.close();
}
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
