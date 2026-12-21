import { useEffect, useState } from 'react';
import { S, save } from '../state/store';
import { ITEM } from '../state/items';
import { ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { plain, kana, norm } from '../lib/japanese';
import { charDiff, diffScore } from '../lib/diff';
import { say } from '../audio/speech';
import { seenK } from '../lib/kanjiLog';
import { AnswerBox } from '../quiz/AnswerBox';
import { pickPhrases } from './SpeakDrill';

/* Dictation: hear a phrase, type exactly what you heard (kana, or kanji if you know it). No meaning on screen first.
   Checks it letter by letter: missed sounds are marked, extra ones struck out. S.dct = {date: {n, ok}} */
const N = 8, SLOW = 0.7;
const VERDICT = { correct: 'Correct', close: 'Close', wrong: 'Not yet' };
const hasKanji = s => /[\u4e00-\u9fff々]/.test(s);

/* compare against the kana reading, or the written form when you typed kanji; casual and textbook forms count too */
export function checkDictation(it, typed) {
  const t = norm(typed), useK = hasKanji(typed);
  const forms = [it.jp, it.tb, ...String(it.cas || '').split('/')].filter(Boolean);
  const targets = forms.map(f => norm(useK ? plain(f) : kana(f))).filter(Boolean);
  let best = null;
  for (const b of targets) { const d = charDiff(t, b), sc = diffScore(d, b); if (!best || sc > best.score) best = { d, score: sc, b }; }
  const v = t === best.b ? 'correct' : best.score >= 0.75 ? 'close' : 'wrong';
  return { v, ...best };
}

function Card({ it, slow, n, of, onNext }) {
  const [res, setRes] = useState(null), [plays, setPlays] = useState(1);
  const rate = slow ? SLOW : undefined;
  useEffect(() => { say(it.jp, { voice: 'a', rate }); }, [it.id]);
  const play = r => { setPlays(p => p + 1); say(it.jp, { voice: 'a', rate: r }); };
  const check = typed => {
    const r = checkDictation(it, typed); setRes({ ...r, you: typed }); seenK(it.jp);
    const d = S.dct[ymd()] || (S.dct[ymd()] = { n: 0, ok: 0 }); d.n++; if (r.v === 'correct') d.ok++; save();
  };
  return (
    <div className="card"><div className="ctop dict"><span>Dictation · type what you hear</span><span>{n} of {of}</span></div><div className="cbody" id="dct">
      <div className="row">
        <button className="play" id="dplay" aria-label="Play again" onClick={() => play(rate)}><i className="ic i-play" /></button>
        <button id="dslow" onClick={() => play(SLOW)}>Slower</button>
        <span className="mute small">Played {plays}×</span>
      </div>
      {!res && <AnswerBox onAnswer={check} onSkip={() => { setRes({ v: 'wrong', d: null, you: '' }); seenK(it.jp); }} />}
      {res && <>
        <div className={'verdict ' + res.v} id="dres"><b>{VERDICT[res.v]}</b>
          {res.d && res.v !== 'correct' && <span className="dif" lang="ja" id="ddiff">{res.d.map(([c, k], i) => <span key={i} className={k === 'same' ? undefined : k === 'extra' ? 'x' : 'm'}>{c}</span>)}</span>}
          {res.d && res.v !== 'correct' && <span className="small mute"><br />Underlined: sounds you missed · struck out: extra</span>}
          {res.v === 'correct' && 'Every sound right.'}
        </div>
        <div className="jp" lang="ja" id="djp" style={{ marginTop: 10 }}><Ruby text={it.jp} /></div>
        <p className="en">{it.en}</p>
        <div className="row"><button id="dagain" onClick={() => play(rate)}><i className="ic i-volume-2" />Hear it again</button><button className="pri" id="dnext" onClick={() => onNext(res.v === 'correct')}>{n < of ? 'Next' : 'Finish'}</button></div>
      </>}
    </div></div>
  );
}

export function Dictation({ steps, onHome }) {
  const [ids, setIds] = useState(() => pickPhrases()), [i, setI] = useState(0), [right, setRight] = useState(0), [done, setDone] = useState(false), [slow, setSlow] = useState(false);
  if (done) return <>{steps}<div className="card"><div className="ctop dict"><span>Dictation</span><span>done</span></div><div className="cbody" id="ddone">
    <p className="prompt">{right} / {ids.length} exactly right</p>
    <div className="row"><button className="pri" id="dmore" onClick={() => { setIds(pickPhrases()); setI(0); setRight(0); setDone(false); }}>Another round</button><button id="dhome" onClick={onHome}>Done</button></div>
  </div></div></>;
  return <>{steps}
    <div className="row" style={{ margin: '0 0 8px' }}><label className="small"><input type="checkbox" id="dslowall" checked={slow} onChange={e => setSlow(e.target.checked)} /> Play slower</label><span className="mute small">Type in kana or kanji. Romaji turns into kana.</span></div>
    <Card key={ids[i]} it={ITEM[ids[i]]} slow={slow} n={i + 1} of={ids.length} onNext={ok => { if (ok) setRight(r => r + 1); if (i + 1 < ids.length) setI(i + 1); else setDone(true); }} />
  </>;
}
