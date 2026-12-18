import { useState } from 'react';
import { S, save, useProgress } from '../state/store';
import { SC } from '../data/scenarios';
import { RP } from '../data/roleplays';
import { shuffle } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { seenK } from '../lib/kanjiLog';
import { say } from '../audio/speech';
import { show } from '../app/nav';
import { presetRoleplay } from '../roleplay/RoleplayTab';

/* Culture scenarios: a situation, "what do you do or say?", why each choice works or doesn't,
   the phrases to use, and a roleplay to practice. S.cs = {scenario id: right on the first try?} */
export function Scenario({ sc, onBack, onNext }) {
  useProgress();
  const [opts] = useState(() => shuffle(sc.o.slice()));
  const [picked, setPicked] = useState(null);
  const choose = j => {
    if (picked !== null) return;
    setPicked(j);
    if (!(sc.id in S.cs)) S.cs[sc.id] = opts[j][1];
    seenK(...sc.ph.map(p => p[0])); save();
  };
  const r = sc.rp && RP.find(x => x.id === sc.rp);
  return (
    <>
      <div className="row" style={{ margin: '0 0 12px' }}><button id="scback" onClick={onBack}><i className="ic i-arrow-left" />Scenarios</button></div>
      <div className="card"><div className="ctop cult"><span>Culture scenario</span><span>{sc.topic}</span></div><div className="cbody" id="sc">
        <p className="prompt">{sc.title}</p>
        <p><Ruby text={sc.sit} /></p>
        <div className="q"><p><b>{sc.q}</b></p>
          <div className="opts" data-done={picked !== null ? '1' : undefined}>
            {opts.map((o, j) => <button key={j} data-o={j} data-right={o[1] ? '1' : undefined} className={picked === null ? undefined : o[1] ? 'right' : j === picked ? 'bad' : undefined} onClick={() => choose(j)}><Ruby text={o[0]} /></button>)}
          </div>
        </div>
        {picked !== null && <>
          <div className={'verdict ' + (opts[picked][1] ? 'correct' : 'wrong')} id="scwhy"><b>{opts[picked][1] ? 'Good choice' : 'Not quite'}</b><Ruby text={opts[picked][2]} /></div>
          {!opts[picked][1] && <p className="small" id="scbest"><b>Better:</b> <Ruby text={opts.find(o => o[1])[0]} /> — <Ruby text={opts.find(o => o[1])[2]} /></p>}
          <h3>Say it</h3>
          {sc.ph.map(([jp, en], i) => (
            <div key={i} className="drow"><button data-sp={i} aria-label="Play" onClick={() => say(jp)}><i className="ic i-volume-2" /></button>
              <div><div className="j" lang="ja"><Ruby text={jp} /></div><div className="m">{en}</div></div><span /></div>
          ))}
          {sc.tip && <div className="note"><b>Tip:</b> <Ruby text={sc.tip} /></div>}
          <div className="row" style={{ marginTop: 12 }}>
            {r && <button id="scrp" onClick={() => { presetRoleplay(r.id); show('rp'); }}><i className="ic i-drama" />Practice it: {r.name} roleplay</button>}
            <button className="pri" id="scnext" onClick={onNext}>Next scenario</button>
          </div>
        </>}
      </div></div>
    </>
  );
}

export function ScenarioList({ onOpen }) {
  useProgress();
  return (
    <div id="sclist">
      <p className="mute">What would you do? Pick an answer, see why it works (or doesn't), learn the phrases, then try it in a roleplay.</p>
      {SC.map(sc => (
        <button key={sc.id} className="drow link" data-sc={sc.id} onClick={() => onOpen(sc)}>
          <span className="mute small">{sc.id in S.cs ? (S.cs[sc.id] ? '✓' : '○') : ''}</span>
          <div><div className="j" style={{ fontSize: 16 }}>{sc.title}</div><div className="m">{sc.topic}</div></div>
          <span className="chev" aria-hidden="true">›</span>
        </button>
      ))}
    </div>
  );
}
