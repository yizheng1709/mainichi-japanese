import { useRef, useState } from 'react';
import { S, save, vAdd, VID, useProgress } from '../state/store';
import { registerRP } from '../state/items';
import { STORIES } from '../data/stories';
import { VOC } from '../data/vocab';
import { plain, kana } from '../lib/japanese';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { seenK } from '../lib/kanjiLog';
import { say } from '../audio/speech';
import { caps } from '../state/claude';

/* Graded reading: short stories N4 → N2 with tap-to-look-up words, reading speed, and questions.
   S.rd = {story id: {s: right, n: questions, cpm: characters a minute, d: date}}; S.rdc = stories Claude wrote for you */
const LV = [4, 3, 2];
const marks = s => s.split(/(<[^<>]+>)/);
/* characters you actually read (no spaces or punctuation) */
const chars = st => st.p.map(p => plain(p[0]).replace(/[<>\s、。「」！？…・（）()]/g, '')).join('').length;
const allStories = () => [...S.rdc, ...STORIES];

/* a word saved from a story becomes a review item (a Tango word if it is one, else "From reading") */
function addWord(g) {
  const jp = g[1] || g[0], p = plain(jp), v = VOC.find(x => plain(x[2]) === p), id = v ? VID(v) : 'r:' + p;
  if (!v) { S.rpw[id] = { jp, en: g[2], src: 'read' }; registerRP(id); }
  vAdd(id); seenK(jp); save();
}
const inReviews = g => { const p = plain(g[1] || g[0]), v = VOC.find(x => plain(x[2]) === p); return !!S.items[v ? VID(v) : 'r:' + p]; };

function Para({ text, gloss, onWord }) {
  return <>{marks(text).map((x, i) => {
    if (!x.startsWith('<')) return <Ruby key={i} text={x} />;
    const k = plain(x.slice(1, -1)), g = gloss.find(w => plain(w[0]) === k);
    return g ? <span key={i} className="lk" role="button" tabIndex={0} data-lk={k} onClick={() => onWord(g)} onKeyDown={e => { if (e.key === 'Enter') onWord(g); }}><Ruby text={x.slice(1, -1)} /></span> : <Ruby key={i} text={x.slice(1, -1)} />;
  })}</>;
}

