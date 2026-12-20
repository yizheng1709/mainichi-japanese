import { useEffect, useState } from 'react';
import { S, save, vAdd, useProgress } from '../state/store';
import { registerKR } from '../state/items';
import { Ruby } from '../lib/Ruby';
import { say } from '../audio/speech';
import { primeReadings, krQuestion, readingsOf, wordsFor, readingsReady } from './readings';

/* the word with the asked-about kanji highlighted */
const Word = ({ word, k }) => <>{[...word].map((c, i) => c === k ? <b key={i} className="krk">{c}</b> : <span key={i}>{c}</span>)}</>;

/* every reading of the kanji (音 on, 訓 kun) with one example word each */
export function ReadingList({ q }) {
  return (
    <div className="krlist">
      <p className="small" style={{ margin: '6px 0' }}>
        {q.on.length > 0 && <><span className="tag" style={{ margin: 0 }}>{'音 on'}</span> <span lang="ja">{q.on.join('・')}</span>{'　'}</>}
        {q.kun.length > 0 && <><span className="tag" style={{ margin: 0 }}>{'訓 kun'}</span> <span lang="ja">{q.kun.filter(x => x.length <= 4).slice(0, 8).join('・')}</span></>}
      </p>
      {q.examples.map(e => (
        <div key={e.base} className="drow kre"><button aria-label="Play" onClick={() => say(e.w.word)}><i className="ic i-volume-2" /></button>
          <div><div className="j" lang="ja"><b>{e.w.seg}</b> <span className="mute">in</span> <ruby className="on">{e.w.word}<rt>{e.w.reading}</rt></ruby></div><div className="m">{e.w.en}</div></div><span /></div>
      ))}
    </div>
  );
}

/* a review card: "How is 生 read in 先生?"; onGrade(g) with 1 (again) or 3/4 (good/easy) */
export function KanjiReadingQuestion({ k, turn, grades }) {
  const [ready, setReady] = useState(readingsReady());
  const [q, setQ] = useState(() => readingsReady() ? krQuestion(k, turn) : null);
  const [picked, setPicked] = useState(null);
  useEffect(() => { if (!ready) primeReadings().then(ok => { setReady(true); if (ok) setQ(krQuestion(k, turn)); }); }, []);
  if (!ready) return <p className="mute">Loading readings…</p>;
  if (!q) return <><p>No word to ask about for {k} yet.</p>{grades(true)}</>;
  const ok = picked === q.a;
  const choose = j => { if (picked !== null) return; setPicked(j); say(q.w.word); };
  return (
    <div id="kr">
      <p className="mute small" style={{ marginTop: 0 }}>How is <b lang="ja" className="krk">{k}</b> read in this word?</p>
      <div className="jp krw" lang="ja"><Word word={q.w.word} k={k} /></div>
      {q.w.en && <p className="en" style={{ marginTop: 4 }}>{q.w.en}</p>}
      <div className="opts krop" data-done={picked !== null ? '1' : undefined}>
        {q.opts.map((o, j) => <button key={j} data-o={j} lang="ja" className={picked === null ? undefined : j === q.a ? 'right' : j === picked ? 'bad' : undefined} onClick={() => choose(j)}>{o}</button>)}
      </div>
      {picked !== null && <>
        <div className={'verdict ' + (ok ? 'correct' : 'wrong')} id="krv"><b>{ok ? 'Correct' : 'Not yet'}</b><span lang="ja"><ruby className="on">{q.w.word}<rt>{q.w.reading}</rt></ruby></span> · {k} = {q.w.seg}{q.w.seg !== q.w.base ? ` (from ${q.w.base}, sound change in this word)` : ''}</div>
        <h3>{k}: its readings</h3>
        <ReadingList q={q} />
        {grades(ok)}
      </>}
    </div>
  );
}

/* on a kanji's card in the Kanji tab: its readings with examples, and "+ Review its readings" */
export function KanjiReadings({ ch }) {
  useProgress();
  const [q, setQ] = useState(() => readingsReady() ? krQuestion(ch, 0) : null), [ready, setReady] = useState(readingsReady());
  useEffect(() => { let live = true; primeReadings().then(() => { if (live) { setReady(true); setQ(krQuestion(ch, 0)); } }); return () => { live = false; }; }, [ch]);
  if (!ready) return null;
  const [on, kun] = readingsOf(ch);
  if (!on.length && !kun.length) return null;
  const id = 'kr:' + ch, inR = !!S.items[id], can = q && wordsFor(ch).length && on.length + kun.length >= 2;
  return (
    <div id="kreads">
      <h3>Readings</h3>
      {q ? <ReadingList q={q} /> : <p className="small" lang="ja">{[...on, ...kun].join('・')}</p>}
      {can && <div className="row"><button id="kradd" disabled={inR} onClick={() => { registerKR(id); vAdd(id, true); save(); }}>{inR ? 'Readings in reviews ✓' : '+ Review its readings'}</button></div>}
    </div>
  );
}
