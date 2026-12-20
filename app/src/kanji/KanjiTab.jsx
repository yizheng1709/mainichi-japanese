import { useEffect, useReducer, useState } from 'react';
import { S, save, vAdd, useProgress } from '../state/store';
import { plain } from '../lib/japanese';
import { esc } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { lexOf, posHTML } from '../lib/wordTypes';
import { KLV } from '../data/kanjiLevels';
import { KCATS, KLVL, lvName, wLv, kcmbLoad, kApp, kwId, kcData } from './levels';
import { KanjiWriter } from './KanjiWriter';
import { KanjiReadings } from './KanjiReading';
import { KanjiQuiz } from './KanjiQuiz';
import { WritingPractice } from './WritingPractice';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { registerRP } from '../state/items';

/* the tab's choices, kept while the app is open: view, sort, JLPT level filter, category, selected kanji */
const K = { view: null, sort: 'new', lv: 'all', cat: 'menu', sel: null, csel: null };
/* with a level picked: words of that level or easier, kanji of exactly that level */
const lvWordOk = l => K.lv === 'all' || (l && l >= K.lv);
const lvKanjiOk = c => K.lv === 'all' || KLVL[c] === K.lv;
const Pencil = () => <i className="ic i-pencil" />;

function Chip({ on, children, ...rest }) {
  return <button type="button" className={'obc' + (on ? ' on' : '')} aria-pressed={!!on} {...rest}>{children}</button>;
}

function ViewTabs({ seen, go }) {
  return (
    <div className="row" role="group" aria-label="Kanji view" style={{ margin: '0 0 6px' }}>
      <Chip on={K.view === 'seen'} data-kv="seen" onClick={() => go(() => { K.view = 'seen'; })}>Seen ({seen})</Chip>
      <Chip on={K.view === 'cat'} data-kv="cat" onClick={() => go(() => { K.view = 'cat'; })}>By category</Chip>
      <Chip on={K.view === 'jlpt'} data-kv="jlpt" onClick={() => go(() => { K.view = 'jlpt'; })}>By JLPT level</Chip>
    </div>
  );
}

/* JLPT level filter; counts = {level: n} */
export function LevelChips({ counts, noAll, go }) {
  return (
    <div className="obtabs" role="group" aria-label="JLPT level" style={{ margin: '6px 0 10px' }}>
      {(noAll ? [] : ['all']).concat([5, 4, 3, 2, 1]).map(l => (
        <Chip key={l} on={K.lv === l} data-klv={l} onClick={() => go(() => { K.lv = l; K.csel = null; K.sel = null; })}>
          {l === 'all' ? 'All' : 'N' + l}{counts ? <> <small>{counts[l] || 0}</small></> : null}
        </Chip>
      ))}
    </div>
  );
}

/* a kanji's detail card: header, how to write it, word lists, then more words */
function Detail({ ch, head, children, have, n }) {
  return (
    <div className="card" style={{ marginBottom: 14 }}>
      <div className="ctop read"><span style={{ fontSize: 22 }}>{ch}</span><span>{head}</span></div>
      <div className="cbody">
        <div className="kwrap" id="kwt"><div className="kwbox"><KanjiWriter key={ch + ':' + n} ch={ch} /></div></div>
        <KanjiReadings ch={ch} />
        {children}
        <MoreWords key={ch + ':' + n} ch={ch} have={have} />
      </div>
    </div>
  );
}

const PlayBtn = ({ jp, ...data }) => <button {...data} aria-label="Play" onClick={() => say(jp)}><i className="ic i-volume-2" /></button>;

