/* Kanji readings: each kanji's on/kun readings (KANJIDIC2, CC BY-SA 4.0, loaded on first use), splitting a word's
   reading into the part each kanji contributes, and "how is 生 read in 先生?" questions for reviews. */
import { S } from '../state/store';
import { RB, plain, kana, toHira } from '../lib/japanese';
import { shuffle } from '../lib/util';
import { kApp, kcmbLoad } from './levels';

let RD = null, loading = null;
export const readingsReady = () => !!RD;
export function loadReadings() {
  if (RD) return Promise.resolve(RD);
  if (!loading) loading = Promise.all([fetch('kanji/readings.json').then(r => { if (!r.ok) throw 0; return r.json(); }), kcmbLoad()])
    .then(([d]) => (RD = d)).catch(() => { loading = null; return null; });
  return loading;
}
export const readingsOf = k => (RD && RD[k]) || [[], []]; // [on, kun]

/* a reading as it can sound inside a word: voiced (rendaku: か→が, は→ば/ぱ…) or cut short (つ/く/ち/き → っ) */
const VOICE = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど', は: 'ばぱ', ひ: 'びぴ', ふ: 'ぶぷ', へ: 'べぺ', ほ: 'ぼぽ' };
function variants(r) {
  const out = new Set([r]), f = r[0];
  for (const v of VOICE[f] || '') out.add(v + r.slice(1));
  if (f === 'ち') out.add('じ' + r.slice(1)); if (f === 'つ') out.add('ず' + r.slice(1));
  if (/[つくちき]$/.test(r) && r.length > 1) [...out].forEach(x => out.add(x.slice(0, -1) + 'っ'));
  return [...out];
}
const baseOf = (k, seg) => { const [on, kun] = readingsOf(k); return [...on, ...kun].find(r => variants(r).includes(seg)) || seg; };

/* split a reading across the characters of a word: [[char, part], …], or null if the readings don't fit */
export function align(word, reading) {
  const w = [...word], r = toHira(reading), memo = new Map();
  const go = (i, j) => {
    if (i === w.length) return j === r.length ? [] : null;
    const key = i + ',' + j; if (memo.has(key)) return memo.get(key);
    let res = null; const c = w[i];
    if (!/[\u4e00-\u9fff々]/.test(c)) { if (toHira(c) === r[j]) { const t = go(i + 1, j + 1); if (t) res = [[c, r[j]], ...t]; } }
    else {
      const k = c === '々' && i ? w[i - 1] : c, [on, kun] = readingsOf(k);
      const cands = [...new Set([...on, ...kun].flatMap(variants))].sort((a, b) => b.length - a.length);
      for (const v of cands) if (r.startsWith(v, j)) { const t = go(i + 1, j + v.length); if (t) { res = [[c, v], ...t]; break; } }
    }
    memo.set(key, res); return res;
  };
  return go(0, 0);
}

/* words with kanji k and the part of their reading that is k: your Tango words and short phrases first, then common words */
let CM = null; const WF = {};
export async function primeReadings() { await loadReadings(); CM = await kcmbLoad(); return !!RD; }
export function wordsFor(k) {
  if (WF[k] && (WF[k].cm || !CM)) return WF[k].list;
  const out = [], seen = new Set();
  const add = (word, reading, en, mine) => {
    if (seen.has(word) || !word.includes(k)) return;
    const a = align(word, reading); if (!a) return;
    const seg = a.find(x => x[0] === k)?.[1]; if (!seg) return;
    seen.add(word); out.push({ word, reading: toHira(reading), en, seg, base: baseOf(k, seg), mine });
  };
  // each furigana group with k, plus the kana right after it (okurigana): 生きる from {生|い}きる
  // Tango words whole; in phrases, each furigana group with k plus the kana right after it (生きる from {生|い}きる)
  for (const w of kApp(k)) {
    if (w.v) { add(plain(w.jp), kana(w.jp), plain(w.en), true); continue; }
    String(w.jp).replace(new RegExp(RB.source + '([ぁ-ゖ]*)(?![\\u4e00-\\u9fff{])', 'g'), (m, b, r, oku) => { if (b.includes(k)) add(b + oku, r + oku, `in “${plain(w.jp)}”`, true); return m; });
  }
  if (CM) (CM[k] || []).slice().sort((a, b) => (b[3] || 0) - (a[3] || 0)).forEach(c => add(c[0], c[1], c[2], false));
  if (RD) WF[k] = { list: out, cm: !!CM };
  return out;
}

/* kanji worth reviewing readings for: seen often, with at least 2 readings and a word to ask about */
export function krCandidates() {
  if (!RD) return [];
  return Object.entries(S.kanji).filter(([k, e]) => e.n >= 3 && RD[k] && !S.items['kr:' + k]).sort((a, b) => b[1].n - a[1].n).map(([k]) => k)
    .filter(k => { const [on, kun] = readingsOf(k); return on.length + kun.length >= 2 && wordsFor(k).length; });
}

/* a question for kanji k: a word (a different one each time, cycling through its readings), and 4 readings to choose from */
export function krQuestion(k, turn = 0) {
  const ws = wordsFor(k); if (!ws.length) return null;
  const byBase = {}; ws.forEach(w => (byBase[w.base] = byBase[w.base] || []).push(w));
  const bases = Object.keys(byBase), b = bases[turn % bases.length], list = byBase[b], w = list[Math.floor(turn / bases.length) % list.length];
  const [on, kun] = readingsOf(k);
  // wrong options: readings it has in other words first, then its on readings, then its shortest kun readings
  const ok = x => x !== w.base && x !== w.seg && !variants(x).includes(w.seg) && !x.startsWith(w.seg) && !w.seg.startsWith(x);
  const pool = [...new Set([...shuffle(bases.slice()), ...shuffle(on.slice()), ...kun.slice().sort((a, b) => a.length - b.length)])].filter(ok);
  const opts = shuffle([w.seg, ...pool.slice(0, 3)]);
  // each reading with one example word
  const examples = bases.map(x => ({ base: x, w: byBase[x].find(y => y.mine) || byBase[x][0] }));
  return { k, w, opts, a: opts.indexOf(w.seg), examples, on, kun };
}
