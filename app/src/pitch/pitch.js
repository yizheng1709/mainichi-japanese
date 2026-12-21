/* Pitch accent: where a word's pitch is high or low (Kanjium data, CC BY-SA 4.0, loaded on first use from dict/pitch.json).
   Accent n: 0 = flat (heiban: low, then high, and a particle after stays high); 1 = high first mora, then low;
   n > 1 = low, high up to mora n, then low (when n is the last mora, the drop lands on the particle). */
import { plain, kana, toHira } from '../lib/japanese';

let PA = null, loading = null;
const subs = new Set();
export const pitchReady = () => !!PA;
export function loadPitch() {
  if (PA) return Promise.resolve(PA);
  if (!loading) loading = fetch('dict/pitch.json').then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(d => { PA = d; subs.forEach(f => f()); return d; }).catch(() => { loading = null; return null; });
  return loading;
}
export const onPitch = f => { subs.add(f); return () => subs.delete(f); };

/* accent numbers for a word in {漢字|かな} markup, or null */
export function pitchOf(w) {
  if (!PA) return null;
  const a = PA[plain(w) + '|' + toHira(kana(w))];
  return a == null ? null : String(a).split(',').map(Number).filter(n => !isNaN(n));
}

/* kana into morae: small ゃゅょぁぃぅぇぉゎ join the one before; っ, ん and ー count on their own */
export function morae(k) {
  const out = [];
  for (const c of toHira(String(k)).replace(/[〜~\s]/g, '')) {
    if (/[ゃゅょぁぃぅぇぉゎ]/.test(c) && out.length) out[out.length - 1] += c; else out.push(c);
  }
  return out;
}
/* high (true) or low for each mora, plus one more for a particle after the word */
export function levels(n, count) {
  const h = [];
  for (let i = 0; i < count; i++) h.push(n === 0 ? i > 0 : n === 1 ? i === 0 : i > 0 && i < n);
  h.push(n === 0);
  return h;
}
export function pitchType(n, count) {
  if (n === 0) return ['heiban', '平板', 'flat: low, then high, and stays high'];
  if (n === 1) return ['atamadaka', '頭高', 'high on the first sound, then drops'];
  if (n === count) return ['odaka', '尾高', 'rises and drops only on the particle after it'];
  return ['nakadaka', '中高', 'rises, then drops after sound ' + n];
}
