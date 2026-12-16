/* Word types (noun, verb group…) and word-by-word breakdowns of phrases */
import { esc } from "./util";
import { WB, LEX } from "../data/words";
export const POS={n:["noun","名詞","n"],vn:["noun · する verb","名詞・する動詞","n"],v1:["verb · Group 1 (う-verb)","動詞・五段","v"],v2:["verb · Group 2 (る-verb)","動詞・一段","v"],vs:["verb · irregular (する)","動詞・サ変","v"],vk:["verb · irregular (来る)","動詞・カ変","v"],ai:["い-adjective","い形容詞","a"],ana:["な-adjective","な形容詞","a"],adv:["adverb","副詞","o"],pre:["pre-noun (this/that…)","連体詞","o"],conj:["conjunction","接続詞","o"],int:["expression","感動詞","o"],pron:["pronoun","代名詞","n"],num:["number","数詞","n"],nc:["number + counter","数詞＋助数詞","n"],ctr:["counter","助数詞","n"]};
export const posHTML=c=>{const x=POS[c];return x?`<span class="pos ${x[2]}">${esc(x[0])} <span lang="ja">${esc(x[1])}</span></span>`:""};
export const wRuby=(w,r)=>/[一-鿿]/.test(w)?`<ruby tabindex="0">${esc(w)}<rt>${esc(r)}</rt></ruby>`:esc(w);
export function wbHTML(key){
 const ws=WB[key];if(!ws||!ws.length)return"";
 return `<div class="wb"><span class="wbl">Words</span>${ws.map(w=>{const [surf,base,rd,c]=w.length===4?w:[w[0],w[0],w[1],w[2]];return `<span class="wbw" lang="ja">${surf!==base?`<span class="as">${esc(surf)} →</span> `:""}<span class="w">${wRuby(base,rd)}</span> ${posHTML(c)}</span>`}).join("")}</div>`;
}
export function lexOf(w){if(LEX[w])return[w,...LEX[w]];const k=Object.keys(LEX).filter(x=>x.includes(w)).sort((a,b)=>a.length-b.length)[0];return k?[k,...LEX[k]]:null}
