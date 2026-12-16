/* Lets the legacy tab switcher draw the React Quiz tab (opening it shows the settings). */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { QuizTab } from './QuizTab';

let n = 0;
export function renderQuiz() { mount($('#v-quiz'), <QuizTab key={++n} />); }