function Story({ st, onBack, onNext }) {
  useProgress();
  const t0 = useRef(Date.now());
  const [all, setAll] = useState(false), [en, setEn] = useState(false), [word, setWord] = useState(null);
  const [done, setDone] = useState(null); // {secs, cpm} once you've read it
  const [qs] = useState(() => st.q.map(([q, o, a]) => { const ord = shuffle(o.map((_, j) => j)); return { q, o: ord.map(j => o[j]), a: ord.indexOf(a) }; }));
  const [ans, setAns] = useState({});
  const right = qs.filter((q, i) => ans[i] === q.a).length, finished = Object.keys(ans).length === qs.length;
  const finish = () => {
    const secs = Math.max(1, Math.round((Date.now() - t0.current) / 1000)), cpm = Math.round(chars(st) / (secs / 60));
    setDone({ secs, cpm }); seenK(...st.p.map(p => p[0].replace(/[<>]/g, '')));
  };
  const answer = (i, j) => {
    if (ans[i] != null) return;
    const a = { ...ans, [i]: j }; setAns(a);
    if (Object.keys(a).length === qs.length) {
      const r = qs.filter((q, k) => a[k] === q.a).length, prev = S.rd[st.id];
      S.rd[st.id] = { s: Math.max(r, prev ? prev.s : 0), n: qs.length, cpm: Math.max(done.cpm, prev ? prev.cpm : 0), d: ymd() }; save();
    }
  };
  return (
    <>
      <div className="row" style={{ margin: '0 0 12px' }}><button id="rdback" onClick={onBack}><i className="ic i-arrow-left" />Stories</button></div>
      <div className="card"><div className="ctop read"><span>N{st.lv} · {st.mine ? 'Written by Claude for you' : 'Graded reading'}</span><span>{chars(st)} characters</span></div><div className="cbody" id="rd">
        <h2 lang="ja" style={{ marginTop: 0 }}><Ruby text={st.title} /></h2>
        <p className="mute small" style={{ marginTop: -6 }}>{st.en}</p>
        <div className="row">
          <button id="rdall" aria-pressed={all} onClick={() => setAll(a => !a)}>{all ? 'Hide readings' : 'Show all readings'}</button>
          <button id="rden" aria-pressed={en} onClick={() => setEn(a => !a)}>{en ? 'Hide English' : 'Show English'}</button>
        </div>
        <p className="mute small">Tap a kanji for its reading, or an underlined word to look it up. The timer started when you opened the story.</p>
        <div className={'rdtext' + (all ? ' allr' : '')} lang="ja">
          {st.p.map(([jp, e], i) => (
            <div key={i} className="rdp">
              <button className="rdplay" data-rp={i} aria-label="Play paragraph" onClick={() => say(jp.replace(/[<>]/g, ''))}><i className="ic i-volume-2" /></button>
              <p><Para text={jp} gloss={st.w} onWord={setWord} /></p>
              {en && <p className="rden mute" lang="en">{e}</p>}
            </div>
          ))}
        </div>
        {!done ? <div className="row"><button className="pri" id="rdfin" onClick={finish}>I've finished reading</button></div> : <>
          <p className="note" id="rdspeed"><b>{Math.floor(done.secs / 60)}:{String(done.secs % 60).padStart(2, '0')}</b> · about <b>{done.cpm}</b> characters a minute. Native readers manage roughly 400–600; it climbs with practice.</p>
          <h3>Questions</h3>
          {qs.map((q, i) => (
            <div key={i} className="q rdq"><p>{i + 1}. <Ruby text={q.q} /></p>
              <div className="opts" data-done={ans[i] != null ? '1' : undefined}>{q.o.map((o, j) => <button key={j} data-o={j} className={ans[i] == null ? undefined : j === q.a ? 'right' : j === ans[i] ? 'bad' : undefined} onClick={() => answer(i, j)}><Ruby text={o} /></button>)}</div>
            </div>
          ))}
          {finished && <div id="rdres"><p className="prompt">{right} / {qs.length}{right === qs.length ? <> · <Ruby text="{完璧|かんぺき}！" /></> : ''}</p>
            <div className="row"><button className="pri" id="rdnext" onClick={onNext}>Next story</button><button onClick={onBack}>All stories</button></div></div>}
        </>}
        {word && <div className="rdlook" role="dialog" aria-label="Word">
          <div><b lang="ja" className="rdw">{plain(word[1] || word[0])}</b> <span lang="ja" className="mute">{kana(word[1] || word[0])}</span><div>{word[2]}</div></div>
          <div className="row">
            <button aria-label="Play" onClick={() => say(word[1] || word[0])}><i className="ic i-volume-2" /></button>
            <button id="rdadd" disabled={inReviews(word)} onClick={() => addWord(word)}>{inReviews(word) ? 'In reviews ✓' : '+ Review'}</button>
            <button aria-label="Close" id="rdx" onClick={() => setWord(null)}><i className="ic i-x" /></button>
          </div>
        </div>}
      </div></div>
    </>
  );
}

