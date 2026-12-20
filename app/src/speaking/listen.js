/* Speech to text with the browser's speech recognition (Chrome, Edge, Safari), set to Japanese.
   listen({onText(text, final, alternatives), onEnd, onError(code)}) starts it and returns stop(). */
import { plain, kana, norm } from '../lib/japanese';
import { caps } from '../state/claude';

export const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition || null) : null;
export const canListen = () => !!SR;

export function listen({ onText, onEnd, onError }) {
  const r = new SR();
  r.lang = 'ja-JP'; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
  r.onresult = e => {
    const res = [...e.results], text = res.map(x => x[0].transcript).join('');
    const final = res.length > 0 && res.every(x => x.isFinal);
    const alts = final ? [...res[res.length - 1]].map(a => a.transcript) : [];
    onText(text, final, alts);
  };
  r.onerror = e => onError && onError(e.error || 'error');
  r.onend = () => onEnd && onEnd();
  try { r.start(); } catch (e) { onError && onError('start'); }
  return () => { try { r.stop(); } catch (e) {} };
}

export const MIC_ERR = {
  'not-allowed': "The microphone is blocked. Allow microphone access for this page (in Claude's app or your browser), then try again.",
  'service-not-allowed': "Speech recognition isn't allowed here. Try the app in Chrome, Edge or Safari.",
  'no-speech': "Didn't catch anything. Tap the mic and speak a little louder.",
  'audio-capture': 'No microphone found.',
  'network': "Speech recognition needs an internet connection. Try again in a moment.",
};

/* how close two strings are, 0–1 (edit distance) */
function sim(a, b) {
  if (!a || !b) return 0;
  const m = a.length, n = b.length, d = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= n; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
  return 1 - d[n] / Math.max(m, n);
}

/* grade what you said against a phrase: an exact or near match is right; otherwise Claude (if here) explains,
   else a rough score. Speech recognition writes kanji its own way, so homophones and kanji/kana count as the same. */
export async function judgeSpoken(it, heard, alts = []) {
  const forms = [it.jp, it.tb, ...String(it.cas || '').split('/')].filter(Boolean).flatMap(f => [plain(f), kana(f)]).map(norm).filter(Boolean);
  const best = Math.max(0, ...[heard, ...alts].map(norm).flatMap(h => forms.map(f => sim(h, f))));
  if (best >= 0.9) return { v: 'correct', fb: best === 1 ? 'Exactly right.' : 'Right. (Speech recognition may write it a little differently.)', score: best };
  if (caps.sample) {
    try {
      const r = await caps.sample.json(`You are a friendly Japanese teacher checking a learner's SPOKEN answer, transcribed by speech recognition (which may pick other kanji or homophones, or drop small words; ignore those differences).
Target: "${plain(it.jp)}" (reading: ${kana(it.jp)}) meaning "${plain(it.en)}".${it.cas ? ` Casual version also fine: ${plain(it.cas)}.` : ''}
Heard: "${heard}"${alts.length > 1 ? ` (other guesses: ${alts.slice(1).join(' / ')})` : ''}
Return JSON {"verdict":"correct"|"close"|"wrong","feedback":"one or two short sentences in English on what was off (a word, a particle, the ending) or what was good"}. "correct" if it would be understood as the same thing.`);
      if (r && r.verdict) return { v: ['correct', 'close', 'wrong'].includes(r.verdict) ? r.verdict : 'close', fb: String(r.feedback || ''), score: best };
    } catch (e) {}
  }
  return best >= 0.65 ? { v: 'close', fb: 'Close. Compare it with the phrase below and try once more.', score: best } : { v: 'wrong', fb: "That didn't match. Listen to the phrase and try again.", score: best };
}
