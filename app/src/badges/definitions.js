/* The badges: each one's value is worked out from your progress; tiers are the thresholds */
import { S, statusOf } from '../state/store';
import { ITEM, isPhrase } from '../state/items';
import { streak } from '../state/srs';
import { defineAchievements } from './achievements';
import { D, TAGSORT, ORDER } from '../data/phrases';
import { VOC } from '../data/vocab';
import { G } from '../data/grammar';
import { C } from '../data/culture';
import { DAY } from '../lib/util';
import { inpAll } from '../media/input';
const achDays=()=>Object.keys(S.log).filter(d=>S.log[d]&&S.log[d].r>0).sort();
function achBestStreak(){let best=0,run=0,prev=null;for(const d of achDays()){const t=new Date(d+"T12:00");run=prev&&(t-prev)<1.5*DAY?run+1:1;best=Math.max(best,run);prev=t}return Math.max(best,streak())}
function achComeback(){let n=0,prev=null;for(const d of achDays()){const t=new Date(d+"T12:00");if(prev&&(t-prev)>=7*DAY)n++;prev=t}return n}
const achKnown=pre=>Object.keys(S.items).filter(id=>(pre?id.startsWith(pre):isPhrase(id))&&S.items[id].ivl>=7).length;
function achPerfect(){const all=x=>x&&x.best>=(x.bof||x.of);let n=Object.values(S.gScores).filter(x=>x.best>=10).length;
 for(const o of [S.vq,S.kq,S.jScores])n+=Object.values(o||{}).filter(all).length;return n+(all(S.cq)?1:0)+(all(S.kqz)?1:0)}
defineAchievements([
 {id:"streak",ic:"flame",n:"Daily habit",j:"{毎日|まいにち}",u:"day streak (best)",v:achBestStreak,t:[3,7,14,30,100,365]},
 {id:"days",ic:"calendar-check",n:"Study days",j:"{勉強日|べんきょうび}",u:"days studied",v:()=>achDays().length,t:[5,30,100,250,500]},
 {id:"rev",ic:"repeat",n:"Reviewer",j:"{復習|ふくしゅう}",u:"reviews",v:()=>Object.values(S.log).reduce((a,l)=>a+(l.r||0),0),t:[50,250,1000,3000,10000]},
 {id:"phr",ic:"message-square-quote",n:"Phrasebook",j:"フレーズ",u:"phrases known",v:()=>achKnown(),t:[10,50,150,300,D.length]},
 {id:"theme",ic:"map",n:"Theme master",j:"{制覇|せいは}",u:"themes fully known",v:()=>TAGSORT.filter(t=>ORDER.every(id=>ITEM[id].tag!==t||statusOf(id)==="known")).length,t:[1,4,8,TAGSORT.length]},
 {id:"word",ic:"book-a",n:"Word hoard",j:"{単語|たんご}",u:"words known",v:()=>new Set([...Object.keys(S.vKnown),...Object.keys(S.items).filter(id=>id.startsWith("v:")&&S.items[id].ivl>=7)]).size,t:[25,100,300,VOC.length]},
 {id:"kanji",ic:"brush",n:"Kanji collector",j:"{漢字|かんじ}",u:"kanji met",v:()=>Object.keys(S.kanji).length,t:[25,100,300,800]},
 {id:"gram",ic:"book-open-text",n:"Grammar",j:"{文法|ぶんぽう}",u:"grammar lessons",v:()=>S.gDone.length,t:[1,10,25,G.length]},
 {id:"cult",ic:"landmark",n:"Culture buff",j:"{文化|ぶんか}",u:"culture lessons",v:()=>S.cDone.length,t:[1,10,30,C.length]},
 {id:"rp",ic:"drama",n:"Conversationalist",j:"{会話|かいわ}",u:"roleplays",v:()=>S.rpLog.length,t:[1,10,30,100]},
 {id:"miss",ic:"target",n:"Mission accomplished",j:"{任務完了|にんむかんりょう}",u:"perfect missions",v:()=>S.rpLog.filter(l=>l.m==="mission"&&l.of&&l.done>=l.of).length,t:[1,5,20]},
 {id:"media",ic:"tv",n:"Immersion",j:"{多聴多読|たちょうたどく}",u:"min of real Japanese",v:()=>inpAll(),t:[60,300,1200,3000,6000]},
 {id:"ace",ic:"award",n:"Ace",j:"{満点|まんてん}",u:"perfect quiz scores",v:achPerfect,t:[1,5,15,40]},
 {id:"build",ic:"blocks",n:"Builder",j:"{組|く}み{立|た}て",u:"sentences built",v:()=>S.ax.ob,t:[5,25,100]},
 {id:"pday",ic:"sparkles",n:"Perfect day",j:"{完璧|かんぺき}",u:"days with every step done",v:()=>Object.keys(S.ax.pd).length,t:[1,7,30,100]},
 {id:"back",ic:"undo-2",n:"Welcome back",j:"お{帰|かえ}り",u:"comeback after a week away",v:achComeback,t:[1]},
 {id:"bird",ic:"sunrise",n:"Early bird",j:"{早起|はやお}き",u:"review between 5 and 7 am",v:()=>S.ax.bird,t:[1]},
 {id:"owl",ic:"moon",n:"Night owl",j:"{夜更|よふ}かし",u:"review after 11 pm",v:()=>S.ax.owl,t:[1]}
]);
