import { Fragment, useEffect, useReducer, useRef, useState } from 'react';
import { S, save, vAdd, VID, useProgress } from '../state/store';
import { VOC, VGROUPS } from '../data/vocab';
import { plain, kana } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { Pos } from '../lib/Pos';
import { KJW } from '../kanji/levels';
import { KanjiRow } from '../kanji/KanjiRow';
import { WritingPractice } from '../kanji/WritingPractice';
import { VLIST } from './lists';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { Pitch } from '../pitch/Pitch';

/* a list's words at the chosen JLPT level (S.vLv, 0 = all) */
const vWords = l => VOC.filter(v => v[0] === l && (!S.vLv || +v[1] === S.vLv));
const LvBadge = ({ n }) => <span className={'jl n' + n}>N{n}</span>;
const Back = ({ id, onClick, children }) => <div className="row" style={{ margin: '0 0 12px' }}><button id={id} onClick={onClick}><i className="ic i-arrow-left" />{children}</button></div>;

/* every list, by group, with a JLPT level filter */
function Lists({ open }) {
  const lv = S.vLv || 0;
  return (
    <>
      <h2>Word lists</h2>
      <p className="mute small">{VOC.length} high-frequency words in {VGROUPS.reduce((n, g) => n + g[2].length, 0)} lists. Add words to your reviews, mark ones you know, or take a quick quiz. JLPT levels are estimates (there's no official list since 2010).</p>
      <div className="row" style={{ margin: '0 0 6px' }}>
        {[0, 5, 4, 3, 2, 1].map(n => <button key={n} className={'obc' + (lv === n ? ' on' : '')} data-vlv={n} aria-pressed={lv === n} onClick={() => { S.vLv = n; save(); }}>{n ? 'N' + n : 'All levels'}</button>)}
      </div>
      {VGROUPS.map(g => (
        <Fragment key={g[1]}>
          <h3>{g[1]}</h3>
          <div className="vgrid">{g[2].map(([id, name]) => {
            const all = VOC.filter(v => v[0] === id), ws = vWords(id); if (!ws.length) return null;
            const inR = ws.filter(v => S.items[VID(v)]).length, kn = ws.filter(v => S.vKnown[VID(v)]).length, sc = S.vq[id];
            const lvs = [5, 4, 3, 2, 1].map(n => [n, all.filter(v => +v[1] === n).length]).filter(x => x[1]);
            return (
              <button key={id} className="vcard" data-vl={id} onClick={() => open(id)}>
                <b>{name}</b><span className="small mute">{ws.length} words · {lvs.map(x => 'N' + x[0] + ' ' + x[1]).join(' · ')}</span>
                <span className="small">{inR} in reviews · {kn} known</span>
                <span className="small mute">{sc ? `Quiz best ${sc.best}/${sc.of} · last ${sc.last}/${sc.of}` : 'No quiz yet'}</span>
              </button>
            );
          })}</div>
        </Fragment>
      ))}
    </>
  );
}

/* one list: each word with audio, an example, how to write it, and buttons to review, mark known or practice */
function WordList({ l, n, onBack, onQuiz, onPractice, redraw }) {
  const ws = vWords(l), toAdd = ws.filter(v => !S.items[VID(v)] && !S.vKnown[VID(v)]).length, q = S.vq[l];
  useEffect(() => { seenK(...ws.map(v => v[2]), ...ws.map(v => v[5])); }, [n]); // logged on every draw, as before
  const act = f => () => { f(); save(); redraw(); };
  return (
    <>
      <Back id="vback" onClick={onBack}>All lists</Back>
      <h2>{VLIST[l].name}</h2>
      <p className="mute small">{VLIST[l].group} · {ws.length} words{S.vLv ? ' at N' + S.vLv : ''} · tap kanji for readings</p>
      <div className="row" style={{ margin: '0 0 10px' }}>
        <button className="pri" id="vall" disabled={!toAdd} onClick={act(() => ws.forEach(v => { if (!S.vKnown[VID(v)]) vAdd(VID(v)); }))}>+ Add {toAdd} to reviews</button>
        <button id="vquiz" onClick={onQuiz}>Quiz ({Math.min(10, ws.length)})</button>
        {q && <span className="small mute">Best {q.best}/{q.of} · Last {q.last}/{q.of} · {q.date}</span>}
      </div>
      <div>{ws.map(v => { const id = VID(v), inR = !!S.items[id], kn = !!S.vKnown[id]; return (
        <div key={id} className={'vrow' + (kn ? ' kn' : '')}>
          <button data-vp={id} aria-label="Play" onClick={() => say(v[2])}><i className="ic i-volume-2" /></button>
          <div>
            <div className="j" lang="ja"><Ruby text={v[2]} /> <LvBadge n={v[1]} /> <Pitch w={v[2]} /></div>
            <div>{v[3]} <Pos c={v[4]} /></div>
            <div className="vex"><button className="mini" data-vs={v[5]} aria-label="Play example" onClick={() => say(v[5])}><i className="ic i-volume-2" /></button> <span lang="ja"><Ruby text={v[5]} /></span> <span className="mute">{v[6]}</span></div>
            <KanjiRow key={n} texts={[v[2]]} />
          </div>
          <div className="vbtn">
            {KJW.test(plain(v[2])) && <button data-vw={id} onClick={() => onPractice(v)}><i className="ic i-pencil" />Practice kanji</button>}
            <button data-vr={id} disabled={inR} onClick={act(() => vAdd(id))}>{inR ? 'In reviews ✓' : '+ Review'}</button>
            <button data-vk={id} aria-pressed={kn} onClick={act(() => { if (S.vKnown[id]) delete S.vKnown[id]; else S.vKnown[id] = 1; })}>{kn ? 'Known ✓' : 'I know it'}</button>
          </div>
        </div>
      ); })}</div>
    </>
  );
}

/* 10 questions: meaning, meaning by ear, or reading. Missed words go into your reviews. */
function makeQuestion(pool, kanjiW, v) {
  const opts = (right, key, from) => shuffle([right, ...shuffle(from.filter(x => key(x) !== key(right))).filter((x, j, a) => a.findIndex(y => key(y) === key(x)) === j).slice(0, 3)]);
  const canRead = /[一-鿿]/.test(plain(v[2])) && kanjiW.length >= 4, types = ['meaning', 'listen', ...(canRead ? ['reading'] : [])], t = types[Math.floor(Math.random() * types.length)];
  if (t === 'reading') return { t, label: 'How do you read it?', choices: opts(v, x => kana(x[2]), kanjiW).map(x => [x === v, kana(x[2])]) };
  return { t, label: t === 'meaning' ? 'What does it mean?' : 'Listen · what does it mean?', choices: opts(v, x => x[3], pool).map(x => [x === v, x[3]]) };
}
function VocabQuiz({ l, onBack, onAgain }) {
  const name = VLIST[l].name;
  const [st, setSt] = useState(() => {
    const pool = vWords(l), qs = shuffle(pool.slice()).slice(0, 10), kanjiW = pool.filter(v => /[一-鿿]/.test(plain(v[2])));
    return { pool, qs, kanjiW, i: 0, q: qs.length ? makeQuestion(pool, kanjiW, qs[0]) : null, picked: null, score: 0, missed: [], done: !qs.length };
  });
  const nextRef = useRef(null);
  const { qs, i, q, picked, score, missed } = st, v = qs[i];
  useEffect(() => { window.scrollTo(0, 0); }, [st.done]);
  useEffect(() => { if (st.done || !q) return; if (q.t === 'listen') say(v[2]); else seenK(v[2]); }, [i]);
  useEffect(() => { if (picked !== null) nextRef.current?.focus(); }, [picked]);

  if (st.done) {
    const best = (S.vq[l] || { best: 0 }).best;
    return (
      <>
        <Back id="vback" onClick={onBack}>{name}</Back>
        <div className="card"><div className="ctop place"><span>Quiz score</span><span>{ymd()}</span></div><div className="cbody">
          <p className="jp">{score} / {qs.length}</p><p className="mute">Best {best}/{qs.length}</p>
          {missed.length ? <><p><b>Missed (now in your reviews until you get them right):</b></p><div>{missed.map((m, j) => <div key={j} lang="ja" style={{ margin: '4px 0' }}><Ruby text={m[2]} /> <span className="mute">{kana(m[2])} · {m[3]}</span></div>)}</div></> : <p><Ruby text="Perfect. {完璧|かんぺき}！" /></p>}
          <div className="row"><button className="pri" id="vagain" onClick={onAgain}>Retake quiz</button><button id="vlist" onClick={onBack}>Back to list</button></div>
        </div></div>
      </>
    );
  }
  const answer = j => {
    if (picked !== null) return;
    const ok = q.choices[j][0];
    setSt({ ...st, picked: j, score: score + (ok ? 1 : 0), missed: ok ? missed : [...missed, v] });
    if (q.t !== 'listen') say(v[2]);
  };
  const next = () => {
    if (i + 1 < qs.length) { setSt({ ...st, i: i + 1, q: makeQuestion(st.pool, st.kanjiW, qs[i + 1]), picked: null }); return; }
    const prev = S.vq[l];
    S.vq[l] = { best: Math.max(score, prev ? prev.best : 0), last: score, of: qs.length, date: ymd() };
    missed.forEach(m => { const id = VID(m); if (S.items[id]) { S.items[id].due = Date.now(); S.items[id].relearn = true; } else { vAdd(id); S.items[id].relearn = true; } delete S.vKnown[id]; });
    save();
    setSt({ ...st, done: true });
  };
  const ok = picked !== null && q.choices[picked][0];
  return (
    <>
      <Back id="vback" onClick={onBack}>{name}</Back>
      <div className="bar" aria-hidden="true"><i style={{ width: Math.round(i / qs.length * 100) + '%' }} /></div>
      <div className="card"><div className="ctop place"><span>{name} quiz · {q.label}</span><span>{i + 1} / {qs.length}</span></div><div className="cbody">
        {q.t === 'meaning' ? <div className="jp" lang="ja"><Ruby text={v[2]} /></div>
          : q.t === 'listen' ? <button className="play" id="vpl" aria-label="Play audio" onClick={() => say(v[2])}><i className="ic i-play" /></button>
            : <div className="jp huge" lang="ja">{plain(v[2])}</div>}
        <div className="opts" data-done={picked !== null ? '1' : undefined}>
          {q.choices.map((c, j) => <button key={j} data-c={j} className={picked === null ? undefined : c[0] ? 'right' : j === picked ? 'bad' : undefined} onClick={() => answer(j)}>{c[1]}</button>)}
        </div>
        <div id="rev">{picked !== null && <>
          <div className={'verdict ' + (ok ? 'correct' : 'wrong')}><b>{ok ? 'Correct' : 'Not yet'}</b><span lang="ja"><Ruby text={v[2]} /></span> ({kana(v[2])}) <Pitch w={v[2]} open /> = {v[3]} <Pos c={v[4]} /><br /><span lang="ja"><Ruby text={v[5]} /></span> <span className="mute">{v[6]}</span>{ok ? null : <><br />Added to your reviews until you get it right.</>}</div>
          <div className="row"><button className="pri" id="vnx" ref={nextRef} onClick={next}>{i + 1 < qs.length ? 'Next' : 'See score'}</button><button id="vrp" onClick={() => say(v[2])}><i className="ic i-volume-2" />Play</button></div>
        </>}</div>
      </div></div>
    </>
  );
}

/* the Tango tab: lists → a list → its quiz, or practice writing a word's kanji */
export function TangoTab() {
  useProgress();
  const [screen, setScreen] = useState(null); // null | {list} | {quiz} | {practice: {v, y}}
  const [n, redraw] = useReducer(x => x + 1, 0);
  const go = s => { setScreen(s); redraw(); };
  const openList = l => { go({ list: l }); window.scrollTo(0, 0); };
  if (!screen) return <Lists open={openList} />;
  if (screen.quiz) return <VocabQuiz key={n} l={screen.quiz} onBack={() => go({ list: screen.quiz })} onAgain={() => go({ quiz: screen.quiz })} />;
  if (screen.practice) {
    const { v, y, l } = screen.practice, ks = [...new Set([...plain(v[2])].filter(c => KJW.test(c) && c !== '々'))];
    return <WritingPractice key={n} ks={ks} name={v[2]} by={null} direct cue={{ jp: v[2], en: v[3] }}
      onBack={() => { go({ list: l }); requestAnimationFrame(() => window.scrollTo(0, y)); }} onAgain={redraw} />;
  }
  return <WordList l={screen.list} n={n} redraw={redraw} onBack={() => go(null)} onQuiz={() => { go({ quiz: screen.list }); window.scrollTo(0, 0); }}
    onPractice={v => go({ practice: { v, y: window.scrollY, l: screen.list } })} />;
}
