import { useEffect, useRef, useState } from 'react';
import { strokes, RMO } from './strokes';
import { Grid, TracePad } from './TracePad';

/* How to write one kanji: animated stroke order, numbered strokes, or trace it yourself. */
export function KanjiWriter({ ch }) {
  const [data, setData] = useState(undefined); // undefined = loading, null = no data
  useEffect(() => {
    let live = true;
    setData(undefined);
    strokes(ch).then(d => { if (live) setData(d || null); });
    return () => { live = false; };
  }, [ch]);
  if (data === undefined) return <p className="mute small">Loading strokes…</p>;
  if (!data) return <p className="mute small">No stroke data for {ch} (or it couldn’t load). Try again in a moment.</p>;
  return <StrokeViewer ch={ch} paths={data[0]} nums={data[1]} />;
}

const MODES = [['anim', 'Animate'], ['num', 'Numbered'], ['trace', 'Trace']];

function StrokeViewer({ ch, paths, nums }) {
  const [mode, setMode] = useState('anim');
  const [nonce, setNonce] = useState(0); // tapping a mode again restarts it
  const n = paths.length;
  const View = { anim: Animate, num: Numbered, trace: Trace }[mode];
  return (
    <div className="kw">
      <div className="kwtop"><b className="kch" lang="ja">{ch}</b><span className="mute small">{n} stroke{n > 1 ? 's' : ''}</span></div>
      <div className="kseg" role="group" aria-label="How to show it">
        {MODES.map(([m, t]) => <button key={m} data-m={m} aria-pressed={mode === m} onClick={() => { setMode(m); setNonce(x => x + 1); }}>{t}</button>)}
      </div>
      <View key={mode + nonce} ch={ch} paths={paths} nums={nums} />
      <p className="mute small">Stroke data: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> by Ulrich Apel, CC BY-SA 3.0.</p>
    </div>
  );
}

/* the parts under the box: a live message and a row of buttons */
const Below = ({ msg, children }) => (
  <>
    <p className="kmsg small" aria-live="polite">{msg}</p>
    <div className="row kact">{children}</div>
  </>
);

function Animate({ ch, paths }) {
  const svg = useRef(null);
  const [msg, setMsg] = useState('');
  const [run, setRun] = useState({ n: 0, speed: 1 });
  useEffect(() => {
    const ps = [...svg.current.querySelectorAll('.ks')];
    let timer = 0, i = 0;
    ps.forEach(p => { const L = p.getTotalLength(); p.style.transition = 'none'; p.style.strokeDasharray = L; p.style.strokeDashoffset = RMO ? 0 : L; });
    if (RMO) { setMsg('Animation is off because your device asks for reduced motion. Use Numbered to see the order.'); return; }
    const step = () => {
      if (i >= ps.length) { setMsg('Done. Now try Trace.'); return; }
      const p = ps[i], L = p.getTotalLength(), dur = Math.max(300, L * 12) * run.speed;
      p.getBoundingClientRect();
      p.style.transition = `stroke-dashoffset ${dur}ms linear`; p.style.strokeDashoffset = 0;
      setMsg(`Stroke ${i + 1} of ${ps.length}`);
      i++; timer = setTimeout(step, dur + 200 * run.speed);
    };
    timer = setTimeout(step, 300);
    return () => clearTimeout(timer);
  }, [run]);
  return (
    <>
      <svg ref={svg} className="ksvg" viewBox="0 0 109 109" role="img" aria-label={`${ch}, stroke order`}>
        <Grid />
        {paths.map((d, k) => <path key={'g' + k} d={d} className="kg2" />)}
        {paths.map((d, k) => <path key={'s' + k} d={d} className="ks" />)}
      </svg>
      <Below msg={msg}>
        <button className="kre" onClick={() => setRun(r => ({ n: r.n + 1, speed: 1 }))}>Replay</button>
        <button className="kslow" onClick={() => setRun(r => ({ n: r.n + 1, speed: 2.2 }))}>Slower</button>
      </Below>
    </>
  );
}

function Numbered({ ch, paths, nums }) {
  return (
    <>
      <svg className="ksvg" viewBox="0 0 109 109" role="img" aria-label={`${ch}, stroke order`}>
        <Grid />
        {paths.map((d, k) => <path key={k} d={d} className="ks" />)}
        {nums.map((p, k) => <text key={k} x={p[0]} y={p[1]} className="kn">{k + 1}</text>)}
      </svg>
      <Below msg="Each number sits where that stroke starts." />
    </>
  );
}

function Trace({ ch, paths }) {
  const n = paths.length, pad = useRef(null);
  const [round, setRound] = useState(0); // Start over
  const [guide, setGuide] = useState(true);
  const [miss, setMiss] = useState(0);
  const [msg, setMsg] = useState(`Draw stroke 1 of ${n} with your finger, mouse or trackpad.`);
  const onStroke = r => {
    if (r.ok) {
      if (r.next < n) setMsg(`Good. Now stroke ${r.next + 1} of ${n}.`);
      else setMsg(miss ? `Done, with ${miss} retr${miss > 1 ? 'ies' : 'y'}. Hide the guide and try it from memory.` : 'Perfect: right order and direction. Hide the guide and try from memory.');
    } else {
      setMiss(m => m + 1);
      setMsg(r.reversed ? 'Right stroke, wrong direction. Strokes run top to bottom and left to right.' : `That isn’t stroke ${r.index + 1}. The red dot shows where it starts.`);
    }
  };
  const restart = () => { setRound(x => x + 1); setGuide(true); setMiss(0); setMsg(`Draw stroke 1 of ${n} with your finger, mouse or trackpad.`); };
  return (
    <>
      <TracePad key={round} ref={pad} paths={paths} guide={guide} label={`${ch}, stroke order`} onStroke={onStroke} />
      <Below msg={msg}>
        <button className="khb" onClick={() => pad.current && pad.current.hint()}>Show next stroke</button>
        <button className="kgd" aria-pressed={!guide} onClick={() => setGuide(g => !g)}>Hide guide</button>
        <button className="kclr" onClick={restart}>Start over</button>
      </Below>
    </>
  );
}
