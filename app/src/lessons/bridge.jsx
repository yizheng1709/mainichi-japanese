/* Lets the legacy code show the React Lessons tab: the list, or a grammar lesson (Today's grammar step). */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { LessonsTab } from './LessonsTab';

let n = 0;
export function renderLibrary() { mount($('#v-library'), <LessonsTab key={++n} />); }
export function openLesson(g) { mount($('#v-library'), <LessonsTab key={++n} start={{ lesson: g }} />); }
