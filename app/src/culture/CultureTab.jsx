import { useState } from 'react';
import { useProgress } from '../state/store';
import { C } from '../data/culture';
import { CultureLesson, shuffled } from './CultureLesson';
import { seenK } from '../lib/kanjiLog';
import { T as Today } from '../today/session';
import { SC } from '../data/scenarios';
import { Scenario, ScenarioList } from './Scenarios';

/* filters are kept while the app is open, like the rest of the tab's settings */
const prefs = { topic: 'all', show: 'all', mode: 'lessons' };
const topics = () => [...new Set(C.map(c => c.topic))];

function Chip({ on, label, ...data }) {
  return <button type="button" className={'obc' + (on ? ' on' : '')} {...data} aria-pressed={!!on}>{label}</button>;
}

/* the Culture tab: every lesson, filtered by topic and read/unread, and a reader with previous/next */
export function CultureTab() {
  const S = useProgress();
  const [topic, setTopicState] = useState(prefs.topic);
  const [show, setShowState] = useState(prefs.show);
  const [open, setOpen] = useState(null); // {lesson, list, at}
  const [mode, setModeState] = useState(prefs.mode); // 'lessons' | 'scenarios'
  const [sc, setSc] = useState(null); // the open scenario
  const setMode = m => { prefs.mode = m; setModeState(m); };
  const setTopic = t => { prefs.topic = t; setTopicState(t); };
  const setShow = s => { prefs.show = s; setShowState(s); };
  const read = c => S.cDone.includes(c.id);
  const filter = (t, s) => C.filter(c => (t === 'all' || c.topic === t) && (s === 'all' || (s === 'new') !== read(c)));

  /* open a lesson; previous/next follow the list as filtered right now */
  const openLesson = (c, s = show) => {
    let list = filter(topic, s), at = list.findIndex(x => x.id === c.id);
    if (at < 0) { list = C; at = C.findIndex(x => x.id === c.id); }
    setOpen({ lesson: shuffled(c), list, at, n: (open ? open.n : 0) + 1 });
    Today.phase = 'home'; // as before: opening a lesson here resets Today's screen state
    seenK(...c.p, ...c.w.map(w => w[0]));
    window.scrollTo(0, 0);
  };

  if (open) {
    const { lesson, list, at } = open;
    const go = d => { const n = list[at + d]; if (n) openLesson(n); else { setOpen(null); window.scrollTo(0, 0); } };
    return (
      <>
        <div className="row" style={{ margin: '0 0 12px' }}><button id="back" onClick={() => setOpen(null)}><i className="ic i-arrow-left" />Culture</button><span className="small mute">{at + 1} of {list.length}</span></div>
        <CultureLesson key={open.n} lesson={lesson} footer={() => (
          <div className="row">
            {at > 0 && <button id="cprev" onClick={() => go(-1)}><i className="ic i-arrow-left" />Previous</button>}
            <button className="pri" id="cnext" onClick={() => go(1)}>{at < list.length - 1 ? 'Next →' : 'Back to the list'}</button>
          </div>
        )} />
      </>
    );
  }

  if (sc) {
    const i = SC.indexOf(sc), nxt = SC.slice(i + 1).find(x => !(x.id in S.cs)) || SC.find(x => !(x.id in S.cs) && x !== sc) || SC[(i + 1) % SC.length];
    return <Scenario key={sc.id} sc={sc} onBack={() => { setSc(null); window.scrollTo(0, 0); }} onNext={() => { setSc(nxt); window.scrollTo(0, 0); }} />;
  }
  const modes = (
    <div className="kseg" role="group" aria-label="Culture" style={{ margin: '0 0 12px' }}>
      <button data-cmode="lessons" aria-pressed={mode === 'lessons'} onClick={() => setMode('lessons')}>Lessons</button>
      <button data-cmode="scenarios" aria-pressed={mode === 'scenarios'} onClick={() => setMode('scenarios')}>What would you do? <small>{Object.keys(S.cs).length}/{SC.length}</small></button>
    </div>
  );
  if (mode === 'scenarios') return <><h1 className="ltitle">Culture</h1>{modes}<ScenarioList onOpen={x => { setSc(x); window.scrollTo(0, 0); }} /></>;
  const L = filter(topic, show), nx = C.find(c => !read(c) && (topic === 'all' || c.topic === topic));
  return (
    <>
      <h1 className="ltitle">Culture</h1>
      {modes}
      <p className="mute small">{C.length} short lessons on how Japan works: etiquette, food and seasons, pop culture, history. Read as many as you like; each ends with one question. {S.cDone.length} of {C.length} read. Read ones show up in the Quiz tab.</p>
      <div className="bar" aria-hidden="true" style={{ margin: '8px 0 12px' }}><i style={{ width: Math.round(S.cDone.length / C.length * 100) + '%' }} /></div>
      <div className="row" style={{ margin: '0 0 10px' }}>
        {nx ? <button className="pri" id="cunext" onClick={() => { setShow('all'); openLesson(nx, 'all'); }}>Next unread: {nx.title}</button>
          : <span className="mute">All read in this topic. <i className="ic i-party-popper" /></span>}
        <button id="curand" onClick={() => { const pool = L.length ? L : C; openLesson(pool[Math.floor(Math.random() * pool.length)]); }}><i className="ic i-dices" />Random</button>
      </div>
      <div className="obtabs" role="group" aria-label="Topic" style={{ margin: '0 0 6px' }}>
        <Chip on={topic === 'all'} data-cut="all" label="All topics" onClick={() => setTopic('all')} />
        {topics().map(t => <Chip key={t} on={topic === t} data-cut={t} onClick={() => setTopic(t)} label={<>{t} <small>{C.filter(c => c.topic === t && read(c)).length}/{C.filter(c => c.topic === t).length}</small></>} />)}
      </div>
      <div className="obtabs" role="group" aria-label="Show" style={{ margin: '0 0 12px' }}>
        {[['all', 'All'], ['new', 'Unread'], ['read', 'Read']].map(([k, l]) => <Chip key={k} on={show === k} data-cus={k} label={l} onClick={() => setShow(k)} />)}
      </div>
      {L.length ? L.map(c => (
        <button key={c.id} className="drow link" data-cuo={c.id} aria-label={`Open ${c.title}`} onClick={() => openLesson(c)}>
          <span className={'st ' + (read(c) ? 'known' : '')}>{read(c) ? 'read' : 'new'}</span>
          <div><div className="j">{c.title}</div><div className="m">{c.topic}</div></div><span className="chev" aria-hidden="true">›</span>
        </button>
      )) : <p className="mute">Nothing here. Try another filter.</p>}
    </>
  );
}
