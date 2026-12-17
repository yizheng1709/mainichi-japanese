import { useEffect, useRef, useState } from 'react';
import { S, save, vAdd, VID } from '../state/store';
import { plain, kana } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { KCATS, KJW, kcData } from './levels';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';

/* 10 questions from one category: how to read a word, what it means, or which kanji is missing */
function makeQuiz(cat) {
  const d = kcData(cat), pool = [], seen = new Set();
  d.ks.forEach(k => d.by[k].forEach(w => { if (!seen.has(w.jp)) { seen.add(w.jp); pool.push(w); } }));
  return { d, pool, qs: shuffle(pool.slice()).slice(0, 10) };
}
/* question for word w: {t, label, fill (the missing kanji's prompt), choices: [[correct, text]]} */
function makeQuestion({ d, pool }, w) {
  const pick = (arr, n, not) => shuffle(arr.filter(x => !not(x))).filter((x, j, a) => a.indexOf(x) === j).slice(0, n);
  const P = plain(w.jp), ks = [...P].filter(c => KJW.test(c) && c !== '々'), t = ['read', 'mean', 'fill'][Math.floor(Math.random() * 3)];
  if (t === 'read') {
    const R = kana(w.jp), near = pool.map(x => kana(x.jp)).filter(r => Math.abs(r.length - R.length) <= 2), others = pick(near.length >= 4 ? near : pool.map(x => kana(x.jp)), 3, r => r === R);
    return { t, label: 'How do you read it?', shown: P, choices: shuffle([[true, kana(w.jp)], ...others.map(r => [false, r])]) };
  }
  if (t === 'mean') {
    const others = pick(pool.map(x => x.en), 3, e => e === w.en);
    return { t, label: 'What does it mean?', shown: P, jp: w.jp, choices: shuffle([[true, w.en], ...others.map(e => [false, e])]) };
  }
  const k = ks[Math.floor(Math.random() * ks.length)], others = pick(d.ks, 3, c => c === k || P.includes(c));
  return { t, label: 'Which kanji is missing?', shown: P.replace(k, '＿'), hint: `${kana(w.jp)} · ${w.en}`, choices: shuffle([[true, k], ...others.map(c => [false, c])]) };
}

const BackRow = ({ name, onBack }) => <div className="row" style={{ margin: '0 0 12px' }}><button id="kback" onClick={onBack}><i className="ic i-arrow-left" />{name}</button></div>;

/* the category quiz; missed Tango words go back into your reviews */
export function KanjiQuiz({ cat, onBack, onAgain }) {
  const name = KCATS.find(c => c[0] === cat)[1];
  const [st, setSt] = useState(() => { const z = makeQuiz(cat); return { z, i: 0, q: z.qs.length ? makeQuestion(z, z.qs[0]) : null, picked: null, score: 0, missed: [], done: !z.qs.length }; });
  const nextRef = useRef(null);
  useEffect(() => { if (st.picked !== null) nextRef.current?.focus(); }, [st.picked]);
  const { z, i, q, picked, score, missed } = st, n = z.qs.length;

  if (st.done) {
    const best = (S.kq[cat] || { best: 0 }).best;
    return (
      <>
        <BackRow name={name} onBack={onBack} />
        <div className="card"><div className="ctop place"><span>{name} kanji quiz</span><span>{ymd()}</span></div><div className="cbody">
          <p className="jp">{score} / {n}</p><p className="mute">Best {best}/{n}</p>
          {missed.length ? <><p><b>Missed:</b></p>{missed.map((w, j) => <div key={j} lang="ja" style={{ margin: '4px 0' }}><Ruby text={w.jp} /> <span className="mute">{w.en}</span></div>)}<p className="small mute">Words from Tango are now in your reviews until you get them right.</p></> : <p>Perfect.</p>}
          <div className="row"><button className="pri" id="kagain" onClick={onAgain}>Another quiz</button><button id="kdone" onClick={onBack}>Done</button></div>
        </div></div>
      </>
    );
  }

  const w = z.qs[i], P = plain(w.jp);
  const answer = j => {
    if (picked !== null) return;
    const ok = q.choices[j][0];
    setSt({ ...st, picked: j, score: score + (ok ? 1 : 0), missed: ok ? missed : [...missed, w] });
    seenK(w.jp); say(w.jp);
  };
  const next = () => {
    if (i + 1 < n) { setSt({ ...st, i: i + 1, q: makeQuestion(z, z.qs[i + 1]), picked: null }); return; }
    const prev = S.kq[cat];
    S.kq[cat] = { best: Math.max(score, prev ? prev.best : 0), last: score, of: n, date: ymd() };
    missed.forEach(m => { if (!m.v) return; const id = VID(m.v); if (S.items[id]) { S.items[id].due = Date.now(); S.items[id].relearn = true; } else { vAdd(id); S.items[id].relearn = true; } delete S.vKnown[id]; });
    save();
    setSt({ ...st, done: true });
  };
  const ok = picked !== null && q.choices[picked][0];
  return (
    <>
      <BackRow name={name} onBack={onBack} />
      <div className="bar" aria-hidden="true"><i style={{ width: Math.round(i / n * 100) + '%' }} /></div>
      <div className="card"><div className="ctop place"><span>{name} kanji · {q.label}</span><span>{i + 1} / {n}</span></div><div className="cbody">
        <div className="jp huge" lang="ja">{q.jp ? <Ruby text={q.jp} /> : q.shown}</div>
        {q.hint && <p className="mute">{q.hint}</p>}
        <div className="opts" data-done={picked !== null ? '1' : undefined}>
          {q.choices.map((c, j) => <button key={j} data-c={j} style={q.t === 'fill' ? { fontSize: 26 } : undefined} className={picked === null ? undefined : c[0] ? 'right' : j === picked ? 'bad' : undefined} onClick={() => answer(j)}>{c[1]}</button>)}
        </div>
        <div id="rev">{picked !== null && <>
          <div className={'verdict ' + (ok ? 'correct' : 'wrong')}><b>{ok ? 'Correct' : 'Not yet'}</b><span lang="ja"><Ruby text={w.jp} /></span> ({kana(w.jp)}) = {w.en}{!ok && w.v ? <><br />Added to your reviews until you get it right.</> : null}</div>
          <div className="row"><button className="pri" id="knx" ref={nextRef} onClick={next}>{i + 1 < n ? 'Next' : 'See score'}</button><button id="krp" onClick={() => say(w.jp)}><i className="ic i-volume-2" />Play</button></div>
        </>}</div>
      </div></div>
    </>
  );
}
