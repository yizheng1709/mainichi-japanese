/* Today's screen state and the review session: what's showing, the queue of cards, and every way to move on.
   React reads it with useToday(); the transitions below change it and redraw. */
import { useSyncExternalStore } from 'react';
import { S, save, vAdd } from '../state/store';
import { ITEM, registerKR } from '../state/items';
import { readingsReady, krCandidates } from '../kanji/readings';
import { dueIds, grade as srsGrade, todayLog } from '../state/srs';
import { pChunks, planP, logLesson, themeToday, newIds, grammarToday } from '../plan/plan';
import { ORDER, STATIC_DIALOGUES, TAGS } from '../data/phrases';
import { OB, obCompose, obRandom } from '../builders/orders';
import { BL, blCompose, blRandom } from '../builders/sentences';
import { shuffle, DAY, ymd } from '../lib/util';
import { plain } from '../lib/japanese';
import { J } from '../data/jlpt';
import { caps } from '../state/claude';
import { show } from '../app/nav';

/* view: {type: 'home', complete?} | {type: 'card', q, mode, ord?} | {type: 'placement', ...} | {type: 'placed'}
         | {type: 'listen', d?} | {type: 'culture', c} | {type: 'word', another}
   phase: 'home' | 'session' | 'listen' | 'culture' | 'word' (what Today shows when you come back to the tab) */
export const T = { Q: [], qTotal: 0, phase: 'home', listenDone: false, curLesson: null, view: { type: 'home' }, key: 0 };
let version = 0;
const subs = new Set();
export const changed = () => { version++; subs.forEach(f => f()); };
export const useToday = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => version);
const showView = v => { T.view = { ...v, key: ++T.key }; changed(); };

export function home(complete) { T.phase = 'home'; showView({ type: 'home', complete }); }
/* coming back to Today: a session, listening or culture lesson in progress carries on */
export function onShow() { if (!['session', 'listen', 'grammar', 'culture', 'word', 'speak', 'shadow', 'dict', 'leech'].includes(T.phase)) home(); }

/* random full orders and builder sentences in reviews: unlocked once you have studied 3+ phrases in that theme
   (the haircut builder, which has no theme, at 20 phrases overall) */
export function orderPlaces() { return Object.keys(OB).filter(k => Object.keys(S.items).filter(id => ITEM[id] && ITEM[id].tag === OB[k].tag).length >= 3); }
export function buildKeys() { const n = Object.keys(S.items); return Object.keys(BL).filter(k => BL[k].tag ? n.filter(id => ITEM[id] && ITEM[id].tag === BL[k].tag).length >= 3 : n.length >= 20); }

/* how a review is asked: JLPT question, sign reading, or alternating listen / say it */
export function modeFor(id) { const it = ITEM[id], s = S.items[id]; if (it.mcq) return 'mc'; if (it.kr) return 'kr'; if (it.tag === 'sign') return 'read'; if (it.tag === 'grammar') return 'speak'; return (s && s.reps % 2 === 1) ? 'listen' : 'speak'; }

