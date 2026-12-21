/* Your saved progress: one object, S, that the whole app reads and changes in place.
   It's kept in this browser (localStorage) and, when available, in your Claude account (see the sync code).
   Change S, then call save() so it's stored and the screen updates.
   React components read it with useProgress(), which re-renders them after every save. */
import { useSyncExternalStore } from 'react';
import { plain } from '../lib/japanese';

export const KEY = "mainichi-jp-v1";
export const S = {items:{},placed:false,newPerDay:6,romaji:true,rate:0.9,scheme:"matcha",va:"claude:glassy",vb:"claude:rounded",log:{},savedAt:0,theme:null,themeDate:null,kanji:{},kw:{},gDone:[],gDate:null,gToday:null,cDone:[],cLast:null,gScores:{},jScores:{}};
try { const l = JSON.parse(localStorage.getItem(KEY) || "null"); if (l && l.items) Object.assign(S, l); } catch (e) {}

/* fields added after the first version: older saved progress gets them here */
export function fillDefaults() {
 S.kanji=S.kanji||{};S.wd=S.wd||{date:null,id:null,done:{}};S.rd=S.rd||{};S.cs=S.cs||{};S.mine=S.mine||[];S.spk=S.spk||{};S.rdc=S.rdc||[];S.kw=S.kw||{};S.gDone=S.gDone||[];S.cDone=S.cDone||[];S.gScores=S.gScores||{};S.jScores=S.jScores||{};S.inp=S.inp||{goal:15,log:{},notes:[],timer:null};S.vKnown=S.vKnown||{};S.vq=S.vq||{};S.kq=S.kq||{};S.kwp=S.kwp||{};S.kwTrace=!!S.kwTrace;S.cq=S.cq||null;S.kqz=S.kqz||null;S.rpw=S.rpw||{};S.rpLog=S.rpLog||[];S.ach=S.ach||{};S.lh=S.lh||{};S.shd=S.shd||{};S.dct=S.dct||{};S.ax=Object.assign({ob:0,owl:0,bird:0,pd:{}},S.ax||{});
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
/* sent right after the current work (a microtask), so a save made while a component is drawing (the daily plan
   is worked out and saved the first time it's read) doesn't redraw others mid-draw; saves in a row send one signal */
let pending = false;
export function notify() {
  if (pending) return;
  pending = true;
  queueMicrotask(() => { pending = false; version++; listeners.forEach(f => f()); });
}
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

/* a Tango word's id, and adding an item to your reviews (false if it's already there) */
export const VID=v=>"v:"+plain(v[2]);
export function vAdd(id,now){if(S.items[id])return false;S.items[id]={ivl:0,ease:2.5,reps:0,lapses:0,due:now?Date.now():Date.now()};return true}

/* a phrase or word's status from its review interval */
export function statusOf(id) { const s = S.items[id]; if (!s) return "new"; return s.ivl >= 7 ? "known" : "learning"; }

/* in a component: const S = useProgress(); re-renders after every save */
export function useProgress() {
  useSyncExternalStore(subscribe, () => version);
  return S;
}
