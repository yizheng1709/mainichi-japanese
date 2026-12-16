import { WB } from '../data/words';
import { Pos } from './Pos';

/* "Words": each word of a phrase with its reading and type (same markup as wbHTML()) */
export function WordBreaks({ k }) {
  const ws = WB[k];
  if (!ws || !ws.length) return null;
  return (
    <div className="wb"><span className="wbl">Words</span>
      {ws.map((w, i) => {
        const [surf, base, rd, c] = w.length === 4 ? w : [w[0], w[0], w[1], w[2]];
        return (
          <span key={i} className="wbw" lang="ja">{surf !== base ? <><span className="as">{surf} →</span> </> : null}
            <span className="w">{/[一-鿿]/.test(base) ? <ruby tabIndex={0}>{base}<rt>{rd}</rt></ruby> : base}</span> <Pos c={c} /></span>
        );
      })}
    </div>
  );
}
