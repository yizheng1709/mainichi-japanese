/* Speech: Claude voices (inside Claude) or this device's Japanese voices; voices A and B alternate */
import { S } from "../state/store";
import { caps } from "../state/claude";
import { SPK } from "../data/speech";
import { kana, plain } from "../lib/japanese";
/* Voices: "claude:<name>" or "sys:<voiceURI>". Two voices (A/B) alternate so you hear different speakers. Text keeps its kanji so the voice gets word breaks and pitch right. */
export const CV=[["glassy","Claude voice · Glassy"],["rounded","Claude voice · Rounded"],["airy","Claude voice · Airy"],["buttery","Claude voice · Buttery"]];
export const MACV={kyoko:"female",otoya:"male","o-ren":"female",hattori:"male"};
export const jaVoices=()=>{try{return speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang))}catch(e){return[]}};
export const vLabel=v=>{const k=Object.keys(MACV).find(k=>v.name.toLowerCase().startsWith(k));return v.name+(k?" ("+MACV[k]+")":"")+(/enhanced|premium|siri/i.test(v.name)?" ★":"")};
export const sayText=t=>String(t||"").replace(/〜/g,"なになに");/* word breaks inside kanji compounds, so Claude voices don't mis-split kana (さつえい きんし, not さつえ いきんし) */
export const kanaT=t=>{const k=kana(t);return SPK[k]||k},kanjiT=t=>plain(t);
let vTurn=0;
/* voices.changed(): called when Claude's voices arrive (the settings tab listens) */
export const voices={changed:()=>{}};
export function sysSpeak(t,vid,pitch,rate){return new Promise(res=>{try{const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";u.rate=rate||S.rate;const vs=jaVoices();const v=vs.find(x=>x.voiceURI===vid)||vs[0];if(v)u.voice=v;if(pitch)u.pitch=pitch;u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(e){res()}})}
export async function speakWith(vid,t,rate){
 if(vid.startsWith("claude:")&&caps.tts){try{await caps.tts.speak(kanaT(t),{language:"ja",rate:rate||S.rate,voice:vid.slice(7)});return}catch(e){}}
 try{speechSynthesis.cancel()}catch(e){}
 await sysSpeak(kanjiT(t),vid.startsWith("sys:")?vid.slice(4):"",0,rate);
}
/* say(text, {rate, voice: "a" | "b"}): rate defaults to your setting; voices A and B alternate unless one is named */
export async function say(text,o={}){const vid=o.voice?(o.voice==="b"?S.vb:S.va):(vTurn++%2)?S.vb:S.va;await speakWith(vid,sayText(text),o.rate)}

/* the voices you can pick here: Claude voices (inside Claude), then this device's Japanese voices */
export const voiceOptions=()=>[...(caps.tts?CV.map(([k,l])=>({value:"claude:"+k,label:l})):[]),...jaVoices().map(v=>({value:"sys:"+v.voiceURI,label:vLabel(v)}))];
