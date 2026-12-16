/* Tango word lists: id -> {name, group}; plus two lists for words saved elsewhere */
import { VGROUPS } from '../data/vocab';
export const VLIST = {};
VGROUPS.forEach(g => g[2].forEach(l => { VLIST[l[0]] = { name: l[1], group: g[1] }; }));
