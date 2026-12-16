import { useState } from 'react';
import { plain } from '../lib/japanese';
import { KanjiWriter } from './KanjiWriter';

/* "How to write:" a button per kanji in the texts; tapping one shows its stroke viewer below (tap again to close).
   Same markup as kanjiRow() in legacy.js; clicks stop here so the legacy handler for that markup doesn't also act. */
export function KanjiRow({ texts }) {
  const ks = [...new Set(texts.map(plain).join('').match(/[一-鿿]/g) || [])];
  const [open, setOpen] = useState(null);
  if (!ks.length) return null;
  return (
    <div className="kwrap">
      <div className="krow"><span className="mute small">How to write:</span>
        {ks.map(c => <button key={c} className="kb" data-kw={c} aria-pressed={open === c} aria-label={`Show how to write ${c}`} onClick={e => { e.stopPropagation(); setOpen(open === c ? null : c); }}>{c}</button>)}
      </div>
      <div className="kwbox">{open && <KanjiWriter key={open} ch={open} />}</div>
    </div>
  );
}
