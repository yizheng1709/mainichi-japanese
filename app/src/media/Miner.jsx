import { useState } from 'react';
import { S, save, vAdd, VID, useProgress } from '../state/store';
import { registerRP } from '../state/items';
import { VOC } from '../data/vocab';
import { plain } from '../lib/japanese';
import { ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { seenK } from '../lib/kanjiLog';
import { say } from '../audio/speech';
import { caps } from '../state/claude';

/* Sentence mining: paste a line from a show, manga, song or game; Claude breaks it down (words, grammar, nuance),
   and the sentence and its words become review cards.
   S.mine = [{id, jp, en, src, d, words: [[jp, en]], grammar: [[point, explanation]], nuance}] (newest first) */
const MAX = 200;
const wordId = jp => { const p = plain(jp), v = VOC.find(x => plain(x[2]) === p); return v ? VID(v) : 'r:' + p; };
function addWord(jp, en) {
  const id = wordId(jp);
  if (id.startsWith('r:')) { S.rpw[id] = { jp, en, src: 'mine' }; registerRP(id); }
  vAdd(id); seenK(jp);
}
/* a sentence card reviews like a saved word: Japanese on the front, its meaning on the back */
function addSentence(m) {
  const id = 'r:' + plain(m.jp);
  S.rpw[id] = { jp: m.jp, en: m.en, src: 'mine' }; registerRP(id); vAdd(id); seenK(m.jp);
  return id;
}

async function breakDown(text, src) {
  return caps.sample.json(`A learner of Japanese (relearning; intermediate) found this line in real Japanese media${src ? ` (${src})` : ''}:
「${text}」
Break it down for them. Return JSON: {"jp": "the line with furigana markup on every word with kanji, like {漢字|かんじ} or {食|た}べる", "en": "natural English translation", "words": [{"jp": "dictionary form with furigana markup", "en": "short meaning in this context"}], "grammar": [{"point": "grammar point or ending as written (with furigana markup if it has kanji)", "explain": "one or two sentences"}], "nuance": "who would say this and how it sounds: register (casual/polite/rough), slang, contractions, the feeling; 1–3 sentences"}.
List the 3–8 words most worth learning (skip particles and very basic words), and 1–3 grammar points. Keep explanations short and plain.`);
}

function Result({ m, onSaved }) {
  useProgress();
  const [pick, setPick] = useState(() => m.words.map(w => !S.items[wordId(w[0])]));
  const saved = !!S.items['r:' + plain(m.jp)];
  const keep = () => {
    addSentence(m); m.words.forEach((w, i) => { if (pick[i]) addWord(w[0], w[1]); });
    if (!S.mine.some(x => x.id === m.id)) S.mine = [m, ...S.mine].slice(0, MAX);
    save(); onSaved && onSaved();
  };
  return (
    <div className="card" id="mres" style={{ marginTop: 12 }}><div className="cbody">
      <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
        <button aria-label="Play" onClick={() => say(m.jp)}><i className="ic i-volume-2" /></button>
        <div><div className="jp" lang="ja" style={{ fontSize: 22 }}><Ruby text={m.jp} /></div><p className="en" style={{ margin: '4px 0 0' }}>{m.en}</p></div>
      </div>
      {m.nuance && <div className="note" id="mnu"><b>How it sounds:</b> <Ruby text={m.nuance} /></div>}
      {m.grammar.length > 0 && <><h3>Grammar</h3>{m.grammar.map((g, i) => <p key={i} className="mgr"><b lang="ja"><Ruby text={g[0]} /></b> · <Ruby text={g[1]} /></p>)}</>}
      {m.words.length > 0 && <><h3>Words <span className="mute small">· ticked ones go into your reviews</span></h3>
        {m.words.map((w, i) => { const inR = !!S.items[wordId(w[0])]; return (
          <label key={i} className="drow mw" style={{ cursor: inR ? 'default' : 'pointer' }}>
            <input type="checkbox" data-mw={i} checked={inR || pick[i]} disabled={inR || saved} onChange={e => setPick(p => p.map((x, j) => j === i ? e.target.checked : x))} />
            <div><div className="j" lang="ja"><Ruby text={w[0]} /></div><div className="m">{w[1]}{inR ? ' · in reviews' : ''}</div></div><span />
          </label>); })}</>}
      <div className="row" style={{ marginTop: 10 }}>
        <button className="pri" id="mkeep" disabled={saved} onClick={keep}>{saved ? 'Saved to reviews ✓' : 'Save sentence + ticked words'}</button>
      </div>
    </div></div>
  );
}

export function Miner() {
  useProgress();
  const [text, setText] = useState(''), [src, setSrc] = useState(''), [mean, setMean] = useState('');
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [cur, setCur] = useState(null), [list, setList] = useState(false);
  const go = async () => {
    const t = text.trim(); if (!t) return;
    setErr(''); setCur(null);
    if (!caps.sample) {
      if (!mean.trim()) { setErr('Add what it means (Claude can explain it for you when the app runs inside Claude).'); return; }
      setCur({ id: 'm' + Date.now(), jp: t, en: mean.trim(), src: src.trim(), d: ymd(), words: [], grammar: [], nuance: '' }); return;
    }
    setBusy(true);
    let r = null; try { r = await breakDown(t, src.trim()); } catch (e) {}
    setBusy(false);
    if (!r || !r.jp || !r.en) { setErr("Claude couldn't break that down just now. Try again in a moment."); return; }
    setCur({ id: 'm' + Date.now(), jp: String(r.jp), en: String(r.en), src: src.trim(), d: ymd(),
      words: (r.words || []).map(w => [String(w.jp || ''), String(w.en || '')]).filter(w => w[0]).slice(0, 8),
      grammar: (r.grammar || []).map(g => [String(g.point || ''), String(g.explain || '')]).filter(g => g[0]).slice(0, 3),
      nuance: String(r.nuance || '') });
  };
  const del = id => { S.mine = S.mine.filter(x => x.id !== id); save(); };
  return (
    <div className="card" id="miner" style={{ margin: '16px 0' }}><div className="ctop read"><span>Sentence mining</span><span>{S.mine.length} mined</span></div><div className="cbody">
      <p className="small mute" style={{ marginTop: 0 }}>Heard or read a line you want to keep? Paste it here.{caps.sample ? ' Claude breaks it down, and it becomes a review card with its words.' : ''}</p>
      <textarea id="mtext" lang="ja" rows={2} placeholder="e.g. マジで？　もう終わっちゃったの？" value={text} onChange={e => setText(e.target.value)} style={{ width: '100%', fontSize: 18 }} />
      <div className="row">
        <input id="msrc" placeholder="Where from? (optional, e.g. Frieren ep 3)" value={src} onChange={e => setSrc(e.target.value)} style={{ flex: 1, minWidth: 180 }} />
        {!caps.sample && <input id="mmean" placeholder="What it means" value={mean} onChange={e => setMean(e.target.value)} style={{ flex: 1, minWidth: 180 }} />}
        <button className="pri" id="mgo" disabled={busy || !text.trim()} onClick={go}>{busy ? 'Claude is reading it…' : caps.sample ? 'Break it down' : 'Make a card'}</button>
      </div>
      {err && <p className="note" id="merr">{err}</p>}
      {cur && <Result key={cur.id} m={cur} onSaved={() => { setText(''); setMean(''); }} />}
      {S.mine.length > 0 && <>
        <button className="lnk" id="mlist" onClick={() => setList(x => !x)}>{list ? 'Hide' : 'Show'} your mined sentences ({S.mine.length})</button>
        {list && <div id="mlistv">{S.mine.map(m => (
          <div key={m.id} className="drow"><button aria-label="Play" onClick={() => say(m.jp)}><i className="ic i-volume-2" /></button>
            <div><div className="j" lang="ja" style={{ fontSize: 17 }}><Ruby text={m.jp} /></div><div className="m">{m.en}{m.src ? ' · ' + m.src : ''}</div></div>
            <div className="dst"><button data-mo={m.id} onClick={() => { setCur(m); window.scrollTo({ top: document.getElementById('miner').offsetTop, behavior: 'smooth' }); }}>Open</button><button data-md={m.id} onClick={() => del(m.id)}>Remove from list</button></div>
          </div>))}</div>}
      </>}
    </div></div>
  );
}
