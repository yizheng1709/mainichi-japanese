// Regression snapshot: loads the app with a fixed clock and seeded randomness, visits every tab,
// (waits 600ms after each click: badges record their date 400ms after a save)
// then makes a seeded random walk of clicks in each tab, recording the visible HTML after each step.
// Run against two builds and diff the JSON files to see what a refactor changed.
// usage: node tests/snapshot.mjs <url> <out.json>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'); // uses the preinstalled copy (NODE_PATH)
import { writeFileSync } from 'fs';
const [url, out] = process.argv.slice(2);
const TABS = ['today','badges','deck','tango','media','library','culture','quiz','build','rp','kanji','tutor'];
// fresh, after placement, and a learner with some history (reviews, known phrases, kanji, badges)
const day = n => { const d = new Date('2026-12-16T10:00:00'); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const PROGRESS = {
  placed: true, savedAt: 1,
  items: { sumimasen: { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: 1e13 }, daijoubu: { ivl: 2, ease: 2.5, reps: 1, lapses: 0, due: 0 } },
  log: Object.fromEntries([1, 2, 3, 4, 5, 12].map(n => [day(n), { r: 20, n: 3 }])),
  kanji: { 日: { f: day(5), n: 3, w: ['日本'] }, 本: { f: day(5), n: 2, w: ['日本'] } }, gDone: ['masu'], cDone: ['kuuki'], ach: { 'streak:0': day(2) }, achInit: true,
  inp: { goal: 15, timer: { start: Date.parse('2026-12-16T09:50:00'), k: 'p', t: 'Teppei #12' },
    log: { [day(0)]: { a: 10, p: 0, r: 5 }, [day(1)]: { a: 20, p: 15, r: 0 }, [day(2)]: { a: 0, p: 0, r: 30 } },
    notes: [{ d: day(0), k: 'r', m: 5, t: 'NHK Easy', at: 3 }, { d: day(0), k: 'a', m: 10, t: '', at: 2 }, { d: day(1), k: 'p', m: 15, t: 'Podcast', at: 1 }] },
};
const STATES = { fresh: null, placed: { placed: true }, progress: PROGRESS };
const snap = {}; const errors = [];
const browser = await chromium.launch();
for (const [sname, seed] of Object.entries(STATES)) {
  const ctx = await browser.newContext({ viewport: { width: 900, height: 900 } });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2026-12-16T10:00:00'));
  await page.addInitScript(([seed]) => {
    let s = 42; Math.random = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
    if (seed) localStorage.setItem('mainichi-jp-v1', JSON.stringify(seed));
    window.speechSynthesis && (window.speechSynthesis.speak = () => {});
  }, [seed]);
  page.on('pageerror', e => errors.push(`${sname}: ${e.message}`));
  await page.goto(url); await page.waitForTimeout(800);
  const grab = () => page.evaluate(() => {
    // a standard form, so equal markup compares equal: attributes sorted, styles as the browser writes them
    const m = document.querySelector('main').cloneNode(true);
    for (const el of m.querySelectorAll('*')) {
      const attrs = [...el.attributes].map(x => [x.name, x.name === 'style' ? el.style.cssText : x.value]).sort();
      for (const [n] of attrs) el.removeAttribute(n);
      for (const [n, v] of attrs) if (n !== 'style' || v) el.setAttribute(n, v);
    }
    return m.innerHTML.replace(/style="[^"]*transition[^"]*"/g, '').replace(/<p [^>]*class="kmsg[^"]*"[^>]*>.*?<\/p>/g, '');
  });
  for (const t of TABS) {
    let r = 7;
    await page.click(`#tabs button[data-t="${t}"]`); await page.waitForTimeout(600);
    snap[`${sname}/${t}`] = await grab();
    for (let k = 0; k < 6; k++) {
      const n = await page.evaluate(t => [...document.querySelectorAll(`#v-${t} button:not([disabled]), #v-${t} [data-kw]`)].filter(b => b.offsetParent).length, t);
      if (!n) break;
      r = (r * 31 + 17) % 9973; const i = r % n;
      const label = await page.evaluate(([t, i]) => { const b = [...document.querySelectorAll(`#v-${t} button:not([disabled]), #v-${t} [data-kw]`)].filter(b => b.offsetParent)[i]; const l = b.textContent.trim().slice(0, 40); b.click(); return l; }, [t, i]);
      await page.waitForTimeout(600);
      snap[`${sname}/${t}/${k}:${label}`] = await grab();
    }
  }
  await ctx.close();
}
await browser.close();
writeFileSync(out, JSON.stringify({ errors, snap }, null, 1));
console.log(`${Object.keys(snap).length} snapshots, ${errors.length} page errors`);
errors.forEach(e => console.log('  ' + e));
