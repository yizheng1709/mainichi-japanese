import { useEffect, useRef, useState } from 'react';
import { S, save, useProgress } from '../state/store';
import { ITEM, tagLabel } from '../state/items';
import { dueIds, preview, todayLog } from '../state/srs';
import { planP, pDone, loggedToday, themeToday, newIds, themeStats, grammarToday, grammarDoneToday, grammarIsReview, cultureToday, cultureDue } from '../plan/plan';
import { TAGS, TAGSORT } from '../data/phrases';
import { OB, OBFOR } from '../builders/orders';
import { BL } from '../builders/sentences';
import { J } from '../data/jlpt';
import { plain, kana } from '../lib/japanese';
import { ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { WordBreaks } from '../lib/WordBreaks';
import { seenK } from '../lib/kanjiLog';
import { say, kanaT, kanjiT, sayText, sysSpeak } from '../audio/speech';
import { judge } from '../answer/typing';
import { caps } from '../state/claude';
import { inpTot } from '../media/input';
import { Ring } from '../media/MediaTab';
import { BadgeStrip } from '../badges/Badges';
import { OrderBox, Heard } from '../phrases/PhrasesTab';
import { KanjiRow } from '../kanji/KanjiRow';
import { MockQuestion } from '../lessons/LessonsTab';
import { AnswerBox } from '../quiz/AnswerBox';
import { CultureLesson, shuffled } from '../culture/CultureLesson';
import * as X from './session';
import { WordOfDay, wordToday, wordDoneToday } from './WordOfDay';
import { SpeakDrill } from '../speaking/SpeakDrill';
import { Shadow } from '../speaking/Shadow';
import { Dictation } from '../speaking/Dictation';
import { LeechList, LeechNote, leechIds } from './Leeches';
import { Pitch } from '../pitch/Pitch';
import { KanjiReadingQuestion } from '../kanji/KanjiReading';
import { primeReadings } from '../kanji/readings';
import { show } from '../app/nav';

const STEPIC = { review: 'repeat', new: 'circle-plus', grammar: 'book-open-text', listen: 'headphones', media: 'tv', culture: 'landmark', word: 'sparkles' };
const VERDICT = { correct: 'Correct', close: 'Close', wrong: 'Not yet' };

/* the day's steps: review, new phrases, grammar, listen, real Japanese (+ culture every 3 days).
   cur "" = on the home screen (tappable); otherwise the step you're in, with "All steps" to go back */
function Steps({ cur, note, onStep }) {
  const lg = todayLog(), due = dueIds().length;
  const st = [
    ['review', 'Review', due ? due + ' due' : 'All done', !due && lg.r > 0],
    (() => { const t = themeToday(); if (!t) return ['new', 'New phrases', 'Pick a theme', false]; const i = planP(t), dn = loggedToday('p:' + t + ':' + i); return ['new', 'New phrases', TAGS[t] + ' ' + (i + 1) + (dn ? '' : pDone(t, i) ? ' · review' : ' · ' + newIds().length + ' new'), dn]; })(),
    ['grammar', 'Grammar', grammarToday() ? grammarToday().title.split(':')[0] + (grammarIsReview() ? ' · review' : '') : 'All learned', grammarDoneToday()],
    ['listen', 'Listen', 'Short dialogue', X.T.listenDone],
    ['media', 'Real Japanese', inpTot() + ' / ' + S.inp.goal + ' min', inpTot() >= S.inp.goal],
  ];
  if (S.placed) { const w = wordToday(); st.push(['word', 'Word of the day', w.w + ' · N' + w.lv, wordDoneToday()]); }
  const cu = cultureToday();
  if (cu) { const dn = loggedToday('c:' + cu.id); st.push(['culture', '+ Culture', cu.title + (!dn && S.cDone.includes(cu.id) ? ' · review' : ''), dn]); }
  const all = st.every(s => s[3]);
  useEffect(() => { if (all && !S.ax.pd[ymd()]) { S.ax.pd[ymd()] = 1; save(); } }); // a perfect day counts toward a badge
  const Tag = cur === '' ? 'button' : 'div';
  return (
    <>
      <div className="steps">{st.map(s => (
        <Tag key={s[0]} {...(Tag === 'button' ? { type: 'button', 'data-step': s[0], onClick: () => onStep(s[0]) } : {})} className={`step ${s[3] ? 'done' : ''} ${cur === s[0] ? 'now' : ''}`}>
          <b>{STEPIC[s[0]] && <i className={'ic i-' + STEPIC[s[0]]} />}{s[1].replace(/^\+ /, '')}</b><Ruby text={s[2]} />
        </Tag>
      ))}</div>
      {note && <p id="stepnote" className="note">{note}</p>}
      {cur === '' ? <p className="mute small" style={{ margin: '-8px 0 14px' }}>Tap any step to do it, in any order.</p>
        : <div className="row" style={{ margin: '-8px 0 12px' }}><button type="button" data-home="" className="small"><i className="ic i-arrow-left" />All steps</button><span className="mute small">Your answers so far are saved.</span></div>}
    </>
  );
}

/* ---------- home ---------- */
function Home({ complete }) {
  const [note, setNote] = useState('');
  if (!S.placed) return (
    <>
      <h2>Welcome back to Japanese</h2>
      <p>Start with a scored placement test (about 10 minutes): 24 phrases, from basic to harder. You type each one in Japanese and Claude grades it. Phrases you get right go to light review; the rest become your new material, most useful first.</p>
      <div className="row"><button className="pri" id="go-place" onClick={X.startPlacement}>Start placement test</button><button id="skip-place" onClick={() => { S.placed = true; save(); X.home(); }}>Skip, start from zero</button></div>
    </>
  );
  const due = dueIds().length, nl = newIds().length, th = themeToday(), fails = dueIds().filter(id => S.items[id].relearn).length;
  const g = grammarToday(), cd = cultureDue();
  const step = k => {
    if (k === 'review') { if (due || X.orderPlaces().length || X.buildKeys().length) X.startSession('rev'); else setNote('No reviews due right now. Come back later, or learn new phrases.'); }
    else if (k === 'new') { if (!th) setNote('Pick a theme below first, then tap New phrases.'); else X.startPhraseLesson(th, planP(th)); }
    else if (k === 'grammar') { if (grammarToday()) X.startGrammar(); else show('library'); }
    else if (k === 'listen') X.startListen();
    else if (k === 'media') show('media');
    else if (k === 'word') X.startWord();
    else if (k === 'culture') { const cu = cultureToday(); if (cu) X.startCulture(cu); }
  };
  return (
    <>
      {complete && <p className="note"><b>Session complete.</b> Next: {g && !grammarDoneToday() ? "today's grammar, then " : ''}the listening dialogue{cd ? ', a culture mini lesson' : ''} and 10 minutes of real Japanese.</p>}
      <h2>{due + nl ? "Today's session" : th ? <Ruby text="Done for today. お{疲|つか}れ{様|さま}でした！" /> : "Pick today's theme"}</h2>
      <Steps cur="" note={note} onStep={step} />
      <Ring onClick={() => show('media')} />
      <p className="small" style={{ margin: '0 0 6px' }}><b>Today's theme</b> <span className="mute">· new phrases come from here; reviews mix every theme</span></p>
      <div className="themes">{TAGSORT.map(t => { const s = themeStats(t); return <button key={t} data-th={t} aria-pressed={t === th} className={s.started >= s.all ? 'full' : undefined} onClick={() => { S.theme = t; S.themeDate = ymd(); save(); X.home(); }}>{TAGS[t]}<small>{s.started}/{s.all} started</small></button>; })}</div>
      {th && !nl && !loggedToday('p:' + th + ':' + planP(th)) && <p className="note">You already did {TAGS[th]} {planP(th) + 1}, so today it's a review. Tap New phrases to review it, or pick any lesson in the Lessons tab.</p>}
      {leechIds().length > 0 && <p className="note"><b><i className="ic i-flame" /> {leechIds().length} sticky card{leechIds().length > 1 ? 's' : ''}</b> keep slipping away. <button type="button" className="small" id="go-leech" onClick={X.startLeeches}>Get help with {leechIds().length > 1 ? 'them' : 'it'}</button></p>}
      {fails > 0 && <p className="note"><b>{fails} missed phrase{fails > 1 ? 's' : ''}</b> waiting. Each stays in your session until you get it right.</p>}
      <div className="row">
        <button className="pri" id="go" disabled={!(due + nl)} onClick={() => X.startSession()}>Start all: {due} reviews{th ? ' + ' + nl + ' new' : ''}</button>
        {g && !grammarDoneToday() && <button id="go-gram" onClick={X.startGrammar}>{grammarIsReview() ? 'Grammar review' : 'Grammar'}: <Ruby text={g.title.split(':')[0]} /></button>}
        {cd && <button id="go-cult" onClick={() => X.startCulture(cultureDue())}>Culture: {cd.title}</button>}
        {!wordDoneToday() && <button id="go-word" onClick={() => X.startWord()}><i className="ic i-sparkles" />Word of the day</button>}
        <button id="go-speak" onClick={X.startSpeak}><i className="ic i-mic" />Speaking drill</button>
        <button id="go-shadow" onClick={X.startShadow}><i className="ic i-audio-lines" />Shadowing</button>
        <button id="go-dict" onClick={X.startDict}><i className="ic i-keyboard" />Dictation</button>
        <button id="go-listen" onClick={X.startListen}>Listening dialogue</button>
        <button id="go-media" onClick={() => show('media')}>Real media picks</button>
        <button id="go-lessons" onClick={() => show('library')}><i className="ic i-graduation-cap" />All lessons</button>
      </div>
      <BadgeStrip />
      {!th && <p className="mute small">Pick a theme to add new phrases. You can start your reviews without one.</p>}
    </>
  );
}

/* ---------- a card in the session ---------- */
function CardFrame({ v, kind, label, children }) {
  return (
    <>
      <Steps cur={kind === 'new' ? 'new' : 'review'} />
      <div className="bar" aria-hidden="true"><i style={{ width: v.pct + '%' }} /></div>
      <div className="card"><div className={'ctop ' + kind}><span>{label}</span><span>{v.left} left</span></div><div className="cbody" id="cb">{children}</div></div>
    </>
  );
}
/* the phrase in Japanese with Play and Show readings */
function Phrase({ jp, style, pitch }) {
  const [all, setAll] = useState(false);
  return <>
    <div className={'jp' + (all ? ' allr' : '')} id="rj" style={style}><Ruby text={jp} /></div>
    <div className="row" style={{ marginTop: 4 }}><button id="rp" onClick={() => say(jp)}><i className="ic i-volume-2" />Play</button><button id="ra" onClick={() => setAll(a => !a)}>Show readings</button>{pitch && <Pitch w={jp} />}</div>
  </>;
}
const Extras = ({ it, noteRuby }) => <>
  {it.cas && <div className="cas"><span className="lab">Casual</span><Ruby text={it.cas} /></div>}
  {it.tb && <div className="cas tb"><span className="lab">Textbook</span><Ruby text={it.tb} /> <span className="mute" style={{ fontSize: 13 }}>· correct but stiffer</span></div>}
  {OBFOR[it.id] && <OrderBox place={OBFOR[it.id]} label="Build a full order" />}
  {it.note && <div className="note">{noteRuby ? <Ruby text={it.note} /> : it.note}</div>}
  <WordBreaks k={it.id} />
  <KanjiRow texts={[it.jp]} />
</>;

function Intro({ v, it }) {
  useEffect(() => { say(it.jp); seenK(it.jp, it.cas); }, []);
  return (
    <CardFrame v={v} kind="new" label="New phrase">
      <span className="tag">{TAGS[it.tag]}</span><Heard who={it.who} />
      <Phrase jp={it.jp} /><p className="en">{it.en}</p>
      <Extras it={it} />
      <p className="mute small">Hear it, repeat it out loud twice (shadowing), then test yourself right away.</p>
      <div className="row"><button className="pri" id="ok" onClick={() => X.learnNew(it.id)}>Got it, test me</button><button id="knew" onClick={() => X.knewIt(it.id)}>I already know this</button></div>
    </CardFrame>
  );
}

/* the answer, then grades (a wrong answer just comes back later) */
function Reveal({ it, res, mode }) {
  useEffect(() => { seenK(it.jp, it.cas); if (mode !== 'listen') say(it.jp); }, []);
  const sug = res ? { correct: 3, close: 2, wrong: 1 }[res.v] : 0;
  const grades = res && res.v === 'close' ? [[1, 'Again'], [2, 'Hard']] : [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']];
  return <>
    {res && <div className={'verdict ' + res.v}><b>{VERDICT[res.v]}</b>{res.you ? <>You typed: {res.you}<br /></> : null}{res.fb || ''}{res.nat ? <><br />Natural: {res.nat}</> : null}</div>}
    <Phrase jp={it.jp} style={{ marginTop: 12 }} pitch={it.tag === 'vocab'} />
    <p className="en"><Ruby text={it.en} /></p><Heard who={it.who} />
    <LeechNote id={it.id} />
    <Extras it={it} noteRuby />
    {res && res.v === 'wrong' ? <>
      <p className="small mute" style={{ marginTop: 14 }}>Say it out loud twice. It comes back later in this session until you get it right.</p>
      <div className="grades" style={{ gridTemplateColumns: '1fr' }}><button className="pri" data-g="1" onClick={() => X.grade(it.id, 1)}>Got it, show me again later</button></div>
    </> : <>
      <div className="grades" style={res && res.v === 'close' ? { gridTemplateColumns: 'repeat(2,minmax(0,1fr))' } : undefined}>{grades.map(([g, l]) => <button key={g} data-g={g} className={g === sug ? 'sug' : ''} onClick={() => X.grade(it.id, g)}>{l}<small>{preview(it.id, g)}</small></button>)}</div>
      {res && res.v === 'close' && <p className="small mute">Close isn’t right yet, so it comes back this session.</p>}
    </>}
  </>;
}

/* a typed answer: Check with exact match, else Claude, else a "close" you grade yourself */
function useTyped(it, mode, fallback) {
  const [state, setState] = useState({ phase: 'ask' }); // ask | checking | done
  const check = async typed => {
    setState({ phase: 'checking' });
    const r = await judge(it, mode, typed, () => setState({ phase: 'checking', busy: true }));
    setState({ phase: 'done', res: r || fallback(typed) });
  };
  return [state, check, res => setState({ phase: 'done', res })];
}

function Review({ v, it }) {
  const mode = v.mode, [shown, setShown] = useState(false);
  const [state, check, skip] = useTyped(it, mode, typed => ({ v: 'close', fb: 'Compare with the model answer and grade yourself honestly.', you: typed }));
  useEffect(() => { if (mode === 'listen') say(it.jp); if (mode === 'read') seenK(it.jp); }, []);
  if (mode === 'listen') return (
    <CardFrame v={v} kind="listen" label="Listen · what does it mean?">
      {it.who && <p style={{ margin: '0 0 10px' }}><Heard who={it.who} /></p>}
      <button className="play" id="pl" aria-label="Play audio" onClick={() => say(it.jp)}><i className="ic i-play" /></button>
      <p className="mute">Listen, say the meaning to yourself, then check.</p>
      <div id="rev">{shown && <Reveal it={it} res={null} mode={mode} />}</div>
      {!shown && <div className="row" id="act"><button className="pri" id="show" onClick={() => setShown(true)}>Show answer</button></div>}
    </CardFrame>
  );
  const asking = state.phase !== 'done';
  const box = asking && <AnswerBox disabled={state.phase === 'checking'} onAnswer={check} onSkip={() => skip({ v: 'wrong', fb: 'No problem. Read it, hear it, and say it out loud twice.' })} />;
  const rev = <div id="rev">{state.busy && asking && <p className="mute">Checking with Claude…</p>}{!asking && <Reveal it={it} res={state.res} mode={mode} />}</div>;
  if (mode === 'read') return <CardFrame v={v} kind="read" label="Read · type the reading"><div className="jp huge">{plain(it.jp)}</div>{box}{rev}</CardFrame>;
  return (
    <CardFrame v={v} kind="speak" label="Say it in Japanese">
      <span className="tag">{tagLabel(it)}</span><Heard who={it.who} /><p className="prompt"><Ruby text={it.en} /></p>
      <p className="mute small">Say it out loud, then type it. Polite form first.</p>{box}{rev}
    </CardFrame>
  );
}

/* a JLPT question you missed in a mini mock */
function McReview({ v, it }) {
  const q = J[it.mcq.lv][it.mcq.i], [picked, setPicked] = useState(null);
  const ok = picked === q.a;
  return (
    <CardFrame v={v} kind="place" label={'JLPT N' + it.mcq.lv + ' · review'}>
      <MockQuestion q={q} />
      <div className="opts" data-done={picked !== null ? '1' : undefined}>{v.ord.map(j => <button key={j} data-o={j} className={picked === null ? undefined : j === q.a ? 'right' : j === picked ? 'bad' : undefined} onClick={() => picked === null && setPicked(j)}>{q.o[j]}</button>)}</div>
      <div id="rev">{picked !== null && <>
        <div className={'verdict ' + (ok ? 'correct' : 'wrong')}><b>{ok ? 'Correct' : 'Not yet'}</b>{q.ex}<WordBreaks k={'j:' + it.mcq.lv + ':' + it.mcq.i} /></div>
        {ok ? <div className="grades" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}><button data-g="3" onClick={() => X.grade(it.id, 3)}>Good<small>{preview(it.id, 3)}</small></button><button data-g="4" onClick={() => X.grade(it.id, 4)}>Easy<small>{preview(it.id, 4)}</small></button></div>
          : <><p className="small mute" style={{ marginTop: 12 }}>It comes back later in this session until you get it right.</p><div className="grades" style={{ gridTemplateColumns: '1fr' }}><button className="pri" data-g="1" onClick={() => X.grade(it.id, 1)}>Got it, show me again later</button></div></>}
      </>}</div>
    </CardFrame>
  );
}

/* a kanji reading: "how is 生 read in 先生?" (a different word each time it comes up) */
function KrReview({ v, it }) {
  const reps = (S.items[it.id] || {}).reps || 0;
  const grades = ok => ok
    ? <div className="grades" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}><button data-g="3" onClick={() => X.grade(it.id, 3)}>Good<small>{preview(it.id, 3)}</small></button><button data-g="4" onClick={() => X.grade(it.id, 4)}>Easy<small>{preview(it.id, 4)}</small></button></div>
    : <><p className="small mute" style={{ marginTop: 12 }}>It comes back later in this session until you get it right.</p><div className="grades" style={{ gridTemplateColumns: '1fr' }}><button className="pri" data-g="1" onClick={() => X.grade(it.id, 1)}>Next</button></div></>;
  return <CardFrame v={v} kind="read" label="Kanji reading · review"><KanjiReadingQuestion k={it.kr} turn={reps} grades={grades} /></CardFrame>;
}

/* a full order or builder sentence: every option must be there */
function OrderCard({ v }) {
  const o = v.q.o, M = o.bk ? BL[o.bk] : OB[o.pk];
  const it = { id: '_order', tag: M.tag, jp: o.jp, en: o.en, cas: '', tb: '', ord: o.bk ? '' : M.name, bld: o.bk ? M.name : '' };
  const [state, setState] = useState({ phase: 'ask' });
  const nextRef = useRef(null);
  useEffect(() => { if (state.phase === 'done') { seenK(o.jp); say(o.jp); nextRef.current?.focus(); } }, [state.phase]);
  const done = res => setState({ phase: 'done', res });
  const check = async typed => {
    setState({ phase: 'checking' });
    const r = await judge(it, 'speak', typed, () => setState({ phase: 'checking', busy: true }));
    if (r) done(r); else setState({ phase: 'self', typed });
  };
  const skipFb = o.bk ? 'No problem. Build it one short sentence at a time.' : o.pk === 'konbini' ? 'No problem. One short reply per thing the clerk asks.' : 'No problem. Build it in your head: item first, then each change + で.';
  const res = state.res, wrong = res && res.v !== 'correct';
  return (
    <CardFrame v={v} kind="speak" label={o.bk ? 'Say this in Japanese' : 'Order this in Japanese'}>
      <span className="tag"><i className="ic i-blocks" /> {M.name}</span><p className="prompt">{o.en}</p>
      <p className="mute small">{o.pk === 'konbini' ? "You're at the register. Reply to the clerk with all of these." : o.bk ? 'Say it all out loud, then type it. Include every part.' : 'Say the whole order out loud, then type it. Include every option.'}</p>
      {(state.phase === 'ask' || state.phase === 'checking' || state.phase === 'self') && <AnswerBox disabled={state.phase !== 'ask'} onAnswer={check} onSkip={() => done({ v: 'wrong', fb: skipFb })} />}
      <div id="rev">
        {state.busy && state.phase === 'checking' && <p className="mute">Checking with Claude…</p>}
        {state.phase === 'self' && <>
          <p className="mute">Claude couldn't check this one. Compare yours with the answer:</p><p>You typed: {state.typed}</p><div className="jp"><Ruby text={o.jp} /></div>
          <div className="row"><button id="sy" onClick={() => done({ v: 'correct', fb: 'Self-marked.', you: state.typed })}>Mine has everything</button><button id="sn" onClick={() => done({ v: 'close', fb: 'Self-marked.', you: state.typed })}>I missed something</button></div>
        </>}
        {state.phase === 'done' && <>
          <div className={'verdict ' + res.v}><b>{VERDICT[res.v]}</b>{res.you ? <>You typed: {res.you}<br /></> : null}{res.fb || ''}{res.nat ? <><br />Natural: {res.nat}</> : null}</div>
          <Phrase jp={o.jp} style={{ marginTop: 12 }} />
          {wrong && <p className="small mute" style={{ marginTop: 14 }}>Say it out loud twice. This order comes back later in this session until you get it right.</p>}
          <div className="row"><button className="pri" id="nx" ref={nextRef} onClick={() => { if (wrong) X.again({ kind: 'order', o }); X.next(); }}>{wrong ? 'Got it, show me again later' : 'Next'}</button></div>
        </>}
      </div>
    </CardFrame>
  );
}

/* ---------- placement ---------- */
const PVERDICT = { correct: 'Correct · +1', close: 'Close · +½', wrong: 'Not yet · 0' };
function Placement({ v }) {
  const it = ITEM[v.id], read = it.tag === 'sign', total = X.T.qTotal;
  const [state, setState] = useState({ phase: 'ask' });
  const nextRef = useRef(null);
  useEffect(() => { if (state.phase === 'done') nextRef.current?.focus(); }, [state.phase]);
  const finish = res => { X.placeScore(it.id, res.v); seenK(it.jp, it.cas); setState({ phase: 'done', res, last: !X.T.place.P.length }); };
  const check = async typed => {
    setState({ phase: 'checking' });
    const r = await judge(it, read ? 'read' : 'speak', typed, () => setState({ phase: 'checking', busy: true }));
    if (r) finish(r); else setState({ phase: 'self', typed });
  };
  const res = state.res;
  return (
    <>
      <h2>Placement test</h2>
      <p className="mute small">Type your answer. Correct = 1 point, close = ½, wrong or skipped = 0. Romaji is fine.</p>
      <div className="bar"><i style={{ width: Math.round((v.n - 1) / total * 100) + '%' }} /></div>
      <div className="card"><div className={'ctop ' + (read ? 'read' : 'place')}><span>{read ? 'Type the reading of this sign' : 'Say it in Japanese (polite)'}</span><span>{v.n} / {total}</span></div><div className="cbody">
        {read ? <div className="jp huge">{plain(it.jp)}</div> : <><span className="tag">{TAGS[it.tag]}</span><Heard who={it.who} /><p className="prompt">{it.en}</p></>}
        {state.phase !== 'done' && <AnswerBox disabled={state.phase !== 'ask'} onAnswer={check} onSkip={() => finish({ v: 'wrong', fb: 'Skipped. It goes into your review pile.' })} />}
        <div id="rev">
          {state.busy && state.phase === 'checking' && <p className="mute">Checking with Claude…</p>}
          {state.phase === 'self' && <>
            <p className="mute">Claude couldn't check this one. Compare yours with the answer:</p><p>You typed: {state.typed}</p><div className="jp"><Ruby text={it.jp} /></div>
            <div className="row"><button id="sy" onClick={() => finish({ v: 'correct', fb: 'Self-marked.', you: state.typed })}>Mine means the same</button><button id="sp" onClick={() => finish({ v: 'close', fb: 'Self-marked.', you: state.typed })}>Partly</button><button id="sn" onClick={() => finish({ v: 'wrong', fb: 'Self-marked.', you: state.typed })}>Mine was wrong</button></div>
          </>}
          {state.phase === 'done' && <>
            <div className={'verdict ' + res.v}><b>{PVERDICT[res.v]}</b>{res.you ? <>You typed: {res.you}<br /></> : null}{res.fb || ''}{res.nat ? <><br />Natural: {res.nat}</> : null}</div>
            <div className="jp" id="rj" style={{ marginTop: 12 }}><Ruby text={it.jp} /></div><p className="en">{it.en}</p>
            <div className="row"><button id="rp" onClick={() => say(it.jp)}><i className="ic i-volume-2" />Play</button><button className="pri" id="nx" ref={nextRef} onClick={X.placeNext}>{state.last ? 'See my score' : 'Next'}</button></div>
          </>}
        </div>
      </div></div>
    </>
  );
}
const LEVELS = { 1: 'Basic', 2: 'Everyday', 3: 'Harder' };
function Placed({ v }) {
  const { tot, of, score, seen, strong } = v, pct = Math.round(tot / of * 100);
  return (
    <>
      <h2>Your score: {tot} / {of} ({pct}%)</h2>
      {[1, 2, 3].map(l => <div key={l} className="set"><span>{LEVELS[l]} phrases</span><b>{score[l]} / {seen[l]}</b></div>)}
      <p className="small mute">Correct answers come back for review in 3–10 days. Everything you missed or got close is in today’s review pile, and each one keeps coming back until you get it right.</p>
      {strong.length ? <>
        <p>You scored 7/8 or more on {strong.map(l => LEVELS[l].toLowerCase()).join(' and ')} phrases. Mark the untested phrases at {strong.length > 1 ? 'those levels' : 'that level'} as probably known? They'll come up for review within 3 days to confirm.</p>
        <div className="row"><button className="pri" id="yes" onClick={() => X.placementDone(true, strong)}>Yes, mark them</button><button id="no" onClick={() => X.placementDone(false)}>No, teach them as new</button></div>
      </> : <div className="row"><button className="pri" id="no" onClick={() => X.placementDone(false)}>Go to today’s session</button></div>}
    </>
  );
}

/* ---------- listening ---------- */
async function playDialogue(d) {
  const both = S.va.startsWith('claude:') && S.vb.startsWith('claude:');
  if (both && caps.tts) { try { await caps.tts.speak(d.lines.map(l => ({ text: kanaT(sayText(l[1])), voice: (l[0] === 'A' ? S.va : S.vb).slice(7), language: 'ja' })), { rate: S.rate }); return; } catch (e) {} }
  try { speechSynthesis.cancel(); } catch (e) {}
  for (const l of d.lines) {
    const vid = l[0] === 'A' ? S.va : S.vb;
    if (vid.startsWith('claude:') && caps.tts) { try { await caps.tts.speak(kanaT(sayText(l[1])), { language: 'ja', rate: S.rate, voice: vid.slice(7) }); continue; } catch (e) {} }
    await sysSpeak(kanjiT(sayText(l[1])), vid.startsWith('sys:') ? vid.slice(4) : '', vid.startsWith('sys:') ? 0 : (l[0] === 'A' ? 1.2 : 0.9));
  }
}
function Dialogue({ d }) {
  const [answers, setAnswers] = useState({});
  const [tx, setTx] = useState(false);
  const logged = useRef(false);
  const logTx = () => { if (!logged.current) { logged.current = true; seenK(...d.lines.map(l => l[1])); } };
  const answer = (i, j) => {
    if (answers[i] != null) return;
    const a = { ...answers, [i]: j }; setAnswers(a);
    if (Object.keys(a).length === d.qs.length) { X.listened(); setTx(true); logTx(); }
  };
  return (
    <>
      <p className="prompt">{d.title}</p>
      <div className="row"><button className="play" id="lp" aria-label="Play dialogue" onClick={() => playDialogue(d)}><i className="ic i-play" /></button><span className="mute small">Play it two or three times before reading. Answer the questions by ear.</span></div>
      {d.qs.map((q, i) => (
        <div key={i} className="q"><p>{q.q}</p><div className="opts" data-done={answers[i] != null ? '1' : undefined}>
          {q.o.map((o, j) => <button key={j} data-q={i} data-o={j} className={answers[i] == null ? undefined : j === q.a ? 'right' : j === answers[i] ? 'bad' : undefined} onClick={() => answer(i, j)}>{o}</button>)}
        </div></div>
      ))}
      <div className="row"><button id="tr" onClick={() => { setTx(t => !t); logTx(); }}>Show transcript</button><button id="another" onClick={X.startListen}>Another dialogue</button></div>
      <div id="tx" className={tx ? '' : 'hidden'}>{d.lines.map((l, i) => <div key={i} className={'line ' + l[0]}><span className="who">{l[0]}</span><div><div className="t"><Ruby text={l[1]} /></div><div className="e">{l[2] || ''}</div></div></div>)}</div>
    </>
  );
}
function Listen({ v }) {
  return (
    <>
      <Steps cur="listen" />
      <div className="card"><div className="ctop listen"><span>Listening</span><span>listen first, read later</span></div><div className="cbody" id="lb">
        {v.d ? <Dialogue d={v.d} /> : <p className="mute">{caps.sample ? 'Claude is writing a dialogue at your level…' : 'Loading a dialogue…'}</p>}
      </div></div>
    </>
  );
}

/* ---------- today's culture lesson ---------- */
function CultureToday({ c }) {
  const [lesson] = useState(() => shuffled(c));
  useEffect(() => { seenK(...c.p, ...c.w.map(w => w[0])); }, []);
  return <><Steps cur="culture" /><CultureLesson lesson={lesson} footer={answered => answered ? <div className="row"><button className="pri" id="cb" onClick={() => X.home()}>Done</button></div> : null} /></>;
}

/* ---------- the tab ---------- */
export function TodayTab() {
  useProgress(); X.useToday();
  useEffect(() => { primeReadings().then(ok => { if (ok) X.addKanjiReadings(); }); }, []); // add today's kanji readings to reviews
  const v = X.T.view;
  if (v.type === 'card') {
    const it = v.q.id && ITEM[v.q.id];
    if (v.mode === 'order') return <OrderCard key={v.key} v={v} />;
    if (v.mode === 'intro') return <Intro key={v.key} v={v} it={it} />;
    if (v.mode === 'mc') return <McReview key={v.key} v={v} it={it} />;
    if (v.mode === 'kr') return <KrReview key={v.key} v={v} it={it} />;
    return <Review key={v.key} v={v} it={it} />;
  }
  if (v.type === 'placement') return <Placement key={v.key} v={v} />;
  if (v.type === 'placed') return <Placed key={v.key} v={v} />;
  if (v.type === 'listen') return <Listen key={v.key} v={v} />;
  if (v.type === 'culture') return <CultureToday key={v.key} c={v.c} />;
  if (v.type === 'shadow') return <Shadow key={v.key} steps={<Steps cur="shadow" />} onHome={() => X.home()} />;
  if (v.type === 'dict') return <Dictation key={v.key} steps={<Steps cur="dict" />} onHome={() => X.home()} />;
  if (v.type === 'leech') return <LeechList key={v.key} steps={<Steps cur="leech" />} onHome={() => X.home()} />;
  if (v.type === 'speak') return <SpeakDrill key={v.key} steps={<Steps cur="speak" />} onHome={() => X.home()} />;
  if (v.type === 'word') return <WordOfDay key={v.key} fresh={v.another} steps={<Steps cur="word" />} onHome={() => X.home()} />;
  return <Home key={v.key} complete={v.complete} />;
}
