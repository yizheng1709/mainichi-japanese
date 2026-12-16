/* After each save: record newly earned tiers (S.ach) and queue a "Badge unlocked" toast for each.
   The first check after the app starts records quietly, so old progress doesn't flood you with toasts. */
import { useSyncExternalStore } from 'react';
import { S, save, onSave } from '../state/store';
import { achAll } from './achievements';
import { ymd } from '../lib/util';

const queue = []; // [badge state, tier]
let current = null, version = 0;
const subs = new Set();
const changed = () => { version++; subs.forEach(f => f()); };
export const useToast = () => { useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => version); return current; };
function nextToast() {
  if (current || !queue.length) return;
  current = queue.shift(); changed();
  setTimeout(() => { current = null; changed(); nextToast(); }, 4200);
}
export const dismissToast = () => { current = null; changed(); };

export function achCheck() {
  const list = achAll(), fresh = [];
  for (const x of list) for (let i = 0; i < x.tier; i++) { const k = x.a.id + ':' + i; if (!S.ach[k]) { S.ach[k] = ymd(); fresh.push([x, i + 1]); } }
  if (!fresh.length) { if (!S.achInit) { S.achInit = true; save(); } return; }
  const quiet = !S.achInit; S.achInit = true;
  if (!quiet) { const best = {}; for (const f of fresh) if (!best[f[0].a.id] || best[f[0].a.id][1] < f[1]) best[f[0].a.id] = f; queue.push(...Object.values(best)); nextToast(); }
  save();
}
let timer = null;
onSave(() => { clearTimeout(timer); timer = setTimeout(achCheck, 400); });
