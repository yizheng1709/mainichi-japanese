const kuromoji=require('./kj/node_modules/kuromoji');const fs=require('fs');
const X=JSON.parse(fs.readFileSync(__dirname+'/data.json','utf8'));
const RB=/\{([^|{}]+)\|([^{}]+)\}/g;const plain=s=>String(s||"").replace(RB,"$1"),kana=s=>String(s||"").replace(RB,"$2");
const h=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const strs=new Set();const walk=v=>{if(typeof v==="string"){if(/[぀-ヿ一-鿿]/.test(v))strs.add(v)}else if(v&&typeof v==="object")Object.values(v).forEach(walk)};walk(X);
kuromoji.builder({dicPath:__dirname+'/kj/node_modules/kuromoji/dict'}).build((e,tk)=>{
 const SPK={};let ok=0,miss=0;
 for(const s of strs){
  const k=kana(s).replace(/〜/g,"なになに");if(!/[぀-ヿ]/.test(k))continue;
  const ts=tk.tokenize(plain(s).replace(/〜/g,"なになに"));
  // walk original kana string, matching each token's reading
  let pos=0,out="",good=true;const K=h(k);
  ts.forEach((t,i)=>{if(!good)return;
   const rd=h(t.reading&&t.reading!=="*"?t.reading:t.surface_form);const sf=h(t.surface_form);
   let len=K.startsWith(rd,pos)?rd.length:K.startsWith(sf,pos)?sf.length:-1;
   if(len<0){good=false;return}
   const attach=["助詞","助動詞","記号"].includes(t.pos)||t.pos_detail_1==="接尾"||t.pos_detail_1==="非自立"||(t.pos==="動詞"&&t.pos_detail_1!=="自立")||(i>0&&ts[i-1].pos==="接頭詞");
   const KJ=/[\u4e00-\u9fff]/;if(i>0&&!attach&&KJ.test(t.surface_form)&&KJ.test(ts[i-1].surface_form)&&!["助詞","助動詞","記号","接頭詞"].includes(ts[i-1].pos)&&!/[\s、。！？…]$/.test(out))out+=" ";
   out+=k.slice(pos,pos+len);pos+=len;});
  if(good&&pos===k.length){ok++;if(out!==k)SPK[k]=out}else miss++;
 }
 fs.writeFileSync(__dirname+'/spk.json',JSON.stringify(SPK));
 console.log("ok",ok,"miss",miss,"entries",Object.keys(SPK).length,JSON.stringify(SPK).length);
 for(const k of ["さつえいきんし","じょせいせんようしゃ","せいさんき","しちゃくしてもいいですか","おねがいします","もういっかいおねがいします","えきはどこですか"])console.log(k,"=>",SPK[k]||"(same)");
});