/* up to 2 kanji a day you keep seeing get their readings added to reviews (once the readings data has loaded) */
const KR_PER_DAY = 2;
export function addKanjiReadings() {
  if (!readingsReady()) return;
  const d = ymd(); if (!S.krDay || S.krDay.d !== d) S.krDay = { d, n: 0 };
  const add = krCandidates().slice(0, Math.max(0, KR_PER_DAY - S.krDay.n));
  add.forEach(k => { const id = 'kr:' + k; registerKR(id); vAdd(id, true); S.krDay.n++; });
  if (add.length) save();
}
/* start a session: mode '' = reviews + today's new phrases, 'rev' = reviews only, 'new' = new only */
export function startSession(mode) {
  if (typeof mode !== 'string') mode = '';
  T.curLesson = null;
  if (mode !== 'new') addKanjiReadings();
  T.Q = mode === 'new' ? [] : dueIds().map(id => ({ id, kind: 'rev' }));
  const n = mode === 'rev' ? [] : newIds();
  if (n.length && themeToday()) T.curLesson = 'p:' + themeToday() + ':' + planP(themeToday());
  n.forEach((id, i) => { T.Q.splice(Math.min(T.Q.length, (i + 1) * 4), 0, { id, kind: 'intro' }); });
  const op = mode === 'new' ? [] : [...orderPlaces().map(pk => ({ pk })), ...buildKeys().map(bk => ({ bk }))].sort(() => Math.random() - 0.5).slice(0, 2);
  op.forEach(({ pk, bk }) => { const c = pk ? obCompose(pk, obRandom(pk)) : blCompose(bk, blRandom(bk)); if (c) T.Q.splice(Math.floor(Math.random() * (T.Q.length + 1)), 0, { kind: 'order', o: pk ? { pk, ...c } : { bk, ...c } }); });
  T.qTotal = T.Q.length; next();
}
/* a phrase lesson from the Lessons tab (or today's): new phrases first, else a review of them */
export function startPhraseLesson(t, i) {
  const ids = pChunks(t)[i]; if (!ids) return;
  show('today'); T.phase = 'session'; T.curLesson = 'p:' + t + ':' + i;
  const fresh = ids.filter(id => !S.items[id]);
  if (fresh.length) { T.Q = []; fresh.forEach(id => T.Q.push({ id, kind: 'intro' })); }
  else T.Q = shuffle(ids.map(id => ({ id, kind: 'rev' })));
  T.qTotal = T.Q.length; next();
}
/* the next card, or home when the queue is empty */
export function next() {
  T.phase = 'session';
  if (!T.Q.length) { if (T.curLesson) { logLesson(T.curLesson); T.curLesson = null; } home(true); return; }
  const q = T.Q.shift(), at = { left: left(), pct: progress() }; // fixed while the card shows
  if (q.kind === 'order') return showView({ type: 'card', q, mode: 'order', ...at });
  if (q.kind === 'intro') return showView({ type: 'card', q, mode: 'intro', ...at });
  const mode = modeFor(q.id);
  if (mode === 'mc') { const m = ITEM[q.id].mcq, ord = shuffle(J[m.lv][m.i].o.map((_, j) => j)); return showView({ type: 'card', q, mode, ord, ...at }); }
  showView({ type: 'card', q, mode, ...at });
}
/* put a card back a few places later in this session */
export const again = card => { T.Q.splice(Math.min(T.Q.length, 3 + Math.floor(Math.random() * 3)), 0, card); };
/* grade a review 1–4 (again, hard, good, easy); 1–2 come back this session */
export function grade(id, g) { srsGrade(id, g); if (g <= 2) again({ id, kind: 'rev' }); next(); }
/* a new phrase: learn it now, or mark it known */
export function learnNew(id) { S.items[id] = { ivl: 0, ease: 2.5, reps: 0, lapses: 0, due: Date.now() }; todayLog().n++; save(); T.Q.splice(Math.min(T.Q.length, 2), 0, { id, kind: 'rev' }); next(); }
export function knewIt(id) { S.items[id] = { ivl: 7, ease: 2.6, reps: 2, lapses: 0, due: Date.now() + 7 * DAY }; save(); next(); }
export const left = () => T.Q.length + 1;
export const progress = () => { const done = T.qTotal - T.Q.length; return T.qTotal ? Math.round(done / T.qTotal * 100) : 0; };

