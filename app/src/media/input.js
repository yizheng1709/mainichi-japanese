/* Real-Japanese input tracker: minutes per day of active listening, passive listening and reading.
   Stored in S.inp: {goal, log: {date: {a, p, r}}, notes: [{d, k, m, t, at}], timer: {start, k, t} | null} */
import { S, save } from '../state/store';
import { ymd } from '../lib/util';

export const IK = { a: ["Active listening", "var(--ind2)"], p: ["Passive listening", "var(--warn)"], r: ["Reading", "var(--ok)"] };
export const inpDay = (d = ymd()) => S.inp.log[d] || { a: 0, p: 0, r: 0 };
export const inpTot = (d = ymd()) => { const x = inpDay(d); return (x.a || 0) + (x.p || 0) + (x.r || 0); };
export const inpAll = () => Object.keys(S.inp.log).reduce((a, d) => a + inpTot(d), 0);
export const fmtH = m => m < 60 ? m + " min" : (m / 60).toFixed(m < 600 ? 1 : 0) + " h";
/* the last n days, oldest first */
export const lastDays = n => [...Array(n)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1) + i); return ymd(d); });
/* hours milestones, in minutes */
export const MILESTONES = [600, 1500, 3000, 6000, 15000, 30000, 60000];
export const GOALS = [10, 15, 20, 30, 45, 60];
export const TIMER_CAP = 240;

/* log m minutes of kind k (a, p or r), with an optional title */
export function inpAdd(k, m, title) {
  m = Math.round(m); if (!(m > 0)) return;
  const d = ymd(), x = S.inp.log[d] = S.inp.log[d] || { a: 0, p: 0, r: 0 };
  x[k] = (x[k] || 0) + m;
  S.inp.notes.unshift({ d, k, m, t: String(title || "").slice(0, 80), at: Date.now() });
  S.inp.notes = S.inp.notes.slice(0, 200);
  save();
}
/* remove the i-th logged entry and its minutes */
export function inpDelete(i) {
  const n = S.inp.notes[i], x = S.inp.log[n.d];
  if (x) x[n.k] = Math.max(0, (x[n.k] || 0) - n.m);
  S.inp.notes.splice(i, 1);
  save();
}
/* days in a row at the goal, counting today only once it's met */
export function inpStreak() { let n = 0; const d = new Date(); if (inpTot(ymd(d)) < S.inp.goal) d.setDate(d.getDate() - 1); while (inpTot(ymd(d)) >= S.inp.goal) { n++; d.setDate(d.getDate() - 1); } return n; }
export function inpBest() { const ds = Object.keys(S.inp.log).filter(d => inpTot(d) >= S.inp.goal).sort(); let best = 0, run = 0, prev = null; for (const d of ds) { const t = new Date(d + "T12:00"); run = prev && (t - prev) < 1.5 * 864e5 ? run + 1 : 1; best = Math.max(best, run); prev = t; } return best; }
/* one line for the tutor */
export function inpSummary() {
  const wk = lastDays(7).reduce((a, d) => a + inpTot(d), 0);
  return `goal ${S.inp.goal} min/day; today ${inpTot()} min; last 7 days ${wk} min; total ${fmtH(inpAll())}; streak ${inpStreak()} days. Recent: ${S.inp.notes.filter(n => n.t).slice(0, 5).map(n => n.t + " (" + IK[n.k][0].toLowerCase() + ", " + n.d + ")").join("; ") || "no titles logged"}`;
}
/* the today ring's numbers: minutes, goal, how full, streak */
export function ringData() { const t = inpTot(), g = S.inp.goal; return { t, g, f: Math.min(1, t / g), st: inpStreak(), running: !!S.inp.timer }; }
/* the ring as an HTML string, for Today (not in React yet) */
export function ringHTML() {
  const { t, g, f, st, running } = ringData(), r = 26, c = 2 * Math.PI * r;
  return `<button class="ring" id="ring" aria-label="Real Japanese today: ${t} of ${g} minutes"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="rbg"/><circle cx="32" cy="32" r="${r}" class="rfg ${t >= g ? "met" : ""}" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/></svg><span><b>${t} / ${g} min</b> of real Japanese today${running ? ' · <span class="live">timer running</span>' : ""}<br><span class="mute small">${t >= g ? "Goal met. " : ""}Streak ${st} day${st === 1 ? "" : "s"} · ${fmtH(inpAll())} total</span></span></button>`;
}
