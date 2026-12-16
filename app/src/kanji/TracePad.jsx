import { forwardRef, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { buzz } from './strokes';

/* the dashed centre lines on every kanji box (109×109, KanjiVG's size) */
export const Grid = () => (
  <>
    <line x1="54.5" y1="2" x2="54.5" y2="107" className="kg" />
    <line x1="2" y1="54.5" x2="107" y2="54.5" className="kg" />
  </>
);

/* Is a drawn stroke (first point a, last point b) the expected one?
   end = [start, finish, length] of the reference stroke. Returns 'ok', 'reversed' or 'wrong'. */
export function judgeStroke([s0, t0, L], a, b) {
  const dd = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
  const tol = L < 15 ? 16 : Math.min(24, Math.max(15, L * 0.3));
  if (dd(a, s0) < tol && (dd(b, t0) < tol + 4 || L < 15)) return 'ok';
  return dd(a, t0) < tol && dd(b, s0) < tol ? 'reversed' : 'wrong';
}

/* A box to draw a kanji in, stroke by stroke, with a finger, pen or mouse.
   - paths: KanjiVG path data, in stroke order
   - guide: show the gray strokes to trace over
   - onStroke({ok, reversed, index, next}): after each stroke; onDone(): after the last one
   - ref.hint(): flash the next stroke and mark where it starts (false if already done)
   Input: one pointer at a time (a palm or second finger is ignored), coalesced points for smooth
   lines, drawn once per frame; a touch the browser cancels is dropped, not scored. */
export const TracePad = forwardRef(function TracePad({ paths, guide = true, label, onStroke, onDone }, ref) {
  const svg = useRef(null), line = useRef(null), guides = useRef([]), ends = useRef([]);
  const pen = useRef({ id: null, pts: [], raf: 0 });
  const next = useRef(0), peekId = useRef(0);
  const [done, setDone] = useState(0);
  const [bad, setBad] = useState(false);
  const [dot, setDot] = useState(null);
  const [peeks, setPeeks] = useState([]);

  useLayoutEffect(() => {
    ends.current = guides.current.slice(0, paths.length).map(p => {
      const L = p.getTotalLength();
      return [p.getPointAtLength(0), p.getPointAtLength(L), L];
    });
  }, [paths]);

  const showDot = () => { const k = next.current; if (k < paths.length) setDot(ends.current[k][0]); };

  useImperativeHandle(ref, () => ({
    hint() {
      const k = next.current;
      if (k >= paths.length) return false;
      showDot();
      const id = ++peekId.current;
      setPeeks(ps => [...ps, { id, k }]);
      setTimeout(() => setPeeks(ps => ps.filter(p => p.id !== id)), 1400);
      return true;
    },
  }), [paths]);

  const pt = e => { const r = svg.current.getBoundingClientRect(); return { x: (e.clientX - r.left) * 109 / r.width, y: (e.clientY - r.top) * 109 / r.height }; };
  const paint = () => { const P = pen.current; P.raf = 0; line.current.setAttribute('points', P.pts.map(q => q.x.toFixed(1) + ',' + q.y.toFixed(1)).join(' ')); };

  const down = e => {
    const P = pen.current;
    if (P.id !== null || next.current >= paths.length || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    P.id = e.pointerId;
    try { svg.current.setPointerCapture(P.id); } catch (_) {}
    P.pts = [pt(e)];
    setBad(false);
    paint();
  };
  const move = e => {
    const P = pen.current;
    if (e.pointerId !== P.id) return;
    e.preventDefault();
    const c = e.nativeEvent.getCoalescedEvents ? e.nativeEvent.getCoalescedEvents() : [];
    (c.length ? c : [e]).forEach(x => P.pts.push(pt(x)));
    if (!P.raf) P.raf = requestAnimationFrame(paint);
  };
  const up = e => {
    const P = pen.current;
    if (e.pointerId !== P.id) return;
    cancelAnimationFrame(P.raf); paint();
    const a = P.pts[0], b = P.pts[P.pts.length - 1];
    P.id = null; P.pts = [];
    const k = next.current, r = judgeStroke(ends.current[k], a, b);
    if (r === 'ok') {
      line.current.setAttribute('points', '');
      setDot(null);
      next.current = k + 1; setDone(k + 1);
      buzz(12);
      onStroke && onStroke({ ok: true, index: k, next: k + 1 });
      if (k + 1 >= paths.length) onDone && onDone();
    } else {
      buzz([30, 40, 30]);
      setBad(true);
      showDot();
      onStroke && onStroke({ ok: false, reversed: r === 'reversed', index: k, next: k });
    }
  };
  const cancel = e => {
    const P = pen.current;
    if (e.pointerId !== P.id) return;
    P.id = null; P.pts = []; cancelAnimationFrame(P.raf); P.raf = 0; paint();
  };

  return (
    <svg ref={svg} className={'ksvg draw' + (guide ? '' : ' noguide')} viewBox="0 0 109 109" role="img" aria-label={label}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel} onContextMenu={e => e.preventDefault()}>
      <Grid />
      {paths.map((d, k) => <path key={k} ref={el => { guides.current[k] = el; }} d={d} className="kguide" />)}
      <g className="kdone">
        {paths.slice(0, done).map((d, k) => <path key={k} d={d} className="ks" />)}
        {peeks.map(p => <path key={'p' + p.id} d={paths[p.k]} className="kpeek" />)}
      </g>
      <polyline ref={line} className={bad ? 'ku bad' : 'ku'} points="" />
      <circle className="khint" r="3.5" cx={dot ? dot.x : -10} cy={dot ? dot.y : -10} />
    </svg>
  );
});
