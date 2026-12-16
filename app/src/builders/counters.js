/* Counters: readings 1–10 for each counter (with the sound changes) and tempting wrong readings for the quiz */
import { shuffle } from "../lib/util";
export const CT={
 tsu:{k:"つ",en:"general things (when unsure)",ex:"これ, ice cream, orders",r:"ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ とお",q:"いくつ",d:1},
 ko:{k:"個",en:"small, round or chunky things",ex:"apples, eggs, rice balls, cakes",r:"いっこ にこ さんこ よんこ ごこ ろっこ ななこ はっこ きゅうこ じゅっこ",q:"なんこ"},
 mai:{k:"枚",en:"flat, thin things",ex:"tickets, cards, T-shirts, plates, stamps",r:"いちまい にまい さんまい よんまい ごまい ろくまい ななまい はちまい きゅうまい じゅうまい",q:"なんまい"},
 hon:{k:"本",en:"long, thin things",ex:"bottles, pens, umbrellas, bananas, trains",r:"いっぽん にほん さんぼん よんほん ごほん ろっぽん ななほん はっぽん きゅうほん じゅっぽん",q:"なんぼん"},
 satsu:{k:"冊",en:"books and magazines",ex:"books, manga, notebooks",r:"いっさつ にさつ さんさつ よんさつ ごさつ ろくさつ ななさつ はっさつ きゅうさつ じゅっさつ",q:"なんさつ"},
 hiki:{k:"匹",en:"small animals",ex:"cats, dogs, fish, insects",r:"いっぴき にひき さんびき よんひき ごひき ろっぴき ななひき はっぴき きゅうひき じゅっぴき",q:"なんびき"},
 tou:{k:"頭",en:"large animals",ex:"cows, horses, elephants",r:"いっとう にとう さんとう よんとう ごとう ろくとう ななとう はっとう きゅうとう じゅっとう",q:"なんとう"},
 wa:{k:"羽",en:"birds and rabbits",ex:"birds, chickens, rabbits",r:"いちわ にわ さんわ よんわ ごわ ろくわ ななわ はちわ きゅうわ じゅうわ",q:"なんわ"},
 nin:{k:"人",en:"people",ex:"adults, children, friends",r:"ひとり ふたり さんにん よにん ごにん ろくにん ななにん はちにん きゅうにん じゅうにん",q:"なんにん"},
 mei:{k:"名",en:"people (polite: bookings, shops)",ex:"「2名です」, 何名様ですか",r:"いちめい にめい さんめい よんめい ごめい ろくめい ななめい はちめい きゅうめい じゅうめい",q:"なんめい"},
 hai:{k:"杯",en:"cups, glasses, bowls (drinks)",ex:"beer, water, bowls of rice",r:"いっぱい にはい さんばい よんはい ごはい ろっぱい ななはい はっぱい きゅうはい じゅっぱい",q:"なんばい"},
 dai:{k:"台",en:"machines and vehicles",ex:"cars, bikes, phones, PCs",r:"いちだい にだい さんだい よんだい ごだい ろくだい ななだい はちだい きゅうだい じゅうだい",q:"なんだい"},
 chaku:{k:"着",en:"clothes you wear as a set",ex:"suits, dresses, yukata",r:"いっちゃく にちゃく さんちゃく よんちゃく ごちゃく ろくちゃく ななちゃく はっちゃく きゅうちゃく じゅっちゃく",q:"なんちゃく"},
 soku:{k:"足",en:"pairs of shoes and socks",ex:"shoes, socks, sandals",r:"いっそく にそく さんぞく よんそく ごそく ろくそく ななそく はっそく きゅうそく じゅっそく",q:"なんぞく"},
 haku:{k:"泊",en:"nights (hotel stays)",ex:"「2泊です」",r:"いっぱく にはく さんぱく よんはく ごはく ろっぱく ななはく はっぱく きゅうはく じゅっぱく",q:"なんぱく"},
 kai:{k:"回",en:"times (how often)",ex:"once, twice; floors use 階",r:"いっかい にかい さんかい よんかい ごかい ろっかい ななかい はっかい きゅうかい じゅっかい",q:"なんかい"},
 hako:{k:"箱",en:"boxes (incl. TCG booster boxes)",ex:"boxes, BOX of packs",r:"ひとはこ ふたはこ さんはこ よんはこ ごはこ ろっぱこ ななはこ はっぱこ きゅうはこ じゅっぱこ",q:"なんはこ"},
 pack:{k:"パック",en:"packs (TCG packs, milk cartons)",ex:"booster packs",r:"いちパック にパック さんパック よんパック ごパック ろくパック ななパック はちパック きゅうパック じゅっパック",q:"なんパック"}
};
Object.values(CT).forEach(c=>c.r=c.r.split(" "));
/* "2枚" written with its reading as ruby; つ counts as 1つ…9つ, 10 = とお */
export const ctW=(id,n)=>{const c=CT[id],w=c.d?(n===10?"十":n+"つ"):n+c.k;return `{${w}|${c.r[n-1]}}`};
/* the wrong-but-tempting readings: no sound change, or the wrong one */
export const CNUM="いち に さん よん ご ろく なな はち きゅう じゅう".split(" "),CGEM="いっ に さん よん ご ろっ なな はっ きゅう じゅっ".split(" ");
export const DAK={は:"ば",ひ:"び",ふ:"ぶ",へ:"べ",ほ:"ぼ",か:"が",こ:"ご",さ:"ざ",そ:"ぞ",と:"ど",ち:"ぢ"},HAN={は:"ぱ",ひ:"ぴ",ふ:"ぷ",へ:"ぺ",ほ:"ぽ"};
export const CBASE={ko:"こ",mai:"まい",hon:"ほん",satsu:"さつ",hiki:"ひき",tou:"とう",wa:"わ",mei:"めい",hai:"はい",dai:"だい",chaku:"ちゃく",soku:"そく",haku:"はく",kai:"かい",hako:"はこ",pack:"パック",nin:"にん"};
/* also-correct readings, never offered as wrong answers */
export const CALT={ko:["はちこ"],tou:["はちとう"],satsu:["はちさつ"],haku:["はちはく"],chaku:["はちちゃく"],soku:["はちそく"],kai:["はちかい"],hako:["はちはこ","さんぱこ","さんばこ","ろくはこ","じゅうはこ"],pack:["じゅうパック"],nin:["しちにん"],mei:["しちめい"],hai:["はちはい"]};
export function ctWrong(id,n){const c=CT[id],R=c.r[n-1];let u=[];
 if(c.d||id==="nin"&&n<3)u=CT.tsu.r.concat(["いちにん","ににん","いちり","にり"]);
 else{const base=CBASE[id]||c.r[1].slice(1),h=base[0],t=base.slice(1),gem=/^[かきくけこさしすせそたちつてとはひふへほぱぴぷぺぽパ]/.test(base);
  u=[CNUM[n-1]+base,CNUM[n-1]+(DAK[h]||h)+t,CNUM[n-1]+(HAN[h]||h)+t];
  if(gem&&CGEM[n-1]!==CNUM[n-1])u.push(CGEM[n-1]+base,CGEM[n-1]+(DAK[h]||h)+t,CGEM[n-1]+(HAN[h]||h)+t);
  if(n===4)u.push("し"+base);if(n===9)u.push("く"+base)}
 u=shuffle([...new Set(u)].filter(x=>x!==R&&!(CALT[id]||[]).includes(x)));
 for(const m of shuffle([0,1,2,3,4,5,6,7,8,9]))if(u.length<3&&m!==n-1&&!u.includes(c.r[m]))u.push(c.r[m]);
 return u.slice(0,3)}
