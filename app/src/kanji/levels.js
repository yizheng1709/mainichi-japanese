/* Kanji data: categories, JLPT levels, which app words use each kanji, common compounds */
import { plain } from "../lib/japanese";
import { KLV } from "../data/kanjiLevels";
import { VOC } from "../data/vocab";
import { D } from "../data/phrases";
import { VID } from "../state/store";
/* kanji by category: Tango lists (+ sign phrases) grouped by where you'd read them */
export const KCATS=[["menu","Menus & food",["food","drinks","eatout"],["konbini"]],["med","Medicine & pharmacy",["body"],["help","doctor","derm"]],["train","Trains & getting around",["transport"],["train","air","dir"]],["sign","Signs & notices",[],["sign"]],["shop","Shops & money",["money"],["shop","tcg","grocery","depato"]],["hotel","Hotels & onsen",["onsen"],["hotel"]],["time","Numbers, time & dates",["num","time"],[]],["town","Town & sightseeing",["town","nature"],["sight","weather"]],["people","People & self-intro",["people"],["talk","date","desc"]],["life","Home, work, fashion & tech",["home","clothes","tech"],["hair","nail","massage","gov","pol"]],["media","Feelings, anime & hobbies",["emo","anime","hobby"],["react"]],["core","Core verbs & adjectives",["verbs","adj","adv"],[]]];
export const KJW=/[\u4e00-\u9fff々]/;
export const KLVL={};Object.entries(KLV).forEach(([n,s])=>{for(const c of s)KLVL[c]=+n});
export const lvName=l=>l?"N"+l:"N1+";
/* a word's level: Tango's own, else the hardest of its kanji (0 = a kanji off the lists) */
export const wLv=w=>{if(w.v&&+w.v[1])return +w.v[1];const ls=[...plain(w.jp)].filter(c=>KJW.test(c)&&c!=="々").map(c=>KLVL[c]||0);return !ls.length?5:ls.includes(0)?0:Math.min(...ls)};
/* common compound words for each kanji (JMdict, CC BY-SA 4.0), loaded the first time a kanji is opened */
let KCMB=null;
export async function kcmbLoad(){if(KCMB)return KCMB;try{const r=await fetch("kanji/combos.json");if(!r.ok)throw 0;KCMB=await r.json()}catch(e){return null}return KCMB}
/* every app word with a kanji: Tango first, then short phrases */
let KAPP=null;
export function kApp(ch){
 if(!KAPP){KAPP={};const add=w=>{const seen=new Set();for(const c of plain(w.jp))if(KJW.test(c)&&c!=="々"&&!seen.has(c)){seen.add(c);(KAPP[c]=KAPP[c]||[]).push(w)}};
  VOC.forEach(v=>add({jp:v[2],en:v[3],v}));D.forEach(d=>{if(plain(d[3]).length<=8)add({jp:d[3],en:d[4],d:d[0]})})}
 return KAPP[ch]||[];
}
export const kwId=w=>w.v?VID(w.v):w.d?w.d:"r:"+plain(w.jp);
export const kcCache={};
export function kcData(id){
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
