/* Lets the legacy tab switcher draw the React Today tab. */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { TodayTab } from './TodayTab';
import { onShow } from './session';

/* opening Today: a session, listening or culture lesson in progress carries on; otherwise home */
export function renderToday() { onShow(); mount($('#v-today'), <TodayTab />); }
