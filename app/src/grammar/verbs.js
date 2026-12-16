/* Verb engine: the verbs, their groups, every conjugation (COLS), tables, hints and tempting wrong answers */
import { kana, norm } from "../lib/japanese";
import { shuffle } from "../lib/util";
export const I_ROW={う:"い",く:"き",ぐ:"ぎ",す:"し",つ:"ち",ぬ:"に",ぶ:"び",む:"み",る:"り"};
export const A_ROW={う:"わ",く:"か",ぐ:"が",す:"さ",つ:"た",ぬ:"な",ぶ:"ば",む:"ま",る:"ら"};
export const TE={う:"って",つ:"って",る:"って",む:"んで",ぶ:"んで",ぬ:"んで",く:"いて",ぐ:"いで",す:"して"};
/* id, kanji, reading, kana before ending, ending, group (1 u-verb, 2 ru-verb, 3 irregular), meaning, object for sentences, special */
export const V=[
 ["kau","買","か","","う",1,"buy","お{土産|みやげ}を"],["au","会","あ","","う",1,"meet","{友達|ともだち}に"],
 ["matsu","待","ま","","つ",1,"wait","{駅|えき}で"],["motsu","持","も","","つ",1,"hold, carry","{荷物|にもつ}を"],
 ["noru","乗","の","","る",1,"ride","{電車|でんしゃ}に"],["toru","撮","と","","る",1,"take (a photo)","{写真|しゃしん}を"],
 ["nomu","飲","の","","む",1,"drink","お{茶|ちゃ}を"],["yomu","読","よ","","む",1,"read","{本|ほん}を"],
 ["asobu","遊","あそ","","ぶ",1,"hang out","{友達|ともだち}と"],["yobu","呼","よ","","ぶ",1,"call","タクシーを"],
 ["kaku","書","か","","く",1,"write","{名前|なまえ}を"],["kiku","聞","き","","く",1,"listen, ask","{音楽|おんがく}を"],["aruku","歩","ある","","く",1,"walk","{駅|えき}まで"],
 ["oyogu","泳","およ","","ぐ",1,"swim","{海|うみ}で"],["isogu","急","いそ","","ぐ",1,"hurry","{少|すこ}し"],
 ["hanasu","話","はな","","す",1,"speak","{日本語|にほんご}で"],["kasu","貸","か","","す",1,"lend","ペンを"],
 ["iku","行","い","","く",1,"go","{京都|きょうと}に","iku"],["kaeru","帰","かえ","","る",1,"go home","{家|いえ}に","kaeru"],
 ["taberu","食","た","べ","る",2,"eat","ラーメンを"],["miru","見","み","","る",2,"see, watch","{映画|えいが}を"],
 ["okiru","起","お","き","る",2,"wake up","{七時|しちじ}に"],["neru","寝","ね","","る",2,"sleep","{早|はや}く"],["kiru","着","き","","る",2,"wear","{着物|きもの}を"],
 ["suru","","","","",3,"do","{勉強|べんきょう}を"],["kuru","来","","","",3,"come","{日本|にほん}に"]
].map(a=>({id:a[0],k:a[1],r:a[2],t:a[3],e:a[4],g:a[5],en:a[6],o:a[7],sp:a[8]||""}));
export const VB=Object.fromEntries(V.map(v=>[v.id,v]));
export function vform(v,base){
 if(v.id==="suru")return{dict:"する",stem:"し",astem:"し",zstem:"せ",te:"して",ta:"した"}[base];
 if(v.id==="kuru")return{dict:"{来|く}る",stem:"{来|き}",astem:"{来|こ}",zstem:"{来|こ}",te:"{来|き}て",ta:"{来|き}た"}[base];
 if(base==="zstem")base="astem";
 const h=(v.k?"{"+v.k+"|"+v.r+"}":"")+v.t;
 if(v.g===2)return h+{dict:"る",stem:"",astem:"",te:"て",ta:"た"}[base];
 if(base==="dict")return h+v.e;
 if(base==="stem")return h+I_ROW[v.e];
 if(base==="astem")return h+A_ROW[v.e];
 const te=v.sp==="iku"?"って":TE[v.e];
 return h+(base==="te"?te:te.replace(/て$/,"た").replace(/で$/,"だ"));
}
/* columns per lesson: [label, base form, ending added] */
export const COLS={
 masu:[["ます","stem","ます"],["ません","stem","ません"],["ました","stem","ました"]],
 te:[["て-form","te",""]],
 tai:[["〜たいです","stem","たいです"],["〜たくないです","stem","たくないです"]],
 request:[["〜てください","te","ください"],["〜てもらえますか","te","もらえますか"]],
 temoii:[["〜てもいいですか","te","もいいですか"]],
 teiru:[["〜ています","te","います"]],
 plain:[["ない (not)","astem","ない"],["た (did)","ta",""],["なかった (didn't)","astem","なかった"]],
 takoto:[["〜たことがあります","ta","ことがあります"]],
 tari:[["〜たり","ta","り"]],
 hougaii:[["〜たほうがいいです","ta","ほうがいいです"],["〜ないほうがいいです","astem","ないほうがいいです"]],
 ndesu:[["〜んです","dict","んです"],["〜たんです","ta","んです"]],
 mashou:[["〜ましょう","stem","ましょう"],["〜ましょうか","stem","ましょうか"]],
 masenka:[["〜ませんか","stem","ませんか"]],
 omou:[["〜と思います","dict","と{思|おも}います"],["〜ないと思います","astem","ないと{思|おも}います"]],
 nakya:[["〜ないといけません","astem","ないといけません"],["〜なきゃ","astem","なきゃ"]],
 sugiru:[["〜すぎました","stem","すぎました"]],
 temiru:[["〜てみます","te","みます"],["〜てみたいです","te","みたいです"]],
 node:[["〜ので","dict","ので"],["〜たので","ta","ので"]],
 nagara:[["〜ながら","stem","ながら"]],
 tsumori:[["〜つもりです","dict","つもりです"],["〜ないつもりです","astem","ないつもりです"]],
 sou:[["〜そうです","stem","そうです"]]
};
Object.assign(COLS,{
 kotoni:[["〜ことにしています","dict","ことにしています"],["〜ないことにしています","astem","ないことにしています"]],
 bakari:[["〜てばかりいます","te","ばかりいます"]],
 wakeniwa:[["〜わけにはいきません","dict","わけにはいきません"],["〜ないわけにはいきません","astem","ないわけにはいきません"]],
 uchini:[["〜ないうちに","astem","ないうちに"],["〜ているうちに","te","いるうちに"]],
 zuniwa:[["〜ずにはいられません","zstem","ずにはいられません"]],
 wakeganai:[["〜わけがありません","dict","わけがありません"],["〜ないわけがありません","astem","ないわけがありません"]],
 nimokaka:[["〜にもかかわらず","dict","にもかかわらず"],["〜たにもかかわらず","ta","にもかかわらず"]],
 zaru:[["〜ざるを得ません","zstem","ざるを{得|え}ません"]],
 beku:[["〜べく","dict","べく"]],
 nari:[["〜なり","dict","なり"]]
});
Object.assign(COLS,{
 naide:[["〜ないでください","astem","ないでください"]],
 maeato:[["〜{前|まえ}に","dict","{前|まえ}に"],["〜た{後|あと}で","ta","{後|あと}で"]],
 tara:[["〜たら","ta","ら"],["〜なかったら","astem","なかったら"]]
});
export const answer=(v,c)=>vform(v,c[1])+c[2];
export const TECAT={tte:["う・つ・る → って","{買|か}う → {買|か}って · {待|ま}つ → {待|ま}って · {乗|の}る → {乗|の}って"],nde:["む・ぶ・ぬ → んで","{飲|の}む → {飲|の}んで · {遊|あそ}ぶ → {遊|あそ}んで"],ite:["く → いて","{書|か}く → {書|か}いて"],ide:["ぐ → いで","{泳|およ}ぐ → {泳|およ}いで"],shite:["す → して","{話|はな}す → {話|はな}して"],ru:["る-verbs (Group 2): drop る","{食|た}べる → {食|た}べて"],irr:["Irregular","する → して · {来|く}る → {来|き}て"],exc:["Exceptions","{行|い}く → {行|い}って, not {行|い}いて · {帰|かえ}る looks like a る-verb but is Group 1 → {帰|かえ}って"]};
export const GCAT={g1:["Group 1 (u-verbs): change the last sound","ます/たい use the い-row: {飲|の}む → {飲|の}み · ない uses the あ-row: {飲|の}む → {飲|の}ま (う → わ: {買|か}わない)"],ru:["Group 2 (る-verbs): drop る","{食|た}べる → {食|た}べ · {見|み}る → {見|み}"],irr:["Irregular","する → し (but せず, せざる) · {来|く}る → {来|き}ます but {来|こ}ない"],exc:["Looks like Group 2, but isn't","{帰|かえ}る is Group 1: {帰|かえ}ります, {帰|かえ}らない"]};
export const TEPICK={tte:["kau","matsu","noru"],nde:["nomu","asobu"],ite:["kaku","kiku"],ide:["oyogu"],shite:["hanasu"],ru:["taberu","miru"],irr:["suru","kuru"],exc:["iku","kaeru"]};
export const GPICK={g1:["kau","nomu","kaku","hanasu","matsu"],ru:["taberu","miru"],irr:["suru","kuru"],exc:["kaeru"]};
export const isTeBase=c=>c[1]==="te"||c[1]==="ta";
export const usesTe=g=>COLS[g.id].some(isTeBase);
export function vcat(v,te){if(v.g===3)return"irr";if(v.g===2)return"ru";if(te)return v.sp?"exc":{う:"tte",つ:"tte",る:"tte",む:"nde",ぶ:"nde",ぬ:"nde",く:"ite",ぐ:"ide",す:"shite"}[v.e];return v.sp==="kaeru"?"exc":"g1"}
export function hintFor(v,c){const te=isTeBase(c),t=te?TECAT:GCAT,k=vcat(v,te);return t[k][0]+": "+t[k][1]}
export function wrongs(v,c){
 const ok=norm(kana(answer(v,c))),fakes=[];
 if(v.g===3){const base={...v,id:"x",sp:"",k:v.k,r:v.id==="kuru"?"く":"",t:v.id==="suru"?"す":""};fakes.push({...base,g:1,e:"る"},{...base,g:2})}
 else{["う","む","く","ぐ","す"].forEach(e=>fakes.push({...v,id:"x",e,g:1,sp:""}));fakes.push({...v,id:"x",g:2,sp:""});if(v.g===2)fakes.push({...v,id:"x",g:1,e:"る"})}
 const out=[];for(const f of fakes){const a=answer(f,c),n=norm(kana(a));if(n!==ok&&!out.some(o=>norm(kana(o))===n))out.push(a)}
 return shuffle(out).slice(0,3);
}
