import { useState } from 'react';
import { S, save, statusOf, useProgress } from '../state/store';
import { DAY } from '../lib/util';
import { plain, kana } from '../lib/japanese';
import { Ruby } from '../lib/Ruby';
import { ORDER, TAGS, TAGSORT, D } from '../data/phrases';
import { OrderBuilder } from '../builders/Builders';
import { say } from '../audio/speech';
import { ITEM } from '../state/items';

/* "You'll hear this · Staff": phrases said to you rather than by you (same markup as whoHTML()) */
export function Heard({ who }) {
  if (!who) return null;
  return <span className="heard"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 2.5h12v8.5H7.5L4 14v-3H2z" fill="currentColor" /></svg>You’ll hear this · {who}</span>;
}

/* the order builder, opened from a button. Same markup as obBtn(); clicks stop here so the legacy handler for it doesn't also act */
export function OrderBox({ place, label, style }) {
  const [open, setOpen] = useState(null); // null = never opened (no aria-expanded yet, as before)
  return (
    <div className="obbox" style={style}>
      <button type="button" className="obopen" data-ob={place} aria-expanded={open === null ? undefined : String(open)} onClick={e => { e.stopPropagation(); setOpen(!open); }}><i className="ic i-blocks" />{label}</button>
      <div className="obwrap">{open && <OrderBuilder place={place} />}</div>
    </div>
  );
}

/* mark a phrase known (7-day interval) or undo it: a phrase you marked goes back to how it was */
function toggleKnown(id) {
  const cur = S.items[id];
  if (statusOf(id) === 'known') {
    if (cur && cur.mk) { if (cur.mk.prev) S.items[id] = cur.mk.prev; else delete S.items[id]; }
    else S.items[id] = { ...cur, ivl: 0, due: Date.now(), relearn: true };
  } else S.items[id] = { ivl: 7, ease: 2.6, reps: Math.max(2, cur ? cur.reps : 0), lapses: cur ? cur.lapses : 0, due: Date.now() + 7 * DAY, mk: { prev: cur || null } };
  save();
}

function PhraseRow({ it }) {
  const st = statusOf(it.id), known = st === 'known';
  return (
    <div className="drow"><button data-p={it.id} aria-label="Play" onClick={() => say(it.jp)}><i className="ic i-volume-2" /></button>
      <div><div className="j"><Ruby text={it.jp} /></div>
        <div className="m">{it.en}{it.cas ? ' · casual: ' + plain(it.cas) : ''}{it.tb ? ' · textbook: ' + plain(it.tb) : ''}</div>
        {it.who && <div style={{ marginTop: 4 }}><Heard who={it.who} /></div>}</div>
      <div className="dst"><span className={'st ' + st}>{st}</span><button className="mini" data-k={it.id} aria-pressed={known} onClick={() => toggleKnown(it.id)}>{known ? 'Known ✓' : 'I know it'}</button></div>
    </div>
  );
}

/* the Phrases tab: every phrase, searchable, by topic and status */
export function PhrasesTab() {
  useProgress();
  const [q, setQ] = useState(''), [t, setT] = useState(''), [s, setS] = useState('');
  const term = q.trim().toLowerCase();
  const rows = ORDER.map(id => ITEM[id]).filter(it => (!t || (t === '_heard' ? !!it.who : it.tag === t)) && (!s || statusOf(it.id) === s) && (!term || (it.en + plain(it.jp) + kana(it.jp) + plain(it.cas)).toLowerCase().includes(term)));
  return (
    <>
      <h2>All phrases</h2>
      <OrderBox place="coffee" label="Order builder" style={{ marginBottom: 12 }} />
      <p className="mute small">{D.length} phrases chosen for travel and media. Tap <i className="ic i-volume-2" /> to hear one, tap kanji for readings.</p>
      <div className="filters">
        <input type="text" id="fq" placeholder="Search English or Japanese" value={q} onChange={e => setQ(e.target.value)} />
        <select id="ft" value={t} onChange={e => setT(e.target.value)}><option value="">All topics</option><option value="_heard">Things you’ll hear</option>{TAGSORT.map(k => <option key={k} value={k}>{TAGS[k]}</option>)}</select>
        <select id="fs" value={s} onChange={e => setS(e.target.value)}><option value="">Any status</option><option>new</option><option>learning</option><option>known</option></select>
      </div>
      <div id="dl">{rows.length ? rows.map(it => <PhraseRow key={it.id} it={it} />) : <p className="mute">No phrases match.</p>}</div>
    </>
  );
}
