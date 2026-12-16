#!/usr/bin/env python3
"""Build the Kanji tab's JLPT levels and common compound words ("combo words").

Sources (pass the folder of the npm package @johnmorrisdotca/jisho, unpacked):
  - JLPT kanji levels: Jonathan Waller's JLPT Resources (tanos.co.uk), CC BY.
  - Words: JMdict common words (EDRDG), CC BY-SA 4.0.

Writes:
  app/public/kanji/combos.json   {kanji: [[word, reading, english, level], ...]}  (level 5..1 = N5..N1, 0 = off the lists)
  app/public/kanji/COPYING.txt   credits and licences
and prints the KLV line for app/src/data/kanjiLevels.js (kanji by level), which the script also replaces in place.

Usage: python3 tools/kanjicombo.py /path/to/jisho/package
"""
import json, re, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PKG = sys.argv[1]
DATA = os.path.join(PKG, "dist", "data")
PER_KANJI = 10

def js_strings(path):
    """Every "..." string literal on its own line or after a key, parsed as JSON."""
    out = []
    for line in open(path, encoding="utf-8"):
        s = line.strip().rstrip(",")
        if s.startswith('"') and s.endswith('"'):
            out.append(json.loads(s))
    return out

# JLPT kanji levels
src = open(os.path.join(DATA, "jlpt.data.js"), encoding="utf-8").read()
levels = {}
for n in "54321":
    m = re.search(r'"N%s":\s*("(?:[^"\\]|\\.)*")' % n, src)
    for ch in json.loads(m.group(1)):
        levels.setdefault(ch, int(n))

# JMdict common words
TAG = {"n": "news1", "m": "news2", "i": "ichi1", "j": "ichi2", "s": "spec1", "t": "spec2", "g": "gai1", "h": "gai2"}
def rank(prio):
    band = re.search(r"(\d\d)$", prio)
    if band:
        return (int(band.group(1)) - 1) * 500 + 250
    tags = {TAG.get(c) for c in re.sub(r"\d+$", "", prio)}
    if tags & {"news1", "ichi1", "spec1", "gai1"}:
        return 12000
    if tags & {"news2", "ichi2", "spec2", "gai2"}:
        return 24000
    return 100000

KJ = re.compile(r"^[一-鿿々]{2,4}$")
isk = lambda c: "一" <= c <= "鿿"
BAD = re.compile(r"\b(abbr|arch|obs|rare|sl|vulg|derog|sens|X|name)\b")

words = {}
for row in js_strings(os.path.join(DATA, "words", "common.data.js")):
    parts = row.split("\t")
    if len(parts) < 4:
        continue
    reading, forms, flags, senses = parts[0], parts[1], parts[2], parts[3:]
    flags = flags.split("#")[0]
    prio = flags.split("~", 1)[1] if "~" in flags else ""
    if "U" in flags.split("~")[0]:  # usually written in kana
        continue
    first = senses[0].split("¦")
    marks, gloss = first[0], [g for g in first[1:] if g]
    if not gloss or BAD.search(marks):
        continue
    en = "; ".join(gloss[:2])
    if len(en) > 48:
        en = gloss[0]
    if len(en) > 60:
        en = en[:57].rsplit(" ", 1)[0].rstrip(",;(") + "…"
    r = rank(prio)
    for f in forms.split("|")[:1]:  # the main written form only
        if not KJ.match(f):
            continue
        if f not in words or r < words[f][2]:
            words[f] = (reading, en, r)

def wlevel(w):
    ls = [levels.get(c, 0) for c in w if isk(c)]
    return 0 if 0 in ls else min(ls)

# kanji to cover: every JLPT kanji + every kanji the app shows
html = ''.join(open(os.path.join(dp,f),encoding='utf-8').read() for dp,_,fs in os.walk(os.path.join(ROOT, "app", "src")) for f in sorted(fs) if f.endswith(('.js','.jsx')))
app_k = {c for c in html if isk(c)}
cover = set(levels) | app_k

by = {k: [] for k in cover}
for w, (rd, en, r) in words.items():
    for c in set(w):
        if c in by:
            by[c].append((r, len(w), w, rd, en))
combos = {}
for k, lst in by.items():
    lst.sort()
    if lst:
        combos[k] = [[w, rd, en, wlevel(w)] for r, n, w, rd, en in lst[:PER_KANJI]]

os.makedirs(os.path.join(ROOT, "app", "public", "kanji"), exist_ok=True)
with open(os.path.join(ROOT, "app", "public", "kanji", "combos.json"), "w", encoding="utf-8") as f:
    json.dump(combos, f, ensure_ascii=False, separators=(",", ":"))
with open(os.path.join(ROOT, "app", "public", "kanji", "COPYING.txt"), "w", encoding="utf-8") as f:
    f.write("""combos.json: common compound words for each kanji.

Words, readings and meanings: JMdict, the property of the Electronic Dictionary Research and
Development Group (EDRDG), used under the Creative Commons Attribution-ShareAlike 4.0 license
and the Group's conditions: https://www.edrdg.org/edrdg/license.html
This file is derived from it and is under the same license (CC BY-SA 4.0).
Taken from the JMdict common-words table of the npm package @johnmorrisdotca/jisho.

JLPT levels (the level of each word is the hardest of its kanji): Jonathan Waller's
JLPT Resources, http://www.tanos.co.uk/jlpt/ , Creative Commons "BY" (CC BY).
The JLPT has published no official kanji lists since 2010; these are one person's reconstruction.
""")

klv = {n: "".join(sorted((k for k, v in levels.items() if v == n), key=lambda c: src.index(c))) for n in range(5, 0, -1)}
line = "export const KLV=" + json.dumps({str(n): klv[n] for n in klv}, ensure_ascii=False, separators=(",", ":")) + ";"
p = os.path.join(ROOT, "app", "src", "data", "kanjiLevels.js")
s = open(p, encoding="utf-8").read()
if re.search(r"^export const KLV=.*;$", s, re.M):
    s = re.sub(r"^export const KLV=.*;$", lambda m: line, s, count=1, flags=re.M)
    open(p, "w", encoding="utf-8").write(s)
    print("KLV updated in app/src/data/kanjiLevels.js")
else:
    print("add this line to app/src/data/kanjiLevels.js:\n" + line[:120] + "...")
print("kanji with levels:", len(levels), "| kanji covered:", len(combos), "| words:", len(words))
print("size:", os.path.getsize(os.path.join(ROOT, "app", "public", "kanji", "combos.json")), "bytes")
