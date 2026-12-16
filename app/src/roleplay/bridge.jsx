/* Lets the legacy tab switcher draw the React Roleplay tab (a roleplay in progress carries on). */
import { $ } from '../lib/dom';
import { mount } from '../react/islands';
import { RoleplayTab } from './RoleplayTab';

let n = 0;
export function renderRoleplay() { mount($('#v-rp'), <RoleplayTab key={++n} />); }
