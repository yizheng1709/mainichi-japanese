import { useEffect, useReducer, useState } from 'react';
import { createPortal } from 'react-dom';
import { S, save, useProgress } from '../state/store';
import { SCHEMES, applyScheme } from './schemes';
import { speakWith, voiceOptions, voices } from '../audio/speech';
import { show } from '../app/nav';
import { summary } from '../state/summary';

/* the progress summary to paste into a chat with the tutor */
function TutorBox() {
  const [msg, setMsg] = useState('');
  const text = summary();
  const copy = async () => {
    try { await navigator.clipboard.writeText(summary()); setMsg('Copied.'); }
    catch (e) { document.getElementById('sum').select(); setMsg('Selected — press Ctrl/Cmd+C.'); }
  };
  return (
    <>
      <h2>Practice with your tutor</h2>
      <p>Open a chat with the <b>japanese-tutor</b> Skill turned on and say <i>"Let's practice"</i>. If the tutor can't read your progress on its own, copy this and paste it in.</p>
      <textarea id="sum" readOnly value={text} />
      <div className="row"><button className="pri" id="cp" onClick={copy}>Copy progress</button><span id="cpm" className="mute small">{msg}</span></div>
    </>
  );
}

/* a setting row with a select */
function Setting({ id, label, value, options, onChange }) {
  return (
    <div className="set"><label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={e => onChange(e.target.value)}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
    </div>
  );
}

/* Voice A or B: Claude voices (inside Claude) and this device's Japanese voices; a saved voice that isn't here stays listed */
function VoiceSetting({ k, label }) {
  const opts = voiceOptions(), saved = S[k];
  const list = opts.length ? opts : [{ value: '', label: 'No Japanese voice found' }];
  const missing = !list.some(o => o.value === saved);
  return (
    <div className="set"><label htmlFor={k}>{label}</label>
      <span className="row" style={{ margin: 0 }}>
        <select id={k} value={saved} onChange={e => { S[k] = e.target.value; save(); }}>
          {missing && <option value={saved}>{saved.startsWith('claude:') ? 'Claude voice (not available here)' : 'Saved voice (not on this device)'}</option>}
          {list.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <button data-test={k} onClick={() => speakWith(S[k], 'いらっしゃいませ。何名様ですか？')}>Test</button>
      </span>
    </div>
  );
}

/* "Erase all progress?" */
function ResetDialog({ onClose }) {
  const erase = () => {
    Object.assign(S, { items: {}, log: {}, kanji: {}, gDone: [], gScores: {}, jScores: {}, inp: { goal: 15, log: {}, notes: [], timer: null }, gDate: null, cDone: [], cLast: null, kw: {}, theme: null, placed: false, ach: {}, ax: { ob: 0, owl: 0, bird: 0, pd: {} }, achInit: false });
    save(); onClose(); show('today');
  };
  return createPortal(
    <div className="dlg"><div role="dialog" aria-modal="true"><p><b>Erase all progress?</b> This can't be undone.</p>
      <div className="row"><button className="red" id="yy" onClick={erase}>Erase</button><button id="nn" onClick={onClose}>Cancel</button></div></div></div>,
    document.body);
}

/* the Tutor & settings tab */
export function TutorTab() {
  useProgress();
  const [, voicesArrived] = useReducer(x => x + 1, 0);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    voices.changed = voicesArrived;
    try { speechSynthesis.onvoiceschanged = voicesArrived; } catch (e) {}
    return () => { voices.changed = () => {}; };
  }, []);
  const set = (k, v) => { S[k] = v; save(); };
  return (
    <>
      <TutorBox />
      <h2>Settings</h2>
      <Setting id="kaf" label="Kanji choices while typing" value={S.kaf !== false ? '1' : '0'} options={[['1', 'On'], ['0', 'Off']]} onChange={v => set('kaf', v === '1')} />
      <Setting id="rom" label="Turn typed romaji into kana" value={S.romaji ? '1' : '0'} options={[['1', 'On'], ['0', 'Off (I use a Japanese keyboard)']]} onChange={v => set('romaji', v === '1')} />
      <Setting id="sch" label="Color scheme" value={S.scheme || 'matcha'} options={Object.entries(SCHEMES).map(([k, v]) => [k, v.n])} onChange={v => { S.scheme = v; applyScheme(); save(); }} />
      <VoiceSetting k="va" label="Voice A" />
      <VoiceSetting k="vb" label={<>Voice B <span className="mute small">(alternates with A; the second speaker in dialogues)</span></>} />
      <details className="note"><summary><b>Get better Mac voices (free)</b></summary><ol className="small">
        <li>Open <b>System Settings → Accessibility → Read &amp; Speak</b> (called <b>Spoken Content</b> on older macOS). Can't find it? Type <b>system voice</b> in the System Settings search box.</li>
        <li>Next to <b>System voice</b>, open the menu and choose <b>Manage Voices…</b></li>
        <li>Pick <b>Japanese</b>, then download <b>Kyoko (Enhanced)</b> (female) and <b>Otoya (Enhanced)</b> (male). Premium versions, if listed, sound even better.</li>
        <li>Quit and reopen Claude (or your browser), then choose them here as Voice A and B. Voices marked ★ are the higher-quality ones.</li></ol>
        <p className="small mute">Mac voices live on each device, so set them again on a new computer. If a chosen voice isn’t on a device, that device uses its default Japanese voice.</p></details>
      <Setting id="rt" label="Voice speed" value={String(S.rate)} options={[[0.75, 'Slow'], [0.9, 'Relaxed'], [1, 'Natural'], [1.15, 'Fast']].map(([v, l]) => [String(v), l])} onChange={v => set('rate', +v)} />
      <div className="set"><span>Redo placement test{S.placement && <> <span className="mute small">(last: {S.placement.score}/{S.placement.of} on {S.placement.date})</span></>}</span><button id="rp2" onClick={() => { S.placed = false; save(); show('today'); }}>Redo</button></div>
      <div className="set"><span>Erase all progress</span><button className="red" id="rs" onClick={() => setConfirm(true)}>Reset</button></div>
      {confirm && <ResetDialog onClose={() => setConfirm(false)} />}
      <h2>Why this works</h2>
      <ul className="small">
        <li><b>Spaced repetition</b>: each phrase returns just before you'd forget it, the strongest-evidence memory technique.</li>
        <li><b>Active recall</b>: you produce Japanese from English instead of picking tiles, which builds speaking far better than recognizing.</li>
        <li><b>Whole phrases, not lone words</b>: you learn what people actually say, with casual forms beside them.</li>
        <li><b>Lots of real input you can mostly follow</b>: dialogues at your level and real media.</li>
        <li><b>Feedback on your own sentences</b>: Claude checks what you type and the tutor corrects your speaking.</li>
      </ul>
    </>
  );
}
