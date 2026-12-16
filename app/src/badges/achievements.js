/* Badges: tiered achievements worked out from your progress. Each tier earned is one point toward a rank.
   The badge list itself (ACH) is defined in legacy.js for now, because each badge's value reads
   helpers that still live there; it registers them with defineAchievements(). */
export const TIERN = ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Legend"];
export const RANKS = [[0, "入門", "Newcomer"], [5, "初級", "Beginner"], [15, "中級", "Intermediate"], [28, "上級", "Advanced"], [42, "達人", "Expert"], [56, "名人", "Master"]];

/* {id, ic (icon), n (name), j (Japanese name), u (unit), v() (current value), t (tier thresholds)} */
export const ACH = [];
export function defineAchievements(list) {
  list.forEach(a => { a.t = [...new Set(a.t.filter(x => x > 0))].sort((x, y) => x - y); });
  ACH.splice(0, ACH.length, ...list);
}

/* where one badge stands: value, tiers earned, next threshold, progress to it (0..1) */
export function achState(a) {
  let v = 0; try { v = a.v() || 0; } catch (e) {}
  const tier = a.t.filter(x => v >= x).length, nx = a.t[tier], lo = tier ? a.t[tier - 1] : 0;
  return { a, v, tier, nx, pct: nx ? Math.max(0, Math.min(1, (v - lo) / (nx - lo))) : 1 };
}
export const achAll = () => ACH.map(achState);
export function achRank(list) {
  const pts = (list || achAll()).reduce((s, x) => s + x.tier, 0);
  let i = 0; while (i + 1 < RANKS.length && pts >= RANKS[i + 1][0]) i++;
  return { pts, cur: RANKS[i], nx: RANKS[i + 1] || null, max: ACH.reduce((s, a) => s + a.t.length, 0) };
}
/* the n badges closest to their next tier */
export const achNext = (list, n) => list.filter(x => x.nx).sort((p, q) => q.pct - p.pct || p.nx - q.nx).slice(0, n);

export const tcol = t => t ? `var(--t${Math.min(5, t - 1)})` : "var(--mute)";
export const fmtN = n => Math.round(n).toLocaleString("en-US");
/* medal as an HTML string, for screens not yet in React (Today's strip, the unlock toast) */
export const medal = (x, sm, t) => { const tt = t == null ? x.tier : t; return `<span class="medal${sm ? " sm" : ""}${tt ? "" : " lock"}" style="--tc:${tcol(tt)}" aria-hidden="true"><i class="ic i-${x.a.ic}"></i></span>`; };
