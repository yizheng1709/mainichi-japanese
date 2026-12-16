/* Functions that still live in legacy.js but React parts need. legacy.js fills these in at startup.
   Temporary: each one goes away when its code moves out of legacy.js. */
export const H = {
  say: () => {},         // speak Japanese text aloud (audio settings, voices)
  seenK: () => {},       // log the kanji in some text for the Kanji tab
  cultureRead: () => {}, // after a culture lesson is answered: daily plan + lesson log
  cultureOpened: () => {}, // a lesson opened in the Culture tab (the old code then resets Today's screen state)
  registerRP: () => {},  // make a saved word (not from Tango or a phrase) reviewable
  ITEM: {},              // every reviewable item by id (phrases, words, grammar drills…)
  G: [],                 // grammar lessons
  romajiInput: () => {}, // typing help on an answer box: romaji → kana, あ/ア switch, kanji choices
  justComposed: () => false, // the Enter that confirmed an IME choice (don't submit on it)
  convert: v => v,       // finish romaji → kana on submit
  judge: async () => null, // check a typed answer: exact match, else Claude when available; null = check yourself
  hasClaude: () => false,  // whether Claude can check typed answers
  claude: () => null,      // Claude's sample capability ({json(prompt, opts)}), or null outside Claude
  summary: () => '',       // the progress summary for the tutor (also sent with account sync)
  voiceOptions: () => [],  // Japanese voices here: [{value: "claude:…" | "sys:…", label}]
  voicesChanged: () => {}, // set by React: called when Claude's or the device's voices arrive
  speakWith: async () => {}, // speak text with one voice
  show: () => {},          // switch tab
  lessons: {},             // the daily plan, lesson log and review scheduling the Lessons tab uses:
                           // grammarToday, grammarDoneToday, themeToday, planP, pChunks, pDone, pStarted, loggedToday,
                           // cultureToday, logLesson, startPhraseLesson, grade, registerConj, registerJ, LV, PL_N
};
