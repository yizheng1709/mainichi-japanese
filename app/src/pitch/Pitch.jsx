import { useEffect, useState } from 'react';
import { kana } from '../lib/japanese';
import { loadPitch, onPitch, pitchOf, morae, levels, pitchType } from './pitch';

/* A word's pitch accent as a small high/low line (a hollow dot is a particle like が after it).
   The kana stay hidden (like furigana) until you tap it. Nothing shows for words with no pitch data. */
export function Pitch({ w, open: open0 = false }) {
  const [, redraw] = useState(0), [open, setOpen] = useState(open0);
  useEffect(() => { const off = onPitch(() => redraw(x => x + 1)); loadPitch(); return off; }, []);
  const acc = pitchOf(w);
  if (!acc || !acc.length) return null;
  const m = morae(kana(w)), n = acc[0], h = levels(n, m.length), [, ja, desc] = pitchType(n, m.length);
  const step = 18, W = step * h.length, y = up => (up ? 6 : 20);
  const pts = h.map((up, i) => [i * step + step / 2, y(up)]);
  return (
    <button type="button" className={'pitch' + (open ? ' open' : '')} aria-expanded={open} onClick={e => { e.stopPropagation(); setOpen(o => !o); }}
      title={'Pitch accent: ' + ja + ' (' + desc + ')' + (acc.length > 1 ? '. Also said: ' + acc.slice(1).join(', ') : '')}
      aria-label={'Pitch accent ' + ja + ', ' + desc + (open ? '' : '. Tap to show the sounds')}>
      <svg viewBox={`0 0 ${W} ${open ? 40 : 26}`} width={W} height={open ? 40 : 26} aria-hidden="true">
        <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth="1.6" />
        {pts.map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r="3.4" className={i === m.length ? 'pt' : undefined} fill={i === m.length ? 'var(--bg, #fff)' : 'currentColor'} stroke="currentColor" strokeWidth="1.4" />)}
        {open && m.map((k, i) => <text key={i} x={i * step + step / 2} y="37" textAnchor="middle" fontSize="11" fill="currentColor">{k}</text>)}
      </svg>
      <span className="pja" lang="ja">{ja}</span>
    </button>
  );
}