/* "More words with X": app words first, then common compounds; level-filtered; + Add puts one in reviews */
export function MoreWords({ ch, have: haveNow }) {
  const [dict, setDict] = useState(undefined);
  const [have] = useState(() => [...haveNow]); // the words shown above, as they were when this list opened (a word you add stays here, ticked)
  useEffect(() => { let live = true; kcmbLoad().then(C => { if (live) setDict(C); }); return () => { live = false; }; }, []);
  if (dict === undefined) return <div id="kcmb"><p className="mute small">Loading common words…</p></div>;
  const Hs = new Set(have), list = [];
  kApp(ch).forEach(w => { const p = plain(w.jp); if (!Hs.has(p)) { Hs.add(p); list.push({ ...w, lv: wLv(w), app: 1 }); } });
  ((dict || {})[ch] || []).forEach(x => { if (!Hs.has(x[0])) { Hs.add(x[0]); list.push({ jp: `{${x[0]}|${x[1]}}`, en: x[2], lv: x[3] }); } });
  const shown = list.filter(w => lvWordOk(w.lv)).slice(0, 24);
  const add = w => { const id = kwId(w); if (id.startsWith('r:') && !w.v) { S.rpw[id] = { jp: w.jp, en: w.en, src: 'kanji' }; registerRP(id); } vAdd(id); seenK(w.jp); save(); };
  return (
    <div id="kcmb">
      <h3>More words with {ch}</h3>
      {!dict && <p className="mute small">Couldn’t load the dictionary. Check your connection and open the kanji again.</p>}
      {shown.length ? <>
        {shown.map((w, i) => { const inR = !!S.items[kwId(w)]; return (
          <div key={i} className="drow"><PlayBtn data-kws={i} jp={w.jp} />
            <div><div className="j"><Ruby text={w.jp} /></div><div className="small mute">{w.en} · <span className="tag" style={{ margin: 0 }}>{lvName(w.lv)}</span>{w.app ? ' · in the app' : ''}</div></div>
            <button type="button" data-kwa={i} style={{ minWidth: 'max-content' }} disabled={inR} aria-label={`Add ${plain(w.jp)} to reviews`} onClick={() => add(w)}>{inR ? '✓' : '+ Add'}</button>
          </div>
        ); })}
        <p className="small mute">Tap a word for its reading. <b>+ Add</b> puts it in your reviews.</p>
      </> : <p className="mute small">{list.length ? 'No words at ' + (K.lv === 'all' ? 'this level' : 'N' + K.lv + ' or easier') + '. Pick All to see them.' : 'No common compounds found.'}</p>}
    </div>
  );
}

const KanjiGrid = ({ children }) => <div className="kgrid">{children}</div>;

/* Seen: every kanji the app has shown you */
function SeenView({ go, tabs, open, n }) {
  let ks = Object.keys(S.kanji);
  if (!ks.length) return <>{tabs}<h2>Kanji you’ve seen</h2><p className="mute">Every kanji the app shows you in lessons, reviews, the placement test and dialogues collects here. None yet. Start a session, or learn by category.</p></>;
  const cnt = { all: ks.length }; ks.forEach(k => { const l = KLVL[k]; if (l) cnt[l] = (cnt[l] || 0) + 1; });
  ks = ks.filter(lvKanjiOk);
  ks.sort(K.sort === 'most' ? (a, b) => S.kanji[b].n - S.kanji[a].n : K.sort === 'old' ? (a, b) => S.kanji[a].f.localeCompare(S.kanji[b].f) : (a, b) => S.kanji[b].f.localeCompare(S.kanji[a].f));
  const name = 'Seen kanji' + (K.lv === 'all' ? '' : ' · N' + K.lv), e = K.sel && S.kanji[K.sel];
  return (
    <>
      {tabs}<LevelChips counts={cnt} go={go} />
      <h2>Kanji you’ve seen: {ks.length}{K.lv === 'all' ? '' : ' at N' + K.lv}</h2>
      <p className="mute small">Everything shown in lessons, reviews, the placement test and dialogues (not the Phrases list). Tap one to see the words it appeared in.</p>
      <div className="filters">
        <button className="pri" id="kwrite" disabled={!ks.length} onClick={() => open({ write: { ks, name, by: null, view: 'seen' } })}><Pencil />Practice writing</button>
        <select id="ksort" aria-label="Sort kanji" value={K.sort} onChange={ev => go(() => { K.sort = ev.target.value; })}>
          <option value="new">Newest first</option><option value="old">Oldest first</option><option value="most">Most seen</option>
        </select>
      </div>
      <div id="kdet">{e && (
        <Detail ch={K.sel} head={`first seen ${e.f} · seen ×${e.n}`} have={e.w} n={n}>
          <h3>Words it appeared in</h3>
          {e.w.length ? e.w.map((w, i) => { const x = S.kw[w] || {}, L = lexOf(w); return (
            <div key={i} className="drow"><PlayBtn data-say={x.r || w} jp={x.r || w} />
              <div><div className="j"><ruby className="on">{w}<rt>{x.r || ''}</rt></ruby></div>
                {L && <div className="wbw" dangerouslySetInnerHTML={{ __html: (L[0] !== w ? `<span class="as">in ${esc(L[0])}</span> ` : '') + posHTML(L[3]) }} />}
                <div className="m">in: <Ruby text={x.p || ''} /></div></div><span /></div>
          ); }) : <p className="mute">Seen on its own; no word reading recorded yet.</p>}
        </Detail>
      )}</div>
      <KanjiGrid>{ks.map(c => <button key={c} data-k={c} aria-pressed={c === K.sel} aria-label={`${c}, seen ${S.kanji[c].n} times`} onClick={() => go(() => { K.sel = c; }, true)}>{c}<small>{lvName(KLVL[c] || 0)} · ×{S.kanji[c].n}</small></button>)}</KanjiGrid>
      {ks.length ? null : <p className="mute">None seen at N{K.lv} yet. Try By JLPT level to learn them.</p>}
    </>
  );
}

