import { useEffect, useState } from 'react';
import { S, save, vAdd } from '../state/store';
import { registerWD } from '../state/items';
import { WD } from '../data/wordOfDay';
import { plain, kana } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { seenK } from '../lib/kanjiLog';
import { say } from '../audio/speech';
import { logLesson, loggedToday } from '../plan/plan';
import { KanjiWriter } from '../kanji/KanjiWriter';
import { Pitch } from '../pitch/Pitch';

/* Word of the day: one N3–N1 word a day, picked at random from the ones you haven't done yet.
   S.wd = {date, id, done: {id: quiz score}} */
const byId = id => WD.find(w => w.id === id);
function pick(except) {
  const fresh = WD.filter(w => !(w.id in S.wd.done) && w.id !== except);
  const pool = fresh.length ? fresh : WD.filter(w => w.id !== except);
  return pool[Math.floor(Math.random() * pool.length)];
}
/* today's word (picked and saved the first time it's asked for each day) */
export function wordToday() {
  if (S.wd.date !== ymd() || !byId(S.wd.id)) { S.wd.date = ymd(); S.wd.id = pick().id; save(); }
  return byId(S.wd.id);
}
export const wordDoneToday = () => loggedToday('w:' + S.wd.id);
/* swap today's word for another one */
function another() { S.wd.id = pick(S.wd.id).id; S.wd.date = ymd(); save(); }

const hanzi = s => [...new Set(plain(s).match(/\p{Script=Han}/gu) || [])];
const inner = s => (s.match(/<([^<>]+)>/) || [, ''])[1];
const noMarks = s => s.replace(/[<>]/g, '');

/* an example sentence with the word in bold */
function Ex({ s }) {
  return <>{s.split(/(<[^<>]+>)/).map((p, i) => p.startsWith('<') ? <b key={i} className="wdhl"><Ruby text={p.slice(1, -1)} /></b> : <Ruby key={i} text={p} />)}</>;
}

/* the quiz: meaning, reading (kanji words only), and filling the word into two of its sentences */
function makeQuiz(w) {
  const others = shuffle(WD.filter(x => x.id !== w.id));
  const opts = (right, wrong) => { const o = shuffle([right, ...wrong.filter((x, i, a) => x !== right && a.indexOf(x) === i).slice(0, 3)]); return { o, a: o.indexOf(right) }; };
  const q = [{ t: 'mean', p: <>What does <b lang="ja"><Ruby text={w.w} /></b> mean?</>, ...opts(w.en, others.map(x => x.en)) }];
  if (hanzi(w.w).length) q.push({ t: 'read', p: <>How do you read <b lang="ja">{plain(w.w)}</b>?</>, ...opts(kana(w.w), others.map(x => kana(x.w))) });
  shuffle(w.ex.map((_, i) => i)).slice(0, 2).forEach(i => {
    const [s, en] = w.ex[i], ans = plain(inner(s));
    q.push({ t: 'fill', p: <>Fill in the blank: <span lang="ja">{s.split(/(<[^<>]+>)/).map((p, j) => p.startsWith('<') ? <b key={j}>＿＿＿</b> : <Ruby key={j} text={p} />)}</span><br /><span className="mute small">{en}</span></>,
      ex: s, ...opts(ans, others.map(x => plain(inner(x.ex[0][0])))) });
  });
  return q.map(x => x.t === 'read' || x.t === 'fill' ? { ...x, ja: true } : x);
}

function Quiz({ w, onDone }) {
  const [qs] = useState(() => makeQuiz(w));
  const [i, setI] = useState(0), [picked, setPicked] = useState(null), [right, setRight] = useState(0);
  const q = qs[i];
  const choose = j => { if (picked !== null) return; setPicked(j); if (j === q.a) setRight(r => r + 1); if (q.ex) say(noMarks(q.ex)); };
  const next = () => { if (i + 1 < qs.length) { setI(i + 1); setPicked(null); } else onDone(right, qs.length); };
  return (
    <div className="q" id="wdq">
      <p className="mute small">Question {i + 1} of {qs.length}</p>
      <p>{q.p}</p>
      <div className="opts" data-done={picked !== null ? '1' : undefined}>
        {q.o.map((o, j) => <button key={j} data-o={j} lang={q.ja ? 'ja' : undefined} className={picked === null ? undefined : j === q.a ? 'right' : j === picked ? 'bad' : undefined} onClick={() => choose(j)}>{o}</button>)}
      </div>
      {picked !== null && <>
        <div className={'verdict ' + (picked === q.a ? 'correct' : 'wrong')}><b>{picked === q.a ? 'Correct' : 'Not quite'}</b>{q.ex && <span lang="ja"><Ruby text={noMarks(q.ex)} /></span>}</div>
        <div className="row"><button className="pri" id="wdnext" onClick={next}>{i + 1 < qs.length ? 'Next' : 'See results'}</button></div>
      </>}
    </div>
  );
}

