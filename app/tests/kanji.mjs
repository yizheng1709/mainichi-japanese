// Drawing test for kanji tracing: stroke viewer (Kanji tab) and Practice writing, with mouse and touch.
// usage: node tests/kanji.mjs <url>
import { createRequire } from 'module';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };

// points along stroke k of the pad inside `scope`, in page coordinates (reverse = draw it backwards)
const strokePts = (page, scope, k, reverse = false) => page.evaluate(([scope, k, reverse]) => {
  const svg = document.querySelector(scope + ' svg.draw'), p = svg.querySelectorAll('.kguide')[k], r = svg.getBoundingClientRect(), L = p.getTotalLength();
  const pts = []; for (let i = 0; i <= 12; i++) { const q = p.getPointAtLength(L * i / 12); pts.push([r.left + q.x * r.width / 109, r.top + q.y * r.height / 109]); }
  return reverse ? pts.reverse() : pts;
}, [scope, k, reverse]);
const mouseStroke = async (page, pts) => { await page.mouse.move(...pts[0]); await page.mouse.down(); for (const p of pts.slice(1)) await page.mouse.move(...p); await page.mouse.up(); };
const count = (page, scope) => page.evaluate(s => document.querySelectorAll(s + ' svg.draw .kguide').length, scope);
const msg = (page, scope) => page.evaluate(s => document.querySelector(s + ' .kmsg').textContent, scope);

const browser = await chromium.launch();
const errors = [];

/* 1. stroke viewer on a phone, by touch */
{
  const ctx = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(url); await page.waitForTimeout(600);
  await page.click('#tabs button[data-t="kanji"]'); await page.click('[data-kv="jlpt"]'); await page.click('[data-kl="国"]');
  await page.waitForSelector('#kdet .kseg');
  await page.waitForTimeout(700);
  check('animate shows progress', /Stroke \d+ of \d+|Done/.test(await msg(page, '#kdet')));
  await page.click('#kdet [data-m="num"]');
  check('numbered shows one number per stroke', await page.evaluate(() => document.querySelectorAll('#kdet .kn').length === document.querySelectorAll('#kdet .ks').length));
  await page.click('#kdet [data-m="trace"]');
  await page.evaluate(() => document.querySelector('#kdet svg.draw').scrollIntoView({ block: 'center' })); // touches off screen are dropped
  const n = await count(page, '#kdet');
  const cdp = await ctx.newCDPSession(page);
  const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  // stroke 1 with a second finger landing midway: should still count
  const p0 = await strokePts(page, '#kdet', 0);
  await touch('touchStart', [{ x: p0[0][0], y: p0[0][1], id: 1 }]);
  for (let i = 1; i < p0.length; i++) await touch('touchMove', [{ x: p0[i][0], y: p0[i][1], id: 1 }, ...(i >= 6 ? [{ x: 20, y: 600, id: 2 }] : [])]);
  await touch('touchEnd', []);
  await page.waitForTimeout(100);
  check('touch stroke with a second finger counts', n === 1 ? /Perfect/.test(await msg(page, '#kdet')) : /stroke 2 of/.test(await msg(page, '#kdet')), await msg(page, '#kdet'));
  const touchStroke = async pts => { await touch('touchStart', [{ x: pts[0][0], y: pts[0][1], id: 1 }]); for (const p of pts.slice(1)) await touch('touchMove', [{ x: p[0], y: p[1], id: 1 }]); await touch('touchEnd', []); };
  if (n > 1) {
    // stroke 2 backwards: wrong direction
    await touchStroke(await strokePts(page, '#kdet', 1, true));
    const m = await msg(page, '#kdet');
    check('reversed stroke is caught', /wrong direction|isn’t stroke 2/.test(m), m);
    check('reversed stroke is drawn red', await page.evaluate(() => document.querySelector('#kdet .ku').classList.contains('bad')));
    await page.click('#kdet .khb');
    check('hint flashes the next stroke', await page.evaluate(() => !!document.querySelector('#kdet .kpeek')));
    for (let k = 1; k < n; k++) await touchStroke(await strokePts(page, '#kdet', k));
    const d = await msg(page, '#kdet');
    check('finishing reports the retry', /Done, with 1 retry/.test(d), d);
  }
  await page.click('#kdet .kgd');
  check('hide guide', await page.evaluate(() => document.querySelector('#kdet svg.draw').classList.contains('noguide')));
  await page.click('#kdet .kclr');
  check('start over clears strokes and shows guide', await page.evaluate(() => { const s = document.querySelector('#kdet svg.draw'); return !s.classList.contains('noguide') && !s.querySelector('.kdone .ks'); }));
  await ctx.close();
}

/* 2. Practice writing on a desktop, by mouse: from memory, then with tracing on */
{
  const ctx = await browser.newContext({ viewport: { width: 900, height: 900 } });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(url); await page.waitForTimeout(600);
  await page.click('#tabs button[data-t="kanji"]'); await page.click('[data-kv="jlpt"]'); await page.click('#kwrite');
  await page.click('[data-kwn="5"]'); await page.waitForSelector('#v-kanji svg.draw');
  const V = '#v-kanji';
  let n = await count(page, V);
  for (let k = 0; k < n; k++) await mouseStroke(page, await strokePts(page, V, k));
  check('from memory: perfect', /Perfect from memory/.test(await msg(page, V)), await msg(page, V));
  await page.click('#kwx'); await page.waitForFunction(() => /stroke 1 of/.test(document.querySelector('#v-kanji .kmsg')?.textContent) && document.querySelector('#v-kanji svg.draw'));
  n = await count(page, V);
  await page.click('#kwh');
  for (let k = 0; k < n; k++) await mouseStroke(page, await strokePts(page, V, k));
  check('from memory with a hint: counted', /0 mistakes and 1 hint/.test(await msg(page, V)), await msg(page, V));
  check('guide shown after finishing', await page.evaluate(() => !document.querySelector('#v-kanji svg.draw').classList.contains('noguide')));
  // tracing on: watch -> trace -> memory
  await page.click('#v-kanji .kwtog'); await page.waitForSelector('#kwn');
  await page.click('#kwn'); await page.waitForFunction(() => /Trace stroke 1 of/.test(document.querySelector('#v-kanji .kmsg')?.textContent));
  n = await count(page, V);
  for (let k = 0; k < n; k++) await mouseStroke(page, await strokePts(page, V, k));
  check('trace step: perfect', /Traced perfectly/.test(await msg(page, V)), await msg(page, V));
  await page.click('#kwm'); await page.waitForSelector('#v-kanji svg.draw.noguide');
  await page.waitForFunction(() => document.querySelector('#v-kanji .kmsg')?.textContent); // the step's message is set just after it draws
  check('memory step after tracing', /stroke 1 of/.test(await msg(page, V)), await msg(page, V));
  await ctx.close();
}
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
