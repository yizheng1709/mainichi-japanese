/* Which tab is showing. Opening a tab draws it fresh (a new key), as the app always has;
   params pass along what to open (e.g. a grammar lesson in Lessons). */
import { useSyncExternalStore } from 'react';

export const TABS = ['today', 'badges', 'deck', 'tango', 'media', 'library', 'read', 'culture', 'quiz', 'build', 'rp', 'kanji', 'tutor'];
export const nav = { tab: 'today', keys: { today: 1 }, params: {}, seen: new Set(['today']) };
let version = 0;
const subs = new Set();
const before = [];
/* run f(tab) each time a tab opens, before it draws (Today uses it to go home unless a session is on) */
export const onShow = f => { before.push(f); };
export function show(t, params) {
  before.forEach(f => f(t));
  nav.tab = t; nav.keys[t] = (nav.keys[t] || 0) + 1; nav.params[t] = params || null; nav.seen.add(t);
  version++; subs.forEach(f => f());
}
export const useNav = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => version);
