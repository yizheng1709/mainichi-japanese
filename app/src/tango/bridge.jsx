/* Lets the legacy tab switcher draw the React Tango tab (opening it shows all lists). */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { TangoTab } from './TangoTab';

let n = 0;
export function renderTango() { mount($('#v-tango'), <TangoTab key={++n} />); }
