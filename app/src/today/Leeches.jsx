import { useState } from 'react';
import { S, save, vAdd, VID, useProgress } from '../state/store';
import { ITEM, registerRP, tagLabel } from '../state/items';
import { LEECH } from '../state/srs';
import { VOC } from '../data/vocab';
import { plain, kana } from '../lib/japanese';
import { Ruby } from '../lib/Ruby';
import { seenK } from '../lib/kanjiLog';
import { say } from '../audio/speech';
import { caps } from '../state/claude';

/* Sticky cards (leeches): cards you keep forgetting after learning them (srs.js flags them after LEECH misses).
   Help for each: a memory hook (from Claude, or your own), breaking a long phrase into smaller cards, pausing it, or starting it fresh.
   S.lh = {id: {t: hook, by: 'claude' | 'me', parts?: [[jp, en]]}}; on the item: leech, leechAt (misses when last dismissed), susp (paused) */
export const leechIds = () => Object.keys(S.items).filter(id => ITEM[id] && S.items[id].leech).sort((a, b) => S.items[b].lapses - S.items[a].lapses);
export const pausedIds = () => Object.keys(S.items).filter(id => ITEM[id] && S.items[id].susp);
const canSplit = it => !it.kr && !it.mcq && !it.conj && plain(it.jp).replace(/[、。！？!?\s]/g, '').length >= 5;

function addPart(jp, en) {
  const p = plain(jp), v = VOC.find(x => plain(x[2]) === p), id = v ? VID(v) : 'r:' + p;
  if (!v && !S.rpw[id]) { S.rpw[id] = { jp, en, src: 'leech' }; registerRP(id); }
  vAdd(id); seenK(jp);
}

