import { useEffect, useReducer, useRef, useState } from 'react';
import { S, save, vAdd, statusOf, useProgress } from '../state/store';
import { D } from '../data/phrases';
import { C } from '../data/culture';
import { VOC } from '../data/vocab';
import { KLV } from '../data/kanjiLevels';
import { plain, kana } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { KJW, kApp, kwId } from '../kanji/levels';
import { AnswerBox } from './AnswerBox';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { ITEM } from '../state/items';
import { G } from '../data/grammar';
import { judge } from '../answer/typing';
import { caps } from '../state/claude';

export const QZT = { w: 'Words', k: 'Kanji', g: 'Grammar', p: 'Phrases', c: 'Culture' };
/* the quiz settings, kept while the app is open */
const Q = { n: 10, types: { w: 1, k: 1, g: 1, p: 1, c: 1 } };
let runs = 0; // each quiz run gets its own id

/* what you already know, by type */
export function quizPools() {
  const ids = Object.keys(S.items).filter(id => ITEM[id]);
  const isW = id => ITEM[id].tag === 'vocab' || id.startsWith('v:') || id.startsWith('r:');
  const words = [...new Set([...ids.filter(id => isW(id) && statusOf(id) === 'known'), ...Object.keys(S.vKnown).filter(id => ITEM[id])])];
  const phrases = ids.filter(id => !isW(id) && statusOf(id) === 'known' && !ITEM[id].conj && !ITEM[id].mcq && D.some(d => d[0] === id));
  const kanji = Object.keys(S.kanji).filter(k => kApp(k).length);
  const gram = S.gDone.filter(id => G.some(g => g.id === id && g.dr && g.dr.length));
  const cult = S.cDone.filter(id => C.some(c => c.id === id));
  return { w: words, k: kanji, g: gram, p: phrases, c: cult };
}

const Huge = ({ children }) => <div className="jp huge" lang="ja">{children}</div>;
/* the questions, drawn from the chosen types: words and kanji (meaning, reading, missing kanji) and
   culture are multiple choice; grammar and phrases are typed */
function makeQuiz(P) {
  const bag = [];
  Object.keys(QZT).forEach(t => { if (Q.types[t]) P[t].forEach(x => bag.push([t, x])); });
  const qs = shuffle(bag).slice(0, Q.n);
  const allW = VOC.map(v => ({ jp: v[2], en: v[3] }));
  const pick = (arr, n, not) => shuffle(arr.filter(x => !not(x))).filter((x, j, a) => a.indexOf(x) === j).slice(0, n);
  return qs.map(([t, x]) => {
    if (t === 'w') {
      const it = ITEM[x], m = Math.random() < 0.5 ? 'mean' : 'read';
      if (m === 'mean' || !KJW.test(plain(it.jp))) { const o = pick(allW.map(w => w.en), 3, e => e === it.en); return { t, id: x, kind: 'mc', label: 'What does it mean?', prompt: <Huge><Ruby text={it.jp} /></Huge>, choices: shuffle([[1, it.en], ...o.map(e => [0, e])]), jp: it.jp, ex: `${it.jp} = ${it.en}` }; }
      const R = kana(it.jp), o = pick(allW.map(w => kana(w.jp)).filter(r => Math.abs(r.length - R.length) <= 2), 3, r => r === R);
      return { t, id: x, kind: 'mc', label: 'How do you read it?', prompt: <Huge>{plain(it.jp)}</Huge>, choices: shuffle([[1, R], ...o.map(r => [0, r])]), jp: it.jp, ex: `${it.jp} = ${R} (${it.en})` };
    }
    if (t === 'k') {
      const ws = kApp(x), w = ws[Math.floor(Math.random() * ws.length)], P0 = plain(w.jp);
      if (Math.random() < 0.5 && P0.length > 1) { const o = pick(Object.keys(S.kanji).concat([...KLV[5] + KLV[4]]), 3, c => c === x || P0.includes(c)); return { t, id: x, w, kind: 'mc', label: 'Which kanji is missing?', prompt: <><Huge>{P0.replace(x, '＿')}</Huge><p className="mute">{kana(w.jp)} · {w.en}</p></>, choices: shuffle([[1, x], ...o.map(c => [0, c])]), big: 1, jp: w.jp, ex: `${w.jp} (${kana(w.jp)}) = ${w.en}` }; }
      const R = kana(w.jp), o = pick(allW.map(v => kana(v.jp)).filter(r => Math.abs(r.length - R.length) <= 2), 3, r => r === R);
      return { t, id: x, w, kind: 'mc', label: 'How do you read it?', prompt: <><Huge>{P0}</Huge><p className="mute">{w.en}</p></>, choices: shuffle([[1, R], ...o.map(r => [0, r])]), jp: w.jp, ex: `${w.jp} = ${R}` };
    }
    if (t === 'c') { const c = C.find(y => y.id === x), ord = shuffle(c.q[1].map((_, j) => j)); return { t, id: x, kind: 'mc', label: c.title, prompt: <p className="prompt">{c.q[0]}</p>, choices: ord.map(j => [j === c.q[2] ? 1 : 0, c.q[1][j]]), ex: c.title + ': ' + c.q[1][c.q[2]] }; }
    if (t === 'g') { const g = G.find(y => y.id === x), d = g.dr[Math.floor(Math.random() * g.dr.length)]; return { t, id: x, kind: 'type', label: plain(g.title), prompt: <><p className="prompt">{d[0]}</p><p className="mute small">Use: {plain(g.pattern)}</p></>, it: { id: '_qz', jp: d[1], en: d[0], cas: '', tb: '' }, jp: d[1] }; }
    const it = ITEM[x];
    return { t, id: x, kind: 'type', label: 'Say it in Japanese', prompt: <p className="prompt"><Ruby text={it.en} /></p>, it, jp: it.jp };
  });
}

