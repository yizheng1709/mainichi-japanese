import { useEffect, useReducer, useRef, useState } from 'react';
import { S, save, useProgress } from '../state/store';
import { plain } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { OB, OBCOUNT, obCompose, obRandom, obEmpty } from './orders';
import { BL, blCompose, blEmpty, blRandom } from './sentences';
import { CT, ctW, ctWrong } from './counters';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';

function Chip({ on, children, ...data }) {
  return <button type="button" className={'obc' + (on ? ' on' : '')} {...data} aria-pressed={!!on}>{children}</button>;
}

/* toggle option oi in group g's picks: req/pre = exactly one, one = one or none, else any number */
function toggle(g, cur = [], oi, exactlyOne) {
  if (exactlyOne) return [oi];
  if (g.one) return cur.includes(oi) ? [] : [oi];
  return cur.includes(oi) ? cur.filter(x => x !== oi) : [...cur, oi];
}

/* the built sentence, with Play / Random / Clear. Buttons keep their data-oba / data-bla names:
   the Builder badge counts plays and randoms by them. */
function Output({ out, act, randomLabel, onPlay, onRandom, onClear }) {
  return (
    <div className="obout">
      {out ? <><div className="jp" style={{ fontSize: 22 }}><Ruby text={out.jp} /></div><p className="en" style={{ margin: '6px 0 0' }}>{out.en}</p></> : <p className="mute">Pick something above.</p>}
      <div className="row" style={{ marginTop: 10 }}>
        <button type="button" {...{ [`data-${act}`]: 'play' }} disabled={!out} onClick={onPlay}><i className="ic i-volume-2" />Play</button>
        <button type="button" {...{ [`data-${act}`]: 'rand' }} onClick={onRandom}><i className="ic i-dices" />{randomLabel}</button>
        <button type="button" {...{ [`data-${act}`]: 'clear' }} onClick={onClear}>Clear</button>
      </div>
    </div>
  );
}

/* the built sentence's kanji are logged each time the builder redraws after a tap */
function useLogKanji(out, n) { useEffect(() => { if (out) seenK(out.jp); }, [n]); }

/* Order builder: pick a place, an item and changes; the full order builds itself */
export function OrderBuilder({ place }) {
  const [pk, setPk] = useState(place);
  const [sel, setSel] = useState(() => obEmpty(place));
  const [n, drew] = useReducer(x => x + 1, 0);
  const P = OB[pk], out = obCompose(pk, sel);
  useLogKanji(out, n);
  const set = s => { setSel(s); drew(); };
  const random = () => { const s = obRandom(pk); set(s); const o = obCompose(pk, s); if (o) say(o.jp); };
  return (
    <div className="ob">
      <div className="obtabs">{Object.keys(OB).map(k => <Chip key={k} on={k === pk} data-obp={k} onClick={() => { setPk(k); set(obEmpty(k)); }}>{OB[k].name}</Chip>)}</div>
      {P.items && <div className="obg"><span className="lab">Item</span>{P.items.map((x, i) => <Chip key={i} on={sel.item === i} data-obi={i} onClick={() => set({ ...sel, item: i })}>{x[0]}</Chip>)}</div>}
      {P.groups.map((g, gi) => (
        <div key={gi} className="obg"><span className="lab">{g.en}{g.one ? '' : ' · any'}</span>
          {g.o.map((o, oi) => <Chip key={oi} on={(sel.g[gi] || []).includes(oi)} data-obg={gi} data-obo={oi} onClick={() => { const G = [...sel.g]; G[gi] = toggle(g, sel.g[gi], oi, g.t === 'pre'); set({ ...sel, g: G }); }}>{o[0]}</Chip>)}
        </div>
      ))}
      {P.count && <div className="obg"><span className="lab">How many</span><Chip on={sel.c < 0} data-obc="-1" onClick={() => set({ ...sel, c: -1 })}>1</Chip>{OBCOUNT.map((c, i) => <Chip key={i} on={sel.c === i} data-obc={i} onClick={() => set({ ...sel, c: i })}>{c[0]}</Chip>)}</div>}
      <Output out={out} act="oba" randomLabel="Random order" onPlay={() => out && say(out.jp)} onRandom={random} onClear={() => set(obEmpty(pk))} />
      <p className="small mute" style={{ margin: '8px 0 0' }}><Ruby text={pk === 'ramen' ? 'Ramen shops often take the noodle/flavor/oil requests in one breath: かため、こいめ、おおめ. Extra noodles later: {替玉|かえだま}お願いします.' : pk === 'konbini' ? 'These are your replies when the clerk asks. You only need the ones that come up.' : 'Item first, then each change + で. Tap readings on kanji.'} /></p>
    </div>
  );
}

