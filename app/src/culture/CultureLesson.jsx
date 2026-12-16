import { useState } from 'react';
import { S, save } from '../state/store';
import { shuffle, ymd } from '../lib/util';
import { Ruby } from '../lib/Ruby';
import { plan, logLesson } from '../plan/plan';
import { say } from '../audio/speech';

/* a lesson with its question's options in a random order (c.q = [question, options, answer index]) */
export function shuffled(c) {
  const ord = shuffle(c.q[1].map((_, j) => j));
  return { ...c, q: [c.q[0], ord.map(j => c.q[1][j]), ord.indexOf(c.q[2])] };
}

/* mark a culture lesson read (it then shows in the Quiz tab) */
export function markRead(c) {
  if (!S.cDone.includes(c.id)) S.cDone.push(c.id);
  if (c.id === plan().c) S.cLast = ymd(); // today's suggested culture lesson is done
  logLesson('c:' + c.id);
  save();
}

/* one culture mini lesson: text, words with audio, and one question.
   footer(answered): what goes under it (next/previous, Done…) */
export function CultureLesson({ lesson: c, footer }) {
  const [picked, setPicked] = useState(null);
  const answer = j => { if (picked !== null) return; setPicked(j); markRead(c); };
  return (
    <div className="card"><div className="ctop cult"><span>Culture mini lesson</span><span>2–3 min</span></div><div className="cbody">
      <span className="tag">{c.topic}</span><p className="prompt">{c.title}</p>
      {c.p.map((x, i) => <p key={i}><Ruby text={x} /></p>)}
      <h3>Words</h3>
      {c.w.map((w, i) => (
        <div key={i} className="drow"><button data-cw={i} aria-label="Play" onClick={() => say(w[0])}><i className="ic i-volume-2" /></button>
          <div><div className="j"><Ruby text={w[0]} /></div><div className="m">{w[1]}</div></div><span /></div>
      ))}
      <div className="q"><p>{c.q[0]}</p>
        <div className="opts" data-done={picked !== null ? '1' : undefined}>
          {c.q[1].map((o, j) => <button key={j} data-o={j} className={picked === null ? undefined : j === c.q[2] ? 'right' : j === picked ? 'bad' : undefined} onClick={() => answer(j)}>{o}</button>)}
        </div>
      </div>
      <div id="cdone">{footer && footer(picked !== null)}</div>
    </div></div>
  );
}
