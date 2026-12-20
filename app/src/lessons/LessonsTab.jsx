import { Fragment, useEffect, useRef, useState } from 'react';
import { S, save, useProgress } from '../state/store';
import { TAGS, TAGS_JA, TAGSORT } from '../data/phrases';
import { C } from '../data/culture';
import { J, JINS, LVNAME } from '../data/jlpt';
import { plain, kana, norm } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { WordBreaks } from '../lib/WordBreaks';
import { PL_N, pChunks, pDone, pStarted, logLesson, loggedToday, planP, grammarToday, grammarDoneToday, cultureToday, themeToday } from '../plan/plan';
import { grade } from '../state/srs';
import { registerConj, registerJ, ITEM } from '../state/items';
import { LV, G } from '../data/grammar';
import { AnswerBox } from '../quiz/AnswerBox';
import { CultureLesson, shuffled } from '../culture/CultureLesson';
import { V, VB, vform, COLS, answer, TECAT, GCAT, TEPICK, GPICK, isTeBase, usesTe, vcat, hintFor, wrongs } from '../grammar/verbs';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { judge } from '../answer/typing';
import { caps } from '../state/claude';
import { T as Today, startPhraseLesson } from '../today/session';

const Back = ({ children, onClick }) => <div className="row" style={{ margin: '0 0 12px' }}><button id="back" onClick={onClick}><i className="ic i-arrow-left" />{children}</button></div>;
const Card = ({ top, left, right, children }) => <div className="card"><div className={'ctop ' + top}><span>{left}</span><span>{right}</span></div><div className="cbody">{children}</div></div>;
const scoreText = id => { const s = S.gScores[id]; return s ? 'Best ' + s.best + '/10 · Last ' + s.last + '/10 · ' + s.date : 'No quiz yet'; };
const markStudied = g => { if (!S.gDone.includes(g.id)) S.gDone.push(g.id); logLesson('g:' + g.id); };

/* ================= the list ================= */
let gLv = 0; // grammar level filter, kept while the app is open
const NMLIST = { 5: ['grammar', 'kanji', 'vocabulary'], 4: ['grammar', 'kanji', 'vocabulary'], 3: ['grammar', 'kanji', 'vocabulary'], 2: ['kanji', 'vocabulary'], 1: ['kanji', 'vocabulary'] };

function PhraseLessons() {
  const th = themeToday(), pi = th != null ? planP(th) : -1;
  return (
    <>
      <h2>Phrase lessons</h2>
      <p className="mute small">{PL_N} phrases per lesson. Do as many as you like; they join your reviews. ✓ = done, ◐ = started.</p>
      <div className="plist">{TAGSORT.map(t => (
        <div key={t} className="prow"><span className="pname">{TAGS[t]}<span className="pja" lang="ja"><Ruby text={TAGS_JA[t] || ''} /></span></span>
          <span className="pchips">{pChunks(t).map((c, i) => {
            const d = pDone(t, i), st = pStarted(t, i), isT = t === th && i === pi && !loggedToday('p:' + t + ':' + i);
            return <button key={i} className={'pchip' + (d ? ' done' : st ? ' part' : '') + (isT ? ' today' : '')} data-pl={t + ':' + i} title={`${TAGS[t]} ${i + 1}: ${c.length} phrases${isT ? ' · today' : ''}`} onClick={() => startPhraseLesson(t, i)}>{i + 1}{d ? ' ✓' : st ? ' ◐' : ''}{isT ? ' · today' : ''}</button>;
          })}</span></div>
      ))}</div>
    </>
  );
}

