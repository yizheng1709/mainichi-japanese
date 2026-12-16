/* The daily plan: today's theme, phrase lesson, grammar and culture; the lesson log */
import { S, save } from "../state/store";
import { DAY, ymd } from "../lib/util";
import { C } from "../data/culture";
import { G } from "../data/grammar";
import { ORDER, TAGS } from "../data/phrases";
import { ITEM } from "../state/items";
import { todayLog } from "../state/srs";
export const themeToday=()=>S.themeDate===ymd()&&TAGS[S.theme]?S.theme:null;
export function newIds(){const t=themeToday();if(!t)return[];const c=pChunks(t)[planP(t)]||[];return c.filter(id=>!S.items[id])}
export function themeStats(t){const ids=ORDER.filter(id=>ITEM[id].tag===t);return{all:ids.length,started:ids.filter(id=>S.items[id]).length}}
export function newLeft(){return Math.max(0,S.newPerDay-todayLog().n)}
export const PL_N=10;
export const PCH={};
export function pChunks(t){if(PCH[t])return PCH[t];const ids=ORDER.filter(id=>ITEM[id].tag===t),o=[];for(let i=0;i<ids.length;i+=PL_N)o.push(ids.slice(i,i+PL_N));return PCH[t]=o}
export const pDone=(t,i)=>{const c=pChunks(t)[i];return !!c&&c.every(id=>S.items[id])};
export const pStarted=(t,i)=>{const c=pChunks(t)[i];return !!c&&c.some(id=>S.items[id])};
export function lToday(){if(!S.lDone||S.lDone.date!==ymd())S.lDone={date:ymd(),keys:[]};return S.lDone.keys}
export function logLesson(k){const a=lToday();if(!a.includes(k))a.push(k);save()}
export const loggedToday=k=>lToday().includes(k);
export function plan(){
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
export function planP(t){
 const P=plan();if(P.p[t]!=null)return P.p[t];
 S.pPtr=S.pPtr||{};const n=pChunks(t).length;let i=S.pPtr[t];
 if(i==null){i=pChunks(t).findIndex((c,j)=>!pDone(t,j));if(i<0)i=0}
 else if(pDone(t,i)&&i+1<n)i++;
 P.p[t]=i;S.pPtr[t]=i;save();return i;
}
export function grammarToday(){const id=plan().g;return id?G.find(g=>g.id===id):null}
export const grammarDoneToday=()=>{const id=plan().g;return !!id&&loggedToday("g:"+id)};
export const grammarIsReview=()=>{const id=plan().g;return !!id&&S.gDone.includes(id)&&!loggedToday("g:"+id)};
export function cultureToday(){const id=plan().c;return id?C.find(c=>c.id===id):null}
export function cultureDue(){const c=cultureToday();return c&&!loggedToday("c:"+c.id)?c:null}
