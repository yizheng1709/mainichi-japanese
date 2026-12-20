// Speaking: the drill (repeat / from memory) grades what speech recognition heard; Claude explains near misses;
// the mic in typed answers fills the box; mic errors are explained. Speech recognition is faked.
// usage: node tests/speaking.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const setup = (withClaude) => {
  if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: {} })); }
  speechSynthesis.speak = () => {};
  window.__said = null; window.__micErr = null; window.__prompts = [];
  /* fake speech recognition: says window.__said (or the current phrase's kana when __said is 'RIGHT') */
  window.webkitSpeechRecognition = class {
    start() { setTimeout(() => {
      if (window.__micErr) { this.onerror && this.onerror({ error: window.__micErr }); this.onend && this.onend(); return; }
      let t = window.__said;
      if (t === 'RIGHT') { const r = document.querySelector('#spjp'); t = r ? [...r.querySelectorAll('rt')].reduce((s, rt) => s, r.textContent) : ''; t = window.__target || t; }
      const alt = { transcript: t }; const res = [alt]; res.isFinal = true;
      this.onresult && this.onresult({ results: [res] }); this.onend && this.onend();
    }, 30); }
    stop() {}
  };
  window.SpeechRecognition = window.webkitSpeechRecognition;
  if (withClaude) { const sample = { json: async p => { window.__prompts.push(p); return { verdict: 'close', feedback: 'The ending was missing.' }; } }; window.claude = { use: async n => (n === 'sample' ? sample : null) }; }
};
let page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(setup, true);
await page.goto(url);
check('Speaking drill button on Today', !!(await page.$('#go-speak')));
await page.click('#go-speak');
await page.waitForSelector('#spstart');
await page.click('#sprepeat');
await page.waitForSelector('#spk');
check('repeat mode shows the Japanese', !!(await page.$('#spjp')));
// say it exactly: the kana of the phrase
const kana = await page.evaluate(() => [...document.querySelector('#spjp').childNodes].map(n => n.nodeName === 'RUBY' ? n.querySelector('rt').textContent : n.textContent).join(''));
await page.evaluate(k => { window.__said = k; }, kana);
await page.click('#spmic');
await page.waitForSelector('#spres');
check('saying it right: Correct', /Correct/.test(await page.textContent('#spres')), await page.textContent('#spres'));
check('shows what was heard', (await page.textContent('#spheard')).includes(kana.slice(0, 3)));
check('Claude not asked for an exact match', (await page.evaluate(() => window.__prompts.length)) === 0);
await page.click('#spnext');
// a wrong-ish answer: Claude explains
await page.evaluate(() => { window.__said = 'すみません'; });
await page.click('#spmic');
await page.waitForSelector('#spres');
const r2 = await page.textContent('#spres');
check('near miss: Claude feedback shown', /Close/.test(r2) && /ending was missing/.test(r2), r2);
check('prompt includes what was heard', /すみません/.test(await page.evaluate(() => window.__prompts[0] || '')));
check('Try again offered', /Try again/.test(await page.textContent('#spmic')));
// skip through the rest
for (let k = 0; k < 10; k++) { const sk = await page.$('#spskip'); const nx = await page.$('#spnext'); if (nx) await nx.click(); else if (sk) await sk.click(); else break; await page.waitForTimeout(50); if (await page.$('#spdone')) break; }
check('summary at the end', /right first time/.test(await page.textContent('#spdone')));
const st = await page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')).spk);
check('spoken phrases counted', Object.values(st)[0] >= 2, JSON.stringify(st));
await page.click('#sphome');
// from memory hides the Japanese until you've said it
await page.click('#go-speak'); await page.click('#spmemory'); await page.waitForSelector('#spk');
check('from memory hides the Japanese', !(await page.$('#spjp')));
await page.evaluate(() => { window.__said = 'ちがう'; });
await page.click('#spmic'); await page.waitForSelector('#spres');
check('…and shows it after you speak', !!(await page.$('#spjp')));
// mic blocked
await page.evaluate(() => { window.__micErr = 'not-allowed'; });
await page.click('#spmic'); await page.waitForTimeout(150);
check('blocked mic explained', /microphone is blocked/.test(await page.textContent('#spk')));
// mic in typed answers: a review card where you type the Japanese
await page.close();
page = await browser.newPage();
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(setup, false);
await page.addInitScript(() => { const s = JSON.parse(localStorage.getItem('mainichi-jp-v1')); s.items = { coffee: { ivl: 1, ease: 2.5, reps: 2, lapses: 0, due: 0 } }; localStorage.setItem('mainichi-jp-v1', JSON.stringify(s)); window.__said = 'コーヒーください'; });
await page.goto(url);
await page.click('#v-today button.step[data-step="review"]');
await page.waitForSelector('#amic', { timeout: 5000 }).catch(() => {});
const amic = await page.$('#amic');
if (amic) { await amic.click(); await page.waitForTimeout(150); check('mic fills the answer box', (await page.inputValue('#ai')) === 'コーヒーください'); }
else check('mic button in the answer box', false, 'no #amic');
await page.close();
// no speech recognition: drill explains, answer box has no mic
page = await browser.newPage();
await page.addInitScript(() => { window.webkitSpeechRecognition = undefined; window.SpeechRecognition = undefined; localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: {} })); });
await page.goto(url);
await page.click('#go-speak');
check('no speech recognition: explained', /can't turn speech into text/.test(await page.textContent('#v-today')));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
