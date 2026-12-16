/* The original single-file app, being split into modules and React components piece by piece. */
import { C } from "./data/culture";
import { $ } from "./lib/dom";
import { H } from "./react/legacyHooks";
import { renderCulture, showCultureLesson } from "./culture/bridge";
import { inpTot, inpAll, inpSummary, ringHTML } from "./media/input";
import { renderMedia } from "./media/bridge";
import { ACH, TIERN, defineAchievements, achAll, achRank, achNext, tcol, fmtN, medal } from "./badges/achievements";
import { renderBadges } from "./badges/bridge";
import { S, KEY, fillDefaults, notify, save, onSave, statusOf } from "./state/store";
import { strokes, RMO } from "./kanji/strokes";
import { writer, closeWriter, kTracer } from "./kanji/bridge";
import { esc, DAY, ymd, endToday, shuffle } from "./lib/util";
import { RB, ruby, kana, plain, toHira, norm, RK, romaToKana } from "./lib/japanese";
import { KLV } from "./data/kanjiLevels";
import { SPK } from "./data/speech";
import { WB, LEX } from "./data/words";
import { VGROUPS, VOC } from "./data/vocab";
import { D, TAGS, WHO, WHOID, TB, TAGSORT, ORDER, STATIC_DIALOGUES, MEDIA } from "./data/phrases";
{
/* ---------- content: [id, tag, level, japanese, english, casual, note] ; {漢字|かな} marks readings ---------- */
const ITEM=Object.fromEntries(D.map(d=>{const m=d[4].match(/\s*\(([^)]+)\)\s*$/),w=m&&WHO[m[1]]||WHOID[d[0]]||"";return[d[0],{id:d[0],tag:d[1],lvl:d[2],jp:d[3],en:m&&WHO[m[1]]?d[4].slice(0,m.index):d[4],cas:d[5],note:d[6],who:w,tb:TB[d[0]]||""}]}));
const HEARICON='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 2.5h12v8.5H7.5L4 14v-3H2z" fill="currentColor"/></svg>';
const whoHTML=it=>it&&it.who?`<span class="heard">${HEARICON}You’ll hear this · ${esc(it.who)}</span>`:"";


/* ---------- helpers ---------- */

/* ---------- state ---------- */
let achT=null,db=null,remoteReady=false,saveT=null,sample=null,tts=null;
onSave(()=>{
 if(db&&remoteReady){clearTimeout(saveT);saveT=setTimeout(pushRemote,1500)}
 renderBoard();
 clearTimeout(achT);achT=setTimeout(achCheck,400);
});
async function pushRemote(){
 try{await db.doc("progress/main").set({savedAt:S.savedAt,state:JSON.stringify(S),summary:summary()});$("#sync").textContent="Progress synced to your Claude account · tutor can read it."}
 catch(e){$("#sync").textContent="Couldn't sync just now; progress is still saved in this browser."}
}
const todayLog=()=>S.log[ymd()]||(S.log[ymd()]={r:0,n:0});
function dueIds(){const e=endToday();return Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].due<=e).sort((a,b)=>S.items[a].due-S.items[b].due)}
const themeToday=()=>S.themeDate===ymd()&&TAGS[S.theme]?S.theme:null;
function newIds(){const t=themeToday();if(!t)return[];const c=pChunks(t)[planP(t)]||[];return c.filter(id=>!S.items[id])}
function themeStats(t){const ids=ORDER.filter(id=>ITEM[id].tag===t);return{all:ids.length,started:ids.filter(id=>S.items[id]).length}}
function newLeft(){return Math.max(0,S.newPerDay-todayLog().n)}

function grade(id,g){
 const s=S.items[id]||(S.items[id]={ivl:0,ease:2.5,reps:0,lapses:0,due:0});
 const now=Date.now();
 if(g<=2){
  /* not right yet: relearn now, keep in today's session */
  if(s.ivl>=1){if(g===1){s.lapses++;s.ease=Math.max(1.3,s.ease-.2);s.ivl=Math.max(1,s.ivl*.25)}else s.ease=Math.max(1.3,s.ease-.15)}
  s.relearn=true;s.due=now+(g===1?60e3:5*60e3);
 }else{
  let ivl;
  if(s.relearn)ivl=g===3?Math.max(1,s.ivl):Math.max(2,s.ivl*1.5);
  else if(s.ivl<1)ivl=g===3?1:4;
  else if(g===3)ivl=s.ivl*s.ease;
  else{s.ease+=.15;ivl=s.ivl*s.ease*1.3}
  ivl=Math.min(365,ivl*(.95+Math.random()*.1));
  s.ivl=ivl;s.relearn=false;s.due=now+Math.round(ivl)*DAY-3*3600e3;
 }
 s.reps++;s.last=g;s.seen=now;
 {const hr=new Date().getHours();if(hr>=23||hr<3)S.ax.owl++;else if(hr>=5&&hr<7)S.ax.bird++}
 todayLog().r++;save();
}
function preview(id,g){
 if(g<=2)return"again today";
 const s=S.items[id];let v;
 if(!s||(s.ivl<1&&!s.relearn))v=g===3?1:4;
 else if(s.relearn)v=g===3?Math.max(1,s.ivl):Math.max(2,s.ivl*1.5);
 else v=g===3?s.ivl*s.ease:s.ivl*(s.ease+.15)*1.3;
 return v<30?Math.round(v)+(Math.round(v)===1?" day":" days"):Math.round(v/30)+" mo";
}

/* ---------- kanji log: every kanji shown on screen ---------- */
const KJ=/[\u4e00-\u9fff々]/;
function seenK(...strs){
 let ch=false;const day=ymd();
 for(const str of strs){
  if(!str)continue;
  const words=[];String(str).replace(RB,(m,k,r)=>{words.push([k,r]);return""});
  const bare=String(str).replace(RB,"");
  for(const c of bare)if(KJ.test(c))words.push([c,""]);
  for(const [k,r] of words){
   if(!KJ.test(k))continue;
   if(r&&!S.kw[k])S.kw[k]={r,p:plain(str)};
   for(const c of k){if(!KJ.test(c))continue;const e=S.kanji[c]||(S.kanji[c]={f:day,n:0,w:[]});e.n++;if(r&&!e.w.includes(k)&&e.w.length<12)e.w.push(k);ch=true}
  }
 }
 if(ch)save();
}


/* ---------- color schemes: tokens per scheme, light and dark ---------- */
const SCHEMES={
 station:{n:"Station board",L:{bg:"#ffffff",ink:"#14171f",mute:"#5b6170",line:"#e3e5ea",card:"#ffffff",soft:"#f2f4f8",ind:"#1b2f5e",ind2:"#1b2f5e",ver:"#e0402b",sup:"#3d5a99",deep:"#2b2f38",onacc:"#ffffff",ok:"#1d7a46",warn:"#a35b00"},D:{bg:"#0e1320",ink:"#e8ebf2",mute:"#9aa3b5",line:"#262f44",card:"#161d2e",soft:"#1b2438",ind:"#2c4685",ind2:"#8fa6e0",ver:"#ef5a43",sup:"#4d6db3",deep:"#2a3040",onacc:"#ffffff",ok:"#5fd197",warn:"#f0b45a"}},
 torii:{n:"Torii",L:{bg:"#ffffff",ink:"#1b1a19",mute:"#5f5b57",line:"#ebe5e1",card:"#ffffff",soft:"#f7f1ee",ind:"#c8361f",ind2:"#b02f1b",ver:"#1e6b52",sup:"#8c2414",deep:"#2a2826",onacc:"#ffffff",ok:"#1e6b52",warn:"#a35b00"},D:{bg:"#141110",ink:"#f1ebe8",mute:"#a9a09b",line:"#332b28",card:"#1d1816",soft:"#26201d",ind:"#c23d27",ind2:"#ef7a63",ver:"#3fa384",sup:"#9c3220",deep:"#2f2a27",onacc:"#0e1a15",ok:"#4cc39b",warn:"#f0b45a"}},
 matcha:{n:"Matcha & washi",L:{bg:"#f6f3ea",ink:"#23261e",mute:"#60645a",line:"#e2ddcf",card:"#fffdf7",soft:"#eeeadd",ind:"#4f7a3a",ind2:"#3f6a2c",ver:"#a8325a",sup:"#2f5226",deep:"#3a3d33",onacc:"#ffffff",ok:"#3f7f34",warn:"#9a5a00"},D:{bg:"#14160f",ink:"#ecebe2",mute:"#a3a596",line:"#2c3024",card:"#1b1e15",soft:"#23271c",ind:"#4f7d39",ind2:"#8fc172",ver:"#d4628a",sup:"#3e6a31",deep:"#2d3127",onacc:"#1c0b12",ok:"#7fcf6b",warn:"#e8b25c"}},
 sakura:{n:"Sakura & sumi",L:{bg:"#ffffff",ink:"#1d1f24",mute:"#5f626b",line:"#e9e6e8",card:"#ffffff",soft:"#fbf0f3",ind:"#262a33",ind2:"#262a33",ver:"#d64f78",sup:"#5a6070",deep:"#3a3f4b",onacc:"#ffffff",ok:"#1d7a55",warn:"#a35b00"},D:{bg:"#121318",ink:"#eeeef2",mute:"#a0a2ad",line:"#2b2d36",card:"#1a1b22",soft:"#24222b",ind:"#3a3f4d",ind2:"#c3c8d6",ver:"#f27ca0",sup:"#666d80",deep:"#30333e",onacc:"#2a0c16",ok:"#5fd1a3",warn:"#f0b45a"}},
 fuji:{n:"Fuji sky",L:{bg:"#ffffff",ink:"#10263d",mute:"#55657a",line:"#e1e8f0",card:"#ffffff",soft:"#eef5fb",ind:"#2a74b3",ind2:"#1f639c",ver:"#e85a3c",sup:"#1d5a8f",deep:"#1f3550",onacc:"#ffffff",ok:"#18795a",warn:"#a35b00"},D:{bg:"#0c1622",ink:"#e6eef7",mute:"#9badc2",line:"#213245",card:"#12202f",soft:"#182a3c",ind:"#2f7cbd",ind2:"#7db8ea",ver:"#f47a5e",sup:"#2c6aa3",deep:"#22384f",onacc:"#2a0d06",ok:"#5fd1a6",warn:"#f0b45a"}}
};
function applyScheme(){const sc=SCHEMES[S.scheme]||SCHEMES.matcha,r=document.documentElement.style;for(const k in sc.L)r.setProperty("--"+k,`light-dark(${sc.L[k]},${sc.D[k]})`)}
applyScheme();

/* ---------- audio ---------- */
/* Voices: "claude:<name>" or "sys:<voiceURI>". Two voices (A/B) alternate so you hear different speakers. Text keeps its kanji so the voice gets word breaks and pitch right. */
const CV=[["glassy","Claude voice · Glassy"],["rounded","Claude voice · Rounded"],["airy","Claude voice · Airy"],["buttery","Claude voice · Buttery"]];
const MACV={kyoko:"female",otoya:"male","o-ren":"female",hattori:"male"};
const jaVoices=()=>{try{return speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang))}catch(e){return[]}};
const vLabel=v=>{const k=Object.keys(MACV).find(k=>v.name.toLowerCase().startsWith(k));return v.name+(k?" ("+MACV[k]+")":"")+(/enhanced|premium|siri/i.test(v.name)?" ★":"")};
const sayText=t=>String(t||"").replace(/〜/g,"なになに");/* word breaks inside kanji compounds, so Claude voices don't mis-split kana (さつえい きんし, not さつえ いきんし) */
const kanaT=t=>{const k=kana(t);return SPK[k]||k},kanjiT=t=>plain(t);
let vTurn=0,refillV=()=>{};
function sysSpeak(t,vid,pitch){return new Promise(res=>{try{const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";u.rate=S.rate;const vs=jaVoices();const v=vs.find(x=>x.voiceURI===vid)||vs[0];if(v)u.voice=v;if(pitch)u.pitch=pitch;u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(e){res()}})}
async function speakWith(vid,t){
 if(vid.startsWith("claude:")&&tts){try{await tts.speak(kanaT(t),{language:"ja",rate:S.rate,voice:vid.slice(7)});return}catch(e){}}
 try{speechSynthesis.cancel()}catch(e){}
 await sysSpeak(kanjiT(t),vid.startsWith("sys:")?vid.slice(4):"");
}
async function say(text){const vid=(vTurn++%2)?S.vb:S.va;await speakWith(vid,sayText(text))}

/* ---------- board ---------- */
function streak(){let n=0;const d=new Date();if(!S.log[ymd(d)])d.setDate(d.getDate()-1);while(S.log[ymd(d)]&&S.log[ymd(d)].r>0){n++;d.setDate(d.getDate()-1)}return n}
function renderBoard(){
 const y=new Date();y.setDate(y.getDate()-1);const yl=S.log[ymd(y)];
 $("#yday").textContent=(yl?yl.r:0)+" reviews";
 const t1=endToday()+DAY;$("#tmr").textContent=Object.values(S.items).filter(s=>s.due>endToday()&&s.due<=t1).length+" due";
 $("#streak").textContent="Streak "+streak()+(streak()===1?" day":" days");
 try{const r=achRank();$("#rankt").textContent=r.cur[1]+" · "+r.pts}catch(e){}
 $("#known").textContent=Object.keys(S.items).filter(id=>isPhrase(id)&&statusOf(id)==="known").length+" of "+D.length+" phrases known";
}

/* ---------- today / session ---------- */
let Q=[],qTotal=0,phase="home",listenDone=false;
const T=$("#v-today");
const STEPIC={review:"repeat",new:"circle-plus",grammar:"book-open-text",listen:"headphones",media:"tv",culture:"landmark"};
function steps(cur){
 const lg=todayLog(),due=dueIds().length;
 const st=[["review","Review",due?due+" due":"All done",!due&&lg.r>0],(()=>{const t=themeToday();if(!t)return["new","New phrases","Pick a theme",false];const i=planP(t),k="p:"+t+":"+i,dn=loggedToday(k);return["new","New phrases",TAGS[t]+" "+(i+1)+(dn?"":pDone(t,i)?" · review":" · "+newIds().length+" new"),dn]})(),["grammar","Grammar",grammarToday()?plain(grammarToday().title).split(":")[0]+(grammarIsReview()?" · review":""):"All learned",grammarDoneToday()],["listen","Listen","Short dialogue",listenDone],["media","Real Japanese",inpTot()+" / "+S.inp.goal+" min",inpTot()>=S.inp.goal]];
 const cu=cultureToday();
 if(cu){const dn=loggedToday("c:"+cu.id);st.push(["culture","+ Culture",cu.title+(!dn&&S.cDone.includes(cu.id)?" · review":""),dn])}
 if(st.every(s=>s[3])&&!S.ax.pd[ymd()]){S.ax.pd[ymd()]=1;save()}
 const tagN=cur===""?"button":"div";
 return '<div class="steps">'+st.map(s=>`<${tagN} ${tagN==="button"?`type="button" data-step="${s[0]}"`:""} class="step ${s[3]?"done":""} ${cur===s[0]?"now":""}"><b>${STEPIC[s[0]]?`<i class="ic i-${STEPIC[s[0]]}"></i>`:""}${s[1].replace(/^\+ /,"")}</b>${s[2]}</${tagN}>`).join("")+"</div>"+(cur===""?'<p class="mute small" style="margin:-8px 0 14px">Tap any step to do it, in any order.</p>':'<div class="row" style="margin:-8px 0 12px"><button type="button" data-home class="small"><i class="ic i-arrow-left"></i>All steps</button><span class="mute small">Your answers so far are saved.</span></div>');
}
function home(){
 phase="home";
 if(!S.placed){T.innerHTML=`<h2>Welcome back to Japanese</h2><p>Start with a scored placement test (about 10 minutes): 24 phrases, from basic to harder. You type each one in Japanese and Claude grades it. Phrases you get right go to light review; the rest become your new material, most useful first.</p><div class="row"><button class="pri" id="go-place">Start placement test</button><button id="skip-place">Skip, start from zero</button></div>`;
  $("#go-place").onclick=startPlacement;$("#skip-place").onclick=()=>{S.placed=true;save();home()};return}
 const due=dueIds().length,nl=newIds().length,th=themeToday();
 const fails=dueIds().filter(id=>S.items[id].relearn).length;
 T.innerHTML=`<h2>${due+nl?"Today's session":th?"Done for today. お疲れ様でした！":"Pick today's theme"}</h2>${steps("")}${ringHTML()}
 <p class="small" style="margin:0 0 6px"><b>Today's theme</b> <span class="mute">· new phrases come from here; reviews mix every theme</span></p>
 <div class="themes">${TAGSORT.map(t=>{const st=themeStats(t);return `<button data-th="${t}" aria-pressed="${t===th}" ${st.started>=st.all?'class="full"':''}>${TAGS[t]}<small>${st.started}/${st.all} started</small></button>`}).join("")}</div>
 ${th&&!nl&&!loggedToday("p:"+th+":"+planP(th))?`<p class="note">You already did ${esc(TAGS[th])} ${planP(th)+1}, so today it's a review. Tap New phrases to review it, or pick any lesson in the Lessons tab.</p>`:""}
 ${fails?`<p class="note"><b>${fails} missed phrase${fails>1?"s":""}</b> waiting. Each stays in your session until you get it right.</p>`:""}
 <div class="row"><button class="pri" id="go" ${due+nl?"":"disabled"}>Start all: ${due} reviews${th?" + "+nl+" new":""}</button>${grammarToday()&&!grammarDoneToday()?`<button id="go-gram">${grammarIsReview()?"Grammar review":"Grammar"}: ${ruby(grammarToday().title.split(":")[0])}</button>`:""}${cultureDue()?`<button id="go-cult">Culture: ${esc(cultureDue().title)}</button>`:""}<button id="go-listen">Listening dialogue</button><button id="go-media">Real media picks</button><button id="go-lessons"><i class="ic i-graduation-cap"></i>All lessons</button></div>
 ${achStrip()}
 ${th?"":'<p class="mute small">Pick a theme to add new phrases. You can start your reviews without one.</p>'}`;
 T.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{S.theme=b.dataset.th;S.themeDate=ymd();save();home()});
 T.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{const k=b.dataset.step;
  if(k==="review"){if(due||orderPlaces().length||buildKeys().length)startSession("rev");else stepNote("No reviews due right now. Come back later, or learn new phrases.")}
  else if(k==="new"){if(!th)stepNote("Pick a theme below first, then tap New phrases.");else startPhraseLesson(th,planP(th))}
  else if(k==="grammar"){if(grammarToday())startGrammar();else show("library")}
  else if(k==="listen")startListen();
  else if(k==="media")show("media");
  else if(k==="culture"){const cu=cultureToday();if(cu)startCulture(cu)}});
 function stepNote(m){let n=$("#stepnote");if(!n){n=document.createElement("p");n.id="stepnote";n.className="note";T.querySelector(".steps").after(n)}n.textContent=m}
 $("#ring").onclick=()=>show("media");$("#go").onclick=()=>startSession();if($("#go-gram"))$("#go-gram").onclick=startGrammar;if($("#go-cult"))$("#go-cult").onclick=()=>startCulture(cultureDue());$("#go-listen").onclick=startListen;$("#go-media").onclick=()=>show("media");$("#go-lessons").onclick=()=>show("library");
}
function startSession(mode){
 if(typeof mode!=="string")mode="";curLesson=null;
 Q=mode==="new"?[]:dueIds().map(id=>({id,kind:"rev"}));
 const n=mode==="rev"?[]:newIds();
 if(n.length&&themeToday())curLesson="p:"+themeToday()+":"+planP(themeToday());
 n.forEach((id,i)=>{Q.splice(Math.min(Q.length,(i+1)*4),0,{id,kind:"intro"})});
 const op=mode==="new"?[]:[...orderPlaces().map(pk=>({pk})),...buildKeys().map(bk=>({bk}))].sort(()=>Math.random()-.5).slice(0,2);
 op.forEach(({pk,bk})=>{const c=pk?obCompose(pk,obRandom(pk)):blCompose(bk,blRandom(bk));if(c)Q.splice(Math.floor(Math.random()*(Q.length+1)),0,{kind:"order",o:pk?{pk,...c}:{bk,...c}})});
 qTotal=Q.length;next();
}
function modeFor(id){const it=ITEM[id],s=S.items[id];if(it.mcq)return"mc";if(it.tag==="sign")return"read";if(it.tag==="grammar")return"speak";return(s&&s.reps%2===1)?"listen":"speak"}
function head(kind,label){const done=qTotal-Q.length;return `${steps(kind==="intro"?"new":"review")}<div class="bar" aria-hidden="true"><i style="width:${qTotal?Math.round(done/qTotal*100):0}%"></i></div><div class="card"><div class="ctop ${kind}"><span>${label}</span><span>${Q.length+1} left</span></div><div class="cbody" id="cb">`}
function next(){
 phase="session";
 if(!Q.length){if(curLesson){logLesson(curLesson);curLesson=null}home();T.insertAdjacentHTML("afterbegin",`<p class="note"><b>Session complete.</b> Next: ${grammarToday()&&!grammarDoneToday()?"today's grammar, then ":""}the listening dialogue${cultureDue()?", a culture mini lesson":""} and 10 minutes of real Japanese.</p>`);return}
 const q=Q.shift(),it=ITEM[q.id];
 if(q.kind==="order")return orderCard(q.o);
 if(q.kind==="intro")return intro(it);
 const m=modeFor(it.id);
 if(m==="mc")return mcReview(it);
 if(m==="listen"){
  T.innerHTML=head("listen","Listen · what does it mean?")+`${whoHTML(it)?`<p style="margin:0 0 10px">${whoHTML(it)}</p>`:""}<button class="play" id="pl" aria-label="Play audio"><i class="ic i-play"></i></button><p class="mute">Listen, say the meaning to yourself, then check.</p><div id="rev"></div><div class="row" id="act"><button class="pri" id="show">Show answer</button></div></div></div>`;
  $("#pl").onclick=()=>say(it.jp);say(it.jp);$("#show").onclick=()=>reveal(it,null);
 }else if(m==="read"){
  T.innerHTML=head("read","Read · type the reading")+`<div class="jp huge">${esc(plain(it.jp))}</div>${ansBox()}<div id="rev"></div></div></div>`;
  bindAns(it,"read");seenK(it.jp);
 }else{
  T.innerHTML=head("speak","Say it in Japanese")+`<span class="tag">${esc(tagLabel(it))}</span>${whoHTML(it)}<p class="prompt">${ruby(it.en)}</p><p class="mute small">Say it out loud, then type it. Polite form first.</p>${ansBox()}<div id="rev"></div></div></div>`;
  bindAns(it,"speak");
 }
}
function ansBox(){return `<form class="ans" id="af"><input type="text" id="ai" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" placeholder="${S.romaji?"type romaji or Japanese":"日本語で"}">${S.romaji?'<button type="button" class="kk" id="kk" aria-pressed="false" title="Switch hiragana / katakana (or hold Shift for katakana)">あ</button>':""}<button class="pri">Check</button></form><div class="row"><button id="idk">I don't know</button>${S.romaji?'<span class="mute small">あ/ア switches to katakana · or hold Shift while typing</span>':""}</div>`}
async function judge(it,mode,typed,busy){
 const a=norm(typed);
 if(it.conj){const ok=[kana(it.jp),plain(it.jp)].map(norm).includes(a);return {v:ok?"correct":"wrong",fb:ok?"Correct.":"Answer: "+plain(it.jp),you:typed}}
 if(mode==="read"){const ok=a===norm(kana(it.jp));return {v:ok?"correct":"wrong",fb:ok?"Correct reading.":"Reading: "+kana(it.jp),you:typed}}
 const acc=[kana(it.jp),plain(it.jp),...(it.tb?[kana(it.tb),plain(it.tb)]:[]),...String(it.cas).split("/").flatMap(c=>[kana(c),plain(c)])].map(norm).filter(Boolean);
 if(acc.includes(a))return {v:"correct",fb:"Exactly right.",you:typed};
 if(sample){
  if(busy)busy();
  try{
   const r=await sample.json(`You are a friendly Japanese teacher. A learner (polite-first, travel and media focus) was asked to say this in Japanese: "${plain(it.en)}".${it.ord?` It is an order at a ${it.ord}: every requested option must be included (any order, any natural phrasing such as で/にして/抜き/なし). A missing or wrong option makes it "close" at most.`:""}${it.bld?` It is a request (${it.bld}): every part of the model answer must be included (any order, any natural phrasing). A missing or wrong part makes it "close" at most.`:""}${it.gp?` This drills the grammar point "${it.gp}": they must use it; if they do not, the verdict is "close" at most.`:""} Model answer: "${plain(it.jp)}" (casual: "${plain(it.cas)||"none"}"${it.tb?`; textbook form "${plain(it.tb)}" is also correct, but mention the more natural way`:""}). The learner typed: "${typed}". Judge whether a Japanese person would understand it as meaning the same thing and whether it is natural. Accept other natural phrasings and the casual form. Ignore missing punctuation and kana vs kanji. Reply with JSON only: {"verdict":"correct"|"close"|"wrong","feedback":"one or two short sentences in English: what is good, the main fix if any","natural":"the most natural Japanese version of what they meant"}`,{modelTier:"quick"});
   return {v:["correct","close","wrong"].includes(r.verdict)?r.verdict:"close",fb:r.feedback,nat:r.natural,you:typed};
  }catch(err){}
 }
 return null;
}
const toKata=s=>s.replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
let kataMode=false;
function convert(v,final){
 /* lowercase runs follow the あ/ア toggle; UPPERCASE (Shift) runs become katakana */
 return v.replace(/[A-Z][A-Z'\-]*|[a-z'\-]+/g,run=>{const upper=/[A-Z]/.test(run[0]);const k=romaToKana(run,final);return(upper||kataMode)?toKata(k):k});
}
function romajiInput(inp){
 kataMode=false;
 inp.addEventListener("compositionend",()=>{inp.dataset.ce=Date.now()});
 inp.addEventListener("input",e=>{if(e.isComposing||!S.romaji)return;if(/[a-z]/i.test(inp.value))inp.value=convert(inp.value,false)});
 const kk=$("#kk");if(kk)kk.onclick=()=>{kataMode=!kataMode;kk.textContent=kataMode?"ア":"あ";kk.setAttribute("aria-pressed",kataMode);inp.focus()};
 kanjiAssist(inp);
}
/* ---------- kanji autofill: the kana you just typed -> kanji choices ----------
   dictionary: IPADIC (dict/<hex of first kana>.json, loaded when first needed), app words ranked first.
   Live bar under the box; Tab takes the first choice; Space or 漢 shows every choice. */
const KD={},KDP={};
const kdFile=ch=>ch.codePointAt(0).toString(16);
function kdLoad(ch){const f=kdFile(ch);if(KD[f])return Promise.resolve(KD[f]);return KDP[f]||(KDP[f]=fetch("dict/"+f+".json").then(r=>r.ok?r.json():{}).catch(()=>({})).then(d=>{KD[f]=d;return d}))}
const kdGet=k=>{const d=KD[kdFile(k)];return d&&d[k]};
/* endings typed after a verb/adjective stem: ます forms, た/て forms, ない, たい, adjective endings */
const KEND=/^(ます|ました|ません|ませんでした|ましょう|ますか|たい|たいです|たかった|た|て|ている|ています|てる|てください|る|ない|ないです|なかった|れる|られる|ば|よう|ろ|い|いです|く|くて|くない|かった|かったです|さ|そう|だ|で|です|でした)$/;
/* する after a noun: 予約します, 勉強して */
const KSURU=/^(します|しました|しません|しましょう|したい|したいです|して|している|しています|してください|した|する|しない|できます|できますか)$/;
function kdCands(run,all){
 const out=[],seen=new Set(),add=(w,len,rd)=>{const key=len+"|"+w;if(!seen.has(key)){seen.add(key);out.push({w,len,rd})}};
 for(let i=0;i<run.length;i++){
  const sub=run.slice(i);if(!all&&sub.length<2)continue;
  (kdGet(sub)||[]).forEach(w=>{if(w[0]!=="~")add(w,sub.length,sub)});
  /* conjugated: dictionary stem + the kana you typed after it (たべます → 食べます) */
  for(let j=sub.length-1;j>=1;j--){const pre=sub.slice(0,j),rest=sub.slice(j);if(!KEND.test(rest)&&!KSURU.test(rest))continue;(kdGet(pre)||[]).filter(w=>w[0]==="~"||(KSURU.test(rest)&&w.length>=2&&KJW.test(w[w.length-1]))).slice(0,all?6:3).forEach(w=>add(w.replace(/^~/,"")+rest,sub.length,sub))}
 }
 return out.slice(0,all?40:5);
}
function kanjiAssist(inp){
 if(S.kaf===false||inp.dataset.kaf)return;inp.dataset.kaf=1;
 const bar=document.createElement("div");bar.className="kbar";bar.setAttribute("aria-label","Kanji choices");
 (inp.form||inp).after(bar);
 let all=false,cands=[],run="";
 const tail=()=>{const pos=inp.selectionStart??inp.value.length,m=inp.value.slice(0,pos).match(/[ぁ-ゖー]{1,12}$/);return {pos,run:m?m[0]:""}};
 const draw=()=>{
  bar.innerHTML=`<button type="button" class="kbtn" data-kall aria-label="Show all kanji choices" title="Show all kanji choices (Space)">漢</button>`+
   (cands.length?cands.map((c,i)=>`<button type="button" data-kc2="${i}" title="${esc(c.rd)}"><span lang="ja">${esc(c.w)}</span>${i===0?'<small>Tab</small>':""}</button>`).join(""):`<span class="small mute">${run?(all?"No kanji for “"+esc(run)+"”":""):"Type in kana; kanji choices show here."}</span>`);
 };
 const update=async()=>{
  const t=tail();run=t.run;if(!run){cands=[];all=false;return draw()}
  await Promise.all([...new Set(run)].map(kdLoad));
  if(tail().run!==run)return;
  cands=kdCands(run,all);draw();
 };
 const pick=i=>{const c=cands[i];if(!c)return;const t=tail();const st=t.pos-c.len;
  inp.value=inp.value.slice(0,st)+c.w+inp.value.slice(t.pos);const np=st+c.w.length;inp.setSelectionRange(np,np);inp.focus();seenK(c.w);all=false;update()};
 inp.addEventListener("input",e=>{if(e.isComposing)return;all=false;update()});
 inp.addEventListener("keyup",e=>{if(/^Arrow|Home|End/.test(e.key))update()});
 inp.addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;
  if(e.key==="Tab"&&!e.shiftKey&&cands.length){e.preventDefault();pick(0)}
  else if(e.key===" "&&run){e.preventDefault();all=true;update()}
  else if(e.key==="Escape"&&all){all=false;update()}});
 bar.addEventListener("mousedown",e=>e.preventDefault());
 bar.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.kall!=null){all=!all;update();inp.focus()}else pick(+b.dataset.kc2)};
 draw();
}
/* Safari submits the form on the Enter that confirms a kanji choice; ignore that one */
const justComposed=inp=>Date.now()-(+inp.dataset.ce||0)<150;
function bindAns(it,mode){
 const inp=$("#ai");inp.focus();romajiInput(inp);
 $("#idk").onclick=()=>reveal(it,{v:"wrong",fb:"No problem. Read it, hear it, and say it out loud twice."});
 $("#af").onsubmit=async e=>{e.preventDefault();
  if(justComposed(inp))return;
  if(S.romaji)inp.value=convert(inp.value,true);
  if(!norm(inp.value))return;
  $("#af").querySelector("button").disabled=true;$("#idk").disabled=true;
  const r=await judge(it,mode,inp.value,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
  reveal(it,r||{v:"close",fb:"Compare with the model answer and grade yourself honestly.",you:inp.value});
 };
}
function reveal(it,res){
 const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();const act=$("#act");if(act)act.remove();
 const sug=res?{correct:3,close:2,wrong:1}[res.v]:0;
 $("#rev").innerHTML=(res?`<div class="verdict ${res.v}"><b>${{correct:"Correct",close:"Close",wrong:"Not yet"}[res.v]}</b>${res.you?'You typed: '+esc(res.you)+'<br>':''}${esc(res.fb||"")}${res.nat?'<br>Natural: '+esc(res.nat):''}</div>`:"")+
 `<div class="jp" id="rj" style="margin-top:12px">${ruby(it.jp)}</div><div class="row" style="margin-top:4px"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button id="ra">Show readings</button></div><p class="en">${ruby(it.en)}</p>${whoHTML(it)}${it.cas?`<div class="cas"><span class="lab">Casual</span>${ruby(it.cas)}</div>`:""}${it.tb?`<div class="cas tb"><span class="lab">Textbook</span>${ruby(it.tb)} <span class="mute" style="font-size:13px">· correct but stiffer</span></div>`:""}${obBtn(it)}${it.note?`<div class="note">${ruby(it.note)}</div>`:""}${wbHTML(it.id)}${kanjiRow(it.jp)}
 ${res&&res.v==="wrong"?`<p class="small mute" style="margin-top:14px">Say it out loud twice. It comes back later in this session until you get it right.</p><div class="grades" style="grid-template-columns:1fr"><button class="pri" data-g="1">Got it, show me again later</button></div>`:
 `<div class="grades" ${res&&res.v==="close"?'style="grid-template-columns:repeat(2,minmax(0,1fr))"':""}>${(res&&res.v==="close"?[[1,"Again"],[2,"Hard"]]:[[1,"Again"],[2,"Hard"],[3,"Good"],[4,"Easy"]]).map(([g,l])=>`<button data-g="${g}" class="${g===sug?"sug":""}">${l}<small>${preview(it.id,g)}</small></button>`).join("")}</div>${res&&res.v==="close"?'<p class="small mute">Close isn’t right yet, so it comes back this session.</p>':""}`}`;
 seenK(it.jp,it.cas);
 $("#rp").onclick=()=>say(it.jp);$("#ra").onclick=()=>$("#rj").classList.toggle("allr");
 if(modeFor(it.id)!=="listen")say(it.jp);
 T.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const g=+b.dataset.g;grade(it.id,g);if(g<=2)Q.splice(Math.min(Q.length,3+Math.floor(Math.random()*3)),0,{id:it.id,kind:"rev"});next()});
}
function intro(it){
 T.innerHTML=head("new","New phrase")+`<span class="tag">${esc(TAGS[it.tag])}</span>${whoHTML(it)}<div class="jp" id="rj">${ruby(it.jp)}</div><div class="row" style="margin-top:4px"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button id="ra">Show readings</button></div><p class="en">${esc(it.en)}</p>${it.cas?`<div class="cas"><span class="lab">Casual</span>${ruby(it.cas)}</div>`:""}${it.tb?`<div class="cas tb"><span class="lab">Textbook</span>${ruby(it.tb)} <span class="mute" style="font-size:13px">· correct but stiffer</span></div>`:""}${obBtn(it)}${it.note?`<div class="note">${esc(it.note)}</div>`:""}${wbHTML(it.id)}${kanjiRow(it.jp)}<p class="mute small">Hear it, repeat it out loud twice (shadowing), then test yourself right away.</p><div class="row"><button class="pri" id="ok">Got it, test me</button><button id="knew">I already know this</button></div></div></div>`;
 $("#rp").onclick=()=>say(it.jp);$("#ra").onclick=()=>$("#rj").classList.toggle("allr");say(it.jp);seenK(it.jp,it.cas);
 $("#ok").onclick=()=>{S.items[it.id]={ivl:0,ease:2.5,reps:0,lapses:0,due:Date.now()};todayLog().n++;save();Q.splice(Math.min(Q.length,2),0,{id:it.id,kind:"rev"});next()};
 $("#knew").onclick=()=>{S.items[it.id]={ivl:7,ease:2.6,reps:2,lapses:0,due:Date.now()+7*DAY};save();next()};
}

/* ---------- Tango (単語): vocabulary lists by category and JLPT level ---------- */
const VID=v=>"v:"+plain(v[2]);
const VLIST={};VGROUPS.forEach(g=>g[2].forEach(l=>VLIST[l[0]]={name:l[1],group:g[1]}));
VOC.forEach(v=>{ITEM[VID(v)]={id:VID(v),tag:"vocab",lvl:+v[1],jp:v[2],en:v[3],cas:"",note:"",who:"",tb:"",v:{list:v[0],jl:+v[1],pos:v[4],ex:v[5],exen:v[6]}}});
const vWords=l=>VOC.filter(v=>v[0]===l&&(!S.vLv||+v[1]===S.vLv));
const lvBadge=n=>`<span class="jl n${n}">N${n}</span>`;
function renderTango(){
 const V=$("#v-tango");
 V.innerHTML=`<h2>単語 Tango · word lists</h2><p class="mute small">${VOC.length} high-frequency words in ${VGROUPS.reduce((n,g)=>n+g[2].length,0)} lists. Add words to your reviews, mark ones you know, or take a quick quiz. JLPT levels are estimates (there's no official list since 2010).</p>
 <div class="row" style="margin:0 0 6px">${[0,5,4,3,2,1].map(n=>`<button class="obc${(S.vLv||0)===n?" on":""}" data-vlv="${n}" aria-pressed="${(S.vLv||0)===n}">${n?"N"+n:"All levels"}</button>`).join("")}</div>`+
 VGROUPS.map(g=>`<h3>${esc(g[1])}</h3><div class="vgrid">${g[2].map(([id,name])=>{const all=VOC.filter(v=>v[0]===id),ws=vWords(id);if(!ws.length)return"";
  const inR=ws.filter(v=>S.items[VID(v)]).length,kn=ws.filter(v=>S.vKnown[VID(v)]).length,sc=S.vq[id],lv=[5,4,3,2,1].map(n=>[n,all.filter(v=>+v[1]===n).length]).filter(x=>x[1]);
  return `<button class="vcard" data-vl="${id}"><b>${esc(name)}</b><span class="small mute">${ws.length} words · ${lv.map(x=>"N"+x[0]+" "+x[1]).join(" · ")}</span><span class="small">${inR} in reviews · ${kn} known</span><span class="small mute">${sc?`Quiz best ${sc.best}/${sc.of} · last ${sc.last}/${sc.of}`:"No quiz yet"}</span></button>`}).join("")}</div>`).join("");
 V.querySelectorAll("[data-vlv]").forEach(b=>b.onclick=()=>{S.vLv=+b.dataset.vlv||0;save();renderTango()});
 V.querySelectorAll("[data-vl]").forEach(b=>b.onclick=()=>openVList(b.dataset.vl));
}
function vAdd(id,now){if(S.items[id])return false;S.items[id]={ivl:0,ease:2.5,reps:0,lapses:0,due:now?Date.now():Date.now()};return true}
function openVList(l){
 const V=$("#v-tango"),ws=vWords(l);
 const draw=()=>{
  const toAdd=ws.filter(v=>!S.items[VID(v)]&&!S.vKnown[VID(v)]).length;
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="vback"><i class="ic i-arrow-left"></i>All lists</button></div><h2>${esc(VLIST[l].name)}</h2><p class="mute small">${esc(VLIST[l].group)} · ${ws.length} words${S.vLv?" at N"+S.vLv:""} · tap kanji for readings</p>
  <div class="row" style="margin:0 0 10px"><button class="pri" id="vall" ${toAdd?"":"disabled"}>+ Add ${toAdd} to reviews</button><button id="vquiz">Quiz (${Math.min(10,ws.length)})</button>${S.vq[l]?`<span class="small mute">Best ${S.vq[l].best}/${S.vq[l].of} · Last ${S.vq[l].last}/${S.vq[l].of} · ${S.vq[l].date}</span>`:""}</div>
  <div>${ws.map(v=>{const id=VID(v),inR=!!S.items[id],kn=!!S.vKnown[id];return `<div class="vrow${kn?" kn":""}"><button data-vp="${esc(id)}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j" lang="ja">${ruby(v[2])} ${lvBadge(v[1])}</div><div>${esc(v[3])} ${posHTML(v[4])}</div><div class="vex"><button class="mini" data-vs="${esc(v[5])}" aria-label="Play example"><i class="ic i-volume-2"></i></button> <span lang="ja">${ruby(v[5])}</span> <span class="mute">${esc(v[6])}</span></div>${kanjiRow(v[2])}</div><div class="vbtn">${KJW.test(plain(v[2]))?`<button data-vw="${esc(id)}"><i class="ic i-pencil"></i>Practice kanji</button>`:""}<button data-vr="${esc(id)}" ${inR?"disabled":""}>${inR?"In reviews ✓":"+ Review"}</button><button data-vk="${esc(id)}" aria-pressed="${kn}">${kn?"Known ✓":"I know it"}</button></div></div>`}).join("")}</div>`;
  seenK(...ws.map(v=>v[2]),...ws.map(v=>v[5]));
  $("#vback").onclick=renderTango;$("#vquiz").onclick=()=>vQuiz(l);
  $("#vall").onclick=()=>{ws.forEach(v=>{if(!S.vKnown[VID(v)])vAdd(VID(v))});save();draw()};
  V.querySelectorAll("[data-vp]").forEach(b=>b.onclick=()=>say(ITEM[b.dataset.vp].jp));
  V.querySelectorAll("[data-vs]").forEach(b=>b.onclick=()=>say(b.dataset.vs));
  V.querySelectorAll("[data-vr]").forEach(b=>b.onclick=()=>{vAdd(b.dataset.vr);save();draw()});
  V.querySelectorAll("[data-vw]").forEach(b=>b.onclick=()=>{const v=ws.find(x=>VID(x)===b.dataset.vw),ks=[...new Set([...plain(v[2])].filter(c=>KJW.test(c)&&c!=="々"))],y=window.scrollY;
   kWrite(ks,plain(v[2]),null,()=>{draw();window.scrollTo(0,y)},{V,direct:true,cue:{jp:v[2],en:v[3]}})});
  V.querySelectorAll("[data-vk]").forEach(b=>b.onclick=()=>{const id=b.dataset.vk;if(S.vKnown[id])delete S.vKnown[id];else S.vKnown[id]=1;save();draw()});
 };
 draw();window.scrollTo(0,0);
}
function vQuiz(l){
 const V=$("#v-tango"),pool=vWords(l),qs=shuffle(pool.slice()).slice(0,10);let i=0,score=0;const missed=[];
 const kanjiW=pool.filter(v=>/[一-鿿]/.test(plain(v[2])));
 const opts=(right,key,from)=>shuffle([right,...shuffle(from.filter(x=>key(x)!==key(right))).filter((x,j,a)=>a.findIndex(y=>key(y)===key(x))===j).slice(0,3)]);
 const ask=()=>{
  if(i>=qs.length)return end();
  const v=qs[i],canRead=/[一-鿿]/.test(plain(v[2]))&&kanjiW.length>=4,types=["meaning","listen",...(canRead?["reading"]:[])],t=types[Math.floor(Math.random()*types.length)];
  let prompt,choices,label,key;
  if(t==="meaning"){label="What does it mean?";prompt=`<div class="jp" lang="ja">${ruby(v[2])}</div>`;key=x=>x[3];choices=opts(v,key,pool).map(x=>[x===v,esc(x[3])])}
  else if(t==="listen"){label="Listen · what does it mean?";prompt=`<button class="play" id="vpl" aria-label="Play audio"><i class="ic i-play"></i></button>`;key=x=>x[3];choices=opts(v,key,pool).map(x=>[x===v,esc(x[3])])}
  else{label="How do you read it?";prompt=`<div class="jp huge" lang="ja">${esc(plain(v[2]))}</div>`;key=x=>kana(x[2]);choices=opts(v,key,kanjiW).map(x=>[x===v,esc(kana(x[2]))])}
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="vback"><i class="ic i-arrow-left"></i>${esc(VLIST[l].name)}</button></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><div class="card"><div class="ctop place"><span>${esc(VLIST[l].name)} quiz · ${label}</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${prompt}<div class="opts">${choices.map((c,j)=>`<button data-c="${j}">${c[1]}</button>`).join("")}</div><div id="rev"></div></div></div>`;
  $("#vback").onclick=()=>openVList(l);
  if(t==="listen"){$("#vpl").onclick=()=>say(v[2]);say(v[2])}
  if(t!=="listen")seenK(v[2]);
  V.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=choices[+b.dataset.c][0];
   box.querySelectorAll("button").forEach(x=>{if(choices[+x.dataset.c][0])x.classList.add("right")});if(!ok){b.classList.add("bad");missed.push(v)}else score++;
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b><span lang="ja">${ruby(v[2])}</span> (${esc(kana(v[2]))}) = ${esc(v[3])} ${posHTML(v[4])}<br><span lang="ja">${ruby(v[5])}</span> <span class="mute">${esc(v[6])}</span>${ok?"":"<br>Added to your reviews until you get it right."}</div><div class="row"><button class="pri" id="vnx">${i+1<qs.length?"Next":"See score"}</button><button id="vrp"><i class="ic i-volume-2"></i>Play</button></div>`;
   if(t!=="listen")say(v[2]);
   $("#vrp").onclick=()=>say(v[2]);$("#vnx").onclick=()=>{i++;ask()};$("#vnx").focus()});
 };
 const end=()=>{
  const prev=S.vq[l];S.vq[l]={best:Math.max(score,prev?prev.best:0),last:score,of:qs.length,date:ymd()};
  missed.forEach(v=>{const id=VID(v);if(S.items[id]){S.items[id].due=Date.now();S.items[id].relearn=true}else{vAdd(id);S.items[id].relearn=true}delete S.vKnown[id]});
  save();
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="vback"><i class="ic i-arrow-left"></i>${esc(VLIST[l].name)}</button></div><div class="card"><div class="ctop place"><span>Quiz score</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p><p class="mute">Best ${S.vq[l].best}/${qs.length}</p>${missed.length?`<p><b>Missed (now in your reviews until you get them right):</b></p><div>${missed.map(v=>`<div lang="ja" style="margin:4px 0">${ruby(v[2])} <span class="mute">${esc(kana(v[2]))} · ${esc(v[3])}</span></div>`).join("")}</div>`:"<p>Perfect. 完璧！</p>"}<div class="row"><button class="pri" id="vagain">Retake quiz</button><button id="vlist">Back to list</button></div></div></div>`;
  $("#vback").onclick=$("#vlist").onclick=()=>openVList(l);$("#vagain").onclick=()=>vQuiz(l);window.scrollTo(0,0);
 };
 ask();window.scrollTo(0,0);
}

/* ---------- order builder: tap options, the full order builds itself ---------- */
/* group t: pre = before item, of = item の X, mod = X で ; one = single choice */
const OB={
coffee:{name:"Coffee shop",tag:"coffee",join:"each",count:true,
 items:[["Coffee","コーヒー"],["Caffe latte","カフェラテ"],["Cappuccino","カプチーノ"],["Americano","アメリカーノ"],["Matcha latte","{抹茶|まっちゃ}ラテ"],["Tea","ティー"]],
 groups:[
  {en:"Hot / iced",t:"pre",one:1,o:[["Hot","ホット"],["Iced","アイス"]]},
  {en:"Size",t:"of",one:1,o:[["small","S"],["medium","M"],["large","L"]]},
  {en:"Milk",t:"mod",one:1,o:[["oat milk","オーツミルク"],["soy milk","{豆乳|とうにゅう}"],["low-fat milk","{低脂肪|ていしぼう}"]]},
  {en:"Sweetness",t:"mod",one:1,o:[["no sugar","{砂糖|さとう}なし"],["no syrup","シロップなし"],["less syrup","シロップ{少|すく}なめ"]]},
  {en:"Extras",t:"mod",o:[["decaf","デカフェ"],["extra shot","ショット{追加|ついか}"],["no whipped cream","ホイップなし"],["light ice","{氷|こおり}{少|すく}なめ"],["no ice","{氷|こおり}なし"]]}]},
food:{name:"Restaurant",tag:"food",join:"each",count:true,
 items:[["Fried chicken set meal","{唐揚|からあ}げ{定食|ていしょく}"],["Ginger pork set meal","しょうが{焼|や}き{定食|ていしょく}"],["Curry rice","カレーライス"],["Chicken & egg rice bowl","{親子丼|おやこどん}"],["Tempura udon","{天|てん}ぷらうどん"],["Pork cutlet bowl","カツ{丼|どん}"]],
 groups:[
  {en:"Portion",t:"mod",one:1,o:[["large portion","{大盛|おおも}り"],["small portion","{少|すく}なめ"]]},
  {en:"Rice",t:"mod",one:1,o:[["extra rice","ご{飯|はん}{大盛|おおも}り"],["less rice","ご{飯|はん}{少|すく}なめ"]]},
  {en:"Leave out",t:"mod",o:[["no green onions","ネギ{抜|ぬ}き"],["no onions","{玉|たま}ねぎ{抜|ぬ}き"],["no wasabi","わさび{抜|ぬ}き"],["no cilantro","パクチー{抜|ぬ}き"]]},
  {en:"Spice",t:"mod",one:1,o:[["mild","{辛|から}さ{控|ひか}えめ"],["extra spicy","{辛|から}め"]]},
  {en:"Sauce",t:"mod",o:[["dressing on the side","ドレッシング{別|べつ}"],["sauce on the side","ソース{別|べつ}"]]}]},
ramen:{name:"Ramen",tag:"food",join:"last",count:true,
 items:[["Soy sauce ramen","しょうゆラーメン"],["Miso ramen","{味噌|みそ}ラーメン"],["Pork-bone ramen","{豚骨|とんこつ}ラーメン"],["Salt ramen","{塩|しお}ラーメン"],["Dipping noodles","つけ{麺|めん}"]],
 groups:[
  {en:"Noodles",t:"mod",one:1,o:[["firm noodles","{麺|めん}かため"],["soft noodles","{麺|めん}やわらかめ"]]},
  {en:"Flavor",t:"mod",one:1,o:[["rich flavor","{味|あじ}{濃|こ}いめ"],["light flavor","{味|あじ}{薄|うす}め"]]},
  {en:"Oil",t:"mod",one:1,o:[["extra oil","{油|あぶら}{多|おお}め"],["less oil","{油|あぶら}{少|すく}なめ"]]},
  {en:"Portion",t:"mod",one:1,o:[["large portion","{大盛|おおも}り"]]},
  {en:"Toppings",t:"mod",o:[["seasoned egg","{味玉|あじたま}トッピング"],["extra chashu pork","チャーシュー{追加|ついか}"],["extra green onions","ネギ{多|おお}め"],["extra seaweed","のり{追加|ついか}"]]}]},
konbini:{name:"Konbini",tag:"konbini",join:"replies",
 groups:[
  {en:"Heating",one:1,o:[["heat it up, please","{温|あたた}めお{願|ねが}いします"],["no need to heat it","{温|あたた}めなくて{大丈夫|だいじょうぶ}です"]]},
  {en:"Utensils",u:1,o:[["chopsticks","お{箸|はし}"],["a spoon","スプーン"],["a fork","フォーク"]]},
  {en:"Bag",one:1,o:[["a bag, please","{袋|ふくろ}、お{願|ねが}いします"],["no bag","{袋|ふくろ}、{大丈夫|だいじょうぶ}です"]]},
  {en:"Receipt",one:1,o:[["no receipt","レシート、{大丈夫|だいじょうぶ}です"]]},
  {en:"Paying",one:1,o:[["by card","カードで"],["by transit IC card","{交通系|こうつうけい}ICで"],["by PayPay","PayPayで"],["in cash","{現金|げんきん}で"]]}]},
bar:{name:"Bar & izakaya",tag:"cafe",join:"each",count:true,
 items:[["Draft beer","{生|なま}"],["Highball","ハイボール"],["Lemon sour","レモンサワー"],["Plum wine","{梅酒|うめしゅ}"],["Sweet-potato shochu","{芋焼酎|いもじょうちゅう}"],["Barley shochu","{麦焼酎|むぎじょうちゅう}"]],
 groups:[
  {en:"How",t:"of",one:1,o:[["on the rocks","ロック"],["with soda","ソーダ{割|わ}り"],["with water","{水割|みずわ}り"],["with hot water","お{湯割|ゆわ}り"]]},
  {en:"Strength",t:"mod",one:1,o:[["strong","{濃|こ}いめ"],["weak","{薄|うす}め"]]},
  {en:"Ice",t:"mod",one:1,o:[["no ice","{氷|こおり}なし"]]}]}
};
const OBCOUNT=[["2","{二|ふた}つ"],["3","{三|みっ}つ"]];
const OBFOR={coffee:"coffee",cf_iced:"coffee",cf_blend:"coffee",cf_oat:"coffee",cf_hots:"coffee",cf_pointone:"coffee",cf_ice:"coffee",cf_decaf:"coffee",cf_andalso:"coffee",cf_cake:"coffee",mochikaeri:"coffee",
 korenishimasu:"food",chuumon:"food",oomori:"food",fd_nuki:"food",fd_same:"food",fd_spice:"food",omizu:"food",
 fukuro:"konbini",fukuroiran:"konbini",spoon:"konbini",receipt:"konbini",ic:"konbini",atatame:"konbini",hashi:"konbini",
 namabeer:"bar",toriaezu:"bar",okawari:"bar"};
/* sel: {item:i, c:count index or -1, g:[[option indexes] per group]} -> {jp, en} */
function obCompose(pk,sel){
 const P=OB[pk],G=P.groups,pick=(gi)=>(sel.g[gi]||[]).map(i=>G[gi].o[i]);
 if(P.join==="replies"){
  const jp=[],en=[];G.forEach((g,gi)=>{const o=pick(gi);if(!o.length)return;
   if(g.u){jp.push(o.map(x=>x[1]).join("と")+"、お{願|ねが}いします");en.push(o.map(x=>x[0]).join(" and ")+", please")}
   else{jp.push(o[0][1]);en.push(o[0][0])}});
  if(!jp.length)return null;
  return {jp:jp.join("。")+"。",en:en.map(s=>s[0].toUpperCase()+s.slice(1)).join(". ")+"."};
 }
 const it=P.items[sel.item];let hd="",tl="",mods=[],en=[];
 G.forEach((g,gi)=>pick(gi).forEach(o=>{if(g.t==="pre")hd+=o[1];else if(g.t==="of")tl+="の"+o[1];else mods.push(o[1]);
  if(g.t==="pre")en.unshift(o[0]);else en.push(o[0])}));
 const pre=en.length&&G[0].t==="pre"&&pick(0).length?en.shift():"";
 const head=hd+it[1]+tl, cnt=sel.c>=0?OBCOUNT[sel.c]:null;
 let jp=head;
 if(mods.length)jp+="、"+(P.join==="last"?mods.join("、")+"で":mods.map(m=>m+"で").join("、"));
 else if(!cnt)jp+="で";
 if(cnt)jp+="、"+cnt[1];
 jp+="お{願|ねが}いします";
 const name=(pre?pre+" ":"")+(pre?it[0].toLowerCase():it[0]);
 return {jp,en:(cnt?cnt[0]+" × ":"")+name+(en.length?", "+en.join(", "):"")};
}
function obRandom(pk){
 const P=OB[pk],sel={item:P.items?Math.floor(Math.random()*P.items.length):0,c:P.count&&Math.random()<.25?Math.floor(Math.random()*OBCOUNT.length):-1,g:[]};
 const r=Math.random;
 P.groups.forEach((g,gi)=>{
  if(g.t==="pre"){sel.g[gi]=[Math.floor(r()*g.o.length)];return}
  if(g.one){sel.g[gi]=r()<.5?[Math.floor(r()*g.o.length)]:[];return}
  sel.g[gi]=g.o.map((_,i)=>i).filter(()=>r()<.25).slice(0,2);
 });
 if(P.join==="replies"&&!sel.g.some(x=>x.length))sel.g[0]=[0];
 /* keep it a mouthful, not a novel: at most 3 options */
 let n=0;sel.g.forEach((x,gi)=>{if(P.groups[gi].t==="pre")return;sel.g[gi]=x.filter(()=>++n<=3)});
 /* always at least one change, so there is something to practice */
 if(!n){const gs=P.groups.map((g,gi)=>gi).filter(gi=>P.groups[gi].t!=="pre");const gi=gs[Math.floor(r()*gs.length)];sel.g[gi]=[Math.floor(r()*P.groups[gi].o.length)]}
 return sel;
}
function obEmpty(pk){const P=OB[pk];return {item:0,c:-1,g:P.groups.map(g=>g.t==="pre"?[0]:[])}}
function mountOB(el,pk){
 let sel=obEmpty(pk);
 const draw=()=>{
  const P=OB[pk],out=obCompose(pk,sel);
  const chip=(on,attr,label)=>`<button type="button" class="obc${on?" on":""}" ${attr} aria-pressed="${!!on}">${label}</button>`;
  el.innerHTML=`<div class="ob"><div class="obtabs">${Object.keys(OB).map(k=>chip(k===pk,`data-obp="${k}"`,esc(OB[k].name))).join("")}</div>`+
   (P.items?`<div class="obg"><span class="lab">Item</span>${P.items.map((x,i)=>chip(sel.item===i,`data-obi="${i}"`,esc(x[0]))).join("")}</div>`:"")+
   P.groups.map((g,gi)=>`<div class="obg"><span class="lab">${esc(g.en)}${g.one?"":" · any"}</span>${g.o.map((o,oi)=>chip((sel.g[gi]||[]).includes(oi),`data-obg="${gi}" data-obo="${oi}"`,esc(o[0]))).join("")}</div>`).join("")+
   (P.count?`<div class="obg"><span class="lab">How many</span>${chip(sel.c<0,'data-obc="-1"',"1")}${OBCOUNT.map((c,i)=>chip(sel.c===i,`data-obc="${i}"`,c[0])).join("")}</div>`:"")+
   `<div class="obout">${out?`<div class="jp" style="font-size:22px">${ruby(out.jp)}</div><p class="en" style="margin:6px 0 0">${esc(out.en)}</p>`:'<p class="mute">Pick something above.</p>'}<div class="row" style="margin-top:10px"><button type="button" data-oba="play"${out?"":" disabled"}><i class="ic i-volume-2"></i>Play</button><button type="button" data-oba="rand"><i class="ic i-dices"></i>Random order</button><button type="button" data-oba="clear">Clear</button></div></div>`+
   `<p class="small mute" style="margin:8px 0 0">${pk==="ramen"?"Ramen shops often take the noodle/flavor/oil requests in one breath: かため、こいめ、おおめ. Extra noodles later: {替玉|かえだま}お願いします.":pk==="konbini"?"These are your replies when the clerk asks. You only need the ones that come up.":"Item first, then each change + で. Tap readings on kanji."}</p></div>`;
  el.querySelectorAll("ruby").length;
  if(out)seenK(out.jp);
 };
 el.onclick=e=>{const b=e.target.closest("button");if(!b||!el.contains(b))return;const d=b.dataset;
  if(d.obp){pk=d.obp;sel=obEmpty(pk)}
  else if(d.obi!=null)sel.item=+d.obi;
  else if(d.obc!=null)sel.c=+d.obc;
  else if(d.obg!=null){const gi=+d.obg,oi=+d.obo,g=OB[pk].groups[gi],cur=sel.g[gi]||[];
   if(g.t==="pre")sel.g[gi]=[oi];
   else if(g.one)sel.g[gi]=cur.includes(oi)?[]:[oi];
   else sel.g[gi]=cur.includes(oi)?cur.filter(x=>x!==oi):[...cur,oi]}
  else if(d.oba==="play"){const o=obCompose(pk,sel);if(o)say(o.jp);return}
  else if(d.oba==="rand"){sel=obRandom(pk);draw();const o=obCompose(pk,sel);if(o)say(o.jp);return}
  else if(d.oba==="clear")sel=obEmpty(pk);
  else return;
  draw()};
 draw();
}
const obBtn=it=>OBFOR[it.id]?`<div class="obbox"><button type="button" class="obopen" data-ob="${OBFOR[it.id]}"><i class="ic i-blocks"></i>Build a full order</button><div class="obwrap"></div></div>`:"";
document.addEventListener("click",e=>{const b=e.target.closest("[data-ob]");if(!b)return;const w=b.parentElement.querySelector(".obwrap");
 if(w.firstChild){w.innerHTML="";b.setAttribute("aria-expanded","false");return}
 b.setAttribute("aria-expanded","true");mountOB(w,b.dataset.ob)});

/* random full orders in reviews: unlocked once you have studied 3+ phrases in that place's theme */
function orderPlaces(){return Object.keys(OB).filter(k=>Object.keys(S.items).filter(id=>ITEM[id]&&ITEM[id].tag===OB[k].tag).length>=3)}
function orderCard(o){
 const M=o.bk?BL[o.bk]:OB[o.pk];
 const it={id:"_order",tag:M.tag,jp:o.jp,en:o.en,cas:"",tb:"",ord:o.bk?"":M.name,bld:o.bk?M.name:""};
 T.innerHTML=head("speak",o.bk?"Say this in Japanese":"Order this in Japanese")+`<span class="tag"><i class="ic i-blocks"></i> ${esc(M.name)}</span><p class="prompt">${esc(o.en)}</p><p class="mute small">${o.pk==="konbini"?"You're at the register. Reply to the clerk with all of these.":o.bk?"Say it all out loud, then type it. Include every part.":"Say the whole order out loud, then type it. Include every option."}</p>${ansBox()}<div id="rev"></div></div></div>`;
 const inp=$("#ai");inp.focus();romajiInput(inp);
 const done=res=>{const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();
  const again=res.v!=="correct";
  $("#rev").innerHTML=`<div class="verdict ${res.v}"><b>${{correct:"Correct",close:"Close",wrong:"Not yet"}[res.v]}</b>${res.you?"You typed: "+esc(res.you)+"<br>":""}${esc(res.fb||"")}${res.nat?"<br>Natural: "+esc(res.nat):""}</div><div class="jp" id="rj" style="margin-top:12px">${ruby(o.jp)}</div><div class="row" style="margin-top:4px"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button id="ra">Show readings</button></div>${again?'<p class="small mute" style="margin-top:14px">Say it out loud twice. This order comes back later in this session until you get it right.</p>':""}<div class="row"><button class="pri" id="nx">${again?"Got it, show me again later":"Next"}</button></div>`;
  seenK(o.jp);say(o.jp);$("#rp").onclick=()=>say(o.jp);$("#ra").onclick=()=>$("#rj").classList.toggle("allr");
  $("#nx").onclick=()=>{if(again)Q.splice(Math.min(Q.length,3+Math.floor(Math.random()*3)),0,{kind:"order",o});next()};$("#nx").focus()};
 $("#idk").onclick=()=>done({v:"wrong",fb:o.bk?"No problem. Build it one short sentence at a time.":o.pk==="konbini"?"No problem. One short reply per thing the clerk asks.":"No problem. Build it in your head: item first, then each change + で."});
 $("#af").onsubmit=async e=>{e.preventDefault();
  if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!norm(inp.value))return;
  $("#af").querySelector("button").disabled=true;$("#idk").disabled=true;
  const r=await judge(it,"speak",inp.value,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
  if(r)return done(r);
  const typed=inp.value;
  $("#rev").innerHTML=`<p class="mute">Claude couldn't check this one. Compare yours with the answer:</p><p>You typed: ${esc(typed)}</p><div class="jp">${ruby(o.jp)}</div><div class="row"><button id="sy">Mine has everything</button><button id="sn">I missed something</button></div>`;
  $("#sy").onclick=()=>done({v:"correct",fb:"Self-marked.",you:typed});$("#sn").onclick=()=>done({v:"close",fb:"Self-marked.",you:typed});
 };
}

/* ---------- sentence builders: reservations, trains, directions, taxi, hotel, pharmacy, haircut, TCG, self-intro ---------- */
/* option: [chip label, jp, english sentence?]; group: {en, one?, req? (always one picked), wrap?:[jpPre,jpPost,enPre,enPost,enPreForOne?]}
   a builder without compose joins one short sentence per group */
const blCap=s=>s?s[0].toUpperCase()+s.slice(1):s,blList=a=>a.length<3?a.join(" and "):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
function blPart(g,xs){
 if(!xs.length)return null;
 if(g.wrap){const w=g.wrap;return [w[0]+xs.map(x=>x[1]).join("と")+w[1],((xs.length===1&&w[4])||w[2])+blList(xs.map(x=>x[0]))+w[3]]}
 return xs.map(x=>[x[1],x[2]||blCap(x[0])+"."]);
}
function blJoin(parts){parts=parts.filter(Boolean);if(!parts.length)return null;
 return {jp:parts.map(p=>p[0]).join("。")+"。",en:parts.map(p=>blCap(p[1])).join(" ")}}
const blRest=(B,p,from)=>B.groups.map((g,gi)=>gi>=from?blPart(g,p(gi)):null).filter(Boolean).flatMap(x=>Array.isArray(x[0])?x:[x]);
const STN=[["Tokyo","{東京|とうきょう}"],["Shinagawa","{品川|しながわ}"],["Nagoya","{名古屋|なごや}"],["Kyoto","{京都|きょうと}"],["Shin-Osaka","{新大阪|しんおおさか}"],["Hiroshima","{広島|ひろしま}"]];
const BL={
count:{name:"Counters",tag:"",
 hint:"Item, then number + counter, then お願いします/ください. No を before a request; を before a verb (買いたい, 借りたい). Unsure of the counter? つ works for most things.",
 groups:[
  {en:"Item",req:1,o:[
   ["tickets","{切符|きっぷ}","mai","ticket","tickets"],["cards","カード","mai","card","cards"],["T-shirts","Tシャツ","mai","T-shirt","T-shirts"],["plates","お{皿|さら}","mai","plate","plates"],["stamps","{切手|きって}","mai","stamp","stamps"],
   ["bottles of beer","{瓶|びん}ビール","hon","bottle of beer","bottles of beer"],["umbrellas","{傘|かさ}","hon","umbrella","umbrellas"],["pens","ペン","hon","pen","pens"],["bananas","バナナ","hon","banana","bananas"],
   ["books","{本|ほん}","satsu","book","books"],["manga","{漫画|まんが}","satsu","manga volume","manga volumes"],
   ["rice balls","おにぎり","ko","rice ball","rice balls"],["eggs","{卵|たまご}","ko","egg","eggs"],["cakes","ケーキ","ko","piece of cake","pieces of cake"],["apples","りんご","ko","apple","apples"],
   ["beers (glass)","{生|なま}ビール","hai","draft beer","draft beers"],["glasses of water","お{水|みず}","hai","glass of water","glasses of water"],["bowls of rice","ご{飯|はん}","hai","bowl of rice","bowls of rice"],
   ["this one","これ","tsu","of these","of these"],["ice creams","アイス","tsu","ice cream","ice creams"],
   ["bikes","{自転車|じてんしゃ}","dai","bike","bikes"],["cars","{車|くるま}","dai","car","cars"],
   ["yukata","{浴衣|ゆかた}","chaku","yukata","yukata"],["pairs of socks","{靴下|くつした}","soku","pair of socks","pairs of socks"],["pairs of shoes","{靴|くつ}","soku","pair of shoes","pairs of shoes"],
   ["adults (people)","{大人|おとな}","nin","adult","adults"],["children (people)","{子供|こども}","nin","child","children"],
   ["packs of this","これ","pack","pack of these","packs of these"],["boxes of this pack","このパック","hako","box of this pack","boxes of this pack"],
   ["nights (hotel)","","haku","night","nights"]]},
  {en:"How many",req:1,o:[["1",1],["2",2],["3",3],["4",4],["5",5],["6",6],["7",7],["8",8],["9",9],["10",10]]},
  {en:"Say",req:1,o:[["… please","お{願|ねが}いします"],["Can I have…","ください"],["I'd like to buy…","を{買|か}いたいです"],["I'd like to rent…","を{借|か}りたいです"],["Do you have…?","ありますか"]]}],
 compose:p=>{const it=p(0)[0],n=p(1)[0][1],a=p(2)[0],ai=BL.count.groups[2].o.indexOf(a),c=it[2],en=n===1?it[3]:it[4],num=`${n} ${en}`;
  let jp;
  if(!it[1])jp=ctW(c,n)+(ai>=2?(ai===4?"、{空|あ}いていますか":"お{願|ねが}いします"):a[1]);
  else if(ai===2||ai===3)jp=it[1]+a[1].slice(0,1)+ctW(c,n)+a[1].slice(1);
  else if(ai===4)jp=it[1]+"は"+ctW(c,n)+"ありますか";
  else jp=it[1]+ctW(c,n)+a[1];
  const ens=!it[1]?(ai===4?`Do you have a room for ${n} ${en}?`:`${n} ${en}, please.`):[`${num}, please.`,`Can I have ${num}?`,`I'd like to buy ${num}.`,`I'd like to rent ${num}.`,`Do you have ${num}?`][ai];
  return {jp:jp+(ai===4?"":"。"),en:ens}}
},
resv:{name:"Reservation",tag:"resv",
 hint:"Date の time に、people で、seat を予約したいです. Extras go in their own short sentences. Phone or counter both work.",
 groups:[
  {en:"Date",one:1,o:[["today","{今日|きょう}"],["tomorrow","{明日|あした}"],["day after tomorrow","{明後日|あさって}","the day after tomorrow"],["this Saturday","{今週|こんしゅう}の{土曜日|どようび}"],["Dec 20","12{月|がつ}20{日|はつか}","on Dec 20"]]},
  {en:"Time",one:1,o:[["6:00 pm","18{時|じ}"],["6:30 pm","18{時半|じはん}"],["7:00 pm","19{時|じ}"],["8:00 pm","20{時|じ}"]]},
  {en:"People",one:1,o:[["1","1{名|めい}"],["2","2{名|めい}"],["3","3{名|めい}"],["4","4{名|めい}"]]},
  {en:"Seat",one:1,o:[["counter","カウンター{席|せき}","counter seats"],["table","テーブル{席|せき}","a table"],["private room","{個室|こしつ}","a private room"]]},
  {en:"Food",one:1,o:[["course menu","コースでお{願|ねが}いします","The set course, please."],["à la carte","{席|せき}だけの{予約|よやく}でお{願|ねが}いします","Just the table; we'll order from the menu."]]},
  {en:"Requests",o:[["birthday","{誕生日|たんじょうび}のお{祝|いわ}いです","It's a birthday celebration."],["food allergy","{食物|しょくもつ}アレルギーがあります","I have a food allergy."],["English menu?","{英語|えいご}のメニューはありますか","Do you have an English menu?"],["kids OK?","{子|こ}ども{連|づ}れでも{大丈夫|だいじょうぶ}ですか","Is it OK to bring kids?"]]}],
 compose(p){
  const [d,t,n,s]=[0,1,2,3].map(i=>p(i)[0]),a=[];
  if(t)a.push((d?d[1]+"の":"")+t[1]+"に");else if(d)a.push(d[1]+(/月/.test(d[1])?"に":""));
  if(n)a.push(n[1]+"で");if(s)a.push(s[1]+"を");
  let jp=a.join("、");if(jp&&!/[にでを]$/.test(jp))jp+="、";jp+="{予約|よやく}したいです";
  const en="I'd like to "+(s?"book "+s[2]:"make a reservation")+(n?" for "+n[0]+(n[0]==="1"?" person":" people"):"")+(d?" "+(d[2]||d[0]):"")+(t?" at "+t[0]:"")+".";
  return blJoin([[jp,en],...blRest(this,p,4)]);
 }},
train:{name:"Train tickets",tag:"train",
 hint:"Counter style: from から to まで、which train、ticket type を how many、seat で お願いします. Same words work at the ticket machine's help call.",
 groups:[
  {en:"From",one:1,o:STN},
  {en:"To",one:1,o:STN},
  {en:"When",one:1,o:[["next train","{次|つぎ}の{新幹線|しんかんせん}で","on the next train"],["around 10 am","10{時|じ}ごろの{新幹線|しんかんせん}で","on a train around 10 am"],["tomorrow morning","{明日|あした}の{朝|あさ}の{新幹線|しんかんせん}で","tomorrow morning"]]},
  {en:"Trip",one:1,o:[["one-way","{片道|かたみち}"],["round trip","{往復|おうふく}"]]},
  {en:"Car",one:1,o:[["reserved","{指定席|していせき}"],["non-reserved","{自由席|じゆうせき}"],["Green Car","グリーン{車|しゃ}"]]},
  {en:"Tickets",one:1,o:[["1","1{枚|まい}"],["2","2{枚|まい}"],["3","3{枚|まい}"],["4","4{枚|まい}"]]},
  {en:"Seat",one:1,o:[["window","{窓側|まどがわ}","a window seat"],["aisle","{通路側|つうろがわ}","an aisle seat"],["together","{隣同士|となりどうし}の{席|せき}","seats together"]]}],
 compose(p){
  const [f,t0,w,tr,car,c,se]=[0,1,2,3,4,5,6].map(i=>p(i)[0]),t=t0===f?null:t0,a=[];
  if(f||t)a.push((f?f[1]+"から":"")+(t?t[1]+"まで":""));
  if(w)a.push(w[1]);
  const noun=(tr?tr[1]+(car?"の":""):"")+(car?car[1]:"");
  if(noun&&c)a.push(noun+"を"+c[1]);else if(noun)a.push(noun+(se?"":"で"));else if(c)a.push(c[1]);
  if(se)a.push(se[1]+"で");
  if(!a.length)return null;
  const words=[tr&&tr[0],car&&car[0]+(car[0]==="Green Car"?"":" seat")].filter(Boolean).join(" "),many=c&&c[0]!=="1";
  const en=(c?c[0]+" ":"")+(words?words+" ":"")+(many?"tickets":"ticket")+(f?" from "+f[0]:"")+(t?" to "+t[0]:"")+(w?", "+w[2]:"")+(se?", "+se[2]:"")+", please.";
  return {jp:a.join("、")+"お{願|ねが}いします。",en:blCap(en)};
 },
 fix(sel){if(sel.g[0].length||sel.g[1].length){const a=Math.floor(Math.random()*STN.length);let b=Math.floor(Math.random()*(STN.length-1));if(b>=a)b++;sel.g[0]=[a];sel.g[1]=[b]}}},
dir:{name:"Directions",tag:"dir",
 hint:"Start with すみません. “Getting there” is used by “how do I get there” and “how long”.",
 groups:[
  {en:"Place",one:1,req:1,o:[["station","{駅|えき}","the station","a station"],["konbini","コンビニ","the konbini","a konbini"],["restroom","トイレ","the restroom","a restroom"],["ATM","ATM","the ATM","an ATM"],["taxi stand","タクシー{乗|の}り{場|ば}","the taxi stand","a taxi stand"],["bus stop","バス{停|てい}","the bus stop","a bus stop"]]},
  {en:"Ask",one:1,req:1,o:[["where is it?"],["any nearby?"],["how do I get there?"],["how long?"],["is it far?"],["can I walk?"]]},
  {en:"Getting there",one:1,o:[["on foot","{歩|ある}いて"],["by train","{電車|でんしゃ}で"],["by bus","バスで"],["by taxi","タクシーで"]]}],
 compose(p){
  const P=p(0)[0],q=p(1)[0],m=p(2)[0];if(!P||!q)return null;
  const k=this.groups[1].o.indexOf(q),M=m&&(k===2||k===3)?m:null,X=P[1];
  const J=[X+"はどこですか","この{近|ちか}くに"+X+"はありますか",X+"まで"+(M?M[1]:"")+"どうやって{行|い}けばいいですか",X+"まで"+(M?M[1]:"")+"どのくらいかかりますか","ここから"+X+"まで{遠|とお}いですか",X+"まで{歩|ある}いて{行|い}けますか"][k];
  const E=["Where is "+P[2]+"?","Is there "+P[3]+" near here?","How do I get to "+P[2]+(M?" "+M[0]:"")+"?","How long does it take to get to "+P[2]+(M?" "+M[0]:"")+"?","Is "+P[2]+" far from here?","Can I walk to "+P[2]+"?"][k];
  return {jp:"すみません、"+J+"。",en:"Excuse me. "+E};
 },
 fix(sel){const k=sel.g[1][0];if(k!==2&&k!==3)sel.g[2]=[]}},
taxi:{name:"Taxi",tag:"dir",
 hint:"Destination + までお願いします. If it's hard to say, show the address: この住所までお願いします.",
 groups:[
  {en:"Go to",one:1,wrap:["","までお{願|ねが}いします","To ",", please."],o:[["Tokyo Station","{東京駅|とうきょうえき}"],["this address","この{住所|じゅうしょ}"],["the airport","{空港|くうこう}"],["Shibuya Station","{渋谷駅|しぶやえき}"]]},
  {en:"Stop on the way",one:1,wrap:["{途中|とちゅう}で","に{寄|よ}ってもらえますか","Could we stop at "," on the way?"],o:[["a konbini","コンビニ"],["an ATM","ATM"]]},
  {en:"Trunk",one:1,o:[["open the trunk","トランクを{開|あ}けてもらえますか","Could you open the trunk?"]]},
  {en:"Speed",one:1,o:[["I'm in a hurry","{急|いそ}いでいます","I'm in a hurry."],["no rush","ゆっくりで{大丈夫|だいじょうぶ}です","No rush."]]},
  {en:"Drop me",one:1,o:[["here is fine","ここで{大丈夫|だいじょうぶ}です","Here is fine."],["at the next light","{次|つぎ}の{信号|しんごう}で{止|と}めてください","Please stop at the next light."],["at the entrance","{入口|いりぐち}の{前|まえ}でお{願|ねが}いします","In front of the entrance, please."]]},
  {en:"Pay",one:1,o:[["card OK?","カードで{払|はら}えますか","Can I pay by card?"],["IC card OK?","{交通系|こうつうけい}ICで{払|はら}えますか","Can I pay with a transit IC card?"],["cash","{現金|げんきん}でお{願|ねが}いします","Cash, please."]]},
  {en:"Receipt",one:1,o:[["receipt","{領収書|りょうしゅうしょ}お{願|ねが}いします","A receipt, please."]]}]},
hotel:{name:"Hotel",tag:"hotel",
 hint:"One short request per thing. 〜てもらえますか = could you…? 〜できますか = can I…?",
 groups:[
  {en:"Front desk",one:1,o:[["check in","チェックインお{願|ねが}いします","Check-in, please."],["check out","チェックアウトお{願|ねが}いします","Check-out, please."]]},
  {en:"Room",one:1,wrap:["","は{空|あ}いていますか","Do you have a "," available?"],o:[["non-smoking","{禁煙|きんえん}の{部屋|へや}"],["twin","ツインの{部屋|へや}"],["double","ダブルの{部屋|へや}"],["Japanese-style","{和室|わしつ}"]].map(x=>[x[0]+" room",x[1]])},
  {en:"Timing",one:1,o:[["early check-in","{早|はや}めにチェックインできますか","Can I check in early?"],["late checkout","レイトチェックアウトはできますか","Can I check out late?"]]},
  {en:"Luggage",one:1,o:[["keep bags till check-in","チェックインまで{荷物|にもつ}を{預|あず}かってもらえますか","Could you keep my bags until check-in?"],["keep bags after checkout","チェックアウトの{後|あと}、{荷物|にもつ}を{預|あず}かってもらえますか","Could you keep my bags after checkout?"]]},
  {en:"Extra",wrap:["","を{追加|ついか}でもらえますか","Could I get an extra ","?"],o:[["towel","タオル"],["pillow","{枕|まくら}"],["blanket","{毛布|もうふ}"],["toothbrush","{歯|は}ブラシ"]]},
  {en:"Ask",o:[["Wi-Fi password","Wi-Fiのパスワードを{教|おし}えてもらえますか","Could you tell me the Wi-Fi password?"],["breakfast time","{朝食|ちょうしょく}は{何時|なんじ}からですか","What time does breakfast start?"],["nearest konbini","{一番|いちばん}{近|ちか}いコンビニはどこですか","Where's the nearest konbini?"]]}]},
pharm:{name:"Pharmacy",tag:"help",
 hint:"Xに効く薬 = medicine that works on X. Then answer the pharmacist's questions in short sentences.",
 groups:[
  {en:"For",one:1,wrap:["","に{効|き}く{薬|くすり}はありますか","Do you have something for ","?"],o:[["a headache","{頭痛|ずつう}"],["a cold","{風邪|かぜ}"],["a stomachache","{腹痛|ふくつう}"],["a fever","{熱|ねつ}"],["a cough","{咳|せき}"],["phlegm","{痰|たん}"],["hay fever","{花粉症|かふんしょう}"],["motion sickness","{乗|の}り{物|もの}{酔|よ}い"],["a sore throat","{喉|のど}の{痛|いた}み"],["a runny nose","{鼻水|はなみず}"],["a stuffy nose","{鼻|はな}づまり"],["nausea","{吐|は}き{気|け}"],["diarrhea","{下痢|げり}"],["constipation","{便秘|べんぴ}"],["heartburn","{胸|むね}やけ"],["a hangover","{二日酔|ふつかよ}い"],["a toothache","{歯|は}の{痛|いた}み"],["itchy eyes","{目|め}のかゆみ"],["bug bites","{虫刺|むしさ}され"],["sore muscles","{筋肉痛|きんにくつう}"],["period cramps","{生理痛|せいりつう}"]]},
  {en:"Since",one:1,o:[["since this morning","{今朝|けさ}からです","Since this morning."],["since yesterday","{昨日|きのう}からです","Since yesterday."],["for 3 days","{三日|みっか}{前|まえ}からです","For three days now."]]},
  {en:"Allergies",one:1,o:[["none","アレルギーはありません","I have no allergies."],["drug allergy","{薬|くすり}のアレルギーがあります","I have a drug allergy."],["aspirin","アスピリンのアレルギーがあります","I'm allergic to aspirin."]]},
  {en:"Form",one:1,wrap:["","がいいです","I'd prefer ","."],o:[["tablets","{錠剤|じょうざい}"],["powder","{粉薬|こなぐすり}"],["capsules","カプセル"],["cream","{塗|ぬ}り{薬|ぐすり}"]]},
  {en:"Drowsy",one:1,o:[["non-drowsy","{眠|ねむ}くならないものがいいです","I'd like one that won't make me drowsy."],["drowsy is OK","{眠|ねむ}くなっても{大丈夫|だいじょうぶ}です","It's fine if it makes me drowsy."]]},
  {en:"Ask",o:[["how often?","{一日|いちにち}{何回|なんかい}{飲|の}めばいいですか","How many times a day should I take it?"],["before or after meals?","{食前|しょくぜん}ですか、{食後|しょくご}ですか","Before or after meals?"]]}]},
hair:{name:"Haircut",tag:"",
 hint:"〜でお願いします / 〜てください. A photo helps: この写真みたいにしてください.",
 groups:[
  {en:"Service",one:1,o:[["cut","カットでお{願|ねが}いします","A cut, please."],["cut + color","カットとカラーでお{願|ねが}いします","A cut and color, please."],["just a trim","{毛先|けさき}を{整|ととの}えるくらいでお{願|ねが}いします","Just a trim on the ends, please."]]},
  {en:"Length",one:1,o:[["1 cm off","1センチくらい{切|き}ってください","About 1 cm off, please."],["3 cm off","3センチくらい{切|き}ってください","About 3 cm off, please."],["to shoulders","{肩|かた}くらいの{長|なが}さにしてください","Shoulder length, please."],["short overall","{全体的|ぜんたいてき}に{短|みじか}くしてください","Short all over, please."]]},
  {en:"Bangs",one:1,o:[["to eyebrows","{前髪|まえがみ}は{眉|まゆ}くらいでお{願|ねが}いします","Bangs at eyebrow length, please."],["leave as is","{前髪|まえがみ}はそのままで{大丈夫|だいじょうぶ}です","Leave the bangs as they are."],["add bangs","{前髪|まえがみ}を{作|つく}りたいです","I'd like bangs."]]},
  {en:"Extras",o:[["thin it out","{量|りょう}を{減|へ}らしてください","Please thin it out."],["layers","レイヤーを{入|い}れてください","Please add layers."],["like this photo","この{写真|しゃしん}みたいにしてください","Like this photo, please."]]},
  {en:"Shampoo",one:1,o:[["yes","シャンプーもお{願|ねが}いします","Shampoo too, please."],["no","シャンプーなしで{大丈夫|だいじょうぶ}です","No shampoo, thanks."]]},
  {en:"Styling",one:1,o:[["no product","ワックスなしで{大丈夫|だいじょうぶ}です","No styling product, thanks."]]}]},
tcg:{name:"TCG shop",tag:"tcg",
 hint:"Card の rarity, then what you want. Rarities are read as letters: SAR = エスエーアール.",
 groups:[
  {en:"Card",one:1,o:[["Pikachu","ピカチュウ"],["Charizard","リザードン"],["Mewtwo","ミュウツー"],["Gengar","ゲンガー"],["this card","このカード"]]},
  {en:"Rarity",one:1,o:[["AR","AR"],["SR","SR"],["SAR","SAR"],["UR","UR"],["promo","プロモ"]]},
  {en:"Copies",one:1,o:[["2","2{枚|まい}"],["3","3{枚|まい}"],["4","4{枚|まい}"]]},
  {en:"I want to",one:1,req:1,o:[["ask if in stock"],["ask the price"],["buy it"],["have it held"],["sell it to the shop"],["see the card"]]},
  {en:"Condition",one:1,o:[["near mint only","{美品|びひん}がいいです","I'd like one in near-mint condition."],["played is OK","{傷|きず}ありでも{大丈夫|だいじょうぶ}です","Played condition is fine."],["English version?","{英語版|えいごばん}はありますか","Do you have the English version?"]]}],
 compose(p){
  const [c,r,n,a]=[0,1,2,3].map(i=>p(i)[0]),k=this.groups[3].o.indexOf(a);
  const thisC=c&&c[0]==="this card",X=thisC?"このカード":c?c[1]+(r?"の"+r[1]:""):r?r[1]:"これ";
  const xe=thisC?"this card":c?"the "+c[0]+(r?" "+r[0]:""):r?"the "+r[0]:"this",N=n?n[1]:"",ne=n?n[0]+" of ":"";
  const J=[X+(N?"の{在庫|ざいこ}は"+N:"は")+"ありますか",X+(N?"、"+N+"で":"は")+"いくらですか",X+(N?"を"+N:"、")+"お{願|ねが}いします",X+"を"+(N?N:"")+"{取|と}り{置|お}きできますか",X+"を"+(N?N:"")+"{買|か}い{取|と}ってもらえますか",X+"を{見|み}せてもらえますか"][k];
  const E=["Do you have "+ne+xe+"?","How much "+(n?"for "+ne+xe:"is "+xe)+"?","I'll take "+ne+xe+", please.","Can you hold "+ne+xe+" for me?","Would you buy "+ne+xe.replace(/^the /,"my ")+"?","Could I see "+xe+"?"][k];
  return blJoin([[J,E],...blRest(this,p,4)]);
 },
 fix(sel){if(!sel.g[0].length)sel.g[0]=[Math.floor(Math.random()*4)]}},
intro:{name:"Self-intro",tag:"talk",
 hint:"Short sentences, each ending in です or ます. Finish with よろしくお願いします.",
 groups:[
  {en:"Start",one:1,o:[["nice to meet you","はじめまして","Nice to meet you."]]},
  {en:"From",one:1,wrap:["","から{来|き}ました","I'm from ","."],o:[["the US","アメリカ"],["the UK","イギリス"],["Canada","カナダ"],["Australia","オーストラリア"],["Singapore","シンガポール"]]},
  {en:"Live in",one:1,wrap:["","に{住|す}んでいます","I live in ","."],o:[["New York","ニューヨーク"],["Los Angeles","ロサンゼルス"],["San Francisco","サンフランシスコ"],["London","ロンドン"],["Toronto","トロント"]]},
  {en:"Work",one:1,o:[["IT","IT{関係|かんけい}の{仕事|しごと}をしています","I work in IT."],["engineer","エンジニアをしています","I'm an engineer."],["office worker","{会社員|かいしゃいん}です","I work at a company."],["teacher","{教師|きょうし}をしています","I'm a teacher."],["nurse","{看護師|かんごし}をしています","I'm a nurse."],["student","{学生|がくせい}です","I'm a student."]]},
  {en:"Hobbies",wrap:["{趣味|しゅみ}は","です","My hobbies are ",".","My hobby is "],o:[["anime","アニメ"],["games","ゲーム"],["cooking","{料理|りょうり}"],["travel","{旅行|りょこう}"],["Pokémon cards","ポケモンカード"],["music","{音楽|おんがく}"]]},
  {en:"Japanese",one:1,o:[["4 yrs in high school","{高校|こうこう}で4{年間|ねんかん}{日本語|にほんご}を{勉強|べんきょう}しました","I studied Japanese for four years in high school."],["relearning","{今|いま}、{日本語|にほんご}を{勉強|べんきょう}し{直|なお}しています","I'm relearning Japanese now."],["self-study","{独学|どくがく}で{日本語|にほんご}を{勉強|べんきょう}しています","I'm teaching myself Japanese."],["just started","{日本語|にほんご}を{勉強|べんきょう}し{始|はじ}めたばかりです","I just started learning Japanese."]]},
  {en:"Why Japan",one:1,o:[["anime got me hooked","アニメがきっかけで{日本|にほん}に{興味|きょうみ}を{持|も}ちました","Anime got me interested in Japan."],["love the food","{日本|にほん}の{食|た}べ{物|もの}が{大好|だいす}きです","I love Japanese food."],["here on a trip","{旅行|りょこう}で{来|き}ました","I'm here on a trip."],["here for work","{仕事|しごと}で{来|き}ました","I'm here for work."]]},
  {en:"Close",one:1,o:[["yoroshiku","よろしくお{願|ねが}いします","Nice to meet you (glad to know you)."],["humble close","まだまだですが、よろしくお{願|ねが}いします","I still have a lot to learn, but glad to know you."]]}],
 fix(sel){sel.g[0]=[0]}}
};
/* ---------- counters: number readings 1–10 for each counter, with the sound changes ---------- */
const CT={
 tsu:{k:"つ",en:"general things (when unsure)",ex:"これ, ice cream, orders",r:"ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ とお",q:"いくつ",d:1},
 ko:{k:"個",en:"small, round or chunky things",ex:"apples, eggs, rice balls, cakes",r:"いっこ にこ さんこ よんこ ごこ ろっこ ななこ はっこ きゅうこ じゅっこ",q:"なんこ"},
 mai:{k:"枚",en:"flat, thin things",ex:"tickets, cards, T-shirts, plates, stamps",r:"いちまい にまい さんまい よんまい ごまい ろくまい ななまい はちまい きゅうまい じゅうまい",q:"なんまい"},
 hon:{k:"本",en:"long, thin things",ex:"bottles, pens, umbrellas, bananas, trains",r:"いっぽん にほん さんぼん よんほん ごほん ろっぽん ななほん はっぽん きゅうほん じゅっぽん",q:"なんぼん"},
 satsu:{k:"冊",en:"books and magazines",ex:"books, manga, notebooks",r:"いっさつ にさつ さんさつ よんさつ ごさつ ろくさつ ななさつ はっさつ きゅうさつ じゅっさつ",q:"なんさつ"},
 hiki:{k:"匹",en:"small animals",ex:"cats, dogs, fish, insects",r:"いっぴき にひき さんびき よんひき ごひき ろっぴき ななひき はっぴき きゅうひき じゅっぴき",q:"なんびき"},
 tou:{k:"頭",en:"large animals",ex:"cows, horses, elephants",r:"いっとう にとう さんとう よんとう ごとう ろくとう ななとう はっとう きゅうとう じゅっとう",q:"なんとう"},
 wa:{k:"羽",en:"birds and rabbits",ex:"birds, chickens, rabbits",r:"いちわ にわ さんわ よんわ ごわ ろくわ ななわ はちわ きゅうわ じゅうわ",q:"なんわ"},
 nin:{k:"人",en:"people",ex:"adults, children, friends",r:"ひとり ふたり さんにん よにん ごにん ろくにん ななにん はちにん きゅうにん じゅうにん",q:"なんにん"},
 mei:{k:"名",en:"people (polite: bookings, shops)",ex:"「2名です」, 何名様ですか",r:"いちめい にめい さんめい よんめい ごめい ろくめい ななめい はちめい きゅうめい じゅうめい",q:"なんめい"},
 hai:{k:"杯",en:"cups, glasses, bowls (drinks)",ex:"beer, water, bowls of rice",r:"いっぱい にはい さんばい よんはい ごはい ろっぱい ななはい はっぱい きゅうはい じゅっぱい",q:"なんばい"},
 dai:{k:"台",en:"machines and vehicles",ex:"cars, bikes, phones, PCs",r:"いちだい にだい さんだい よんだい ごだい ろくだい ななだい はちだい きゅうだい じゅうだい",q:"なんだい"},
 chaku:{k:"着",en:"clothes you wear as a set",ex:"suits, dresses, yukata",r:"いっちゃく にちゃく さんちゃく よんちゃく ごちゃく ろくちゃく ななちゃく はっちゃく きゅうちゃく じゅっちゃく",q:"なんちゃく"},
 soku:{k:"足",en:"pairs of shoes and socks",ex:"shoes, socks, sandals",r:"いっそく にそく さんぞく よんそく ごそく ろくそく ななそく はっそく きゅうそく じゅっそく",q:"なんぞく"},
 haku:{k:"泊",en:"nights (hotel stays)",ex:"「2泊です」",r:"いっぱく にはく さんぱく よんはく ごはく ろっぱく ななはく はっぱく きゅうはく じゅっぱく",q:"なんぱく"},
 kai:{k:"回",en:"times (how often)",ex:"once, twice; floors use 階",r:"いっかい にかい さんかい よんかい ごかい ろっかい ななかい はっかい きゅうかい じゅっかい",q:"なんかい"},
 hako:{k:"箱",en:"boxes (incl. TCG booster boxes)",ex:"boxes, BOX of packs",r:"ひとはこ ふたはこ さんはこ よんはこ ごはこ ろっぱこ ななはこ はっぱこ きゅうはこ じゅっぱこ",q:"なんはこ"},
 pack:{k:"パック",en:"packs (TCG packs, milk cartons)",ex:"booster packs",r:"いちパック にパック さんパック よんパック ごパック ろくパック ななパック はちパック きゅうパック じゅっパック",q:"なんパック"}
};
Object.values(CT).forEach(c=>c.r=c.r.split(" "));
/* "2枚" written with its reading as ruby; つ counts as 1つ…9つ, 10 = とお */
const ctW=(id,n)=>{const c=CT[id],w=c.d?(n===10?"十":n+"つ"):n+c.k;return `{${w}|${c.r[n-1]}}`};
/* the wrong-but-tempting readings: no sound change, or the wrong one */
const CNUM="いち に さん よん ご ろく なな はち きゅう じゅう".split(" "),CGEM="いっ に さん よん ご ろっ なな はっ きゅう じゅっ".split(" ");
const DAK={は:"ば",ひ:"び",ふ:"ぶ",へ:"べ",ほ:"ぼ",か:"が",こ:"ご",さ:"ざ",そ:"ぞ",と:"ど",ち:"ぢ"},HAN={は:"ぱ",ひ:"ぴ",ふ:"ぷ",へ:"ぺ",ほ:"ぽ"};
const CBASE={ko:"こ",mai:"まい",hon:"ほん",satsu:"さつ",hiki:"ひき",tou:"とう",wa:"わ",mei:"めい",hai:"はい",dai:"だい",chaku:"ちゃく",soku:"そく",haku:"はく",kai:"かい",hako:"はこ",pack:"パック",nin:"にん"};
/* also-correct readings, never offered as wrong answers */
const CALT={ko:["はちこ"],tou:["はちとう"],satsu:["はちさつ"],haku:["はちはく"],chaku:["はちちゃく"],soku:["はちそく"],kai:["はちかい"],hako:["はちはこ","さんぱこ","さんばこ","ろくはこ","じゅうはこ"],pack:["じゅうパック"],nin:["しちにん"],mei:["しちめい"],hai:["はちはい"]};
function ctWrong(id,n){const c=CT[id],R=c.r[n-1];let u=[];
 if(c.d||id==="nin"&&n<3)u=CT.tsu.r.concat(["いちにん","ににん","いちり","にり"]);
 else{const base=CBASE[id]||c.r[1].slice(1),h=base[0],t=base.slice(1),gem=/^[かきくけこさしすせそたちつてとはひふへほぱぴぷぺぽパ]/.test(base);
  u=[CNUM[n-1]+base,CNUM[n-1]+(DAK[h]||h)+t,CNUM[n-1]+(HAN[h]||h)+t];
  if(gem&&CGEM[n-1]!==CNUM[n-1])u.push(CGEM[n-1]+base,CGEM[n-1]+(DAK[h]||h)+t,CGEM[n-1]+(HAN[h]||h)+t);
  if(n===4)u.push("し"+base);if(n===9)u.push("く"+base)}
 u=shuffle([...new Set(u)].filter(x=>x!==R&&!(CALT[id]||[]).includes(x)));
 for(const m of shuffle([0,1,2,3,4,5,6,7,8,9]))if(u.length<3&&m!==n-1&&!u.includes(c.r[m]))u.push(c.r[m]);
 return u.slice(0,3)}
/* the counter chart + a 10-question quiz, under the Counters builder */
function counterChart(el){
 const ids=Object.keys(CT);let open=null;
 const draw=()=>{el.innerHTML=`<h2 style="margin-top:22px">Counter chart</h2><p class="mute small">Japanese counts things by shape and kind. Tap a counter for 1–10. Watch the sound changes on 1, 3, 6, 8 and 10 (いっぽん, さんぼん, ろっぽん…).</p>
 <div class="row" style="margin:0 0 10px;align-items:center"><button class="pri" id="cquiz">Counter quiz (10)</button><span class="small mute">${S.cq?`Best ${S.cq.best}/${S.cq.of} · last ${S.cq.last}/${S.cq.of}`:""}</span></div>
 ${ids.map(id=>{const c=CT[id];return `<div class="card" style="margin:0 0 8px"><button type="button" class="obc" data-ct="${id}" aria-expanded="${open===id}" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center;border:0;background:none"><span lang="ja" style="font-size:24px;min-width:2.2em">${esc(c.k)}</span><span><b>${esc(c.en)}</b><br><span class="small mute">${esc(c.ex)}</span></span></button>${open===id?`<div class="cbody" style="padding-top:0">${c.r.map((r,i)=>`<div class="drow"><button data-cts="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(ctW(id,i+1))}</div><div class="small mute">${esc(r)}</div></div></div>`).join("")}<p class="small mute">How many? <span lang="ja">${esc(c.q)}</span></p></div>`:""}</div>`}).join("")}`;
  el.querySelectorAll("[data-ct]").forEach(b=>b.onclick=()=>{open=open===b.dataset.ct?null:b.dataset.ct;draw()});
  el.querySelectorAll("[data-cts]").forEach(b=>b.onclick=()=>say(ctW(open,+b.dataset.cts+1)));
  $("#cquiz").onclick=()=>counterQuiz(el,()=>draw());
 };draw();
}
function counterQuiz(el,back){
 const items=BL.count.groups[0].o.filter(o=>o[1]&&!/^(これ|この)/.test(o[1])),qs=[];let i=0,score=0;
 for(let j=0;j<10;j++){if(Math.random()<.55){const id=shuffle(Object.keys(CT))[0],n=1+Math.floor(Math.random()*10);qs.push({t:"read",id,n})}else{const o=items[Math.floor(Math.random()*items.length)];qs.push({t:"which",o})}}
 const ask=()=>{if(i>=qs.length)return end();const q=qs[i];let prompt,choices,ans,say1;
  if(q.t==="read"){const c=CT[q.id];prompt=`<p class="mute">How do you read it? <span class="small">(${esc(c.en)})</span></p><div class="jp huge" lang="ja">${esc(plain(ctW(q.id,q.n)))}</div>`;ans=c.r[q.n-1];choices=shuffle([ans,...ctWrong(q.id,q.n)]);say1=ctW(q.id,q.n)}
  else{const o=q.o,c=CT[o[2]];prompt=`<p class="mute">Which counter for <b>${esc(o[0])}</b>?</p><div class="jp" lang="ja">${ruby(o[1])}</div>`;ans=c.k;
   const pool=Object.keys(CT).filter(k=>k!==o[2]&&!(o[2]==="nin"&&k==="mei")&&!(o[2]==="mei"&&k==="nin")).map(k=>CT[k].k);choices=shuffle([ans,...shuffle(pool).slice(0,3)]);say1=o[1].replace(/^.*$/,m=>m)+ctW(o[2],2)}
  el.innerHTML=`<div class="row" style="margin:22px 0 12px"><button id="cqb"><i class="ic i-arrow-left"></i>Counter chart</button></div><div class="bar" aria-hidden="true"><i style="width:${i*10}%"></i></div><div class="card"><div class="ctop place"><span>Counter quiz</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${prompt}<div class="opts">${choices.map((c,j)=>`<button data-cc="${j}" lang="ja">${esc(c)}</button>`).join("")}</div><div id="crev"></div></div></div>`;
  $("#cqb").onclick=back;
  el.querySelectorAll("[data-cc]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=choices[+b.dataset.cc]===ans;
   box.querySelectorAll("button").forEach(x=>{if(choices[+x.dataset.cc]===ans)x.classList.add("right")});if(ok)score++;else b.classList.add("bad");
   const ex=q.t==="read"?`${esc(plain(ctW(q.id,q.n)))} = ${esc(ans)}`:`${esc(q.o[0])} → ${esc(ans)} (${esc(CT[q.o[2]].en)}): <span lang="ja">${ruby(q.o[1]+ctW(q.o[2],2))}</span>`;
   $("#crev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b>${ex}</div><div class="row"><button class="pri" id="cqn">${i+1<qs.length?"Next":"See score"}</button><button id="cqp"><i class="ic i-volume-2"></i>Play</button></div>`;
   say(say1);$("#cqp").onclick=()=>say(say1);$("#cqn").onclick=()=>{i++;ask()};$("#cqn").focus()});
 };
 const end=()=>{const pv=S.cq;S.cq={best:Math.max(score,pv?pv.best:0),last:score,of:qs.length,date:ymd()};save();
  el.innerHTML=`<div class="card" style="margin-top:22px"><div class="ctop place"><span>Counter quiz</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p><p class="mute">Best ${S.cq.best}/${qs.length}</p><div class="row"><button class="pri" id="cqa">Another quiz</button><button id="cqd">Back to the chart</button></div></div></div>`;
  $("#cqa").onclick=()=>counterQuiz(el,back);$("#cqd").onclick=back};
 ask();
}
function blCompose(bk,sel){
 const B=BL[bk],p=gi=>(sel.g[gi]||[]).map(i=>B.groups[gi].o[i]);
 if(B.compose)return B.compose(p);
 return blJoin(blRest(B,p,0));
}
function blEmpty(bk){return {g:BL[bk].groups.map(g=>g.req?[0]:[])}}
function blRandom(bk){
 const B=BL[bk],r=Math.random,sel={g:[]};
 B.groups.forEach((g,gi)=>{const pick=()=>Math.floor(r()*g.o.length);
  if(g.req)sel.g[gi]=[pick()];else if(g.one)sel.g[gi]=r()<.45?[pick()]:[];else sel.g[gi]=g.o.map((_,i)=>i).filter(()=>r()<.25).slice(0,2)});
 /* a mouthful, not a novel: at most 3 optional groups */
 let n=0;sel.g.forEach((x,gi)=>{if(B.groups[gi].req||!x.length)return;if(++n>3)sel.g[gi]=[]});
 if(!n){const gs=B.groups.map((g,gi)=>gi).filter(gi=>!B.groups[gi].req),gi=gs[Math.floor(r()*gs.length)];sel.g[gi]=[Math.floor(r()*B.groups[gi].o.length)]}
 if(B.fix)B.fix(sel);
 return sel;
}
function mountBL(el,bk){
 let sel=blEmpty(bk);
 const chip=(on,attr,label)=>`<button type="button" class="obc${on?" on":""}" ${attr} aria-pressed="${!!on}">${label}</button>`;
 const draw=()=>{
  const B=BL[bk],out=blCompose(bk,sel);
  el.innerHTML=`<div class="ob">`+B.groups.map((g,gi)=>`<div class="obg"><span class="lab">${esc(g.en)}${g.one?"":" · any"}</span>${g.o.map((o,oi)=>chip((sel.g[gi]||[]).includes(oi),`data-blg="${gi}" data-blo="${oi}"`,esc(o[0]))).join("")}</div>`).join("")+
   `<div class="obout">${out?`<div class="jp" style="font-size:22px">${ruby(out.jp)}</div><p class="en" style="margin:6px 0 0">${esc(out.en)}</p>`:'<p class="mute">Pick something above.</p>'}<div class="row" style="margin-top:10px"><button type="button" data-bla="play"${out?"":" disabled"}><i class="ic i-volume-2"></i>Play</button><button type="button" data-bla="rand"><i class="ic i-dices"></i>Random</button><button type="button" data-bla="clear">Clear</button></div></div>`+
   `<p class="small mute" style="margin:8px 0 0">${ruby(B.hint)}</p></div>`;
  if(out)seenK(out.jp);
 };
 el.onclick=e=>{const b=e.target.closest("button");if(!b||!el.contains(b))return;const d=b.dataset;
  if(d.blg!=null){const gi=+d.blg,oi=+d.blo,g=BL[bk].groups[gi],cur=sel.g[gi]||[];
   if(g.req)sel.g[gi]=[oi];else if(g.one)sel.g[gi]=cur.includes(oi)?[]:[oi];else sel.g[gi]=cur.includes(oi)?cur.filter(x=>x!==oi):[...cur,oi]}
  else if(d.bla==="play"){const o=blCompose(bk,sel);if(o)say(o.jp);return}
  else if(d.bla==="rand"){sel=blRandom(bk);draw();const o=blCompose(bk,sel);if(o)say(o.jp);return}
  else if(d.bla==="clear")sel=blEmpty(bk);
  else return;
  draw()};
 draw();
}
/* Builders tab: orders + every sentence builder */
let bTab="resv";
function renderBuild(){
 const V=$("#v-build"),keys=[...Object.keys(BL),"order"],nm=k=>k==="order"?"Orders (café, food, bar…)":BL[k].name;
 V.innerHTML=`<h1 class="ltitle">Builders</h1><p class="mute small">Tap options and a full, natural sentence builds itself. <i class="ic i-volume-2"></i> plays it; <i class="ic i-dices"></i> gives you a random one to say out loud. Once you've studied 3+ phrases in a theme, random ones also show up in your reviews.</p><div class="obtabs" style="margin-top:12px">${keys.map(k=>`<button type="button" class="obc${k===bTab?" on":""}" data-bt="${k}" aria-pressed="${k===bTab}">${esc(nm(k))}</button>`).join("")}</div><div id="bwrap"></div><div id="bextra"></div>`;
 V.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>{bTab=b.dataset.bt;renderBuild()});
 const w=$("#bwrap");if(bTab==="order")mountOB(w,"coffee");else mountBL(w,bTab);if(bTab==="count")counterChart($("#bextra"));
}
/* random builder cards in reviews: theme builders unlock at 3+ studied phrases in their theme; the haircut builder at 20 phrases overall */
function buildKeys(){const n=Object.keys(S.items);return Object.keys(BL).filter(k=>BL[k].tag?n.filter(id=>ITEM[id]&&ITEM[id].tag===BL[k].tag).length>=3:n.length>=20)}

/* ---------- roleplay: Claude plays the staff or local, the learner types replies ---------- */
/* each: id, name, tag (phrase theme), who (Claude's role), scene (for the prompt), tasks (mission pool; 3–4 are picked) */
const RP=[
{id:"konbini",name:"Konbini checkout",tag:"konbini",who:"the convenience-store clerk",scene:"At a konbini register. The learner brings a bento and a drink to the counter.",
 tasks:["Get your bento heated up","Say you don't need a bag","Ask for chopsticks","Pay with your transit IC card","Pay by card","Say you don't need the receipt","Ask where the ATM is","Buy a coffee from the machine (ask for a small hot one)"]},
{id:"cafe",name:"Café",tag:"coffee",who:"the café barista",scene:"At a café counter. The barista greets the learner and takes the order.",
 tasks:["Order an iced latte, medium size","Ask for oat milk","Ask for less ice","Say it's for here, not to go","Order a hot coffee to go","Add a slice of cake","Ask what they recommend","Ask if they have decaf"]},
{id:"restaurant",name:"Restaurant",tag:"food",who:"the restaurant server",scene:"A casual Japanese restaurant. The server greets the learner at the entrance.",
 tasks:["Say there are 2 people","Ask for an English menu","Ask what they recommend","Order the fried chicken set meal","Ask for a large portion of rice","Say you can't eat green onions","Ask for some water","Ask for the check, paid separately"]},
{id:"ramen",name:"Ramen shop",tag:"food",who:"the ramen shop staff member",scene:"A small ramen shop. The learner bought a meal ticket and hands it over at the counter.",
 tasks:["Ask for firm noodles","Ask for a rich flavor","Ask for less oil","Add a seasoned egg","Order extra noodles (kaedama) partway through","Ask if you can pay by card","Ask for a paper apron"]},
{id:"izakaya",name:"Izakaya",tag:"cafe",who:"the izakaya server",scene:"A lively izakaya in the evening. The server shows the learner to a seat and takes drink orders.",
 tasks:["Order a draft beer to start","Ask what's good to eat","Order a highball, strong","Ask if there's an all-you-can-drink plan","Order another round of the same","Ask about the table charge (otōshi)","Ask what time last order is"]},
{id:"resv",name:"Reserving a table (phone)",tag:"resv",who:"the restaurant staff member answering the phone",scene:"A phone call to a restaurant. Staff answer with the restaurant name.",
 tasks:["Book for 2 people on Dec 20 at 7 pm","Ask for counter seats","Ask for the set course","Say it's a birthday","Mention a food allergy","Ask if kids are OK","Give your name for the booking","Ask if they have an English menu"]},
{id:"hotel",name:"Hotel front desk",tag:"hotel",who:"the hotel front-desk clerk",scene:"At a hotel front desk in the afternoon.",
 tasks:["Check in (you have a reservation)","Ask what time breakfast is","Ask for the Wi-Fi password","Ask them to keep your bags after checkout","Ask for late checkout","Ask for an extra towel","Ask where the nearest konbini is","Ask if you can check in early"]},
{id:"train",name:"Shinkansen ticket counter",tag:"train",who:"the JR ticket-counter clerk",scene:"At a JR ticket counter (midori no madoguchi) at Tokyo Station.",
 tasks:["Buy 2 tickets to Kyoto","Ask for reserved seats","Ask for a window seat","Ask for seats together","Ask for the next train","Buy a round trip","Ask which platform it leaves from","Ask how long it takes"]},
{id:"dir",name:"Asking directions",tag:"dir",who:"a friendly local passer-by",scene:"On a street near a station. The learner stops a local to ask for help; the local answers.",
 tasks:["Ask where the station is","Ask how long it takes on foot","Ask if there's a konbini nearby","Ask which exit to use","Ask if you can walk there","Thank them politely"]},
{id:"taxi",name:"Taxi",tag:"dir",who:"the taxi driver",scene:"The learner gets into a taxi. The driver asks where to.",
 tasks:["Go to Tokyo Station","Show an address and ask to go there","Ask to stop at a konbini on the way","Ask to open the trunk","Say you're in a hurry","Ask to stop here","Ask if you can pay by card","Ask for a receipt"]},
{id:"pharm",name:"Pharmacy",tag:"help",who:"the pharmacist",scene:"At a drugstore pharmacy counter.",
 tasks:["Ask for medicine for a headache","Say it started yesterday","Say you have no allergies","Ask for something non-drowsy","Ask how many times a day to take it","Ask for something for a sore throat","Ask if it's OK after meals"]},
{id:"hair",name:"Hair salon",tag:"",who:"the hairstylist",scene:"At a hair salon. The stylist seats the learner and asks what they'd like.",
 tasks:["Ask for a cut","Ask for about 3 cm off","Ask to keep the bangs as they are","Ask for it a bit shorter overall","Show a photo and ask for this style","Say no shampoo","Say no styling product"]},
{id:"tcg",name:"Pokémon card shop",tag:"tcg",who:"the card-shop clerk",scene:"At a Pokémon card shop in Akihabara with singles in a glass showcase.",
 tasks:["Ask if they have the Pikachu SAR","Ask to see a card in the showcase","Ask about the card's condition","Ask the price","Ask if it can be cheaper for two","Ask them to hold it until tomorrow","Ask when the next restock is","Ask if the box is tax-free"]},
{id:"shop",name:"Clothes shop",tag:"shop",who:"the shop assistant",scene:"In a clothing shop in Shibuya.",
 tasks:["Say you're just looking","Ask to try it on","Ask for a bigger size","Ask if there are other colors","Ask if it's tax-free","Ask how much it is","Say you'll take it"]},
{id:"talk",name:"Small talk with a local",tag:"talk",who:"a friendly local sitting next to the learner at an izakaya counter",scene:"At an izakaya counter, the local starts chatting with the learner.",
 tasks:["Say where you're from","Say what you do for work","Say how long you've studied Japanese","Say why you like Japan","Talk about your hobbies","Ask for a food recommendation nearby","Ask about their hobbies"]},
{id:"koban",name:"Lost item at a kōban",tag:"help",who:"the police officer at the kōban (police box)",scene:"At a kōban. The learner lost something.",
 tasks:["Say you lost your wallet","Say where you think you lost it","Say when you lost it","Describe it (black, leather)","Give your phone number","Ask what to do next"]},
];
let rpSel="cafe",rpMode="free",rpS=null;
const rpOK=()=>!!sample;
function renderRoleplay(){
 const V=$("#v-rp");
 if(rpS&&!rpS.over)return rpDraw();
 V.innerHTML=`<h1 class="ltitle">Roleplay</h1><p class="mute small">Pick a place. Claude plays the staff or local in natural Japanese; you type your replies (romaji is fine). Corrections and new words come at the end, so you can stay in the moment.</p>
 ${rpOK()?"":'<p class="note">Roleplay needs Claude to play the other person. Open this app inside Claude to use it.</p>'}
 <div class="obtabs" style="margin-top:12px">${RP.map(r=>`<button type="button" class="obc${r.id===rpSel?" on":""}" data-rps="${r.id}" aria-pressed="${r.id===rpSel}">${esc(r.name)}</button>`).join("")}</div>
 <h2 style="margin-top:4px">How do you want to play?</h2>
 <div class="row" role="group" aria-label="Mode"><button type="button" class="obc${rpMode==="free"?" on":""}" data-rpm="free" aria-pressed="${rpMode==="free"}">Freestyle</button><button type="button" class="obc${rpMode==="mission"?" on":""}" data-rpm="mission" aria-pressed="${rpMode==="mission"}">Mission</button></div>
 <p class="small mute">${rpMode==="free"?"Say whatever you want. End whenever you like.":"You get a checklist of things to do in Japanese. Each ticks off as you manage it."}</p>
 <div class="row"><button class="pri" id="rpgo"${rpOK()?"":" disabled"}>Start: ${esc(RP.find(r=>r.id===rpSel).name)}</button></div>
 ${S.rpLog.length?`<h2>Recent</h2>${S.rpLog.slice(-5).reverse().map(l=>`<div class="small" style="margin:4px 0">${esc(l.d)} · ${esc((RP.find(r=>r.id===l.s)||{name:l.s}).name)} · ${l.m==="mission"?`mission ${l.done}/${l.of}`:"freestyle"} · ${l.turns} turns</div>`).join("")}`:""}`;
 V.querySelectorAll("[data-rps]").forEach(b=>b.onclick=()=>{rpSel=b.dataset.rps;renderRoleplay()});
 V.querySelectorAll("[data-rpm]").forEach(b=>b.onclick=()=>{rpMode=b.dataset.rpm;renderRoleplay()});
 $("#rpgo").onclick=()=>rpStart(rpSel,rpMode);
}
function rpStart(id,mode){
 const r=RP.find(x=>x.id===id);
 rpS={r,mode,lines:[],tasks:mode==="mission"?shuffle(r.tasks.slice()).slice(0,3+Math.floor(Math.random()*2)).map(t=>({t,done:false})):[],busy:true,over:false,ended:false,turns:0};
 rpDraw();rpTurn();
}
function rpLearnerContext(){
 const known=Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].reps>0&&ITEM[id].tag!=="grammar"&&ITEM[id].tag!=="jlpt").map(id=>plain(ITEM[id].jp));
 return `The learner studied Japanese for 4 years in high school (AP score 4) but forgot most of it; now relearning for travel and Japanese media. They speak polite です/ます Japanese. Phrases and words they have studied: ${shuffle(known).slice(0,40).join("、")||"(just starting)"}.`;
}
async function rpTurn(){
 const s=rpS,r=s.r;s.busy=true;rpDraw();
 const tx=s.lines.map(l=>(l.me?"LEARNER: ":"YOU: ")+(l.me?l.jp:plain(l.jp))).join("\n");
 const prompt=`You are role-playing ${r.who} in Japan for a Japanese learner. Scene: ${r.scene}
${rpLearnerContext()}
Rules: Stay in character and speak only natural Japanese as a real ${r.who} would (staff use standard service keigo such as いらっしゃいませ, 〜でございます, かしこまりました; locals speak friendly, natural Japanese). Keep each line short: 1–2 sentences, simple enough for a returning learner, but use the words real people use, and now and then one useful new word to grow their vocabulary. Respond to what the learner actually said; if it is unclear or wrong, react as a real person would (ask again, guess politely). Never correct their Japanese or switch to English during the roleplay. Do not do the learner's tasks for them.${s.tasks.length?`
The learner's secret checklist (do not mention it): ${s.tasks.map((t,i)=>i+": "+t.t).join("; ")}. Mark a task done only when the learner's own Japanese clearly accomplished it. Leave room for them to bring up each one (a natural pause or "ほかに何かございますか" is fine).`:""}
Conversation so far:
${tx||"(nothing yet: you speak first, opening the scene naturally)"}
Reply with JSON only: {"jp":"your next line in Japanese, with kanji readings marked like {漢字|かんじ} for every kanji word","en":"English translation","done":[indexes of checklist tasks completed so far, cumulative],"end":true if the scene has naturally finished (goodbye said${s.tasks.length?", or every task is done and you have wrapped up":""}) else false}`;
 let out=null;
 try{out=await sample.json(prompt,{modelTier:"quick"})}catch(e){}
 s.busy=false;
 if(!out||!out.jp){s.err="Claude didn't answer. Try sending again.";return rpDraw()}
 s.err="";
 const line={me:false,jp:String(out.jp),en:String(out.en||"")};s.lines.push(line);
 if(Array.isArray(out.done))out.done.forEach(i=>{if(s.tasks[+i])s.tasks[+i].done=true});
 if(out.end)s.ended=true;
 seenK(line.jp);rpDraw();say(line.jp);
}
function rpDraw(){
 const V=$("#v-rp"),s=rpS,r=s.r;
 V.innerHTML=`<div class="row" style="margin:0 0 10px"><button id="rpback"><i class="ic i-arrow-left"></i>Scenarios</button></div>
 <div class="card"><div class="ctop speak"><span><i class="ic i-drama"></i>${esc(r.name)}</span><span>${s.mode==="mission"?`Mission ${s.tasks.filter(t=>t.done).length}/${s.tasks.length}`:"Freestyle"}</span></div><div class="cbody">
 ${s.tasks.length?`<div class="small" style="margin:0 0 10px"><b>Your mission</b>${s.tasks.map(t=>`<div style="margin:3px 0">${t.done?'<i class="ic i-square-check-big" style="color:var(--ok)" aria-label="done"></i>':'<i class="ic i-square" aria-label="to do"></i>'} ${esc(t.t)}</div>`).join("")}</div>`:""}
 <div id="rplog">${s.lines.map((l,i)=>`<div class="line ${l.me?"B":"A"}"><span class="who">${l.me?"You":'<i class="ic i-user-round" style="width:16px;height:16px"></i>'}</span><div><div class="t" lang="ja">${l.me?esc(l.jp):ruby(l.jp)}</div>${l.me?"":`<div class="row" style="margin:2px 0 0;gap:6px"><button type="button" class="obc" data-rpp="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><button type="button" class="obc" data-rpe="${i}" aria-expanded="${!!l.showEn}">${l.showEn?"Hide":"English"}</button></div>${l.showEn?`<div class="e">${esc(l.en)}</div>`:""}`}</div></div>`).join("")}</div>
 ${s.busy?'<p class="mute">…</p>':""}${s.err?`<p class="note">${esc(s.err)}</p>`:""}
 ${s.hint?`<p class="note"><i class="ic i-lightbulb"></i> Try: <span lang="ja">${ruby(s.hint.jp)}</span> <span class="mute">(${esc(s.hint.en)})</span></p>`:""}
 ${s.ended?'<p class="note">The scene has wrapped up. See how you did.</p>':""}
 <form class="ans" id="rpf"><input type="text" id="ai" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" placeholder="${S.romaji?"type romaji or Japanese":"日本語で"}"${s.busy||s.ended?" disabled":""}>${S.romaji?'<button type="button" class="kk" id="kk" aria-pressed="false">あ</button>':""}<button class="pri"${s.busy||s.ended?" disabled":""}>Send</button></form>
 <div class="row"><button id="rphint"${s.busy||s.ended?" disabled":""}>💡 Hint</button><button id="rpend" class="${s.ended?"pri":""}"${s.busy?" disabled":""}>Finish & get feedback</button></div>
 </div></div>`;
 $("#rpback").onclick=()=>{rpS=null;renderRoleplay()};
 V.querySelectorAll("[data-rpp]").forEach(b=>b.onclick=()=>say(s.lines[+b.dataset.rpp].jp));
 V.querySelectorAll("[data-rpe]").forEach(b=>b.onclick=()=>{const l=s.lines[+b.dataset.rpe];l.showEn=!l.showEn;rpDraw()});
 const inp=$("#ai");if(!s.busy&&!s.ended){inp.focus();romajiInput(inp)}
 $("#rpf").onsubmit=e=>{e.preventDefault();if(s.busy||s.ended)return;if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);const v=inp.value.trim();if(!v)return;
  s.lines.push({me:true,jp:v});s.turns++;s.hint=null;rpTurn()};
 $("#rphint").onclick=async()=>{if(s.busy)return;s.busy=true;rpDraw();let h=null;
  try{h=await sample.json(`A Japanese learner is in a roleplay. Scene: ${r.scene} The other person is ${r.who}. ${rpLearnerContext()}${s.tasks.length?` Their remaining tasks: ${s.tasks.filter(t=>!t.done).map(t=>t.t).join("; ")}.`:""}
Conversation so far:
${s.lines.map(l=>(l.me?"LEARNER: ":"OTHER: ")+(l.me?l.jp:plain(l.jp))).join("\n")}
Suggest the learner's natural next line: polite です/ます, short, the way locals really say it (item + で / お願いします rather than 〜をください). Reply with JSON only: {"jp":"the line, with readings marked like {漢字|かんじ}","en":"English"}`,{modelTier:"quick"})}catch(e){}
  s.busy=false;s.hint=h&&h.jp?{jp:String(h.jp),en:String(h.en||"")}:null;if(!s.hint)s.err="Couldn't get a hint just now.";rpDraw()};
 $("#rpend").onclick=rpFinish;
 const lg=$("#rplog");if(lg&&lg.lastElementChild)lg.lastElementChild.scrollIntoView({block:"nearest"});
}
async function rpFinish(){
 const s=rpS,r=s.r,V=$("#v-rp");s.over=true;
 const mine=s.lines.filter(l=>l.me);
 S.rpLog.push({d:ymd(),s:r.id,m:s.mode,done:s.tasks.filter(t=>t.done).length,of:s.tasks.length,turns:s.turns});S.rpLog=S.rpLog.slice(-30);save();
 if(!mine.length){rpS=null;return renderRoleplay()}
 V.innerHTML=`<div class="card"><div class="ctop place"><span><i class="ic i-drama"></i>${esc(r.name)} · feedback</span><span>${ymd()}</span></div><div class="cbody"><p class="mute">Claude is reviewing your Japanese…</p></div></div>`;
 let f=null;
 try{f=await sample.json(`You are a friendly Japanese teacher. A learner (polite-first, relearning for travel and media) just did a roleplay. Scene: ${r.scene} The other person was ${r.who}.${s.tasks.length?` Their checklist: ${s.tasks.map(t=>t.t+(t.done?" (done)":" (not done)")).join("; ")}.`:""}
Transcript:
${s.lines.map(l=>(l.me?"LEARNER: ":"OTHER: ")+(l.me?l.jp:plain(l.jp))).join("\n")}
Give feedback on the learner's lines only. Reply with JSON only: {"overall":"one or two encouraging sentences in English on how it went","fixes":[{"you":"what they typed","better":"the natural polite version, readings marked like {漢字|かんじ}","why":"under 15 words"}] (at most 5, only lines that were wrong or unnatural; prefer how locals really say it),"words":[{"jp":"useful word or short phrase from this scene, readings marked like {漢字|かんじ}","en":"meaning"}] (4 to 8 items: words the other person used that the learner may not know, plus words the learner needed but lacked)${s.tasks.length?`,"missed":"if any task was not done, one line showing how to say it in Japanese with readings marked, else empty"`:""}}`,{modelTier:"quick"})}catch(e){}
 if(!f){V.innerHTML=`<div class="card"><div class="cbody"><p>Claude couldn't review this one. Your conversation:</p>${s.lines.map(l=>`<p lang="ja">${l.me?"You: "+esc(l.jp):ruby(l.jp)}</p>`).join("")}<div class="row"><button class="pri" id="rpnew">New roleplay</button></div></div></div>`;$("#rpnew").onclick=()=>{rpS=null;renderRoleplay()};return}
 const words=(Array.isArray(f.words)?f.words:[]).slice(0,8).map(w=>({jp:String(w.jp||""),en:String(w.en||"")})).filter(w=>w.jp);
 const fixes=(Array.isArray(f.fixes)?f.fixes:[]).slice(0,5);
 const idOf=w=>{const p=plain(w.jp),v=VOC.find(x=>plain(x[2])===p);return v?VID(v):"r:"+p};
 V.innerHTML=`<div class="card"><div class="ctop place"><span><i class="ic i-drama"></i>${esc(r.name)} · feedback</span><span>${s.mode==="mission"?`Mission ${s.tasks.filter(t=>t.done).length}/${s.tasks.length}`:`${s.turns} turns`}</span></div><div class="cbody">
 <p>${esc(String(f.overall||""))}</p>
 ${s.tasks.length?`<div class="small" style="margin:8px 0">${s.tasks.map(t=>`<div>${t.done?'<i class="ic i-square-check-big" style="color:var(--ok)" aria-label="done"></i>':'<i class="ic i-square" aria-label="to do"></i>'} ${esc(t.t)}</div>`).join("")}</div>${f.missed?`<p class="small">For next time: <span lang="ja">${ruby(String(f.missed))}</span></p>`:""}`:""}
 <h3>Fixes</h3>${fixes.length?fixes.map(x=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div><div class="small mute">You: ${esc(String(x.you||""))}</div><div class="j" lang="ja">${ruby(String(x.better||""))}</div><div class="small mute">${esc(String(x.why||""))}</div></div></div>`).join(""):"<p>Nothing to fix. Nice.</p>"}
 <h3>New words</h3>${words.map((w,i)=>{const id=idOf(w),inR=!!S.items[id];return `<div class="drow"><button data-rws="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j" lang="ja">${ruby(w.jp)}</div><div class="small mute">${esc(w.en)}</div></div><button data-rwa="${i}" style="white-space:nowrap;min-width:max-content;padding-inline:10px" aria-label="Add to reviews"${inR?" disabled":""}>${inR?"✓":"+ Add"}</button></div>`}).join("")||"<p class='mute'>None this time.</p>"}
 ${words.length>1?'<div class="row"><button id="rwall">+ Add all to reviews</button></div>':""}
 <p class="small mute">Tap a word for its reading.</p>
 <div class="row"><button class="pri" id="rpagain">Play it again</button><button id="rpnew">New roleplay</button></div></div></div>`;
 seenK(...words.map(w=>w.jp),...fixes.map(x=>String(x.better||"")));
 const add=w=>{const id=idOf(w);if(id.startsWith("r:")){S.rpw[id]={jp:w.jp,en:w.en};registerRP(id)}vAdd(id)};
 V.querySelectorAll("[data-rws]").forEach(b=>b.onclick=()=>say(words[+b.dataset.rws].jp));
 V.querySelectorAll("[data-rwa]").forEach(b=>b.onclick=()=>{add(words[+b.dataset.rwa]);save();b.disabled=true;b.textContent="✓"});
 if($("#rwall"))$("#rwall").onclick=()=>{words.forEach(add);save();V.querySelectorAll("[data-rwa]").forEach(b=>{b.disabled=true;b.textContent="✓"})};
 $("#rpagain").onclick=()=>rpStart(r.id,s.mode);$("#rpnew").onclick=()=>{rpS=null;renderRoleplay()};
}
/* words saved from roleplays become review items, shown as Tango · From roleplays */
VLIST.rp={name:"From roleplays",group:"Roleplay"};VLIST.kj={name:"From the Kanji tab",group:"Kanji"};
function registerRP(id){if(ITEM[id]||!S.rpw[id])return;const w=S.rpw[id];ITEM[id]={id,tag:"vocab",lvl:0,jp:w.jp,en:w.en,cas:"",note:w.src==="kanji"?"Saved from the Kanji tab.":"Saved from a roleplay.",who:"",tb:"",v:{list:w.src==="kanji"?"kj":"rp",jl:0,pos:"n",ex:"",exen:""}}}
Object.keys(S.rpw).forEach(registerRP);

/* ---------- grammar: one point a day; its drills join the reviews ---------- */
/* each: id, title, pattern, how[], use, examples[[jp,en]], drills[[english prompt, answer, hint]] */
const G=[
{id:"masu",title:"Polite verbs: 〜ます forms",pattern:"verb stem + ます / ません / ました / ませんでした",
 how:["Group 1 (u-verbs): change the last -u sound to -i, add ます: {行|い}く → {行|い}きます, {飲|の}む → {飲|の}みます, {買|か}う → {買|か}います","Group 2 (ru-verbs): drop る, add ます: {食|た}べる → {食|た}べます, {見|み}る → {見|み}ます","Irregular: する → します, {来|く}る → {来|き}ます","Negative ません · past ました · past negative ませんでした"],
 use:"The default with anyone you don't know well: staff, strangers, coworkers.",
 ex:[["{明日|あした}{東京|とうきょう}に{行|い}きます","I'm going to Tokyo tomorrow."],["お{酒|さけ}は{飲|の}みません","I don't drink alcohol."],["{昨日|きのう}ラーメンを{食|た}べました","I ate ramen yesterday."]],
 dr:[["I'll go to Kyoto tomorrow.","{明日|あした}{京都|きょうと}に{行|い}きます","{行|い}く → {行|い}きます"],["I don't eat meat.","{肉|にく}は{食|た}べません","Negative: ません"],["I bought it yesterday.","{昨日|きのう}{買|か}いました","Past: ました"]]},
{id:"te",title:"The て-form: the glue of Japanese",pattern:"verb → 〜て / 〜で",
 how:["う・つ・る → って: {買|か}う → {買|か}って, {待|ま}つ → {待|ま}って, {乗|の}る → {乗|の}って","む・ぶ・ぬ → んで: {飲|の}む → {飲|の}んで, {遊|あそ}ぶ → {遊|あそ}んで","く → いて, ぐ → いで: {書|か}く → {書|か}いて, {泳|およ}ぐ → {泳|およ}いで (exception: {行|い}く → {行|い}って)","す → して: {話|はな}す → {話|はな}して","Group 2: drop る + て: {食|た}べる → {食|た}べて · Irregular: する → して, {来|く}る → {来|き}て"],
 use:"Needed for requests, 'and then', ongoing actions and permission. Worth learning cold.",
 ex:[["ちょっと{待|ま}ってください","Please wait a moment."],["{駅|えき}に{行|い}って、{電車|でんしゃ}に{乗|の}ります","I'll go to the station and get on the train."]],
 dr:[["Make the て-form of {飲|の}む (to drink).","{飲|の}んで","む → んで"],["Please wait.","{待|ま}ってください","{待|ま}つ → {待|ま}って"],["Make the て-form of {行|い}く (to go).","{行|い}って","The one exception to く → いて"]]},
{id:"tai",title:"I want to ~: 〜たいです",pattern:"verb stem + たいです",
 how:["Take the ます form and swap ます for たい: {行|い}きます → {行|い}きたい, {食|た}べます → {食|た}べたい","Add です to be polite: {行|い}きたいです","Don't want: 〜たくないです · wanted: 〜たかったです"],
 use:"For things (nouns) you want, use 〜がほしいです. When asking for help, 〜たいんですが sounds softer. Don't ask a superior 〜たいですか; it sounds blunt.",
 ex:[["{温泉|おんせん}に{行|い}きたいです","I want to go to an onsen."],["お{寿司|すし}が{食|た}べたいです","I want to eat sushi."],["{今日|きょう}は{出|で}かけたくないです","I don't want to go out today."]],
 dr:[["I want to go to Osaka.","{大阪|おおさか}に{行|い}きたいです","{行|い}きます → {行|い}きたい"],["I want to eat ramen.","ラーメンが{食|た}べたいです","が or を both work"],["I don't want to go.","{行|い}きたくないです","たい → たくない"]]},
{id:"request",title:"Asking for things: 〜てください / 〜てもらえますか",pattern:"て-form + ください / もらえますか",
 how:["て-form + ください: {見|み}せてください","Softer: て-form + もらえますか: {見|み}せてもらえますか","More formal: 〜ていただけますか"],
 use:"〜てください can sound like an instruction. With staff and strangers, 〜てもらえますか is friendlier.",
 ex:[["もう{一度|いちど}{言|い}ってもらえますか","Could you say that again?"],["ここに{書|か}いてください","Please write it here."]],
 dr:[["Could you speak slowly?","ゆっくり{話|はな}してもらえますか","{話|はな}す → {話|はな}して"],["Please show me.","{見|み}せてください","{見|み}せる → {見|み}せて"],["Could you write it here?","ここに{書|か}いてもらえますか","{書|か}く → {書|か}いて"]]},
{id:"temoii",title:"May I ~?: 〜てもいいですか",pattern:"て-form + もいいですか",
 how:["{撮|と}る → {撮|と}って → {撮|と}ってもいいですか","Yes: いいですよ / どうぞ","No: すみません、ちょっと…"],
 use:"Casual: 〜ていい？ ({撮|と}っていい？).",
 ex:[["ここに{座|すわ}ってもいいですか","May I sit here?"],["{試着|しちゃく}してもいいですか","May I try it on?"]],
 dr:[["May I take a photo?","{写真|しゃしん}を{撮|と}ってもいいですか","{撮|と}る → {撮|と}って"],["May I sit here?","ここに{座|すわ}ってもいいですか","{座|すわ}る → {座|すわ}って"],["May I use this?","これを{使|つか}ってもいいですか","{使|つか}う → {使|つか}って"]]},
{id:"teiru",title:"Doing now, or a state: 〜ています",pattern:"て-form + います",
 how:["{待|ま}つ → {待|ま}って → {待|ま}っています","Spoken Japanese drops the い: {待|ま}ってます; casual {待|ま}ってる","States, too: {住|す}んでいます (I live), {知|し}っています (I know)"],
 use:"'I don't know' is {知|し}りません, not {知|し}っていません. ~てる is everywhere in anime.",
 ex:[["{今|いま}、{駅|えき}で{待|ま}ってます","I'm waiting at the station now."],["{雨|あめ}が{降|ふ}っています","It's raining."]],
 dr:[["I'm waiting at the station.","{駅|えき}で{待|ま}っています","{待|ま}つ → {待|ま}って + います"],["It's raining.","{雨|あめ}が{降|ふ}っています","{降|ふ}る → {降|ふ}って"],["Do you know (it)?","{知|し}っていますか","{知|し}る → {知|し}って"]]},
{id:"plain",title:"Plain forms: how friends and anime talk",pattern:"dictionary · ない · た · なかった",
 how:["Dictionary: {行|い}く, {食|た}べる, する, {来|く}る","Negative: group 1 -u → -anai ({行|い}かない, {買|か}わない); group 2 drop る + ない ({食|た}べない); しない, {来|こ}ない","Past: same sound changes as て-form, with た/だ: {行|い}った, {飲|の}んだ, {食|た}べた","Past negative: ない → なかった: {行|い}かなかった"],
 use:"Used with friends and family, and in anime and inner thoughts. Also the base for んです, と思います and ほうがいい.",
 ex:[["{明日|あした}{行|い}く？ — うん、{行|い}く","Going tomorrow? — Yeah, I'm going."],["{昨日|きのう}{何|なに}{食|た}べた？","What did you eat yesterday?"]],
 dr:[["Plain past of {食|た}べる (ate).","{食|た}べた","Group 2: drop る + た"],["Plain negative of {行|い}く (don't go).","{行|い}かない","-u → -anai"],["Casual: Did you see it?","{見|み}た？","{見|み}る → {見|み}た"]]},
{id:"takoto",title:"Have done before: 〜たことがあります",pattern:"た-form + ことがあります",
 how:["た-form: {行|い}った, {食|た}べた, した","+ ことがあります: {行|い}ったことがあります","Never: 〜たことがありません (or ないです)"],
 use:"Great small-talk question: 〜たことがありますか? (Have you ever…?)",
 ex:[["{京都|きょうと}に{行|い}ったことがあります","I've been to Kyoto."],["{納豆|なっとう}を{食|た}べたことがありますか","Have you ever eaten natto?"]],
 dr:[["I've been to Kyoto.","{京都|きょうと}に{行|い}ったことがあります","{行|い}く → {行|い}った"],["Have you ever eaten natto?","{納豆|なっとう}を{食|た}べたことがありますか","{食|た}べる → {食|た}べた"],["I've never climbed Mt. Fuji.","{富士山|ふじさん}に{登|のぼ}ったことがありません","{登|のぼ}る → {登|のぼ}った"]]},
{id:"tari",title:"Things like A and B: 〜たり〜たりします",pattern:"た-form + り, た-form + り + します",
 how:["Put each action in た-form and add り: {食|た}べたり, {飲|の}んだり","Finish with します (habit/plan) or しました (past): {食|た}べたり{飲|の}んだりしました","Want to: 〜たり〜たりしたいです"],
 use:"Means 'things like … and …', a sample, not the full list. Perfect for 'What did you do on the weekend?'",
 ex:[["{週末|しゅうまつ}は{映画|えいが}を{見|み}たり、{買|か}い{物|もの}したりしました","On the weekend I watched a movie, went shopping, that kind of thing."],["{京都|きょうと}でお{寺|てら}を{見|み}たり、{抹茶|まっちゃ}を{飲|の}んだりしたいです","In Kyoto I want to see temples, drink matcha and so on."]],
 dr:[["On weekends I do things like watch movies and read books.","{週末|しゅうまつ}は{映画|えいが}を{見|み}たり、{本|ほん}を{読|よ}んだりします","{読|よ}む → {読|よ}んだり"],["In Tokyo I did things like shopping and eating.","{東京|とうきょう}で{買|か}い{物|もの}したり、{食|た}べたりしました","Past: end with しました"],["I want to do things like go to an onsen and eat sushi.","{温泉|おんせん}に{行|い}ったり、お{寿司|すし}を{食|た}べたりしたいです","End with したいです"]]},
{id:"hougaii",title:"It's better to ~: 〜たほうがいいです",pattern:"た-form + ほうがいいです · ない-form + ほうがいいです",
 how:["Do it: た-form + ほうがいいです: {予約|よやく}したほうがいいです","Better not: ない-form (not た!) + ほうがいいです: {行|い}かないほうがいいです","Soften it: 〜たほうがいいと{思|おも}いますよ"],
 use:"It's fairly strong advice. Japanese speakers often soften it with と思います.",
 ex:[["{早|はや}く{行|い}ったほうがいいですよ","You'd better go early."],["{夜|よる}は{一人|ひとり}で{歩|ある}かないほうがいいです","Better not to walk alone at night."]],
 dr:[["You'd better make a reservation.","{予約|よやく}したほうがいいです","する → した"],["It's better to bring cash.","{現金|げんきん}を{持|も}って{行|い}ったほうがいいです","{持|も}って{行|い}く → {持|も}って{行|い}った"],["It's better not to eat it.","{食|た}べないほうがいいです","ない-form, not た-form"]]},
{id:"ndesu",title:"Explaining and softening: 〜んです / 〜んですが",pattern:"plain form + んです · noun + なんです",
 how:["Plain form + んです: {行|い}くんです, {行|い}ったんです","Nouns and な-adjectives: + なんです: {初|はじ}めてなんです","Add が at the end to open a request: {予約|よやく}してないんですが…","Ask for an explanation: どうしたんですか (What happened?)"],
 use:"Adds 'the thing is…'. Real speech is full of it; textbooks underuse it.",
 ex:[["{財布|さいふ}をなくしたんです","The thing is, I lost my wallet."],["{道|みち}に{迷|まよ}ったんですが…","I'm lost… (could you help?)"]],
 dr:[["The thing is, I lost my phone.","スマホをなくしたんです","なくした + んです"],["I'd like to go to Shibuya… (asking for help)","{渋谷|しぶや}に{行|い}きたいんですが","たい + んですが"],["What happened?","どうしたんですか","した + んですか"]]},
{id:"mashou",title:"Let's / shall I: 〜ましょう / 〜ましょうか",pattern:"verb stem + ましょう(か)",
 how:["stem + ましょう: {行|い}きましょう (Let's go)","+ か to offer or suggest: {手伝|てつだ}いましょうか (Shall I help?)","Casual: {行|い}こう / {行|い}こうか"],
 use:"Offers with ましょうか are very polite and common from staff.",
 ex:[["そろそろ{行|い}きましょう","Let's get going."],["{写真|しゃしん}を{撮|と}りましょうか","Shall I take a photo for you?"]],
 dr:[["Let's eat.","{食|た}べましょう","{食|た}べます → {食|た}べましょう"],["Shall I take a photo (for you)?","{写真|しゃしん}を{撮|と}りましょうか","Add か to offer"],["Let's go together.","{一緒|いっしょ}に{行|い}きましょう","{行|い}きます → {行|い}きましょう"]]},
{id:"masenka",title:"Inviting: 〜ませんか",pattern:"verb stem + ませんか",
 how:["{行|い}きます → {行|い}きませんか (Won't you go? = Want to go?)","Casual: {行|い}かない？"],
 use:"Softer than ましょう because it leaves room to say no.",
 ex:[["{今度|こんど}{飲|の}みに{行|い}きませんか","Want to go for a drink sometime?"],["お{茶|ちゃ}しませんか","Want to grab a coffee?"]],
 dr:[["Would you like to have dinner together?","{一緒|いっしょ}に{晩|ばん}ご{飯|はん}を{食|た}べませんか","{食|た}べます → {食|た}べませんか"],["Want to go for a drink sometime?","{今度|こんど}{飲|の}みに{行|い}きませんか","{飲|の}みに{行|い}く = go drinking"],["Would you like to watch a movie?","{映画|えいが}を{見|み}ませんか","{見|み}ます → {見|み}ませんか"]]},
{id:"omou",title:"I think ~: 〜と思います",pattern:"plain form + と{思|おも}います · noun + だと{思|おも}います",
 how:["Plain form + と{思|おも}います: {雨|あめ}が{降|ふ}ると{思|おも}います","Nouns and な-adjectives need だ: {大丈夫|だいじょうぶ}だと{思|おも}います","I don't think…: make the first part negative: {来|こ}ないと{思|おも}います"],
 use:"Softens opinions. Japanese speakers use it much more than English speakers say 'I think'.",
 ex:[["{明日|あした}は{雨|あめ}だと{思|おも}います","I think it'll rain tomorrow."],["それはちょっと{高|たか}いと{思|おも}います","I think that's a bit expensive."]],
 dr:[["I think it's delicious.","{美味|おい}しいと{思|おも}います","い-adjective + と{思|おも}います"],["I think it will rain tomorrow.","{明日|あした}は{雨|あめ}が{降|ふ}ると{思|おも}います","{降|ふ}る (plain) + と"],["I don't think he'll come.","{彼|かれ}は{来|こ}ないと{思|おも}います","Negative goes in the first part"]]},
{id:"nakya",title:"Have to: 〜ないといけません / 〜なきゃ",pattern:"ない-form − い + ければなりません · ないと · なきゃ",
 how:["Formal: {行|い}かない → {行|い}かなければなりません","Everyday: {行|い}かないといけません","Casual: {行|い}かなきゃ / {行|い}かないと"],
 use:"なきゃ is everywhere in anime and real life: もう{行|い}かなきゃ! (I gotta go!)",
 ex:[["もう{帰|かえ}らないといけません","I have to go home now."],["{明日|あした}{早|はや}く{起|お}きなきゃ","I gotta get up early tomorrow."]],
 dr:[["I have to go now.","もう{行|い}かないといけません","{行|い}かない + といけません"],["I have to buy a ticket.","{切符|きっぷ}を{買|か}わないといけません","{買|か}う → {買|か}わない"],["Casual: Gotta go home!","{帰|かえ}らなきゃ","{帰|かえ}る → {帰|かえ}らない → {帰|かえ}らなきゃ"]]},
{id:"sugiru",title:"Too much: 〜すぎます",pattern:"verb stem / adjective stem + すぎます",
 how:["Verb stem + すぎます: {食|た}べすぎました (I ate too much)","い-adjective: drop い: {高|たか}い → {高|たか}すぎます","な-adjective: {静|しず}か → {静|しず}かすぎます"],
 use:"Also as a noun: {飲|の}みすぎ (drinking too much).",
 ex:[["{昨日|きのう}{飲|の}みすぎました","I drank too much yesterday."],["これはちょっと{高|たか}すぎます","This is a bit too expensive."]],
 dr:[["I ate too much.","{食|た}べすぎました","{食|た}べ + すぎました"],["It's too expensive.","{高|たか}すぎます","{高|たか}い → {高|たか}"],["It's too hot (weather).","{暑|あつ}すぎます","{暑|あつ}い → {暑|あつ}"]]},
{id:"temiru",title:"Try doing: 〜てみます",pattern:"て-form + みます",
 how:["{食|た}べる → {食|た}べて → {食|た}べてみます (I'll try eating it)","Want to try: 〜てみたいです","Please try: 〜てみてください"],
 use:"Great for food and new experiences.",
 ex:[["{納豆|なっとう}を{食|た}べてみました","I tried natto."],["{着物|きもの}を{着|き}てみたいです","I want to try wearing a kimono."]],
 dr:[["I'll try asking.","{聞|き}いてみます","{聞|き}く → {聞|き}いて"],["I want to try wearing a kimono.","{着物|きもの}を{着|き}てみたいです","〜てみたいです"],["Please try it (eating).","{食|た}べてみてください","〜てみてください"]]},
{id:"node",title:"Because: 〜から / 〜ので",pattern:"reason + から / ので + result",
 how:["Reason + から + result: {高|たか}いから{買|か}いません","ので is softer and more polite: {時間|じかん}がないので、タクシーで{行|い}きます","Nouns and な-adjectives: {雨|あめ}だから / {雨|あめ}なので"],
 use:"Use ので for polite explanations and excuses; から is more direct.",
 ex:[["{疲|つか}れたので、{先|さき}に{帰|かえ}ります","I'm tired, so I'll head home first."],["{雨|あめ}だから、タクシーで{行|い}こう","It's raining, so let's take a taxi."]],
 dr:[["Because I'm tired, I'll go home first.","{疲|つか}れたので、{先|さき}に{帰|かえ}ります","{疲|つか}れた + ので"],["It's expensive, so I won't buy it.","{高|たか}いので、{買|か}いません","い-adjective + ので"],["It's raining, so let's take a taxi.","{雨|あめ}なので、タクシーで{行|い}きましょう","Noun + なので"]]},
{id:"nagara",title:"While doing: 〜ながら",pattern:"verb stem + ながら",
 how:["{歩|ある}きます → {歩|ある}きながら","{食|た}べます → {食|た}べながら","Same person does both actions; the main action comes last."],
 use:"Cultural note: eating while walking ({食|た}べ{歩|ある}き) is frowned on in many places.",
 ex:[["{音楽|おんがく}を{聞|き}きながら{勉強|べんきょう}します","I study while listening to music."]],
 dr:[["I study while listening to music.","{音楽|おんがく}を{聞|き}きながら{勉強|べんきょう}します","{聞|き}きます → {聞|き}きながら"],["Let's talk while eating.","{食|た}べながら{話|はな}しましょう","{食|た}べ + ながら"],["I watch YouTube while eating.","{食|た}べながらYouTubeを{見|み}ます","Main action last"]]},
{id:"tsumori",title:"Plan to: 〜つもりです",pattern:"dictionary form + つもりです",
 how:["{行|い}く + つもりです: {行|い}くつもりです","Not planning to: {行|い}かないつもりです","For fixed schedules: 〜{予定|よてい}です"],
 use:"Talks about your intention; {予定|よてい} is for things already arranged.",
 ex:[["{来年|らいねん}また{日本|にほん}に{行|い}くつもりです","I plan to go to Japan again next year."]],
 dr:[["I plan to go to Japan again next year.","{来年|らいねん}また{日本|にほん}に{行|い}くつもりです","Dictionary form + つもり"],["I plan to stay in Kyoto for three days.","{京都|きょうと}に{三日|みっか}{泊|と}まるつもりです","{泊|と}まる = stay overnight"],["I'm not planning to buy it.","{買|か}わないつもりです","ない-form + つもり"]]},
{id:"sou",title:"Looks like: 〜そうです",pattern:"adjective stem / verb stem + そうです",
 how:["い-adjective: drop い: {美味|おい}しい → {美味|おい}しそう","な-adjective: {元気|げんき} → {元気|げんき}そう","Verb stem: {降|ふ}ります → {降|ふ}りそう (looks like it'll fall)","Exception: いい → よさそう"],
 use:"Constant on food TV and in real life: {美味|おい}しそう！ (That looks delicious!)",
 ex:[["うわ、{美味|おい}しそう！","Wow, that looks delicious!"],["{雨|あめ}が{降|ふ}りそうですね","Looks like it's going to rain."]],
 dr:[["That looks delicious!","{美味|おい}しそうですね","{美味|おい}しい → {美味|おい}しそう"],["Looks like it will rain.","{雨|あめ}が{降|ふ}りそうです","{降|ふ}ります → {降|ふ}りそう"],["Looks good, doesn't it?","よさそうですね","いい → よさそう"]]},
{id:"kiita",title:"I heard: 〜によると / 〜そうです / 〜らしい",pattern:"source + によると、plain form + そうです",how:["Plain form + そうです = 'I heard that…': {雨|あめ}が{降|ふ}るそうです","Noun / な-adjective + だそうです: {休|やす}みだそうです · {有名|ゆうめい}だそうです","Name the source with によると: ニュースによると · {噂|うわさ}によると (rumor has it)","らしい = apparently, from what I hear: {結婚|けっこん}するらしいです","Casual: 〜って: {明日|あした}{雨|あめ}だって","Don't mix up: {降|ふ}るそうです (I heard it'll fall) · {降|ふ}りそうです (it looks like it'll fall)"],use:"For passing on news, forecasts and gossip. {噂|うわさ}によると… is how a juicy story starts, and dramas use らしい and って constantly.",ex:[["{天気予報|てんきよほう}によると、{明日|あした}は{雪|ゆき}だそうです","According to the forecast, it'll snow tomorrow."],["{噂|うわさ}によると、あの{二人|ふたり}は{付|つ}き{合|あ}っているらしいです","Rumor has it those two are dating."],["あの{店|みせ}、すごく{美味|おい}しいそうですよ","I hear that place is really good."],["{田中|たなか}さん、{会社|かいしゃ}を{辞|や}めるって","Apparently Tanaka is quitting the company."]],dr:[["I heard it'll rain tomorrow.","{明日|あした}は{雨|あめ}が{降|ふ}るそうです","{降|ふ}る + そうです"],["According to the news, there was an earthquake.","ニュースによると、{地震|じしん}があったそうです","ニュースによると + past + そうです"],["Rumor has it he's getting married.","{噂|うわさ}によると、{彼|かれ}は{結婚|けっこん}するらしいです","{噂|うわさ}によると + らしい"],["I hear that museum is closed today.","あの{美術館|びじゅつかん}は{今日|きょう}{休|やす}みだそうです","Noun + だそうです"],["Apparently it's really popular.","すごく{人気|にんき}らしいです","Noun + らしい"]],mc:[["{明日|あした}は{雨|あめ}が＿＿そうです","I heard it'll rain tomorrow.",["{降|ふ}る","{降|ふ}り","{降|ふ}って"],0,"Hearsay: plain form + そうです"],["{雨|あめ}が＿＿そうですね（{空|そら}を{見|み}て）","Looks like it'll rain (looking at the sky).",["{降|ふ}り","{降|ふ}る","{降|ふ}った"],0,"Looks like: stem + そう"],["あの{人|ひと}は{先生|せんせい}＿＿そうです","I heard that person is a teacher.",["だ","の","な"],0,"Noun + だそうです"],["ニュース＿＿、{電車|でんしゃ}が{止|と}まっているそうです","According to the news, the trains are stopped.",["によると","にとって","について"],0,"Source + によると"],["{噂|うわさ}によると、{二人|ふたり}は{別|わか}れた＿＿","Rumor has it the two broke up.",["らしいです","ようにです","そうだです"],0,"らしい = apparently"],["あのラーメン{屋|や}は{美味|おい}しい＿＿よ","I hear that ramen shop is good.",["そうです","そうな","らしいな"],0,"い-adjective + そうです (hearsay)"],["{彼女|かのじょ}、{来週|らいしゅう}{日本|にほん}に{来|く}る＿＿","She's coming to Japan next week, apparently. (casual)",["って","でも","から"],0,"Casual hearsay: って"]]}
];

/* ---------- culture & history: a mini lesson every 3 days ---------- */

/* ---------- N3–N1 grammar lessons ---------- */
G.push(
{id:"kotoni",title:"Making it a rule: 〜ことにしています",pattern:"dictionary / ない-form + ことにしています",
 how:["Dictionary form + ことにしています: {毎朝|まいあさ}{走|はし}ることにしています","Rule NOT to: ない-form + ことにしています","Compare: ことにする = decide (once); ことにしている = a rule you keep"],
 use:"A personal rule or habit you decided on. Good for self-introductions and interviews.",
 ex:[["{毎朝|まいあさ}ジョギングすることにしています","I make it a rule to jog every morning."],["{寝|ね}る{前|まえ}はコーヒーを{飲|の}まないことにしています","I make it a rule not to drink coffee before bed."]],
 dr:[["I make it a rule to read every night.","{毎晩|まいばん}{本|ほん}を{読|よ}むことにしています","{読|よ}む + ことにしています"],["I make it a rule not to eat after 9.","{九時|くじ}{以降|いこう}は{食|た}べないことにしています","ない-form + ことにしています"],["I make it a rule to call my mother on Sundays.","{日曜日|にちようび}に{母|はは}に{電話|でんわ}することにしています","する + ことにしています"]]},
{id:"bakari",title:"Doing nothing but ~: 〜てばかりいます",pattern:"て-form + ばかりいます",
 how:["て-form + ばかりいます: {寝|ね}てばかりいます","Past: 〜てばかりいました","Casual: 〜てばっかり(いる)"],
 use:"Usually a complaint: someone does only that, too much.",
 ex:[["{弟|おとうと}はゲームをしてばかりいます","My little brother does nothing but play games."],["{休|やす}みの{日|ひ}は{寝|ね}てばかりいました","On my day off I just slept."]],
 dr:[["He does nothing but play games.","{彼|かれ}はゲームをしてばかりいます","する → して + ばかり"],["I've been doing nothing but eating.","{食|た}べてばかりいます","{食|た}べて + ばかり"],["Don't just watch TV, study!","テレビを{見|み}てばかりいないで、{勉強|べんきょう}しなさい","〜てばかりいないで"]]},
{id:"wakeniwa",title:"Can't very well ~: 〜わけにはいきません",pattern:"dictionary / ない-form + わけにはいきません",
 how:["Dictionary form + わけにはいきません: {休|やす}むわけにはいきません","ない-form + わけにはいきません = can't NOT do it (must): {行|い}かないわけにはいきません","Casual: 〜わけにはいかない"],
 use:"Not a physical 'can't': social or moral reasons make it impossible.",
 ex:[["{明日|あした}{試験|しけん}だから、{遊|あそ}ぶわけにはいきません","I have an exam tomorrow, so I can't very well go out."],["{先輩|せんぱい}の{誘|さそ}いだから、{行|い}かないわけにはいかない","It's my senpai's invitation, so I can't not go."]],
 dr:[["I can't very well take a day off.","{休|やす}むわけにはいきません","dict + わけにはいきません"],["I'm driving, so I can't drink.","{運転|うんてん}するので、{飲|の}むわけにはいきません","{飲|の}む + わけには"],["I can't not go.","{行|い}かないわけにはいきません","ない-form + わけには"]]},
{id:"uchini",title:"Before it changes: 〜うちに",pattern:"ない-form / ている / adjective + うちに",
 how:["ない-form + うちに: {暗|くら}くならないうちに (before it gets dark)","ている + うちに: {話|はな}しているうちに (while talking, something changed)","Adjectives and nouns: {若|わか}いうちに, {学生|がくせい}のうちに"],
 use:"Do it while the situation lasts, before it changes.",
 ex:[["{冷|さ}めないうちに{食|た}べてください","Please eat it before it gets cold."],["{日本|にほん}にいるうちに{富士山|ふじさん}に{登|のぼ}りたい","I want to climb Mt. Fuji while I'm in Japan."]],
 dr:[["Please eat it before it gets cold.","{冷|さ}めないうちに{食|た}べてください","ない-form + うちに"],["Let's go home before it gets dark.","{暗|くら}くならないうちに{帰|かえ}りましょう","{暗|くら}くならない + うちに"],["While I was reading, I fell asleep.","{本|ほん}を{読|よ}んでいるうちに{寝|ね}てしまいました","〜ているうちに"]]},
{id:"zuniwa",title:"Can't help ~ing: 〜ずにはいられません",pattern:"ない-form − ない + ずにはいられません",
 how:["Drop ない, add ず: {笑|わら}わない → {笑|わら}わず","+ にはいられません: {笑|わら}わずにはいられません","Irregular: する → せず, {来|く}る → {来|こ}ず"],
 use:"An urge you can't hold back. Casual equivalent: つい〜しちゃう.",
 ex:[["あの{映画|えいが}を{見|み}ると、{泣|な}かずにはいられません","I can't help crying when I watch that movie."],["{彼|かれ}の{話|はなし}を{聞|き}いて、{笑|わら}わずにはいられなかった","Hearing his story, I couldn't help laughing."]],
 dr:[["I can't help laughing.","{笑|わら}わずにはいられません","{笑|わら}う → {笑|わら}わず"],["I couldn't help buying it.","{買|か}わずにはいられませんでした","{買|か}う → {買|か}わず"],["I can't help worrying.","{心配|しんぱい}せずにはいられません","する → せず"]]},
{id:"wakeganai",title:"There's no way ~: 〜わけがない",pattern:"plain form + わけがありません",
 how:["Plain form + わけがない: {彼|かれ}が{来|く}るわけがない","Polite: 〜わけがありません","Don't mix up: わけではない (it's not that…) · わけにはいかない (can't very well…)"],
 use:"A strong denial based on reasoning. Dramas love it: そんなわけないでしょ！",
 ex:[["あんなに{練習|れんしゅう}したんだから、{負|ま}けるわけがない","We practiced that hard; there's no way we'll lose."],["{彼女|かのじょ}がそんなことを{言|い}うわけがありません","There's no way she'd say that."]],
 dr:[["There's no way he'll come.","{彼|かれ}が{来|く}るわけがありません","{来|く}る + わけがない"],["There's no way I'd forget.","{忘|わす}れるわけがありません","{忘|わす}れる + わけが"],["No way! (casual)","そんなわけないでしょ","そんな + わけない"]]},
{id:"nimokaka",title:"Despite ~: 〜にもかかわらず",pattern:"plain form / noun + にもかかわらず",
 how:["Plain form + にもかかわらず: {雨|あめ}が{降|ふ}っているにもかかわらず","Past: {注意|ちゅうい}したにもかかわらず","Noun: {雨|あめ}にもかかわらず"],
 use:"Formal and written: news, notices, reports. In conversation, のに is more common.",
 ex:[["{雨|あめ}にもかかわらず、たくさんの{人|ひと}が{集|あつ}まった","Despite the rain, lots of people gathered."],["{何度|なんど}も{注意|ちゅうい}したにもかかわらず、{彼|かれ}はまた{遅刻|ちこく}した","Despite repeated warnings, he was late again."]],
 dr:[["Despite the rain, the game was held.","{雨|あめ}にもかかわらず、{試合|しあい}は{行|おこな}われた","Noun + にもかかわらず"],["Despite studying hard, I failed.","{一生懸命|いっしょうけんめい}{勉強|べんきょう}したにもかかわらず、{落|お}ちてしまった","た-form + にもかかわらず"],["Despite being busy, she helped me.","{忙|いそが}しいにもかかわらず、{彼女|かのじょ}は{手伝|てつだ}ってくれた","い-adjective + にもかかわらず"]]},
{id:"zaru",title:"Have no choice but to ~: 〜ざるを得ない",pattern:"ない-form − ない + ざるを{得|え}ない",
 how:["Drop ない, add ざるを{得|え}ない: {行|い}かない → {行|い}かざるを{得|え}ない","Irregular: する → せざるを{得|え}ない, {来|く}る → {来|こ}ざるを{得|え}ない","Polite: 〜ざるを{得|え}ません"],
 use:"Formal: forced by circumstances, often reluctantly. Spoken equivalent: 〜しかない.",
 ex:[["{上司|じょうし}の{命令|めいれい}なら、{従|したが}わざるを{得|え}ない","If it's my boss's order, I have no choice but to follow it."],["{台風|たいふう}のため、{旅行|りょこう}を{中止|ちゅうし}せざるを{得|え}なかった","Because of the typhoon, we had to cancel the trip."]],
 dr:[["I have no choice but to go.","{行|い}かざるを{得|え}ません","{行|い}く → {行|い}かざる"],["We had no choice but to cancel.","{中止|ちゅうし}せざるを{得|え}ませんでした","する → せざる"],["I have no choice but to admit it.","{認|みと}めざるを{得|え}ません","{認|みと}める → {認|みと}めざる"]]},
{id:"beku",title:"In order to ~: 〜べく",pattern:"dictionary form + べく",
 how:["Dictionary form + べく: {調|しら}べるべく","する → するべく or すべく","Meaning: with the aim of ~, in order to ~"],
 use:"Stiffer than ために; appears in news, speeches and N1 reading.",
 ex:[["{夢|ゆめ}を{実現|じつげん}すべく、{毎日|まいにち}{努力|どりょく}している","I work hard every day to make my dream come true."],["{事故|じこ}の{原因|げんいん}を{調|しら}べるべく、{調査|ちょうさ}が{行|おこな}われた","An investigation was carried out to find the cause of the accident."]],
 dr:[["In order to pass, he studied every day.","{合格|ごうかく}すべく、{彼|かれ}は{毎日|まいにち}{勉強|べんきょう}した","する → すべく"],["To make the last train, I ran to the station.","{終電|しゅうでん}に{間|ま}に{合|あ}うべく、{駅|えき}まで{走|はし}った","{間|ま}に{合|あ}う + べく"],["She went to Japan in order to study Japanese.","{日本語|にほんご}を{学|まな}ぶべく、{彼女|かのじょ}は{日本|にほん}へ{渡|わた}った","{学|まな}ぶ + べく"]]},
{id:"nari",title:"The moment ~: 〜なり",pattern:"dictionary form + なり",
 how:["Dictionary form + なり: {家|いえ}に{帰|かえ}るなり","The second action is sudden or surprising","Used about someone else, not your own plans (for those: 〜たらすぐ)"],
 use:"Literary, N1-level. Common in novels and reading passages.",
 ex:[["{彼|かれ}は{部屋|へや}に{入|はい}るなり、{窓|まど}を{開|あ}けた","The moment he entered the room, he opened the window."],["{子|こ}どもは{母親|ははおや}の{顔|かお}を{見|み}るなり{泣|な}き{出|だ}した","The child burst into tears the moment it saw its mother."]],
 dr:[["The moment he got home, he went to bed.","{彼|かれ}は{家|いえ}に{帰|かえ}るなり、{寝|ね}てしまった","{帰|かえ}る + なり"],["The moment she saw me, she ran off.","{彼女|かのじょ}は{私|わたし}を{見|み}るなり、{走|はし}って{行|い}った","{見|み}る + なり"],["The moment he sat down, he started eating.","{彼|かれ}は{座|すわ}るなり、{食|た}べ{始|はじ}めた","{座|すわ}る + なり"]]}
);
/* ---------- foundation lessons: particles, adjectives, describing. mc = fill-the-blank [sentence with ＿＿, English, options, right index, why]; vs = compare rows [jp, en, note] ---------- */
G.push(
{id:"wa",title:"The topic: 〜は〜です",pattern:"A は B です · A は B じゃないです",
 how:["は (written は, said 'wa') marks the topic: 'as for A…'","A は B です = A is B: {私|わたし}は{学生|がくせい}です","Not: じゃないです (casual じゃない; formal ではありません)","Question: add か: {駅|えき}はどこですか","Once the topic is clear, drop it: ({私|わたし}は) アメリカ{人|じん}です"],
 use:"Japanese drops known topics all the time. Saying {私|わたし}は in every sentence sounds stiff; say it once, then leave it out.",
 ex:[["{私|わたし}はアメリカ{人|じん}です","I'm American."],["トイレはどこですか","Where's the toilet?"],["{今日|きょう}は{休|やす}みです","Today is my day off."]],
 dr:[["I'm a student.","{私|わたし}は{学生|がくせい}です","A は B です"],["Where is the station?","{駅|えき}はどこですか","どこ + ですか"],["This isn't mine.","これは{私|わたし}のじゃないです","Not: じゃないです"],["Today is Sunday.","{今日|きょう}は{日曜日|にちようび}です","{今日|きょう} is the topic"]],
 mc:[["トイレ＿＿どこですか","Where is the toilet?",["は","を","で"],0,"トイレ is the topic you're asking about → は"],["{私|わたし}＿＿{学生|がくせい}です","I'm a student.",["は","を","に"],0,"Topic → は"],["これは{私|わたし}の＿＿","This isn't mine.",["じゃないです","ないです","くないです"],0,"Noun + じゃないです"],["{今日|きょう}＿＿{休|やす}みです","Today is my day off.",["は","を","へ"],0,"{今日|きょう} is the topic"],["{趣味|しゅみ}＿＿{何|なん}ですか","What are your hobbies?",["は","を","に"],0,"Asking about a known topic → は"],["{駅|えき}はどこ＿＿","Where is the station?",["ですか","ますか","ですよ"],0,"Noun question: ですか"]]},
{id:"adj",title:"Adjectives: い and な",pattern:"{高|たか}いです / {高|たか}くないです · きれいです / きれいじゃないです",
 how:["い-adjectives end in い: {高|たか}い, {安|やす}い, おいしい. Polite: add です","Not: い → くないです ({高|たか}くないです) · past: い → かったです · past not: くなかったです","な-adjectives act like nouns: きれいです / きれいじゃないです / きれいでした / きれいじゃなかったです","Before a noun: {高|たか}い{店|みせ}, but {静|しず}かな{店|みせ} (な shows up here)","Exception: いい → よくないです, よかったです"],
 use:"Traps: きれい and {嫌|きら}い end in い but are な-adjectives. Joining two: {安|やす}くておいしい, {静|しず}かできれい.",
 ex:[["このラーメンはおいしいです","This ramen is tasty."],["{昨日|きのう}は{寒|さむ}かったです","It was cold yesterday."],["この{辺|へん}は{静|しず}かですね","It's quiet around here, isn't it?"],["{安|やす}くておいしい{店|みせ}","a cheap, tasty place"]],
 dr:[["It's not expensive.","{高|たか}くないです","い → くない"],["It was delicious.","おいしかったです","い → かった"],["It's not quiet.","{静|しず}かじゃないです","な-adj + じゃないです"],["It was good.","よかったです","いい → よかった"],["a famous temple","{有名|ゆうめい}なお{寺|てら}","な before a noun"]],
 mc:[["この{店|みせ}は{高|たか}＿＿","This shop isn't expensive.",["くないです","じゃないです","いじゃないです"],0,"い-adj: い → くないです"],["{昨日|きのう}は{寒|さむ}＿＿","It was cold yesterday.",["かったです","いでした","くでした"],0,"い → かったです (never いでした)"],["{部屋|へや}はきれい＿＿","The room wasn't clean.",["じゃなかったです","くなかったです","かったです"],0,"きれい is a な-adj, despite the い"],["{静|しず}か＿＿{町|まち}","a quiet town",["な","の","い"],0,"な-adj + な + noun"],["{映画|えいが}はとても＿＿","The movie was very good.",["よかったです","いかったです","いいでした"],0,"いい → よかった"],["{安|やす}＿＿おいしいです","It's cheap and tasty.",["くて","いで","くで"],0,"Joining い-adj: い → くて"]]},
{id:"aru",title:"There is: あります / います",pattern:"place に thing が あります · person / animal が います",
 how:["あります for things and plants; います for people and animals","Where: place に: {駅|えき}にコンビニがあります","Asking a shop: 〜はありますか ('do you have ~?')","Having: {時間|じかん}があります, {兄弟|きょうだい}がいます","Not: ありません / いません (casual ない / いない)"],
 use:"In shops, 〜ありますか is the go-to: Wi-Fiはありますか. Siblings and pets take います, not 'have'.",
 ex:[["{近|ちか}くにコンビニはありますか","Is there a convenience store nearby?"],["{猫|ねこ}が{二匹|にひき}います","I have two cats."],["すみません、{今日|きょう}は{時間|じかん}がありません","Sorry, I don't have time today."]],
 dr:[["Is there a toilet nearby?","{近|ちか}くにトイレはありますか","thing → あります"],["I have an older brother.","{兄|あに}がいます","person → います"],["Do you have a smaller size?","もっと{小|ちい}さいサイズはありますか","Shops: 〜はありますか"],["There's a cat over there.","あそこに{猫|ねこ}がいます","animal → います"],["I don't have time.","{時間|じかん}がありません","Not: ありません"]],
 mc:[["{駅|えき}の{前|まえ}に{銀行|ぎんこう}が＿＿","There's a bank in front of the station.",["あります","います","です"],0,"Things → あります"],["{公園|こうえん}に{犬|いぬ}が＿＿","There's a dog in the park.",["います","あります","です"],0,"Animals → います"],["{兄弟|きょうだい}が{二人|ふたり}＿＿","I have two siblings.",["います","あります","もちます"],0,"People → います"],["{近|ちか}く＿＿ATMはありますか","Is there an ATM nearby?",["に","で","を"],0,"Where something is → に"],["お{金|かね}が＿＿","I don't have money.",["ありません","いません","じゃないです"],0,"Things → ありません"],["Wi-Fi＿＿ありますか","Do you have Wi-Fi?",["は","を","で"],0,"Asking a shop: 〜はありますか"]]},
{id:"nide",title:"Where: に vs で (and を)",pattern:"に = to / at (being, arriving, time) · で = at (doing), by · を = object",
 how:["に: destination ({東京|とうきょう}に{行|い}きます), where something is ({駅|えき}にいます), a time ({七時|しちじ}に)","で: where an action happens ({駅|えき}で{待|ま}ちます), by / with ({電車|でんしゃ}で, {日本語|にほんご}で)","を: the thing acted on ({水|みず}を{飲|の}みます); also a place you go through or leave ({道|みち}を{渡|わた}る, {電車|でんしゃ}を{降|お}りる)","Test: is something being done there? → で. Just being or arriving there? → に"],
 use:"Classic mix-up: {図書館|としょかん}にいます (I'm at the library) vs {図書館|としょかん}で{勉強|べんきょう}します (I study at the library). へ works like に for direction.",
 vs:[["{駅|えき}にいます","I'm at the station.","Being there → に"],["{駅|えき}で{待|ま}っています","I'm waiting at the station.","Doing something there → で"],["{駅|えき}に{行|い}きます","I'm going to the station.","Destination → に"],["{電車|でんしゃ}で{行|い}きます","I'm going by train.","By means of → で"]],
 ex:[["{駅|えき}で{会|あ}いましょう","Let's meet at the station."],["{七時|しちじ}にホテルに{着|つ}きます","I arrive at the hotel at 7."],["カードで{払|はら}えますか","Can I pay by card?"]],
 dr:[["Let's meet at the station.","{駅|えき}で{会|あ}いましょう","Action happens there → で"],["I'm at the hotel.","ホテルにいます","Being there → に"],["I go to work by train.","{電車|でんしゃ}で{会社|かいしゃ}に{行|い}きます","By → で, destination → に"],["I'll get off at the next station.","{次|つぎ}の{駅|えき}で{降|お}ります","Where it happens → で"]],
 mc:[["{駅|えき}＿＿{待|ま}っています","I'm waiting at the station.",["で","に","を"],0,"Waiting is an action → で"],["{今|いま}、{駅|えき}＿＿います","I'm at the station now.",["に","で","を"],0,"Being somewhere → に"],["{京都|きょうと}＿＿{行|い}きたいです","I want to go to Kyoto.",["に","で","を"],0,"Destination → に (or へ)"],["タクシー＿＿{行|い}きましょう","Let's go by taxi.",["で","に","を"],0,"By means of → で"],["{九時|くじ}＿＿{起|お}きました","I got up at 9.",["に","で","を"],0,"A clock time → に"],["コーヒー＿＿{飲|の}みます","I'll drink coffee.",["を","に","で"],0,"The thing acted on → を"]]},
{id:"mono",title:"Also and of: も and の",pattern:"A も · A の B",
 how:["も = also / too. It replaces は, が and を: {私|わたし}も{行|い}きます","After other particles it stacks: にも, でも ({京都|きょうと}にも{行|い}きました)","With question words + negative: {何|なに}も (nothing), {誰|だれ}も (nobody)","の links nouns: {私|わたし}の{本|ほん} (my book), {日本|にほん}の{車|くるま} (a Japanese car)","の can stand for the thing: これは{私|わたし}のです (it's mine)"],
 use:"'Me too' is {私|わたし}もです, or just {私|わたし}も. {何|なに}も{食|た}べていません = I haven't eaten anything.",
 ex:[["{私|わたし}もです","Me too."],["{友達|ともだち}の{家|いえ}に{行|い}きます","I'm going to my friend's house."],["{何|なに}も{分|わ}かりません","I don't understand anything."]],
 dr:[["Me too.","{私|わたし}もです","も replaces は"],["This is my bag.","これは{私|わたし}のかばんです","{私|わたし}の + noun"],["I went to Osaka too.","{大阪|おおさか}にも{行|い}きました","に + も = にも"],["Nobody came.","{誰|だれ}も{来|き}ませんでした","{誰|だれ}も + negative"],["That's mine.","それは{私|わたし}のです","の = 'one' (mine)"]],
 mc:[["A: コーヒーが{好|す}きです　B: {私|わたし}＿＿{好|す}きです","A: I like coffee. B: Me too.",["も","は","の"],0,"Also → も"],["これは{誰|だれ}＿＿{傘|かさ}ですか","Whose umbrella is this?",["の","も","が"],0,"Possession → の"],["{何|なに}＿＿{食|た}べませんでした","I didn't eat anything.",["も","を","が"],0,"{何|なに}も + negative = nothing"],["{東京|とうきょう}＿＿{行|い}きました","I went to Tokyo too.",["にも","もに","をも"],0,"Particle + も: にも"],["それは{私|わたし}＿＿です","That's mine.",["の","も","が"],0,"{私|わたし}の = mine"],["{日本|にほん}＿＿{車|くるま}","a Japanese car",["の","な","も"],0,"Noun + の + noun"]]},
{id:"waga",title:"は vs が: the topic vs the focus",pattern:"known topic は · new or focused info が",
 how:["は = 'as for X…': the news is what comes after","が = 'X (and not something else)': the news is X itself","Question words always take が, never は: {誰|だれ}が{来|き}ましたか — and so does the answer: {田中|たなか}さんが{来|き}ました","Something you just noticed takes が: あ、バスが{来|き}ました","Fixed が: 〜が{好|す}き, 〜が{上手|じょうず}, 〜が{分|わ}かる, 〜があります / います, 〜がほしい"],
 use:"Rule of thumb: は answers 'what about X?', が answers 'which one / who?'. Inside a description of a noun, use が: {私|わたし}が{作|つく}ったケーキ (the cake I made).",
 vs:[["{私|わたし}は{田中|たなか}です","I'm Tanaka.","Self-intro: you're the topic"],["{私|わたし}が{田中|たなか}です","I'm the one who's Tanaka.","Answering 'Who's Tanaka?'"],["{猫|ねこ}が{好|す}きです","I like cats.","{好|す}き takes が"],["{猫|ねこ}は{好|す}きです","Cats, I do like (others, maybe not).","は adds contrast"]],
 ex:[["{誰|だれ}が{来|き}ますか","Who's coming?"],["{日本語|にほんご}が{少|すこ}し{分|わ}かります","I understand a little Japanese."],["あ、バスが{来|き}ました","Oh, here's the bus."]],
 dr:[["Who made this?","{誰|だれ}がこれを{作|つく}りましたか","Question words take が"],["I like sushi.","お{寿司|すし}が{好|す}きです","{好|す}き takes が"],["I understand a little Japanese.","{日本語|にほんご}が{少|すこ}し{分|わ}かります","{分|わ}かる takes が"],["Oh, it's raining.","あ、{雨|あめ}が{降|ふ}っています","Just noticed → が"]],
 mc:[["{誰|だれ}＿＿{来|き}ましたか","Who came?",["が","は","を"],0,"Question words never take は"],["{私|わたし}はラーメン＿＿{好|す}きです","I like ramen.",["が","を","は"],0,"〜が{好|す}きです"],["A: {誰|だれ}が{田中|たなか}さんですか　B: {私|わたし}＿＿{田中|たなか}です","A: Who's Tanaka? B: I am.",["が","は","も"],0,"Answers a 'who?' → が"],["{私|わたし}＿＿アメリカから{来|き}ました","I'm from the US.",["は","が","を"],0,"Self-intro: you're the topic → は"],["あ、{財布|さいふ}＿＿ない！","Oh no, my wallet's gone!",["が","は","を"],0,"A sudden discovery → が"],["{日本語|にほんご}＿＿{少|すこ}し{話|はな}せます","I can speak a little Japanese.",["が","で","に"],0,"Can-do forms take が"]]},
{id:"body",title:"Describing people: {背|せ}が{高|たか}いです",pattern:"person は + part が + adjective",
 how:["Japanese describes a person through a part: [person] は [part] が [adjective]","{彼|かれ}は{背|せ}が{高|たか}いです = He's tall (lit. as for him, his height is high)","Just {高|たか}いです means 'it's expensive' or 'it's high'. For a person's height, name the part: {背|せ}が","Same pattern for looks, skills and symptoms: {髪|かみ}が{長|なが}い, {目|め}が{大|おお}きい, {足|あし}が{速|はや}い, {頭|あたま}が{痛|いた}い","Before a noun, が can become の: {背|せ}の{高|たか}い{人|ひと} = a tall person"],
 use:"Most used: {背|せ}が{高|たか}い / {低|ひく}い (tall / short), {髪|かみ}が{長|なが}い / {短|みじか}い, {目|め}が{大|おお}きい, {顔|かお}が{小|ちい}さい (a compliment in Japan). Clothes and glasses use 〜ています: メガネをかけています, {赤|あか}いシャツを{着|き}ています.",
 vs:[["{彼|かれ}は{背|せ}が{高|たか}いです","He's tall.","Natural: name the part"],["{彼|かれ}は{高|たか}いです","He's expensive / high up.","Odd for height"],["{頭|あたま}が{痛|いた}いです","I have a headache.","Same pattern for symptoms"],["{背|せ}の{高|たか}い{人|ひと}","a tall person","が → の before a noun"]],
 ex:[["{姉|あね}は{髪|かみ}が{長|なが}いです","My older sister has long hair."],["{田中|たなか}さんは{背|せ}が{高|たか}くて、メガネをかけています","Tanaka is tall and wears glasses."],["ゾウは{鼻|はな}が{長|なが}いです","Elephants have long trunks."],["{彼女|かのじょ}は{目|め}が{大|おお}きいです","She has big eyes."]],
 dr:[["My older brother is tall.","{兄|あに}は{背|せ}が{高|たか}いです","person は {背|せ}が{高|たか}い"],["She has long hair.","{彼女|かのじょ}は{髪|かみ}が{長|なが}いです","{髪|かみ}が{長|なが}い"],["I have a headache.","{頭|あたま}が{痛|いた}いです","{頭|あたま}が{痛|いた}い"],["I'm short.","{私|わたし}は{背|せ}が{低|ひく}いです","{低|ひく}い = low / short"],["Who's that tall person?","あの{背|せ}の{高|たか}い{人|ひと}は{誰|だれ}ですか","{背|せ}の{高|たか}い + noun"]],
 mc:[["{彼|かれ}は＿＿{高|たか}いです","He is tall.",["{背|せ}が","{背|せ}を","{体|からだ}で"],0,"Name the part: {背|せ}が{高|たか}い"],["{姉|あね}は{髪|かみ}＿＿{長|なが}いです","My sister has long hair.",["が","を","に"],0,"part が adjective"],["{頭|あたま}＿＿{痛|いた}いです","I have a headache.",["が","を","で"],0,"Symptoms: part が{痛|いた}い"],["{背|せ}＿＿{高|たか}い{人|ひと}","a tall person",["の","を","で"],0,"Before a noun, が → の"],["{彼|かれ}はメガネを＿＿","He wears glasses.",["かけています","{着|き}ています","はいています"],0,"Glasses: かける · shirts: {着|き}る · shoes, pants: はく"],["{田中|たなか}さん＿＿{目|め}が{大|おお}きいです","Tanaka has big eyes.",["は","を","で"],0,"Person は, part が"]]},
{id:"suki",title:"Likes and skills: 〜が{好|す}きです",pattern:"noun が{好|す}きです · verb + のが{好|す}きです",
 how:["Likes, dislikes and skills take が: 〜が{好|す}き / {嫌|きら}い / {上手|じょうず} / {得意|とくい} / {苦手|にがて}","For a verb, add の to make it a noun: {歩|ある}くのが{好|す}きです (I like walking)","With こと, a bit more formal: {趣味|しゅみ}は{写真|しゃしん}を{撮|と}ることです","Love: {大好|だいす}きです · not really: あまり{好|す}きじゃないです"],
 use:"{嫌|きら}いです is strong; say あまり{好|す}きじゃないです or {苦手|にがて}です. Don't call yourself {上手|じょうず}; say {得意|とくい}. When praised: いえいえ、まだまだです.",
 ex:[["{旅行|りょこう}が{大好|だいす}きです","I love traveling."],["{料理|りょうり}するのが{好|す}きです","I like cooking."],["{辛|から}いものはちょっと{苦手|にがて}です","I'm not great with spicy food."]],
 dr:[["I like anime.","アニメが{好|す}きです","noun が{好|す}き"],["I like walking.","{歩|ある}くのが{好|す}きです","verb + のが"],["I'm not good with spicy food.","{辛|から}いものが{苦手|にがて}です","{苦手|にがて} = not good with"],["My hobby is reading.","{趣味|しゅみ}は{本|ほん}を{読|よ}むことです","verb + こと"],["I don't really like coffee.","コーヒーはあまり{好|す}きじゃないです","あまり + negative"]],
 mc:[["{猫|ねこ}＿＿{好|す}きです","I like cats.",["が","を","に"],0,"{好|す}き takes が"],["{泳|およ}ぐ＿＿{好|す}きです","I like swimming.",["のが","が","をが"],0,"Verb + のが"],["{日本語|にほんご}、{上手|じょうず}ですね！ — いえいえ、＿＿","Your Japanese is good! — Oh no, …",["まだまだです","{上手|じょうず}です","{得意|とくい}です"],0,"Modest reply: まだまだです"],["{辛|から}いものが＿＿です","I'm not good with spicy food.",["{苦手|にがて}","{下手|へた}","{上手|じょうず}"],0,"{苦手|にがて}: a soft 'not my thing'"],["{趣味|しゅみ}は{写真|しゃしん}を{撮|と}る＿＿です","My hobby is taking photos.",["こと","の","もの"],0,"{趣味|しゅみ}は〜ことです"],["コーヒーは＿＿{好|す}きじゃないです","I don't really like coffee.",["あまり","とても","よく"],0,"あまり + negative = not very"]]},
{id:"hikaku",title:"Comparing: より / ほうが / {一番|いちばん}",pattern:"A は B より〜 · A のほうが〜 · 〜で{一番|いちばん}〜",
 how:["A は B より〜です: {東京|とうきょう}は{大阪|おおさか}より{大|おお}きいです","Asking: A と B と、どちらが〜ですか","Answering: A のほうが〜です (A is more ~)","Most: 〜の{中|なか}で / 〜で {一番|いちばん}〜: {日本|にほん}で{一番|いちばん}{高|たか}い{山|やま}","Not as ~ as: A は B ほど〜くないです"],
 use:"Two choices → どちら (casual どっち); three or more → どれ. In shops: こっちのほうが{安|やす}いですか.",
 ex:[["{電車|でんしゃ}のほうが{速|はや}いです","The train is faster."],["{富士山|ふじさん}は{日本|にほん}で{一番|いちばん}{高|たか}い{山|やま}です","Mt Fuji is the tallest mountain in Japan."],["{夏|なつ}と{冬|ふゆ}と、どちらが{好|す}きですか","Which do you like better, summer or winter?"]],
 dr:[["Tokyo is bigger than Osaka.","{東京|とうきょう}は{大阪|おおさか}より{大|おお}きいです","A は B より"],["The train is faster.","{電車|でんしゃ}のほうが{速|はや}いです","A のほうが"],["Which is cheaper (of two)?","どちらが{安|やす}いですか","どちら + が"],["Of all foods, I like ramen best.","{食|た}べ{物|もの}の{中|なか}で、ラーメンが{一番|いちばん}{好|す}きです","〜の{中|なか}で{一番|いちばん}"]],
 mc:[["{東京|とうきょう}は{京都|きょうと}＿＿{大|おお}きいです","Tokyo is bigger than Kyoto.",["より","ほう","で"],0,"Than → より"],["バスより{電車|でんしゃ}の＿＿{速|はや}いです","The train is faster than the bus.",["ほうが","よりが","がほう"],0,"A のほうが"],["{日本|にほん}＿＿{一番|いちばん}{高|たか}い{山|やま}","the tallest mountain in Japan",["で","に","を"],0,"Range → で"],["{肉|にく}と{魚|さかな}と、＿＿がいいですか","Which would you like, meat or fish?",["どちら","どれ","{何|なに}"],0,"Two choices → どちら"],["この{三|みっ}つの{中|なか}で、＿＿が{一番|いちばん}{安|やす}いですか","Of these three, which is cheapest?",["どれ","どちら","どこ"],0,"Three or more → どれ"],["{今日|きょう}は{昨日|きのう}＿＿{寒|さむ}くないです","Today isn't as cold as yesterday.",["ほど","より","ほう"],0,"Not as ~ as: ほど + negative"]]},
{id:"naru",title:"Becoming: 〜くなります / 〜になります",pattern:"い-adj: い → くなります · な-adj / noun + になります",
 how:["い-adj: い → く + なります: {寒|さむ}い → {寒|さむ}くなりました","な-adj / noun + に + なります: {上手|じょうず}になりました, {医者|いしゃ}になりたいです","Verbs: + ようになりました = came to (be able to): {読|よ}めるようになりました","Making it so yourself: くします / にします: {静|しず}かにしてください"],
 use:"Choosing: 〜にします = 'I'll go with ~' (コーヒーにします). Staff say こちら、〜になります for 'here's your ~'.",
 ex:[["{寒|さむ}くなりましたね","It's gotten cold, hasn't it?"],["{日本語|にほんご}が{上手|じょうず}になりたいです","I want to get good at Japanese."],["じゃあ、これにします","OK, I'll go with this one."]],
 dr:[["It's gotten cold.","{寒|さむ}くなりました","い → くなる"],["I want to get good at Japanese.","{日本語|にほんご}が{上手|じょうず}になりたいです","な-adj + になる"],["I'll have coffee.","コーヒーにします","Choosing: 〜にします"],["Please be quiet.","{静|しず}かにしてください","Make it so: にする"],["I became able to read kanji.","{漢字|かんじ}が{読|よ}めるようになりました","〜ようになる"]],
 mc:[["{暑|あつ}＿＿なりました","It got hot.",["く","に","いに"],0,"い → く + なる"],["{元気|げんき}＿＿なりました","I got better.",["に","く","な"],0,"な-adj + に + なる"],["{二十歳|はたち}＿＿なりました","I turned 20.",["に","く","が"],0,"Noun + になる"],["A: {何|なに}にしますか　B: ビール＿＿します","A: What will you have? B: A beer.",["に","を","が"],0,"Choosing: 〜にします"],["{少|すこ}し{安|やす}＿＿してもらえますか","Could you make it a bit cheaper?",["く","に","くに"],0,"い → く + する"],["ひらがなが{読|よ}める＿＿なりました","I became able to read hiragana.",["ように","ようで","ために"],0,"Change in ability: ようになる"]]},
{id:"yone",title:"Sentence endings: よ / ね / よね",pattern:"〜ね (isn't it?) · 〜よ (I'm telling you) · 〜よね (right?)",
 how:["ね asks for agreement or shares a feeling: いい{天気|てんき}ですね","よ gives info the listener doesn't have: おいしいですよ ('it's good, you know')","よね checks something you're fairly sure of: {明日|あした}ですよね？","そうですね… (drawn out) = 'hmm, let me see' while you think"],
 use:"Too much よ sounds pushy; ね makes you sound friendly. Anime adds わ, ぞ, ぜ, な (gendered or rough); stick to よ and ね.",
 ex:[["{暑|あつ}いですね","It's hot, isn't it?"],["この{店|みせ}、おいしいですよ","This place is good, you know."],["{集合|しゅうごう}は{十時|じゅうじ}ですよね？","We're meeting at 10, right?"],["そうですね…","Hmm, let me see…"]],
 dr:[["It's cold, isn't it?","{寒|さむ}いですね","Sharing → ね"],["It's delicious, you know (try it).","おいしいですよ","New info → よ"],["It's tomorrow, right?","{明日|あした}ですよね","Checking → よね"],["Hmm, let me see…","そうですね…","Thinking → そうですね"]],
 mc:[["いい{天気|てんき}です＿＿","Nice weather, isn't it?",["ね","よ","か"],0,"Shared feeling → ね"],["A: これ、{辛|から}いですか　B: いいえ、{辛|から}くないです＿＿","A: Is this spicy? B: No, it's not (you know).",["よ","ね","よね"],0,"Info they don't have → よ"],["チェックアウトは{十一時|じゅういちじ}です＿＿？","Checkout is at 11, right?",["よね","よ","わ"],0,"Confirming → よね"],["A: {何|なに}が{好|す}きですか　B: そうです＿＿…ラーメンかな","A: What do you like? B: Hmm… ramen, maybe.",["ね","よ","か"],0,"Thinking: そうですね"],["{後|うし}ろから{車|くるま}が{来|き}てます＿＿！","A car's coming behind you!",["よ","ね","か"],0,"Warning, new info → よ"],["このケーキ、おいしいです＿＿","This cake is good, isn't it? (both eating)",["ね","よ","か"],0,"You both know it → ね"]]},
{id:"wacon",title:"Contrast は: 'this one, but not that'",pattern:"A は〜、B は〜 · 〜は〜ません",
 how:["は can mean 'this one, unlike others': {肉|にく}は{食|た}べません = meat, I don't eat (other things are fine)","Two はs set up a contrast: お{酒|さけ}は{飲|の}みますが、タバコは{吸|す}いません","It replaces が and を: {肉|にく}を → {肉|にく}は, {日本語|にほんご}が → {日本語|にほんご}は","It stacks on other particles: には, では, とは, からは: {東京|とうきょう}には{行|い}きました","Negatives love は: {今日|きょう}は{行|い}きません ('today, no — another day maybe')"],
 use:"A は often hints at an unsaid 'but…'. {少|すこ}しは{分|わ}かります = 'I understand a little (not much)'. Locals use it to say no softly: {今日|きょう}はちょっと…",
 vs:[["{肉|にく}を{食|た}べません","I don't eat meat.","Plain fact"],["{肉|にく}は{食|た}べません","Meat I don't eat (fish is fine).","Contrast"],["{日本語|にほんご}が{話|はな}せます","I can speak Japanese.","Plain fact"],["{日本語|にほんご}は{話|はな}せます","Japanese I can speak (Chinese, no).","Contrast"]],
 ex:[["{日曜日|にちようび}は{休|やす}みですが、{土曜日|どようび}は{仕事|しごと}です","Sunday's my day off, but Saturday I work."],["{京都|きょうと}には{行|い}きましたが、{奈良|なら}には{行|い}きませんでした","I went to Kyoto, but not to Nara."],["{今日|きょう}はちょっと…","Today's a bit… (a soft no)"]],
 dr:[["I drink beer, but not wine.","ビールは{飲|の}みますが、ワインは{飲|の}みません","Two はs for contrast"],["Meat, I don't eat.","{肉|にく}は{食|た}べません","を → は for contrast"],["I went to Tokyo, but not to Osaka.","{東京|とうきょう}には{行|い}きましたが、{大阪|おおさか}には{行|い}きませんでした","に + は = には"],["Today's a bit… (soft no)","{今日|きょう}はちょっと…","は hints 'another day is fine'"]],
 mc:[["{肉|にく}＿＿{食|た}べませんが、{魚|さかな}は{食|た}べます","I don't eat meat, but I eat fish.",["は","を","が"],0,"Contrast with {魚|さかな}は → は"],["{京都|きょうと}＿＿{行|い}きました","I went to Kyoto (but not elsewhere).",["には","をは","にが"],0,"に + は = には"],["ひらがな＿＿{読|よ}めますが、{漢字|かんじ}は{読|よ}めません","I can read hiragana, but not kanji.",["は","を","で"],0,"Two things contrasted → は … は"],["{少|すこ}し＿＿{分|わ}かります","I understand a little (not much).",["は","が","を"],0,"は hints 'only that much'"],["{今日|きょう}＿＿ちょっと…","Today's a bit… (soft no)",["は","が","を"],0,"Contrast: today no, another day maybe"],["{車|くるま}＿＿ありませんが、{自転車|じてんしゃ}はあります","I don't have a car, but I have a bike.",["は","が","を"],0,"が → は when contrasting"]]},
{id:"naide",title:"Please don't: 〜ないでください",pattern:"ない-form + でください",
 how:["ない-form + でください: {触|さわ}らないでください","Group 1: -u → -a + ないで: {撮|と}る → {撮|と}らないで","Group 2: drop る + ないで: {食|た}べないで","Irregular: しないで, {来|こ}ないで"],
 use:"Common on signs: {写真|しゃしん}を{撮|と}らないでください. Casual: {気|き}にしないで (don't worry about it). For food, locals say 〜{抜|ぬ}きで / なしで instead.",
 ex:[["ここで{写真|しゃしん}を{撮|と}らないでください","Please don't take photos here."],["{気|き}にしないでください","Please don't worry about it."],["{忘|わす}れないでください","Please don't forget."]],
 dr:[["Please don't touch.","{触|さわ}らないでください","{触|さわ}る → {触|さわ}らない"],["Please don't worry.","{心配|しんぱい}しないでください","する → しない"],["Please don't forget.","{忘|わす}れないでください","{忘|わす}れる → {忘|わす}れない"]]},
{id:"maeato",title:"Before and after: 〜{前|まえ}に / 〜た{後|あと}で",pattern:"dictionary + {前|まえ}に · た-form + {後|あと}で",
 how:["Before: dictionary form + {前|まえ}に: {寝|ね}る{前|まえ}に","After: た-form + {後|あと}で: {食|た}べた{後|あと}で","Nouns: {食事|しょくじ}の{前|まえ}に, {仕事|しごと}の{後|あと}で","Also: て-form + から = after (and then): {食|た}べてから{行|い}きます"],
 use:"Trap: {前|まえ}に always takes the dictionary form, even about the past: {日本|にほん}に{来|く}る{前|まえ}に (before I came to Japan).",
 ex:[["{寝|ね}る{前|まえ}に{歯|は}を{磨|みが}きます","I brush my teeth before bed."],["{仕事|しごと}が{終|お}わった{後|あと}で、{飲|の}みに{行|い}きましょう","Let's go for a drink after work."],["{日本|にほん}に{来|く}る{前|まえ}に、{少|すこ}し{勉強|べんきょう}しました","I studied a bit before I came to Japan."]],
 dr:[["I read before I sleep.","{寝|ね}る{前|まえ}に{本|ほん}を{読|よ}みます","dictionary + {前|まえ}に"],["Let's go after eating.","{食|た}べた{後|あと}で、{行|い}きましょう","た + {後|あと}で"],["Before coming to Japan, I studied Japanese.","{日本|にほん}に{来|く}る{前|まえ}に、{日本語|にほんご}を{勉強|べんきょう}しました","Always dictionary form before {前|まえ}に"]]},
{id:"tara",title:"If / when: 〜たら",pattern:"た-form + ら · なかったら",
 how:["た-form + ら: {行|い}ったら, {食|た}べたら, したら","Not: ない → なかったら: {行|い}かなかったら","Adjectives and nouns: {安|やす}かったら, {暇|ひま}だったら, {雨|あめ}だったら","Means 'if' or 'when (once) ~ happens': {着|つ}いたら{連絡|れんらく}します"],
 use:"The most useful 'if' in conversation. 〜たらどうですか = why don't you ~? (ば, なら and と also mean 'if'; たら covers most daily cases.)",
 ex:[["{駅|えき}に{着|つ}いたら{電話|でんわ}します","I'll call when I get to the station."],["{雨|あめ}だったら、{家|いえ}にいます","If it rains, I'll stay home."],["{休|やす}んだらどうですか","Why don't you take a rest?"]],
 dr:[["I'll call you when I arrive.","{着|つ}いたら{電話|でんわ}します","{着|つ}く → {着|つ}いたら"],["If it's cheap, I'll buy it.","{安|やす}かったら{買|か}います","い → かったら"],["If it rains, let's not go.","{雨|あめ}だったら、やめましょう","noun + だったら"]]},
{id:"kanou",title:"Can do: {話|はな}せます / {食|た}べられます",pattern:"Group 1: -u → -e + ます · Group 2: る → られます · する → できます",
 how:["Group 1: last -u → -e + ます: {話|はな}す → {話|はな}せます, {行|い}く → {行|い}けます, {飲|の}む → {飲|の}めます","Group 2: る → られます: {食|た}べる → {食|た}べられます, {見|み}る → {見|み}られます","Irregular: する → できます, {来|く}る → {来|こ}られます","The object usually takes が: {日本語|にほんご}が{話|はな}せます","Also: dictionary + ことができます (more formal)"],
 use:"Speech often drops the ら: {食|た}べれる, {見|み}れる. Common, but write the ら version. Shops: カードで{払|はら}えますか (can I pay by card?).",
 ex:[["{日本語|にほんご}が{少|すこ}し{話|はな}せます","I can speak a little Japanese."],["{納豆|なっとう}は{食|た}べられません","I can't eat natto."],["ここでWi-Fiが{使|つか}えますか","Can I use Wi-Fi here?"]],
 dr:[["I can speak a little Japanese.","{日本語|にほんご}が{少|すこ}し{話|はな}せます","{話|はな}す → {話|はな}せる"],["I can't eat raw fish.","{生|なま}の{魚|さかな}が{食|た}べられません","{食|た}べる → {食|た}べられる"],["Can I pay by card?","カードで{払|はら}えますか","{払|はら}う → {払|はら}える"],["I can't swim.","{泳|およ}げません","{泳|およ}ぐ → {泳|およ}げる"],["Can you come tomorrow?","{明日|あした}{来|こ}られますか","{来|く}る → {来|こ}られる"]],
 mc:[["{漢字|かんじ}が{読|よ}＿＿","I can read kanji.",["めます","まれます","みます"],0,"Group 1: む → め + ます"],["{刺身|さしみ}は{食|た}べ＿＿","I can't eat sashimi.",["られません","させません","ません"],0,"Group 2: る → られる"],["{明日|あした}は{行|い}＿＿","I can go tomorrow.",["けます","かれます","きます"],0,"く → け + ます"],["{運転|うんてん}＿＿","I can drive.",["できます","されます","しれます"],0,"する → できる"],["{日本語|にほんご}＿＿{話|はな}せます","I can speak Japanese.",["が","で","に"],0,"Potential usually takes が"],["ここで{写真|しゃしん}が{撮|と}＿＿か","Can I take photos here?",["れます","られます","ります"],0,"{撮|と}る is Group 1: る → れ"]]},
{id:"ageru",title:"Giving and receiving: あげる / くれる / もらう",pattern:"I give: あげる · given to me: くれる · I get: もらう",
 how:["あげる: I (or anyone) give to others: {友達|ともだち}にプレゼントをあげました","くれる: someone gives to me / my side: {友達|ともだち}がプレゼントをくれました","もらう: I receive from someone (に or から): {友達|ともだち}にプレゼントをもらいました","With verbs: 〜てくれる (does it for me), 〜てもらう (I get someone to), 〜てあげる (I do it for someone)"],
 use:"〜てあげる can sound condescending to superiors. 〜てくれてありがとう = thanks for ~ing. Japanese marks favors everywhere, so these show up constantly in media.",
 ex:[["{母|はは}がこのかばんをくれました","My mom gave me this bag."],["{手伝|てつだ}ってくれてありがとう","Thanks for helping me."],["{友達|ともだち}に{日本語|にほんご}を{教|おし}えてもらいました","A friend taught me Japanese."]],
 dr:[["My friend gave me this.","{友達|ともだち}がこれをくれました","Others → me: くれる"],["I gave my friend chocolate.","{友達|ともだち}にチョコをあげました","Me → others: あげる"],["I got a present from my sister.","{姉|あね}にプレゼントをもらいました","Receive: もらう"],["Thanks for coming.","{来|き}てくれてありがとう","〜てくれて"]],
 mc:[["{友達|ともだち}が{私|わたし}にお{土産|みやげ}を＿＿","A friend gave me a souvenir.",["くれました","あげました","もらいました"],0,"Others → me: くれる"],["{私|わたし}は{妹|いもうと}に{本|ほん}を＿＿","I gave my sister a book.",["あげました","くれました","もらいました"],0,"Me → others: あげる"],["{先生|せんせい}＿＿{本|ほん}をもらいました","I got a book from my teacher.",["に","が","を"],0,"From whom: に (or から)"],["{手伝|てつだ}って＿＿ありがとう","Thanks for helping me.",["くれて","あげて","もらって"],0,"A favor to me: 〜てくれて"],["{駅員|えきいん}さんに{道|みち}を{教|おし}えて＿＿","I got a station worker to show me the way.",["もらいました","あげました","くれました"],0,"Got someone to: 〜てもらう"],["{彼|かれ}が{道|みち}を{教|おし}えて＿＿","He showed me the way (kindly).",["くれました","もらいました","あげました"],0,"He did it for me: 〜てくれる"]]}
);
/* ---------- speech levels: 丁寧語 (polite), 敬語 (honorific / humble), タメ口 (casual) ---------- */
G.push(
{id:"teinei",title:"Polite speech: {丁寧語|ていねいご}",pattern:"です / ます · お〜 / ご〜 · {丁寧|ていねい}な words",
 how:["Who you talk to sets the level: {目上|めうえ} (above you: boss, teacher, customer, elders) → {敬語|けいご} · same level but not close, or strangers → {丁寧語|ていねいご} · close friends, family, {目下|めした} (below you: kids, juniors) → casual","{丁寧語|ていねいご} is the safe default when unsure","Verbs: 〜ます / 〜ません / 〜ました / 〜ませんでした","Nouns and な-adjectives: です / じゃないです (more formal: ではありません) / でした","い-adjectives: just add です: {高|たか}いです, {高|たか}くないです, {高|たか}かったです","Prefix お / ご makes nouns polite: お{水|みず}, お{名前|なまえ}, ご{飯|はん}, ご{家族|かぞく} (お for Japanese words, ご for Chinese-reading words)","Polite swaps: いい → よろしい, ちょっと → {少々|しょうしょう}, こっち → こちら, どこ → どちら, {誰|だれ} → どなた"],
 use:"Use it with staff, strangers, coworkers and anyone older you don't know well. You can't go wrong with it as a traveler. Never put お/ご on your own things: お{名前|なまえ}は？ (yours) but {名前|なまえ}は〜です (mine).",
 vs:[["{行|い}く？","Going?","{目下|めした} / friends: casual"],["{行|い}きますか","Are you going?","Same level / strangers: {丁寧語|ていねいご}"],["いらっしゃいますか","Will you be going?","{目上|めうえ}: {敬語|けいご}"]],
 ex:[["すみません、トイレはどちらですか","Excuse me, where's the toilet?"],["お{名前|なまえ}は{何|なん}ですか","What's your name?"],["これでよろしいですか","Is this alright?"],["{少々|しょうしょう}お{待|ま}ちください","One moment, please. (staff)"]],
 dr:[["Where is the station? (polite)","{駅|えき}はどちらですか","どこ → どちら"],["It wasn't expensive.","{高|たか}くなかったです","い-adj + です"],["Is this OK? (polite)","これでよろしいですか","いい → よろしい"],["Please give me water.","お{水|みず}をお{願|ねが}いします","お + {水|みず}"],["I didn't go yesterday.","{昨日|きのう}は{行|い}きませんでした","ませんでした"]],
 mc:[["{明日|あした}{京都|きょうと}に{行|い}き＿＿","I'm going to Kyoto tomorrow.",["ます","る","た"],0,"Polite verb → ます"],["{昨日|きのう}は{寒|さむ}かった＿＿","It was cold yesterday.",["です","でした","ました"],0,"い-adj past: かったです (never かったでした)"],["すみません、{駅|えき}は＿＿ですか","Excuse me, where is the station?",["どちら","どっち","どこだ"],0,"Polite where → どちら"],["＿＿{名前|なまえ}を{教|おし}えてください","Please tell me your name.",["お","ご","を"],0,"お{名前|なまえ}"],["＿＿{家族|かぞく}はお{元気|げんき}ですか","Is your family well?",["ご","お","の"],0,"Chinese-reading word → ご"],["これで＿＿ですか","Is this alright? (polite)",["よろしい","いい","よい"],0,"いい → よろしい"],["{私|わたし}の＿＿はエマです","My name is Emma.",["{名前|なまえ}","お{名前|なまえ}","ご{名前|なまえ}"],0,"No お on your own things"]]},
{id:"keigo",title:"Honorific & humble: {敬語|けいご}",pattern:"{尊敬語|そんけいご}: raise them · {謙譲語|けんじょうご}: lower yourself",
 how:["For {目上|めうえ} people (boss, teacher, client, customer) and in service jobs","{尊敬語|そんけいご} (respectful) = what THEY do: お + stem + になります: お{待|ま}ちになります, お{帰|かえ}りになります","{謙譲語|けんじょうご} (humble) = what I do for them: お + stem + します: お{持|も}ちします, ご{案内|あんない}します","Requests: お + stem + ください: お{待|ま}ちください, ご{確認|かくにん}ください","Special verbs: {行|い}く/{来|く}る/いる → いらっしゃる (them) · {参|まい}る / おる (me)","{言|い}う → おっしゃる / {申|もう}す · {食|た}べる → {召|め}し{上|あ}がる / いただく · する → なさる / いたす · {見|み}る → ご{覧|らん}になる / {拝見|はいけん}する · {知|し}る → ご{存|ぞん}じ / {存|ぞん}じる","です → でございます (staff)"],
 use:"You mostly need to UNDERSTAND it: shops, hotels, trains and announcements all use it. To say yourself: いただきます, {申|もう}します (my name is…), お{願|ねが}いいたします, and {承知|しょうち}しました / かしこまりました (understood) at work. Never use {尊敬語|そんけいご} about yourself.",
 vs:[["{先生|せんせい}がいらっしゃいました","The teacher came.","{尊敬語|そんけいご}: raise them"],["{私|わたし}が{参|まい}ります","I will go.","{謙譲語|けんじょうご}: lower me"],["{何|なに}を{召|め}し{上|あ}がりますか","What will you have?","{尊敬語|そんけいご}: {食|た}べる"],["いただきます","I'll humbly receive (let's eat).","{謙譲語|けんじょうご}: もらう / {食|た}べる"]],
 ex:[["いらっしゃいませ。{何名様|なんめいさま}ですか","Welcome. How many people? (staff)"],["ポイントカードはお{持|も}ちですか","Do you have a point card? (staff)"],["スミスと{申|もう}します","My name is Smith."],["お{荷物|にもつ}、お{持|も}ちしましょうか","Shall I carry your bags?"],["かしこまりました。{少々|しょうしょう}お{待|ま}ちください","Certainly. One moment, please. (staff)"]],
 dr:[["My name is Smith. (humble)","スミスと{申|もう}します","{言|い}う → {申|もう}す"],["Please wait a moment. (staff)","{少々|しょうしょう}お{待|ま}ちください","お + stem + ください"],["Shall I carry it for you?","お{持|も}ちしましょうか","お + stem + する (humble)"],["Is the manager here? (respectful)","{店長|てんちょう}さんはいらっしゃいますか","いる → いらっしゃる"],["Understood. (formal)","かしこまりました","{分|わ}かりました → かしこまりました"],["May I have a look? (humble)","{拝見|はいけん}してもいいですか","{見|み}る → {拝見|はいけん}する"]],
 mc:[["{山田|やまだ}と＿＿","My name is Yamada.",["{申|もう}します","おっしゃいます","{言|い}います"],0,"Your own name → humble {申|もう}す"],["{社長|しゃちょう}は{今|いま}、{会議室|かいぎしつ}に＿＿","The president is in the meeting room now.",["いらっしゃいます","おります","います"],0,"Raising someone else → いらっしゃる"],["{私|わたし}は{明日|あした}も{会社|かいしゃ}に＿＿","I'll be at the office tomorrow too.",["おります","いらっしゃいます","おいでになります"],0,"Yourself → humble おる"],["{先生|せんせい}が＿＿ことは{正|ただ}しいです","What the teacher says is right.",["おっしゃる","{申|もう}す","{申|もう}し{上|あ}げる"],0,"Teacher's action → おっしゃる"],["お{荷物|にもつ}を＿＿します","I'll carry your bags.",["お{持|も}ち","お{持|も}ちになり","{持|も}って"],0,"Humble: お + stem + します"],["{何|なに}を＿＿か","What would you like to eat? (to a guest)",["{召|め}し{上|あ}がります","いただきます","{食|た}べさせます"],0,"Guest eats → {召|め}し{上|あ}がる"],["こちらでお＿＿ください","Please wait here.",["{待|ま}ち","{待|ま}って","{待|ま}つ"],0,"お + stem + ください"]]},
{id:"casual",title:"Casual speech: タメ{口|ぐち}",pattern:"plain forms · drop だ / particles · よ / ね / じゃん",
 how:["For close friends, family, and {目下|めした} people (kids, juniors, {後輩|こうはい}). Your {先輩|せんぱい} may talk casually to you; answer politely until they tell you not to","Use plain forms instead of ます: {行|い}きます → {行|い}く, {食|た}べませんでした → {食|た}べなかった","Drop だ in questions: {本当|ほんとう}？ (not {本当|ほんとう}だ？). Women and soft speakers often drop it in statements too: きれい！","Questions: rising tone, no か: {行|い}く？ · Softer: {行|い}くの？","Drop は, が, を when it's clear: これ{好|す}き？, ご{飯|はん}{食|た}べた？","Shortcuts: 〜ている → 〜てる, 〜てしまう → 〜ちゃう, じゃない → じゃん, ではない → じゃない","Yes / no: うん / ううん (not はい / いいえ)"],
 use:"For friends, family, kids and people younger than you, or once someone switches to it with you. Using it too early with strangers or staff sounds rude. Anime is mostly casual, so this is what you'll hear most.",
 vs:[["{何|なに}をしていますか","What are you doing?","Polite"],["{何|なに}してる？","Whatcha doing?","Casual: を dropped, ている → てる"],["{食|た}べてしまいました","I (accidentally) ate it.","Polite"],["{食|た}べちゃった","Oops, I ate it.","Casual: てしまう → ちゃう"]],
 ex:[["{明日|あした}{暇|ひま}？","Free tomorrow?"],["うん、{行|い}く{行|い}く！","Yeah, I'm in!"],["これ、めっちゃおいしいじゃん","This is super tasty!"],["{今|いま}{何|なに}してる？","What are you doing now?"],["ごめん、{忘|わす}れちゃった","Sorry, I forgot."]],
 dr:[["Casual: Did you eat?","ご{飯|はん}{食|た}べた？","{食|た}べましたか → {食|た}べた？"],["Casual: What are you doing?","{何|なに}してる？","〜ている → 〜てる"],["Casual: Is that true?","{本当|ほんとう}？","No だ in questions"],["Casual: I forgot (oops).","{忘|わす}れちゃった","〜てしまった → 〜ちゃった"],["Casual: Yeah, I'm going.","うん、{行|い}く","はい → うん"],["Casual: Isn't it cute?","かわいいじゃん","じゃない → じゃん"]],
 mc:[["{明日|あした}、{映画|えいが}{見|み}に＿＿？","Want to go see a movie tomorrow? (casual)",["{行|い}く","{行|い}きます","{行|い}くか"],0,"Casual question: plain form + rising tone"],["A: お{腹|なか}すいた？　B: ＿＿、すいた","A: Hungry? B: Yeah, I am.",["うん","はい","ええ"],0,"Casual yes → うん"],["{今|いま}、{何|なに}し＿＿？","What are you doing right now?",["てる","ている","ていますか"],0,"〜ている → 〜てる in speech"],["ケーキ、{全部|ぜんぶ}{食|た}べ＿＿","I ate the whole cake (oops).",["ちゃった","ちゃう","てしまいました"],0,"〜てしまった → 〜ちゃった"],["それ、かわいい＿＿！","That's cute, isn't it!",["じゃん","です","だか"],0,"Casual 'isn't it' → じゃん"],["え、{本当|ほんとう}＿＿","Huh, really?",["？","だ？","ですか"],0,"Casual questions drop だ"],["{昨日|きのう}は{行|い}か＿＿","I didn't go yesterday.",["なかった","ないでした","ませんだった"],0,"Plain past negative: なかった"]]}
);
/* teaching order: foundations first; anything not listed keeps its place at the end */
{const ord=["wa","adj","aru","nide","mono","masu","te","tai","request","waga","body","suki","temoii","naide","teiru","plain","teinei","casual","hikaku","naru","yone","wacon","maeato","takoto","tari","tara","kanou","ageru","keigo"];
 const at=g=>{const i=ord.indexOf(g.id);return i<0?ord.length:i};const cur=G.slice();G.sort((a,b)=>at(a)-at(b)||cur.indexOf(a)-cur.indexOf(b))}
/* JLPT level for each lesson. There is no official JLPT grammar list since 2010; these follow common study lists. */
const LV={teinei:5,casual:5,keigo:4,wa:5,adj:5,aru:5,nide:5,mono:5,waga:5,body:5,suki:5,hikaku:5,naru:5,yone:5,naide:5,maeato:5,wacon:4,tara:4,kanou:4,ageru:4,masu:5,te:5,tai:5,request:5,temoii:4,teiru:5,plain:5,takoto:4,tari:4,hougaii:4,ndesu:4,mashou:5,masenka:5,omou:4,nakya:4,sugiru:4,temiru:4,node:4,nagara:4,tsumori:4,sou:4,kiita:4,kotoni:3,bakari:3,wakeniwa:3,uchini:3,zuniwa:2,wakeganai:2,nimokaka:2,zaru:1,beku:1,nari:1};

/* drills become review items */
G.forEach(g=>g.dr.forEach((d,i)=>{const id="g-"+g.id+"-"+i;ITEM[id]={id,tag:"grammar",lvl:0,jp:d[1],en:d[0],cas:"",note:"Hint: "+plain(d[2]),gp:plain(g.title),gid:g.id}}));
const tagLabel=it=>it.tag==="vocab"?"Tango · "+VLIST[it.v.list].name:it.tag==="grammar"||it.tag==="jlpt"?(it.tag==="grammar"?"Grammar · ":"")+it.gp:TAGS[it.tag];
const isPhrase=id=>ITEM[id]&&ITEM[id].tag!=="grammar"&&ITEM[id].tag!=="jlpt";

/* ---------- daily plan: Today suggests one lesson of each kind; any lesson can be done any time ---------- */
const PL_N=10;
const PCH={};
function pChunks(t){if(PCH[t])return PCH[t];const ids=ORDER.filter(id=>ITEM[id].tag===t),o=[];for(let i=0;i<ids.length;i+=PL_N)o.push(ids.slice(i,i+PL_N));return PCH[t]=o}
const pDone=(t,i)=>{const c=pChunks(t)[i];return !!c&&c.every(id=>S.items[id])};
const pStarted=(t,i)=>{const c=pChunks(t)[i];return !!c&&c.some(id=>S.items[id])};
function lToday(){if(!S.lDone||S.lDone.date!==ymd())S.lDone={date:ymd(),keys:[]};return S.lDone.keys}
function logLesson(k){const a=lToday();if(!a.includes(k))a.push(k);save()}
const loggedToday=k=>lToday().includes(k);
function plan(){
 if(S.plan&&S.plan.date===ymd())return S.plan;
 const old=S.plan||{},P={date:ymd(),p:{}};
 let gi;
 if(old.g){const i=G.findIndex(g=>g.id===old.g);gi=S.gDone.includes(old.g)?G.findIndex(g=>!S.gDone.includes(g.id)):i}
 else if(S.gDate===ymd()&&S.gToday)gi=G.findIndex(g=>g.id===S.gToday);
 else gi=G.findIndex(g=>!S.gDone.includes(g.id));
 P.g=G[gi]?G[gi].id:null;
 const since=S.cLast?Math.round((new Date(ymd())-new Date(S.cLast))/DAY):99;
 if(old.c&&!S.cDone.includes(old.c))P.c=old.c;
 else if(since>=3){const ci=old.c?C.findIndex(c=>c.id===old.c)+1:C.findIndex(c=>!S.cDone.includes(c.id));P.c=C[ci]?C[ci].id:null}
 else P.c=null;
 S.plan=P;save();return P;
}
/* today's phrase lesson for a theme: moves on one lesson a day once the last one is done; if you already did it ahead, it's today's review */
function planP(t){
 const P=plan();if(P.p[t]!=null)return P.p[t];
 S.pPtr=S.pPtr||{};const n=pChunks(t).length;let i=S.pPtr[t];
 if(i==null){i=pChunks(t).findIndex((c,j)=>!pDone(t,j));if(i<0)i=0}
 else if(pDone(t,i)&&i+1<n)i++;
 P.p[t]=i;S.pPtr[t]=i;save();return i;
}
function grammarToday(){const id=plan().g;return id?G.find(g=>g.id===id):null}
const grammarDoneToday=()=>{const id=plan().g;return !!id&&loggedToday("g:"+id)};
const grammarIsReview=()=>{const id=plan().g;return !!id&&S.gDone.includes(id)&&!loggedToday("g:"+id)};
function cultureToday(){const id=plan().c;return id?C.find(c=>c.id===id):null}
function cultureDue(){const c=cultureToday();return c&&!loggedToday("c:"+c.id)?c:null}
let curLesson=null;
function startPhraseLesson(t,i){
 const ids=pChunks(t)[i];if(!ids)return;
 show("today");phase="session";curLesson="p:"+t+":"+i;
 const fresh=ids.filter(id=>!S.items[id]);
 if(fresh.length){Q=[];fresh.forEach(id=>Q.push({id,kind:"intro"}))}
 else Q=shuffle(ids.map(id=>({id,kind:"rev"})));
 qTotal=Q.length;next();
}
/* ---------- verb engine: builds every conjugation, table and quiz question ---------- */
const I_ROW={う:"い",く:"き",ぐ:"ぎ",す:"し",つ:"ち",ぬ:"に",ぶ:"び",む:"み",る:"り"};
const A_ROW={う:"わ",く:"か",ぐ:"が",す:"さ",つ:"た",ぬ:"な",ぶ:"ば",む:"ま",る:"ら"};
const TE={う:"って",つ:"って",る:"って",む:"んで",ぶ:"んで",ぬ:"んで",く:"いて",ぐ:"いで",す:"して"};
/* id, kanji, reading, kana before ending, ending, group (1 u-verb, 2 ru-verb, 3 irregular), meaning, object for sentences, special */
const V=[
 ["kau","買","か","","う",1,"buy","お{土産|みやげ}を"],["au","会","あ","","う",1,"meet","{友達|ともだち}に"],
 ["matsu","待","ま","","つ",1,"wait","{駅|えき}で"],["motsu","持","も","","つ",1,"hold, carry","{荷物|にもつ}を"],
 ["noru","乗","の","","る",1,"ride","{電車|でんしゃ}に"],["toru","撮","と","","る",1,"take (a photo)","{写真|しゃしん}を"],
 ["nomu","飲","の","","む",1,"drink","お{茶|ちゃ}を"],["yomu","読","よ","","む",1,"read","{本|ほん}を"],
 ["asobu","遊","あそ","","ぶ",1,"hang out","{友達|ともだち}と"],["yobu","呼","よ","","ぶ",1,"call","タクシーを"],
 ["kaku","書","か","","く",1,"write","{名前|なまえ}を"],["kiku","聞","き","","く",1,"listen, ask","{音楽|おんがく}を"],["aruku","歩","ある","","く",1,"walk","{駅|えき}まで"],
 ["oyogu","泳","およ","","ぐ",1,"swim","{海|うみ}で"],["isogu","急","いそ","","ぐ",1,"hurry","{少|すこ}し"],
 ["hanasu","話","はな","","す",1,"speak","{日本語|にほんご}で"],["kasu","貸","か","","す",1,"lend","ペンを"],
 ["iku","行","い","","く",1,"go","{京都|きょうと}に","iku"],["kaeru","帰","かえ","","る",1,"go home","{家|いえ}に","kaeru"],
 ["taberu","食","た","べ","る",2,"eat","ラーメンを"],["miru","見","み","","る",2,"see, watch","{映画|えいが}を"],
 ["okiru","起","お","き","る",2,"wake up","{七時|しちじ}に"],["neru","寝","ね","","る",2,"sleep","{早|はや}く"],["kiru","着","き","","る",2,"wear","{着物|きもの}を"],
 ["suru","","","","",3,"do","{勉強|べんきょう}を"],["kuru","来","","","",3,"come","{日本|にほん}に"]
].map(a=>({id:a[0],k:a[1],r:a[2],t:a[3],e:a[4],g:a[5],en:a[6],o:a[7],sp:a[8]||""}));
const VB=Object.fromEntries(V.map(v=>[v.id,v]));
function vform(v,base){
 if(v.id==="suru")return{dict:"する",stem:"し",astem:"し",zstem:"せ",te:"して",ta:"した"}[base];
 if(v.id==="kuru")return{dict:"{来|く}る",stem:"{来|き}",astem:"{来|こ}",zstem:"{来|こ}",te:"{来|き}て",ta:"{来|き}た"}[base];
 if(base==="zstem")base="astem";
 const h=(v.k?"{"+v.k+"|"+v.r+"}":"")+v.t;
 if(v.g===2)return h+{dict:"る",stem:"",astem:"",te:"て",ta:"た"}[base];
 if(base==="dict")return h+v.e;
 if(base==="stem")return h+I_ROW[v.e];
 if(base==="astem")return h+A_ROW[v.e];
 const te=v.sp==="iku"?"って":TE[v.e];
 return h+(base==="te"?te:te.replace(/て$/,"た").replace(/で$/,"だ"));
}
/* columns per lesson: [label, base form, ending added] */
const COLS={
 masu:[["ます","stem","ます"],["ません","stem","ません"],["ました","stem","ました"]],
 te:[["て-form","te",""]],
 tai:[["〜たいです","stem","たいです"],["〜たくないです","stem","たくないです"]],
 request:[["〜てください","te","ください"],["〜てもらえますか","te","もらえますか"]],
 temoii:[["〜てもいいですか","te","もいいですか"]],
 teiru:[["〜ています","te","います"]],
 plain:[["ない (not)","astem","ない"],["た (did)","ta",""],["なかった (didn't)","astem","なかった"]],
 takoto:[["〜たことがあります","ta","ことがあります"]],
 tari:[["〜たり","ta","り"]],
 hougaii:[["〜たほうがいいです","ta","ほうがいいです"],["〜ないほうがいいです","astem","ないほうがいいです"]],
 ndesu:[["〜んです","dict","んです"],["〜たんです","ta","んです"]],
 mashou:[["〜ましょう","stem","ましょう"],["〜ましょうか","stem","ましょうか"]],
 masenka:[["〜ませんか","stem","ませんか"]],
 omou:[["〜と思います","dict","と{思|おも}います"],["〜ないと思います","astem","ないと{思|おも}います"]],
 nakya:[["〜ないといけません","astem","ないといけません"],["〜なきゃ","astem","なきゃ"]],
 sugiru:[["〜すぎました","stem","すぎました"]],
 temiru:[["〜てみます","te","みます"],["〜てみたいです","te","みたいです"]],
 node:[["〜ので","dict","ので"],["〜たので","ta","ので"]],
 nagara:[["〜ながら","stem","ながら"]],
 tsumori:[["〜つもりです","dict","つもりです"],["〜ないつもりです","astem","ないつもりです"]],
 sou:[["〜そうです","stem","そうです"]]
};
Object.assign(COLS,{
 kotoni:[["〜ことにしています","dict","ことにしています"],["〜ないことにしています","astem","ないことにしています"]],
 bakari:[["〜てばかりいます","te","ばかりいます"]],
 wakeniwa:[["〜わけにはいきません","dict","わけにはいきません"],["〜ないわけにはいきません","astem","ないわけにはいきません"]],
 uchini:[["〜ないうちに","astem","ないうちに"],["〜ているうちに","te","いるうちに"]],
 zuniwa:[["〜ずにはいられません","zstem","ずにはいられません"]],
 wakeganai:[["〜わけがありません","dict","わけがありません"],["〜ないわけがありません","astem","ないわけがありません"]],
 nimokaka:[["〜にもかかわらず","dict","にもかかわらず"],["〜たにもかかわらず","ta","にもかかわらず"]],
 zaru:[["〜ざるを得ません","zstem","ざるを{得|え}ません"]],
 beku:[["〜べく","dict","べく"]],
 nari:[["〜なり","dict","なり"]]
});
Object.assign(COLS,{
 naide:[["〜ないでください","astem","ないでください"]],
 maeato:[["〜{前|まえ}に","dict","{前|まえ}に"],["〜た{後|あと}で","ta","{後|あと}で"]],
 tara:[["〜たら","ta","ら"],["〜なかったら","astem","なかったら"]]
});
const answer=(v,c)=>vform(v,c[1])+c[2];
const TECAT={tte:["う・つ・る → って","{買|か}う → {買|か}って · {待|ま}つ → {待|ま}って · {乗|の}る → {乗|の}って"],nde:["む・ぶ・ぬ → んで","{飲|の}む → {飲|の}んで · {遊|あそ}ぶ → {遊|あそ}んで"],ite:["く → いて","{書|か}く → {書|か}いて"],ide:["ぐ → いで","{泳|およ}ぐ → {泳|およ}いで"],shite:["す → して","{話|はな}す → {話|はな}して"],ru:["る-verbs (Group 2): drop る","{食|た}べる → {食|た}べて"],irr:["Irregular","する → して · {来|く}る → {来|き}て"],exc:["Exceptions","{行|い}く → {行|い}って, not {行|い}いて · {帰|かえ}る looks like a る-verb but is Group 1 → {帰|かえ}って"]};
const GCAT={g1:["Group 1 (u-verbs): change the last sound","ます/たい use the い-row: {飲|の}む → {飲|の}み · ない uses the あ-row: {飲|の}む → {飲|の}ま (う → わ: {買|か}わない)"],ru:["Group 2 (る-verbs): drop る","{食|た}べる → {食|た}べ · {見|み}る → {見|み}"],irr:["Irregular","する → し (but せず, せざる) · {来|く}る → {来|き}ます but {来|こ}ない"],exc:["Looks like Group 2, but isn't","{帰|かえ}る is Group 1: {帰|かえ}ります, {帰|かえ}らない"]};
const TEPICK={tte:["kau","matsu","noru"],nde:["nomu","asobu"],ite:["kaku","kiku"],ide:["oyogu"],shite:["hanasu"],ru:["taberu","miru"],irr:["suru","kuru"],exc:["iku","kaeru"]};
const GPICK={g1:["kau","nomu","kaku","hanasu","matsu"],ru:["taberu","miru"],irr:["suru","kuru"],exc:["kaeru"]};
const isTeBase=c=>c[1]==="te"||c[1]==="ta";
const usesTe=g=>COLS[g.id].some(isTeBase);
function vcat(v,te){if(v.g===3)return"irr";if(v.g===2)return"ru";if(te)return v.sp?"exc":{う:"tte",つ:"tte",る:"tte",む:"nde",ぶ:"nde",ぬ:"nde",く:"ite",ぐ:"ide",す:"shite"}[v.e];return v.sp==="kaeru"?"exc":"g1"}
function hintFor(v,c){const te=isTeBase(c),t=te?TECAT:GCAT,k=vcat(v,te);return t[k][0]+": "+t[k][1]}
function wrongs(v,c){
 const ok=norm(kana(answer(v,c))),fakes=[];
 if(v.g===3){const base={...v,id:"x",sp:"",k:v.k,r:v.id==="kuru"?"く":"",t:v.id==="suru"?"す":""};fakes.push({...base,g:1,e:"る"},{...base,g:2})}
 else{["う","む","く","ぐ","す"].forEach(e=>fakes.push({...v,id:"x",e,g:1,sp:""}));fakes.push({...v,id:"x",g:2,sp:""});if(v.g===2)fakes.push({...v,id:"x",g:1,e:"る"})}
 const out=[];for(const f of fakes){const a=answer(f,c),n=norm(kana(a));if(n!==ok&&!out.some(o=>norm(kana(o))===n))out.push(a)}
 return shuffle(out).slice(0,3);
}
function registerConj(id){
 if(ITEM[id])return;const m=/^c-([a-z]+)-([a-z]+)-(\d+)$/.exec(id);if(!m)return;
 const g=G.find(x=>x.id===m[1]),v=VB[m[2]],c=COLS[m[1]]&&COLS[m[1]][+m[3]];if(!g||!v||!c)return;
 ITEM[id]={id,tag:"grammar",lvl:0,jp:answer(v,c),en:vform(v,"dict")+" ("+v.en+") → "+c[0],cas:"",note:"Rule: "+hintFor(v,c),gp:plain(g.title),gid:g.id,conj:true};
}
Object.keys(S.items).forEach(registerConj);
/* ---------- JLPT-style mini mocks: original questions in the official question formats ---------- */
const JINS={
 read:["＿＿の ことばの 読み方として 最もよいものを えらんで ください。","How is the underlined word read?"],
 write:["＿＿の ことばを 漢字で 書くとき、最もよいものを えらんで ください。","Which kanji spelling is right?"],
 ctx:["（　）に 入れるのに 最もよいものを えらんで ください。","Choose the best word for the blank."],
 para:["＿＿の 文と だいたい 同じ 意味の 文を えらんで ください。","Choose the closest meaning."],
 gram:["（　）に 入れるのに 最もよいものを えらんで ください。","Choose the best grammar for the blank."],
 order:["★に 入る 最もよいものを えらんで ください。","Put the pieces in order. Which one goes in ★?"],
 passage:["つぎの 文章を 読んで、しつもんに 答えて ください。","Read the passage and answer."]
};
/* each: k type, s sentence ([[ ]] = underlined), o options, a correct index, ex explanation, p passage */
const J={
5:[
 {k:"read",s:"あしたは [[雨]]が ふります。",o:["あめ","ゆき","かぜ","くも"],a:0,ex:"雨 = あめ (rain)."},
 {k:"read",s:"この 本は [[三百円]]です。",o:["さんびゃくえん","さんひゃくえん","さんぴゃくえん","さんばくえん"],a:0,ex:"三百 is さんびゃく: 3 × 100 changes ひゃく to びゃく."},
 {k:"write",s:"まいにち [[がっこう]]に いきます。",o:["学校","字校","学交","学枚"],a:0,ex:"学校 (がっこう) = school."},
 {k:"ctx",s:"わたしは まいあさ コーヒーを（　）。",o:["のみます","たべます","ききます","よみます"],a:0,ex:"You drink (のみます) coffee."},
 {k:"gram",s:"きのう デパート（　）くつを かいました。",o:["で","に","を","が"],a:0,ex:"で marks where an action happens."},
 {k:"gram",s:"この りんごは（　）おいしいです。",o:["とても","あまり","ぜんぜん","もう"],a:0,ex:"あまり and ぜんぜん need a negative verb; とても fits a positive."},
 {k:"order",s:"つくえの ＿＿ ＿＿ ★ ＿＿ あります。",o:["ほん","うえ","が","に"],a:0,ex:"つくえの うえ に ほん が あります。(There's a book on the desk.)"},
 {k:"passage",p:"わたしは まいしゅう どようびに プールへ いきます。にちようびは うちで べんきょうします。",s:"この 人は にちようびに なにを しますか。",o:["うちで べんきょうします","プールへ いきます","かいものを します","えいがを みます"],a:0,ex:"にちようびは うちで べんきょうします。"}
],
4:[
 {k:"read",s:"駅まで [[歩いて]] 十分 かかります。",o:["あるいて","はしって","あいて","あゆいて"],a:0,ex:"歩く = あるく (walk)."},
 {k:"read",s:"来週 [[旅行]]に 行きます。",o:["りょこう","りょうこう","りよこう","りょっこう"],a:0,ex:"旅行 = りょこう (trip)."},
 {k:"write",s:"ホテルに [[にもつ]]を あずけました。",o:["荷物","何物","荷者","貨物"],a:0,ex:"荷物 = にもつ (luggage). 貨物 is かもつ (freight)."},
 {k:"ctx",s:"道が わからなかったので、交番で（　）。",o:["たずねました","こたえました","おしえました","わすれました"],a:0,ex:"たずねる = to ask (for directions)."},
 {k:"gram",s:"雨が（　）そうですね。かさを 持って いきましょう。",o:["ふり","ふる","ふって","ふった"],a:0,ex:"Looks like (そう) attaches to the ます-stem: 降りそう."},
 {k:"gram",s:"日本に 来てから、まだ すしを 食べた（　）が ありません。",o:["こと","もの","ところ","ため"],a:0,ex:"〜たことがない = have never done."},
 {k:"order",s:"この かばんは ＿＿ ＿＿ ★ ＿＿ です。",o:["もらった","母","に","もの"],a:0,ex:"この かばんは 母 に もらった もの です。(This bag is one I got from my mother.)"},
 {k:"passage",p:"〔店の 入り口の はり紙〕本日は 午後3時まで 営業します。明日は 休みです。",s:"この 店は 今日 何時まで 開いて いますか。",o:["午後3時まで","午後5時まで","明日の 朝まで","今日は 休み"],a:0,ex:"本日 (today) … 午後3時まで 営業します。"}
],
3:[
 {k:"read",s:"会議の 資料を [[準備]]して おきます。",o:["じゅんび","じゅんぴ","しゅんび","じゅうび"],a:0,ex:"準備 = じゅんび (preparation)."},
 {k:"read",s:"電車が 遅れた [[原因]]は 事故だった。",o:["げんいん","げいいん","げんにん","がんいん"],a:0,ex:"原因 = げんいん (cause)."},
 {k:"ctx",s:"彼は 約束の 時間に なっても、（　）来なかった。",o:["とうとう","ようやく","さっそく","すっかり"],a:0,ex:"とうとう〜なかった = in the end, never (came)."},
 {k:"para",s:"この 町は [[にぎやかだ]]。",o:["人が 多くて 活気が ある","静かで 落ち着いて いる","古い 建物が 多い","交通が 便利だ"],a:0,ex:"にぎやか = lively, bustling."},
 {k:"gram",s:"明日は 早く 起きなければ ならないので、今夜は 早く 寝る（　）。",o:["ことにする","ことになる","ようになる","ところだ"],a:0,ex:"ことにする = decide to do (your own choice)."},
 {k:"gram",s:"忙しい（　）、毎日 日本語を 勉強して いる。",o:["のに","ので","から","ために"],a:0,ex:"のに = even though."},
 {k:"order",s:"ダイエット中なので、甘い ものは ＿＿ ＿＿ ★ ＿＿ いる。",o:["ように","できるだけ","食べない","して"],a:0,ex:"甘い ものは できるだけ 食べない ように して いる。"},
 {k:"passage",p:"田中さんへ　明日の 会議は、会議室が 使えないため、3階の 小会議室に 変更に なりました。時間は 変わりません。資料は 各自 印刷して きて ください。山田",s:"田中さんは 明日、何を しなければ なりませんか。",o:["資料を 印刷して 持って いく","会議の 時間を 変える","会議室を 予約する","山田さんに 資料を 送る"],a:0,ex:"資料は 各自 印刷して きて ください。"}
],
2:[
 {k:"read",s:"この 地域は 人口が [[減少]]して いる。",o:["げんしょう","げんしょ","かんしょう","げんじょう"],a:0,ex:"減少 = げんしょう (decrease)."},
 {k:"read",s:"事故の [[影響]]で 電車が 遅れて いる。",o:["えいきょう","えいこう","けいきょう","えいきょ"],a:0,ex:"影響 = えいきょう (influence, effect)."},
 {k:"ctx",s:"新しい 制度が 導入されて、手続きが（　）簡単に なった。",o:["大幅に","大げさに","大ざっぱに","大胆に"],a:0,ex:"大幅に = greatly, substantially."},
 {k:"para",s:"彼の 説明は [[あいまいだった]]。",o:["はっきり しなかった","長すぎた","まちがって いた","わかりやすかった"],a:0,ex:"あいまい = vague, unclear."},
 {k:"gram",s:"この 店は 味（　）、値段も 手ごろなので 人気が ある。",o:["はもちろん","にかかわらず","に反して","どころか"],a:0,ex:"AはもちろんBも = not only A but also B."},
 {k:"gram",s:"あれだけ 練習したのだから、合格できない（　）。",o:["わけがない","わけではない","わけだ","わけにはいかない"],a:0,ex:"〜わけがない = there's no way that…"},
 {k:"order",s:"彼女は 忙しい ＿＿ ＿＿ ★ ＿＿ 手伝って くれた。",o:["引っ越し","にもかかわらず","私の","を"],a:0,ex:"忙しい にもかかわらず 私の 引っ越し を 手伝って くれた。"},
 {k:"passage",p:"在宅勤務が 広がり、通勤時間が なくなった ことを 喜ぶ 人は 多い。一方で、仕事と 私生活の 境目が あいまいに なり、かえって 長く 働いて しまう という 声も ある。",s:"筆者に よると、在宅勤務の 問題点は 何か。",o:["仕事と 生活の 区別が つきにくく なる こと","通勤に 時間が かかる こと","給料が 減る こと","同僚と 話せなく なる こと"],a:0,ex:"仕事と 私生活の 境目が あいまいに なり…長く 働いて しまう。"}
],
1:[
 {k:"read",s:"彼の 提案は [[斬新]]だった。",o:["ざんしん","せんしん","ざんじん","さんしん"],a:0,ex:"斬新 = ざんしん (novel, original)."},
 {k:"read",s:"両国の 関係は [[依然]]として 緊張して いる。",o:["いぜん","えぜん","いねん","いせん"],a:0,ex:"依然として = いぜんとして (still, as before)."},
 {k:"ctx",s:"長年の 努力が（　）、ついに 研究が 認められた。",o:["実を結び","手を焼き","目を通し","腕を磨き"],a:0,ex:"実を結ぶ = to bear fruit, pay off."},
 {k:"para",s:"その 件は [[一応]] 確認して おいた。",o:["ひとまず","念入りに","ようやく","改めて"],a:0,ex:"一応 ≈ ひとまず (for now, tentatively)."},
 {k:"gram",s:"上司に 頼まれた 以上、引き受け（　）。",o:["ざるを得ない","かねない","ずにはおかない","んばかりだ"],a:0,ex:"〜ざるを得ない = have no choice but to."},
 {k:"gram",s:"彼は 部屋に 入る（　）、窓を 開けた。",o:["なり","べく","ものの","とはいえ"],a:0,ex:"〜なり = the moment…"},
 {k:"order",s:"新製品の 開発 ＿＿ ＿＿ ★ ＿＿ 調査を 行った。",o:["市場","に","先立ち","の"],a:0,ex:"新製品の 開発 に 先立ち 市場 の 調査を 行った。(Before developing the product, we surveyed the market.)"},
 {k:"passage",p:"言葉は、使う 人が いて 初めて 生きる。辞書に 載って いる 意味は、いわば 言葉の 標本に すぎない。",s:"筆者は 辞書の 意味を どのように 考えて いるか。",o:["実際の 使用から 離れた、言葉の 一部の 姿に すぎない","言葉の 正しい 意味の すべてで ある","使う 人に よって 変えては いけない","標本として 最も 価値が ある"],a:0,ex:"辞書の 意味は 言葉の 標本に すぎない = just a specimen, not the living language."}
]};
const LVNAME={5:"Beginner",4:"Upper beginner",3:"Intermediate",2:"Upper intermediate",1:"Advanced"};
function registerJ(id){if(ITEM[id])return;const m=/^j-(\d)-(\d+)$/.exec(id);if(!m||!J[m[1]]||!J[m[1]][+m[2]])return;const q=J[m[1]][+m[2]];ITEM[id]={id,tag:"jlpt",lvl:0,jp:q.o[q.a],en:q.s.replace(/\[\[|\]\]/g,""),cas:"",note:q.ex,gp:"JLPT N"+m[1],mcq:{lv:+m[1],i:+m[2]}}}
Object.keys(S.items).forEach(registerJ);

/* ---------- word types + kanji stroke order ---------- */
const POS={n:["noun","名詞","n"],vn:["noun · する verb","名詞・する動詞","n"],v1:["verb · Group 1 (う-verb)","動詞・五段","v"],v2:["verb · Group 2 (る-verb)","動詞・一段","v"],vs:["verb · irregular (する)","動詞・サ変","v"],vk:["verb · irregular (来る)","動詞・カ変","v"],ai:["い-adjective","い形容詞","a"],ana:["な-adjective","な形容詞","a"],adv:["adverb","副詞","o"],pre:["pre-noun (this/that…)","連体詞","o"],conj:["conjunction","接続詞","o"],int:["expression","感動詞","o"],pron:["pronoun","代名詞","n"],num:["number","数詞","n"],nc:["number + counter","数詞＋助数詞","n"],ctr:["counter","助数詞","n"]};
const posHTML=c=>{const x=POS[c];return x?`<span class="pos ${x[2]}">${esc(x[0])} <span lang="ja">${esc(x[1])}</span></span>`:""};
const wRuby=(w,r)=>/[一-鿿]/.test(w)?`<ruby tabindex="0">${esc(w)}<rt>${esc(r)}</rt></ruby>`:esc(w);
function wbHTML(key){
 const ws=WB[key];if(!ws||!ws.length)return"";
 return `<div class="wb"><span class="wbl">Words</span>${ws.map(w=>{const [surf,base,rd,c]=w.length===4?w:[w[0],w[0],w[1],w[2]];return `<span class="wbw" lang="ja">${surf!==base?`<span class="as">${esc(surf)} →</span> `:""}<span class="w">${wRuby(base,rd)}</span> ${posHTML(c)}</span>`}).join("")}</div>`;
}
function lexOf(w){if(LEX[w])return[w,...LEX[w]];const k=Object.keys(LEX).filter(x=>x.includes(w)).sort((a,b)=>a.length-b.length)[0];return k?[k,...LEX[k]]:null}
function kanjiRow(...texts){
 const ks=[...new Set(texts.map(plain).join("").match(/[一-鿿]/g)||[])];if(!ks.length)return"";
 return `<div class="kwrap"><div class="krow"><span class="mute small">How to write:</span>${ks.map(c=>`<button class="kb" data-kw="${esc(c)}" aria-pressed="false" aria-label="Show how to write ${esc(c)}">${esc(c)}</button>`).join("")}</div><div class="kwbox"></div></div>`;
}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-kw]");if(!b)return;const w=b.closest(".kwrap");const open=b.getAttribute("aria-pressed")==="true";
 w.querySelectorAll("[data-kw]").forEach(x=>x.setAttribute("aria-pressed",String(!open&&x===b)));const box=w.querySelector(".kwbox");if(open){closeWriter(box);return}writer(b.dataset.kw,box)});
function qHTML(q){return `<p class="jins">${esc(JINS[q.k][0])}<br><span class="mute small">${esc(JINS[q.k][1])}</span></p>${q.p?`<div class="passage">${esc(q.p)}</div>`:""}<p class="jq">${esc(q.s).replace(/\[\[(.+?)\]\]/g,"<u>$1</u>")}</p>`}
function mcReview(it){
 const q=J[it.mcq.lv][it.mcq.i],ord=shuffle(q.o.map((_,j)=>j));
 T.innerHTML=head("place","JLPT N"+it.mcq.lv+" · review")+qHTML(q)+`<div class="opts">${ord.map(j=>`<button data-o="${j}">${esc(q.o[j])}</button>`).join("")}</div><div id="rev"></div></div></div>`;
 T.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=+b.dataset.o===q.a;
  box.querySelectorAll("button").forEach(x=>{if(+x.dataset.o===q.a)x.classList.add("right")});if(!ok)b.classList.add("bad");
  $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b>${esc(q.ex)}${wbHTML("j:"+it.mcq.lv+":"+it.mcq.i)}</div>`+(ok?`<div class="grades" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-g="3">Good<small>${preview(it.id,3)}</small></button><button data-g="4">Easy<small>${preview(it.id,4)}</small></button></div>`:`<p class="small mute" style="margin-top:12px">It comes back later in this session until you get it right.</p><div class="grades" style="grid-template-columns:1fr"><button class="pri" data-g="1">Got it, show me again later</button></div>`);
  T.querySelectorAll("[data-g]").forEach(x=>x.onclick=()=>{const g=+x.dataset.g;grade(it.id,g);if(g<=2)Q.splice(Math.min(Q.length,3+Math.floor(Math.random()*3)),0,{id:it.id,kind:"rev"});next()});
 });
}
function runMock(lv){
 const L=$("#v-library"),qs=J[lv];let i=0,score=0;const missed=[];
 const shell=(right,body)=>{L.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Lessons</button></div><div class="card"><div class="ctop place"><span>JLPT N${lv} mini mock</span><span>${right}</span></div><div class="cbody">${body}</div></div>`;$("#back").onclick=renderLibrary;window.scrollTo(0,0)};
 const ask=()=>{
  if(i>=qs.length)return finish();
  const q=qs[i],ord=shuffle(q.o.map((_,j)=>j));
  shell(`Question ${i+1} of ${qs.length}`,qHTML(q)+`<div class="opts">${ord.map(j=>`<button data-o="${j}">${esc(q.o[j])}</button>`).join("")}</div><div id="rev"></div>`);
  L.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=+b.dataset.o===q.a;
   box.querySelectorAll("button").forEach(x=>{if(+x.dataset.o===q.a)x.classList.add("right")});if(!ok){b.classList.add("bad");missed.push(i);const id="j-"+lv+"-"+i;registerJ(id);grade(id,1)}else score++;
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not quite · added to your reviews"}</b>${esc(q.ex)}${wbHTML("j:"+lv+":"+i)}</div><div class="row"><button class="pri" id="nx">${i+1<qs.length?"Next":"See my score"}</button></div>`;
   $("#nx").onclick=()=>{i++;ask()};$("#nx").focus();
  });
 };
 const finish=()=>{
  const prev=S.jScores[lv];S.jScores[lv]={best:Math.max(score,prev?prev.best:0),last:score,date:ymd(),of:qs.length};save();
  shell(`${score} / ${qs.length}`,`<p class="prompt">N${lv} score: ${score} / ${qs.length}</p><p class="mute">${score===qs.length?"Perfect. Try the next level up, or a full mock test.":score>=6?"Good. You're around this level; review the misses below.":"This level is a stretch right now. Review the misses, and try the level below."}</p>
   ${missed.length?`<h3>To review</h3>${missed.map(k=>{const q=qs[k];return `<div class="drow"><span></span><div><div class="j">${esc(q.o[q.a])}</div><div class="m">${esc(q.s.replace(/\[\[|\]\]/g,""))} · ${esc(q.ex)}</div></div><span></span></div>`}).join("")}<p class="small mute">These are in your reviews now and stay until you get them right.</p>`:""}
   <div class="row"><button class="red" id="again">Retake</button><a class="btn" href="https://nihonez.com/jlpt-n${lv}-test" target="_blank" rel="noopener">Full N${lv} mock tests (Nihonez) <i class="ic i-external-link"></i></a><button id="al">Back</button></div>`);
  $("#again").onclick=()=>runMock(lv);$("#al").onclick=renderLibrary;
 };
 ask();
}
const NMLIST={5:["grammar","kanji","vocabulary"],4:["grammar","kanji","vocabulary"],3:["grammar","kanji","vocabulary"],2:["kanji","vocabulary"],1:["kanji","vocabulary"]};
function jlptHTML(){
 return `<h2>JLPT practice</h2><p class="mute small">Mini mocks use original questions in the real JLPT formats (kanji reading, kanji writing, word in context, paraphrase, grammar, ★ sentence order, reading). Real past papers are copyrighted, so for full-length tests and study lists use the linked free sites.</p>
 <div class="scroll"><table class="stack gl"><thead><tr><th>Level</th><th>Mini mock</th><th>Your score</th><th>Practice elsewhere</th></tr></thead><tbody>${[5,4,3,2,1].map(l=>{const sc=S.jScores[l];return `<tr><td><b>N${l}</b><div class="m">${LVNAME[l]}</div></td><td><button data-mock="${l}">Start · ${J[l].length} questions</button></td><td>${sc?`<b>Best ${sc.best}/${sc.of}</b><div class="m">Last ${sc.last}/${sc.of} · ${esc(sc.date)}</div>`:'<span class="mute">—</span>'}</td><td class="links"><a href="https://nihonez.com/jlpt-n${l}-test" target="_blank" rel="noopener">Full mock tests <i class="ic i-external-link"></i></a>${NMLIST[l].map(t=>` · <a href="https://www.nihongomaster.com/jlpt-n${l}-${t}-list" target="_blank" rel="noopener">${t} list <i class="ic i-external-link"></i></a>`).join("")}</td></tr>`}).join("")}</tbody></table></div>`;
}


/* ---------- grammar lesson pages ---------- */
function scoreText(id){const s=S.gScores[id];return s?"Best "+s.best+"/10 · Last "+s.last+"/10 · "+s.date:"No quiz yet"}
function markStudied(g){if(!S.gDone.includes(g.id))S.gDone.push(g.id);logLesson("g:"+g.id)}
function startGrammar(){const g=grammarToday();if(!g)return;show("library");openLesson(g)}
function tableHTML(g){
 const te=usesTe(g),cats=te?TECAT:GCAT,pick=te?TEPICK:GPICK,cols=COLS[g.id];
 return `<div class="scroll"><table class="vt"><thead><tr><th>Verb type</th><th>Dictionary form</th>${cols.map(c=>`<th>${ruby(c[0])}</th>`).join("")}</tr></thead><tbody>${Object.keys(cats).map(cat=>{const vs=pick[cat].map(id=>VB[id]);return vs.map((v,i)=>`<tr class="${i===0?"top":""}">${i===0?`<td rowspan="${vs.length}" class="vc"><b>${ruby(cats[cat][0])}</b><div class="m">${ruby(cats[cat][1])}</div></td>`:""}<td>${ruby(vform(v,"dict"))}<div class="m">${esc(v.en)}</div></td>${cols.map(c=>`<td>${ruby(answer(v,c))}</td>`).join("")}</tr>`).join("")}).join("")}</tbody></table></div>`;
}
function openLesson(g){
 const L=$("#v-library");
 L.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>All lessons</button></div><div class="card"><div class="ctop gram"><span>Grammar ${G.indexOf(g)+1} of ${G.length} · JLPT N${LV[g.id]}</span><span>${esc(scoreText(g.id))}</span></div><div class="cbody">
 <p class="prompt">${ruby(g.title)}</p><p class="pattern">${ruby(g.pattern)}</p>
 <h3>How to make it</h3><ul class="how">${g.how.map(h=>`<li>${ruby(h)}</li>`).join("")}</ul>
 ${COLS[g.id]?`<h3>By verb type</h3><p class="mute small">Tap any kanji to see its reading. Scroll sideways on a phone.</p>${tableHTML(g)}`:""}
 ${g.vs?`<h3>Compare</h3>${g.vs.map((e,i)=>`<div class="drow"><button data-vs="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(e[0])}</div><div class="m">${esc(e[1])} · <i>${ruby(e[2])}</i></div></div><span></span></div>`).join("")}`:""}
 <div class="note">${ruby(g.use)}</div>
 <h3>Examples</h3>${g.ex.map((e,i)=>`<div class="drow"><button data-ex="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(e[0])}</div><div class="m">${esc(e[1])}</div>${wbHTML("g:"+g.id+":"+i)}</div><span></span></div>`).join("")}
 <div class="row"><button class="pri" id="lp">Practice: hints and retries</button><button class="red" id="lq">Quiz: 10 scored questions</button></div></div></div>`;
 $("#back").onclick=renderLibrary;
 L.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>say(g.ex[+b.dataset.ex][0]));
 L.querySelectorAll("[data-vs]").forEach(b=>b.onclick=()=>say(g.vs[+b.dataset.vs][0]));
 $("#lp").onclick=()=>runItems(g,practiceItems(g),"practice");
 $("#lq").onclick=()=>runItems(g,quizItems(g),"quiz");
 seenK(...g.how,g.use,...g.ex.map(e=>e[0]),...(g.vs||[]).map(e=>e[0]),g.title,g.pattern);
 window.scrollTo(0,0);
}
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function catVerb(cat,te){return rnd(V.filter(v=>vcat(v,te)===cat))||rnd(V.filter(v=>vcat(v,!te)===cat))}
function anyQ(g,type){const cols=COLS[g.id],ci=Math.floor(Math.random()*cols.length);const v=rnd(V);return{type,v,ci}}
function practiceItems(g){
 if(!COLS[g.id]){const mc=shuffle((g.mc||[]).map((m,i)=>({type:"pmc",i}))).slice(0,3);return shuffle([...g.dr.slice(0,3).map((d,i)=>({type:"tr",id:"g-"+g.id+"-"+i})),...mc])}
 const cols=COLS[g.id],te=usesTe(g);
 const items=Object.keys(te?TECAT:GCAT).map(cat=>{const ci=Math.floor(Math.random()*cols.length);const tb=isTeBase(cols[ci]);const v=catVerb(cat,tb);return v?{type:"conj",v,ci}:null}).filter(Boolean);
 items.push(anyQ(g,"mc"),anyQ(g,"fix"));
 g.dr.forEach((d,i)=>{if(i<2)items.push({type:"tr",id:"g-"+g.id+"-"+i})});
 return items;
}
function quizItems(g){
 if(!COLS[g.id]){const tr=shuffle(g.dr.map((d,i)=>({type:"tr",id:"g-"+g.id+"-"+i}))).slice(0,4),mc=shuffle((g.mc||[]).map((m,i)=>({type:"pmc",i}))).slice(0,10-tr.length);return shuffle([...tr,...mc])}
 const cols=COLS[g.id],te=usesTe(g);
 const cats=shuffle(Object.keys(te?TECAT:GCAT));
 const items=[];
 for(let i=0;i<4;i++){const ci=Math.floor(Math.random()*cols.length);const v=catVerb(cats[i%cats.length],isTeBase(cols[ci]));items.push({type:"conj",v,ci})}
 items.push(anyQ(g,"mc"),anyQ(g,"mc"),anyQ(g,"fix"),anyQ(g,"fix"));
 shuffle([0,1,2]).slice(0,2).forEach(i=>items.push({type:"tr",id:"g-"+g.id+"-"+i}));
 return shuffle(items);
}
function addMiss(g,it){
 if(it.type==="pmc")return;
 if(it.type==="tr"){grade(it.id,1);return}
 const id="c-"+g.id+"-"+it.v.id+"-"+it.ci;registerConj(id);grade(id,1);
}
function runItems(g,items,mode){
 const quiz=mode==="quiz",total=items.length;let n=0,score=0;const missed=[];
 const L=$("#v-library");
 const shell=(right,body)=>{L.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Back to the lesson</button></div><div class="card"><div class="ctop ${quiz?"place":"gram"}"><span>${quiz?"Quiz":"Practice"} · ${esc(plain(g.title).split(":")[0])}</span><span>${right}</span></div><div class="cbody">${body}</div></div>`;$("#back").onclick=()=>openLesson(g)};
 const nextQ=()=>{
  if(!items.length)return quiz?quizDone():ownSentence(g);
  const it=items.shift();n++;const c=it.v?COLS[g.id][it.ci]:null;
  const right=quiz?`Question ${n} of ${total}`:`${items.length+1} left`;
  if(it.type==="pmc"){const m=g.mc[it.i];it.ans=m[0].replace("＿＿",m[2][m[3]]);it.why=m[4];const opts=shuffle(m[2].map((o,j)=>j));
   shell(right,`<p class="mute small">Fill the blank</p><p class="prompt">${ruby(m[0])}</p><p class="mute">${esc(m[1])}</p><div class="opts">${opts.map(j=>`<button data-m="${j}">${ruby(m[2][j])}</button>`).join("")}</div><div id="rev"></div>`);
   L.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const ok=+b.dataset.m===m[3];L.querySelectorAll("[data-m]").forEach(x=>{x.disabled=true;if(+x.dataset.m===m[3])x.classList.add("right")});if(!ok)b.classList.add("bad");done(it,ok?"correct":"wrong","")});
   return;}
  if(it.type==="tr"){const d=ITEM[it.id];it.ans=d.jp;
   shell(right,`<p class="mute small">Say it in Japanese with ${ruby(g.pattern)}</p><p class="prompt">${ruby(d.en)}</p>${ansBox()}${quiz?"":'<div class="row"><button id="hint">Hint</button></div>'}<div id="rev"></div>`);}
  else{it.ans=answer(it.v,c);it.full=it.v.o+it.ans;
   if(it.type==="conj")shell(right,`<p class="mute small">Conjugate</p><p class="prompt">${ruby(vform(it.v,"dict"))} <span class="mute">(${esc(it.v.en)})</span> → ${ruby(c[0])}</p>${ansBox()}${quiz?"":'<div class="row"><button id="hint">Hint</button></div>'}<div id="rev"></div>`);
   else if(it.type==="fix"){it.bad=wrongs(it.v,c)[0];shell(right,`<p class="mute small">Find and fix the mistake. Type the corrected sentence, or just the corrected verb.</p><div class="jp">${ruby(it.v.o+it.bad)}</div>${ansBox()}${quiz?"":'<div class="row"><button id="hint">Hint</button></div>'}<div id="rev"></div>`)}
   else{const opts=shuffle([it.ans,...wrongs(it.v,c)]);
    shell(right,`<p class="mute small">Multiple choice</p><p class="prompt">Which is correct: ${ruby(vform(it.v,"dict"))} <span class="mute">(${esc(it.v.en)})</span> → ${ruby(c[0])}?</p><div class="opts" id="mco">${opts.map((o,j)=>`<button data-m="${j}">${ruby(o)}</button>`).join("")}</div><div id="rev"></div>`);
    L.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const ok=norm(kana(opts[+b.dataset.m]))===norm(kana(it.ans));L.querySelectorAll("[data-m]").forEach((x,j)=>{x.disabled=true;if(norm(kana(opts[j]))===norm(kana(it.ans)))x.classList.add("right")});if(!ok)b.classList.add("bad");done(it,ok?"correct":"wrong","")});
    return;}
  }
  const h=$("#hint");if(h)h.onclick=()=>{h.outerHTML=`<span class="small">${ruby(it.type==="tr"?ITEM[it.id].note.replace(/^Hint: /,""):hintFor(it.v,c))}</span>`};
  const inp=$("#ai");inp.focus();romajiInput(inp);
  $("#idk").onclick=()=>done(it,"wrong","");
  $("#af").onsubmit=async e=>{e.preventDefault();if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!norm(inp.value))return;
   $("#af").querySelector("button.pri").disabled=true;$("#idk").disabled=true;
   const typed=inp.value;
   if(it.type!=="tr"){const t=norm(typed),ok=[it.ans,it.full].some(x=>norm(kana(x))===t||norm(plain(x))===t);return done(it,ok?"correct":"wrong",typed)}
   const r=await judge(ITEM[it.id],"speak",typed,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
   if(r)return done(it,r.v,typed,r);
   $("#rev").innerHTML=`<p class="mute">Claude couldn't check this one. Compare with the answer:</p><div class="jp">${ruby(it.ans)}</div><div class="row"><button id="sy">Mine was right</button><button id="sn">Mine was wrong</button></div>`;
   $("#sy").onclick=()=>done(it,"correct",typed);$("#sn").onclick=()=>done(it,"wrong",typed);
  };
 };
 const done=(it,v,typed,r)=>{
  const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();const h=$("#hint");if(h)h.remove();
  const ok=v==="correct",pts=ok?1:v==="close"?.5:0;
  if(quiz){score+=pts;if(!ok){missed.push(it);addMiss(g,it)}else if(it.type==="tr")grade(it.id,3)}
  else{if(!ok){addMiss(g,it);items.push(it)}else if(it.type==="tr")grade(it.id,3)}
  const c=it.v?COLS[g.id][it.ci]:null;
  const right=it.type==="fix"?it.full:it.ans;
  $("#rev").innerHTML=`<div class="verdict ${v}"><b>${ok?"Correct":v==="close"?"Close (½ point)":"Not quite"}</b>${typed?"You typed: "+esc(typed)+"<br>":""}${r&&r.fb?esc(r.fb)+"<br>":""}${r&&r.nat?"Natural: "+esc(r.nat)+"<br>":""}${c?ruby(hintFor(it.v,c)):""}${it.why?ruby(it.why):""}</div><div class="jp" style="margin-top:12px">${ruby(right)}</div><div class="row"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button class="pri" id="nx">${!ok&&!quiz?"Got it, I'll try again later":items.length?"Next":quiz?"See my score":"Finish practice"}</button></div>${!ok?`<p class="small mute">${it.type==="pmc"?(quiz?"":"It comes back in this practice."):quiz?"Added to your reviews.":"Added to your reviews, and it comes back in this practice."}</p>`:""}`;
  seenK(right);say(right);$("#rp").onclick=()=>say(right);$("#nx").onclick=nextQ;$("#nx").focus();
 };
 const quizDone=()=>{
  const prev=S.gScores[g.id];S.gScores[g.id]={best:Math.max(score,prev?prev.best:0),last:score,date:ymd()};markStudied(g);
  shell(`${score} / ${total}`,`<p class="prompt">Your score: ${score} / ${total}</p><p class="mute">${prev?"Previous best: "+prev.best+"/10. ":""}${score>=9?"Excellent.":score>=7?"Solid. Review the misses below.":"Worth another practice round, then retake."}</p>
   ${missed.length?`<h3>To review</h3>${missed.map(it=>`<div class="drow"><span></span><div><div class="j">${ruby(it.type==="fix"?it.full:it.ans)}</div><div class="m">${it.type==="tr"?esc(plain(ITEM[it.id].en)):it.type==="pmc"?ruby(it.why):ruby(hintFor(it.v,COLS[g.id][it.ci]))}</div></div><span></span></div>`).join("")}<p class="small mute">These are now in your reviews and stay there until you get them right.</p>`:"<p>No mistakes. 完璧！</p>"}
   <div class="row"><button class="red" id="again">Retake quiz</button><button id="tl">Back to the lesson</button><button id="al">All lessons</button></div>`);
  $("#again").onclick=()=>runItems(g,quizItems(g),"quiz");$("#tl").onclick=()=>openLesson(g);$("#al").onclick=renderLibrary;
 };
 nextQ();
}
function ownSentence(g){
 markStudied(g);
 const L=$("#v-library");
 L.innerHTML=`<div class="card"><div class="ctop gram"><span>Practice done · your own sentence</span><span>optional</span></div><div class="cbody"><p class="prompt">Write one true sentence about you using ${ruby(g.pattern)}</p><p class="mute small">Making your own sentence is what makes grammar stick.</p>${sample?ansBox():'<p class="mute">Claude checking isn\'t available here, so say one out loud instead.</p>'}<div id="rev"></div><div class="row"><button class="red" id="toq">Take the quiz</button><button id="fin">Back to the lesson</button></div></div></div>`;
 $("#fin").onclick=()=>openLesson(g);$("#toq").onclick=()=>runItems(g,quizItems(g),"quiz");
 if(!sample)return;
 const inp=$("#ai");inp.focus();romajiInput(inp);const idk=$("#idk");if(idk)idk.parentElement.remove();
 $("#af").onsubmit=async e=>{e.preventDefault();if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!norm(inp.value))return;
  $("#rev").innerHTML='<p class="mute">Checking with Claude…</p>';
  try{const r=await sample.json(`You are a friendly Japanese teacher. The learner (relearning Japanese, polite-first) just studied the grammar point "${plain(g.title)}" (${plain(g.pattern)}). They wrote their own sentence: "${inp.value}". Check that it uses the grammar point correctly and sounds natural. Reply with JSON only: {"verdict":"correct"|"close"|"wrong","feedback":"one or two short sentences in English: what's good, the main fix","natural":"the most natural Japanese version of what they meant"}`,{modelTier:"quick"});
   const v=["correct","close","wrong"].includes(r.verdict)?r.verdict:"close";
   $("#rev").innerHTML=`<div class="verdict ${v}"><b>${{correct:"Nice!",close:"Close",wrong:"Not yet"}[v]}</b>${esc(r.feedback||"")}${r.natural?"<br>Natural: "+esc(r.natural):""}</div><p class="small mute">Try another, or move on.</p>`;inp.value="";
  }catch(err){$("#rev").innerHTML='<p class="mute">Couldn\'t check that one. Try again or move on.</p>'}
 };
}

/* a culture lesson on Today (Done goes home) or in Lessons (Back goes to the list); the lesson is React */
function startCulture(c,fromLib){
 phase=fromLib?"home":"culture";
 const V=fromLib?$("#v-library"):T;
 V.innerHTML=(fromLib?'<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Lessons</button></div>':steps("culture"))+'<div class="lesson-host"></div>';
 if(fromLib)$("#back").onclick=renderLibrary;
 showCultureLesson(V.querySelector(".lesson-host"),c,{today:!fromLib,onDone:home});
}
/* ---------- Quiz tab: everything you already know, mixed ---------- */
let qzN=10,qzT={w:1,k:1,g:1,p:1,c:1};
const QZT={w:"Words",k:"Kanji",g:"Grammar",p:"Phrases",c:"Culture"};
function qzPools(){
 const ids=Object.keys(S.items).filter(id=>ITEM[id]);
 const isW=id=>ITEM[id].tag==="vocab"||id.startsWith("v:")||id.startsWith("r:");
 const words=[...new Set([...ids.filter(id=>isW(id)&&statusOf(id)==="known"),...Object.keys(S.vKnown).filter(id=>ITEM[id])])];
 const phrases=ids.filter(id=>!isW(id)&&statusOf(id)==="known"&&!ITEM[id].conj&&!ITEM[id].mcq&&D.some(d=>d[0]===id));
 const kanji=Object.keys(S.kanji).filter(k=>kApp(k).length);
 const gram=S.gDone.filter(id=>G.some(g=>g.id===id&&g.dr&&g.dr.length));
 const cult=S.cDone.filter(id=>C.some(c=>c.id===id));
 return {w:words,k:kanji,g:gram,p:phrases,c:cult};
}
function renderQuiz(){
 const V=$("#v-quiz"),P=qzPools(),tot=Object.keys(QZT).filter(t=>qzT[t]).reduce((a,t)=>a+P[t].length,0);
 const chip=(on,attr,label)=>`<button type="button" class="obc${on?" on":""}" ${attr} aria-pressed="${!!on}">${label}</button>`;
 V.innerHTML=`<h1 class="ltitle">Quiz</h1><p class="mute small">A mixed quiz on what you already know: words and phrases at 7+ day intervals (or marked known in Tango), kanji you've seen, grammar lessons you've learned and culture lessons you've read. Miss one and it goes back to reviews (grammar and culture lessons go back to "not done").</p>
 <h3>Include</h3><div class="obtabs" role="group" aria-label="Include">${Object.keys(QZT).map(t=>chip(qzT[t],`data-qzt="${t}"`,`${QZT[t]} <small>${P[t].length}</small>`)).join("")}</div>
 <h3>Length</h3><div class="obtabs" role="group" aria-label="Length">${[10,20,30].map(n=>chip(qzN===n,`data-qzn="${n}"`,n+" questions")).join("")}</div>
 <div class="row" style="margin-top:14px;align-items:center"><button class="pri" id="qzgo"${tot?"":" disabled"}>Start quiz</button><span class="small mute">${tot?tot+" known things to draw from":"Nothing known yet in these types. Keep reviewing, read culture lessons or learn grammar."}</span></div>
 ${S.kqz?`<p class="small mute">Last quiz ${esc(S.kqz.date)}: ${S.kqz.last}/${S.kqz.of} · best ${S.kqz.best}/${S.kqz.bof||S.kqz.of}</p>`:""}
 <p class="small mute">Words, kanji and culture are multiple choice. Phrases and grammar are typed${sample?" and checked by Claude":"; you check them yourself against the answer"}.</p>`;
 V.querySelectorAll("[data-qzt]").forEach(b=>b.onclick=()=>{qzT[b.dataset.qzt]=qzT[b.dataset.qzt]?0:1;renderQuiz()});
 V.querySelectorAll("[data-qzn]").forEach(b=>b.onclick=()=>{qzN=+b.dataset.qzn;renderQuiz()});
 $("#qzgo").onclick=()=>runQuiz(P);
}
function qzMake(P){
 const bag=[];Object.keys(QZT).forEach(t=>{if(qzT[t])P[t].forEach(x=>bag.push([t,x]))});
 const qs=shuffle(bag).slice(0,qzN);
 const allW=VOC.map(v=>({jp:v[2],en:v[3]}));
 const pick=(arr,n,not)=>shuffle(arr.filter(x=>!not(x))).filter((x,j,a)=>a.indexOf(x)===j).slice(0,n);
 return qs.map(([t,x])=>{
  if(t==="w"){const it=ITEM[x],m=Math.random()<.5?"mean":"read";
   if(m==="mean"||!KJW.test(plain(it.jp))){const o=pick(allW.map(w=>w.en),3,e=>e===it.en);return {t,id:x,kind:"mc",label:"What does it mean?",prompt:`<div class="jp huge" lang="ja">${ruby(it.jp)}</div>`,choices:shuffle([[1,it.en],...o.map(e=>[0,e])]),jp:it.jp,ex:`${plain(it.jp)} = ${it.en}`}}
   const R=kana(it.jp),o=pick(allW.map(w=>kana(w.jp)).filter(r=>Math.abs(r.length-R.length)<=2),3,r=>r===R);return {t,id:x,kind:"mc",label:"How do you read it?",prompt:`<div class="jp huge" lang="ja">${esc(plain(it.jp))}</div>`,choices:shuffle([[1,R],...o.map(r=>[0,r])]),jp:it.jp,ex:`${plain(it.jp)} = ${R} (${it.en})`}}
  if(t==="k"){const ws=kApp(x),w=ws[Math.floor(Math.random()*ws.length)],P0=plain(w.jp);
   if(Math.random()<.5&&P0.length>1){const o=pick(Object.keys(S.kanji).concat([...KLV[5]+KLV[4]]),3,c=>c===x||P0.includes(c));return {t,id:x,w,kind:"mc",label:"Which kanji is missing?",prompt:`<div class="jp huge" lang="ja">${esc(P0.replace(x,"＿"))}</div><p class="mute">${esc(kana(w.jp))} · ${esc(w.en)}</p>`,choices:shuffle([[1,x],...o.map(c=>[0,c])]),big:1,jp:w.jp,ex:`${P0} (${kana(w.jp)}) = ${w.en}`}}
   const R=kana(w.jp),o=pick(allW.map(v=>kana(v.jp)).filter(r=>Math.abs(r.length-R.length)<=2),3,r=>r===R);return {t,id:x,w,kind:"mc",label:"How do you read it?",prompt:`<div class="jp huge" lang="ja">${esc(P0)}</div><p class="mute">${esc(w.en)}</p>`,choices:shuffle([[1,R],...o.map(r=>[0,r])]),jp:w.jp,ex:`${P0} = ${R}`}}
  if(t==="c"){const c=C.find(y=>y.id===x),ord=shuffle(c.q[1].map((_,j)=>j));return {t,id:x,kind:"mc",label:c.title,prompt:`<p class="prompt">${esc(c.q[0])}</p>`,choices:ord.map(j=>[j===c.q[2]?1:0,c.q[1][j]]),ex:c.title+": "+c.q[1][c.q[2]]}}
  if(t==="g"){const g=G.find(y=>y.id===x),d=g.dr[Math.floor(Math.random()*g.dr.length)];return {t,id:x,kind:"type",label:plain(g.title),prompt:`<p class="prompt">${esc(d[0])}</p><p class="mute small">Use: ${esc(plain(g.pattern))}</p>`,it:{id:"_qz",jp:d[1],en:d[0],cas:"",tb:""},jp:d[1]}}
  const it=ITEM[x];return {t,id:x,kind:"type",label:"Say it in Japanese",prompt:`<p class="prompt">${ruby(it.en)}</p>`,it,jp:it.jp};
 });
}
function runQuiz(P){
 const V=$("#v-quiz"),qs=qzMake(P);let i=0,score=0;const missed=[];
 const ask=()=>{
  if(i>=qs.length)return end();const q=qs[i];
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="qzx"><i class="ic i-arrow-left"></i>Quit</button></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><div class="card"><div class="ctop place"><span>${esc(QZT[q.t])} · ${esc(q.label)}</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${q.prompt}${q.kind==="mc"?`<div class="opts">${q.choices.map((c,j)=>`<button data-qc="${j}"${q.big?' style="font-size:26px"':""}>${esc(c[1])}</button>`).join("")}</div>`:ansBox()}<div id="rev"></div></div></div>`;
  $("#qzx").onclick=renderQuiz;
  const after=(ok,html)=>{if(ok)score++;else missed.push(q);
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet · back to reviews"}</b>${html}</div><div class="row"><button class="pri" id="qzn">${i+1<qs.length?"Next":"See score"}</button>${q.jp?'<button id="qzp"><i class="ic i-volume-2"></i>Play</button>':""}</div>`;
   if(q.jp){seenK(q.jp);say(q.jp);$("#qzp").onclick=()=>say(q.jp)}
   $("#qzn").onclick=()=>{i++;ask()};$("#qzn").focus()};
  if(q.kind==="mc"){V.querySelectorAll("[data-qc]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=!!q.choices[+b.dataset.qc][0];
   box.querySelectorAll("button").forEach(x=>{if(q.choices[+x.dataset.qc][0])x.classList.add("right")});if(!ok)b.classList.add("bad");after(ok,esc(q.ex))});return}
  const inp=$("#ai");inp.focus();romajiInput(inp);
  const show=res=>{const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();
   if(res){after(res.v==="correct",`${res.you?"You typed: "+esc(res.you)+"<br>":""}${esc(res.fb||"")}${res.nat?"<br>Natural: "+esc(res.nat):""}<div class="jp" style="margin-top:8px">${ruby(q.jp)}</div>`);return}
   $("#rev").innerHTML=`<div class="verdict"><b>Check yourself</b>Answer:<div class="jp" style="margin-top:6px">${ruby(q.jp)}</div></div><div class="row"><button class="pri" id="qzy">I got it</button><button id="qzm">I missed it</button></div>`;
   $("#qzy").onclick=()=>after(true,"");$("#qzm").onclick=()=>after(false,"")};
  $("#idk").onclick=()=>show({v:"wrong",fb:"No problem."});
  $("#af").onsubmit=async e=>{e.preventDefault();if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!inp.value.trim())return;
   const typed=inp.value;$("#rev").innerHTML='<p class="mute">Checking…</p>';const r=await judge(q.it,"say",typed);if(r)r.you=typed;show(r&&r.v==="close"?{...r,v:"wrong"}:r)};
 };
 const end=()=>{
  missed.forEach(q=>{
   if(q.t==="w"||q.t==="p"){const id=q.id;if(S.items[id]){S.items[id].due=Date.now();S.items[id].ivl=0;S.items[id].relearn=true}delete S.vKnown[id]}
   else if(q.t==="k"&&q.w){const id=kwId(q.w);if(ITEM[id]||q.w.v){if(S.items[id]){S.items[id].due=Date.now();S.items[id].ivl=0;S.items[id].relearn=true}else{vAdd(id);S.items[id].relearn=true}}}
   else if(q.t==="g")S.gDone=S.gDone.filter(x=>x!==q.id);
   else if(q.t==="c")S.cDone=S.cDone.filter(x=>x!==q.id)});
  const pv=S.kqz;S.kqz={last:score,of:qs.length,best:Math.max(score,pv?pv.best:0),bof:qs.length,date:ymd()};save();
  V.innerHTML=`<div class="card"><div class="ctop place"><span>Known quiz</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p>${missed.length?`<p><b>Back to review:</b></p>${missed.map(q=>`<div style="margin:4px 0"><span class="tag" style="margin:0">${esc(QZT[q.t])}</span> ${q.jp?`<span lang="ja">${ruby(q.jp)}</span>`:esc(q.ex||"")}</div>`).join("")}<p class="small mute">Words and phrases are due again now. Missed grammar and culture lessons show as not done in Lessons and Culture.</p>`:"<p>Perfect. All still known.</p>"}<div class="row"><button class="pri" id="qza">Another quiz</button><button id="qzd">Done</button></div></div></div>`;
  $("#qza").onclick=()=>runQuiz(qzPools());$("#qzd").onclick=renderQuiz;
 };
 ask();
}
/* ---------- culture tab: read as many as you like ---------- */
let gLv=0;
function phraseLessonsHTML(){
 const th=themeToday(),pi=th!=null?planP(th):-1;
 return `<h2>Phrase lessons</h2><p class="mute small">${PL_N} phrases per lesson. Do as many as you like; they join your reviews. ✓ = done, ◐ = started.</p><div class="plist">${TAGSORT.map(t=>`<div class="prow"><span class="pname">${esc(TAGS[t])}</span><span class="pchips">${pChunks(t).map((c,i)=>{const d=pDone(t,i),st=pStarted(t,i),isT=t===th&&i===pi&&!loggedToday("p:"+t+":"+i);return `<button class="pchip${d?" done":st?" part":""}${isT?" today":""}" data-pl="${t}:${i}" title="${esc(TAGS[t])} ${i+1}: ${c.length} phrases${isT?" · today":""}">${i+1}${d?" ✓":st?" ◐":""}${isT?" · today":""}</button>`}).join("")}</span></div>`).join("")}</div>`;
}
function renderLibrary(){
 const V=$("#v-library"),today=grammarToday();
 V.innerHTML=`<h1 class="ltitle">Lessons</h1><p class="mute small">Every lesson is open. Today's screen suggests one of each kind; if you already did it ahead, it shows as a review.</p>`+phraseLessonsHTML()+`<h2>Grammar</h2><p class="mute small">All ${G.length} lessons are open; click one to study it, practice or take its quiz. The Today screen suggests one a day. JLPT levels follow common study lists (there's no official list).</p>
 <div class="themes" style="margin-bottom:8px">${[0,5,4,3,2,1].map(l=>`<button data-lv="${l}" aria-pressed="${gLv===l}">${l?"N"+l:"All levels"}<small>${l?G.filter(g=>LV[g.id]===l).length+" lessons":G.length+" lessons"}</small></button>`).join("")}</div>
 <table class="stack gl"><thead><tr><th>#</th><th>Lesson</th><th>JLPT</th><th>Status</th><th>Quiz score</th></tr></thead><tbody>${G.map((g,i)=>{if(gLv&&LV[g.id]!==gLv)return"";const sc=S.gScores[g.id];return `<tr><td class="num">${i+1}</td><td><button class="lnk" data-gl="${g.id}">${esc(plain(g.title))}</button></td><td><span class="st">N${LV[g.id]}</span></td><td>${today&&today.id===g.id&&!grammarDoneToday()?(S.gDone.includes(g.id)?'<span class="st learning">Today · review</span>':'<span class="st learning">Today</span>'):S.gDone.includes(g.id)?'<span class="st known">Studied</span>':'<span class="mute">Not started</span>'}</td><td>${sc?`<b>Best ${sc.best}/10</b><div class="m">Last ${sc.last}/10 · ${esc(sc.date)}</div>`:'<span class="mute">—</span>'}</td></tr>`}).join("")}</tbody></table>
 <h2>Culture &amp; history</h2><p class="mute small">All ${C.length} open. Today suggests one every 3 days. ${S.cDone.length} of ${C.length} read.</p>${C.map(c=>{const tc=cultureToday(),isT=tc&&tc.id===c.id&&!loggedToday("c:"+c.id);return `<button class="drow link" data-cl="${c.id}" aria-label="Open ${esc(c.title)}"><span class="st ${S.cDone.includes(c.id)?"known":isT?"learning":""}">${isT?"today":S.cDone.includes(c.id)?"read":"new"}</span><div><div class="j">${esc(c.title)}</div><div class="m">${esc(c.topic)}</div></div><span class="chev" aria-hidden="true">›</span></button>`}).join("")}`;
 V.querySelectorAll("[data-gl]").forEach(b=>b.onclick=()=>openLesson(G.find(x=>x.id===b.dataset.gl)));
 V.querySelectorAll("[data-pl]").forEach(b=>b.onclick=()=>{const [t,i]=b.dataset.pl.split(":");startPhraseLesson(t,+i)});
 V.insertAdjacentHTML("beforeend",jlptHTML());V.querySelectorAll("[data-mock]").forEach(b=>b.onclick=()=>runMock(+b.dataset.mock));
 V.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{gLv=+b.dataset.lv;renderLibrary()});
 V.querySelectorAll("[data-cl]").forEach(b=>b.onclick=()=>startCulture(C.find(x=>x.id===b.dataset.cl),true));
}

/* ---------- placement (typed, scored) ---------- */
let P=[],pScore={1:0,2:0,3:0},pSeen={1:0,2:0,3:0};
const PTS={correct:1,close:.5,wrong:0};
function startPlacement(){
 P=[];[1,2,3].forEach(l=>P.push(...shuffle(ORDER.filter(id=>ITEM[id].lvl===l)).slice(0,8)));
 pScore={1:0,2:0,3:0};pSeen={1:0,2:0,3:0};qTotal=P.length;placeNext();
}
function placeNext(){
 if(!P.length)return finishPlacement();
 const it=ITEM[P.shift()];const done=qTotal-P.length;const read=it.tag==="sign";
 T.innerHTML=`<h2>Placement test</h2><p class="mute small">Type your answer. Correct = 1 point, close = ½, wrong or skipped = 0. Romaji is fine.</p><div class="bar"><i style="width:${Math.round((done-1)/qTotal*100)}%"></i></div><div class="card"><div class="ctop ${read?"read":"place"}"><span>${read?"Type the reading of this sign":"Say it in Japanese (polite)"}</span><span>${done} / ${qTotal}</span></div><div class="cbody">${read?`<div class="jp huge">${esc(plain(it.jp))}</div>`:`<span class="tag">${esc(TAGS[it.tag])}</span>${whoHTML(it)}<p class="prompt">${esc(it.en)}</p>`}${ansBox()}<div id="rev"></div></div></div>`;
 const inp=$("#ai");inp.focus();romajiInput(inp);
 const finish=res=>{
  pSeen[it.lvl]++;pScore[it.lvl]+=PTS[res.v];
  if(res.v==="correct")S.items[it.id]={ivl:7,ease:2.5,reps:2,lapses:0,due:Date.now()+(3+Math.floor(Math.random()*8))*DAY};
  else S.items[it.id]={ivl:0,ease:res.v==="close"?2.4:2.3,reps:0,lapses:0,due:Date.now(),relearn:true};
  seenK(it.jp,it.cas);
  const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();
  $("#rev").innerHTML=`<div class="verdict ${res.v}"><b>${{correct:"Correct · +1",close:"Close · +½",wrong:"Not yet · 0"}[res.v]}</b>${res.you?"You typed: "+esc(res.you)+"<br>":""}${esc(res.fb||"")}${res.nat?"<br>Natural: "+esc(res.nat):""}</div><div class="jp" id="rj" style="margin-top:12px">${ruby(it.jp)}</div><p class="en">${esc(it.en)}</p><div class="row"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button class="pri" id="nx">${P.length?"Next":"See my score"}</button></div>`;
  $("#rp").onclick=()=>say(it.jp);$("#nx").onclick=placeNext;$("#nx").focus();
 };
 $("#idk").onclick=()=>finish({v:"wrong",fb:"Skipped. It goes into your review pile."});
 $("#af").onsubmit=async e=>{e.preventDefault();
  if(justComposed(inp))return;
  if(S.romaji)inp.value=convert(inp.value,true);
  if(!norm(inp.value))return;
  $("#af").querySelector("button").disabled=true;$("#idk").disabled=true;
  const r=await judge(it,read?"read":"speak",inp.value,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
  if(r)return finish(r);
  /* Claude unavailable and not an exact match: learner judges against the model answer */
  const typed=inp.value;
  $("#rev").innerHTML=`<p class="mute">Claude couldn't check this one. Compare yours with the answer:</p><p>You typed: ${esc(typed)}</p><div class="jp">${ruby(it.jp)}</div><div class="row"><button id="sy">Mine means the same</button><button id="sp">Partly</button><button id="sn">Mine was wrong</button></div>`;
  $("#sy").onclick=()=>finish({v:"correct",fb:"Self-marked.",you:typed});$("#sp").onclick=()=>finish({v:"close",fb:"Self-marked.",you:typed});$("#sn").onclick=()=>finish({v:"wrong",fb:"Self-marked.",you:typed});
 };
}
function finishPlacement(){
 const tot=pScore[1]+pScore[2]+pScore[3],pct=Math.round(tot/qTotal*100);
 const names={1:"Basic",2:"Everyday",3:"Harder"};
 const strong=[1,2,3].filter(l=>pSeen[l]&&pScore[l]/pSeen[l]>=.875);
 S.placement={date:ymd(),score:tot,of:qTotal,levels:{...pScore}};
 T.innerHTML=`<h2>Your score: ${tot} / ${qTotal} (${pct}%)</h2>
 ${[1,2,3].map(l=>`<div class="set"><span>${names[l]} phrases</span><b>${pScore[l]} / ${pSeen[l]}</b></div>`).join("")}
 <p class="small mute">Correct answers come back for review in 3–10 days. Everything you missed or got close is in today’s review pile, and each one keeps coming back until you get it right.</p>
 ${strong.length?`<p>You scored 7/8 or more on ${strong.map(l=>names[l].toLowerCase()).join(" and ")} phrases. Mark the untested phrases at ${strong.length>1?"those levels":"that level"} as probably known? They'll come up for review within 3 days to confirm.</p><div class="row"><button class="pri" id="yes">Yes, mark them</button><button id="no">No, teach them as new</button></div>`:`<div class="row"><button class="pri" id="no">Go to today’s session</button></div>`}`;
 const done=()=>{S.placed=true;save();home()};
 if($("#yes"))$("#yes").onclick=()=>{ORDER.forEach(id=>{if(strong.includes(ITEM[id].lvl)&&!S.items[id])S.items[id]={ivl:3,ease:2.5,reps:1,lapses:0,due:Date.now()+(1+Math.floor(Math.random()*3))*DAY}});done()};
 $("#no").onclick=done;
 save();
}

/* ---------- listening ---------- */
async function startListen(){
 phase="listen";
 T.innerHTML=steps("listen")+`<div class="card"><div class="ctop listen"><span>Listening</span><span>listen first, read later</span></div><div class="cbody" id="lb"><p class="mute">${sample?"Claude is writing a dialogue at your level…":"Loading a dialogue…"}</p></div></div>`;
 let d=null;
 if(sample){
  const known=Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].reps>0).map(id=>plain(ITEM[id].jp));
  const pool=shuffle(known).slice(0,25);
  try{
   const r=await sample.json(`Write a short, natural Japanese dialogue for a learner who is relearning Japanese for travel and watching Japanese media. Use polite です/ます speech for speaker B (the traveler) and natural staff or local speech for A. Set it in a realistic situation in Japan: ${themeToday()&&!["basics","react","sign"].includes(themeToday())?"theme: "+TAGS[themeToday()]:"choose one: konbini, station, restaurant, café or izakaya, hotel, reservation by phone, shop, sightseeing, asking directions, chatting with a local"}. Use mainly these phrases the learner knows: ${pool.join(" / ")||"basic travel phrases"}. Add at most 3 new words. 6 to 8 lines, how real people talk, not textbook. Mark readings on every kanji word as {漢字|かな}, e.g. {駅|えき}. Return JSON only: {"title":"English scene title","lines":[{"s":"A" or "B","jp":"...","en":"English translation"}],"questions":[{"q":"English question about the content","o":["4 English options"],"a":index of correct option}]} with exactly 2 questions.`,{modelTier:"default"});
   if(r&&Array.isArray(r.lines)&&Array.isArray(r.questions))d={title:String(r.title||"Dialogue"),lines:r.lines.slice(0,10).map(l=>[l.s==="B"?"B":"A",String(l.jp||""),String(l.en||"")]),qs:r.questions.slice(0,3).map(q=>({q:String(q.q||""),o:(q.o||[]).map(String).slice(0,4),a:+q.a||0}))};
  }catch(e){}
 }
 if(!d)d=STATIC_DIALOGUES[Math.floor(Math.random()*STATIC_DIALOGUES.length)];
 renderDialogue(d);
}
function renderDialogue(d){
 const lb=$("#lb");let answered=0;
 lb.innerHTML=`<p class="prompt">${esc(d.title)}</p><div class="row"><button class="play" id="lp" aria-label="Play dialogue"><i class="ic i-play"></i></button><span class="mute small">Play it two or three times before reading. Answer the questions by ear.</span></div>
 ${d.qs.map((q,i)=>`<div class="q"><p>${esc(q.q)}</p><div class="opts">${q.o.map((o,j)=>`<button data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}</div></div>`).join("")}
 <div class="row"><button id="tr">Show transcript</button><button id="another">Another dialogue</button></div><div id="tx" class="hidden">${d.lines.map(l=>`<div class="line ${l[0]}"><span class="who">${l[0]}</span><div><div class="t">${ruby(l[1])}</div><div class="e">${esc(l[2]||"")}</div></div></div>`).join("")}</div>`;
 $("#lp").onclick=async()=>{
  const both=S.va.startsWith("claude:")&&S.vb.startsWith("claude:");
  if(both&&tts){try{await tts.speak(d.lines.map(l=>({text:kanaT(sayText(l[1])),voice:(l[0]==="A"?S.va:S.vb).slice(7),language:"ja"})),{rate:S.rate});return}catch(e){}}
  try{speechSynthesis.cancel()}catch(e){}
  for(const l of d.lines){const vid=l[0]==="A"?S.va:S.vb;if(vid.startsWith("claude:")&&tts){try{await tts.speak(kanaT(sayText(l[1])),{language:"ja",rate:S.rate,voice:vid.slice(7)});continue}catch(e){}}await sysSpeak(kanjiT(sayText(l[1])),vid.startsWith("sys:")?vid.slice(4):"",vid.startsWith("sys:")?0:(l[0]==="A"?1.2:.9))}
 };
 lb.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const q=d.qs[+b.dataset.q];const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;
  box.querySelectorAll("button").forEach((x,j)=>{if(j===q.a)x.classList.add("right")});if(+b.dataset.o!==q.a)b.classList.add("bad");
  if(++answered===d.qs.length){listenDone=true;$("#tx").classList.remove("hidden");logTx()}});
 const logTx=()=>{if(!d.logged){d.logged=1;seenK(...d.lines.map(l=>l[1]))}};
 $("#tr").onclick=()=>{$("#tx").classList.toggle("hidden");logTx()};$("#another").onclick=startListen;
}

/* ---------- deck ---------- */
function renderDeck(){
 const V=$("#v-deck");
 V.innerHTML=`<h2>All phrases</h2><div class="obbox" style="margin-bottom:12px"><button type="button" class="obopen" data-ob="coffee"><i class="ic i-blocks"></i>Order builder</button><div class="obwrap"></div></div><p class="mute small">${D.length} phrases chosen for travel and media. Tap <i class="ic i-volume-2"></i> to hear one, tap kanji for readings.</p><div class="filters"><input type="text" id="fq" placeholder="Search English or Japanese"><select id="ft"><option value="">All topics</option><option value="_heard">Things you’ll hear</option>${TAGSORT.map(k=>[k,TAGS[k]]).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select id="fs"><option value="">Any status</option><option>new</option><option>learning</option><option>known</option></select></div><div id="dl"></div>`;
 const draw=()=>{const q=$("#fq").value.trim().toLowerCase(),t=$("#ft").value,s=$("#fs").value;
  const rows=ORDER.map(id=>ITEM[id]).filter(it=>(!t||(t==="_heard"?!!it.who:it.tag===t))&&(!s||statusOf(it.id)===s)&&(!q||(it.en+plain(it.jp)+kana(it.jp)+plain(it.cas)).toLowerCase().includes(q)));
  $("#dl").innerHTML=rows.length?rows.map(it=>`<div class="drow"><button data-p="${it.id}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(it.jp)}</div><div class="m">${esc(it.en)}${it.cas?" · casual: "+esc(plain(it.cas)):""}${it.tb?" · textbook: "+esc(plain(it.tb)):""}</div>${whoHTML(it)?`<div style="margin-top:4px">${whoHTML(it)}</div>`:""}</div><span class="st ${statusOf(it.id)}">${statusOf(it.id)}</span></div>`).join(""):'<p class="mute">No phrases match.</p>';
  $("#dl").querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>say(ITEM[b.dataset.p].jp))};
 $("#fq").oninput=draw;$("#ft").onchange=draw;$("#fs").onchange=draw;draw();
}
/* ---------- kanji tab ---------- */
let kSort="new",kSel=null,kView=null,kCat="menu",kcSel=null;
/* kanji by category: Tango lists (+ sign phrases) grouped by where you'd read them */
const KCATS=[["menu","Menus & food",["food","drinks","eatout"],["konbini"]],["med","Medicine & pharmacy",["body"],["help","doctor","derm"]],["train","Trains & getting around",["transport"],["train","air","dir"]],["sign","Signs & notices",[],["sign"]],["shop","Shops & money",["money"],["shop","tcg","grocery","depato"]],["hotel","Hotels & onsen",["onsen"],["hotel"]],["time","Numbers, time & dates",["num","time"],[]],["town","Town & sightseeing",["town","nature"],["sight","weather"]],["people","People & self-intro",["people"],["talk","date","desc"]],["life","Home, work, fashion & tech",["home","clothes","tech"],["hair","nail","massage","gov","pol"]],["media","Feelings, anime & hobbies",["emo","anime","hobby"],["react"]],["core","Core verbs & adjectives",["verbs","adj","adv"],[]]];
const KJW=/[\u4e00-\u9fff々]/;
const KLVL={};Object.entries(KLV).forEach(([n,s])=>{for(const c of s)KLVL[c]=+n});
let kLv="all";
const lvName=l=>l?"N"+l:"N1+";
/* a word's level: Tango's own, else the hardest of its kanji (0 = a kanji off the lists) */
const wLv=w=>{if(w.v&&+w.v[1])return +w.v[1];const ls=[...plain(w.jp)].filter(c=>KJW.test(c)&&c!=="々").map(c=>KLVL[c]||0);return !ls.length?5:ls.includes(0)?0:Math.min(...ls)};
/* with a level picked, words of that level or easier */
const lvWordOk=l=>kLv==="all"||(l&&l>=kLv);
const lvKanjiOk=c=>kLv==="all"||KLVL[c]===kLv;
function lvChips(counts,noAll){return `<div class="obtabs" role="group" aria-label="JLPT level" style="margin:6px 0 10px">${(noAll?[]:["all"]).concat([5,4,3,2,1]).map(l=>`<button type="button" class="obc${kLv===l?" on":""}" data-klv="${l}" aria-pressed="${kLv===l}">${l==="all"?"All":"N"+l}${counts?` <small>${counts[l]||0}</small>`:""}</button>`).join("")}</div>`}
function bindLv(V){V.querySelectorAll("[data-klv]").forEach(b=>b.onclick=()=>{const v=b.dataset.klv;kLv=v==="all"?"all":+v;kcSel=null;kSel=null;renderKanji()})}
/* common compound words for each kanji (JMdict, CC BY-SA 4.0), loaded the first time a kanji is opened */
let KCMB=null;
async function kcmbLoad(){if(KCMB)return KCMB;try{const r=await fetch("kanji/combos.json");if(!r.ok)throw 0;KCMB=await r.json()}catch(e){return null}return KCMB}
/* every app word with a kanji: Tango first, then short phrases */
let KAPP=null;
function kApp(ch){
 if(!KAPP){KAPP={};const add=w=>{const seen=new Set();for(const c of plain(w.jp))if(KJW.test(c)&&c!=="々"&&!seen.has(c)){seen.add(c);(KAPP[c]=KAPP[c]||[]).push(w)}};
  VOC.forEach(v=>add({jp:v[2],en:v[3],v}));D.forEach(d=>{if(plain(d[3]).length<=8)add({jp:d[3],en:d[4],d:d[0]})})}
 return KAPP[ch]||[];
}
const kwId=w=>w.v?VID(w.v):w.d?w.d:"r:"+plain(w.jp);
/* "More words with X": app words first, then common compounds; level-filtered; + adds to reviews */
function kCombos(ch,have){
 const box=$("#kcmb");if(!box)return;
 box.innerHTML='<p class="mute small">Loading common words…</p>';
 kcmbLoad().then(C=>{
  if(!document.body.contains(box))return;
  const H=new Set(have),list=[];
  kApp(ch).forEach(w=>{const p=plain(w.jp);if(!H.has(p)){H.add(p);list.push({...w,lv:wLv(w),app:1})}});
  ((C||{})[ch]||[]).forEach(x=>{if(!H.has(x[0])){H.add(x[0]);list.push({jp:`{${x[0]}|${x[1]}}`,en:x[2],lv:x[3]})}});
  const shown=list.filter(w=>lvWordOk(w.lv)).slice(0,24);
  box.innerHTML=`<h3>More words with ${esc(ch)}</h3>${!C?'<p class="mute small">Couldn’t load the dictionary. Check your connection and open the kanji again.</p>':""}${shown.length?shown.map((w,i)=>{const id=kwId(w),inR=!!S.items[id];return `<div class="drow"><button data-kws="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(w.jp)}</div><div class="small mute">${esc(w.en)} · <span class="tag" style="margin:0">${lvName(w.lv)}</span>${w.app?" · in the app":""}</div></div><button type="button" data-kwa="${i}" style="min-width:max-content"${inR?" disabled":""} aria-label="Add ${esc(plain(w.jp))} to reviews">${inR?"✓":"+ Add"}</button></div>`}).join("")+'<p class="small mute">Tap a word for its reading. <b>+ Add</b> puts it in your reviews.</p>':`<p class="mute small">${list.length?"No words at "+(kLv==="all"?"this level":"N"+kLv+" or easier")+". Pick All to see them.":"No common compounds found."}</p>`}`;
  box.querySelectorAll("[data-kws]").forEach(b=>b.onclick=()=>say(shown[+b.dataset.kws].jp));
  box.querySelectorAll("[data-kwa]").forEach(b=>b.onclick=()=>{const w=shown[+b.dataset.kwa],id=kwId(w);if(id.startsWith("r:")&&!w.v){S.rpw[id]={jp:w.jp,en:w.en,src:"kanji"};registerRP(id)}vAdd(id);seenK(w.jp);save();b.disabled=true;b.textContent="✓"});
 });
}
const kcCache={};
function kcData(id){
 if(kcCache[id])return kcCache[id];
 const c=KCATS.find(x=>x[0]===id),words=[];
 VOC.forEach(v=>{if(c[2].includes(v[0]))words.push({jp:v[2],en:v[3],v})});
 /* phrase themes add only short phrases (signs, labels), not whole sentences */
 D.forEach(d=>{if(c[3].includes(d[1])&&plain(d[3]).length<=8&&KJW.test(plain(d[3])))words.push({jp:d[3],en:d[4]})});
 const by={};
 words.forEach(w=>{const seen=new Set();for(const ch of plain(w.jp))if(KJW.test(ch)&&ch!=="々"&&!seen.has(ch)){seen.add(ch);(by[ch]=by[ch]||[]).push(w)}});
 const ks=Object.keys(by).sort((a,b)=>by[b].length-by[a].length);
 return kcCache[id]={ks,by};
}
function renderKanjiCats(V,tabs){
 const d0=kcData(kCat),cnt={all:d0.ks.length};d0.ks.forEach(k=>{const l=KLVL[k];if(l)cnt[l]=(cnt[l]||0)+1});
 const d={ks:d0.ks.filter(lvKanjiOk),by:d0.by},seenN=d.ks.filter(k=>S.kanji[k]).length;
 V.innerHTML=tabs+`<p class="mute small">Learn kanji where you'll read them. Most-used first in each group. Tap one for stroke order and the words it's in. ✓ = already seen in the app.</p><div class="obtabs" style="margin:10px 0">${KCATS.map(c=>`<button type="button" class="obc${c[0]===kCat?" on":""}" data-kc="${c[0]}" aria-pressed="${c[0]===kCat}">${esc(c[1])}</button>`).join("")}</div>
 ${lvChips(cnt)}<h2 style="margin-top:6px">${esc(KCATS.find(c=>c[0]===kCat)[1])}: ${d.ks.length} kanji${kLv==="all"?"":" at N"+kLv}</h2><div class="row" style="margin:0 0 10px;align-items:center"><button class="pri" id="kquiz">Quiz (10)</button><button id="kwrite"><i class="ic i-pencil"></i>Practice writing</button><span class="small mute">${seenN} of ${d.ks.length} seen${S.kq[kCat]?` · Quiz best ${S.kq[kCat].best}/${S.kq[kCat].of} · last ${S.kq[kCat].last}/${S.kq[kCat].of}`:""}</span></div><div id="kdet"></div>
 <div class="kgrid">${d.ks.map(c=>`<button data-kk="${esc(c)}" aria-pressed="${c===kcSel}" aria-label="${esc(c)}, ${lvName(KLVL[c]||0)}, in ${d.by[c].length} words${S.kanji[c]?", seen":""}">${esc(c)}<small>${S.kanji[c]?"✓ ":""}${lvName(KLVL[c]||0)} · ${d.by[c].length}</small></button>`).join("")}</div>${d.ks.length?"":'<p class="mute">No kanji at this level in this group. Pick another level or All.</p>'}`;
 bindLv(V);
 $("#kquiz").onclick=()=>kQuiz(kCat);$("#kquiz").disabled=!d0.ks.length;$("#kwrite").disabled=!d.ks.length;$("#kwrite").onclick=()=>{const c=kCat;kWrite(d.ks,KCATS.find(x=>x[0]===c)[1]+(kLv==="all"?"":" · N"+kLv),d.by,()=>{kView="cat";kCat=c;renderKanji()})};
 V.querySelectorAll("[data-kc]").forEach(b=>b.onclick=()=>{kCat=b.dataset.kc;kcSel=null;renderKanji()});
 V.querySelectorAll("[data-kk]").forEach(b=>b.onclick=()=>{kcSel=b.dataset.kk;renderKanji();$("#kdet").scrollIntoView({block:"nearest"})});
 if(kcSel&&d.by[kcSel]){const ws=d.by[kcSel];
  const wsF=ws.filter(w=>lvWordOk(wLv(w)));
  $("#kdet").innerHTML=`<div class="card" style="margin-bottom:14px"><div class="ctop read"><span style="font-size:22px">${esc(kcSel)}</span><span>${lvName(KLVL[kcSel]||0)} · ${ws.length} word${ws.length>1?"s":""} in this group</span></div><div class="cbody"><div class="kwrap" id="kwt"><div class="kwbox"></div></div><h3>Words with ${esc(kcSel)}</h3>${wsF.map((w,i)=>`<div class="drow"><button data-kcs="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(w.jp)}</div><div class="small mute">${esc(w.en)} · <span class="tag" style="margin:0">${lvName(wLv(w))}</span></div></div></div>`).join("")||`<p class="mute small">None at N${kLv} or easier in this group.</p>`}<div id="kcmb"></div></div></div>`;
  writer(kcSel,$("#kwt .kwbox"));
  $("#kdet").querySelectorAll("[data-kcs]").forEach(b=>b.onclick=()=>say(wsF[+b.dataset.kcs].jp));
  seenK(...wsF.map(w=>w.jp));kCombos(kcSel,ws.map(w=>plain(w.jp)));
 }
}
/* kanji category quiz: 10 questions, mixing reading, meaning and "which kanji is missing" */
function kQuiz(cat){
 const V=$("#v-kanji"),d=kcData(cat),name=KCATS.find(c=>c[0]===cat)[1];
 const pool=[];const seenW=new Set();d.ks.forEach(k=>d.by[k].forEach(w=>{if(!seenW.has(w.jp)){seenW.add(w.jp);pool.push(w)}}));
 const qs=shuffle(pool.slice()).slice(0,10);let i=0,score=0;const missed=[];
 const pick=(arr,n,not)=>shuffle(arr.filter(x=>!not(x))).filter((x,j,a)=>a.indexOf(x)===j).slice(0,n);
 const back=()=>{kView="cat";kCat=cat;renderKanji()};
 const ask=()=>{
  if(i>=qs.length)return end();
  const w=qs[i],P=plain(w.jp),ks=[...P].filter(c=>KJW.test(c)&&c!=="々"),t=["read","mean","fill"][Math.floor(Math.random()*3)];
  let label,prompt,choices;
  if(t==="read"){label="How do you read it?";prompt=`<div class="jp huge" lang="ja">${esc(P)}</div>`;
   const R=kana(w.jp),near=pool.map(x=>kana(x.jp)).filter(r=>Math.abs(r.length-R.length)<=2),others=pick(near.length>=4?near:pool.map(x=>kana(x.jp)),3,r=>r===R);choices=shuffle([[true,kana(w.jp)],...others.map(r=>[false,r])])}
  else if(t==="mean"){label="What does it mean?";prompt=`<div class="jp huge" lang="ja">${esc(P)}</div>`;
   const others=pick(pool.map(x=>x.en),3,e=>e===w.en);choices=shuffle([[true,w.en],...others.map(e=>[false,e])])}
  else{label="Which kanji is missing?";const k=ks[Math.floor(Math.random()*ks.length)];
   prompt=`<div class="jp huge" lang="ja">${esc(P.replace(k,"＿"))}</div><p class="mute">${esc(kana(w.jp))} · ${esc(w.en)}</p>`;
   const others=pick(d.ks,3,c=>c===k||P.includes(c));choices=shuffle([[true,k],...others.map(c=>[false,c])])}
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="kback"><i class="ic i-arrow-left"></i>${esc(name)}</button></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><div class="card"><div class="ctop place"><span>${esc(name)} kanji · ${label}</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${prompt}<div class="opts">${choices.map((c,j)=>`<button data-c="${j}"${t==="fill"?' style="font-size:26px"':""}>${esc(c[1])}</button>`).join("")}</div><div id="rev"></div></div></div>`;
  $("#kback").onclick=back;
  V.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=choices[+b.dataset.c][0];
   box.querySelectorAll("button").forEach(x=>{if(choices[+x.dataset.c][0])x.classList.add("right")});if(!ok){b.classList.add("bad");missed.push(w)}else score++;
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b><span lang="ja">${esc(P)}</span> (${esc(kana(w.jp))}) = ${esc(w.en)}${!ok&&w.v?"<br>Added to your reviews until you get it right.":""}</div><div class="row"><button class="pri" id="knx">${i+1<qs.length?"Next":"See score"}</button><button id="krp"><i class="ic i-volume-2"></i>Play</button></div>`;
   seenK(w.jp);say(w.jp);$("#krp").onclick=()=>say(w.jp);$("#knx").onclick=()=>{i++;ask()};$("#knx").focus()});
 };
 const end=()=>{
  const prev=S.kq[cat];S.kq[cat]={best:Math.max(score,prev?prev.best:0),last:score,of:qs.length,date:ymd()};
  missed.forEach(w=>{if(!w.v)return;const id=VID(w.v);if(S.items[id]){S.items[id].due=Date.now();S.items[id].relearn=true}else{vAdd(id);S.items[id].relearn=true}delete S.vKnown[id]});
  save();
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="kback"><i class="ic i-arrow-left"></i>${esc(name)}</button></div><div class="card"><div class="ctop place"><span>${esc(name)} kanji quiz</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p><p class="mute">Best ${S.kq[cat].best}/${qs.length}</p>${missed.length?`<p><b>Missed:</b></p>${missed.map(w=>`<div lang="ja" style="margin:4px 0">${ruby(w.jp)} <span class="mute">${esc(w.en)}</span></div>`).join("")}<p class="small mute">Words from Tango are now in your reviews until you get them right.</p>`:"<p>Perfect.</p>"}<div class="row"><button class="pri" id="kagain">Another quiz</button><button id="kdone">Done</button></div></div></div>`;
  $("#kback").onclick=back;$("#kdone").onclick=back;$("#kagain").onclick=()=>kQuiz(cat);
 };
 ask();
}
/* ---------- kanji writing practice: watch → trace → from memory ---------- */
/* on a short screen, scroll so the pad and its buttons are both in view, without hiding the pad's top under the tabs */
function kFit(V){requestAnimationFrame(()=>{const svg=V.querySelector(".ksvg"),act=V.querySelector(".kact"),nav=$("#tabs"),h=nav&&getComputedStyle(nav).position!=="static"?nav.getBoundingClientRect().bottom:0,s=svg.getBoundingClientRect(),a=act.getBoundingClientRect(),over=a.bottom+8-innerHeight;if(over>0)window.scrollBy(0,Math.min(over,s.top-h-8))})}
/* a word to cue the kanji in the memory step: group words, then app words, then common compounds */
async function kCue(ch,words){
 const ok=w=>plain(w.jp).length>1&&plain(w.jp).length<=6;
 let ws=(words||[]).concat(kApp(ch)).filter(ok);
 if(!ws.length){const C=await kcmbLoad();ws=((C||{})[ch]||[]).map(x=>({jp:`{${x[0]}|${x[1]}}`,en:x[2]})).filter(ok)}
 return ws.length?ws.sort((a,b)=>plain(a.jp).length-plain(b.jp).length).slice(0,4)[Math.floor(Math.random()*Math.min(4,ws.length))]:null;
}
/* ks: kanji to draw from, name: group label, by: {kanji:[words]} or null, back: return to the tab */
/* one shared switch: tracing (watch + trace before writing from memory) is off unless turned on */
const kwTraceBtn=()=>`<button type="button" class="kwtog" aria-pressed="${!!S.kwTrace}">Tracing: ${S.kwTrace?"On":"Off"}</button>`;
/* o: {V: container, cue: {jp,en} word to cue every kanji, direct: skip the "how many" screen} */
function kWrite(ks,name,by,back,o={}){
 const V=o.V||$("#v-kanji");
 const top=(right,body)=>{V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="kback"><i class="ic i-arrow-left"></i>${esc(name)}</button></div>${body.bar||""}<div class="card"><div class="ctop read"><span>Writing practice · ${esc(name)}</span><span>${right}</span></div><div class="cbody">${body.html}</div></div>`;$("#kback").onclick=back;const nav=$("#tabs"),h=nav?nav.getBoundingClientRect().height:0;window.scrollTo(0,Math.max(0,V.getBoundingClientRect().top+scrollY-h-8))};
 const st=c=>S.kwp[c];
 /* never practiced first, then the ones you missed, then the oldest */
 const order=()=>shuffle(ks.slice()).sort((a,b)=>{const x=st(a),y=st(b);if(!x!==!y)return x?1:-1;if(!x)return 0;if(!x.ok!==!y.ok)return x.ok?1:-1;return x.d.localeCompare(y.d)});
 const doneN=ks.filter(st).length;
 if(o.direct){run(ks);return}
 top(`${ks.length} kanji`,{html:`<p class="prompt">Practice writing</p><p class="mute">${S.kwTrace?"For each kanji: <b>1</b> watch the strokes, <b>2</b> trace over the guide, <b>3</b> write it from memory with a word as the cue.":"Write each kanji from memory, with a word as the cue. Turn tracing on to watch and trace it first."} Kanji you haven’t practiced come first, then ones you missed.</p><div class="row" style="margin:0 0 6px">${kwTraceBtn()}</div><p class="small mute">${doneN} of ${ks.length} practiced in this group.</p><h3>How many?</h3><div class="row">${[5,10,20].map(n=>`<button class="${n===5?"pri":""}" data-kwn="${n}"${n>ks.length&&n!==5?" disabled":""}>${Math.min(n,ks.length)} kanji</button>`).join("")}</div>`});
 V.querySelectorAll("[data-kwn]").forEach(b=>b.onclick=()=>run(order().slice(0,+b.dataset.kwn)));
 V.querySelector(".kwtog").onclick=()=>{S.kwTrace=!S.kwTrace;save();kWrite(ks,name,by,back,o)};
 function run(list){
  let i=0;const res=[];
  const one=async()=>{
   if(i>=list.length)return end();
   const ch=list[i],d=await strokes(ch);
   if(!d){res.push({ch,skip:1});i++;return one()}
   const P=d[0],cue=o.cue||await kCue(ch,by&&by[ch]);
   const steps=s=>`<div class="row" style="justify-content:center;align-items:center;margin:0">${S.kwTrace?`<ol class="kstep" aria-label="Step ${s+1} of 3">${["Watch","Trace","From memory"].map((t,j)=>`<li class="${j===s?"on":j<s?"done":""}">${j<s?"✓":j+1} ${t}</li>`).join("")}</ol>`:'<ol class="kstep"><li class="on">From memory</li></ol>'}${kwTraceBtn()}</div>`;
   const bar=`<div class="bar" aria-hidden="true"><i style="width:${Math.round(i/list.length*100)}%"></i></div>`;
   const shell=(s,head)=>{top(`${i+1} / ${list.length}`,{bar,html:steps(s)+head+'<svg class="ksvg" viewBox="0 0 109 109" role="img"></svg><p class="kmsg small" aria-live="polite"></p><div class="row kact" style="justify-content:center"></div>'});V.querySelector(".kwtog").onclick=()=>{S.kwTrace=!S.kwTrace;save();start()};const sv=V.querySelector(".ksvg"),ac=V.querySelector(".kact");kFit(V);return[sv,V.querySelector(".kmsg"),ac]};
   const cueHTML=hide=>cue?`<p class="jp" lang="ja" style="text-align:center;margin:10px 0 0">${hide?esc(plain(cue.jp).split(ch).join("＿")):esc(plain(cue.jp))}</p><p class="mute small" style="text-align:center">${esc(kana(cue.jp))} · ${esc(cue.en)}</p>`:"";
   /* 1 watch */
   const watch=()=>{
    const [svg,msg,act]=shell(0,`<p class="jp huge" lang="ja" style="text-align:center;margin:8px 0 0">${esc(ch)}</p>${cueHTML(false)}`);
    svg.innerHTML=P.map(p=>`<path d="${p}" class="kg2"/>`).join("")+P.map(p=>`<path d="${p}" class="ks"/>`).join("");
    const ps=[...svg.querySelectorAll(".ks")];let t=0;
    act.innerHTML='<button id="kwr">Replay</button><button class="pri" id="kwn">Next: trace</button>';
    const anim=()=>{clearTimeout(t);ps.forEach(p=>{const L=p.getTotalLength();p.style.transition="none";p.style.strokeDasharray=L;p.style.strokeDashoffset=RMO?0:L});
     if(RMO){msg.textContent=`${P.length} strokes. Animation is off (reduced motion).`;return}
     let k=0;const step=()=>{if(k>=ps.length){msg.textContent=`${P.length} stroke${P.length>1?"s":""}. Ready to trace?`;return}const p=ps[k],L=p.getTotalLength(),dur=Math.max(300,L*12);p.getBoundingClientRect();p.style.transition=`stroke-dashoffset ${dur}ms linear`;p.style.strokeDashoffset=0;msg.textContent=`Stroke ${k+1} of ${ps.length}`;k++;t=setTimeout(step,dur+200)};t=setTimeout(step,300)};
    $("#kwr").onclick=anim;$("#kwn").onclick=()=>{clearTimeout(t);trace()};anim();if(cue)say(cue.jp);
   };
   /* 2 trace */
   const trace=()=>{
    const [svg,msg,act]=shell(1,`<p class="mute" style="text-align:center;margin:8px 0 0">Trace <b lang="ja">${esc(ch)}</b> over the gray guide.</p>`);
    act.innerHTML='<button id="kwh">Show next stroke</button><button id="kww">Watch again</button>';
    const T=kTracer(svg,P,{guide:true,msg,onDone:m=>{msg.textContent=m?`Traced, with ${m} retr${m>1?"ies":"y"}. Now from memory.`:"Traced perfectly. Now from memory.";act.innerHTML='<button id="kwt">Trace again</button><button class="pri" id="kwm">Next: from memory</button>';$("#kwt").onclick=trace;$("#kwm").onclick=mem;$("#kwm").focus()}});
    $("#kwh").onclick=()=>T.hint();$("#kww").onclick=watch;
   };
   /* 3 from memory */
   const mem=()=>{
    const [svg,msg,act]=shell(2,cue?`<p class="mute" style="text-align:center;margin:8px 0 0">Write the missing kanji.</p>${cueHTML(true)}`:`<p class="mute" style="text-align:center;margin:8px 0 0">${S.kwTrace?"Write the kanji you just traced":`Write <b lang="ja">${esc(ch)}</b>`} (${P.length} strokes).</p>`);
    act.innerHTML='<button id="kwh">Hint: next stroke</button>';
    const T=kTracer(svg,P,{guide:false,msg,onDone:(m,h)=>{
     const ok=!m&&!h;res.push({ch,ok,m,h,cue});
     const p=S.kwp[ch]||{n:0,good:0};S.kwp[ch]={n:p.n+1,good:p.good+(ok?1:0),ok,d:ymd()};seenK(ch);save();
     T.showGuide();
     msg.innerHTML=ok?"<b>Perfect from memory.</b>":`<b>Done</b> with ${m} mistake${m===1?"":"s"} and ${h} hint${h===1?"":"s"}. It’ll come first next time.`;
     act.innerHTML=`<button id="kwa">Try again</button><button class="pri" id="kwx">${i+1<list.length?"Next kanji":"See results"}</button>`;
     $("#kwa").onclick=()=>{res.pop();mem()};$("#kwx").onclick=()=>{i++;one()};$("#kwx").focus();if(cue)say(cue.jp);
    }});
    $("#kwh").onclick=()=>T.hint();
   };
   const start=()=>S.kwTrace?watch():mem();
   start();
  };
  const end=()=>{
   const r=res.filter(x=>!x.skip),good=r.filter(x=>x.ok).length,miss=r.filter(x=>!x.ok).map(x=>x.ch);
   top(`${good} / ${r.length} perfect`,{html:`<p class="prompt">${good} of ${r.length} written perfectly from memory</p>${r.map(x=>`<div class="drow"><span lang="ja" style="font-size:28px">${esc(x.ch)}</span><div><div class="j">${x.ok?"✓ Perfect":`${x.m} mistake${x.m===1?"":"s"} · ${x.h} hint${x.h===1?"":"s"}`}</div>${x.cue?`<div class="m" lang="ja">${ruby(x.cue.jp)} <span class="mute">${esc(x.cue.en)}</span></div>`:""}</div><span></span></div>`).join("")}${res.some(x=>x.skip)?'<p class="small mute">Some kanji were skipped because their stroke data couldn’t load.</p>':""}
   <div class="row">${miss.length?`<button class="pri" id="kwre">Redo the ${miss.length} missed</button>`:""}<button class="${miss.length?"":"pri"}" id="kwag">${o.direct?"Practice again":"New session"}</button><button id="kwd">Done</button></div>`});
   if(miss.length)$("#kwre").onclick=()=>run(miss);
   $("#kwag").onclick=()=>kWrite(ks,name,by,back,o);$("#kwd").onclick=back;
  };
  one();
 }
}
function renderKanji(){
 const V=$("#v-kanji");let ks=Object.keys(S.kanji);
 if(kView===null)kView=ks.length?"seen":"cat";
 const tabs=`<div class="row" role="group" aria-label="Kanji view" style="margin:0 0 6px"><button type="button" class="obc${kView==="seen"?" on":""}" data-kv="seen" aria-pressed="${kView==="seen"}">Seen (${ks.length})</button><button type="button" class="obc${kView==="cat"?" on":""}" data-kv="cat" aria-pressed="${kView==="cat"}">By category</button><button type="button" class="obc${kView==="jlpt"?" on":""}" data-kv="jlpt" aria-pressed="${kView==="jlpt"}">By JLPT level</button></div>`;
 const bindTabs=()=>V.querySelectorAll("[data-kv]").forEach(b=>b.onclick=()=>{kView=b.dataset.kv;renderKanji()});
 if(kView==="cat"){renderKanjiCats(V,tabs);bindTabs();return}
 if(kView==="jlpt"){renderKanjiLv(V,tabs);bindTabs();return}
 if(!ks.length){V.innerHTML=tabs+'<h2>Kanji you’ve seen</h2><p class="mute">Every kanji the app shows you in lessons, reviews, the placement test and dialogues collects here. None yet. Start a session, or learn by category.</p>';bindTabs();return}
 const kAll=ks.length,cnt={all:kAll};ks.forEach(k=>{const l=KLVL[k];if(l)cnt[l]=(cnt[l]||0)+1});
 ks=ks.filter(lvKanjiOk);
 ks.sort(kSort==="most"?(a,b)=>S.kanji[b].n-S.kanji[a].n:kSort==="old"?(a,b)=>S.kanji[a].f.localeCompare(S.kanji[b].f):(a,b)=>S.kanji[b].f.localeCompare(S.kanji[a].f));
 V.innerHTML=tabs+lvChips(cnt)+`<h2>Kanji you’ve seen: ${ks.length}${kLv==="all"?"":" at N"+kLv}</h2><p class="mute small">Everything shown in lessons, reviews, the placement test and dialogues (not the Phrases list). Tap one to see the words it appeared in.</p>
 <div class="filters"><button class="pri" id="kwrite"><i class="ic i-pencil"></i>Practice writing</button><select id="ksort" aria-label="Sort kanji"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="most">Most seen</option></select></div>
 <div id="kdet"></div><div class="kgrid">${ks.map(c=>`<button data-k="${esc(c)}" aria-pressed="${c===kSel}" aria-label="${esc(c)}, seen ${S.kanji[c].n} times">${esc(c)}<small>${lvName(KLVL[c]||0)} · ×${S.kanji[c].n}</small></button>`).join("")}</div>${ks.length?"":`<p class="mute">None seen at N${kLv} yet. Try By JLPT level to learn them.</p>`}`;
 bindTabs();bindLv(V);$("#kwrite").disabled=!ks.length;$("#kwrite").onclick=()=>kWrite(ks,"Seen kanji"+(kLv==="all"?"":" · N"+kLv),null,()=>{kView="seen";renderKanji()});$("#ksort").value=kSort;$("#ksort").onchange=e=>{kSort=e.target.value;renderKanji()};
 V.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{kSel=b.dataset.k;renderKanji();$("#kdet").scrollIntoView({block:"nearest"})});
 if(kSel&&S.kanji[kSel]){const e=S.kanji[kSel];
  $("#kdet").innerHTML=`<div class="card" style="margin-bottom:14px"><div class="ctop read"><span style="font-size:22px">${esc(kSel)}</span><span>first seen ${esc(e.f)} · seen ×${e.n}</span></div><div class="cbody"><div class="kwrap" id="kwt"><div class="kwbox"></div></div><h3>Words it appeared in</h3>${e.w.length?e.w.map(w=>{const x=S.kw[w]||{};return `<div class="drow"><button data-say="${esc(x.r||w)}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j"><ruby class="on">${esc(w)}<rt>${esc(x.r||"")}</rt></ruby></div>${(()=>{const L=lexOf(w);return L?`<div class="wbw">${L[0]!==w?`<span class="as">in ${esc(L[0])}</span> `:""}${posHTML(L[3])}</div>`:""})()}<div class="m">in: ${esc(x.p||"")}</div></div><span></span></div>`}).join(""):'<p class="mute">Seen on its own; no word reading recorded yet.</p>'}<div id="kcmb"></div></div></div>`;
  writer(kSel,$("#kwt .kwbox"));$("#kdet").querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>say(b.dataset.say));kCombos(kSel,e.w)}
}
/* every kanji on one JLPT list, in the list's order (commonest first) */
function renderKanjiLv(V,tabs){
 if(kLv==="all")kLv=5;
 const ks=[...KLV[kLv]],seenN=ks.filter(k=>S.kanji[k]).length,cnt={};[5,4,3,2,1].forEach(l=>cnt[l]=KLV[l].length);
 V.innerHTML=tabs+lvChips(cnt,true)+`<h2>JLPT N${kLv}: ${ks.length} kanji</h2><p class="mute small">${seenN} of ${ks.length} seen. Commonest first. Tap one for stroke order and words. Words are N${kLv} or easier.</p><div class="row" style="margin:0 0 10px"><button class="pri" id="kwrite"><i class="ic i-pencil"></i>Practice writing</button><span class="small mute" style="align-self:center">${ks.filter(k=>S.kwp[k]).length} of ${ks.length} practiced</span></div><div id="kdet"></div>
 <div class="kgrid">${ks.map(c=>`<button data-kl="${esc(c)}" aria-pressed="${c===kSel}" aria-label="${esc(c)}${S.kanji[c]?", seen":""}">${esc(c)}<small>${S.kanji[c]?"✓":"&nbsp;"}</small></button>`).join("")}</div>
 <p class="small mute">JLPT levels from Jonathan Waller’s JLPT Resources (tanos.co.uk), CC BY. Words from JMdict (EDRDG), CC BY-SA 4.0.</p>`;
 bindLv(V);
 {const l=kLv;$("#kwrite").onclick=()=>kWrite(ks,"JLPT N"+l,null,()=>{kView="jlpt";kLv=l;renderKanji()})}
 V.querySelectorAll("[data-kl]").forEach(b=>b.onclick=()=>{kSel=b.dataset.kl;renderKanji();$("#kdet").scrollIntoView({block:"nearest"})});
 if(kSel&&ks.includes(kSel)){
  $("#kdet").innerHTML=`<div class="card" style="margin-bottom:14px"><div class="ctop read"><span style="font-size:22px">${esc(kSel)}</span><span>N${kLv}${S.kanji[kSel]?" · seen ×"+S.kanji[kSel].n:""}</span></div><div class="cbody"><div class="kwrap" id="kwt"><div class="kwbox"></div></div><div id="kcmb"></div></div></div>`;
  writer(kSel,$("#kwt .kwbox"));kCombos(kSel,[]);
 }
}

/* ---------- tutor + settings ---------- */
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
function renderTutor(){
 const V=$("#v-tutor");
 V.innerHTML=`<h2>Practice with your tutor</h2><p>Open a chat with the <b>japanese-tutor</b> Skill turned on and say <i>"Let's practice"</i>. If the tutor can't read your progress on its own, copy this and paste it in.</p><textarea id="sum" readonly>${esc(summary())}</textarea><div class="row"><button class="pri" id="cp">Copy progress</button><span id="cpm" class="mute small"></span></div>
 <h2>Settings</h2>
 
 <div class="set"><label for="kaf">Kanji choices while typing</label><select id="kaf"><option value="1" ${S.kaf!==false?"selected":""}>On</option><option value="0" ${S.kaf===false?"selected":""}>Off</option></select></div>
 <div class="set"><label for="rom">Turn typed romaji into kana</label><select id="rom"><option value="1" ${S.romaji?"selected":""}>On</option><option value="0" ${S.romaji?"":"selected"}>Off (I use a Japanese keyboard)</option></select></div>
 <div class="set"><label for="sch">Color scheme</label><select id="sch">${Object.entries(SCHEMES).map(([k,v])=>`<option value="${k}" ${k===(S.scheme||"matcha")?"selected":""}>${esc(v.n)}</option>`).join("")}</select></div>
 <div class="set"><label for="va">Voice A</label><span class="row" style="margin:0"><select id="va"></select><button data-test="va">Test</button></span></div>
 <div class="set"><label for="vb">Voice B <span class="mute small">(alternates with A; the second speaker in dialogues)</span></label><span class="row" style="margin:0"><select id="vb"></select><button data-test="vb">Test</button></span></div>
 <details class="note"><summary><b>Get better Mac voices (free)</b></summary><ol class="small">
 <li>Open <b>System Settings → Accessibility → Read &amp; Speak</b> (called <b>Spoken Content</b> on older macOS). Can't find it? Type <b>system voice</b> in the System Settings search box.</li>
 <li>Next to <b>System voice</b>, open the menu and choose <b>Manage Voices…</b></li>
 <li>Pick <b>Japanese</b>, then download <b>Kyoko (Enhanced)</b> (female) and <b>Otoya (Enhanced)</b> (male). Premium versions, if listed, sound even better.</li>
 <li>Quit and reopen Claude (or your browser), then choose them here as Voice A and B. Voices marked ★ are the higher-quality ones.</li></ol>
 <p class="small mute">Mac voices live on each device, so set them again on a new computer. If a chosen voice isn’t on a device, that device uses its default Japanese voice.</p></details>
 <div class="set"><label for="rt">Voice speed</label><select id="rt">${[[.75,"Slow"],[.9,"Relaxed"],[1,"Natural"],[1.15,"Fast"]].map(([v,l])=>`<option value="${v}" ${v===S.rate?"selected":""}>${l}</option>`).join("")}</select></div>
 <div class="set"><span>Redo placement test${S.placement?` <span class="mute small">(last: ${S.placement.score}/${S.placement.of} on ${S.placement.date})</span>`:""}</span><button id="rp2">Redo</button></div>
 <div class="set"><span>Erase all progress</span><button class="red" id="rs">Reset</button></div>
 <h2>Why this works</h2><ul class="small">
 <li><b>Spaced repetition</b>: each phrase returns just before you'd forget it, the strongest-evidence memory technique.</li>
 <li><b>Active recall</b>: you produce Japanese from English instead of picking tiles, which builds speaking far better than recognizing.</li>
 <li><b>Whole phrases, not lone words</b>: you learn what people actually say, with casual forms beside them.</li>
 <li><b>Lots of real input you can mostly follow</b>: dialogues at your level and real media.</li>
 <li><b>Feedback on your own sentences</b>: Claude checks what you type and the tutor corrects your speaking.</li></ul>`;
 $("#cp").onclick=async()=>{try{await navigator.clipboard.writeText(summary());$("#cpm").textContent="Copied."}catch(e){$("#sum").select();$("#cpm").textContent="Selected — press Ctrl/Cmd+C."}};

 $("#rom").onchange=e=>{S.romaji=e.target.value==="1";save()};$("#kaf").onchange=e=>{S.kaf=e.target.value==="1";save()};
 $("#rt").onchange=e=>{S.rate=+e.target.value;save()};
 $("#sch").onchange=e=>{S.scheme=e.target.value;applyScheme();save()};
 const fillV=()=>{const opts=(tts?CV.map(([k,l])=>`<option value="claude:${k}">${esc(l)}</option>`).join(""):"")+jaVoices().map(v=>`<option value="sys:${esc(v.voiceURI)}">${esc(vLabel(v))}</option>`).join("");
  ["va","vb"].forEach(k=>{const el=$("#"+k);if(!el)return;el.innerHTML=opts||'<option value="">No Japanese voice found</option>';if([...el.options].some(o=>o.value===S[k]))el.value=S[k];else{const o=document.createElement("option");o.value=S[k];o.textContent=S[k].startsWith("claude:")?"Claude voice (not available here)":"Saved voice (not on this device)";el.prepend(o);el.value=S[k]}})};
 fillV();refillV=fillV;try{speechSynthesis.onvoiceschanged=fillV}catch(e){}
 ["va","vb"].forEach(k=>$("#"+k).onchange=e=>{S[k]=e.target.value;save()});
 V.querySelectorAll("[data-test]").forEach(b=>b.onclick=()=>speakWith(S[b.dataset.test],"いらっしゃいませ。何名様ですか？"));
 $("#rp2").onclick=()=>{S.placed=false;save();show("today")};
 $("#rs").onclick=()=>{const d=document.createElement("div");d.className="dlg";d.innerHTML='<div role="dialog" aria-modal="true"><p><b>Erase all progress?</b> This can\'t be undone.</p><div class="row"><button class="red" id="yy">Erase</button><button id="nn">Cancel</button></div></div>';document.body.append(d);
  d.querySelector("#nn").onclick=()=>d.remove();d.querySelector("#yy").onclick=()=>{S.items={};S.log={};S.kanji={};S.gDone=[];S.gScores={};S.jScores={};S.inp={goal:15,log:{},notes:[],timer:null};S.gDate=null;S.cDone=[];S.cLast=null;S.kw={};S.theme=null;S.placed=false;S.ach={};S.ax={ob:0,owl:0,bird:0,pd:{}};S.achInit=false;save();d.remove();show("today")}};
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
function achStrip(){
 let nx;try{nx=achNext(achAll(),3)}catch(e){return""}if(!nx.length)return"";
 return `<p class="small" style="margin:14px 0 6px"><b>Next badges</b> <span class="mute">· tap to see them all</span></p><div class="achstrip">${nx.map(x=>`<button type="button" class="achmini" data-badges style="--tc:${tcol(x.tier+1)}">${medal(x,true)}<span style="flex:1"><b>${esc(x.a.n)}</b><span class="small mute">${fmtN(x.v)} / ${fmtN(x.nx)} ${esc(x.a.u)}</span><span class="bar" aria-hidden="true"><i style="width:${Math.round(x.pct*100)}%"></i></span></span></button>`).join("")}</div>`;
}
document.addEventListener("click",e=>{
 if(e.target.closest("[data-badges],#rankb"))show("badges");
 const b=e.target.closest('[data-oba="play"],[data-oba="rand"],[data-bla="play"],[data-bla="rand"]');if(b){S.ax.ob++;save()}
});

/* ---------- tabs ---------- */
function show(t){
 document.querySelectorAll("#tabs button").forEach(b=>{b.setAttribute("aria-current",b.dataset.t===t);if(b.dataset.t===t)b.scrollIntoView({block:"nearest",inline:"nearest"})});
 ["today","badges","deck","tango","media","library","culture","quiz","build","rp","kanji","tutor"].forEach(v=>$("#v-"+v).classList.toggle("hidden",v!==t));
 if(t==="today"&&!["session","listen","grammar","culture"].includes(phase))home();
 if(t==="deck")renderDeck();if(t==="tango")renderTango();if(t==="kanji")renderKanji();if(t==="library")renderLibrary();if(t==="build")renderBuild();if(t==="rp")renderRoleplay();if(t==="culture")renderCulture();if(t==="quiz")renderQuiz();if(t==="media")renderMedia();if(t==="tutor")renderTutor();if(t==="badges")renderBadges();
}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>show(b.dataset.t));
document.addEventListener("click",e=>{if(e.target.closest("[data-home]")){if(typeof stopSpeech==="function")stopSpeech();phase="home";show("today")}});
document.addEventListener("click",e=>{const r=e.target.closest("ruby");if(r&&!r.closest(".board"))r.classList.toggle("on")});
document.addEventListener("keydown",e=>{const r=e.target.closest&&e.target.closest("ruby");if(r&&(e.key==="Enter"||e.key===" ")){e.preventDefault();r.classList.toggle("on")}
 if(phase==="session"&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`[data-g="${e.key}"]`);if(b)b.click()}});

/* what the React parts call back into (see react/legacyHooks.js) */
H.say=say;H.seenK=seenK;H.cultureOpened=()=>{phase="home"};
H.cultureRead=c=>{if(c.id===plan().c)S.cLast=ymd();logLesson("c:"+c.id)};
renderBoard();home();

/* ---------- capabilities ---------- */
if(window.claude&&claude.use){
 claude.use("sample").then(s=>{sample=s}).catch(()=>{});
 claude.use("tts").then(t=>{tts=t;if(t)refillV()}).catch(()=>{});
 claude.use("db").then(async d=>{
  if(!d)return;db=d;
  const timer=setTimeout(()=>{$("#sync").textContent="Couldn't reach your Claude account; progress is saved in this browser."},10000);
  try{
   const snap=await db.doc("progress/main").get();
   if(snap.metadata&&snap.metadata.fromCache){clearTimeout(timer);return}
   clearTimeout(timer);
   if(snap.exists){const r=snap.data();if(r.savedAt>S.savedAt){try{Object.assign(S,JSON.parse(r.state));applyScheme();fillDefaults();Object.keys(S.rpw).forEach(registerRP);Object.keys(S.items).forEach(registerConj);Object.keys(S.items).forEach(registerJ);localStorage.setItem(KEY,JSON.stringify(S));renderBoard();notify();if(phase==="home")home()}catch(e){}}}
   remoteReady=true;$("#sync").textContent="Progress syncs to your Claude account · tutor can read it.";
   if(S.savedAt&&(!snap.exists||S.savedAt>snap.data().savedAt))pushRemote();
  }catch(e){clearTimeout(timer)}
 }).catch(()=>{});
}
}
