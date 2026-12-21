/* Review scheduling (spaced repetition): grading, previews, what is due, today's log, the streak */
import { S, save } from "./store";
import { DAY, endToday, ymd } from "../lib/util";
import { ITEM } from "./items";
export const todayLog=()=>S.log[ymd()]||(S.log[ymd()]={r:0,n:0});
/* a card you have forgotten this many times after learning it (missing it again while relearning the same day doesn't count twice) is a leech ("sticky card"): the app offers help with it */
export const LEECH=4;
export function dueIds(){const e=endToday();return Object.keys(S.items).filter(id=>ITEM[id]&&!S.items[id].susp&&S.items[id].due<=e).sort((a,b)=>S.items[a].due-S.items[b].due)}
export function grade(id,g){
 const s=S.items[id]||(S.items[id]={ivl:0,ease:2.5,reps:0,lapses:0,due:0});delete s.mk;
 const now=Date.now();
 if(g<=2){
  /* not right yet: relearn now, keep in today's session */
  if(s.ivl>=1){if(g===1){if(!s.relearn){s.lapses++;if(s.lapses>=(s.leechAt||0)+LEECH)s.leech=true}s.ease=Math.max(1.3,s.ease-.2);s.ivl=Math.max(1,s.ivl*.25)}else s.ease=Math.max(1.3,s.ease-.15)}
  s.relearn=true;s.due=now+(g===1?60e3:5*60e3);
 }else{
  let ivl;
  if(s.relearn)ivl=g===3?Math.max(1,s.ivl):Math.max(2,s.ivl*1.5);
  else if(s.ivl<1)ivl=g===3?1:4;
  else if(g===3)ivl=s.ivl*s.ease;
  else{s.ease+=.15;ivl=s.ivl*s.ease*1.3}
  ivl=Math.min(365,ivl*(.95+Math.random()*.1));
  s.ivl=ivl;s.relearn=false;s.due=now+Math.round(ivl)*DAY-3*3600e3;
 }
 s.reps++;s.last=g;s.seen=now;
 {const hr=new Date().getHours();if(hr>=23||hr<3)S.ax.owl++;else if(hr>=5&&hr<7)S.ax.bird++}
 todayLog().r++;save();
}
export function preview(id,g){
 if(g<=2)return"again today";
 const s=S.items[id];let v;
 if(!s||(s.ivl<1&&!s.relearn))v=g===3?1:4;
 else if(s.relearn)v=g===3?Math.max(1,s.ivl):Math.max(2,s.ivl*1.5);
 else v=g===3?s.ivl*s.ease:s.ivl*(s.ease+.15)*1.3;
 return v<30?Math.round(v)+(Math.round(v)===1?" day":" days"):Math.round(v/30)+" mo";
}

/* days in a row with reviews; today counts once you've reviewed (an empty entry for today doesn't break it) */
export function streak(){let n=0;const d=new Date();if(!(S.log[ymd(d)]&&S.log[ymd(d)].r>0))d.setDate(d.getDate()-1);while(S.log[ymd(d)]&&S.log[ymd(d)].r>0){n++;d.setDate(d.getDate()-1)}return n}
