import { useEffect, useRef } from 'react';
import { S } from '../state/store';
import { convert, justComposed, romajiInput } from '../answer/typing';
import { MicButton } from '../speaking/MicButton';

/* A box to type a Japanese answer: romaji turns into kana as you type, あ/ア switches to katakana,
   and a bar of kanji choices appears under it (the typing help is in answer/typing.js; it adds that bar itself).
   onAnswer(typed, input) on Check; onSkip on "I don't know" (noSkip: no such button); disabled: buttons off while checking.
   Same markup as ansBox() there. */
export function AnswerBox({ onAnswer, onSkip, noSkip, disabled }) {
  const inp = useRef(null);
  useEffect(() => {
    inp.current.focus(); romajiInput(inp.current);
    /* the kanji choices bar is added after the form outside React: take it away with the box */
    const bar = inp.current.form && inp.current.form.nextElementSibling;
    return () => { if (bar && bar.classList.contains('kbar')) bar.remove(); };
  }, []);
  const submit = e => {
    e.preventDefault();
    const el = inp.current;
    if (justComposed(el)) return;
    if (S.romaji) el.value = convert(el.value, true);
    if (!el.value.trim()) return;
    onAnswer(el.value, el);
  };
  return (
    <>
      <form className="ans" id="af" onSubmit={submit}>
        <input ref={inp} type="text" id="ai" autoComplete="off" autoCapitalize="off" spellCheck="false" lang="ja" placeholder={S.romaji ? 'type romaji or Japanese' : '日本語で'} />
        {S.romaji && <button type="button" className="kk" id="kk" aria-pressed="false" title="Switch hiragana / katakana (or hold Shift for katakana)">あ</button>}
        <button className="pri" disabled={disabled}>Check</button>
      </form>
      {/* or say it: what's heard fills the box, then Check */}
      <div className="row ansmic"><MicButton id="amic" label="Say it instead" onText={(t, final) => { const el = inp.current; if (!el) return; el.value = t; if (final) el.focus(); }} /></div>
      {!noSkip && <div className="row"><button id="idk" disabled={disabled} onClick={onSkip}>I don't know</button>{S.romaji && <span className="mute small">あ/ア switches to katakana · or hold Shift while typing</span>}</div>}
    </>
  );
}
