// Saved progress: survives a reload, and syncs with the Claude account (faked here).
// usage: node tests/state.mjs <url>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2];
let fails = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' ' + extra}`); if (!ok) fails++; };
const KEY = 'mainichi-jp-v1';
const browser = await chromium.launch();
const errors = [];

/* 1. browser storage: skip placement, pick a theme, reload */
{
  const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(url); await page.waitForTimeout(500);
  await page.click('#skip-place'); await page.click('[data-th="food"]');
  const saved = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
  check('saves to this browser', saved && saved.placed === true && saved.theme === 'food' && saved.savedAt > 0);
  check('older fields get defaults', saved && saved.ax && saved.ax.pd && Array.isArray(saved.rpLog));
  await page.reload(); await page.waitForTimeout(500);
  check('progress survives a reload', await page.evaluate(() => document.querySelector('[data-th="food"]')?.getAttribute('aria-pressed') === 'true'));
  await page.close();
}

/* 2. Claude account: newer progress there replaces this browser's; changes are pushed back */
{
  const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(([KEY]) => {
    const t = new Date(), today = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    localStorage.setItem(KEY, JSON.stringify({ items: {}, placed: false, savedAt: 5 }));
    window.__sets = [];
    const remote = { placed: true, items: {}, theme: 'coffee', themeDate: today, savedAt: 9e12 };
    const db = { doc: () => ({ get: async () => ({ exists: true, metadata: {}, data: () => ({ savedAt: 9e12, state: JSON.stringify(remote) }) }), set: async v => { window.__sets.push(v); } }) };
    window.claude = { use: async name => (name === 'db' ? db : null) };
  }, [KEY]);
  await page.goto(url); await page.waitForTimeout(800);
  check('account progress loads', await page.evaluate(() => document.querySelector('[data-th="coffee"]')?.getAttribute('aria-pressed') === 'true'));
  const local = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
  check('and is kept in this browser with defaults', local.theme === 'coffee' && local.ax && local.ax.pd);
  check('sync message', /syncs to your Claude account/.test(await page.textContent('#sync')));
  await page.click('[data-th="food"]'); await page.waitForTimeout(2200);
  const sets = await page.evaluate(() => window.__sets);
  const last = sets[sets.length - 1];
  check('changes are pushed to the account', last && JSON.parse(last.state).theme === 'food' && typeof last.summary === 'string', JSON.stringify(sets).slice(0, 200));
  await page.close();
}
await browser.close();
check('no page errors', !errors.length, errors.join('; '));
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
