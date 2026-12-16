/* Japanese text with {漢字|かな} readings, as furigana (hidden until tapped; see the ruby click handler).
   Same output as ruby() in japanese.js, as React elements. */
const RB = /\{([^|}]+)\|([^}]+)\}/g;
export function Ruby({ text }) {
  const s = String(text ?? ''), out = [];
  let last = 0, m, k = 0;
  RB.lastIndex = 0;
  while ((m = RB.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(<ruby key={k++} tabIndex={0}>{m[1]}<rt>{m[2]}</rt></ruby>);
    last = RB.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}
