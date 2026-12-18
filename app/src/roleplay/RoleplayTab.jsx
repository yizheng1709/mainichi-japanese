import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { S, save, vAdd, VID, useProgress } from '../state/store';
import { RP } from '../data/roleplays';
import { VOC } from '../data/vocab';
import { plain } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { ITEM, registerRP } from '../state/items';
import { convert, justComposed, romajiInput } from '../answer/typing';
import { caps } from '../state/claude';

/* ---- the roleplay in progress, kept while the app is open (it carries on if you switch tabs) ---- */
const pick = { scene: 'cafe', mode: 'free' };
/* open the picker on a scene in Mission mode (from a culture scenario's "Practice it") */
export function presetRoleplay(scene) { pick.scene = scene; pick.mode = 'mission'; changed(); }
let rp = null; // {r, mode, lines: [{me, jp, en, showEn}], tasks: [{t, done}], busy, over, ended, turns, err, hint}
let version = 0, sessions = 0;
const subs = new Set();
const changed = () => { version++; subs.forEach(f => f()); };
const useRoleplay = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => version);

/* what the learner has studied, for Claude's prompts */
function learnerContext() {
  const known = Object.keys(S.items).filter(id => ITEM[id] && S.items[id].reps > 0 && ITEM[id].tag !== 'grammar' && ITEM[id].tag !== 'jlpt').map(id => plain(ITEM[id].jp));
  return `The learner studied Japanese for 4 years in high school (AP score 4) but forgot most of it; now relearning for travel and Japanese media. They speak polite です/ます Japanese. Phrases and words they have studied: ${shuffle(known).slice(0, 40).join('、') || '(just starting)'}.`;
}
const transcript = (s, other) => s.lines.map(l => (l.me ? 'LEARNER: ' : other) + (l.me ? l.jp : plain(l.jp))).join('\n');

function start(id, mode) {
  const r = RP.find(x => x.id === id);
  rp = { id: ++sessions, r, mode, lines: [], tasks: mode === 'mission' ? shuffle(r.tasks.slice()).slice(0, 3 + Math.floor(Math.random() * 2)).map(t => ({ t, done: false })) : [], busy: true, over: false, ended: false, turns: 0 };
  changed();
  turn();
}

/* Claude's next line as the other person; ticks off mission tasks and notices when the scene ends */
async function turn() {
  const s = rp, r = s.r; s.busy = true; changed();
  const tx = transcript(s, 'YOU: ');
  const prompt = `You are role-playing ${r.who} in Japan for a Japanese learner. Scene: ${r.scene}
${learnerContext()}
Rules: Stay in character and speak only natural Japanese as a real ${r.who} would (staff use standard service keigo such as いらっしゃいませ, 〜でございます, かしこまりました; locals speak friendly, natural Japanese). Keep each line short: 1–2 sentences, simple enough for a returning learner, but use the words real people use, and now and then one useful new word to grow their vocabulary. Respond to what the learner actually said; if it is unclear or wrong, react as a real person would (ask again, guess politely). Never correct their Japanese or switch to English during the roleplay. Do not do the learner's tasks for them.${s.tasks.length ? `
The learner's secret checklist (do not mention it): ${s.tasks.map((t, i) => i + ': ' + t.t).join('; ')}. Mark a task done only when the learner's own Japanese clearly accomplished it. Leave room for them to bring up each one (a natural pause or "ほかに何かございますか" is fine).` : ''}
Conversation so far:
${tx || '(nothing yet: you speak first, opening the scene naturally)'}
Reply with JSON only: {"jp":"your next line in Japanese, with kanji readings marked like {漢字|かんじ} for every kanji word","en":"English translation","done":[indexes of checklist tasks completed so far, cumulative],"end":true if the scene has naturally finished (goodbye said${s.tasks.length ? ', or every task is done and you have wrapped up' : ''}) else false}`;
  let out = null;
  try { out = await caps.sample.json(prompt, { modelTier: 'quick' }); } catch (e) {}
  s.busy = false;
  if (!out || !out.jp) { s.err = "Claude didn't answer. Try sending again."; changed(); return; }
  s.err = '';
  const line = { me: false, jp: String(out.jp), en: String(out.en || '') };
  s.lines.push(line);
  if (Array.isArray(out.done)) out.done.forEach(i => { if (s.tasks[+i]) s.tasks[+i].done = true; });
  if (out.end) s.ended = true;
  seenK(line.jp); changed(); say(line.jp);
}