/* a sentence builder (reservations, trains, directions…) */
export function SentenceBuilder({ bk }) {
  const B = BL[bk];
  const [sel, setSel] = useState(() => blEmpty(bk));
  const [n, drew] = useReducer(x => x + 1, 0);
  const out = blCompose(bk, sel);
  useLogKanji(out, n);
  const set = s => { setSel(s); drew(); };
  const random = () => { const s = blRandom(bk); set(s); const o = blCompose(bk, s); if (o) say(o.jp); };
  return (
    <div className="ob">
      {B.groups.map((g, gi) => (
        <div key={gi} className="obg"><span className="lab">{g.en}{g.one ? '' : ' · any'}</span>
          {g.o.map((o, oi) => <Chip key={oi} on={(sel.g[gi] || []).includes(oi)} data-blg={gi} data-blo={oi} onClick={() => { const G = [...sel.g]; G[gi] = toggle(g, sel.g[gi], oi, g.req); set({ g: G }); }}>{o[0]}</Chip>)}
        </div>
      ))}
      <Output out={out} act="bla" randomLabel="Random" onPlay={() => out && say(out.jp)} onRandom={random} onClear={() => set(blEmpty(bk))} />
      <p className="small mute" style={{ margin: '8px 0 0' }}><Ruby text={B.hint} /></p>
    </div>
  );
}

/* every counter, 1–10 on tap, and the counter quiz */
export function CounterChart() {
  useProgress();
  const [open, setOpen] = useState(null);
  const [quiz, setQuiz] = useState(0); // 0 = the chart, else a quiz run id
  if (quiz) return <CounterQuiz key={quiz} onBack={() => setQuiz(0)} onAgain={() => setQuiz(q => q + 1)} />;
  return (
    <>
      <h2 style={{ marginTop: 22 }}>Counter chart</h2>
      <p className="mute small">Japanese counts things by shape and kind. Tap a counter for 1–10. Watch the sound changes on 1, 3, 6, 8 and 10 (いっぽん, さんぼん, ろっぽん…).</p>
      <div className="row" style={{ margin: '0 0 10px', alignItems: 'center' }}>
        <button className="pri" id="cquiz" onClick={() => setQuiz(1)}>Counter quiz (10)</button>
        <span className="small mute">{S.cq ? `Best ${S.cq.best}/${S.cq.of} · last ${S.cq.last}/${S.cq.of}` : ''}</span>
      </div>
      {Object.keys(CT).map(id => { const c = CT[id]; return (
        <div key={id} className="card" style={{ margin: '0 0 8px' }}>
          <button type="button" className="obc" data-ct={id} aria-expanded={open === id} style={{ width: '100%', textAlign: 'left', display: 'flex', gap: 10, alignItems: 'center', border: 0, background: 'none' }} onClick={() => setOpen(open === id ? null : id)}>
            <span lang="ja" style={{ fontSize: 24, minWidth: '2.2em' }}>{c.k}</span><span><b>{c.en}</b><br /><span className="small mute">{c.ex}</span></span>
          </button>
          {open === id && <div className="cbody" style={{ paddingTop: 0 }}>
            {c.r.map((r, i) => <div key={i} className="drow"><button data-cts={i} aria-label="Play" onClick={() => say(ctW(id, i + 1))}><i className="ic i-volume-2" /></button><div><div className="j"><Ruby text={ctW(id, i + 1)} /></div><div className="small mute">{r}</div></div></div>)}
            <p className="small mute">How many? <span lang="ja">{c.q}</span></p>
          </div>}
        </div>
      ); })}
    </>
  );
}

