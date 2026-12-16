/* Lets the legacy tab switcher draw the React Tutor & settings tab. */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { TutorTab } from './TutorTab';

let n = 0;
export function renderTutor() { mount($('#v-tutor'), <TutorTab key={++n} />); }