/* a suggested next line */
async function hint() {
  const s = rp, r = s.r;
  if (s.busy) return;
  s.busy = true; changed();
  let h = null;
  try {
    h = await caps.sample.json(`A Japanese learner is in a roleplay. Scene: ${r.scene} The other person is ${r.who}. ${learnerContext()}${s.tasks.length ? ` Their remaining tasks: ${s.tasks.filter(t => !t.done).map(t => t.t).join('; ')}.` : ''}
Conversation so far:
${transcript(s, 'OTHER: ')}
Suggest the learner's natural next line: polite です/ます, short, the way locals really say it (item + で / お願いします rather than 〜をください). Reply with JSON only: {"jp":"the line, with readings marked like {漢字|かんじ}","en":"English"}`, { modelTier: 'quick' });
  } catch (e) {}
  s.busy = false;
  s.hint = h && h.jp ? { jp: String(h.jp), en: String(h.en || '') } : null;
  if (!s.hint) s.err = "Couldn't get a hint just now.";
  changed();
}

const Tasks = ({ tasks, mb = '0 0 10px', title = true }) => (
  <div className="small" style={{ margin: mb }}>
    {title && <b>Your mission</b>}
    {tasks.map((t, i) => <div key={i} style={title ? { margin: '3px 0' } : undefined}>{t.done ? <i className="ic i-square-check-big" style={{ color: 'var(--ok)' }} aria-label="done" /> : <i className="ic i-square" aria-label="to do" />} {t.t}</div>)}
  </div>
);

/* choose a scene and a mode */
function Picker() {
  useProgress();
  const ok = !!!!caps.sample, r = RP.find(x => x.id === pick.scene);
  const set = (k, v) => { pick[k] = v; changed(); };
  const Chip = ({ on, children, ...d }) => <button type="button" className={'obc' + (on ? ' on' : '')} {...d} aria-pressed={!!on}>{children}</button>;
  return (
    <>
      <h1 className="ltitle">Roleplay</h1>
      <p className="mute small">Pick a place. Claude plays the staff or local in natural Japanese; you type your replies (romaji is fine). Corrections and new words come at the end, so you can stay in the moment.</p>
      {!ok && <p className="note">Roleplay needs Claude to play the other person. Open this app inside Claude to use it.</p>}
      <div className="obtabs" style={{ marginTop: 12 }}>{RP.map(x => <Chip key={x.id} on={x.id === pick.scene} data-rps={x.id} onClick={() => set('scene', x.id)}>{x.name}</Chip>)}</div>
      <h2 style={{ marginTop: 4 }}>How do you want to play?</h2>
      <div className="row" role="group" aria-label="Mode">
        <Chip on={pick.mode === 'free'} data-rpm="free" onClick={() => set('mode', 'free')}>Freestyle</Chip>
        <Chip on={pick.mode === 'mission'} data-rpm="mission" onClick={() => set('mode', 'mission')}>Mission</Chip>
      </div>
      <p className="small mute">{pick.mode === 'free' ? 'Say whatever you want. End whenever you like.' : 'You get a checklist of things to do in Japanese. Each ticks off as you manage it.'}</p>
      <div className="row"><button className="pri" id="rpgo" disabled={!ok} onClick={() => start(pick.scene, pick.mode)}>Start: {r.name}</button></div>
      {S.rpLog.length > 0 && <>
        <h2>Recent</h2>
        {S.rpLog.slice(-5).reverse().map((l, i) => <div key={i} className="small" style={{ margin: '4px 0' }}>{l.d} · {(RP.find(x => x.id === l.s) || { name: l.s }).name} · {l.m === 'mission' ? `mission ${l.done}/${l.of}` : 'freestyle'} · {l.turns} turns</div>)}
      </>}
    </>
  );
}