function GrammarList({ open }) {
  const [lv, setLv] = useState(gLv);
  const today = grammarToday();
  return (
    <>
      <h2>Grammar</h2>
      <p className="mute small">All {G.length} lessons are open; click one to study it, practice or take its quiz. The Today screen suggests one a day. JLPT levels follow common study lists (there's no official list).</p>
      <div className="themes" style={{ marginBottom: 8 }}>{[0, 5, 4, 3, 2, 1].map(l => <button key={l} data-lv={l} aria-pressed={lv === l} onClick={() => { gLv = l; setLv(l); }}>{l ? 'N' + l : 'All levels'}<small>{l ? G.filter(g => LV[g.id] === l).length + ' lessons' : G.length + ' lessons'}</small></button>)}</div>
      <div className="scroll"><table className="stack gl"><thead><tr><th>#</th><th>Lesson</th><th>JLPT</th><th>Status</th><th>Quiz score</th></tr></thead>
        <tbody>{G.map((g, i) => {
          if (lv && LV[g.id] !== lv) return null;
          const sc = S.gScores[g.id], done = S.gDone.includes(g.id);
          return (
            <tr key={g.id}><td className="num">{i + 1}</td><td><button className="lnk" data-gl={g.id} onClick={() => open(g)}><Ruby text={g.title} /></button></td><td><span className="st">N{LV[g.id]}</span></td>
              <td>{today && today.id === g.id && !grammarDoneToday() ? (done ? <span className="st learning">Today · review</span> : <span className="st learning">Today</span>) : done ? <span className="st known">Studied</span> : <span className="mute">Not started</span>}</td>
              <td>{sc ? <><b>Best {sc.best}/10</b><div className="m">Last {sc.last}/10 · {sc.date}</div></> : <span className="mute">—</span>}</td></tr>
          );
        })}</tbody></table></div>
    </>
  );
}

function CultureList({ open }) {
  const tc = cultureToday();
  return (
    <>
      <h2>Culture &amp; history</h2>
      <p className="mute small">All {C.length} open. Today suggests one every 3 days. {S.cDone.length} of {C.length} read.</p>
      {C.map(c => {
        const isT = tc && tc.id === c.id && !loggedToday('c:' + c.id), read = S.cDone.includes(c.id);
        return (
          <button key={c.id} className="drow link" data-cl={c.id} aria-label={`Open ${c.title}`} onClick={() => open(c)}>
            <span className={'st ' + (read ? 'known' : isT ? 'learning' : '')}>{isT ? 'today' : read ? 'read' : 'new'}</span>
            <div><div className="j">{c.title}</div><div className="m">{c.topic}</div></div><span className="chev" aria-hidden="true">›</span>
          </button>
        );
      })}
    </>
  );
}

const Ext = () => <i className="ic i-external-link" />;
function JlptTable({ open }) {
  return (
    <>
      <h2>JLPT practice</h2>
      <p className="mute small">Mini mocks use original questions in the real JLPT formats (kanji reading, kanji writing, word in context, paraphrase, grammar, ★ sentence order, reading). Real past papers are copyrighted, so for full-length tests and study lists use the linked free sites.</p>
      <div className="scroll"><table className="stack gl"><thead><tr><th>Level</th><th>Mini mock</th><th>Your score</th><th>Practice elsewhere</th></tr></thead>
        <tbody>{[5, 4, 3, 2, 1].map(l => { const sc = S.jScores[l]; return (
          <tr key={l}><td><b>N{l}</b><div className="m">{LVNAME[l]}</div></td>
            <td><button data-mock={l} onClick={() => open(l)}>Start · {J[l].length} questions</button></td>
            <td>{sc ? <><b>Best {sc.best}/{sc.of}</b><div className="m">Last {sc.last}/{sc.of} · {sc.date}</div></> : <span className="mute">—</span>}</td>
            <td className="links"><a href={`https://nihonez.com/jlpt-n${l}-test`} target="_blank" rel="noopener">Full mock tests <Ext /></a>{NMLIST[l].map(t => <Fragment key={t}> · <a href={`https://www.nihongomaster.com/jlpt-n${l}-${t}-list`} target="_blank" rel="noopener">{t} list <Ext /></a></Fragment>)}</td></tr>
        ); })}</tbody></table></div>
    </>
  );
}

function LessonList({ go }) {
  return (
    <>
      <h1 className="ltitle">Lessons</h1>
      <p className="mute small">Every lesson is open. Today's screen suggests one of each kind; if you already did it ahead, it shows as a review.</p>
      <PhraseLessons />
      <GrammarList open={g => go({ lesson: g })} />
      <CultureList open={c => go({ culture: c })} />
      <JlptTable open={lv => go({ mock: lv })} />
    </>
  );
}

/* ================= a grammar lesson ================= */
function VerbTable({ g }) {
  const te = usesTe(g), cats = te ? TECAT : GCAT, pick = te ? TEPICK : GPICK, cols = COLS[g.id];
  return (
    <div className="scroll"><table className="vt"><thead><tr><th>Verb type</th><th>Dictionary form</th>{cols.map((c, i) => <th key={i}><Ruby text={c[0]} /></th>)}</tr></thead>
      <tbody>{Object.keys(cats).map(cat => { const vs = pick[cat].map(id => VB[id]); return vs.map((v, i) => (
        <tr key={cat + i} className={i === 0 ? 'top' : ''}>
          {i === 0 && <td rowSpan={vs.length} className="vc"><b><Ruby text={cats[cat][0]} /></b><div className="m"><Ruby text={cats[cat][1]} /></div></td>}
          <td><Ruby text={vform(v, 'dict')} /><div className="m">{v.en}</div></td>
          {cols.map((c, j) => <td key={j}><Ruby text={answer(v, c)} /></td>)}
        </tr>
      )); })}</tbody></table></div>
  );
}

function GrammarLesson({ g, go }) {
  useEffect(() => { seenK(...g.how, g.use, ...g.ex.map(e => e[0]), ...(g.vs || []).map(e => e[0]), g.title, g.pattern); window.scrollTo(0, 0); }, []);
  const Play = ({ text, ...d }) => <button {...d} aria-label="Play" onClick={() => say(text)}><i className="ic i-volume-2" /></button>;
  return (
    <>
      <Back onClick={() => go(null)}>All lessons</Back>
      <Card top="gram" left={`Grammar ${G.indexOf(g) + 1} of ${G.length} · JLPT N${LV[g.id]}`} right={scoreText(g.id)}>
        <p className="prompt"><Ruby text={g.title} /></p><p className="pattern"><Ruby text={g.pattern} /></p>
        <h3>How to make it</h3><ul className="how">{g.how.map((h, i) => <li key={i}><Ruby text={h} /></li>)}</ul>
        {COLS[g.id] && <><h3>By verb type</h3><p className="mute small">Tap any kanji to see its reading. Scroll sideways on a phone.</p><VerbTable g={g} /></>}
        {g.vs && <><h3>Compare</h3>{g.vs.map((e, i) => <div key={i} className="drow"><Play data-vs={i} text={e[0]} /><div><div className="j"><Ruby text={e[0]} /></div><div className="m">{e[1]} · <i><Ruby text={e[2]} /></i></div></div><span /></div>)}</>}
        <div className="note"><Ruby text={g.use} /></div>
        <h3>Examples</h3>{g.ex.map((e, i) => <div key={i} className="drow"><Play data-ex={i} text={e[0]} /><div><div className="j"><Ruby text={e[0]} /></div><div className="m">{e[1]}</div><WordBreaks k={'g:' + g.id + ':' + i} /></div><span /></div>)}
        <div className="row"><button className="pri" id="lp" onClick={() => go({ run: g, mode: 'practice' })}>Practice: hints and retries</button><button className="red" id="lq" onClick={() => go({ run: g, mode: 'quiz' })}>Quiz: 10 scored questions</button></div>
      </Card>
    </>
  );
}

/* ================= practice and quiz ================= */
const rnd = a => a[Math.floor(Math.random() * a.length)];
const catVerb = (cat, te) => rnd(V.filter(v => vcat(v, te) === cat)) || rnd(V.filter(v => vcat(v, !te) === cat));
const anyQ = (g, type) => { const cols = COLS[g.id], ci = Math.floor(Math.random() * cols.length); const v = rnd(V); return { type, v, ci }; };
export function practiceItems(g) {
  if (!COLS[g.id]) { const mc = shuffle((g.mc || []).map((m, i) => ({ type: 'pmc', i }))).slice(0, 3); return shuffle([...g.dr.slice(0, 3).map((d, i) => ({ type: 'tr', id: 'g-' + g.id + '-' + i })), ...mc]); }
  const cols = COLS[g.id], te = usesTe(g);
  const items = Object.keys(te ? TECAT : GCAT).map(cat => { const ci = Math.floor(Math.random() * cols.length); const tb = isTeBase(cols[ci]); const v = catVerb(cat, tb); return v ? { type: 'conj', v, ci } : null; }).filter(Boolean);
  items.push(anyQ(g, 'mc'), anyQ(g, 'fix'));
  g.dr.forEach((d, i) => { if (i < 2) items.push({ type: 'tr', id: 'g-' + g.id + '-' + i }); });
  return items;
}
export function quizItems(g) {
  if (!COLS[g.id]) { const tr = shuffle(g.dr.map((d, i) => ({ type: 'tr', id: 'g-' + g.id + '-' + i }))).slice(0, 4), mc = shuffle((g.mc || []).map((m, i) => ({ type: 'pmc', i }))).slice(0, 10 - tr.length); return shuffle([...tr, ...mc]); }
  const cols = COLS[g.id], te = usesTe(g), cats = shuffle(Object.keys(te ? TECAT : GCAT)), items = [];
  for (let i = 0; i < 4; i++) { const ci = Math.floor(Math.random() * cols.length); const v = catVerb(cats[i % cats.length], isTeBase(cols[ci])); items.push({ type: 'conj', v, ci }); }
  items.push(anyQ(g, 'mc'), anyQ(g, 'mc'), anyQ(g, 'fix'), anyQ(g, 'fix'));
  shuffle([0, 1, 2]).slice(0, 2).forEach(i => items.push({ type: 'tr', id: 'g-' + g.id + '-' + i }));
  return shuffle(items);
}
/* a miss goes into reviews (fill-the-blank ones don't) */
function addMiss(g, it) {
  if (it.type === 'pmc') return;
  if (it.type === 'tr') { grade(it.id, 1); return; }
  const id = 'c-' + g.id + '-' + it.v.id + '-' + it.ci; registerConj(id); grade(id, 1);
}
/* get an item ready to show: its answer, and for some types a random wrong form or option order */
function prepare(g, it) {
  const c = it.v ? COLS[g.id][it.ci] : null;
  if (it.type === 'pmc') { const m = g.mc[it.i]; it.ans = m[0].replace('＿＿', m[2][m[3]]); it.why = m[4]; return { it, c, opts: shuffle(m[2].map((o, j) => j)) }; }
  if (it.type === 'tr') { it.ans = ITEM[it.id].jp; return { it, c }; }
  it.ans = answer(it.v, c); it.full = it.v.o + it.ans;
  if (it.type === 'fix') { it.bad = wrongs(it.v, c)[0]; return { it, c }; }
  if (it.type === 'mc') return { it, c, opts: shuffle([it.ans, ...wrongs(it.v, c)]) };
  return { it, c };
}

/* one question of practice or quiz; onDone(verdict, typed, claude) */
function Question({ g, cur, quiz, onDone, onNext, nextLabel, missNote }) {
  const { it, c, opts } = cur;
  const [phase, setPhase] = useState('ask'); // ask | checking | self | done
  const [hint, setHint] = useState(false);
  const [res, setRes] = useState(null); // {v, typed, r}
  const nextRef = useRef(null);
  useEffect(() => { if (res) nextRef.current?.focus(); }, [res]);
  const done = (v, typed = '', r) => { setPhase('done'); setRes({ v, typed, r }); onDone(v); const right = it.type === 'fix' ? it.full : it.ans; seenK(right); say(right); };
  const typedIn = async typed => {
    setPhase('checking');
    if (it.type !== 'tr') { const t = norm(typed), ok = [it.ans, it.full].some(x => norm(kana(x)) === t || norm(plain(x)) === t); done(ok ? 'correct' : 'wrong', typed); return; }
    const r = await judge(ITEM[it.id], 'speak', typed, () => setRes({ checking: true }));
    if (r) { done(r.v, typed, r); return; }
    setRes({ typed }); setPhase('self');
  };
  const typed = it.type === 'tr' || it.type === 'conj' || it.type === 'fix';
  const pickMc = (j, ok) => { if (phase !== 'ask') return; setRes({ picked: j }); done(ok ? 'correct' : 'wrong'); };
  const mcClass = (j, isRight) => phase === 'ask' ? undefined : isRight ? 'right' : res && res.picked === j ? 'bad' : undefined;
  const right = it.type === 'fix' ? it.full : it.ans, ok = res && res.v === 'correct';
  return (
    <>
      {it.type === 'pmc' && (() => { const m = g.mc[it.i]; return <>
        <p className="mute small">Fill the blank</p><p className="prompt"><Ruby text={m[0]} /></p><p className="mute">{m[1]}</p>
        <div className="opts">{opts.map(j => <button key={j} data-m={j} disabled={phase !== 'ask'} className={mcClass(j, j === m[3])} onClick={() => pickMc(j, j === m[3])}><Ruby text={m[2][j]} /></button>)}</div>
      </>; })()}
      {it.type === 'mc' && <>
        <p className="mute small">Multiple choice</p>
        <p className="prompt">Which is correct: <Ruby text={vform(it.v, 'dict')} /> <span className="mute">({it.v.en})</span> → <Ruby text={c[0]} />?</p>
        <div className="opts" id="mco">{opts.map((o, j) => { const isRight = norm(kana(o)) === norm(kana(it.ans)); return <button key={j} data-m={j} disabled={phase !== 'ask'} className={mcClass(j, isRight)} onClick={() => pickMc(j, isRight)}><Ruby text={o} /></button>; })}</div>
      </>}
      {it.type === 'tr' && <><p className="mute small">Say it in Japanese with <Ruby text={g.pattern} /></p><p className="prompt"><Ruby text={ITEM[it.id].en} /></p></>}
      {it.type === 'conj' && <><p className="mute small">Conjugate</p><p className="prompt"><Ruby text={vform(it.v, 'dict')} /> <span className="mute">({it.v.en})</span> → <Ruby text={c[0]} /></p></>}
      {it.type === 'fix' && <><p className="mute small">Find and fix the mistake. Type the corrected sentence, or just the corrected verb.</p><div className="jp"><Ruby text={it.v.o + it.bad} /></div></>}
      {typed && (phase === 'ask' || phase === 'checking' || phase === 'self') && <AnswerBox disabled={phase !== 'ask'} onAnswer={typedIn} onSkip={() => done('wrong')} />}
      {typed && !quiz && <div className="row">{hint ? <span className="small"><Ruby text={it.type === 'tr' ? ITEM[it.id].note.replace(/^Hint: /, '') : hintFor(it.v, c)} /></span> : phase === 'ask' || phase === 'checking' || phase === 'self' ? <button id="hint" onClick={() => setHint(true)}>Hint</button> : null}</div>}
      <div id="rev">
        {phase === 'checking' && res && res.checking && <p className="mute">Checking with Claude…</p>}
        {phase === 'self' && <>
          <p className="mute">Claude couldn't check this one. Compare with the answer:</p><div className="jp"><Ruby text={it.ans} /></div>
          <div className="row"><button id="sy" onClick={() => done('correct', res.typed)}>Mine was right</button><button id="sn" onClick={() => done('wrong', res.typed)}>Mine was wrong</button></div>
        </>}
        {phase === 'done' && <>
          <div className={'verdict ' + res.v}><b>{ok ? 'Correct' : res.v === 'close' ? 'Close (½ point)' : 'Not quite'}</b>
            {res.typed ? <>You typed: {res.typed}<br /></> : null}{res.r && res.r.fb ? <>{res.r.fb}<br /></> : null}{res.r && res.r.nat ? <>Natural: {res.r.nat}<br /></> : null}
            {c ? <Ruby text={hintFor(it.v, c)} /> : null}{it.why ? <Ruby text={it.why} /> : null}</div>
          <div className="jp" style={{ marginTop: 12 }}><Ruby text={right} /></div>
          <div className="row"><button id="rp" onClick={() => say(right)}><i className="ic i-volume-2" />Play</button><button className="pri" id="nx" ref={nextRef} onClick={onNext}>{nextLabel(ok)}</button></div>
          {!ok && <p className="small mute">{missNote}</p>}
        </>}
      </div>
    </>
  );
}

let qn = 0; // a fresh key per question shown
function Runner({ g, mode, go }) {
  const quiz = mode === 'quiz';
  const [st, setSt] = useState(() => { const items = quiz ? quizItems(g) : practiceItems(g), total = items.length, first = items.shift(); return { items, total, n: 1, score: 0, missed: [], cur: prepare(g, first), left: items.length + 1, key: ++qn }; });
  const { total, n, score, missed, cur } = st;
  const title = <><Ruby text={`${quiz ? 'Quiz' : 'Practice'} · ${g.title.split(':')[0]}`} /></>;
  const onDone = v => {
    const it = cur.it, ok = v === 'correct', pts = ok ? 1 : v === 'close' ? 0.5 : 0;
    if (quiz) { st.score += pts; if (!ok) { st.missed.push(it); addMiss(g, it); } else if (it.type === 'tr') grade(it.id, 3); }
    else { if (!ok) { addMiss(g, it); st.items.push(it); } else if (it.type === 'tr') grade(it.id, 3); }
  };
  const next = () => {
    if (!st.items.length) { if (quiz) finishQuiz(); else go({ own: g }); return; }
    const it = st.items.shift();
    setSt({ ...st, n: st.n + 1, cur: prepare(g, it), left: st.items.length + 1, key: ++qn });
  };
  const finishQuiz = () => {
    const prev = S.gScores[g.id];
    S.gScores[g.id] = { best: Math.max(st.score, prev ? prev.best : 0), last: st.score, date: ymd() };
    markStudied(g);
    setSt({ ...st, done: true, prev });
  };
  if (st.done) {
    const prev = st.prev;
    return (
      <>
        <Back onClick={() => go({ lesson: g })}>Back to the lesson</Back>
        <Card top="place" left={title} right={`${score} / ${total}`}>
          <p className="prompt">Your score: {score} / {total}</p>
          <p className="mute">{prev ? 'Previous best: ' + prev.best + '/10. ' : ''}{score >= 9 ? 'Excellent.' : score >= 7 ? 'Solid. Review the misses below.' : 'Worth another practice round, then retake.'}</p>
          {missed.length ? <>
            <h3>To review</h3>
            {missed.map((it, i) => <div key={i} className="drow"><span /><div><div className="j"><Ruby text={it.type === 'fix' ? it.full : it.ans} /></div><div className="m">{it.type === 'tr' ? plain(ITEM[it.id].en) : it.type === 'pmc' ? <Ruby text={it.why} /> : <Ruby text={hintFor(it.v, COLS[g.id][it.ci])} />}</div></div><span /></div>)}
            <p className="small mute">These are now in your reviews and stay there until you get them right.</p>
          </> : <p><Ruby text="No mistakes. {完璧|かんぺき}！" /></p>}
          <div className="row"><button className="red" id="again" onClick={() => go({ run: g, mode: 'quiz' })}>Retake quiz</button><button id="tl" onClick={() => go({ lesson: g })}>Back to the lesson</button><button id="al" onClick={() => go(null)}>All lessons</button></div>
        </Card>
      </>
    );
  }
  const it = cur.it;
  const nextLabel = ok => !ok && !quiz ? "Got it, I'll try again later" : st.items.length ? 'Next' : quiz ? 'See my score' : 'Finish practice';
  const missNote = it.type === 'pmc' ? (quiz ? '' : 'It comes back in this practice.') : quiz ? 'Added to your reviews.' : 'Added to your reviews, and it comes back in this practice.';
  return (
    <>
      <Back onClick={() => go({ lesson: g })}>Back to the lesson</Back>
      {/* a fresh card per question: the typing help adds its kanji bar outside React, so it must go with the card */}
      <Card key={st.key} top={quiz ? 'place' : 'gram'} left={title} right={quiz ? `Question ${n} of ${total}` : `${st.left} left`}>
        <Question g={g} cur={cur} quiz={quiz} onDone={onDone} onNext={next} nextLabel={nextLabel} missNote={missNote} />
      </Card>
    </>
  );
}

/* after practice: write your own sentence (checked by Claude when available) */
function OwnSentence({ g, go }) {
  const [res, setRes] = useState(null); // null | 'checking' | 'error' | {v, fb, nat}
  useEffect(() => { markStudied(g); }, []);
  const claude = caps.sample;
  const check = async (typed, el) => {
    setRes('checking');
    try {
      const r = await claude.json(`You are a friendly Japanese teacher. The learner (relearning Japanese, polite-first) just studied the grammar point "${plain(g.title)}" (${plain(g.pattern)}). They wrote their own sentence: "${typed}". Check that it uses the grammar point correctly and sounds natural. Reply with JSON only: {"verdict":"correct"|"close"|"wrong","feedback":"one or two short sentences in English: what's good, the main fix","natural":"the most natural Japanese version of what they meant"}`, { modelTier: 'quick' });
      setRes({ v: ['correct', 'close', 'wrong'].includes(r.verdict) ? r.verdict : 'close', fb: r.feedback, nat: r.natural });
      el.value = '';
    } catch (err) { setRes('error'); }
  };
  return (
    <Card top="gram" left="Practice done · your own sentence" right="optional">
      <p className="prompt">Write one true sentence about you using <Ruby text={g.pattern} /></p>
      <p className="mute small">Making your own sentence is what makes grammar stick.</p>
      {claude ? <AnswerBox noSkip onAnswer={check} /> : <p className="mute">Claude checking isn't available here, so say one out loud instead.</p>}
      <div id="rev">
        {res === 'checking' && <p className="mute">Checking with Claude…</p>}
        {res === 'error' && <p className="mute">Couldn't check that one. Try again or move on.</p>}
        {res && res.v && <><div className={'verdict ' + res.v}><b>{{ correct: 'Nice!', close: 'Close', wrong: 'Not yet' }[res.v]}</b>{res.fb || ''}{res.nat ? <><br />Natural: {res.nat}</> : null}</div><p className="small mute">Try another, or move on.</p></>}
      </div>
      <div className="row"><button className="red" id="toq" onClick={() => go({ run: g, mode: 'quiz' })}>Take the quiz</button><button id="fin" onClick={() => go({ lesson: g })}>Back to the lesson</button></div>
    </Card>
  );
}

/* ================= JLPT mini mock ================= */
/* the instruction, any passage, and the sentence with the underlined part */
export function MockQuestion({ q }) {
  const parts = q.s.split(/\[\[(.+?)\]\]/);
  return (
    <>
      <p className="jins">{JINS[q.k][0]}<br /><span className="mute small">{JINS[q.k][1]}</span></p>
      {q.p && <div className="passage">{q.p}</div>}
      <p className="jq">{parts.map((x, i) => i % 2 ? <u key={i}>{x}</u> : x)}</p>
    </>
  );
}
function Mock({ lv, go }) {
  const qs = J[lv];
  const [st, setSt] = useState(() => ({ i: 0, ord: shuffle(qs[0].o.map((_, j) => j)), picked: null, score: 0, missed: [] }));
  const nextRef = useRef(null);
  useEffect(() => { window.scrollTo(0, 0); }, [st.i, st.done]);
  useEffect(() => { if (st.picked !== null) nextRef.current?.focus(); }, [st.picked]);
  const { i, ord, picked, score, missed } = st;
  const shell = (right, body) => <><Back onClick={() => go(null)}>Lessons</Back><Card top="place" left={`JLPT N${lv} mini mock`} right={right}>{body}</Card></>;
  if (st.done) return shell(`${score} / ${qs.length}`, <>
    <p className="prompt">N{lv} score: {score} / {qs.length}</p>
    <p className="mute">{score === qs.length ? 'Perfect. Try the next level up, or a full mock test.' : score >= 6 ? "Good. You're around this level; review the misses below." : 'This level is a stretch right now. Review the misses, and try the level below.'}</p>
    {missed.length > 0 && <><h3>To review</h3>{missed.map(k => { const q = qs[k]; return <div key={k} className="drow"><span /><div><div className="j">{q.o[q.a]}</div><div className="m">{q.s.replace(/\[\[|\]\]/g, '')} · {q.ex}</div></div><span /></div>; })}<p className="small mute">These are in your reviews now and stay until you get them right.</p></>}
    <div className="row"><button className="red" id="again" onClick={() => go({ mock: lv })}>Retake</button><a className="btn" href={`https://nihonez.com/jlpt-n${lv}-test`} target="_blank" rel="noopener">Full N{lv} mock tests (Nihonez) <Ext /></a><button id="al" onClick={() => go(null)}>Back</button></div>
  </>);
  const q = qs[i], ok = picked !== null && picked === q.a;
  const pickO = j => {
    if (picked !== null) return;
    const right = j === q.a;
    if (!right) { const id = 'j-' + lv + '-' + i; registerJ(id); grade(id, 1); }
    setSt({ ...st, picked: j, score: score + (right ? 1 : 0), missed: right ? missed : [...missed, i] });
  };
  const next = () => {
    if (i + 1 < qs.length) { setSt({ ...st, i: i + 1, ord: shuffle(qs[i + 1].o.map((_, j) => j)), picked: null }); return; }
    const prev = S.jScores[lv];
    S.jScores[lv] = { best: Math.max(score, prev ? prev.best : 0), last: score, date: ymd(), of: qs.length }; save();
    setSt({ ...st, done: true });
  };
  return shell(`Question ${i + 1} of ${qs.length}`, <>
    <MockQuestion q={q} />
    <div className="opts" data-done={picked !== null ? '1' : undefined}>{ord.map(j => <button key={j} data-o={j} className={picked === null ? undefined : j === q.a ? 'right' : j === picked ? 'bad' : undefined} onClick={() => pickO(j)}>{q.o[j]}</button>)}</div>
    <div id="rev">{picked !== null && <>
      <div className={'verdict ' + (ok ? 'correct' : 'wrong')}><b>{ok ? 'Correct' : 'Not quite · added to your reviews'}</b>{q.ex}<WordBreaks k={'j:' + lv + ':' + i} /></div>
      <div className="row"><button className="pri" id="nx" ref={nextRef} onClick={next}>{i + 1 < qs.length ? 'Next' : 'See my score'}</button></div>
    </>}</div>
  </>);
}

/* ================= the tab ================= */
/* screen: null (the list) | {lesson: g} | {run: g, mode} | {own: g} | {mock: lv} | {culture: c} */
let shown = 0;
export function LessonsTab({ start = null }) {
  useProgress();
  const [screen, setScreen] = useState(start);
  const [k, setK] = useState(0);
  const go = s => { setScreen(s); setK(++shown); };
  if (!screen) return <LessonList go={go} />;
  if (screen.lesson) return <GrammarLesson key={k} g={screen.lesson} go={go} />;
  if (screen.run) return <Runner key={k} g={screen.run} mode={screen.mode} go={go} />;
  if (screen.own) return <OwnSentence key={k} g={screen.own} go={go} />;
  if (screen.mock) return <Mock key={k} lv={screen.mock} go={go} />;
  if (screen.culture) return <CultureInLessons key={k} c={screen.culture} go={go} />;
  return null;
}
function CultureInLessons({ c, go }) {
  const [lesson] = useState(() => shuffled(c));
  useEffect(() => { Today.phase = 'home'; /* as before: opening one here resets Today's screen state */ seenK(...c.p, ...c.w.map(w => w[0])); }, []);
  return <><Back onClick={() => go(null)}>Lessons</Back><CultureLesson lesson={lesson} footer={() => null} /></>;
}
