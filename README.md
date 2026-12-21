# mainichi-japanese
a way to relearn japanese

A daily Japanese practice app (published as a Claude artifact) plus a Claude tutor skill.

- `app/`: the app, built with [Vite](https://vite.dev) and React
  - `index.html`: page shell; `src/`: code and styles; `public/`: data fetched at runtime (`strokes/` from KanjiVG, CC BY-SA 3.0; `dict/`, including `pitch.json`, pitch accent from [Kanjium](https://github.com/mifunetoshiro/kanjium), CC BY-SA 4.0; `kanji/`)
  - `npm install`, then `npm run dev` to work on it, `npm run build` to make `dist/` (publish `dist/` as the artifact)
  - `src/main.jsx` starts the app; `src/app/`: the shell (`App.jsx`: board, tab bar, tabs; `nav.js`: tab switching; `listeners.js`: furigana taps, 1–4 grading keys)
  - One folder per tab, each with its React components: `today/`, `badges/`, `phrases/`, `tango/`, `media/`, `lessons/`, `culture/`, `quiz/`, `builders/`, `roleplay/`, `kanji/`, `settings/`
  - Shared: `state/` (saved progress `store.js` with `useProgress()`, items, review scheduling `srs.js`, account `sync.js`, tutor `summary.js`, Claude `claude.js`), `plan/` (daily plan), `answer/` (typing help, checking answers), `audio/` (voices), `speaking/` (speaking drill, shadowing `Shadow.jsx`, dictation `Dictation.jsx`), `pitch/` (pitch accent lines), `today/Leeches.jsx` (sticky cards: help with cards you keep forgetting), `grammar/` (verb engine), `data/` (phrases, words, lessons), `lib/` (helpers; `Ruby.jsx` furigana, `WordBreaks.jsx`, `Pos.jsx`)
  - Tests (Playwright; run `npm run preview` first): `npm run test:snapshot -- <url> out.json` then `npm run test:diff -- a.json b.json` checks every tab renders the same after a refactor; `npm run test:kanji -- <url>` draws kanji by mouse and touch; `test:state` (saving, reload, account sync), `test:badges`, `test:media`, `test:culture`, `test:kanjitab`, `test:tango`, `test:quiz`, `test:builders`, `test:roleplay` (Claude faked), `test:tutor`, `test:lessons`, `test:phrases`, `test:today`, `test:drills` (shadowing, dictation, pitch accent, sticky cards) and `test:shell` take a URL the same way; `npm run test:all` runs them all (URL from `$URL`, default the preview server)
- `skill/japanese-tutor/`: the tutor Skill (`japanese-tutor.zip` is the upload-ready copy)
- `schemes/`: color scheme previews
- Icons: [Lucide](https://lucide.dev) (ISC license), embedded by `tools/icons.py`
- `tools/`: scripts that rebuild word types, voice word breaks, stroke data and pitch accent (`pitch.py`)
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