/* the conversation */
function Conversation({ onFinish }) {
  const s = rp, r = s.r, locked = s.busy || s.ended;
  const inp = useRef(null), log = useRef(null);
  useEffect(() => { romajiInput(inp.current); }, []);
  useEffect(() => { if (!locked) inp.current.focus(); }, [locked]);
  useEffect(() => { const last = log.current && log.current.lastElementChild; if (last) last.scrollIntoView({ block: 'nearest' }); });
  const send = e => {
    e.preventDefault();
    const el = inp.current;
    if (locked || justComposed(el)) return;
    if (S.romaji) el.value = convert(el.value, true);
    const v = el.value.trim(); if (!v) return;
    el.value = '';
    s.lines.push({ me: true, jp: v }); s.turns++; s.hint = null;
    turn();
  };
  const done = s.tasks.filter(t => t.done).length;
  return (
    <>
      <div className="row" style={{ margin: '0 0 10px' }}><button id="rpback" onClick={() => { rp = null; changed(); }}><i className="ic i-arrow-left" />Scenarios</button></div>
      <div className="card"><div className="ctop speak"><span><i className="ic i-drama" />{r.name}</span><span>{s.mode === 'mission' ? `Mission ${done}/${s.tasks.length}` : 'Freestyle'}</span></div><div className="cbody">
        {s.tasks.length > 0 && <Tasks tasks={s.tasks} />}
        <div id="rplog" ref={log}>{s.lines.map((l, i) => (
          <div key={i} className={'line ' + (l.me ? 'B' : 'A')}>
            <span className="who">{l.me ? 'You' : <i className="ic i-user-round" style={{ width: 16, height: 16 }} />}</span>
            <div>
              <div className="t" lang="ja">{l.me ? l.jp : <Ruby text={l.jp} />}</div>
              {!l.me && <>
                <div className="row" style={{ margin: '2px 0 0', gap: 6 }}>
                  <button type="button" className="obc" data-rpp={i} aria-label="Play" onClick={() => say(l.jp)}><i className="ic i-volume-2" /></button>
                  <button type="button" className="obc" data-rpe={i} aria-expanded={!!l.showEn} onClick={() => { l.showEn = !l.showEn; changed(); }}>{l.showEn ? 'Hide' : 'English'}</button>
                </div>
                {l.showEn && <div className="e">{l.en}</div>}
              </>}
            </div>
          </div>
        ))}</div>
        {s.busy && <p className="mute">…</p>}
        {s.err && <p className="note">{s.err}</p>}
        {s.hint && <p className="note"><i className="ic i-lightbulb" /> Try: <span lang="ja"><Ruby text={s.hint.jp} /></span> <span className="mute">({s.hint.en})</span></p>}
        {s.ended && <p className="note">The scene has wrapped up. See how you did.</p>}
        <form className="ans" id="rpf" onSubmit={send}>
          <input ref={inp} type="text" id="ai" autoComplete="off" autoCapitalize="off" spellCheck="false" lang="ja" placeholder={S.romaji ? 'type romaji or Japanese' : '日本語で'} disabled={locked} />
          {S.romaji && <button type="button" className="kk" id="kk" aria-pressed="false">あ</button>}
          <button className="pri" disabled={locked}>Send</button>
        </form>
        <div className="row">
          <button id="rphint" disabled={locked} onClick={hint}>💡 Hint</button>
          <button id="rpend" className={s.ended ? 'pri' : ''} disabled={s.busy} onClick={onFinish}>Finish & get feedback</button>
        </div>
      </div></div>
    </>
  );
}

