// Shadowing (with a faked mic and recorder, and without), dictation (letter-by-letter check), pitch accent lines,
// and sticky cards (leeches): flagged after 4 lapses, help on Today and in reviews, Claude hooks, pausing.
// usage: node tests/drills.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const fakes = () => {
  window.__spoken = [];
  speechSynthesis.speak = u => { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 40); };
  speechSynthesis.cancel = () => {};
  navigator.mediaDevices.getUserMedia = async () => ({ getTracks: () => [{ stop() {} }] });
  window.MediaRecorder = class { constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; } start() { this.state = 'recording'; window.__recs = (window.__recs || 0) + 1; } stop() { this.state = 'inactive'; this.ondataavailable({ data: new Blob(['x']) }); this.onstop(); } };
  window.__prompts = [];
  const sample = { json: async p => { window.__prompts.push(p); return /memory hook/.test(p) ? { hook: 'Ame: AH, MEh, rain again.' } : { parts: [{ jp: '{雨|あめ}', en: 'rain' }] }; } };
  window.claude = { use: async n => (n === 'sample' ? sample : null) };
};
const open = async (state, claude = false) => {
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('mainichi-jp-v1', JSON.stringify(s)); } }, { achInit: true, ach: {}, log: {}, savedAt: 1, placed: true, ...state });
  await page.addInitScript(fakes);
  if (!claude) await page.addInitScript(() => { window.claude = undefined; });
  await page.goto(url);
  return page;
};
const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));

/* ---------- shadowing ---------- */
{
  const page = await open({ items: {} });
  await page.click('#go-shadow'); await page.waitForSelector('#shstart');
  check('shadowing: record option offered', !!(await page.$('#shrec')));
  await page.click('#shrec'); await page.waitForSelector('#shd');
  check('shows the phrase', (await page.textContent('#shjp')).length > 1);
  await page.click('#shgo');
  await page.waitForSelector('#shcmp', { timeout: 5000 }).catch(() => {});
  check('records you, then offers model-then-me', !!(await page.$('#shcmp')) && (await page.evaluate(() => window.__recs)) === 1);
  await page.waitForSelector('#shgo:not([disabled])', { timeout: 5000 });
  check('counts shadowed phrases', Object.values((await saved(page)).shd)[0] === 1);
  check('says how many times', /Shadowed 1×/.test(await page.textContent('#shreps')));
  const before = await page.evaluate(() => window.__spoken.length);
  await page.click('#shslow2'); await page.waitForTimeout(100);
  check('slower replays the phrase', (await page.evaluate(() => window.__spoken.length)) > before);
  for (let k = 0; k < 8; k++) { await page.click('#shnext'); if (await page.$('#shdone')) break; }
  check('summary at the end', /8 phrases shadowed/.test(await page.textContent('#shdone')));
  await page.click('#shhome');
  // without recording
  await page.click('#go-shadow'); await page.click('#shalong'); await page.waitForSelector('#shd');
  await page.click('#shgo'); await page.waitForSelector('#shreps', { timeout: 5000 }).catch(() => {});
  check('without recording: still counts, no compare', !!(await page.$('#shreps')) && !(await page.$('#shcmp')));
  await page.close();
}

/* ---------- dictation ---------- */
{
  const page = await open({ items: {} });
  await page.click('#go-dict'); await page.waitForSelector('#dct');
  check('dictation hides the phrase until you answer', !(await page.$('#djp')));
  await page.waitForTimeout(100);
  const heard = await page.evaluate(() => window.__spoken[window.__spoken.length - 1]);
  await page.fill('#ai', heard); await page.press('#ai', 'Enter');
  await page.waitForSelector('#dres');
  check('typing exactly what was said: Correct', /Correct/.test(await page.textContent('#dres')), heard + ' → ' + await page.textContent('#dres'));
  await page.click('#dnext'); await page.waitForTimeout(100);
  const h2 = await page.evaluate(() => window.__spoken[window.__spoken.length - 1]);
  const cut = [...h2].filter(c => !/[、。！？!?\s]/.test(c)); cut.splice(1, 1);
  await page.fill('#ai', cut.join('')); await page.press('#ai', 'Enter');
  await page.waitForSelector('#dres');
  check('a dropped sound is marked', !/Correct/.test(await page.textContent('#dres')) && (await page.$$('#ddiff .m')).length >= 1, h2 + ' / ' + cut.join(''));
  check('then shows the phrase', !!(await page.$('#djp')));
  const d = Object.values((await saved(page)).dct)[0];
  check('dictation logged', d.n === 2 && d.ok === 1, JSON.stringify(d));
  await page.close();
}

/* ---------- pitch accent + sticky cards ---------- */
{
  const page = await open({ items: { 'v:雨': { ivl: 3, ease: 2.3, reps: 4, lapses: 3, due: 0 } } }, true);
  await page.click('#v-today button.step[data-step="review"]');
  await page.waitForSelector('#idk'); await page.click('#idk');
  await page.waitForSelector('.pitch', { timeout: 5000 }).catch(() => {});
  const p = await page.$('.pitch');
  check('vocab answer shows a pitch line', !!p);
  if (p) {
    check('雨 is atamadaka (頭高)', /頭高/.test(await p.getAttribute('aria-label')));
    check('2 morae + a particle dot', (await page.$$('.pitch circle')).length === 3);
    check('kana hidden until tapped', !(await page.$('.pitch text')));
    await p.click();
    check('tap shows あ め', (await page.$$eval('.pitch text', t => t.map(x => x.textContent).join(''))) === 'あめ');
  }
  await page.click('button[data-g="1"]');
  const s = (await saved(page)).items['v:雨'];
  check('4th lapse flags it sticky', s.lapses === 4 && s.leech === true, JSON.stringify(s));
  await page.waitForSelector('#idk, #show'); await page.click((await page.$('#show')) ? '#show' : '#idk');
  await page.waitForSelector('.leechnote', { timeout: 3000 }).catch(() => {});
  check('review shows the sticky card help', /Sticky card · missed 4 times/.test(await page.textContent('#v-today')));
  await page.click('.leechnote .lhk');
  await page.waitForSelector('.leechnote .lhook', { timeout: 3000 }).catch(() => {});
  check('Claude memory hook shown', /AH, MEh/.test(await page.textContent('.leechnote')));
  await page.click('button[data-g="1"]');
  await page.click('button[data-home]');
  await page.waitForTimeout(100);
  await page.waitForSelector('#go-leech');
  check('Today flags sticky cards', /1 sticky card/.test(await page.textContent('#v-today')));
  await page.click('#go-leech'); await page.waitForSelector('#leeches');
  check('list shows the card and its hook', /雨/.test(await page.textContent('#leeches')) && /AH, MEh/.test(await page.textContent('#leeches')));
  await page.click('#leeches .lpause');
  check('pause takes it out of reviews', (await saved(page)).items['v:雨'].susp === true);
  await page.click('#leeches .lmine'); await page.fill('.lhin', 'my own hook'); await page.press('.lhin', 'Enter');
  check('write your own hook', (await saved(page)).lh['v:雨'].t === 'my own hook');
  await page.click('#leeches .lok');
  check("it's fine now: unflagged, next lapse needs 4 more", (await saved(page)).items['v:雨'].leech === false && (await saved(page)).items['v:雨'].leechAt === 4);
  await page.click('#lhome');
  check('review step: nothing due while paused', !/1 due/.test(await page.textContent('#v-today .steps')));
  await page.close();
}
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
