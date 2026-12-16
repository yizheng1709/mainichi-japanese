/* Lets the legacy code use the React kanji parts until the screens around them move to React too. */
import { $ } from '../lib/dom';
import { mount, unmount } from '../react/islands';
import { KanjiWriter } from './KanjiWriter';
import { KanjiTab } from './KanjiTab';
import { WritingPractice } from './WritingPractice';

/* the stroke viewer (Animate / Numbered / Trace) for one kanji, inside box */
export function writer(ch, box) { mount(box, <KanjiWriter key={ch} ch={ch} />); }
export const closeWriter = unmount;

let n = 0;
/* the Kanji tab: opening it shows the views (a quiz or practice in progress is left), choices are kept */
export function renderKanji() { mount($('#v-kanji'), <KanjiTab key={++n} />); }

/* writing practice inside a screen the legacy code draws (Tango). o: {V: container, cue, direct} */
export function kWrite(ks, name, by, back, o) {
  o.V.innerHTML = '<div class="kw-host"></div>';
  mount(o.V.firstChild, <WritingPractice key={++n} ks={ks} name={name} by={by} cue={o.cue} direct={o.direct} onBack={back} onAgain={() => kWrite(ks, name, by, back, o)} />);
}