/* Claude's feedback: fixes, new words (+ Add to reviews), and what to say next time */
function Feedback({ s }) {
  useProgress();
  const r = s.r;
  const [f, setF] = useState(undefined); // undefined = waiting, null = couldn't
  useEffect(() => {
    let live = true;
    caps.sample.json(`You are a friendly Japanese teacher. A learner (polite-first, relearning for travel and media) just did a roleplay. Scene: ${r.scene} The other person was ${r.who}.${s.tasks.length ? ` Their checklist: ${s.tasks.map(t => t.t + (t.done ? ' (done)' : ' (not done)')).join('; ')}.` : ''}
Transcript:
${transcript(s, 'OTHER: ')}
Give feedback on the learner's lines only. Reply with JSON only: {"overall":"one or two encouraging sentences in English on how it went","fixes":[{"you":"what they typed","better":"the natural polite version, readings marked like {漢字|かんじ}","why":"under 15 words"}] (at most 5, only lines that were wrong or unnatural; prefer how locals really say it),"words":[{"jp":"useful word or short phrase from this scene, readings marked like {漢字|かんじ}","en":"meaning"}] (4 to 8 items: words the other person used that the learner may not know, plus words the learner needed but lacked)${s.tasks.length ? ',"missed":"if any task was not done, one line showing how to say it in Japanese with readings marked, else empty"' : ''}}`, { modelTier: 'quick' })
      .then(x => { if (!live) return; if (x) { const words = (Array.isArray(x.words) ? x.words : []).slice(0, 8).map(w => ({ jp: String(w.jp || ''), en: String(w.en || '') })).filter(w => w.jp), fixes = (Array.isArray(x.fixes) ? x.fixes : []).slice(0, 5); seenK(...words.map(w => w.jp), ...fixes.map(y => String(y.better || ''))); setF({ ...x, words, fixes }); } else setF(null); })
      .catch(() => { if (live) setF(null); });
    return () => { live = false; };
  }, []);
  const again = () => start(r.id, s.mode), fresh = () => { rp = null; changed(); };
  if (f === undefined) return <div className="card"><div className="ctop place"><span><i className="ic i-drama" />{r.name} · feedback</span><span>{ymd()}</span></div><div className="cbody"><p className="mute">Claude is reviewing your Japanese…</p></div></div>;
  if (f === null) return (
    <div className="card"><div className="cbody"><p>Claude couldn't review this one. Your conversation:</p>
      {s.lines.map((l, i) => <p key={i} lang="ja">{l.me ? 'You: ' + l.jp : <Ruby text={l.jp} />}</p>)}
      <div className="row"><button className="pri" id="rpnew" onClick={fresh}>New roleplay</button></div></div></div>
  );
  const idOf = w => { const p = plain(w.jp), v = VOC.find(x => plain(x[2]) === p); return v ? VID(v) : 'r:' + p; };
  const add = w => { const id = idOf(w); if (id.startsWith('r:')) { S.rpw[id] = { jp: w.jp, en: w.en }; registerRP(id); } vAdd(id); };
  const done = s.tasks.filter(t => t.done).length;
  return (
    <div className="card"><div className="ctop place"><span><i className="ic i-drama" />{r.name} · feedback</span><span>{s.mode === 'mission' ? `Mission ${done}/${s.tasks.length}` : `${s.turns} turns`}</span></div><div className="cbody">
      <p>{String(f.overall || '')}</p>
      {s.tasks.length > 0 && <><Tasks tasks={s.tasks} mb="8px 0" title={false} />{f.missed ? <p className="small">For next time: <span lang="ja"><Ruby text={String(f.missed)} /></span></p> : null}</>}
      <h3>Fixes</h3>
      {f.fixes.length ? f.fixes.map((x, i) => <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}><div><div className="small mute">You: {String(x.you || '')}</div><div className="j" lang="ja"><Ruby text={String(x.better || '')} /></div><div className="small mute">{String(x.why || '')}</div></div></div>) : <p>Nothing to fix. Nice.</p>}
      <h3>New words</h3>
      {f.words.length ? f.words.map((w, i) => { const inR = !!S.items[idOf(w)]; return (
        <div key={i} className="drow"><button data-rws={i} aria-label="Play" onClick={() => say(w.jp)}><i className="ic i-volume-2" /></button>
          <div><div className="j" lang="ja"><Ruby text={w.jp} /></div><div className="small mute">{w.en}</div></div>
          <button data-rwa={i} style={{ whiteSpace: 'nowrap', minWidth: 'max-content', paddingInline: 10 }} aria-label="Add to reviews" disabled={inR} onClick={() => { add(w); save(); }}>{inR ? '✓' : '+ Add'}</button></div>
      ); }) : <p className="mute">None this time.</p>}
      {f.words.length > 1 && <div className="row"><button id="rwall" onClick={() => { f.words.forEach(add); save(); }}>+ Add all to reviews</button></div>}
      <p className="small mute">Tap a word for its reading.</p>
      <div className="row"><button className="pri" id="rpagain" onClick={again}>Play it again</button><button id="rpnew" onClick={fresh}>New roleplay</button></div>
    </div></div>
  );
}

/* the Roleplay tab: picker → conversation → feedback */
export function RoleplayTab() {
  useRoleplay();
  const [fb, setFb] = useState(null); // the finished roleplay whose feedback is showing
  const finish = () => {
    const s = rp; s.over = true;
    S.rpLog.push({ d: ymd(), s: s.r.id, m: s.mode, done: s.tasks.filter(t => t.done).length, of: s.tasks.length, turns: s.turns });
    S.rpLog = S.rpLog.slice(-30); save();
    if (!s.lines.some(l => l.me)) { rp = null; changed(); return; }
    setFb(s); changed();
  };
  if (rp && !rp.over) return <Conversation key={rp.id} onFinish={finish} />;
  if (fb && rp === fb) return <Feedback key={fb.id} s={fb} />;
  return <Picker />;
}