export function WordOfDay({ steps, onHome, fresh }) {
  const [w, setW] = useState(() => { if (fresh) another(); return wordToday(); });
  const ks = hanzi(w.w);
  const [k, setK] = useState(ks[0]);
  const [stage, setStage] = useState('learn'); // learn → quiz → result
  const [score, setScore] = useState(null);
  const id = 'wd:' + w.id;
  useEffect(() => { seenK(w.w, ...w.ex.map(e => noMarks(e[0]))); say(w.w); }, [w.id]);
  const finish = (r, n) => {
    setScore([r, n]); setStage('result');
    S.wd.done[w.id] = r / n; logLesson('w:' + w.id);
    if (r < n) { registerWD(id); vAdd(id, true); } // missed something: it goes into your reviews
    save();
  };
  const swap = () => { another(); const nw = wordToday(); setW(nw); setK(hanzi(nw.w)[0]); setStage('learn'); setScore(null); };
  const inR = !!S.items[id];
  return (
    <>
      {steps}
      <div className="card"><div className="ctop word"><span>Word of the day</span><span>N{w.lv}</span></div><div className="cbody" id="wd">
        {stage !== 'quiz' && <>{/* hidden during the quiz, so it doesn't give the answers away */}
          <div className="jp" id="wdw" lang="ja"><Ruby text={w.w} /></div>
          <div className="row" style={{ marginTop: 4 }}><button id="wdplay" onClick={() => say(w.w)}><i className="ic i-volume-2" />Play</button><Pitch w={w.w} />{ks.length > 0 && <span className="mute small">Tap the word to see its reading.</span>}</div>
          <p className="en">{w.en}</p>
          {w.n && <div className="note">{w.n}</div>}
        </>}

        {stage === 'learn' && <>
          {ks.length > 0 && <>
            <h3><i className="ic i-brush" />How to write it</h3>
            {ks.length > 1 && <div className="row" role="group" aria-label="Kanji">{ks.map(c => <button key={c} className="kb" lang="ja" aria-pressed={c === k} onClick={() => setK(c)}>{c}</button>)}</div>}
            <KanjiWriter key={k} ch={k} />
          </>}
          {w.o && <><h3><i className="ic i-landmark" />Where it comes from</h3><p id="wdo">{w.o}</p></>}
          <h3><i className="ic i-message-square-quote" />How to use it</h3>
          {w.ex.map(([s, en], i) => (
            <div key={i} className="drow wdex"><button data-wx={i} aria-label="Play" onClick={() => say(noMarks(s))}><i className="ic i-volume-2" /></button>
              <div><div className="j" lang="ja"><Ex s={s} /></div><div className="m">{en}</div></div><span /></div>
          ))}
          <div className="row" style={{ marginTop: 12 }}><button className="pri" id="wdquiz" onClick={() => setStage('quiz')}>Quiz me</button><button id="wdother" onClick={swap}><i className="ic i-dices" />Another word</button></div>
        </>}

        {stage === 'quiz' && <Quiz key={w.id} w={w} onDone={finish} />}

        {stage === 'result' && <div id="wdres">
          <p className="prompt">{score[0]} / {score[1]}{score[0] === score[1] ? <> · <Ruby text="{完璧|かんぺき}！" /></> : ''}</p>
          <p className="mute small">{score[0] < score[1] ? "It's in your reviews now, so you'll see it again soon." : 'Add it to your reviews to keep it fresh.'}</p>
          <div className="row">
            <button id="wdadd" disabled={inR} onClick={() => { registerWD(id); vAdd(id, true); save(); }}>{inR ? 'In reviews ✓' : '+ Add to reviews'}</button>
            <button id="wdagain" onClick={() => setStage('learn')}>See it again</button>
            <button id="wdother2" onClick={swap}><i className="ic i-dices" />Another word</button>
            <button className="pri" id="wddone" onClick={onHome}>Done</button>
          </div>
        </div>}
      </div></div>
    </>
  );
}
