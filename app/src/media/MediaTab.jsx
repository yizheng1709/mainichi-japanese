import { useEffect, useRef, useState } from 'react';
import { S, save, statusOf, useProgress } from '../state/store';
import { MEDIA } from '../data/phrases';
import { Miner } from './Miner';
import { IK, inpDay, inpTot, inpAll, fmtH, lastDays, MILESTONES, GOALS, TIMER_CAP, inpAdd, inpDelete, inpStreak, inpBest, ringData } from './input';

/* today's minutes against the goal, as a ring, with the streak and total */
export function Ring({ onClick }) {
  const { t, g, f, st, running } = ringData(), r = 26, c = 2 * Math.PI * r;
  return (
    <button className="ring" id="ring" aria-label={`Real Japanese today: ${t} of ${g} minutes`} onClick={onClick}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} className="rbg" />
        <circle cx="32" cy="32" r={r} className={'rfg ' + (t >= g ? 'met' : '')} strokeDasharray={`${(c * f).toFixed(1)} ${c.toFixed(1)}`} transform="rotate(-90 32 32)" />
      </svg>
      <span><b>{t} / {g} min</b> of real Japanese today{running && <> · <span className="live">timer running</span></>}<br /><span className="mute small">{t >= g ? 'Goal met. ' : ''}Streak {st} day{st === 1 ? '' : 's'} · {fmtH(inpAll())} total</span></span>
    </button>
  );
}

/* m:ss (or h:mm:ss) since start, ticking every second */
function Elapsed({ start }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const sec = Math.max(0, Math.floor((now - start) / 1000));
  return <span id="iel">{(sec >= 3600 ? Math.floor(sec / 3600) + ':' + String(Math.floor(sec / 60) % 60).padStart(2, '0') : Math.floor(sec / 60)) + ':' + String(sec % 60).padStart(2, '0')}</span>;
}

/* log time: pick the kind, then run a timer or add minutes */
function Tracker() {
  const tm = S.inp.timer;
  const [kind, setKind] = useState('a');
  const [title, setTitle] = useState(tm ? tm.t || '' : '');
  const [mins, setMins] = useState('');
  const [msg, setMsg] = useState('');
  const titleRef = useRef(null);
  const name = title.trim();
  const logged = (m, k, extra = '') => { setTitle(''); setMins(''); setMsg(`Logged ${m} min of ${IK[k][0].toLowerCase()}.` + (inpTot() >= S.inp.goal ? ' Goal met for today.' : '') + extra); };
  const add = m => { inpAdd(kind, m, name); logged(m, kind); };
  const start = () => { S.inp.timer = { start: Date.now(), k: kind, t: name }; setMsg(''); save(); };
  const stop = () => {
    let m = Math.round((Date.now() - tm.start) / 60000);
    S.inp.timer = null;
    if (m < 1) { setTitle(''); setMsg('Under a minute, so nothing was logged.'); save(); return; }
    let cap = '';
    if (m > TIMER_CAP) { m = TIMER_CAP; cap = ' The timer was capped at 4 hours; use Add if you did more.'; }
    inpAdd(tm.k, m, name || tm.t);
    logged(m, tm.k, cap);
  };
  const discard = () => { S.inp.timer = null; setTitle(''); setMsg(''); save(); };
  const typed = v => { setTitle(v); if (tm) { tm.t = v; save(); } };
  const addTyped = () => { const m = Math.round(+mins); if (!(m >= 1 && m <= 600)) { setMsg('Type a number of minutes from 1 to 600.'); return; } add(m); };
  return (
    <div className="card trk"><div className="cbody">
      <Ring onClick={() => titleRef.current.focus()} />
      <div className="kseg" role="group" aria-label="Type of input">
        {Object.entries(IK).map(([k, v]) => <button key={k} data-ik={k} aria-pressed={k === (tm ? tm.k : kind)} disabled={!!tm} onClick={() => setKind(k)}>{v[0]}</button>)}
      </div>
      <p style={{ margin: '12px 0 0' }}><label className="small" htmlFor="ititle">What is it? <span className="mute">(optional; your tutor can ask you about it)</span></label></p>
      <input ref={titleRef} type="text" id="ititle" placeholder="e.g. Nihongo con Teppei #120" maxLength={80} value={title} onChange={e => typed(e.target.value)} />
      <div className="row">
        {tm ? <><button className="red" id="istop" onClick={stop}>Stop and log · <Elapsed start={tm.start} /></button><button id="icancel" onClick={discard}>Discard</button></>
          : <button className="pri" id="istart" onClick={start}>Start timer</button>}
      </div>
      <div className="row">
        <span className="mute small">Or add time:</span>
        {[5, 15, 30].map(m => <button key={m} data-iadd={m} onClick={() => add(m)}>+{m} min</button>)}
        <input type="number" id="imin" min="1" max="600" inputMode="numeric" placeholder="min" aria-label="Minutes to add" style={{ width: 88 }} value={mins} onChange={e => setMins(e.target.value)} />
        <button id="iaddc" onClick={addTyped}>Add</button>
      </div>
      <p className="small" id="imsg" aria-live="polite">{msg}</p>
    </div></div>
  );
}

