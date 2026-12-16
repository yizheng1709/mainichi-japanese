/* Sentence builders: reservations, trains, directions, taxi, hotel, pharmacy, haircut, TCG, self-intro, counters */
import { ctW } from "./counters";
/* option: [chip label, jp, english sentence?]; group: {en, one?, req? (always one picked), wrap?:[jpPre,jpPost,enPre,enPost,enPreForOne?]}
   a builder without compose joins one short sentence per group */
export const blCap=s=>s?s[0].toUpperCase()+s.slice(1):s,blList=a=>a.length<3?a.join(" and "):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
export function blPart(g,xs){
 if(!xs.length)return null;
 if(g.wrap){const w=g.wrap;return [w[0]+xs.map(x=>x[1]).join("と")+w[1],((xs.length===1&&w[4])||w[2])+blList(xs.map(x=>x[0]))+w[3]]}
 return xs.map(x=>[x[1],x[2]||blCap(x[0])+"."]);
}
export function blJoin(parts){parts=parts.filter(Boolean);if(!parts.length)return null;
 return {jp:parts.map(p=>p[0]).join("。")+"。",en:parts.map(p=>blCap(p[1])).join(" ")}}
export const blRest=(B,p,from)=>B.groups.map((g,gi)=>gi>=from?blPart(g,p(gi)):null).filter(Boolean).flatMap(x=>Array.isArray(x[0])?x:[x]);
export const STN=[["Tokyo","{東京|とうきょう}"],["Shinagawa","{品川|しながわ}"],["Nagoya","{名古屋|なごや}"],["Kyoto","{京都|きょうと}"],["Shin-Osaka","{新大阪|しんおおさか}"],["Hiroshima","{広島|ひろしま}"]];
export const BL={
count:{name:"Counters",tag:"",
 hint:"Item, then number + counter, then お願いします/ください. No を before a request; を before a verb (買いたい, 借りたい). Unsure of the counter? つ works for most things.",
 groups:[
  {en:"Item",req:1,o:[
   ["tickets","{切符|きっぷ}","mai","ticket","tickets"],["cards","カード","mai","card","cards"],["T-shirts","Tシャツ","mai","T-shirt","T-shirts"],["plates","お{皿|さら}","mai","plate","plates"],["stamps","{切手|きって}","mai","stamp","stamps"],
   ["bottles of beer","{瓶|びん}ビール","hon","bottle of beer","bottles of beer"],["umbrellas","{傘|かさ}","hon","umbrella","umbrellas"],["pens","ペン","hon","pen","pens"],["bananas","バナナ","hon","banana","bananas"],
   ["books","{本|ほん}","satsu","book","books"],["manga","{漫画|まんが}","satsu","manga volume","manga volumes"],
   ["rice balls","おにぎり","ko","rice ball","rice balls"],["eggs","{卵|たまご}","ko","egg","eggs"],["cakes","ケーキ","ko","piece of cake","pieces of cake"],["apples","りんご","ko","apple","apples"],
   ["beers (glass)","{生|なま}ビール","hai","draft beer","draft beers"],["glasses of water","お{水|みず}","hai","glass of water","glasses of water"],["bowls of rice","ご{飯|はん}","hai","bowl of rice","bowls of rice"],
   ["this one","これ","tsu","of these","of these"],["ice creams","アイス","tsu","ice cream","ice creams"],
   ["bikes","{自転車|じてんしゃ}","dai","bike","bikes"],["cars","{車|くるま}","dai","car","cars"],
   ["yukata","{浴衣|ゆかた}","chaku","yukata","yukata"],["pairs of socks","{靴下|くつした}","soku","pair of socks","pairs of socks"],["pairs of shoes","{靴|くつ}","soku","pair of shoes","pairs of shoes"],
   ["adults (people)","{大人|おとな}","nin","adult","adults"],["children (people)","{子供|こども}","nin","child","children"],
   ["packs of this","これ","pack","pack of these","packs of these"],["boxes of this pack","このパック","hako","box of this pack","boxes of this pack"],
   ["nights (hotel)","","haku","night","nights"]]},
  {en:"How many",req:1,o:[["1",1],["2",2],["3",3],["4",4],["5",5],["6",6],["7",7],["8",8],["9",9],["10",10]]},
  {en:"Say",req:1,o:[["… please","お{願|ねが}いします"],["Can I have…","ください"],["I'd like to buy…","を{買|か}いたいです"],["I'd like to rent…","を{借|か}りたいです"],["Do you have…?","ありますか"]]}],
 compose:p=>{const it=p(0)[0],n=p(1)[0][1],a=p(2)[0],ai=BL.count.groups[2].o.indexOf(a),c=it[2],en=n===1?it[3]:it[4],num=`${n} ${en}`;
  let jp;
  if(!it[1])jp=ctW(c,n)+(ai>=2?(ai===4?"、{空|あ}いていますか":"お{願|ねが}いします"):a[1]);
  else if(ai===2||ai===3)jp=it[1]+a[1].slice(0,1)+ctW(c,n)+a[1].slice(1);
  else if(ai===4)jp=it[1]+"は"+ctW(c,n)+"ありますか";
  else jp=it[1]+ctW(c,n)+a[1];
  const ens=!it[1]?(ai===4?`Do you have a room for ${n} ${en}?`:`${n} ${en}, please.`):[`${num}, please.`,`Can I have ${num}?`,`I'd like to buy ${num}.`,`I'd like to rent ${num}.`,`Do you have ${num}?`][ai];
  return {jp:jp+(ai===4?"":"。"),en:ens}}
},
resv:{name:"Reservation",tag:"resv",
 hint:"Date の time に、people で、seat を予約したいです. Extras go in their own short sentences. Phone or counter both work.",
 groups:[
  {en:"Date",one:1,o:[["today","{今日|きょう}"],["tomorrow","{明日|あした}"],["day after tomorrow","{明後日|あさって}","the day after tomorrow"],["this Saturday","{今週|こんしゅう}の{土曜日|どようび}"],["Dec 20","12{月|がつ}20{日|はつか}","on Dec 20"]]},
  {en:"Time",one:1,o:[["6:00 pm","18{時|じ}"],["6:30 pm","18{時半|じはん}"],["7:00 pm","19{時|じ}"],["8:00 pm","20{時|じ}"]]},
  {en:"People",one:1,o:[["1","1{名|めい}"],["2","2{名|めい}"],["3","3{名|めい}"],["4","4{名|めい}"]]},
  {en:"Seat",one:1,o:[["counter","カウンター{席|せき}","counter seats"],["table","テーブル{席|せき}","a table"],["private room","{個室|こしつ}","a private room"]]},
  {en:"Food",one:1,o:[["course menu","コースでお{願|ねが}いします","The set course, please."],["à la carte","{席|せき}だけの{予約|よやく}でお{願|ねが}いします","Just the table; we'll order from the menu."]]},
  {en:"Requests",o:[["birthday","{誕生日|たんじょうび}のお{祝|いわ}いです","It's a birthday celebration."],["food allergy","{食物|しょくもつ}アレルギーがあります","I have a food allergy."],["English menu?","{英語|えいご}のメニューはありますか","Do you have an English menu?"],["kids OK?","{子|こ}ども{連|づ}れでも{大丈夫|だいじょうぶ}ですか","Is it OK to bring kids?"]]}],
 compose(p){
  const [d,t,n,s]=[0,1,2,3].map(i=>p(i)[0]),a=[];
  if(t)a.push((d?d[1]+"の":"")+t[1]+"に");else if(d)a.push(d[1]+(/月/.test(d[1])?"に":""));
  if(n)a.push(n[1]+"で");if(s)a.push(s[1]+"を");
  let jp=a.join("、");if(jp&&!/[にでを]$/.test(jp))jp+="、";jp+="{予約|よやく}したいです";
  const en="I'd like to "+(s?"book "+s[2]:"make a reservation")+(n?" for "+n[0]+(n[0]==="1"?" person":" people"):"")+(d?" "+(d[2]||d[0]):"")+(t?" at "+t[0]:"")+".";
  return blJoin([[jp,en],...blRest(this,p,4)]);
 }},
train:{name:"Train tickets",tag:"train",
 hint:"Counter style: from から to まで、which train、ticket type を how many、seat で お願いします. Same words work at the ticket machine's help call.",
 groups:[
  {en:"From",one:1,o:STN},
  {en:"To",one:1,o:STN},
  {en:"When",one:1,o:[["next train","{次|つぎ}の{新幹線|しんかんせん}で","on the next train"],["around 10 am","10{時|じ}ごろの{新幹線|しんかんせん}で","on a train around 10 am"],["tomorrow morning","{明日|あした}の{朝|あさ}の{新幹線|しんかんせん}で","tomorrow morning"]]},
  {en:"Trip",one:1,o:[["one-way","{片道|かたみち}"],["round trip","{往復|おうふく}"]]},
  {en:"Car",one:1,o:[["reserved","{指定席|していせき}"],["non-reserved","{自由席|じゆうせき}"],["Green Car","グリーン{車|しゃ}"]]},
  {en:"Tickets",one:1,o:[["1","1{枚|まい}"],["2","2{枚|まい}"],["3","3{枚|まい}"],["4","4{枚|まい}"]]},
  {en:"Seat",one:1,o:[["window","{窓側|まどがわ}","a window seat"],["aisle","{通路側|つうろがわ}","an aisle seat"],["together","{隣同士|となりどうし}の{席|せき}","seats together"]]}],
 compose(p){
  const [f,t0,w,tr,car,c,se]=[0,1,2,3,4,5,6].map(i=>p(i)[0]),t=t0===f?null:t0,a=[];
  if(f||t)a.push((f?f[1]+"から":"")+(t?t[1]+"まで":""));
  if(w)a.push(w[1]);
  const noun=(tr?tr[1]+(car?"の":""):"")+(car?car[1]:"");
  if(noun&&c)a.push(noun+"を"+c[1]);else if(noun)a.push(noun+(se?"":"で"));else if(c)a.push(c[1]);
  if(se)a.push(se[1]+"で");
  if(!a.length)return null;
  const words=[tr&&tr[0],car&&car[0]+(car[0]==="Green Car"?"":" seat")].filter(Boolean).join(" "),many=c&&c[0]!=="1";
  const en=(c?c[0]+" ":"")+(words?words+" ":"")+(many?"tickets":"ticket")+(f?" from "+f[0]:"")+(t?" to "+t[0]:"")+(w?", "+w[2]:"")+(se?", "+se[2]:"")+", please.";
  return {jp:a.join("、")+"お{願|ねが}いします。",en:blCap(en)};
 },
 fix(sel){if(sel.g[0].length||sel.g[1].length){const a=Math.floor(Math.random()*STN.length);let b=Math.floor(Math.random()*(STN.length-1));if(b>=a)b++;sel.g[0]=[a];sel.g[1]=[b]}}},
dir:{name:"Directions",tag:"dir",
 hint:"Start with すみません. “Getting there” is used by “how do I get there” and “how long”.",
 groups:[
  {en:"Place",one:1,req:1,o:[["station","{駅|えき}","the station","a station"],["konbini","コンビニ","the konbini","a konbini"],["restroom","トイレ","the restroom","a restroom"],["ATM","ATM","the ATM","an ATM"],["taxi stand","タクシー{乗|の}り{場|ば}","the taxi stand","a taxi stand"],["bus stop","バス{停|てい}","the bus stop","a bus stop"]]},
  {en:"Ask",one:1,req:1,o:[["where is it?"],["any nearby?"],["how do I get there?"],["how long?"],["is it far?"],["can I walk?"]]},
  {en:"Getting there",one:1,o:[["on foot","{歩|ある}いて"],["by train","{電車|でんしゃ}で"],["by bus","バスで"],["by taxi","タクシーで"]]}],
 compose(p){
  const P=p(0)[0],q=p(1)[0],m=p(2)[0];if(!P||!q)return null;
  const k=this.groups[1].o.indexOf(q),M=m&&(k===2||k===3)?m:null,X=P[1];
  const J=[X+"はどこですか","この{近|ちか}くに"+X+"はありますか",X+"まで"+(M?M[1]:"")+"どうやって{行|い}けばいいですか",X+"まで"+(M?M[1]:"")+"どのくらいかかりますか","ここから"+X+"まで{遠|とお}いですか",X+"まで{歩|ある}いて{行|い}けますか"][k];
  const E=["Where is "+P[2]+"?","Is there "+P[3]+" near here?","How do I get to "+P[2]+(M?" "+M[0]:"")+"?","How long does it take to get to "+P[2]+(M?" "+M[0]:"")+"?","Is "+P[2]+" far from here?","Can I walk to "+P[2]+"?"][k];
  return {jp:"すみません、"+J+"。",en:"Excuse me. "+E};
 },
 fix(sel){const k=sel.g[1][0];if(k!==2&&k!==3)sel.g[2]=[]}},
taxi:{name:"Taxi",tag:"dir",
 hint:"Destination + までお願いします. If it's hard to say, show the address: この住所までお願いします.",
 groups:[
  {en:"Go to",one:1,wrap:["","までお{願|ねが}いします","To ",", please."],o:[["Tokyo Station","{東京駅|とうきょうえき}"],["this address","この{住所|じゅうしょ}"],["the airport","{空港|くうこう}"],["Shibuya Station","{渋谷駅|しぶやえき}"]]},
  {en:"Stop on the way",one:1,wrap:["{途中|とちゅう}で","に{寄|よ}ってもらえますか","Could we stop at "," on the way?"],o:[["a konbini","コンビニ"],["an ATM","ATM"]]},
  {en:"Trunk",one:1,o:[["open the trunk","トランクを{開|あ}けてもらえますか","Could you open the trunk?"]]},
  {en:"Speed",one:1,o:[["I'm in a hurry","{急|いそ}いでいます","I'm in a hurry."],["no rush","ゆっくりで{大丈夫|だいじょうぶ}です","No rush."]]},
  {en:"Drop me",one:1,o:[["here is fine","ここで{大丈夫|だいじょうぶ}です","Here is fine."],["at the next light","{次|つぎ}の{信号|しんごう}で{止|と}めてください","Please stop at the next light."],["at the entrance","{入口|いりぐち}の{前|まえ}でお{願|ねが}いします","In front of the entrance, please."]]},
  {en:"Pay",one:1,o:[["card OK?","カードで{払|はら}えますか","Can I pay by card?"],["IC card OK?","{交通系|こうつうけい}ICで{払|はら}えますか","Can I pay with a transit IC card?"],["cash","{現金|げんきん}でお{願|ねが}いします","Cash, please."]]},
  {en:"Receipt",one:1,o:[["receipt","{領収書|りょうしゅうしょ}お{願|ねが}いします","A receipt, please."]]}]},
hotel:{name:"Hotel",tag:"hotel",
 hint:"One short request per thing. 〜てもらえますか = could you…? 〜できますか = can I…?",
 groups:[
  {en:"Front desk",one:1,o:[["check in","チェックインお{願|ねが}いします","Check-in, please."],["check out","チェックアウトお{願|ねが}いします","Check-out, please."]]},
  {en:"Room",one:1,wrap:["","は{空|あ}いていますか","Do you have a "," available?"],o:[["non-smoking","{禁煙|きんえん}の{部屋|へや}"],["twin","ツインの{部屋|へや}"],["double","ダブルの{部屋|へや}"],["Japanese-style","{和室|わしつ}"]].map(x=>[x[0]+" room",x[1]])},
  {en:"Timing",one:1,o:[["early check-in","{早|はや}めにチェックインできますか","Can I check in early?"],["late checkout","レイトチェックアウトはできますか","Can I check out late?"]]},
  {en:"Luggage",one:1,o:[["keep bags till check-in","チェックインまで{荷物|にもつ}を{預|あず}かってもらえますか","Could you keep my bags until check-in?"],["keep bags after checkout","チェックアウトの{後|あと}、{荷物|にもつ}を{預|あず}かってもらえますか","Could you keep my bags after checkout?"]]},
  {en:"Extra",wrap:["","を{追加|ついか}でもらえますか","Could I get an extra ","?"],o:[["towel","タオル"],["pillow","{枕|まくら}"],["blanket","{毛布|もうふ}"],["toothbrush","{歯|は}ブラシ"]]},
  {en:"Ask",o:[["Wi-Fi password","Wi-Fiのパスワードを{教|おし}えてもらえますか","Could you tell me the Wi-Fi password?"],["breakfast time","{朝食|ちょうしょく}は{何時|なんじ}からですか","What time does breakfast start?"],["nearest konbini","{一番|いちばん}{近|ちか}いコンビニはどこですか","Where's the nearest konbini?"]]}]},
pharm:{name:"Pharmacy",tag:"help",
 hint:"Xに効く薬 = medicine that works on X. Then answer the pharmacist's questions in short sentences.",
 groups:[
  {en:"For",one:1,wrap:["","に{効|き}く{薬|くすり}はありますか","Do you have something for ","?"],o:[["a headache","{頭痛|ずつう}"],["a cold","{風邪|かぜ}"],["a stomachache","{腹痛|ふくつう}"],["a fever","{熱|ねつ}"],["a cough","{咳|せき}"],["phlegm","{痰|たん}"],["hay fever","{花粉症|かふんしょう}"],["motion sickness","{乗|の}り{物|もの}{酔|よ}い"],["a sore throat","{喉|のど}の{痛|いた}み"],["a runny nose","{鼻水|はなみず}"],["a stuffy nose","{鼻|はな}づまり"],["nausea","{吐|は}き{気|け}"],["diarrhea","{下痢|げり}"],["constipation","{便秘|べんぴ}"],["heartburn","{胸|むね}やけ"],["a hangover","{二日酔|ふつかよ}い"],["a toothache","{歯|は}の{痛|いた}み"],["itchy eyes","{目|め}のかゆみ"],["bug bites","{虫刺|むしさ}され"],["sore muscles","{筋肉痛|きんにくつう}"],["period cramps","{生理痛|せいりつう}"]]},
  {en:"Since",one:1,o:[["since this morning","{今朝|けさ}からです","Since this morning."],["since yesterday","{昨日|きのう}からです","Since yesterday."],["for 3 days","{三日|みっか}{前|まえ}からです","For three days now."]]},
  {en:"Allergies",one:1,o:[["none","アレルギーはありません","I have no allergies."],["drug allergy","{薬|くすり}のアレルギーがあります","I have a drug allergy."],["aspirin","アスピリンのアレルギーがあります","I'm allergic to aspirin."]]},
  {en:"Form",one:1,wrap:["","がいいです","I'd prefer ","."],o:[["tablets","{錠剤|じょうざい}"],["powder","{粉薬|こなぐすり}"],["capsules","カプセル"],["cream","{塗|ぬ}り{薬|ぐすり}"]]},
  {en:"Drowsy",one:1,o:[["non-drowsy","{眠|ねむ}くならないものがいいです","I'd like one that won't make me drowsy."],["drowsy is OK","{眠|ねむ}くなっても{大丈夫|だいじょうぶ}です","It's fine if it makes me drowsy."]]},
  {en:"Ask",o:[["how often?","{一日|いちにち}{何回|なんかい}{飲|の}めばいいですか","How many times a day should I take it?"],["before or after meals?","{食前|しょくぜん}ですか、{食後|しょくご}ですか","Before or after meals?"]]}]},
hair:{name:"Haircut",tag:"",
 hint:"〜でお願いします / 〜てください. A photo helps: この写真みたいにしてください.",
 groups:[
  {en:"Service",one:1,o:[["cut","カットでお{願|ねが}いします","A cut, please."],["cut + color","カットとカラーでお{願|ねが}いします","A cut and color, please."],["just a trim","{毛先|けさき}を{整|ととの}えるくらいでお{願|ねが}いします","Just a trim on the ends, please."]]},
  {en:"Length",one:1,o:[["1 cm off","1センチくらい{切|き}ってください","About 1 cm off, please."],["3 cm off","3センチくらい{切|き}ってください","About 3 cm off, please."],["to shoulders","{肩|かた}くらいの{長|なが}さにしてください","Shoulder length, please."],["short overall","{全体的|ぜんたいてき}に{短|みじか}くしてください","Short all over, please."]]},
  {en:"Bangs",one:1,o:[["to eyebrows","{前髪|まえがみ}は{眉|まゆ}くらいでお{願|ねが}いします","Bangs at eyebrow length, please."],["leave as is","{前髪|まえがみ}はそのままで{大丈夫|だいじょうぶ}です","Leave the bangs as they are."],["add bangs","{前髪|まえがみ}を{作|つく}りたいです","I'd like bangs."]]},
  {en:"Extras",o:[["thin it out","{量|りょう}を{減|へ}らしてください","Please thin it out."],["layers","レイヤーを{入|い}れてください","Please add layers."],["like this photo","この{写真|しゃしん}みたいにしてください","Like this photo, please."]]},
  {en:"Shampoo",one:1,o:[["yes","シャンプーもお{願|ねが}いします","Shampoo too, please."],["no","シャンプーなしで{大丈夫|だいじょうぶ}です","No shampoo, thanks."]]},
  {en:"Styling",one:1,o:[["no product","ワックスなしで{大丈夫|だいじょうぶ}です","No styling product, thanks."]]}]},
tcg:{name:"TCG shop",tag:"tcg",
 hint:"Card の rarity, then what you want. Rarities are read as letters: SAR = エスエーアール.",
 groups:[
  {en:"Card",one:1,o:[["Pikachu","ピカチュウ"],["Charizard","リザードン"],["Mewtwo","ミュウツー"],["Gengar","ゲンガー"],["this card","このカード"]]},
  {en:"Rarity",one:1,o:[["AR","AR"],["SR","SR"],["SAR","SAR"],["UR","UR"],["promo","プロモ"]]},
  {en:"Copies",one:1,o:[["2","2{枚|まい}"],["3","3{枚|まい}"],["4","4{枚|まい}"]]},
  {en:"I want to",one:1,req:1,o:[["ask if in stock"],["ask the price"],["buy it"],["have it held"],["sell it to the shop"],["see the card"]]},
  {en:"Condition",one:1,o:[["near mint only","{美品|びひん}がいいです","I'd like one in near-mint condition."],["played is OK","{傷|きず}ありでも{大丈夫|だいじょうぶ}です","Played condition is fine."],["English version?","{英語版|えいごばん}はありますか","Do you have the English version?"]]}],
 compose(p){
  const [c,r,n,a]=[0,1,2,3].map(i=>p(i)[0]),k=this.groups[3].o.indexOf(a);
  const thisC=c&&c[0]==="this card",X=thisC?"このカード":c?c[1]+(r?"の"+r[1]:""):r?r[1]:"これ";
  const xe=thisC?"this card":c?"the "+c[0]+(r?" "+r[0]:""):r?"the "+r[0]:"this",N=n?n[1]:"",ne=n?n[0]+" of ":"";
  const J=[X+(N?"の{在庫|ざいこ}は"+N:"は")+"ありますか",X+(N?"、"+N+"で":"は")+"いくらですか",X+(N?"を"+N:"、")+"お{願|ねが}いします",X+"を"+(N?N:"")+"{取|と}り{置|お}きできますか",X+"を"+(N?N:"")+"{買|か}い{取|と}ってもらえますか",X+"を{見|み}せてもらえますか"][k];
  const E=["Do you have "+ne+xe+"?","How much "+(n?"for "+ne+xe:"is "+xe)+"?","I'll take "+ne+xe+", please.","Can you hold "+ne+xe+" for me?","Would you buy "+ne+xe.replace(/^the /,"my ")+"?","Could I see "+xe+"?"][k];
  return blJoin([[J,E],...blRest(this,p,4)]);
 },
 fix(sel){if(!sel.g[0].length)sel.g[0]=[Math.floor(Math.random()*4)]}},
intro:{name:"Self-intro",tag:"talk",
 hint:"Short sentences, each ending in です or ます. Finish with よろしくお願いします.",
 groups:[
  {en:"Start",one:1,o:[["nice to meet you","はじめまして","Nice to meet you."]]},
  {en:"From",one:1,wrap:["","から{来|き}ました","I'm from ","."],o:[["the US","アメリカ"],["the UK","イギリス"],["Canada","カナダ"],["Australia","オーストラリア"],["Singapore","シンガポール"]]},
  {en:"Live in",one:1,wrap:["","に{住|す}んでいます","I live in ","."],o:[["New York","ニューヨーク"],["Los Angeles","ロサンゼルス"],["San Francisco","サンフランシスコ"],["London","ロンドン"],["Toronto","トロント"]]},
  {en:"Work",one:1,o:[["IT","IT{関係|かんけい}の{仕事|しごと}をしています","I work in IT."],["engineer","エンジニアをしています","I'm an engineer."],["office worker","{会社員|かいしゃいん}です","I work at a company."],["teacher","{教師|きょうし}をしています","I'm a teacher."],["nurse","{看護師|かんごし}をしています","I'm a nurse."],["student","{学生|がくせい}です","I'm a student."]]},
  {en:"Hobbies",wrap:["{趣味|しゅみ}は","です","My hobbies are ",".","My hobby is "],o:[["anime","アニメ"],["games","ゲーム"],["cooking","{料理|りょうり}"],["travel","{旅行|りょこう}"],["Pokémon cards","ポケモンカード"],["music","{音楽|おんがく}"]]},
  {en:"Japanese",one:1,o:[["4 yrs in high school","{高校|こうこう}で4{年間|ねんかん}{日本語|にほんご}を{勉強|べんきょう}しました","I studied Japanese for four years in high school."],["relearning","{今|いま}、{日本語|にほんご}を{勉強|べんきょう}し{直|なお}しています","I'm relearning Japanese now."],["self-study","{独学|どくがく}で{日本語|にほんご}を{勉強|べんきょう}しています","I'm teaching myself Japanese."],["just started","{日本語|にほんご}を{勉強|べんきょう}し{始|はじ}めたばかりです","I just started learning Japanese."]]},
  {en:"Why Japan",one:1,o:[["anime got me hooked","アニメがきっかけで{日本|にほん}に{興味|きょうみ}を{持|も}ちました","Anime got me interested in Japan."],["love the food","{日本|にほん}の{食|た}べ{物|もの}が{大好|だいす}きです","I love Japanese food."],["here on a trip","{旅行|りょこう}で{来|き}ました","I'm here on a trip."],["here for work","{仕事|しごと}で{来|き}ました","I'm here for work."]]},
  {en:"Close",one:1,o:[["yoroshiku","よろしくお{願|ねが}いします","Nice to meet you (glad to know you)."],["humble close","まだまだですが、よろしくお{願|ねが}いします","I still have a lot to learn, but glad to know you."]]}],
 fix(sel){sel.g[0]=[0]}}
};
export function blCompose(bk,sel){
 const B=BL[bk],p=gi=>(sel.g[gi]||[]).map(i=>B.groups[gi].o[i]);
 if(B.compose)return B.compose(p);
 return blJoin(blRest(B,p,0));
}
export function blEmpty(bk){return {g:BL[bk].groups.map(g=>g.req?[0]:[])}}
export function blRandom(bk){
 const B=BL[bk],r=Math.random,sel={g:[]};
 B.groups.forEach((g,gi)=>{const pick=()=>Math.floor(r()*g.o.length);
  if(g.req)sel.g[gi]=[pick()];else if(g.one)sel.g[gi]=r()<.45?[pick()]:[];else sel.g[gi]=g.o.map((_,i)=>i).filter(()=>r()<.25).slice(0,2)});
 /* a mouthful, not a novel: at most 3 optional groups */
 let n=0;sel.g.forEach((x,gi)=>{if(B.groups[gi].req||!x.length)return;if(++n>3)sel.g[gi]=[]});
 /* (a builder whose groups are all required, like Counters, has no optional change to add) */
 if(!n){const gs=B.groups.map((g,gi)=>gi).filter(gi=>!B.groups[gi].req);if(gs.length){const gi=gs[Math.floor(r()*gs.length)];sel.g[gi]=[Math.floor(r()*B.groups[gi].o.length)]}}
 if(B.fix)B.fix(sel);
 return sel;
}