/* ---------- placement: 8 phrases each of basic, everyday, harder; typed and scored ---------- */
export const PTS = { correct: 1, close: 0.5, wrong: 0 };
export function startPlacement() {
  const P = [];
  [1, 2, 3].forEach(l => P.push(...shuffle(ORDER.filter(id => ITEM[id].lvl === l)).slice(0, 8)));
  T.qTotal = P.length;
  T.place = { P, score: { 1: 0, 2: 0, 3: 0 }, seen: { 1: 0, 2: 0, 3: 0 } };
  placeNext();
}
export function placeNext() {
  const p = T.place;
  if (!p.P.length) return finishPlacement();
  const id = p.P.shift();
  showView({ type: 'placement', id, n: T.qTotal - p.P.length });
}
/* score one placement answer and put the phrase in reviews */
export function placeScore(id, v) {
  const p = T.place, it = ITEM[id];
  p.seen[it.lvl]++; p.score[it.lvl] += PTS[v];
  if (v === 'correct') S.items[id] = { ivl: 7, ease: 2.5, reps: 2, lapses: 0, due: Date.now() + (3 + Math.floor(Math.random() * 8)) * DAY };
  else S.items[id] = { ivl: 0, ease: v === 'close' ? 2.4 : 2.3, reps: 0, lapses: 0, due: Date.now(), relearn: true };
}
function finishPlacement() {
  const p = T.place, tot = p.score[1] + p.score[2] + p.score[3];
  S.placement = { date: (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })(), score: tot, of: T.qTotal, levels: { ...p.score } };
  save();
  showView({ type: 'placed', tot, of: T.qTotal, score: { ...p.score }, seen: { ...p.seen }, strong: [1, 2, 3].filter(l => p.seen[l] && p.score[l] / p.seen[l] >= 0.875) });
}
export function placementDone(markStrong, strong) {
  if (markStrong) ORDER.forEach(id => { if (strong.includes(ITEM[id].lvl) && !S.items[id]) S.items[id] = { ivl: 3, ease: 2.5, reps: 1, lapses: 0, due: Date.now() + (1 + Math.floor(Math.random() * 3)) * DAY }; });
  S.placed = true; save(); home();
}

/* ---------- listening: a dialogue Claude writes at your level (or a built-in one) ---------- */
export async function startListen() {
  T.phase = 'listen';
  showView({ type: 'listen', d: null });
  const key = T.view.key;
  let d = null;
  if (caps.sample) {
    const known = Object.keys(S.items).filter(id => ITEM[id] && S.items[id].reps > 0).map(id => plain(ITEM[id].jp));
    const pool = shuffle(known).slice(0, 25);
    try {
      const r = await caps.sample.json(`Write a short, natural Japanese dialogue for a learner who is relearning Japanese for travel and watching Japanese media. Use polite です/ます speech for speaker B (the traveler) and natural staff or local speech for A. Set it in a realistic situation in Japan: ${themeToday() && !['basics', 'react', 'sign'].includes(themeToday()) ? 'theme: ' + TAGS[themeToday()] : 'choose one: konbini, station, restaurant, café or izakaya, hotel, reservation by phone, shop, sightseeing, asking directions, chatting with a local'}. Use mainly these phrases the learner knows: ${pool.join(' / ') || 'basic travel phrases'}. Add at most 3 new words. 6 to 8 lines, how real people talk, not textbook. Mark readings on every kanji word as {漢字|かな}, e.g. {駅|えき}. Return JSON only: {"title":"English scene title","lines":[{"s":"A" or "B","jp":"...","en":"English translation"}],"questions":[{"q":"English question about the content","o":["4 English options"],"a":index of correct option}]} with exactly 2 questions.`, { modelTier: 'default' });
      if (r && Array.isArray(r.lines) && Array.isArray(r.questions)) d = { title: String(r.title || 'Dialogue'), lines: r.lines.slice(0, 10).map(l => [l.s === 'B' ? 'B' : 'A', String(l.jp || ''), String(l.en || '')]), qs: r.questions.slice(0, 3).map(q => ({ q: String(q.q || ''), o: (q.o || []).map(String).slice(0, 4), a: +q.a || 0 })) };
    } catch (e) {}
  }
  if (!d) d = STATIC_DIALOGUES[Math.floor(Math.random() * STATIC_DIALOGUES.length)];
  if (T.view.key === key) { T.view = { ...T.view, d }; changed(); } // unless you left it meanwhile
}
export function listened() { T.listenDone = true; changed(); }

/* ---------- today's culture lesson, and grammar ---------- */
export function startCulture(c) { T.phase = 'culture'; showView({ type: 'culture', c }); }
/* the word of the day (another = pick a different one) */
/* the speaking drill */
export function startSpeak() { T.phase = 'speak'; showView({ type: 'speak' }); }
/* shadowing, dictation, and help with sticky cards */
export function startShadow() { T.phase = 'shadow'; showView({ type: 'shadow' }); }
export function startDict() { T.phase = 'dict'; showView({ type: 'dict' }); }
export function startLeeches() { T.phase = 'leech'; showView({ type: 'leech' }); }
export function startWord(another) { T.phase = 'word'; showView({ type: 'word', another: !!another }); }
export function startGrammar() { const g = grammarToday(); if (!g) return; show('library', { lesson: g }); }
