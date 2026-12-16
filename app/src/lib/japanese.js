/* Japanese text helpers: {漢字|かな} ruby markup, kana conversion, romaji input */
import { esc } from "./util";
export const RB=/\{([^|}]+)\|([^}]+)\}/g;
export const ruby=s=>esc(s).replace(RB,'<ruby tabindex="0">$1<rt>$2</rt></ruby>');
export const kana=s=>String(s||"").replace(RB,"$2");
export const plain=s=>String(s||"").replace(RB,"$1");
export const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
export const norm=s=>toHira(String(s||"")).replace(/[\s、。，．,.!?！？「」…~〜・'\-]/g,"").toLowerCase();

/* romaji -> hiragana for typing without a Japanese keyboard */
export const RK={a:"あ",i:"い",u:"う",e:"え",o:"お"};
(()=>{const rows={k:"かきくけこ",g:"がぎぐげご",s:"さしすせそ",z:"ざじずぜぞ",t:"たちつてと",d:"だぢづでど",n:"なにぬねの",h:"はひふへほ",b:"ばびぶべぼ",p:"ぱぴぷぺぽ",m:"まみむめも",r:"らりるれろ"};
 for(const c in rows)"aiueo".split("").forEach((v,j)=>RK[c+v]=rows[c][j]);
 Object.assign(RK,{ya:"や",yu:"ゆ",yo:"よ",wa:"わ",wo:"を",shi:"し",chi:"ち",tsu:"つ",fu:"ふ",ji:"じ",fa:"ふぁ",fi:"ふぃ",fe:"ふぇ",fo:"ふぉ",xtsu:"っ",xtu:"っ",ltu:"っ",xa:"ぁ",xi:"ぃ",xu:"ぅ",xe:"ぇ",xo:"ぉ",xya:"ゃ",xyu:"ゅ",xyo:"ょ","-":"ー"});
 const y={ky:"き",gy:"ぎ",sh:"し",sy:"し",j:"じ",jy:"じ",zy:"じ",ch:"ち",ty:"ち",cy:"ち",ny:"に",hy:"ひ",by:"び",py:"ぴ",my:"み",ry:"り",dy:"ぢ"};
 for(const c in y){RK[c+"a"]=y[c]+"ゃ";RK[c+"u"]=y[c]+"ゅ";RK[c+"o"]=y[c]+"ょ"}
 RK.she="しぇ";RK.wi="うぃ";RK.we="うぇ";RK.va="ゔぁ";RK.vi="ゔぃ";RK.vu="ゔ";RK.ve="ゔぇ";RK.vo="ゔぉ";RK.je="じぇ";RK.che="ちぇ";RK.ti="てぃ";RK.di="でぃ";
})();
export function romaToKana(s,final){
 let o="",i=0;const O=s;s=s.toLowerCase();
 while(i<s.length){
  const c=s[i];
  if(!/[a-z\-]/.test(c)){o+=O[i];i++;continue}
  let hit=false;
  for(const L of [4,3,2,1]){const p=s.substr(i,L);if(RK[p]){o+=RK[p];i+=L;hit=true;break}}
  if(hit)continue;
  const n=s[i+1];
  if(c==="n"){ if(n==="'"){o+="ん";i+=2;continue} if(n==="n"){const n2=s[i+2];if(n2===undefined&&!final){o+=O.substr(i,2);i+=2;continue} if(n2&&/[aiueoy]/.test(n2)){o+="ん";i++;continue} o+="ん";i+=2;continue} if(n&&!/[aiueoy]/.test(n)){o+="ん";i++;continue} if(!n&&final){o+="ん";i++;continue} }
  if(n&&c===n&&!/[aiueon]/.test(c)){o+="っ";i++;continue}
  o+=O[i];i++;
 }
 return o;
}
