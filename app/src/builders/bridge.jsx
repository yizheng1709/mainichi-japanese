/* Lets the legacy code show the React Builders tab, and the order builder under phrase cards and in Phrases. */
import { $ } from '../lib/dom';
import { mount, unmount } from '../react/islands';
import { BuildersTab, OrderBuilder } from './Builders';

let n = 0;
/* opening the tab shows the builder you used last, fresh */
export function renderBuild() { mount($('#v-build'), <BuildersTab key={++n} />); }
/* the order builder inside el, starting at place pk; close it with closeOrderBuilder(el) */
export function mountOB(el, pk) { mount(el, <OrderBuilder key={++n} place={pk} />); }
export const closeOrderBuilder = unmount;
