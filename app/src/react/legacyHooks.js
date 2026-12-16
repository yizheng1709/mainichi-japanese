/* The few things React parts still need from legacy.js (the Today screen and sessions, not yet in React).
   legacy.js fills these in at startup. Temporary: each one goes away when its code moves out. */
export const H = {
  show: () => {},            // switch tab
  summary: () => '',         // the progress summary for the tutor (also sent with account sync)
  voicesChanged: () => {},   // set by the settings tab: called when Claude's or the device's voices arrive
  cultureOpened: () => {},   // a culture lesson opened outside Today (the old code then resets Today's screen state)
  lessons: {},               // startPhraseLesson(theme, i): a phrase lesson as a session on Today; cultureOpenedFromLessons()
};
