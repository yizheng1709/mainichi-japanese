/* KanjiVG stroke data, loaded per shard from public/strokes/<hex>.json: [paths, numberPositions] per kanji */
const cache = {};
export async function strokes(ch) {
  const sh = (ch.codePointAt(0) % 16).toString(16);
  if (!cache[sh]) cache[sh] = fetch('strokes/' + sh + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(() => { delete cache[sh]; return null; });
  const d = await cache[sh];
  return d && d[ch];
}
export const RMO = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* a short vibration on phones that allow it (Android); ignored elsewhere */
export const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };
