/* The original single-file app, being split into modules and React components piece by piece. */
import { RP } from "./data/roleplays";
import { $ } from "./lib/dom";
import { renderToday } from "./today/bridge";
import { T as Today, startPhraseLesson } from "./today/session";
import { caps } from "./state/claude";
import { G, LV } from "./data/grammar";
import { ITEM, registerConj, registerJ, registerRP, isPhrase, tagLabel, whoHTML } from "./state/items";
import { dueIds, grade, preview, streak, todayLog } from "./state/srs";
import { seenK } from "./lib/kanjiLog";
import { PL_N, pChunks, pDone, pStarted, logLesson, loggedToday, plan, planP, grammarToday, grammarDoneToday, grammarIsReview, cultureToday, cultureDue, themeToday, newIds, themeStats } from "./plan/plan";
import { CV, jaVoices, vLabel, say, speakWith, voices, kanaT, kanjiT, sayText, sysSpeak } from "./audio/speech";
import { convert, judge, justComposed, romajiInput } from "./answer/typing";
import { renderDeck } from "./phrases/bridge";
import { renderLibrary, openLesson } from "./lessons/bridge";
import { V, VB, vform, COLS, answer, TECAT, GCAT, TEPICK, GPICK, isTeBase, usesTe, vcat, hintFor, wrongs } from "./grammar/verbs";
import { JINS, J, LVNAME } from "./data/jlpt";
import { renderTutor } from "./settings/bridge";
import { SCHEMES, applyScheme } from "./settings/schemes";
import { renderRoleplay } from "./roleplay/bridge";
import { renderBuild, mountOB, closeOrderBuilder } from "./builders/bridge";
import { OB, OBCOUNT, OBFOR, obCompose, obRandom, obEmpty } from "./builders/orders";
import { BL, blCompose, blEmpty, blRandom } from "./builders/sentences";
import { CT, ctW, ctWrong } from "./builders/counters";
import { renderQuiz } from "./quiz/bridge";
import { VLIST } from "./tango/lists";
import { renderTango } from "./tango/bridge";
import { C } from "./data/culture";
import { posHTML, wbHTML } from "./lib/wordTypes";
import { KCATS, KJW, kApp, kwId } from "./kanji/levels";
import { H } from "./react/legacyHooks";
import { renderCulture, showCultureLesson } from "./culture/bridge";
import { inpTot, inpAll, inpSummary, ringHTML } from "./media/input";
import { renderMedia } from "./media/bridge";
import { TIERN, defineAchievements, achAll, achRank, achNext, tcol, fmtN, medal } from "./badges/achievements";
import { renderBadges } from "./badges/bridge";
import { S, KEY, fillDefaults, notify, save, onSave, statusOf, VID, vAdd } from "./state/store";
import { writer, closeWriter, renderKanji } from "./kanji/bridge";
import { esc, DAY, ymd, endToday, shuffle } from "./lib/util";
import { RB, ruby, kana, plain, norm, romaToKana } from "./lib/japanese";
import { KLV } from "./data/kanjiLevels";
import { SPK } from "./data/speech";
import { VGROUPS, VOC } from "./data/vocab";
import { D, TAGS, TAGS_JA, WHO, WHOID, TB, TAGSORT, ORDER, STATIC_DIALOGUES } from "./data/phrases";
{
/* ---------- content: [id, tag, level, japanese, english, casual, note] ; {漢字|かな} marks readings ---------- */


/* ---------- helpers ---------- */

/* ---------- state ---------- */
let achT=null,db=null,remoteReady=false,saveT=null;
onSave(()=>{
 if(db&&remoteReady){clearTimeout(saveT);saveT=setTimeout(pushRemote,1500)}
 renderBoard();
 clearTimeout(achT);achT=setTimeout(achCheck,400);
});
async function pushRemote(){
 try{await db.doc("progress/main").set({savedAt:S.savedAt,state:JSON.stringify(S),summary:summary()});$("#sync").textContent="Progress synced to your Claude account · tutor can read it."}
 catch(e){$("#sync").textContent="Couldn't sync just now; progress is still saved in this browser."}
}

/* ---------- kanji log: every kanji shown on screen ---------- */


/* ---------- color schemes: tokens per scheme, light and dark ---------- */
applyScheme();

/* ---------- audio ---------- */

/* ---------- board ---------- */
function renderBoard(){
 const y=new Date();y.setDate(y.getDate()-1);const yl=S.log[ymd(y)];
 $("#yday").textContent=(yl?yl.r:0)+" reviews";
 const t1=endToday()+DAY;$("#tmr").textContent=Object.values(S.items).filter(s=>s.due>endToday()&&s.due<=t1).length+" due";
 $("#streak").textContent="Streak "+streak()+(streak()===1?" day":" days");
 try{const r=achRank();$("#rankt").textContent=r.cur[1]+" · "+r.pts}catch(e){}
 $("#known").textContent=Object.keys(S.items).filter(id=>isPhrase(id)&&statusOf(id)==="known").length+" of "+D.length+" phrases known";
}

/* ---------- Tango (単語): the tab is React (tango/); its words are reviewable items ---------- */
/* ---------- order builder: tap options, the full order builds itself ---------- */

/* ---------- sentence builders: reservations, trains, directions, taxi, hotel, pharmacy, haircut, TCG, self-intro ---------- */
/* ---------- counters: number readings 1–10 for each counter, with the sound changes ---------- */
/* ---------- roleplay: the tab is React (roleplay/); words saved from it become review items ---------- */

/* ---------- grammar: one point a day; its drills join the reviews ---------- */
/* ---------- daily plan: Today suggests one lesson of each kind; any lesson can be done any time ---------- */
/* ---------- verb engine: builds every conjugation, table and quiz question ---------- */
/* ---------- JLPT-style mini mocks: original questions in the official question formats ---------- */

/* ---------- word types + kanji stroke order ---------- */
/* ---------- grammar lesson pages ---------- */
/* ---------- culture tab: read as many as you like ---------- */
/* ---------- progress summary for the tutor (the Tutor & settings tab is React: settings/) ---------- */
function summary(){
 const ids=Object.keys(S.items).filter(id=>ITEM[id]);
 const known=ids.filter(id=>statusOf(id)==="known"),learning=ids.filter(id=>statusOf(id)==="learning");
 const weak=ids.filter(id=>S.items[id].lapses>=2||S.items[id].last===1).sort((a,b)=>S.items[b].lapses-S.items[a].lapses).slice(0,15);
 const f=id=>plain(ITEM[id].jp)+" ("+ITEM[id].en+")";
 return `MAINICHI JAPANESE PROGRESS (${ymd()})
Goals: travel + Japanese media. Skills: listening, speaking, reading/kanji. Polite form first. Types answers.
Streak: ${streak()} days. Badges: ${(()=>{try{const r=achRank();return r.cur[2]+" rank, "+r.pts+"/"+r.max+" points"}catch(e){return"n/a"}})()}.${S.placement?` Placement test (${S.placement.date}): ${S.placement.score}/${S.placement.of} (basic ${S.placement.levels[1]}/8, everyday ${S.placement.levels[2]}/8, harder ${S.placement.levels[3]}/8).`:""} Known (7+ day interval): ${known.length}/${D.length}. Learning: ${learning.length}. Not started: ${D.length-ids.length}.
WEAK (drill these): ${weak.map(f).join("; ")||"none yet"}
LEARNING: ${learning.map(id=>plain(ITEM[id].jp)).join("、")||"none"}
KNOWN: ${known.map(id=>plain(ITEM[id].jp)).join("、")||"none"}
TODAY'S THEME: ${themeToday()?TAGS[themeToday()]:"not picked"}
TANGO (word lists): ${VOC.filter(v=>S.items[VID(v)]).length} words in reviews, ${Object.keys(S.vKnown).length} marked known. Quiz scores: ${Object.keys(S.vq).map(l=>VLIST[l].name+" "+S.vq[l].last+"/"+S.vq[l].of).join("; ")||"none yet"}
GRAMMAR LEARNED: ${S.gDone.map(id=>plain(G.find(g=>g.id===id).title)).join("; ")||"none yet"}${grammarDoneToday()?" (today: "+plain(grammarToday().title)+")":""}
GRAMMAR QUIZ SCORES: ${Object.keys(S.gScores).map(id=>id+" best "+S.gScores[id].best+"/10, last "+S.gScores[id].last+"/10").join("; ")||"none yet"}
REAL JAPANESE INPUT: ${inpSummary()}
JLPT MINI MOCK SCORES: ${Object.keys(S.jScores).map(l=>"N"+l+" best "+S.jScores[l].best+"/"+S.jScores[l].of+", last "+S.jScores[l].last).join("; ")||"none yet"}
CULTURE READ: ${S.cDone.map(id=>C.find(c=>c.id===id).title).join("; ")||"none yet"}
ROLEPLAYS: ${S.rpLog.slice(-8).map(l=>l.d+" "+((RP.find(r=>r.id===l.s)||{}).name||l.s)+(l.m==="mission"?" mission "+l.done+"/"+l.of:" freestyle")).join("; ")||"none yet"}
KNOWN QUIZ: ${S.kqz?S.kqz.last+"/"+S.kqz.of+" on "+S.kqz.date:"not taken"}
COUNTER QUIZ: ${S.cq?"best "+S.cq.best+"/"+S.cq.of+", last "+S.cq.last:"not taken"}
KANJI QUIZ SCORES: ${Object.keys(S.kq).map(c=>(KCATS.find(x=>x[0]===c)||[0,c])[1]+" best "+S.kq[c].best+"/"+S.kq[c].of+", last "+S.kq[c].last).join("; ")||"none yet"}
KANJI WRITING: ${(()=>{const w=Object.entries(S.kwp||{});if(!w.length)return"not practiced yet";const miss=w.filter(([k,v])=>!v.ok).map(([k])=>k);return w.length+" kanji practiced, "+(w.length-miss.length)+" perfect from memory last time"+(miss.length?"; needs work: "+miss.join(""):"")})()}
KANJI SEEN (${Object.keys(S.kanji).length}): ${Object.keys(S.kanji).join("")||"none"}`;
}

/* ---------- achievements: tiered badges worked out from progress; S.ach records when each tier was earned ---------- */
const achDays=()=>Object.keys(S.log).filter(d=>S.log[d]&&S.log[d].r>0).sort();
function achBestStreak(){let best=0,run=0,prev=null;for(const d of achDays()){const t=new Date(d+"T12:00");run=prev&&(t-prev)<1.5*DAY?run+1:1;best=Math.max(best,run);prev=t}return Math.max(best,streak())}
function achComeback(){let n=0,prev=null;for(const d of achDays()){const t=new Date(d+"T12:00");if(prev&&(t-prev)>=7*DAY)n++;prev=t}return n}
const achKnown=pre=>Object.keys(S.items).filter(id=>(pre?id.startsWith(pre):isPhrase(id))&&S.items[id].ivl>=7).length;
function achPerfect(){const all=x=>x&&x.best>=(x.bof||x.of);let n=Object.values(S.gScores).filter(x=>x.best>=10).length;
 for(const o of [S.vq,S.kq,S.jScores])n+=Object.values(o||{}).filter(all).length;return n+(all(S.cq)?1:0)+(all(S.kqz)?1:0)}
defineAchievements([
 {id:"streak",ic:"flame",n:"Daily habit",j:"毎日",u:"day streak (best)",v:achBestStreak,t:[3,7,14,30,100,365]},
 {id:"days",ic:"calendar-check",n:"Study days",j:"勉強日",u:"days studied",v:()=>achDays().length,t:[5,30,100,250,500]},
 {id:"rev",ic:"repeat",n:"Reviewer",j:"復習",u:"reviews",v:()=>Object.values(S.log).reduce((a,l)=>a+(l.r||0),0),t:[50,250,1000,3000,10000]},
 {id:"phr",ic:"message-square-quote",n:"Phrasebook",j:"フレーズ",u:"phrases known",v:()=>achKnown(),t:[10,50,150,300,D.length]},
 {id:"theme",ic:"map",n:"Theme master",j:"制覇",u:"themes fully known",v:()=>TAGSORT.filter(t=>ORDER.every(id=>ITEM[id].tag!==t||statusOf(id)==="known")).length,t:[1,4,8,TAGSORT.length]},
 {id:"word",ic:"book-a",n:"Word hoard",j:"単語",u:"words known",v:()=>new Set([...Object.keys(S.vKnown),...Object.keys(S.items).filter(id=>id.startsWith("v:")&&S.items[id].ivl>=7)]).size,t:[25,100,300,VOC.length]},
 {id:"kanji",ic:"brush",n:"Kanji collector",j:"漢字",u:"kanji met",v:()=>Object.keys(S.kanji).length,t:[25,100,300,800]},
 {id:"gram",ic:"book-open-text",n:"Grammar",j:"文法",u:"grammar lessons",v:()=>S.gDone.length,t:[1,10,25,G.length]},
 {id:"cult",ic:"landmark",n:"Culture buff",j:"文化",u:"culture lessons",v:()=>S.cDone.length,t:[1,10,30,C.length]},
 {id:"rp",ic:"drama",n:"Conversationalist",j:"会話",u:"roleplays",v:()=>S.rpLog.length,t:[1,10,30,100]},
 {id:"miss",ic:"target",n:"Mission accomplished",j:"任務完了",u:"perfect missions",v:()=>S.rpLog.filter(l=>l.m==="mission"&&l.of&&l.done>=l.of).length,t:[1,5,20]},
 {id:"media",ic:"tv",n:"Immersion",j:"多聴多読",u:"min of real Japanese",v:()=>inpAll(),t:[60,300,1200,3000,6000]},
 {id:"ace",ic:"award",n:"Ace",j:"満点",u:"perfect quiz scores",v:achPerfect,t:[1,5,15,40]},
 {id:"build",ic:"blocks",n:"Builder",j:"組み立て",u:"sentences built",v:()=>S.ax.ob,t:[5,25,100]},
 {id:"pday",ic:"sparkles",n:"Perfect day",j:"完璧",u:"days with every step done",v:()=>Object.keys(S.ax.pd).length,t:[1,7,30,100]},
 {id:"back",ic:"undo-2",n:"Welcome back",j:"お帰り",u:"comeback after a week away",v:achComeback,t:[1]},
 {id:"bird",ic:"sunrise",n:"Early bird",j:"早起き",u:"review between 5 and 7 am",v:()=>S.ax.bird,t:[1]},
 {id:"owl",ic:"moon",n:"Night owl",j:"夜更かし",u:"review after 11 pm",v:()=>S.ax.owl,t:[1]}
]);
let achQ=[];
function achCheck(){
 const list=achAll(),fresh=[];
 for(const x of list)for(let i=0;i<x.tier;i++){const k=x.a.id+":"+i;if(!S.ach[k]){S.ach[k]=ymd();fresh.push([x,i+1])}}
 if(!fresh.length){if(!S.achInit){S.achInit=true;save()}return}
 const quiet=!S.achInit;S.achInit=true;
 if(!quiet){const best={};for(const f of fresh)if(!best[f[0].a.id]||best[f[0].a.id][1]<f[1])best[f[0].a.id]=f;achQ.push(...Object.values(best));achToast()}
 save();
}
let achShowing=false;
function achToast(){
 if(achShowing||!achQ.length)return;achShowing=true;
 const [x,t]=achQ.shift(),box=$("#toast"),b=document.createElement("button");b.type="button";
 b.innerHTML=`${medal(x,true,t)}<span><b>Badge unlocked: ${esc(x.a.n)}</b><span class="small mute">${x.a.t.length>1?TIERN[Math.min(5,t-1)]+" · ":""}${fmtN(x.a.t[t-1])} ${esc(x.a.u)}</span></span>`;
 b.onclick=()=>{b.remove();show("badges")};box.append(b);
 setTimeout(()=>{b.remove();achShowing=false;achToast()},4200);
}
document.addEventListener("click",e=>{
 if(e.target.closest("[data-badges],#rankb"))show("badges");
 const b=e.target.closest('[data-oba="play"],[data-oba="rand"],[data-bla="play"],[data-bla="rand"]');if(b){S.ax.ob++;save()}
});

/* ---------- tabs ---------- */
function show(t){
 document.querySelectorAll("#tabs button").forEach(b=>{b.setAttribute("aria-current",b.dataset.t===t);if(b.dataset.t===t)b.scrollIntoView({block:"nearest",inline:"nearest"})});
 ["today","badges","deck","tango","media","library","culture","quiz","build","rp","kanji","tutor"].forEach(v=>$("#v-"+v).classList.toggle("hidden",v!==t));
 if(t==="today")renderToday();
 if(t==="deck")renderDeck();if(t==="tango")renderTango();if(t==="kanji")renderKanji();if(t==="library")renderLibrary();if(t==="build")renderBuild();if(t==="rp")renderRoleplay();if(t==="culture")renderCulture();if(t==="quiz")renderQuiz();if(t==="media")renderMedia();if(t==="tutor")renderTutor();if(t==="badges")renderBadges();
}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>show(b.dataset.t));
document.addEventListener("click",e=>{if(e.target.closest("[data-home]")){if(typeof stopSpeech==="function")stopSpeech();Today.phase="home";show("today")}});
document.addEventListener("click",e=>{const r=e.target.closest("ruby");if(r&&!r.closest(".board"))r.classList.toggle("on")});
document.addEventListener("keydown",e=>{const r=e.target.closest&&e.target.closest("ruby");if(r&&(e.key==="Enter"||e.key===" ")){e.preventDefault();r.classList.toggle("on")}
 if(Today.phase==="session"&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`[data-g="${e.key}"]`);if(b)b.click()}});