/* the help for one sticky card; inReview: shown under the answer in a review */
export function LeechTools({ id, inReview }) {
  useProgress();
  const it = ITEM[id], s = S.items[id], h = S.lh[id];
  const [busy, setBusy] = useState(''), [err, setErr] = useState(''), [mine, setMine] = useState(null);
  if (!it || !s) return null;
  const what = `"${plain(it.jp)}" (reading: ${kana(it.jp)}) meaning "${plain(it.en)}"`;
  const ask = async (kind, prompt, use) => {
    setBusy(kind); setErr('');
    try { const r = await caps.sample.json(prompt, { modelTier: 'default' }); if (!use(r)) throw 0; save(); }
    catch (e) { setErr("Claude couldn't help just now. Try again in a moment."); }
    setBusy('');
  };
  const hook = () => ask('hook', `A learner relearning Japanese keeps forgetting this ${it.kr ? 'kanji reading' : it.tag === 'grammar' ? 'grammar drill answer' : 'word or phrase'}: ${what}. Write ONE short, vivid memory hook in English (at most 2 sentences) that ties the sound or the kanji's parts to the meaning. A funny English sound-alike works well. If there is an obvious thing they likely mix it up with, name it in a few words at the end. Return JSON only: {"hook":"..."}`,
    r => { if (!r || !r.hook) return false; S.lh[id] = { ...(S.lh[id] || {}), t: String(r.hook), by: 'claude' }; return true; });
  const split = () => ask('split', `A learner keeps forgetting this Japanese phrase: ${what}. Split it into 2 to 4 smaller, useful chunks (words or set expressions, in the form used in the phrase) that they can learn one at a time. Mark readings on every kanji as {漢字|かな}, e.g. {予約|よやく}. Return JSON only: {"parts":[{"jp":"...","en":"short English meaning"}]}`,
    r => { const ps = (r && Array.isArray(r.parts) ? r.parts : []).filter(p => p && p.jp && p.en).slice(0, 4); if (!ps.length) return false; ps.forEach(p => addPart(String(p.jp), String(p.en))); S.lh[id] = { ...(S.lh[id] || {}), parts: ps.map(p => [String(p.jp), String(p.en)]) }; return true; });
  const act = f => () => { f(); save(); };
  return (
    <div className="leech" id={'lh-' + id}>
      {!inReview && <div className="lhead"><span className="tag">{tagLabel(it)}</span><span className="mute small">missed {s.lapses} times{s.susp ? ' · paused' : ''}</span></div>}
      {!inReview && <>
        <div className="jp" lang="ja" style={{ fontSize: 24 }}><Ruby text={it.jp} /></div>
        <div className="row" style={{ margin: '2px 0 4px' }}><button className="small" onClick={() => say(it.jp)}><i className="ic i-volume-2" />Play</button><span>{plain(it.en)}</span></div>
      </>}
      {h && h.t && <p className="lhook"><b>{h.by === 'me' ? 'Your hook' : 'Memory hook'}:</b> {h.t}</p>}
      {h && h.parts && <p className="small"><b>Smaller cards added:</b> {h.parts.map((p, i) => <span key={i} lang="ja">{i ? ' · ' : ''}<Ruby text={p[0]} /> <span className="mute">{p[1]}</span></span>)}</p>}
      {mine !== null && <form className="ans" onSubmit={e => { e.preventDefault(); if (mine.trim()) { S.lh[id] = { ...(S.lh[id] || {}), t: mine.trim(), by: 'me' }; save(); } setMine(null); }}>
        <input type="text" className="lhin" autoFocus value={mine} onChange={e => setMine(e.target.value)} placeholder="e.g. 箸 (hashi): you HASH out food with chopsticks" /><button className="pri">Save</button></form>}
      <div className="row lbtns">
        {caps.sample && <button className="lhk" disabled={!!busy} onClick={hook}><i className="ic i-sparkles" />{busy === 'hook' ? 'Thinking…' : h && h.by === 'claude' ? 'Another hook' : 'Memory hook'}</button>}
        <button className="lmine" onClick={() => setMine(h && h.by === 'me' ? h.t : '')}><i className="ic i-pencil" />{h && h.by === 'me' ? 'Edit my hook' : 'Write my own'}</button>
        {caps.sample && canSplit(it) && !(h && h.parts) && <button className="lsplit" disabled={!!busy} onClick={split}><i className="ic i-blocks" />{busy === 'split' ? 'Splitting…' : 'Break it down'}</button>}
        {!inReview && <>
          <button className="lpause" onClick={act(() => { if (s.susp) delete s.susp; else s.susp = true; })}>{s.susp ? 'Resume' : 'Pause it'}</button>
          <button className="lfresh" onClick={act(() => { Object.assign(s, { ivl: 0, ease: 2.5, reps: 0, lapses: 0, leechAt: 0, due: Date.now(), relearn: true, leech: false }); delete s.susp; })}>Start fresh</button>
          <button className="lok" onClick={act(() => { s.leech = false; s.leechAt = s.lapses; })}>It's fine now</button>
        </>}
      </div>
      {err && <p className="note small" role="alert">{err}</p>}
    </div>
  );
}

/* in a review: the hook under the answer, and help when the card is sticky */
export function LeechNote({ id }) {
  useProgress();
  const s = S.items[id], h = S.lh[id];
  if (!s || !(s.leech || (h && h.t))) return null;
  return <div className="note leechnote">{s.leech && <b><i className="ic i-flame" /> Sticky card · missed {s.lapses} times</b>}<LeechTools id={id} inReview /></div>;
}

/* the list on Today */
export function LeechList({ steps, onHome }) {
  useProgress();
  const ids = leechIds(), paused = pausedIds().filter(id => !S.items[id].leech);
  return <>{steps}<div className="card"><div className="ctop leechc"><span>Sticky cards</span><span>{ids.length}</span></div><div className="cbody" id="leeches">
    <p className="small">Cards you've forgotten {LEECH}+ times after learning them. Drilling them harder rarely works; a hook, smaller pieces or a fresh start does. Paused cards stay out of reviews until you resume them.</p>
    {ids.length ? ids.map(id => <LeechTools key={id} id={id} />) : <p className="mute">No sticky cards right now. Nice.</p>}
    {paused.length > 0 && <><p className="small"><b>Paused</b></p>{paused.map(id => <LeechTools key={id} id={id} />)}</>}
    <div className="row"><button className="pri" id="lhome" onClick={onHome}>Done</button></div>
  </div></div></>;
}
