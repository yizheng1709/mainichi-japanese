/* character diff of what you typed (a) against the answer (b): [[char, 'same' | 'extra' | 'missing'], …] (LCS) */
export function charDiff(a, b) {
  a = [...a]; b = [...b];
  const m = a.length, n = b.length, L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) { out.push([a[i], 'same']); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) out.push([a[i++], 'extra']);
    else out.push([b[j++], 'missing']);
  }
  while (i < m) out.push([a[i++], 'extra']);
  while (j < n) out.push([b[j++], 'missing']);
  return out;
}
/* share of the answer you got, 0–1 */
export const diffScore = (d, b) => { const same = d.filter(x => x[1] === 'same').length, extra = d.filter(x => x[1] === 'extra').length; return b.length ? Math.max(0, (same - extra * 0.5) / [...b].length) : 0; };
