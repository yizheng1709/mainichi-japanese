/* Mount React components into parts of the page the legacy code still draws ("islands").
   A root whose element the legacy code has since removed is unmounted on the next mount. */
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

const roots = new Map();

export function mount(el, node) {
  for (const [e, r] of roots) if (!e.isConnected && e !== el) { r.unmount(); roots.delete(e); }
  let r = roots.get(el);
  if (!r) { el.textContent = ''; r = createRoot(el); roots.set(el, r); }
  flushSync(() => r.render(node)); // render now, so callers can use refs straight away
  return r;
}

export function unmount(el) {
  const r = roots.get(el);
  if (r) { r.unmount(); roots.delete(el); }
  el.textContent = '';
}