/* 10 questions: read a counted number, or pick the counter for a thing */
function counterQuestions() {
  const items = BL.count.groups[0].o.filter(o => o[1] && !/^(これ|この)/.test(o[1])), qs = [];
  for (let j = 0; j < 10; j++) {
    if (Math.random() < 0.55) { const id = shuffle(Object.keys(CT))[0], n = 1 + Math.floor(Math.random() * 10); qs.push({ t: 'read', id, n }); }
    else { const o = items[Math.floor(Math.random() * items.length)]; qs.push({ t: 'which', o }); }
  }
  return qs;
}
function counterAsk(q) {
  if (q.t === 'read') { const c = CT[q.id], ans = c.r[q.n - 1]; return { ...q, ans, choices: shuffle([ans, ...ctWrong(q.id, q.n)]), say: ctW(q.id, q.n) }; }
  const o = q.o, ans = CT[o[2]].k;
  const pool = Object.keys(CT).filter(k => k !== o[2] && !(o[2] === 'nin' && k === 'mei') && !(o[2] === 'mei' && k === 'nin')).map(k => CT[k].k);
  return { ...q, ans, choices: shuffle([ans, ...shuffle(pool).slice(0, 3)]), say: o[1] + ctW(o[2], 2) };
}
function CounterQuiz({ onBack, onAgain }) {
  const [st, setSt] = useState(() => { const qs = counterQuestions(); return { qs, i: 0, q: counterAsk(qs[0]), picked: null, score: 0 }; });
  const nextRef = useRef(null);
  useEffect(() => { if (st.picked !== null) nextRef.current?.focus(); }, [st.picked]);
  const { qs, i, q, picked, score } = st;
  if (st.done) {
    const best = (S.cq || { best: 0 }).best;
    return (
      <div className="card" style={{ marginTop: 22 }}><div className="ctop place"><span>Counter quiz</span><span>{ymd()}</span></div><div className="cbody">
        <p className="jp">{score} / {qs.length}</p><p className="mute">Best {best}/{qs.length}</p>
        <div className="row"><button className="pri" id="cqa" onClick={onAgain}>Another quiz</button><button id="cqd" onClick={onBack}>Back to the chart</button></div>
      </div></div>
    );
  }
  const answer = j => { if (picked !== null) return; const ok = q.choices[j] === q.ans; setSt({ ...st, picked: j, score: score + (ok ? 1 : 0) }); say(q.say); };
  const next = () => {
    if (i + 1 < qs.length) { setSt({ ...st, i: i + 1, q: counterAsk(qs[i + 1]), picked: null }); return; }
    const pv = S.cq; S.cq = { best: Math.max(score, pv ? pv.best : 0), last: score, of: qs.length, date: ymd() }; save();
    setSt({ ...st, done: true });
  };
  const ok = picked !== null && q.choices[picked] === q.ans;
  return (
    <>
      <div className="row" style={{ margin: '22px 0 12px' }}><button id="cqb" onClick={onBack}><i className="ic i-arrow-left" />Counter chart</button></div>
      <div className="bar" aria-hidden="true"><i style={{ width: i * 10 + '%' }} /></div>
      <div className="card"><div className="ctop place"><span>Counter quiz</span><span>{i + 1} / {qs.length}</span></div><div className="cbody">
        {q.t === 'read'
          ? <><p className="mute">How do you read it? <span className="small">({CT[q.id].en})</span></p><div className="jp huge" lang="ja">{plain(ctW(q.id, q.n))}</div></>
          : <><p className="mute">Which counter for <b>{q.o[0]}</b>?</p><div className="jp" lang="ja"><Ruby text={q.o[1]} /></div></>}
        <div className="opts" data-done={picked !== null ? '1' : undefined}>
          {q.choices.map((c, j) => <button key={j} data-cc={j} lang="ja" className={picked === null ? undefined : c === q.ans ? 'right' : j === picked ? 'bad' : undefined} onClick={() => answer(j)}>{c}</button>)}
        </div>
        <div id="crev">{picked !== null && <>
          <div className={'verdict ' + (ok ? 'correct' : 'wrong')}><b>{ok ? 'Correct' : 'Not yet'}</b>
            {q.t === 'read' ? <><Ruby text={ctW(q.id, q.n)} /> = {q.ans}</> : <>{q.o[0]} → {q.ans} ({CT[q.o[2]].en}): <span lang="ja"><Ruby text={q.o[1] + ctW(q.o[2], 2)} /></span></>}
          </div>
          <div className="row"><button className="pri" id="cqn" ref={nextRef} onClick={next}>{i + 1 < qs.length ? 'Next' : 'See score'}</button><button id="cqp" onClick={() => say(q.say)}><i className="ic i-volume-2" />Play</button></div>
        </>}</div>
      </div></div>
    </>
  );
}

/* the Builders tab: every sentence builder, the order builder, and the counters */
let tab = 'resv'; // kept while the app is open
export function BuildersTab() {
  const [bt, setBt] = useState(tab);
  const [n, drew] = useReducer(x => x + 1, 0);
  const keys = [...Object.keys(BL), 'order'], name = k => k === 'order' ? 'Orders (café, food, bar…)' : BL[k].name;
  return (
    <>
      <h1 className="ltitle">Builders</h1>
      <p className="mute small">Tap options and a full, natural sentence builds itself. <i className="ic i-volume-2" /> plays it; <i className="ic i-dices" /> gives you a random one to say out loud. Once you've studied 3+ phrases in a theme, random ones also show up in your reviews.</p>
      <div className="obtabs" style={{ marginTop: 12 }}>{keys.map(k => <Chip key={k} on={k === bt} data-bt={k} onClick={() => { tab = k; setBt(k); drew(); }}>{name(k)}</Chip>)}</div>
      <div id="bwrap">{bt === 'order' ? <OrderBuilder key={n} place="coffee" /> : <SentenceBuilder key={n} bk={bt} />}</div>
      <div id="bextra">{bt === 'count' && <CounterChart key={n} />}</div>
    </>
  );
}
