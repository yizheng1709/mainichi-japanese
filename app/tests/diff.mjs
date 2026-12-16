// usage: node tests/diff.mjs a.json b.json  -> lists snapshots that differ (first difference shown)
import { readFileSync } from 'fs';
// whitespace between tags is ignored (template strings and React lay out the same markup differently)
// style attributes too: "--tc:x" and "--tc: x;" are the same style
const style = v => v.replace(/style="([^"]*)"/g, (m, c) => 'style="' + c.split(';').map(d => d.trim().replace(/^([\w-]+)\s*:\s*/, '$1:')).filter(Boolean).join(';') + '"');
const norm = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, style(v.replace(/>\s+</g, '><'))]));
const [a, b] = process.argv.slice(2).map(f => norm(JSON.parse(readFileSync(f, 'utf8')).snap));
let bad = 0;
for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
  if (a[k] === b[k]) continue; bad++;
  if (a[k] == null || b[k] == null) { console.log(`only in ${a[k] == null ? 'B' : 'A'}: ${k}`); continue; }
  let i = 0; while (a[k][i] === b[k][i]) i++;
  console.log(`DIFF ${k}\n  A: …${a[k].slice(Math.max(0, i - 60), i + 120)}\n  B: …${b[k].slice(Math.max(0, i - 60), i + 120)}`);
}
console.log(bad ? `${bad} differ` : 'identical');
process.exit(bad ? 1 : 0);
