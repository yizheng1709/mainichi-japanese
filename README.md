# mainichi-japanese
a way to relearn japanese

A daily Japanese practice app (published as a Claude artifact) plus a Claude tutor skill.

- `app/`: the app, built with [Vite](https://vite.dev) and React
  - `index.html`: page shell; `src/`: code and styles; `public/`: data fetched at runtime (`strokes/` from KanjiVG, CC BY-SA 3.0; `dict/`; `kanji/`)
  - `npm install`, then `npm run dev` to work on it, `npm run build` to make `dist/` (publish `dist/` as the artifact)
  - `tests/snapshot.mjs` + `tests/diff.mjs`: regression check that every tab still renders the same after a refactor
- `skill/japanese-tutor/`: the tutor Skill (`japanese-tutor.zip` is the upload-ready copy)
- `schemes/`: color scheme previews
- Icons: [Lucide](https://lucide.dev) (ISC license), embedded by `tools/icons.py`
- `tools/`: scripts that rebuild word types, voice word breaks and stroke data
- `HANDOFF.md`: notes for the next working session
