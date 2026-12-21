import { useEffect, useRef, useState } from 'react';
import { S, save } from '../state/store';
import { ITEM } from '../state/items';
import { ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { pickPhrases } from './SpeakDrill';
import { canRecord, openMic, playUrl } from './record';

/* Shadowing: hear a phrase and speak along with it (or right after), copying the rhythm and melody, not just the words.
   With a microphone it records you, then plays the model and you back to back so you can hear the difference.
   S.shd = {date: phrases shadowed} */
const N = 8, SLOW = 0.7;

function Card({ it, mic, slow, n, of, onNext }) {
  const [phase, setPhase] = useState('ready'), [url, setUrl] = useState(null), [reps, setReps] = useState(0);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; seenK(it.jp); say(it.jp, { voice: 'a', rate: slow ? SLOW : undefined }); return () => { alive.current = false; }; }, [it.id]);
  const rate = slow ? SLOW : undefined;
  const count = () => { S.shd[ymd()] = (S.shd[ymd()] || 0) + 1; save(); };
  /* play the model and record you at the same time; stop a moment after the model ends */
  const shadow = async () => {
    setUrl(null);
    if (mic) { mic.start(); setPhase('rec'); } else setPhase('along');
    await say(it.jp, { voice: 'a', rate });
    if (!alive.current) return;
    if (!mic) { setReps(r => r + 1); setPhase('ready'); count(); return; }
    await new Promise(r => setTimeout(r, 1200));
    if (!alive.current || !mic.recording()) return;
    finish();
  };
  const finish = async () => { const u = await mic.stop(); if (!alive.current) return; setUrl(u); setReps(r => r + 1); count(); compare(u); };
  const compare = async u => { setPhase('cmp'); await say(it.jp, { voice: 'a', rate }); if (!alive.current) return; await new Promise(r => setTimeout(r, 250)); await playUrl(u); if (alive.current) setPhase('ready'); };
  return (
    <div className="card"><div className="ctop shadow"><span>Shadowing{slow ? ' · slow' : ''}</span><span>{n} of {of}</span></div><div className="cbody" id="shd">
      <div className="jp" lang="ja" id="shjp"><Ruby text={it.jp} /></div>
      <p className="en">{it.en}</p>
      <div className="row">
        {phase === 'rec' ? <button className="pri on" id="shstop" onClick={finish}><i className="ic i-circle-stop" />Recording… tap to stop</button>
          : <button className="pri" id="shgo" disabled={phase !== 'ready'} onClick={shadow}><i className="ic i-audio-lines" />{phase === 'along' ? 'Speak along…' : reps ? 'Shadow again' : 'Shadow it'}</button>}
        <button id="shplay" disabled={phase === 'rec'} onClick={() => say(it.jp, { voice: 'a', rate })}><i className="ic i-volume-2" />Hear it</button>
        {url && <button id="shcmp" disabled={phase !== 'ready'} onClick={() => compare(url)}><i className="ic i-repeat" />Model, then me</button>}
        {url && <button id="shme" disabled={phase !== 'ready'} onClick={() => playUrl(url)}><i className="ic i-play" />Just me</button>}
      </div>
      <p className="mute small">{phase === 'cmp' ? 'Listening: the model, then you. Where does your rhythm or pitch differ?' : mic ? 'Tap Shadow it and speak along with the voice, a split second behind. Headphones keep the voice out of your recording.' : 'Tap Shadow it and say it along with the voice, a split second behind. Do it 2–3 times.'}</p>
      {reps > 0 && <p className="small" id="shreps">Shadowed {reps}× · 2–3 times per phrase is the sweet spot.</p>}
      <div className="row" style={{ marginTop: 10 }}><button className={reps >= 2 ? 'pri' : ''} id="shnext" disabled={phase === 'rec'} onClick={onNext}>{n < of ? 'Next phrase' : 'Finish'}</button></div>
    </div></div>
  );
}

export function Shadow({ steps, onHome }) {
  const [ids, setIds] = useState(() => pickPhrases()), [i, setI] = useState(0), [done, setDone] = useState(false);
  const [mode, setMode] = useState(null), [mic, setMic] = useState(null), [err, setErr] = useState(''), [slow, setSlow] = useState(false);
  useEffect(() => () => mic && mic.close(), [mic]);
  const start = async withMic => {
    setErr('');
    if (withMic) { try { setMic(await openMic()); } catch (e) { setErr("Couldn't use the microphone (it may be blocked for this page). You can still shadow without recording."); return; } }
    setMode(withMic ? 'rec' : 'along');
  };
  if (!mode) return <>{steps}<div className="card"><div className="ctop shadow"><span>Shadowing</span><span>{N} phrases</span></div><div className="cbody" id="shstart">
    <p>Shadowing: you speak <i>along with</i> a native voice, copying its rhythm, speed and pitch. It's the fastest way to sound natural and to catch fast speech in shows.</p>
    <div className="row">
      {canRecord() && <button className="pri" id="shrec" onClick={() => start(true)}><i className="ic i-mic" />Shadow and record me</button>}
      <button className={canRecord() ? '' : 'pri'} id="shalong" onClick={() => start(false)}>Shadow without recording</button>
    </div>
    <label className="small"><input type="checkbox" id="shslow" checked={slow} onChange={e => setSlow(e.target.checked)} /> Start slower</label>
    {err && <p className="note small" role="alert">{err}</p>}
    <p className="mute small">Recording: after each try you hear the model, then yourself. Nothing is saved or sent anywhere.</p>
  </div></div></>;
  if (done) return <>{steps}<div className="card"><div className="ctop shadow"><span>Shadowing</span><span>done</span></div><div className="cbody" id="shdone">
    <p className="prompt">{ids.length} phrases shadowed</p>
    <div className="row"><button className="pri" id="shagain" onClick={() => { setIds(pickPhrases()); setI(0); setDone(false); }}>Another round</button><button id="shhome" onClick={onHome}>Done</button></div>
  </div></div></>;
  return <>{steps}
    <div className="row" style={{ margin: '0 0 8px' }}><label className="small"><input type="checkbox" id="shslow2" checked={slow} onChange={e => setSlow(e.target.checked)} /> Slower</label></div>
    <Card key={ids[i] + slow} it={ITEM[ids[i]]} mic={mode === 'rec' ? mic : null} slow={slow} n={i + 1} of={ids.length} onNext={() => { if (i + 1 < ids.length) setI(i + 1); else setDone(true); }} />
  </>;
}
