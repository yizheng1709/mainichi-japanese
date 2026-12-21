#!/usr/bin/env python3
"""Embed Lucide icons (ISC license, https://lucide.dev) into app/src/styles.css as CSS mask variables.

Usage:
  mkdir -p /tmp/lu && (cd /tmp/lu && npm pack lucide-static && tar xzf lucide-static-*.tgz)
  python3 icons.py /tmp/lu/package/icons

Each icon becomes `--i-<name>` on :root plus a `.i-<name>` class, so markup is just
<i class="ic i-play"></i> and the icon takes the text color (currentColor).
Add names to ICONS and re-run to add more; the block between the markers is replaced.
"""
import os, re, sys, urllib.parse

ICONS = """
play arrow-left external-link x dices blocks drama square-check-big square lightbulb user-round party-popper
sun messages-square book-a tv graduation-cap landmark clipboard-check brush settings trophy flame repeat
circle-plus book-open-text headphones message-square-quote target calendar-check moon sunrise undo-2 map
award medal crown lock chevron-right check mic book-open clipboard-list sparkles volume-2 star pencil
audio-lines keyboard circle-stop
""".split()

src = sys.argv[1] if len(sys.argv) > 1 else "/tmp/lu/package/icons"
app = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app", "src", "styles.css")

def data_uri(name):
    svg = open(os.path.join(src, name + ".svg"), encoding="utf8").read()
    svg = re.sub(r"<!--.*?-->", "", svg, flags=re.S)
    svg = re.sub(r'\s*class="[^"]*"', "", svg)
    svg = re.sub(r">\s+<", "><", svg).strip()
    svg = svg.replace('stroke="currentColor"', 'stroke="black"')
    return "url(\"data:image/svg+xml," + urllib.parse.quote(svg, safe=" =:/;,'") + "\")"

vars_ = ";".join(f"--i-{n}:{data_uri(n)}" for n in ICONS)
classes = "".join(f".i-{n}{{--i:var(--i-{n})}}" for n in ICONS)
block = ("/* icons:start — Lucide icons, ISC license, (c) Lucide Icons and Contributors, https://lucide.dev. Built by tools/icons.py */\n"
         f":root{{{vars_}}}\n{classes}\n/* icons:end */")

html = open(app, encoding="utf8").read()
if "/* icons:start" in html:
    html = re.sub(r"/\* icons:start.*?/\* icons:end \*/", lambda m: block, html, flags=re.S)
else:
    html = html.replace("</style>", block + "\n</style>", 1)
open(app, "w", encoding="utf8").write(html)
print(f"embedded {len(ICONS)} icons")
