import { useEffect, useRef } from 'react';
import { S } from '../state/store';
import { H } from '../react/legacyHooks';

/* A box to type a Japanese answer: romaji turns into kana as you type, あ/ア switches to katakana,
   and a bar of kanji choices appears under it (the typing help still lives in legacy.js).
   onAnswer(typed) on Check; onSkip on "I don't know". Same markup as ansBox() there. */
export function AnswerBox({ onAnswer, onSkip }) {
  const inp = useRef(null);
  useEffect(() => { inp.current.focus(); H.romajiInput(inp.current); }, []);
  const submit = e => {
    e.preventDefault();
    const el = inp.current;
    if (H.justComposed(el)) return;
    if (S.romaji) el.value = H.convert(el.value, true);
    if (!el.value.trim()) return;
    onAnswer(el.value);
  };
  return (
    <>
      <form className="ans" id="af" onSubmit={submit}>
        <input ref={inp} type="text" id="ai" autoComplete="off" autoCapitalize="off" spellCheck="false" lang="ja" placeholder={S.romaji ? 'type romaji or Japanese' : '日本語で'} />
        {S.romaji && <button type="button" className="kk" id="kk" aria-pressed="false" title="Switch hiragana / katakana (or hold Shift for katakana)">あ</button>}
        <button className="pri">Check</button>
      </form>
      <div className="row"><button id="idk" onClick={onSkip}>I don't know</button>{S.romaji && <span className="mute small">あ/ア switches to katakana · or hold Shift while typing</span>}</div>
    </>
  );
}
