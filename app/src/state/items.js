/* Every reviewable item by id: phrases, Tango words, grammar drills, conjugations, JLPT questions, saved words */
import { S, VID } from "./store";
import { WD } from '../data/wordOfDay';
import { esc } from "../lib/util";
import { plain } from "../lib/japanese";
import { D, TAGS, TB, WHO, WHOID } from "../data/phrases";
import { VOC } from "../data/vocab";
import { G } from "../data/grammar";
import { J } from "../data/jlpt";
import { COLS, VB, answer, hintFor, vform } from "../grammar/verbs";
import { VLIST } from "../tango/lists";
export const ITEM=Object.fromEntries(D.map(d=>{const m=d[4].match(/\s*\(([^)]+)\)\s*$/),w=m&&WHO[m[1]]||WHOID[d[0]]||"";return[d[0],{id:d[0],tag:d[1],lvl:d[2],jp:d[3],en:m&&WHO[m[1]]?d[4].slice(0,m.index):d[4],cas:d[5],note:d[6],who:w,tb:TB[d[0]]||""}]}));
export const HEARICON='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 2.5h12v8.5H7.5L4 14v-3H2z" fill="currentColor"/></svg>';
export const whoHTML=it=>it&&it.who?`<span class="heard">${HEARICON}You’ll hear this · ${esc(it.who)}</span>`:"";
VOC.forEach(v=>{ITEM[VID(v)]={id:VID(v),tag:"vocab",lvl:+v[1],jp:v[2],en:v[3],cas:"",note:"",who:"",tb:"",v:{list:v[0],jl:+v[1],pos:v[4],ex:v[5],exen:v[6]}}});
/* drills become review items */
G.forEach(g=>g.dr.forEach((d,i)=>{const id="g-"+g.id+"-"+i;ITEM[id]={id,tag:"grammar",lvl:0,jp:d[1],en:d[0],cas:"",note:"Hint: "+plain(d[2]),gp:plain(g.title),gid:g.id}}));
export const tagLabel=it=>it.tag==="kanji"?"Kanji reading":it.tag==="vocab"?"Tango · "+VLIST[it.v.list].name:it.tag==="grammar"||it.tag==="jlpt"?(it.tag==="grammar"?"Grammar · ":"")+it.gp:TAGS[it.tag];
export const isPhrase=id=>ITEM[id]&&ITEM[id].tag!=="grammar"&&ITEM[id].tag!=="jlpt"&&ITEM[id].tag!=="kanji";

export function registerConj(id){
 if(ITEM[id])return;const m=/^c-([a-z]+)-([a-z]+)-(\d+)$/.exec(id);if(!m)return;
 const g=G.find(x=>x.id===m[1]),v=VB[m[2]],c=COLS[m[1]]&&COLS[m[1]][+m[3]];if(!g||!v||!c)return;
 ITEM[id]={id,tag:"grammar",lvl:0,jp:answer(v,c),en:vform(v,"dict")+" ("+v.en+") → "+c[0],cas:"",note:"Rule: "+hintFor(v,c),gp:plain(g.title),gid:g.id,conj:true};
}
Object.keys(S.items).forEach(registerConj);
export function registerJ(id){if(ITEM[id])return;const m=/^j-(\d)-(\d+)$/.exec(id);if(!m||!J[m[1]]||!J[m[1]][+m[2]])return;const q=J[m[1]][+m[2]];ITEM[id]={id,tag:"jlpt",lvl:0,jp:q.o[q.a],en:q.s.replace(/\[\[|\]\]/g,""),cas:"",note:q.ex,gp:"JLPT N"+m[1],mcq:{lv:+m[1],i:+m[2]}}}
Object.keys(S.items).forEach(registerJ);
/* words saved from roleplays become review items, shown as Tango · From roleplays */
VLIST.rp={name:"From roleplays",group:"Roleplay"};VLIST.kj={name:"From the Kanji tab",group:"Kanji"};VLIST.rd={name:"From reading",group:"Reading"};VLIST.mn={name:"Mined from media",group:"Real media"};VLIST.lc={name:"From sticky cards",group:"Reviews"};
const SRC={kanji:["kj","Saved from the Kanji tab."],read:["rd","Saved from a story in Reading."],mine:["mn","Mined from real Japanese media."],leech:["lc","Broken out of a sticky card."]};
export function registerRP(id){if(ITEM[id]||!S.rpw[id])return;const w=S.rpw[id];ITEM[id]={id,tag:"vocab",lvl:0,jp:w.jp,en:w.en,cas:"",note:(SRC[w.src]||["rp","Saved from a roleplay."])[1],who:"",tb:"",v:{list:(SRC[w.src]||["rp"])[0],jl:0,pos:"n",ex:"",exen:""}}}
Object.keys(S.rpw).forEach(registerRP);
/* a Word of the day you added (or missed in its quiz) becomes a review item, shown as Tango · Word of the day */
VLIST.wd={name:"Word of the day",group:"Today"};
export function registerWD(id){if(ITEM[id])return;const w=WD.find(x=>"wd:"+x.id===id);if(!w)return;ITEM[id]={id,tag:"vocab",lvl:0,jp:w.w,en:w.en,cas:"",note:w.n||"",who:"",tb:"",v:{list:"wd",jl:w.lv,pos:"n",ex:w.ex[0][0].replace(/[<>]/g,""),exen:w.ex[0][1]}}}
Object.keys(S.items).forEach(registerWD);
/* kanji readings ("how is 生 read in 先生?") review as kr:<kanji> */
export function registerKR(id){if(ITEM[id]||!/^kr:./.test(id))return;const k=id.slice(3);ITEM[id]={id,tag:"kanji",lvl:0,jp:k,en:"Reading of "+k,cas:"",note:"",who:"",tb:"",kr:k}}
Object.keys(S.items).forEach(registerKR);
