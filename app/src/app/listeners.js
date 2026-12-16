/* Page-wide behaviour: tap furigana to show it, grade with keys 1–4 in a session, "All steps", badge links,
   and counting Play / Random in builders toward the Builder badge */
import { S, save } from '../state/store';
import { T as Today } from '../today/session';
import { show } from './nav';

export function installListeners() {
  document.addEventListener('click', e => {
    const r = e.target.closest && e.target.closest('ruby');
    if (r && !r.closest('.board')) r.classList.toggle('on');
    if (e.target.closest('[data-home]')) { Today.phase = 'home'; show('today'); }
    if (e.target.closest('[data-badges],#rankb')) show('badges');
    if (e.target.closest('[data-oba="play"],[data-oba="rand"],[data-bla="play"],[data-bla="rand"]')) { S.ax.ob++; save(); }
  });
  document.addEventListener('keydown', e => {
    const r = e.target.closest && e.target.closest('ruby');
    if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); r.classList.toggle('on'); }
    if (Today.phase === 'session' && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && /^[1-4]$/.test(e.key)) { const b = document.querySelector(`[data-g="${e.key}"]`); if (b) b.click(); }
  });
}
