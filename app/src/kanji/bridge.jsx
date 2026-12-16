/* Lets the legacy code use the React kanji parts until the screens around them move to React too. */
import { $ } from '../lib/dom';
import { mount, unmount } from '../react/islands';
import { KanjiWriter } from './KanjiWriter';
import { KanjiTab } from './KanjiTab';

/* the stroke viewer (Animate / Numbered / Trace) for one kanji, inside box */
export function writer(ch, box) { mount(box, <KanjiWriter key={ch} ch={ch} />); }
export const closeWriter = unmount;

let n = 0;
/* the Kanji tab: opening it shows the views (a quiz or practice in progress is left), choices are kept */
export function renderKanji() { mount($('#v-kanji'), <KanjiTab key={++n} />); }
