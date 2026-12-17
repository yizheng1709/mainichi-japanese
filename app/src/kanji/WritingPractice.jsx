import { useEffect, useRef, useState } from 'react';
import { S, save, useProgress } from '../state/store';
import { plain, kana } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { strokes, RMO } from './strokes';
import { kApp, kcmbLoad } from './levels';
import { TracePad } from './TracePad';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';

/* a word to cue the kanji in the memory step: group words, then app words, then common compounds */
async function kCue(ch, words) {
  const ok = w => plain(w.jp).length > 1 && plain(w.jp).length <= 6;
  let ws = (words || []).concat(kApp(ch)).filter(ok);
  if (!ws.length) { const C = await kcmbLoad(); ws = ((C || {})[ch] || []).map(x => ({ jp: `{${x[0]}|${x[1]}}`, en: x[2] })).filter(ok); }
  return ws.length ? ws.sort((a, b) => plain(a.jp).length - plain(b.jp).length).slice(0, 4)[Math.floor(Math.random() * Math.min(4, ws.length))] : null;
}

let seq = 0; // a fresh key for each kanji step

/* never practiced first, then the ones you missed, then the oldest */
const practiceOrder = ks => shuffle(ks.slice()).sort((a, b) => {
  const x = S.kwp[a], y = S.kwp[b];
  if (!x !== !y) return x ? 1 : -1; if (!x) return 0;
  if (!x.ok !== !y.ok) return x.ok ? 1 : -1;
  return x.d.localeCompare(y.d);
});

/* the shared switch: tracing (watch + trace before writing from memory) is off unless turned on */
function TraceToggle({ onChange }) {
  return <button type="button" className="kwtog" aria-pressed={!!S.kwTrace} onClick={() => { S.kwTrace = !S.kwTrace; save(); onChange && onChange(); }}>Tracing: {S.kwTrace ? 'On' : 'Off'}</button>;
}

/* the frame of every screen: back button, optional progress bar, card */
function Frame({ name, right, bar, at, onBack, children }) {
  const top = useRef(null);
  useEffect(() => { // bring the screen's top into view, below the tab bar
    const V = top.current.parentElement, nav = document.getElementById('tabs'), h = nav ? nav.getBoundingClientRect().height : 0;
    window.scrollTo(0, Math.max(0, V.getBoundingClientRect().top + scrollY - h - 8));
  }, [at]); // once per screen
  return (
    <>
      <div ref={top} className="row" style={{ margin: '0 0 12px' }}><button id="kback" onClick={onBack}><i className="ic i-arrow-left" /><Ruby text={name} /></button></div>
      {bar != null && <div className="bar" aria-hidden="true"><i style={{ width: bar + '%' }} /></div>}
      <div className="card"><div className="ctop read"><span>Writing practice · <Ruby text={name} /></span><span>{right}</span></div><div className="cbody">{children}</div></div>
    </>
  );
}

/* Practice writing a set of kanji: for each, watch → trace → from memory (or from memory only).
   ks: kanji to draw from; name: group label; by: {kanji: [words]} or null; cue: one word to cue every kanji;
   direct: skip the "how many" screen; onBack: leave; onAgain: start over */