/* By category: kanji grouped by where you'd read them, with a quiz per group */
function CategoryView({ go, tabs, open, n }) {
  const d0 = kcData(K.cat), cnt = { all: d0.ks.length }; d0.ks.forEach(k => { const l = KLVL[k]; if (l) cnt[l] = (cnt[l] || 0) + 1; });
  const ks = d0.ks.filter(lvKanjiOk), by = d0.by, seenN = ks.filter(k => S.kanji[k]).length, cat = KCATS.find(c => c[0] === K.cat), q = S.kq[K.cat];
  const ws = K.csel && by[K.csel], wsF = ws ? ws.filter(w => lvWordOk(wLv(w))) : [];
  return (
    <>
      {tabs}
      <p className="mute small">Learn kanji where you'll read them. Most-used first in each group. Tap one for stroke order and the words it's in. ✓ = already seen in the app.</p>
      <div className="obtabs" style={{ margin: '10px 0' }}>{KCATS.map(c => <Chip key={c[0]} on={c[0] === K.cat} data-kc={c[0]} onClick={() => go(() => { K.cat = c[0]; K.csel = null; })}>{c[1]}</Chip>)}</div>
      <LevelChips counts={cnt} go={go} />
      <h2 style={{ marginTop: 6 }}>{cat[1]}: {ks.length} kanji{K.lv === 'all' ? '' : ' at N' + K.lv}</h2>
      <div className="row" style={{ margin: '0 0 10px', alignItems: 'center' }}>
        <button className="pri" id="kquiz" disabled={!d0.ks.length} onClick={() => open({ quiz: K.cat })}>Quiz (10)</button>
        <button id="kwrite" disabled={!ks.length} onClick={() => open({ write: { ks, name: cat[1] + (K.lv === 'all' ? '' : ' · N' + K.lv), by, view: 'cat' } })}><Pencil />Practice writing</button>
        <span className="small mute">{seenN} of {ks.length} seen{q ? ` · Quiz best ${q.best}/${q.of} · last ${q.last}/${q.of}` : ''}</span>
      </div>
      <div id="kdet">{ws && (
        <Detail ch={K.csel} head={`${lvName(KLVL[K.csel] || 0)} · ${ws.length} word${ws.length > 1 ? 's' : ''} in this group`} have={ws.map(w => plain(w.jp))} n={n}>
          <h3>Words with {K.csel}</h3>
          {wsF.length ? wsF.map((w, i) => (
            <div key={i} className="drow"><PlayBtn data-kcs={i} jp={w.jp} /><div><div className="j"><Ruby text={w.jp} /></div><div className="small mute">{w.en} · <span className="tag" style={{ margin: 0 }}>{lvName(wLv(w))}</span></div></div></div>
          )) : <p className="mute small">None at N{K.lv} or easier in this group.</p>}
        </Detail>
      )}</div>
      <KanjiGrid>{ks.map(c => <button key={c} data-kk={c} aria-pressed={c === K.csel} aria-label={`${c}, ${lvName(KLVL[c] || 0)}, in ${by[c].length} words${S.kanji[c] ? ', seen' : ''}`} onClick={() => go(() => { K.csel = c; }, true)}>{c}<small>{S.kanji[c] ? '✓ ' : ''}{lvName(KLVL[c] || 0)} · {by[c].length}</small></button>)}</KanjiGrid>
      {ks.length ? null : <p className="mute">No kanji at this level in this group. Pick another level or All.</p>}
    </>
  );
}

