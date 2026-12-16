# Handoff: customisable "builders" for Mainichi Japanese

## What to build next

The app already has an **order builder**. You tap chips and a full Japanese order builds itself, with audio. The user wants more builders like it.

These were proposed, but **the user has not picked which ones yet**:

1. **Reservations:** date, time, party size, counter/table, course or à la carte, requests.
   - 12月20日の19時に、2名で、カウンター席を予約したいです
2. **Hotel requests:** room/bed type, check-in time, late checkout, luggage storage, extra towels.
3. **Train tickets:** from/to, date/time, reserved or non-reserved, window/aisle, count, one-way or return.
4. **Directions:** place + how you're getting there + how you ask (where / how far / how long).
5. **Taxi:** destination, stops, "drop me here", trunk, paying by card.
6. **Pharmacy:** symptom, how long, allergies, what form you want, drowsy or not.
7. **Haircut:** length, bangs, just a trim, wash or not.
8. **Pokémon TCG shop:** card, rarity, condition, quantity, buy / hold / in stock?
9. **Self-introduction:** name, country, job, hobbies, why Japan, years studied. This could also replace the placeholder phrases `fq_from` (アメリカ), `fm_ny` (ニューヨーク) and `hb_mywork` (IT).

Each builder can also feed **random practice cards into reviews**, like orders do.

## User rules (from the first message and their preferences)

- **"If you have any questions, always ask me, and never assume."** Start by asking with the question tool:
  - which builders to make;
  - for each one, what options it should have;
  - where it should appear: on matching phrase cards, the Phrases tab, a new tab, or the Lessons tab;
  - whether random practice cards should show up in reviews.
- Keep answers short and scannable.
- The user is a returning learner: 4 years of high-school Japanese and AP score 4, but has forgotten most of it. Goals are travel and media.
- They study on a Mac. Teach polite forms first. Furigana is hidden until tapped.
- They want locals' phrasing, not textbook phrasing. Prefer item + で / お願いします over 〜をください.

## Where things are

- **App:** `app/`, a Vite + React project (see README). Most code is still in `app/src/legacy.js` and moving out piece by piece; data in `app/src/data/`, runtime files in `app/public/`.
- **Published artifact:**
  - slug `be098ad3-60f9-4510-81c8-d9885c83a356`
  - URL https://claude.ai/artifact/QU4gmHVaZJ7JRrgsNxME93
  - last version `1797436676-ea60`
  - Read the live version with `get_artifact` first. Build with `npm run build` in `app/`, then republish with `publish_files`: `dist/index.html` and the files in `dist/assets/` (data files only if they changed).
  - Capabilities: `db`, `sample`, `tts`, `user`.
- **Tutor Skill:** `skill/japanese-tutor/`, zipped as `japanese-tutor.zip` (re-zip after edits). Up to date with the 29 phrase themes, the hearsay grammar lesson, the newer culture lessons and kanji writing practice.
- **Build tools:** `/home/user/japanese/tools/` (see "Rebuilding word data" below).

## How the order builder works (copy this pattern)

Search `index.html` for `/* ---------- order builder`.

- **`OB`** is a map of places (coffee, food, ramen, konbini, bar). Each place has:
  - `name` and `tag` (a phrase theme);
  - `join`: `each` puts で after every modifier, `last` puts で only at the end (ramen style), `replies` makes a list of short sentences (konbini);
  - `count`;
  - `items`: a list of `[en, jpRuby]`;
  - `groups`: each group has `{en, t:"pre"|"of"|"mod", one?, u?, o:[[en, jpRuby]]}`.
- **Functions:**
  - `obCompose(pk, sel)` returns `{jp, en}`.
  - `obRandom(pk)` makes a random order with 1–3 modifiers.
  - `obEmpty(pk)` makes an empty selection.
  - `mountOB(el, pk)` draws the chip UI.