/* a missed item goes back: words and phrases due now, grammar and culture lessons back to not done */
function sendBack(q) {
  if (q.t === 'w' || q.t === 'p') { const id = q.id; if (S.items[id]) { S.items[id].due = Date.now(); S.items[id].ivl = 0; S.items[id].relearn = true; } delete S.vKnown[id]; }
  else if (q.t === 'k' && q.w) { const id = kwId(q.w); if (ITEM[id] || q.w.v) { if (S.items[id]) { S.items[id].due = Date.now(); S.items[id].ivl = 0; S.items[id].relearn = true; } else { vAdd(id); S.items[id].relearn = true; } } }
  else if (q.t === 'g') S.gDone = S.gDone.filter(x => x !== q.id);
  else if (q.t === 'c') S.cDone = S.cDone.filter(x => x !== q.id);
}

function Chip({ on, children, ...rest }) {
  return <button type="button" className={'obc' + (on ? ' on' : '')} aria-pressed={!!on} {...rest}>{children}</button>;
}

/* choose types and length */
function Settings({ start, redraw }) {
  const P = quizPools(), tot = Object.keys(QZT).filter(t => Q.types[t]).reduce((a, t) => a + P[t].length, 0), z = S.kqz;
  return (
    <>
      <h1 className="ltitle">Quiz</h1>
      <p className="mute small">A mixed quiz on what you already know: words and phrases at 7+ day intervals (or marked known in Tango), kanji you've seen, grammar lessons you've learned and culture lessons you've read. Miss one and it goes back to reviews (grammar and culture lessons go back to "not done").</p>
      <h3>Include</h3>
      <div className="obtabs" role="group" aria-label="Include">{Object.keys(QZT).map(t => <Chip key={t} on={Q.types[t]} data-qzt={t} onClick={() => { Q.types[t] = Q.types[t] ? 0 : 1; redraw(); }}>{QZT[t]} <small>{P[t].length}</small></Chip>)}</div>
      <h3>Length</h3>
      <div className="obtabs" role="group" aria-label="Length">{[10, 20, 30].map(n => <Chip key={n} on={Q.n === n} data-qzn={n} onClick={() => { Q.n = n; redraw(); }}>{n} questions</Chip>)}</div>
      <div className="row" style={{ marginTop: 14, alignItems: 'center' }}>
        <button className="pri" id="qzgo" disabled={!tot} onClick={() => start(P)}>Start quiz</button>
        <span className="small mute">{tot ? tot + ' known things to draw from' : 'Nothing known yet in these types. Keep reviewing, read culture lessons or learn grammar.'}</span>
      </div>
      {z && <p className="small mute">Last quiz {z.date}: {z.last}/{z.of} · best {z.best}/{z.bof || z.of}</p>}
      <p className="small mute">Words, kanji and culture are multiple choice. Phrases and grammar are typed{!!caps.sample ? ' and checked by Claude' : '; you check them yourself against the answer'}.</p>
    </>
  );
}

