import { useEffect, useRef } from 'react';
import { S, statusOf, useProgress } from '../state/store';
import { isPhrase } from '../state/items';
import { streak } from '../state/srs';
import { D } from '../data/phrases';
import { DAY, ymd, endToday } from '../lib/util';
import { achRank, TIERN, fmtN } from '../badges/achievements';
import { useToast, dismissToast } from '../badges/check';
import { Medal, BadgesTab } from '../badges/Badges';
import { useSyncMessage } from '../state/sync';
import { TABS, nav, show, useNav } from './nav';
import { TodayTab } from '../today/TodayTab';
import { PhrasesTab } from '../phrases/PhrasesTab';
import { TangoTab } from '../tango/TangoTab';
import { MediaTab } from '../media/MediaTab';
import { LessonsTab } from '../lessons/LessonsTab';
import { CultureTab } from '../culture/CultureTab';
import { ReadingTab } from '../reading/ReadingTab';
import { QuizTab } from '../quiz/QuizTab';
import { BuildersTab } from '../builders/Builders';
import { RoleplayTab } from '../roleplay/RoleplayTab';
import { KanjiTab } from '../kanji/KanjiTab';
import { TutorTab } from '../settings/TutorTab';
import { Ruby } from '../lib/Ruby';
import { plain } from '../lib/japanese';

/* yesterday's reviews, today, tomorrow's due; streak, phrases known, rank */
function Board() {
  useProgress();
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yl = S.log[ymd(y)], t1 = endToday() + DAY, st = streak();
  let rank = 'Badges'; try { const r = achRank(); rank = plain(r.cur[1]) + ' · ' + r.pts; } catch (e) {}
  return (
    <section className={'board' + (nav.tab === 'today' ? '' : ' slim')} aria-label="Today">
      <div className="bmain">
        <div className="side"><span>← きのう Yesterday</span><b id="yday">{(yl ? yl.r : 0) + ' reviews'}</b></div>
        <div className="c"><div className="big"><ruby className="on">今日<rt>きょう</rt></ruby></div><div className="rom">KYŌ · TODAY</div></div>
        <div className="side r"><span>あした Tomorrow →</span><b id="tmr">{Object.values(S.items).filter(s => !s.susp && s.due > endToday() && s.due <= t1).length + ' due'}</b></div>
      </div>
      <div className="stripe">
        <span><span className="dot">MJ</span>Mainichi Japanese</span>
        <span><i className="ic i-flame" /><span id="streak">{'Streak ' + st + (st === 1 ? ' day' : ' days')}</span></span>
        <span><i className="ic i-check" /><span id="known">{Object.keys(S.items).filter(id => isPhrase(id) && statusOf(id) === 'known').length + ' of ' + D.length + ' phrases known'}</span></span>
        <button type="button" className="rankb" id="rankb"><i className="ic i-trophy" /><span id="rankt">{rank}</span></button>
      </div>
    </section>
  );
}

const TAB_LABELS = [['today', 'sun', 'Today', '{今日|きょう}'], ['badges', 'trophy', 'Badges', 'バッジ'], ['deck', 'messages-square', 'Phrases', 'フレーズ'], ['tango', 'book-a', 'Tango', '{単語|たんご}'], ['media', 'tv', 'Real media', 'メディア'], ['library', 'graduation-cap', 'Lessons', '{授業|じゅぎょう}'], ['read', 'book-open', 'Reading', '{読|よ}み{物|もの}'], ['culture', 'landmark', 'Culture', '{文化|ぶんか}'], ['quiz', 'clipboard-check', 'Quiz', 'クイズ'], ['build', 'blocks', 'Builders', '{組|く}み{立|た}て'], ['rp', 'drama', 'Roleplay', '{会話|かいわ}'], ['kanji', 'brush', 'Kanji', '{漢字|かんじ}'], ['tutor', 'settings', 'Tutor & settings', '{設定|せってい}']];
function Tabs() {
  const ref = useRef(null);
  useEffect(() => { ref.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }, [nav.keys[nav.tab], nav.tab]);
  return (
    <nav id="tabs" ref={ref}>
      {TAB_LABELS.map(([t, ic, en, ja]) => <button key={t} data-t={t} aria-current={String(nav.tab === t)} onClick={() => show(t)}><i className={'ic i-' + ic} /><span>{en}</span><span className="tja" lang="ja"><Ruby text={ja} /></span></button>)}
    </nav>
  );
}

/* each tab is drawn the first time it's opened and again (fresh) each time it's opened after that */
const VIEWS = { today: TodayTab, deck: PhrasesTab, tango: TangoTab, media: MediaTab, kanji: KanjiTab, library: LessonsTab, read: ReadingTab, build: BuildersTab, culture: CultureTab, quiz: QuizTab, rp: RoleplayTab, tutor: TutorTab, badges: BadgesTab };
const ORDER = ['today', 'deck', 'tango', 'media', 'kanji', 'library', 'read', 'build', 'culture', 'quiz', 'rp', 'tutor', 'badges'];
function Sections() {
  return (
    <main>
      {ORDER.map(t => {
        const View = VIEWS[t], p = nav.params[t];
        const L = TAB_LABELS.find(x => x[0] === t);
        return <section key={t} id={'v-' + t} className={nav.tab === t ? '' : 'hidden'}>{nav.seen.has(t) && t !== 'today' && <h1 className="ltitle ptitle"><i className={'ic i-' + L[1]} />{L[2]} <span className="ltja" lang="ja"><Ruby text={L[3]} /></span></h1>}{nav.seen.has(t) && <View key={nav.keys[t]} {...(t === 'library' && p && p.lesson ? { start: { lesson: p.lesson } } : {})} />}</section>;
      })}
    </main>
  );
}

/* "Badge unlocked" for each new tier; tap to see Badges */
function Toast() {
  const cur = useToast();
  return (
    <div id="toast" role="status" aria-live="polite">
      {cur && (() => { const [x, t] = cur; return (
        <button type="button" onClick={() => { dismissToast(); show('badges'); }}>
          <Medal x={x} small tier={t} /><span><b>Badge unlocked: {x.a.n}</b><span className="small mute">{x.a.t.length > 1 ? TIERN[Math.min(5, t - 1)] + ' · ' : ''}{fmtN(x.a.t[t - 1])} {x.a.u}</span></span>
        </button>
      ); })()}
    </div>
  );
}

function SyncLine() { return <p className="mute small" id="sync">{useSyncMessage()}</p>; }

/* the whole app */
export function App() {
  useNav();
  return (
    <>
      {/* phones and tablets: board, tab bar, content in one column; laptops: board and tabs in a sidebar */}
      <div className="shell">
        <aside className="sidenav"><Board /><Tabs /></aside>
        <div className="maincol"><Sections /><SyncLine /></div>
      </div>
      <Toast />
    </>
  );
}
export { TABS };
