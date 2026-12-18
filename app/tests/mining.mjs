// Sentence mining in Real media: Claude breaks a line down; the sentence and ticked words become reviews;
// the mined list; without Claude, a card from your own meaning.
// usage: node tests/mining.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const browser = await chromium.launch(), errors = [];
const seed = withClaude => {
  if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('mainichi-jp-v1', JSON.stringify({ placed: true, items: {}, savedAt: 1, achInit: true, ach: {}, log: {} })); }
  speechSynthesis.speak = () => {};
  window.__prompts = [];
  const sample = { json: async p => { window.__prompts.push(p); if (window.__fail) throw new Error('down');
    return { jp: 'マジで？もう{終|お}わっちゃったの？', en: "Seriously? It's already over?", words: [{ jp: 'マジ', en: 'seriously, for real (slang)' }, { jp: '{終|お}わる', en: 'to end, finish' }],
      grammar: [{ point: '〜ちゃった', explain: 'Casual contraction of 〜てしまった: it happened (and that is a shame).' }], nuance: 'Very casual; friends talking. マジで sounds young and surprised.' }; } };
  if (withClaude) window.claude = { use: async n => (n === 'sample' ? sample : null) };
};
const st = page => page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));

/* with Claude */
let page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(seed, true);
await page.goto(url);
await page.click('#tabs button[data-t="media"]');
await page.waitForSelector('#miner');
check('mining card on Real media', /Sentence mining/.test(await page.textContent('#miner')));
check('button off until you paste', await page.isDisabled('#mgo'));
await page.fill('#mtext', 'マジで？もう終わっちゃったの？');
await page.fill('#msrc', 'Frieren ep 3');
await page.click('#mgo');
await page.waitForSelector('#mres');
const pr = await page.evaluate(() => window.__prompts[0]);
check('prompt has the line and source', /終わっちゃったの/.test(pr) && /Frieren ep 3/.test(pr));
const res = await page.textContent('#mres');
check('translation, nuance, grammar, words', /Seriously/.test(res) && /friends talking/.test(res) && /ちゃった/.test(res) && (await page.$$('#mres .mw')).length === 2);
check('sentence has furigana', !!(await page.$('#mres .jp ruby')));
await page.uncheck('#mres [data-mw="0"]');
await page.click('#mkeep');
let s = await st(page);
check('sentence saved as a review', !!s.items['r:マジで？もう終わっちゃったの？'], Object.keys(s.items).join(','));
check('ticked word saved, unticked not', !!s.items['r:終わる'] || Object.keys(s.items).some(k => k !== 'r:マジで？もう終わっちゃったの？' && /終わる/.test(k)), Object.keys(s.items).join(','));
check('unticked word not saved', !s.items['r:マジ']);
check('mined list saved with source', s.mine.length === 1 && s.mine[0].src === 'Frieren ep 3');
check('button says saved', /Saved to reviews/.test(await page.textContent('#mkeep')));
check('text box cleared', (await page.inputValue('#mtext')) === '');
await page.click('#mlist');
check('mined list shows it', /Seriously/.test(await page.textContent('#mlistv')));
// review card labelled
await page.click('#tabs button[data-t="today"]');
await page.click('#v-today button.step[data-step="review"]');
await page.waitForSelector('#v-today .card', { timeout: 3000 }).catch(() => {});
check('shows in reviews as Mined from media', /Mined from media/.test(await page.textContent('#v-today')));
// Claude failing
await page.click('#tabs button[data-t="media"]');
await page.evaluate(() => { window.__fail = true; });
await page.fill('#mtext', 'いただきます'); await page.click('#mgo'); await page.waitForTimeout(200);
check('Claude failing shows a message', /couldn't break/.test(await page.textContent('#merr')));
// remove from list
await page.click('#mlist'); await page.click('[data-md]');
s = await st(page);
check('Remove from list', s.mine.length === 0 && !!s.items['r:マジで？もう終わっちゃったの？']);
await page.close();

/* without Claude: make a card from your own meaning */
page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(seed, false);
await page.goto(url);
await page.click('#tabs button[data-t="media"]');
await page.fill('#mtext', 'お腹すいた');
await page.click('#mgo');
check('asks for the meaning first', /Add what it means/.test(await page.textContent('#merr')));
await page.fill('#mmean', "I'm hungry");
await page.click('#mgo');
await page.click('#mkeep');
s = await st(page);
check('card saved without Claude', !!s.items['r:お腹すいた'] && s.mine[0].en === "I'm hungry");
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