/* what the React parts call back into (see react/legacyHooks.js) */
H.show=show;H.summary=summary;
H.cultureOpened=()=>{Today.phase="home"};
H.lessons={startPhraseLesson,cultureOpenedFromLessons:()=>{Today.phase="home"}};
voices.changed=()=>H.voicesChanged();

renderBoard();renderToday();

/* ---------- capabilities ---------- */
if(window.claude&&claude.use){
 claude.use("sample").then(s=>{caps.sample=s}).catch(()=>{});
 claude.use("tts").then(t=>{caps.tts=t;if(t)voices.changed()}).catch(()=>{});
 claude.use("db").then(async d=>{
  if(!d)return;db=d;
  const timer=setTimeout(()=>{$("#sync").textContent="Couldn't reach your Claude account; progress is saved in this browser."},10000);
  try{
   const snap=await db.doc("progress/main").get();
   if(snap.metadata&&snap.metadata.fromCache){clearTimeout(timer);return}
   clearTimeout(timer);
   if(snap.exists){const r=snap.data();if(r.savedAt>S.savedAt){try{Object.assign(S,JSON.parse(r.state));applyScheme();fillDefaults();Object.keys(S.rpw).forEach(registerRP);Object.keys(S.items).forEach(registerConj);Object.keys(S.items).forEach(registerJ);localStorage.setItem(KEY,JSON.stringify(S));renderBoard();notify()}catch(e){}}}
   remoteReady=true;$("#sync").textContent="Progress syncs to your Claude account · tutor can read it.";
   if(S.savedAt&&(!snap.exists||S.savedAt>snap.data().savedAt))pushRemote();
  }catch(e){clearTimeout(timer)}
 }).catch(()=>{});
}
}
