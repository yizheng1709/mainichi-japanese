/* The progress summary for the tutor skill: pasted into a chat, and sent with account sync */
import { S, statusOf, VID } from './store';
import { ITEM } from './items';
import { streak } from './srs';
import { achRank } from '../badges/achievements';
import { D, TAGS } from '../data/phrases';
import { VOC } from '../data/vocab';
import { VLIST } from '../tango/lists';
import { G } from '../data/grammar';
import { C } from '../data/culture';
import { RP } from '../data/roleplays';
import { KCATS } from '../kanji/levels';
import { plain } from '../lib/japanese';
import { ymd } from '../lib/util';
import { themeToday, grammarToday, grammarDoneToday } from '../plan/plan';
import { inpSummary } from '../media/input';
export function summary(){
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
STICKY CARDS (forgotten 4+ times; use the memory hook if there is one): ${(()=>{const l=Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].leech);return l.map(id=>f(id)+(S.lh[id]&&S.lh[id].t?" [hook: "+S.lh[id].t+"]":"")).join("; ")||"none"})()}
SHADOWING & DICTATION (last 7 days): ${(()=>{const d=[...Array(7)].map((_,i)=>{const x=new Date();x.setDate(x.getDate()-i);return ymd(x)});const sh=d.reduce((n,k)=>n+(S.shd[k]||0),0),dn=d.reduce((n,k)=>n+((S.dct[k]||{}).n||0),0),dk=d.reduce((n,k)=>n+((S.dct[k]||{}).ok||0),0);return sh+" phrases shadowed; dictation "+dk+"/"+dn+" exactly right"})()}
KANJI SEEN (${Object.keys(S.kanji).length}): ${Object.keys(S.kanji).join("")||"none"}`;
}
