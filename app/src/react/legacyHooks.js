/* Functions that still live in legacy.js but React parts need. legacy.js fills these in at startup.
   Temporary: each one goes away when its code moves out of legacy.js. */
export const H = {
  say: () => {},         // speak Japanese text aloud (audio settings, voices)
  seenK: () => {},       // log the kanji in some text for the Kanji tab
  cultureRead: () => {}, // after a culture lesson is answered: daily plan + lesson log
  cultureOpened: () => {}, // a lesson opened in the Culture tab (the old code then resets Today's screen state)
  registerRP: () => {},  // make a saved word (not from Tango or a phrase) reviewable
};