export function WritingPractice({ ks, name, by, cue: fixedCue, direct, onBack, onAgain }) {
  useProgress();
  const [run, setRun] = useState(null); // {list, i, res, ch, paths, cue, step, nonce} | {list, res, end: true}
  const start = async (list, res = [], i = 0) => {
    if (i >= list.length) { setRun({ list, res, end: true }); return; }
    const ch = list[i], d = await strokes(ch);
    if (!d) { start(list, [...res, { ch, skip: 1 }], i + 1); return; }
    const cue = fixedCue || await kCue(ch, by && by[ch]);
    setRun({ list, i, res, ch, paths: d[0], cue, step: S.kwTrace ? 'watch' : 'mem', nonce: ++seq });
  };
  useEffect(() => { if (direct) start(ks); }, []);

  if (!run) {
    if (direct) return null;
    const doneN = ks.filter(c => S.kwp[c]).length;
    return (
      <Frame name={name} right={`${ks.length} kanji`} at={'intro:' + S.kwTrace} onBack={onBack}>
        <p className="prompt">Practice writing</p>
        <p className="mute">{S.kwTrace ? <>For each kanji: <b>1</b> watch the strokes, <b>2</b> trace over the guide, <b>3</b> write it from memory with a word as the cue.</> : 'Write each kanji from memory, with a word as the cue. Turn tracing on to watch and trace it first.'} Kanji you haven’t practiced come first, then ones you missed.</p>
        <div className="row" style={{ margin: '0 0 6px' }}><TraceToggle /></div>
        <p className="small mute">{doneN} of {ks.length} practiced in this group.</p>
        <h3>How many?</h3>
        <div className="row">{[5, 10, 20].map(n => <button key={n} className={n === 5 ? 'pri' : ''} data-kwn={n} disabled={n > ks.length && n !== 5} onClick={() => start(practiceOrder(ks).slice(0, n))}>{Math.min(n, ks.length)} kanji</button>)}</div>
      </Frame>
    );
  }

  if (run.end) {
    const r = run.res.filter(x => !x.skip), good = r.filter(x => x.ok).length, miss = r.filter(x => !x.ok).map(x => x.ch);
    return (
      <Frame name={name} right={`${good} / ${r.length} perfect`} at="end" onBack={onBack}>
        <p className="prompt">{good} of {r.length} written perfectly from memory</p>
        {r.map((x, j) => (
          <div key={j} className="drow"><span lang="ja" style={{ fontSize: 28 }}>{x.ch}</span>
            <div><div className="j">{x.ok ? '✓ Perfect' : `${x.m} mistake${x.m === 1 ? '' : 's'} · ${x.h} hint${x.h === 1 ? '' : 's'}`}</div>
              {x.cue && <div className="m" lang="ja"><Ruby text={x.cue.jp} /> <span className="mute">{x.cue.en}</span></div>}</div><span /></div>
        ))}
        {run.res.some(x => x.skip) && <p className="small mute">Some kanji were skipped because their stroke data couldn’t load.</p>}
        <div className="row">
          {miss.length > 0 && <button className="pri" id="kwre" onClick={() => start(miss)}>Redo the {miss.length} missed</button>}
          <button className={miss.length ? '' : 'pri'} id="kwag" onClick={onAgain}>{direct ? 'Practice again' : 'New session'}</button>
          <button id="kwd" onClick={onBack}>Done</button>
        </div>
      </Frame>
    );
  }

  const go = step => setRun({ ...run, step, nonce: ++seq });
  const finish = result => setRun({ ...run, res: [...run.res, result] });
  return (
    <Frame name={name} right={`${run.i + 1} / ${run.list.length}`} bar={Math.round(run.i / run.list.length * 100)} at={run.nonce} onBack={onBack}>
      <Steps step={run.step} onToggle={() => go(S.kwTrace ? 'watch' : 'mem')} />
      <Kanji key={run.nonce} run={run} go={go} finish={finish} next={() => start(run.list, run.res, run.i + 1)}
        retry={() => setRun({ ...run, res: run.res.slice(0, -1), step: 'mem', nonce: ++seq })} />
    </Frame>
  );
}

const STEP = { watch: 0, trace: 1, mem: 2 };
function Steps({ step, onToggle }) {
  const s = STEP[step];
  return (
    <div className="row" style={{ justifyContent: 'center', alignItems: 'center', margin: 0 }}>
      {S.kwTrace ? <ol className="kstep" aria-label={`Step ${s + 1} of 3`}>{['Watch', 'Trace', 'From memory'].map((t, j) => <li key={t} className={j === s ? 'on' : j < s ? 'done' : ''}>{j < s ? '✓' : j + 1} {t}</li>)}</ol>
        : <ol className="kstep"><li className="on">From memory</li></ol>}
      <TraceToggle onChange={onToggle} />
    </div>
  );
}

/* the cue word, with the kanji blanked out in the memory step */
function Cue({ cue, ch, hide }) {
  if (!cue) return null;
  return <><p className="jp" lang="ja" style={{ textAlign: 'center', margin: '10px 0 0' }}>{hide ? plain(cue.jp).split(ch).join('＿') : <Ruby text={cue.jp} />}</p><p className="mute small" style={{ textAlign: 'center' }}>{kana(cue.jp)} · {cue.en}</p></>;
}

/* on a short screen, scroll so the pad and its buttons are both in view, without hiding the pad's top under the tabs */
function useFit(ref) {
  useEffect(() => {
    requestAnimationFrame(() => {
      const V = ref.current && ref.current.parentElement; if (!V) return;
      const svg = V.querySelector('.ksvg'), act = V.querySelector('.kact'), nav = document.getElementById('tabs');
      if (!svg || !act) return;
      const h = nav && getComputedStyle(nav).position !== 'static' ? nav.getBoundingClientRect().bottom : 0, s = svg.getBoundingClientRect(), a = act.getBoundingClientRect(), over = a.bottom + 8 - innerHeight;
      if (over > 0) window.scrollBy(0, Math.min(over, s.top - h - 8));
    });
  }, []);
}