- **`OBFOR`** maps phrase id → place. `obBtn(it)` adds a "🧩 Build a full order" button to the intro and answer screens. One document click handler opens it.
- **Reviews:**
  - `orderPlaces()` returns the places whose theme has 3 or more studied phrases.
  - `startSession` inserts up to 2 `{kind:"order", o}` cards.
  - `orderCard(o)` renders the card and grades with `judge(it, …)` using `it.ord`. That flag tells Claude every option must be present.
  - A missed order is put back in the queue until it's right.
- **Recommended approach for new builders:** generalise `OB` into a builder registry with a per-builder `compose` function. Reservations, trains and self-intro need templates, not just "item + mods".
  - Keep the places in the chip tab bar, or add a builder picker.
  - Japanese text uses `{漢字|かな}` ruby markup. Use `ruby()`, `plain()`, `kana()` and `say()` for audio. `seenK()` logs kanji to the Kanji tab.

## Other app facts

- **Themes:** `TAGS` (16 phrase themes, including `tcg`; `cafe` is "Bars & izakaya"). `TAGSORT` holds them in alphabetical order.
- **Phrase data:** `D` holds rows of `[id, tag, lvl, jp, en, casual, note]`, 458 phrases in all.
  - A trailing "(staff)" or similar in the English becomes the "You'll hear this" badge.
  - `TB` maps id → textbook form.
- **Tango:** `VGROUPS` and `VOC` (605 words). Items have ids `v:<word>`.
- **Lessons:** `plan()` and `planP(t)` pick Today's suggestions. `pChunks` splits a theme into phrase lessons of 10. `logLesson` records what was done today.
- **State:** `S` is saved to localStorage `mainichi-jp-v1` and to the db doc `progress/main`. New state fields need defaults in two places: search for `S.vKnown=S.vKnown||{}`.
- **Today:** clickable steps (`data-step`). `startSession(mode)` takes `""`, `"rev"` or `"new"`.
- **Colors:** CSS variables `--ind`, `--ver`, `--onpri`, `--line`, `--soft`, `--mute`, `--ok`. There are 5 schemes, Matcha is the default, and the user can switch.

## Rebuilding word data (needed if you add phrases with new words)

```
cd /home/user/japanese/tools
mkdir -p kj && (cd kj && npm init -y >/dev/null && npm i kuromoji@0.1.2)
python3 mkdump.py && node dump.js     # needs Playwright: writes data.json
node tag.js && node spk.js            # word types (FIX overrides in tag.js) + voice word breaks
python3 embed.py                      # writes WB / LEX / SPK into index.html
python3 addkanji.py --check           # lists kanji missing stroke data (ignore 鿿)
python3 addkanji.py 漢字               # fetches KanjiVG data and merges it into strokes/*.json
```

- Check the output of `tag.js` for wrong word types, and add fixes to `FIX` in `tag.js`.
- `kvg/build.py` needs the full SVG folder, which no longer exists. Use `addkanji.py` instead.

## Testing

Serve the app with `python3 -m http.server 8765` from `app/`, then drive it with Playwright (Chromium is preinstalled).

- `S`, `D` and other data are not globals. To test, seed localStorage and reload, or click `#skip-place`.
- Check for page errors, and check that `document.documentElement.scrollWidth` is 390 at phone width.
- Claude grading, Claude voices and db sync only work inside Claude. Say so when you report.

## Badges and icons

- **Icons:** Lucide (ISC license), embedded as CSS mask variables by `tools/icons.py`. Markup: `<i class="ic i-play"></i>` (takes the text color). To add one, put its name in `ICONS` in `icons.py` and re-run it (see the script's docstring for fetching `lucide-static` from npm).
- **Badges tab:** search `index.html` for `/* ---------- achievements`. `ACH` lists each badge: `v()` computes the value from state, `t` the tier thresholds. Tiers earned are recorded in `S.ach` (`id:tier` → date); `S.ax` holds the few extra counters (`ob` sentences built, `owl`/`bird` review hours, `pd` perfect days). Every tier is a point toward the rank (`RANKS`).
- Unlocks show a toast. On first load, badges already earned are recorded silently (`S.achInit`).