/* By JLPT level: every kanji on one list, commonest first */
function LevelView({ go, tabs, open, n }) {
  if (K.lv === 'all') K.lv = 5;
  const l = K.lv, ks = [...KLV[l]], seenN = ks.filter(k => S.kanji[k]).length, cnt = {}; [5, 4, 3, 2, 1].forEach(x => { cnt[x] = KLV[x].length; });
  const sel = K.sel && ks.includes(K.sel) ? K.sel : null;
  return (
    <>
      {tabs}<LevelChips counts={cnt} noAll go={go} />
      <h2>JLPT N{l}: {ks.length} kanji</h2>
      <p className="mute small">{seenN} of {ks.length} seen. Commonest first. Tap one for stroke order and words. Words are N{l} or easier.</p>
      <div className="row" style={{ margin: '0 0 10px' }}>
        <button className="pri" id="kwrite" onClick={() => open({ write: { ks, name: 'JLPT N' + l, by: null, view: 'jlpt', lv: l } })}><Pencil />Practice writing</button>
        <span className="small mute" style={{ alignSelf: 'center' }}>{ks.filter(k => S.kwp[k]).length} of {ks.length} practiced</span>
      </div>
      <div id="kdet">{sel && <Detail ch={sel} head={`N${l}${S.kanji[sel] ? ' · seen ×' + S.kanji[sel].n : ''}`} have={[]} n={n} />}</div>
      <KanjiGrid>{ks.map(c => <button key={c} data-kl={c} aria-pressed={c === K.sel} aria-label={c + (S.kanji[c] ? ', seen' : '')} onClick={() => go(() => { K.sel = c; }, true)}>{c}<small>{S.kanji[c] ? '✓' : ' '}</small></button>)}</KanjiGrid>
      <p className="small mute">JLPT levels from Jonathan Waller’s JLPT Resources (tanos.co.uk), CC BY. Words from JMdict (EDRDG), CC BY-SA 4.0.</p>
    </>
  );
}

/* the Kanji tab: three views of kanji, a detail card, and the category quiz and writing practice screens */
export function KanjiTab() {
  useProgress();
  const [screen, setScreen] = useState(null); // null (the views) | {quiz: cat} | {write: {...}}
  const [n, step] = useReducer(x => x + 1, 0); // one step per action, like a fresh draw of the tab
  const [scroll, setScroll] = useState(0);
  if (K.view === null) K.view = Object.keys(S.kanji).length ? 'seen' : 'cat';
  /* change the tab's choices and redraw; picked = a kanji was tapped (bring its card into view) */
  const go = (change, picked) => { change(); step(); if (picked) setScroll(s => s + 1); };
  const back = (view, extra) => () => { K.view = view; Object.assign(K, extra); setScreen(null); step(); };

  /* the category view logs the shown words' kanji each time it's drawn with one selected */
  useEffect(() => {
    if (screen || K.view !== 'cat' || !K.csel) return;
    const ws = kcData(K.cat).by[K.csel];
    if (ws) seenK(...ws.filter(w => lvWordOk(wLv(w))).map(w => w.jp));
  }, [n, screen]);
  useEffect(() => { if (scroll) document.getElementById('kdet')?.scrollIntoView({ block: 'nearest' }); }, [scroll]);

  if (screen && screen.quiz) return <KanjiQuiz key={n} cat={screen.quiz} onBack={back('cat', { cat: screen.quiz })} onAgain={step} />;
  if (screen && screen.write) { const w = screen.write; return <WritingPractice key={n} ks={w.ks} name={w.name} by={w.by} onBack={back(w.view, w.lv ? { lv: w.lv } : {})} onAgain={step} />; }
  const open = s => { setScreen(s); step(); };
  const tabs = <ViewTabs seen={Object.keys(S.kanji).length} go={go} />;
  const View = { seen: SeenView, cat: CategoryView, jlpt: LevelView }[K.view];
  return <View go={go} tabs={tabs} open={open} n={n} />;
}
