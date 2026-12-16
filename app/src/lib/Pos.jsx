import { POS } from './wordTypes';
/* a word-type badge (noun, verb group…); same markup as posHTML() */
export function Pos({ c }) {
  const x = POS[c];
  return x ? <span className={'pos ' + x[2]}>{x[0]} <span lang="ja">{x[1]}</span></span> : null;
}
