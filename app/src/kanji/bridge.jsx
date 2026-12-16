/* Lets the legacy code use the React kanji components until the screens around them move to React too. */
import { createRef } from 'react';
import { mount, unmount } from '../react/islands';
import { KanjiWriter } from './KanjiWriter';
import { TracePad } from './TracePad';

/* the stroke viewer (Animate / Numbered / Trace) for one kanji, inside box */
export function writer(ch, box) { mount(box, <KanjiWriter key={ch} ch={ch} />); }
export const closeWriter = unmount;

/* a tracing pad in place of svg, for writing practice. o: {guide, msg (element), onDone(misses, hints)}.
   Returns {hint(), showGuide()}. */
export function kTracer(svg, paths, o) {
  const host = document.createElement('div');
  svg.replaceWith(host);
  const pad = createRef();
  let miss = 0, hints = 0;
  const n = paths.length, say = t => { o.msg.textContent = t; };
  const onStroke = r => {
    if (r.ok) { if (r.next < n) say(`Good. Stroke ${r.next + 1} of ${n}.`); return; }
    miss++;
    say(r.reversed ? 'Right stroke, wrong direction. Strokes run top to bottom and left to right.' : `That isn’t stroke ${r.index + 1}. The red dot shows where it starts.`);
  };
  const draw = guide => mount(host, <TracePad ref={pad} paths={paths} guide={guide} onStroke={onStroke} onDone={() => o.onDone(miss, hints)} />);
  draw(o.guide);
  say(o.guide ? `Trace stroke 1 of ${n}.` : `Write it from memory: stroke 1 of ${n}.`);
  return {
    hint() { if (pad.current && pad.current.hint()) hints++; },
    showGuide() { draw(true); },
  };
}
