/* The original single-file app, being split into modules and React components piece by piece. */
import { RP } from "./data/roleplays";
import { $ } from "./lib/dom";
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

/* ---------- Tango (単語): the tab is React (tango/); its words are reviewable items ---------- */
/* ---------- order builder: tap options, the full order builds itself ---------- */
const obBtn=it=>OBFOR[it.id]?`<div class="obbox"><button type="button" class="obopen" data-ob="${OBFOR[it.id]}"><i class="ic i-blocks"></i>Build a full order</button><div class="obwrap"></div></div>`:"";
document.addEventListener("click",e=>{const b=e.target.closest("[data-ob]");if(!b)return;const w=b.parentElement.querySelector(".obwrap");
 if(w.firstChild){closeOrderBuilder(w);b.setAttribute("aria-expanded","false");return}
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
/* ---------- counters: number readings 1–10 for each counter, with the sound changes ---------- */
/* random builder cards in reviews: theme builders unlock at 3+ studied phrases in their theme; the haircut builder at 20 phrases overall */
function buildKeys(){const n=Object.keys(S.items);return Object.keys(BL).filter(k=>BL[k].tag?n.filter(id=>ITEM[id]&&ITEM[id].tag===BL[k].tag).length>=3:n.length>=20)}

/* ---------- roleplay: the tab is React (roleplay/); words saved from it become review items ---------- */

/* ---------- grammar: one point a day; its drills join the reviews ---------- */
/* ---------- daily plan: Today suggests one lesson of each kind; any lesson can be done any time ---------- */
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
/* ---------- JLPT-style mini mocks: original questions in the official question formats ---------- */

/* ---------- word types + kanji stroke order ---------- */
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
/* ---------- grammar lesson pages ---------- */
function startGrammar(){const g=grammarToday();if(!g)return;show("library");openLesson(g)}
/* a culture lesson on Today (Done goes home) or in Lessons (Back goes to the list); the lesson is React */
function startCulture(c,fromLib){
 phase=fromLib?"home":"culture";
 const V=fromLib?$("#v-library"):T;
 V.innerHTML=(fromLib?'<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Lessons</button></div>':steps("culture"))+'<div class="lesson-host"></div>';
 if(fromLib)$("#back").onclick=renderLibrary;
 showCultureLesson(V.querySelector(".lesson-host"),c,{today:!fromLib,onDone:home});
}
/* ---------- culture tab: read as many as you like ---------- */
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
 T.innerHTML=steps("listen")+`<div class="card"><div class="ctop listen"><span>Listening</span><span>listen first, read later</span></div><div class="cbody" id="lb"><p class="mute">${caps.sample?"Claude is writing a dialogue at your level…":"Loading a dialogue…"}</p></div></div>`;
 let d=null;
 if(caps.sample){
  const known=Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].reps>0).map(id=>plain(ITEM[id].jp));
  const pool=shuffle(known).slice(0,25);
  try{
   const r=await caps.sample.json(`Write a short, natural Japanese dialogue for a learner who is relearning Japanese for travel and watching Japanese media. Use polite です/ます speech for speaker B (the traveler) and natural staff or local speech for A. Set it in a realistic situation in Japan: ${themeToday()&&!["basics","react","sign"].includes(themeToday())?"theme: "+TAGS[themeToday()]:"choose one: konbini, station, restaurant, café or izakaya, hotel, reservation by phone, shop, sightseeing, asking directions, chatting with a local"}. Use mainly these phrases the learner knows: ${pool.join(" / ")||"basic travel phrases"}. Add at most 3 new words. 6 to 8 lines, how real people talk, not textbook. Mark readings on every kanji word as {漢字|かな}, e.g. {駅|えき}. Return JSON only: {"title":"English scene title","lines":[{"s":"A" or "B","jp":"...","en":"English translation"}],"questions":[{"q":"English question about the content","o":["4 English options"],"a":index of correct option}]} with exactly 2 questions.`,{modelTier:"default"});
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
  if(both&&caps.tts){try{await caps.tts.speak(d.lines.map(l=>({text:kanaT(sayText(l[1])),voice:(l[0]==="A"?S.va:S.vb).slice(7),language:"ja"})),{rate:S.rate});return}catch(e){}}
  try{speechSynthesis.cancel()}catch(e){}
  for(const l of d.lines){const vid=l[0]==="A"?S.va:S.vb;if(vid.startsWith("claude:")&&caps.tts){try{await caps.tts.speak(kanaT(sayText(l[1])),{language:"ja",rate:S.rate,voice:vid.slice(7)});continue}catch(e){}}await sysSpeak(kanjiT(sayText(l[1])),vid.startsWith("sys:")?vid.slice(4):"",vid.startsWith("sys:")?0:(l[0]==="A"?1.2:.9))}
 };
 lb.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const q=d.qs[+b.dataset.q];const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;
  box.querySelectorAll("button").forEach((x,j)=>{if(j===q.a)x.classList.add("right")});if(+b.dataset.o!==q.a)b.classList.add("bad");
  if(++answered===d.qs.length){listenDone=true;$("#tx").classList.remove("hidden");logTx()}});
 const logTx=()=>{if(!d.logged){d.logged=1;seenK(...d.lines.map(l=>l[1]))}};
 $("#tr").onclick=()=>{$("#tx").classList.toggle("hidden");logTx()};$("#another").onclick=startListen;
}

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
H.say=say;H.seenK=seenK;H.registerRP=registerRP;
H.ITEM=ITEM;H.G=G;H.romajiInput=romajiInput;H.justComposed=justComposed;H.convert=convert;H.judge=judge;H.hasClaude=()=>!!caps.sample;H.claude=()=>caps.sample;
H.lessons={grammarToday,grammarDoneToday,themeToday,planP,pChunks,pDone,pStarted,loggedToday,cultureToday,logLesson,startPhraseLesson,grade,registerConj,registerJ,LV,PL_N,cultureOpenedFromLessons:()=>{phase="home"}};

H.summary=summary;H.speakWith=speakWith;H.show=show;
H.voiceOptions=()=>[...(caps.tts?CV.map(([k,l])=>({value:"claude:"+k,label:l})):[]),...jaVoices().map(v=>({value:"sys:"+v.voiceURI,label:vLabel(v)}))];
voices.changed=()=>H.voicesChanged();

H.cultureOpened=()=>{phase="home"};
H.cultureRead=c=>{if(c.id===plan().c)S.cLast=ymd();logLesson("c:"+c.id)};
renderBoard();home();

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
   if(snap.exists){const r=snap.data();if(r.savedAt>S.savedAt){try{Object.assign(S,JSON.parse(r.state));applyScheme();fillDefaults();Object.keys(S.rpw).forEach(registerRP);Object.keys(S.items).forEach(registerConj);Object.keys(S.items).forEach(registerJ);localStorage.setItem(KEY,JSON.stringify(S));renderBoard();notify();if(phase==="home")home()}catch(e){}}}
   remoteReady=true;$("#sync").textContent="Progress syncs to your Claude account · tutor can read it.";
   if(S.savedAt&&(!snap.exists||S.savedAt>snap.data().savedAt))pushRemote();
  }catch(e){clearTimeout(timer)}
 }).catch(()=>{});
}
}
