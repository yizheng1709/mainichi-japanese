import { useEffect, useState } from 'react';
import { S, save } from '../state/store';
import { ITEM, isPhrase } from '../state/items';
import { D } from '../data/phrases';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { MicButton } from './MicButton';
import { canListen, judgeSpoken } from './listen';

/* Speaking drill: 8 phrases. "Repeat after me" shows and plays the Japanese; "From memory" shows only the English.
   You say it, see what was heard, and get a verdict (Claude explains when it's here). S.spk = {date: phrases said} */
const N = 8;
export function pickPhrases() {
  const mine = Object.keys(S.items).filter(id => ITEM[id] && isPhrase(id) && ITEM[id].tag !== 'vocab' && !/\{|\}/.test(ITEM[id].en));
  const pool = mine.length >= N ? mine : [...mine, ...D.map(d => d[0]).filter(id => !mine.includes(id) && ITEM[id] && ITEM[id].lvl === 1)];
  return shuffle(pool.slice()).slice(0, N);
}
const VERDICT = { correct: 'Correct', close: 'Close', wrong: 'Not yet' };

function Card({ it, mode, onNext, n, of }) {
  const [heard, setHeard] = useState(''), [busy, setBusy] = useState(false), [res, setRes] = useState(null), [tries, setTries] = useState(0);
  const show = mode === 'repeat' || res;
  useEffect(() => { if (mode === 'repeat') say(it.jp); seenK(it.jp); }, [it.id]);
  const onText = async (t, final, alts) => {
    setHeard(t); if (!final) return;
    setBusy(true); const r = await judgeSpoken(it, t, alts); setBusy(false);
    setRes(r); setTries(x => x + 1);
    S.spk[ymd()] = (S.spk[ymd()] || 0) + 1; save();
    if (r.v !== 'correct') say(it.jp);
  };
  return (
    <div className="card"><div className="ctop speak"><span>Speaking · {mode === 'repeat' ? 'repeat after me' : 'from memory'}</span><span>{n} of {of}</span></div><div className="cbody" id="spk">
      <p className="en" style={{ marginTop: 0 }}>{it.en}</p>
      {show && <div className="jp" lang="ja" id="spjp"><Ruby text={it.jp} /></div>}
      <div className="row">
        {show && <button id="spplay" onClick={() => say(it.jp)}><i className="ic i-volume-2" />Play</button>}
        <MicButton id="spmic" className="pri" label={res ? 'Try again' : mode === 'repeat' ? 'Say it after me' : 'Say it in Japanese'} onText={(t, f, a) => { if (!f) setRes(null); onText(t, f, a); }} />
      </div>
      {heard && <p className="small" id="spheard"><span className="mute">Heard:</span> <span lang="ja">{heard}</span>{busy ? ' · checking…' : ''}</p>}
      {res && <div className={'verdict ' + res.v} id="spres"><b>{VERDICT[res.v]}</b>{res.fb}</div>}
      {res && <div className="row" style={{ marginTop: 10 }}><button className={res.v === 'correct' ? 'pri' : ''} id="spnext" onClick={() => onNext(res.v === 'correct' && tries === 1)}>{n < of ? 'Next' : 'Finish'}</button></div>}
      {!res && <div className="row"><button id="spskip" className="small" onClick={() => onNext(false)}>Skip</button></div>}
    </div></div>
  );
}

export function SpeakDrill({ steps, onHome }) {
  const [mode, setMode] = useState(null), [ids, setIds] = useState(() => pickPhrases()), [i, setI] = useState(0), [right, setRight] = useState(0), [done, setDone] = useState(false);
  if (!canListen()) return <>{steps}<div className="card"><div className="cbody"><p className="prompt">Speaking drill</p>
    <p>This browser can't turn speech into text, so the drill can't hear you. It works in Chrome, Edge and Safari; inside Claude it depends on the app allowing the microphone.</p>
    <div className="row"><button className="pri" onClick={onHome}>Back</button></div></div></div></>;
  if (!mode) return <>{steps}<div className="card"><div className="ctop speak"><span>Speaking drill</span><span>{N} phrases</span></div><div className="cbody" id="spstart">
    <p>Say phrases out loud; the app listens and tells you how it went. Speaking is what turns phrases you recognise into phrases you can use.</p>
    <div className="row"><button className="pri" id="sprepeat" onClick={() => setMode('repeat')}>Repeat after me</button><button id="spmemory" onClick={() => setMode('memory')}>From memory</button></div>
    <p className="mute small">Repeat after me: hear it, then say it. From memory: see the English, say the Japanese. Your browser may ask to use the microphone.</p>
  </div></div></>;
  if (done) return <>{steps}<div className="card"><div className="ctop speak"><span>Speaking drill</span><span>done</span></div><div className="cbody" id="spdone">
    <p className="prompt">{right} / {ids.length} right first time</p>
    <div className="row"><button className="pri" id="spagain" onClick={() => { setIds(pickPhrases()); setI(0); setRight(0); setDone(false); }}>Another round</button><button onClick={() => setMode(mode === 'repeat' ? 'memory' : 'repeat')}>Switch to {mode === 'repeat' ? 'from memory' : 'repeat after me'}</button><button id="sphome" onClick={onHome}>Done</button></div>
  </div></div></>;
  const next = ok => { if (ok) setRight(r => r + 1); if (i + 1 < ids.length) setI(i + 1); else setDone(true); };
  return <>{steps}<Card key={ids[i] + mode} it={ITEM[ids[i]]} mode={mode} n={i + 1} of={ids.length} onNext={next} /></>;
}