/* today, this week, total, streak */
export function Stats() {
  const wk = lastDays(7).reduce((a, d) => a + inpTot(d), 0), all = inpAll(), nx = MILESTONES.find(m => m > all);
  return (
    <div className="istats">
      <div><b>{inpTot()}</b><span>min today</span></div>
      <div><b>{wk}</b><span>min in the last 7 days</span></div>
      <div><b>{fmtH(all)}</b><span>total{nx ? ` · next milestone ${nx / 60} h` : ''}</span></div>
      <div><b>{inpStreak()}</b><span>day streak · best {inpBest()}</span></div>
    </div>
  );
}

/* stacked bars per day by kind, with the goal line */
export function Chart({ days = 30 }) {
  const ds = lastDays(days), mx = Math.max(S.inp.goal * 1.25, ...ds.map(d => inpTot(d)));
  return (
    <>
      <div className="ichart" role="img" aria-label={`Minutes of real Japanese per day, last ${days} days`}>
        {ds.map(d => { const x = inpDay(d); return (
          <div key={d} className="ic" title={`${d}: ${inpTot(d)} min`}><div className="icb">
            {['a', 'p', 'r'].map(k => x[k] ? <i key={k} style={{ height: (x[k] / mx * 100).toFixed(1) + '%', background: IK[k][1] }} /> : null)}
          </div></div>
        ); })}
        <div className="igoal" style={{ bottom: (S.inp.goal / mx * 100).toFixed(1) + '%' }}><span>goal {S.inp.goal} min</span></div>
      </div>
      <div className="ilegend small">{Object.values(IK).map(v => <span key={v[0]}><i style={{ background: v[1] }} />{v[0]}</span>)}</div>
    </>
  );
}

/* the last entries, each deletable */
export function RecentLog({ n = 8 }) {
  if (!S.inp.notes.length) return null;
  return (
    <>
      <h3>Recent</h3>
      {S.inp.notes.slice(0, n).map((x, i) => (
        <div key={x.at + ':' + i} className="drow"><span /><div><div>{x.t || IK[x.k][0]}</div><div className="m">{x.d} · {IK[x.k][0]} · {x.m} min</div></div>
          <button data-idel={i} aria-label="Delete this entry" onClick={() => inpDelete(i)}><i className="ic i-x" /></button></div>
      ))}
    </>
  );
}

function GoalPicker() {
  return (
    <div className="set"><label htmlFor="igoal">Daily goal (minutes)</label>
      <select id="igoal" value={S.inp.goal} onChange={e => { S.inp.goal = +e.target.value; save(); }}>{GOALS.map(n => <option key={n} value={n}>{n}</option>)}</select>
    </div>
  );
}

/* where to find real Japanese, with advice by level */
export function ResourceList() {
  const known = Object.keys(S.items).filter(id => statusOf(id) === 'known').length;
  return (
    <>
      <h2>Where to find it</h2>
      <p>Flashcards build the base; lots of real input you can mostly follow is what makes it stick. {known < 40 ? <>Start with <b>Comprehensible Japanese</b> (beginner videos) and <b>NHK News Web Easy</b>.</> : <>You're ready for <b>Nihongo con Teppei</b> and graded readers too.</>} When you hear a line you like, look it up and ask your tutor about it.</p>
      <div className="media">{MEDIA.map(m => <div key={m[1]} className="mcard"><span className="tag">{m[2]}</span><br /><a href={m[1]} target="_blank" rel="noopener">{m[0]}</a><p>{m[3]}</p></div>)}</div>
    </>
  );
}

/* the Real media tab */
export function MediaTab() {
  useProgress();
  return (
    <>
      <h2>Real Japanese tracker</h2>
      <Tracker />
      <Miner />
      <Stats />
      <h3>Last 30 days</h3>
      <Chart />
      <RecentLog />
      <GoalPicker />
      <ResourceList />
    </>
  );
}
