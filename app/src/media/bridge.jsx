/* Lets the legacy tab switcher draw the React Real media tab. */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { MediaTab } from './MediaTab';

export function renderMedia() { mount($('#v-media'), <MediaTab />); }
