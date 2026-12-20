import { useEffect, useRef, useState } from 'react';
import { canListen, listen, MIC_ERR } from './listen';

/* A mic button: tap, speak Japanese, and onText(text, final, alternatives) gets what was heard (as you speak, then final).
   Hidden where the browser has no speech recognition. */
export function MicButton({ onText, label = 'Say it', id = 'mic', className = '' }) {
  const [on, setOn] = useState(false), [err, setErr] = useState('');
  const stop = useRef(null);
  useEffect(() => () => stop.current && stop.current(), []);
  if (!canListen()) return null;
  const toggle = () => {
    if (on) { stop.current && stop.current(); return; }
    setErr(''); setOn(true);
    stop.current = listen({ onText, onEnd: () => setOn(false), onError: c => { setOn(false); if (c !== 'aborted') setErr(MIC_ERR[c] || "Couldn't listen just now. Try again."); } });
  };
  return <>
    <button type="button" id={id} className={'mic ' + className + (on ? ' on' : '')} aria-pressed={on} onClick={toggle}><i className="ic i-mic" />{on ? 'Listening… tap to stop' : label}</button>
    {err && <p className="note small micerr" role="alert">{err}</p>}
  </>;
}