/* ask Claude for a new story at a level, in the same shape as the built-in ones */
async function writeStory(lv) {
  const seen = allStories().map(s => s.en).join('; ');
  const r = await caps.sample.json(`Write a short graded-reading story in Japanese for a learner at JLPT N${lv} level (use only grammar and vocabulary up to N${lv}). Topic: an everyday situation or a custom in Japan (not one of: ${seen}). 4 paragraphs of 2–3 sentences, ${lv === 4 ? 'polite です/ます style' : 'plain style (だ/である)'}.
Write every word that has kanji with furigana markup like {漢字|かんじ} or {食|た}べる (kanji in braces, then | and the reading). Wrap 7–9 useful words in angle brackets exactly as they appear, e.g. <{払|はら}った>.
Return JSON: {"title": "Japanese title with furigana markup", "en": "English title", "paragraphs": [{"jp": "...", "en": "natural English translation"}], "words": [{"text": "exactly as wrapped, with markup", "dict": "dictionary form with markup, or empty if the same", "en": "short meaning"}], "questions": [{"q": "comprehension question in English", "options": ["right answer", "wrong", "wrong", "wrong"], "answer": 0}]} with 3 questions.`);
  if (!r || !Array.isArray(r.paragraphs) || !r.paragraphs.length || !Array.isArray(r.questions)) return null;
  const st = { id: 'c' + Date.now(), lv, mine: true, title: String(r.title || 'Story'), en: String(r.en || ''),
    p: r.paragraphs.slice(0, 6).map(x => [String(x.jp || ''), String(x.en || '')]).filter(x => x[0]),
    w: (r.words || []).map(x => [String(x.text || ''), String(x.dict || ''), String(x.en || '')]).filter(x => x[0]),
    q: r.questions.slice(0, 3).map(x => [String(x.q || ''), (x.options || []).map(String).slice(0, 4), Math.max(0, Math.min(3, +x.answer || 0))]).filter(x => x[1].length >= 2) };
  return st.p.length && st.q.length ? st : null;
}

export function ReadingTab() {
  useProgress();
  const [lv, setLv] = useState(() => S.rdLv || 4);
  const [open, setOpen] = useState(null), [n, setN] = useState(0);
  const [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const list = allStories().filter(s => s.lv === lv);
  const go = st => { setOpen(st); setN(x => x + 1); window.scrollTo(0, 0); };
  const next = () => { const rest = list.filter(s => !S.rd[s.id] && s.id !== open.id); const all = allStories().filter(s => !S.rd[s.id] && s.id !== open.id); const nx = rest[0] || all[0]; if (nx) { setLv(nx.lv); go(nx); } else setOpen(null); };
  const ask = async () => {
    setBusy(true); setErr('');
    let st = null; try { st = await writeStory(lv); } catch (e) {}
    setBusy(false);
    if (!st) { setErr("Claude couldn't write a story just now. Try again in a moment."); return; }
    S.rdc = [st, ...S.rdc].slice(0, 12); save(); go(st);
  };
  if (open) return <Story key={n} st={open} onBack={() => setOpen(null)} onNext={next} />;
  const pick = l => { setLv(l); S.rdLv = l; save(); };
  return (
    <>
      <h2><i className="ic i-book-open" /> Reading · <Ruby text="{読|よ}み{物|もの}" /></h2>
      <p className="mute">Short stories about everyday life in Japan. Read the whole thing first, look up only what stops you, then answer the questions. Your reading speed is timed.</p>
      <div className="obtabs" role="group" aria-label="Level">{LV.map(l => <button key={l} type="button" className={'obc' + (l === lv ? ' on' : '')} aria-pressed={l === lv} data-rlv={l} onClick={() => pick(l)}>N{l}</button>)}</div>
      <div id="rdlist">{list.map(s => { const r = S.rd[s.id]; return (
        <button key={s.id} className="drow link" data-rs={s.id} onClick={() => go(s)}>
          <span className="mute small">{r ? '✓' : 'N' + s.lv}</span>
          <div><div className="j" lang="ja"><Ruby text={s.title} /></div><div className="m">{s.en}{s.mine ? ' · by Claude' : ''}{r ? ` · ${r.s}/${r.n} · ${r.cpm} chars/min` : ''}</div></div>
          <span className="chev" aria-hidden="true">›</span>
        </button>); })}</div>
      {caps.sample && <div className="row" style={{ marginTop: 12 }}><button id="rdnew" disabled={busy} onClick={ask}><i className="ic i-sparkles" />{busy ? 'Claude is writing…' : `New N${lv} story from Claude`}</button></div>}
      {err && <p className="note">{err}</p>}
    </>
  );
}
