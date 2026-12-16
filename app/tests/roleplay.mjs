// Roleplay tab, with Claude faked: picker, a mission conversation (English, hint, sending, tasks ticking,
// the scene ending), carrying on across tabs, feedback (fixes, new words, + Add), play again, and errors.
// usage: node tests/roleplay.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const V = '#v-rp';

/* no Claude: the tab explains, Start is off */
{
  const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(url); await page.click('#skip-place'); await page.click('#tabs button[data-t="rp"]');
  check('without Claude: a note, and Start is off', /needs Claude/.test(await page.textContent(V)) && await page.isDisabled('#rpgo'));
  await page.close();
}

const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  window.__prompts = [];
  let turn = 0;
  const sample = { json: async p => {
    window.__prompts.push(p);
    if (window.__fail) throw new Error('down');
    if (p.startsWith('You are role-playing')) {
      turn++;
      return turn % 2 ? { jp: 'いらっしゃいませ。ご{注文|ちゅうもん}は？', en: 'Welcome. What would you like?', done: [], end: false }
        : { jp: 'かしこまりました。ありがとうございました。', en: 'Certainly. Thank you.', done: [0], end: true };
    }
    if (p.startsWith('A Japanese learner is in a roleplay')) return { jp: 'アイスラテをお{願|ねが}いします', en: 'An iced latte, please' };
    if (p.startsWith('You are a friendly Japanese teacher')) return { overall: 'Nice job ordering.', fixes: [{ you: 'aisurate', better: 'アイスラテをお{願|ねが}いします', why: 'Add the request.' }], words: [{ jp: '{店内|てんない}', en: 'eat in' }, { jp: '{持|も}ち{帰|かえ}り', en: 'take out' }], missed: 'オーツミルクにできますか' };
    return null;
  } };
  window.claude = { use: async n => (n === 'sample' ? sample : null) };
});
await page.goto(url); await page.click('#skip-place'); await page.waitForTimeout(200);
const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
await page.click('#tabs button[data-t="rp"]');

/* picker */
check('picker: Café and Freestyle chosen first', (await page.getAttribute(`${V} [data-rps="cafe"]`, 'aria-pressed')) === 'true' && (await page.getAttribute(`${V} [data-rpm="free"]`, 'aria-pressed')) === 'true');
await page.click(`${V} [data-rps="ramen"]`); await page.click(`${V} [data-rpm="mission"]`);
check('picking a scene and Mission', (await page.textContent('#rpgo')) === 'Start: Ramen shop' && /checklist/.test(await page.textContent(V)));

/* conversation */
await page.click('#rpgo');
await page.waitForSelector(`${V} .line.A`);
const tasks = await page.$$eval(`${V} .cbody > .small div`, d => d.length);
check('mission: 3–4 tasks', tasks >= 3 && tasks <= 4, tasks);
check('Claude opens the scene, with furigana', /注文ちゅうもん/.test(await page.textContent(`${V} .line.A .t`)));
const p0 = await page.evaluate(() => window.__prompts[0]);
check('prompt: scene, learner, secret checklist', /ramen shop staff/.test(p0) && /AP score 4/.test(p0) && /secret checklist/.test(p0));
await page.click(`${V} [data-rpe="0"]`);
check('English on tap', (await page.textContent(`${V} .line.A .e`)) === 'Welcome. What would you like?');
await page.click(`${V} [data-rpe="0"]`);
check('…and hidden again', !(await page.$(`${V} .line.A .e`)));
await page.click('#rphint');
await page.waitForSelector(`${V} .note`);
check('hint', /Try: アイスラテ/.test(await page.textContent(`${V} .note`)));
/* carry on across tabs */
await page.click('#tabs button[data-t="today"]'); await page.click('#tabs button[data-t="rp"]');
check('the roleplay carries on after switching tabs', (await page.$$(`${V} .line`)).length === 1 && !!(await page.$('#rpf')));
await page.type(`${V} #ai`, 'katame de onegaishimasu');
await page.click(`${V} #rpf .pri`);
await page.waitForSelector(`${V} .line.A:nth-of-type(3)`);
check('your line, in kana', /^Youかためで/.test((await page.textContent(`${V} .line.B`)).replace(/\s/g, '')), await page.textContent(`${V} .line.B`));
check('hint cleared after sending', !/Try:/.test(await page.textContent(V)));
check('a task ticks off', /Mission 1\//.test(await page.textContent(`${V} .ctop`)));
check('the scene ends: input off, Finish highlighted', /wrapped up/.test(await page.textContent(V)) && await page.isDisabled(`${V} #ai`) && (await page.getAttribute('#rpend', 'class')) === 'pri');

/* feedback */
await page.click('#rpend');
await page.waitForSelector(`${V} h3`);
check('feedback: overall, fixes, next time', /Nice job ordering/.test(await page.textContent(V)) && /You: aisurate/.test(await page.textContent(V)) && /For next time/.test(await page.textContent(V)));
check('roleplay logged', (await st()).rpLog.length === 1 && (await st()).rpLog[0].m === 'mission' && (await st()).rpLog[0].turns === 1);
const n0 = Object.keys((await st()).items).length;
await page.click(`${V} [data-rwa="0"]`);
check('+ Add a new word', Object.keys((await st()).items).length === n0 + 1 && (await page.textContent(`${V} [data-rwa="0"]`)) === '✓');
await page.click('#rwall');
check('+ Add all', Object.keys((await st()).items).length === n0 + 2 && await page.isDisabled(`${V} [data-rwa="1"]`));
check('saved words are reviewable', Object.keys((await st()).rpw).length === 2);
await page.click('#rpagain');
await page.waitForSelector(`${V} .line.A`);
check('play it again: a fresh conversation', (await page.$$(`${V} .line`)).length === 1);
/* finishing with nothing said goes back to the picker */
await page.click('#rpend');
check('finish without speaking: back to the picker', !!(await page.$('#rpgo')) && /Recent/.test(await page.textContent(V)) && (await st()).rpLog.length === 2);
/* Claude down */
await page.evaluate(() => { window.__fail = true; });
await page.click('#rpgo');
await page.waitForSelector(`${V} .note`);
check("Claude down: an error, and you can try again", /didn't answer/.test(await page.textContent(V)) && !(await page.isDisabled(`${V} #ai`)));
await page.click('#rpback');
check('Scenarios goes back', !!(await page.$('#rpgo')));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