/* one kanji at one step */
function Kanji({ run, go, finish, next, retry }) {
  const { ch, paths: P, cue, step } = run, n = P.length, last = run.i + 1 >= run.list.length;
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(null); // trace: misses; mem: {m, h, ok}
  const [guide, setGuide] = useState(step === 'trace');
  const pad = useRef(null), svg = useRef(null), act = useRef(null), focus = useRef(null), stat = useRef({ miss: 0, hints: 0 }), timer = useRef(0);
  useFit(act);
  useEffect(() => { if (done !== null) focus.current?.focus(); }, [done]);

  /* watch: animate the strokes in order */
  const animate = () => {
    clearTimeout(timer.current);
    const ps = [...svg.current.querySelectorAll('.ks')];
    ps.forEach(p => { const L = p.getTotalLength(); p.style.transition = 'none'; p.style.strokeDasharray = L; p.style.strokeDashoffset = RMO ? 0 : L; });
    if (RMO) { setMsg(`${n} strokes. Animation is off (reduced motion).`); return; }
    let k = 0;
    const tick = () => {
      if (k >= ps.length) { setMsg(`${n} stroke${n > 1 ? 's' : ''}. Ready to trace?`); return; }
      const p = ps[k], L = p.getTotalLength(), dur = Math.max(300, L * 12);
      p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset ${dur}ms linear`; p.style.strokeDashoffset = 0;
      setMsg(`Stroke ${k + 1} of ${ps.length}`); k++; timer.current = setTimeout(tick, dur + 200);
    };
    timer.current = setTimeout(tick, 300);
  };
  useEffect(() => {
    if (step === 'watch') { animate(); if (cue) say(cue.jp); }
    if (step === 'trace') setMsg(`Trace stroke 1 of ${n}.`);
    if (step === 'mem') setMsg(`Write it from memory: stroke 1 of ${n}.`);
    return () => clearTimeout(timer.current);
  }, []);

  const onStroke = r => {
    if (r.ok) { if (r.next < n) setMsg(`Good. Stroke ${r.next + 1} of ${n}.`); return; }
    stat.current.miss++;
    setMsg(r.reversed ? 'Right stroke, wrong direction. Strokes run top to bottom and left to right.' : `That isn’t stroke ${r.index + 1}. The red dot shows where it starts.`);
  };
  const onDone = () => {
    const { miss: m, hints: h } = stat.current;
    if (step === 'trace') { setMsg(m ? `Traced, with ${m} retr${m > 1 ? 'ies' : 'y'}. Now from memory.` : 'Traced perfectly. Now from memory.'); setDone(m); return; }
    const ok = !m && !h;
    finish({ ch, ok, m, h, cue });
    const p = S.kwp[ch] || { n: 0, good: 0 };
    S.kwp[ch] = { n: p.n + 1, good: p.good + (ok ? 1 : 0), ok, d: ymd() };
    seenK(ch); save();
    setGuide(true);
    setMsg(ok ? <b>Perfect from memory.</b> : <><b>Done</b> with {m} mistake{m === 1 ? '' : 's'} and {h} hint{h === 1 ? '' : 's'}. It’ll come first next time.</>);
    setDone({ m, h, ok });
    if (cue) say(cue.jp);
  };
  const hint = () => { if (pad.current && pad.current.hint()) stat.current.hints++; };
  const mid = { textAlign: 'center', margin: '8px 0 0' };

  let head, box, actions;
  if (step === 'watch') {
    head = <><p className="jp huge" lang="ja" style={mid}>{ch}</p><Cue cue={cue} ch={ch} /></>;
    box = <svg ref={svg} className="ksvg" viewBox="0 0 109 109" role="img">{P.map((d, k) => <path key={'g' + k} d={d} className="kg2" />)}{P.map((d, k) => <path key={'s' + k} d={d} className="ks" />)}</svg>;
    actions = <><button id="kwr" onClick={animate}>Replay</button><button className="pri" id="kwn" onClick={() => { clearTimeout(timer.current); go('trace'); }}>Next: trace</button></>;
  } else {
    head = step === 'trace' ? <p className="mute" style={mid}>Trace <b lang="ja">{ch}</b> over the gray guide.</p>
      : cue ? <><p className="mute" style={mid}>Write the missing kanji.</p><Cue cue={cue} ch={ch} hide /></>
        : <p className="mute" style={mid}>{S.kwTrace ? 'Write the kanji you just traced' : <>Write <b lang="ja">{ch}</b></>} ({n} strokes).</p>;
    box = <TracePad ref={pad} paths={P} guide={guide} onStroke={onStroke} onDone={onDone} />;
    actions = step === 'trace'
      ? (done === null ? <><button id="kwh" onClick={hint}>Show next stroke</button><button id="kww" onClick={() => go('watch')}>Watch again</button></>
        : <><button id="kwt" onClick={() => go('trace')}>Trace again</button><button className="pri" id="kwm" ref={focus} onClick={() => go('mem')}>Next: from memory</button></>)
      : (done === null ? <button id="kwh" onClick={hint}>Hint: next stroke</button>
        : <><button id="kwa" onClick={retry}>Try again</button><button className="pri" id="kwx" ref={focus} onClick={next}>{last ? 'See results' : 'Next kanji'}</button></>);
  }
  return (
    <>
      {head}{box}
      <p className="kmsg small" aria-live="polite">{msg}</p>
      <div ref={act} className="row kact" style={{ justifyContent: 'center' }}>{actions}</div>
    </>
  );
}
