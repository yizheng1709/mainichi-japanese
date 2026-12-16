/* Your saved progress: one object, S, that the whole app reads and changes in place.
   It's kept in this browser (localStorage) and, when available, in your Claude account (see the sync code).
   Change S, then call save() (in legacy.js for now) so it's stored and the screen updates.
   React components read it with useProgress(), which re-renders them after every save. */
import { useSyncExternalStore } from 'react';

export const KEY = "mainichi-jp-v1";
export const S = {items:{},placed:false,newPerDay:6,romaji:true,rate:0.9,scheme:"matcha",va:"claude:glassy",vb:"claude:rounded",log:{},savedAt:0,theme:null,themeDate:null,kanji:{},kw:{},gDone:[],gDate:null,gToday:null,cDone:[],cLast:null,gScores:{},jScores:{}};
try { const l = JSON.parse(localStorage.getItem(KEY) || "null"); if (l && l.items) Object.assign(S, l); } catch (e) {}

/* fields added after the first version: older saved progress gets them here */
export function fillDefaults() {
 S.kanji=S.kanji||{};S.kw=S.kw||{};S.gDone=S.gDone||[];S.cDone=S.cDone||[];S.gScores=S.gScores||{};S.jScores=S.jScores||{};S.inp=S.inp||{goal:15,log:{},notes:[],timer:null};S.vKnown=S.vKnown||{};S.vq=S.vq||{};S.kq=S.kq||{};S.kwp=S.kwp||{};S.kwTrace=!!S.kwTrace;S.cq=S.cq||null;S.kqz=S.kqz||null;S.rpw=S.rpw||{};S.rpLog=S.rpLog||[];S.ach=S.ach||{};S.ax=Object.assign({ob:0,owl:0,bird:0,pd:{}},S.ax||{});
}
fillDefaults();

/* write S to this browser's storage, stamped with the save time */
export function persist() {
  S.savedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

/* tell React components that S changed */
const listeners = new Set();
let version = 0;
export function notify() { version++; listeners.forEach(f => f()); }
const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };

/* save: store S, run what other parts registered with onSave() (account sync, the board, badges),
   then update React components */
const afterSave = [];
export const onSave = fn => { afterSave.push(fn); };
export function save() {
  persist();
  afterSave.forEach(f => f());
  notify();
}

/* a phrase or word's status from its review interval */
export function statusOf(id) { const s = S.items[id]; if (!s) return "new"; return s.ivl >= 7 ? "known" : "learning"; }

/* in a component: const S = useProgress(); re-renders after every save */
export function useProgress() {
  useSyncExternalStore(subscribe, () => version);
  return S;
}
