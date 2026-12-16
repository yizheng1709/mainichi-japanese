# mainichi-japanese
a way to relearn japanese

A daily Japanese practice app (published as a Claude artifact) plus a Claude tutor skill.

- `app/`: the app, built with [Vite](https://vite.dev) and React
  - `index.html`: page shell; `src/`: code and styles; `public/`: data fetched at runtime (`strokes/` from KanjiVG, CC BY-SA 3.0; `dict/`; `kanji/`)
  - `npm install`, then `npm run dev` to work on it, `npm run build` to make `dist/` (publish `dist/` as the artifact)
  - `src/legacy.js`: the original app script, shrinking as pieces move out; `src/data/`, `src/lib/`: data and helpers; `src/state/store.js`: saved progress (`S`, `useProgress()`); `src/kanji/`, `src/badges/`, `src/media/`, `src/culture/`, `src/tango/`, `src/quiz/`, `src/builders/`, `src/roleplay/`, `src/settings/`, `src/lessons/`, `src/phrases/`, `src/today/`: React components; `src/lib/Ruby.jsx`: furigana text
  - Tests (Playwright; run `npm run preview` first): `npm run test:snapshot -- <url> out.json` then `npm run test:diff -- a.json b.json` checks every tab renders the same after a refactor; `npm run test:kanji -- <url>` draws kanji by mouse and touch; `test:state` (saving, reload, account sync), `test:badges`, `test:media`, `test:culture`, `test:kanjitab`, `test:tango`, `test:quiz`, `test:builders`, `test:roleplay` (Claude faked), `test:tutor`, `test:lessons`, `test:phrases` and `test:today` take a URL the same way
- `skill/japanese-tutor/`: the tutor Skill (`japanese-tutor.zip` is the upload-ready copy)
- `schemes/`: color scheme previews
- Icons: [Lucide](https://lucide.dev) (ISC license), embedded by `tools/icons.py`
- `tools/`: scripts that rebuild word types, voice word breaks and stroke data
- `HANDOFF.md`: notes for the next working session

## Set up the tutor locally

The tutor is a Claude Skill in `skill/japanese-tutor/`. Pick one:

**Claude Code (CLI)**: copy the skill into your personal skills folder, then restart Claude Code.

```bash
git clone https://github.com/yizheng1709/mainichi-japanese.git
```

```bash
mkdir -p ~/.claude/skills && cp -r mainichi-japanese/skill/japanese-tutor ~/.claude/skills/
```

(Or put it in `.claude/skills/` inside a project to use it only there.)

**Claude desktop app or claude.ai**: Settings → Capabilities → Skills → Upload skill, and pick `japanese-tutor.zip`. Turn it on.

**Use it**: start a chat and say *"Let's practice Japanese"*. To link your progress, open the app's **Tutor** tab, copy the progress summary and paste it in.

**After editing the skill**: re-zip it (from `skill/`, run `zip -r ../japanese-tutor.zip japanese-tutor`), then re-copy or re-upload.
