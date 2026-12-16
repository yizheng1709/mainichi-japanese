/* Typing Japanese answers: romaji → kana as you type, the あ/ア switch, kanji choices (IPADIC), and checking an answer */
import { $ } from "../lib/dom";
import { S } from "../state/store";
import { caps } from "../state/claude";
import { esc } from "../lib/util";
import { kana, norm, plain, romaToKana } from "../lib/japanese";
import { KJW } from "../kanji/levels";
import { seenK } from "../lib/kanjiLog";
export async function judge(it,mode,typed,busy){
 const a=norm(typed);
 if(it.conj){const ok=[kana(it.jp),plain(it.jp)].map(norm).includes(a);return {v:ok?"correct":"wrong",fb:ok?"Correct.":"Answer: "+plain(it.jp),you:typed}}
 if(mode==="read"){const ok=a===norm(kana(it.jp));return {v:ok?"correct":"wrong",fb:ok?"Correct reading.":"Reading: "+kana(it.jp),you:typed}}
 const acc=[kana(it.jp),plain(it.jp),...(it.tb?[kana(it.tb),plain(it.tb)]:[]),...String(it.cas).split("/").flatMap(c=>[kana(c),plain(c)])].map(norm).filter(Boolean);
 if(acc.includes(a))return {v:"correct",fb:"Exactly right.",you:typed};
 if(caps.sample){
  if(busy)busy();
  try{
   const r=await caps.sample.json(`You are a friendly Japanese teacher. A learner (polite-first, travel and media focus) was asked to say this in Japanese: "${plain(it.en)}".${it.ord?` It is an order at a ${it.ord}: every requested option must be included (any order, any natural phrasing such as で/にして/抜き/なし). A missing or wrong option makes it "close" at most.`:""}${it.bld?` It is a request (${it.bld}): every part of the model answer must be included (any order, any natural phrasing). A missing or wrong part makes it "close" at most.`:""}${it.gp?` This drills the grammar point "${it.gp}": they must use it; if they do not, the verdict is "close" at most.`:""} Model answer: "${plain(it.jp)}" (casual: "${plain(it.cas)||"none"}"${it.tb?`; textbook form "${plain(it.tb)}" is also correct, but mention the more natural way`:""}). The learner typed: "${typed}". Judge whether a Japanese person would understand it as meaning the same thing and whether it is natural. Accept other natural phrasings and the casual form. Ignore missing punctuation and kana vs kanji. Reply with JSON only: {"verdict":"correct"|"close"|"wrong","feedback":"one or two short sentences in English: what is good, the main fix if any","natural":"the most natural Japanese version of what they meant"}`,{modelTier:"quick"});
   return {v:["correct","close","wrong"].includes(r.verdict)?r.verdict:"close",fb:r.feedback,nat:r.natural,you:typed};
  }catch(err){}
 }
 return null;
}
export const toKata=s=>s.replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
export let kataMode=false;
export function convert(v,final){
 /* lowercase runs follow the あ/ア toggle; UPPERCASE (Shift) runs become katakana */
 return v.replace(/[A-Z][A-Z'\-]*|[a-z'\-]+/g,run=>{const upper=/[A-Z]/.test(run[0]);const k=romaToKana(run,final);return(upper||kataMode)?toKata(k):k});
}
export function romajiInput(inp){
 kataMode=false;
 inp.addEventListener("compositionend",()=>{inp.dataset.ce=Date.now()});
 inp.addEventListener("input",e=>{if(e.isComposing||!S.romaji)return;if(/[a-z]/i.test(inp.value))inp.value=convert(inp.value,false)});
 const kk=$("#kk");if(kk)kk.onclick=()=>{kataMode=!kataMode;kk.textContent=kataMode?"ア":"あ";kk.setAttribute("aria-pressed",kataMode);inp.focus()};
 kanjiAssist(inp);
}
/* ---------- kanji autofill: the kana you just typed -> kanji choices ----------
   dictionary: IPADIC (dict/<hex of first kana>.json, loaded when first needed), app words ranked first.
   Live bar under the box; Tab takes the first choice; Space or 漢 shows every choice. */
export const KD={},KDP={};
export const kdFile=ch=>ch.codePointAt(0).toString(16);
export function kdLoad(ch){const f=kdFile(ch);if(KD[f])return Promise.resolve(KD[f]);return KDP[f]||(KDP[f]=fetch("dict/"+f+".json").then(r=>r.ok?r.json():{}).catch(()=>({})).then(d=>{KD[f]=d;return d}))}
export const kdGet=k=>{const d=KD[kdFile(k)];return d&&d[k]};
/* endings typed after a verb/adjective stem: ます forms, た/て forms, ない, たい, adjective endings */
export const KEND=/^(ます|ました|ません|ませんでした|ましょう|ますか|たい|たいです|たかった|た|て|ている|ています|てる|てください|る|ない|ないです|なかった|れる|られる|ば|よう|ろ|い|いです|く|くて|くない|かった|かったです|さ|そう|だ|で|です|でした)$/;
/* する after a noun: 予約します, 勉強して */
export const KSURU=/^(します|しました|しません|しましょう|したい|したいです|して|している|しています|してください|した|する|しない|できます|できますか)$/;
export function kdCands(run,all){
 const out=[],seen=new Set(),add=(w,len,rd)=>{const key=len+"|"+w;if(!seen.has(key)){seen.add(key);out.push({w,len,rd})}};
 for(let i=0;i<run.length;i++){
  const sub=run.slice(i);if(!all&&sub.length<2)continue;
  (kdGet(sub)||[]).forEach(w=>{if(w[0]!=="~")add(w,sub.length,sub)});
  /* conjugated: dictionary stem + the kana you typed after it (たべます → 食べます) */
  for(let j=sub.length-1;j>=1;j--){const pre=sub.slice(0,j),rest=sub.slice(j);if(!KEND.test(rest)&&!KSURU.test(rest))continue;(kdGet(pre)||[]).filter(w=>w[0]==="~"||(KSURU.test(rest)&&w.length>=2&&KJW.test(w[w.length-1]))).slice(0,all?6:3).forEach(w=>add(w.replace(/^~/,"")+rest,sub.length,sub))}
 }
 return out.slice(0,all?40:5);
}
export function kanjiAssist(inp){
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
export const justComposed=inp=>Date.now()-(+inp.dataset.ce||0)<150;
