// Graded reading: list by level, a story with look-up words, readings/English toggles, speed, questions, saving words; a Claude story.
// usage: node tests/reading.mjs <url>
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
  window.__prompts = [];
  const sample = { json: async p => { window.__prompts.push(p); if (window.__fail) throw new Error('down');
    return { title: '{雨|あめ}の{日|ひ}', en: 'A rainy day', paragraphs: [{ jp: '{今日|きょう}は<{雨|あめ}>です。<{傘|かさ}>を{持|も}って{行|い}きます。', en: "It's raining today. I'll take an umbrella." }, { jp: '{駅|えき}で{友|とも}だちに{会|あ}いました。', en: 'I met a friend at the station.' }],
      words: [{ text: '{雨|あめ}', dict: '', en: 'rain' }, { text: '{傘|かさ}', dict: '', en: 'umbrella' }], questions: [{ q: 'What is the weather?', options: ['Rain', 'Sun', 'Snow', 'Wind'], answer: 0 }, { q: 'Where did they meet a friend?', options: ['At the station', 'At home', 'At school', 'At a café'], answer: 0 }] }; } };
  window.claude = { use: async n => (n === 'sample' ? sample : null) };
});
await page.goto(url);
await page.click('#tabs button[data-t="read"]');
await page.waitForSelector('#rdlist');
const V = '#v-read';
check('N4 stories listed first', (await page.$$(`${V} [data-rs]`)).length === 2);
await page.click(`${V} [data-rlv="2"]`);
check('N2 filter', /満員電車/.test(await page.textContent('#rdlist')));
await page.click(`${V} [data-rlv="4"]`);
await page.click(`${V} [data-rs="konbini"]`);
await page.waitForSelector('#rd');
check('story opens with 4 paragraphs', (await page.$$('#rd .rdp')).length === 4);
check('look-up words underlined', (await page.$$('#rd .lk')).length >= 9);
await page.click('#rd .lk[data-lk="店員"]');
check('tap a word: meaning shows', /shop clerk/.test(await page.textContent('#rd .rdlook')));
await page.click('#rd .lk[data-lk="温めますか"]');
const look = await page.textContent('#rd .rdlook');
check('dictionary form and reading shown', /温める/.test(look) && /あたためる/.test(look), look);
await page.click('#rdadd');
const s1 = await page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')));
check('+ Review saves the word', Object.keys(s1.items).some(k => /温める/.test(k)), Object.keys(s1.items).join(','));
check('button says In reviews', /In reviews/.test(await page.textContent('#rdadd')));
await page.click('#rdx');
check('close look-up', !(await page.$('#rd .rdlook')));
await page.click('#rdall');
check('Show all readings', await page.evaluate(() => getComputedStyle(document.querySelector('#rd .rdtext rt')).visibility === 'visible'));
await page.click('#rden');
check('Show English', (await page.$$('#rd .rden')).length === 4);
check('questions hidden before reading', !(await page.$('#rd .rdq')));
await page.click('#rdfin');
check('reading speed shown', /characters a minute/.test(await page.textContent('#rdspeed')));
const qs = await page.$$('#rd .rdq');
check('3 questions', qs.length === 3);
for (const q of qs) { const b = await q.$$('button'); await b[0].click(); }
check('score shown', /\d \/ 3/.test(await page.textContent('#rdres')));
const s2 = await page.evaluate(() => JSON.parse(localStorage.getItem('mainichi-jp-v1')).rd);
check('result saved', s2.konbini && s2.konbini.n === 3 && s2.konbini.cpm > 0, JSON.stringify(s2));
await page.click('#rdnext');
await page.waitForSelector('#rd');
check('Next story opens an unread one', /銭湯/.test(await page.textContent('#rd h2')));
await page.click('#rdback');
check('list marks the read story', /✓/.test(await page.textContent(`${V} [data-rs="konbini"]`)) && /chars\/min/.test(await page.textContent(`${V} [data-rs="konbini"]`)));
// Claude writes a story
await page.click('#rdnew');
await page.waitForSelector('#rd');
await page.waitForFunction(() => /雨/.test(document.querySelector('#rd h2')?.textContent || ''), null, { timeout: 3000 }).catch(() => {});
check('Claude story opens', /雨.*の日/.test(await page.textContent('#rd h2')) && /Written by Claude/.test(await page.textContent('#v-read .ctop')), await page.textContent('#rd h2'));
check('prompt asks for the level', /JLPT N4/.test(await page.evaluate(() => window.__prompts[0])));
await page.click('#rd .lk[data-lk="傘"]');
check('Claude story look-up', /umbrella/.test(await page.textContent('#rd .rdlook')));
await page.click('#rdback');
check('Claude story kept in the list', /by Claude/.test(await page.textContent('#rdlist')));
await page.evaluate(() => { window.__fail = true; });
await page.click('#rdnew'); await page.waitForTimeout(200);
check('Claude failing shows a message', /couldn't write/.test(await page.textContent(V)));
// remembered after reload
await page.reload(); await page.click('#tabs button[data-t="read"]');
check('saved after reload', /✓/.test(await page.textContent(`${V} [data-rs="konbini"]`)) && /by Claude/.test(await page.textContent('#rdlist')));
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
