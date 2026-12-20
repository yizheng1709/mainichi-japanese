/* Account sync: inside Claude, progress is kept in your Claude account (db doc progress/main) with the tutor
   summary. Newer progress there replaces this browser's at startup; changes are pushed 1.5s after a save. */
import { useSyncExternalStore } from 'react';
import { S, KEY, fillDefaults, notify, onSave } from './store';
import { caps } from './claude';
import { registerConj, registerJ, registerRP, registerWD, registerKR } from './items';
import { summary } from './summary';
import { applyScheme } from '../settings/schemes';
import { voices } from '../audio/speech';

/* the line under the app saying where progress is saved */
let message = 'Progress saves in this browser.', version = 0;
const subs = new Set();
const say = m => { message = m; version++; subs.forEach(f => f()); };
export const useSyncMessage = () => { useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => version); return message; };

let db = null, ready = false, timer = null;
async function push() {
  try { await db.doc('progress/main').set({ savedAt: S.savedAt, state: JSON.stringify(S), summary: summary() }); say('Progress synced to your Claude account · tutor can read it.'); }
  catch (e) { say("Couldn't sync just now; progress is still saved in this browser."); }
}
onSave(() => { if (db && ready) { clearTimeout(timer); timer = setTimeout(push, 1500); } });

/* ask Claude for its capabilities: sample (checking, roleplay, dialogues), tts (voices), db (account sync) */
export function startCapabilities() {
  const claude = window.claude;
  if (!claude || !claude.use) return;
  claude.use('sample').then(s => { caps.sample = s; }).catch(() => {});
  claude.use('tts').then(t => { caps.tts = t; if (t) voices.changed(); }).catch(() => {});
  claude.use('db').then(async d => {
    if (!d) return; db = d;
    const slow = setTimeout(() => say("Couldn't reach your Claude account; progress is saved in this browser."), 10000);
    try {
      const snap = await db.doc('progress/main').get();
      if (snap.metadata && snap.metadata.fromCache) { clearTimeout(slow); return; }
      clearTimeout(slow);
      if (snap.exists) {
        const r = snap.data();
        if (r.savedAt > S.savedAt) {
          try {
            Object.assign(S, JSON.parse(r.state)); applyScheme(); fillDefaults();
            Object.keys(S.rpw).forEach(registerRP); Object.keys(S.items).forEach(registerConj); Object.keys(S.items).forEach(registerJ); Object.keys(S.items).forEach(registerWD); Object.keys(S.items).forEach(registerKR);
            localStorage.setItem(KEY, JSON.stringify(S)); notify();
          } catch (e) {}
        }
      }
      ready = true; say('Progress syncs to your Claude account · tutor can read it.');
      if (S.savedAt && (!snap.exists || S.savedAt > snap.data().savedAt)) push();
    } catch (e) { clearTimeout(slow); }
  }).catch(() => {});
}
