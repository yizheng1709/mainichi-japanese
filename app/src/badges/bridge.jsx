/* Lets the legacy tab switcher draw the React Badges tab. */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { BadgesTab } from './Badges';

export function renderBadges() { mount($('#v-badges'), <BadgesTab />); }
