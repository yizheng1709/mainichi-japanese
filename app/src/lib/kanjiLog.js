/* The kanji log: every kanji shown on screen, with the words it appeared in (S.kanji, S.kw) */
import { S, save } from "../state/store";
import { RB, plain } from "./japanese";
import { ymd } from "./util";
export const KJ=/[\u4e00-\u9fff々]/;
export function seenK(...strs){
 let ch=false;const day=ymd();
 for(const str of strs){
  if(!str)continue;
  const words=[];String(str).replace(RB,(m,k,r)=>{words.push([k,r]);return""});
  const bare=String(str).replace(RB,"");
  for(const c of bare)if(KJ.test(c))words.push([c,""]);
  for(const [k,r] of words){
   if(!KJ.test(k))continue;
   if(r&&!S.kw[k])S.kw[k]={r,p:String(str)};
   for(const c of k){if(!KJ.test(c))continue;const e=S.kanji[c]||(S.kanji[c]={f:day,n:0,w:[]});e.n++;if(r&&!e.w.includes(k)&&e.w.length<12)e.w.push(k);ch=true}
  }
 }
 if(ch)save();
}