/* one question; done(ok) when answered */
function Question({ q, i, n, onQuit, onNext }) {
  const [picked, setPicked] = useState(null);   // multiple choice: the button picked
  const [typedPhase, setTyped] = useState(null); // typed: null | 'checking' | 'self' | 'done'
  const [verdict, setVerdict] = useState(null);  // {ok, body}
  const nextRef = useRef(null);
  useEffect(() => { if (verdict) nextRef.current?.focus(); }, [verdict]);
  const after = (ok, body) => { setVerdict({ ok, body }); if (q.jp) { seenK(q.jp); say(q.jp); } };
  const pick = j => { if (picked !== null) return; setPicked(j); after(!!q.choices[j][0], <Ruby text={q.ex} />); };
  const shown = res => {
    if (res) {
      setTyped('done');
      after(res.v === 'correct', <>{res.you ? <>You typed: {res.you}<br /></> : null}{res.fb || ''}{res.nat ? <><br />Natural: {res.nat}</> : null}<div className="jp" style={{ marginTop: 8 }}><Ruby text={q.jp} /></div></>);
    } else setTyped('self');
  };
  const answer = async typed => { setTyped('checking'); const r = await judge(q.it, 'say', typed); if (r) r.you = typed; shown(r && r.v === 'close' ? { ...r, v: 'wrong' } : r); };
  const selfCheck = ok => { setTyped('done'); after(ok, ''); };
  return (
    <>
      <div className="row" style={{ margin: '0 0 12px' }}><button id="qzx" onClick={onQuit}><i className="ic i-arrow-left" />Quit</button></div>
      <div className="bar" aria-hidden="true"><i style={{ width: Math.round(i / n * 100) + '%' }} /></div>
      <div className="card"><div className="ctop place"><span>{QZT[q.t]} · {q.label}</span><span>{i + 1} / {n}</span></div><div className="cbody">
        {q.prompt}
        {q.kind === 'mc'
          ? <div className="opts" data-done={picked !== null ? '1' : undefined}>{q.choices.map((c, j) => <button key={j} data-qc={j} style={q.big ? { fontSize: 26 } : undefined} className={picked === null ? undefined : c[0] ? 'right' : j === picked ? 'bad' : undefined} onClick={() => pick(j)}>{c[1]}</button>)}</div>
          : (typedPhase === null || typedPhase === 'checking') && <AnswerBox onAnswer={answer} onSkip={() => shown({ v: 'wrong', fb: 'No problem.' })} />}
        <div id="rev">
          {typedPhase === 'checking' && <p className="mute">Checking…</p>}
          {typedPhase === 'self' && !verdict && <>
            <div className="verdict"><b>Check yourself</b>Answer:<div className="jp" style={{ marginTop: 6 }}><Ruby text={q.jp} /></div></div>
            <div className="row"><button className="pri" id="qzy" onClick={() => selfCheck(true)}>I got it</button><button id="qzm" onClick={() => selfCheck(false)}>I missed it</button></div>
          </>}
          {verdict && <>
            <div className={'verdict ' + (verdict.ok ? 'correct' : 'wrong')}><b>{verdict.ok ? 'Correct' : 'Not yet · back to reviews'}</b>{verdict.body}</div>
            <div className="row"><button className="pri" id="qzn" ref={nextRef} onClick={() => onNext(verdict.ok)}>{i + 1 < n ? 'Next' : 'See score'}</button>{q.jp && <button id="qzp" onClick={() => say(q.jp)}><i className="ic i-volume-2" />Play</button>}</div>
          </>}
        </div>
      </div></div>
    </>
  );
}

/* the Quiz tab: settings → questions → score */
export function QuizTab() {
  useProgress();
  const [run, setRun] = useState(null); // {qs, i, score, missed, done}
  const [n, redraw] = useReducer(x => x + 1, 0);
  const start = P => setRun({ qs: makeQuiz(P), i: 0, score: 0, missed: [], id: ++runs });
  if (!run) return <Settings start={start} redraw={redraw} />;
  const { qs, i, score, missed } = run;
  if (run.done) return (
    <div className="card"><div className="ctop place"><span>Known quiz</span><span>{ymd()}</span></div><div className="cbody">
      <p className="jp">{score} / {qs.length}</p>
      {missed.length ? <>
        <p><b>Back to review:</b></p>
        {missed.map((q, j) => <div key={j} style={{ margin: '4px 0' }}><span className="tag" style={{ margin: 0 }}>{QZT[q.t]}</span> {q.jp ? <span lang="ja"><Ruby text={q.jp} /></span> : <Ruby text={q.ex || ''} />}</div>)}
        <p className="small mute">Words and phrases are due again now. Missed grammar and culture lessons show as not done in Lessons and Culture.</p>
      </> : <p>Perfect. All still known.</p>}
      <div className="row"><button className="pri" id="qza" onClick={() => start(quizPools())}>Another quiz</button><button id="qzd" onClick={() => { setRun(null); redraw(); }}>Done</button></div>
    </div></div>
  );
  const next = ok => {
    const r = { ...run, score: score + (ok ? 1 : 0), missed: ok ? missed : [...missed, qs[i]], i: i + 1 };
    if (r.i < qs.length) { setRun(r); return; }
    r.missed.forEach(sendBack);
    const pv = S.kqz;
    S.kqz = { last: r.score, of: qs.length, best: Math.max(r.score, pv ? pv.best : 0), bof: qs.length, date: ymd() };
    save();
    setRun({ ...r, done: true });
  };
  return <Question key={run.id + ':' + i} q={qs[i]} i={i} n={qs.length} onQuit={() => { setRun(null); redraw(); }} onNext={next} />;
}
