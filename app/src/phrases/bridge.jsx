/* Lets the legacy tab switcher draw the React Phrases tab (opening it starts with no filters, as before). */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { PhrasesTab } from './PhrasesTab';

let n = 0;
export function renderDeck() { mount($('#v-deck'), <PhrasesTab key={++n} />); }
