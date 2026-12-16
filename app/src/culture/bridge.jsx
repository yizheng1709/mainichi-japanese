/* Lets the legacy code show the React Culture tab, and a culture lesson on Today or in Lessons. */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { H } from '../react/legacyHooks';
import { CultureTab } from './CultureTab';
import { CultureLesson, shuffled } from './CultureLesson';

let n = 0;
/* opening the tab starts at the list; filters are kept */
export function renderCulture() { mount($('#v-culture'), <CultureTab key={++n} />); }

/* a lesson inside host (on Today: a Done button after answering, which calls onDone) */
export function showCultureLesson(host, c, { today, onDone }) {
  const lesson = shuffled(c);
  mount(host, <CultureLesson lesson={lesson} footer={answered => today && answered ? <div className="row"><button className="pri" id="cb" onClick={onDone}>Done</button></div> : null} />);
  H.seenK(...c.p, ...c.w.map(w => w[0]));
}
