/* Order builder data and logic: places (café, food, ramen, konbini, bar), their options, and the sentence they build */
/* group t: pre = before item, of = item の X, mod = X で ; one = single choice */
export const OB={
coffee:{name:"Coffee shop",tag:"coffee",join:"each",count:true,
 items:[["Coffee","コーヒー"],["Caffe latte","カフェラテ"],["Cappuccino","カプチーノ"],["Americano","アメリカーノ"],["Matcha latte","{抹茶|まっちゃ}ラテ"],["Tea","ティー"]],
 groups:[
  {en:"Hot / iced",t:"pre",one:1,o:[["Hot","ホット"],["Iced","アイス"]]},
  {en:"Size",t:"of",one:1,o:[["small","S"],["medium","M"],["large","L"]]},
  {en:"Milk",t:"mod",one:1,o:[["oat milk","オーツミルク"],["soy milk","{豆乳|とうにゅう}"],["low-fat milk","{低脂肪|ていしぼう}"]]},
  {en:"Sweetness",t:"mod",one:1,o:[["no sugar","{砂糖|さとう}なし"],["no syrup","シロップなし"],["less syrup","シロップ{少|すく}なめ"]]},
  {en:"Extras",t:"mod",o:[["decaf","デカフェ"],["extra shot","ショット{追加|ついか}"],["no whipped cream","ホイップなし"],["light ice","{氷|こおり}{少|すく}なめ"],["no ice","{氷|こおり}なし"]]}]},
food:{name:"Restaurant",tag:"food",join:"each",count:true,
 items:[["Fried chicken set meal","{唐揚|からあ}げ{定食|ていしょく}"],["Ginger pork set meal","しょうが{焼|や}き{定食|ていしょく}"],["Curry rice","カレーライス"],["Chicken & egg rice bowl","{親子丼|おやこどん}"],["Tempura udon","{天|てん}ぷらうどん"],["Pork cutlet bowl","カツ{丼|どん}"]],
 groups:[
  {en:"Portion",t:"mod",one:1,o:[["large portion","{大盛|おおも}り"],["small portion","{少|すく}なめ"]]},
  {en:"Rice",t:"mod",one:1,o:[["extra rice","ご{飯|はん}{大盛|おおも}り"],["less rice","ご{飯|はん}{少|すく}なめ"]]},
  {en:"Leave out",t:"mod",o:[["no green onions","ネギ{抜|ぬ}き"],["no onions","{玉|たま}ねぎ{抜|ぬ}き"],["no wasabi","わさび{抜|ぬ}き"],["no cilantro","パクチー{抜|ぬ}き"]]},
  {en:"Spice",t:"mod",one:1,o:[["mild","{辛|から}さ{控|ひか}えめ"],["extra spicy","{辛|から}め"]]},
  {en:"Sauce",t:"mod",o:[["dressing on the side","ドレッシング{別|べつ}"],["sauce on the side","ソース{別|べつ}"]]}]},
ramen:{name:"Ramen",tag:"food",join:"last",count:true,
 items:[["Soy sauce ramen","しょうゆラーメン"],["Miso ramen","{味噌|みそ}ラーメン"],["Pork-bone ramen","{豚骨|とんこつ}ラーメン"],["Salt ramen","{塩|しお}ラーメン"],["Dipping noodles","つけ{麺|めん}"]],
 groups:[
  {en:"Noodles",t:"mod",one:1,o:[["firm noodles","{麺|めん}かため"],["soft noodles","{麺|めん}やわらかめ"]]},
  {en:"Flavor",t:"mod",one:1,o:[["rich flavor","{味|あじ}{濃|こ}いめ"],["light flavor","{味|あじ}{薄|うす}め"]]},
  {en:"Oil",t:"mod",one:1,o:[["extra oil","{油|あぶら}{多|おお}め"],["less oil","{油|あぶら}{少|すく}なめ"]]},
  {en:"Portion",t:"mod",one:1,o:[["large portion","{大盛|おおも}り"]]},
  {en:"Toppings",t:"mod",o:[["seasoned egg","{味玉|あじたま}トッピング"],["extra chashu pork","チャーシュー{追加|ついか}"],["extra green onions","ネギ{多|おお}め"],["extra seaweed","のり{追加|ついか}"]]}]},
konbini:{name:"Konbini",tag:"konbini",join:"replies",
 groups:[
  {en:"Heating",one:1,o:[["heat it up, please","{温|あたた}めお{願|ねが}いします"],["no need to heat it","{温|あたた}めなくて{大丈夫|だいじょうぶ}です"]]},
  {en:"Utensils",u:1,o:[["chopsticks","お{箸|はし}"],["a spoon","スプーン"],["a fork","フォーク"]]},
  {en:"Bag",one:1,o:[["a bag, please","{袋|ふくろ}、お{願|ねが}いします"],["no bag","{袋|ふくろ}、{大丈夫|だいじょうぶ}です"]]},
  {en:"Receipt",one:1,o:[["no receipt","レシート、{大丈夫|だいじょうぶ}です"]]},
  {en:"Paying",one:1,o:[["by card","カードで"],["by transit IC card","{交通系|こうつうけい}ICで"],["by PayPay","PayPayで"],["in cash","{現金|げんきん}で"]]}]},
bar:{name:"Bar & izakaya",tag:"cafe",join:"each",count:true,
 items:[["Draft beer","{生|なま}"],["Highball","ハイボール"],["Lemon sour","レモンサワー"],["Plum wine","{梅酒|うめしゅ}"],["Sweet-potato shochu","{芋焼酎|いもじょうちゅう}"],["Barley shochu","{麦焼酎|むぎじょうちゅう}"]],
 groups:[
  {en:"How",t:"of",one:1,o:[["on the rocks","ロック"],["with soda","ソーダ{割|わ}り"],["with water","{水割|みずわ}り"],["with hot water","お{湯割|ゆわ}り"]]},
  {en:"Strength",t:"mod",one:1,o:[["strong","{濃|こ}いめ"],["weak","{薄|うす}め"]]},
  {en:"Ice",t:"mod",one:1,o:[["no ice","{氷|こおり}なし"]]}]}
};
export const OBCOUNT=[["2","{二|ふた}つ"],["3","{三|みっ}つ"]];
export const OBFOR={coffee:"coffee",cf_iced:"coffee",cf_blend:"coffee",cf_oat:"coffee",cf_hots:"coffee",cf_pointone:"coffee",cf_ice:"coffee",cf_decaf:"coffee",cf_andalso:"coffee",cf_cake:"coffee",mochikaeri:"coffee",
 korenishimasu:"food",chuumon:"food",oomori:"food",fd_nuki:"food",fd_same:"food",fd_spice:"food",omizu:"food",
 fukuro:"konbini",fukuroiran:"konbini",spoon:"konbini",receipt:"konbini",ic:"konbini",atatame:"konbini",hashi:"konbini",
 namabeer:"bar",toriaezu:"bar",okawari:"bar"};
/* sel: {item:i, c:count index or -1, g:[[option indexes] per group]} -> {jp, en} */
export function obCompose(pk,sel){
 const P=OB[pk],G=P.groups,pick=(gi)=>(sel.g[gi]||[]).map(i=>G[gi].o[i]);
 if(P.join==="replies"){
  const jp=[],en=[];G.forEach((g,gi)=>{const o=pick(gi);if(!o.length)return;
   if(g.u){jp.push(o.map(x=>x[1]).join("と")+"、お{願|ねが}いします");en.push(o.map(x=>x[0]).join(" and ")+", please")}
   else{jp.push(o[0][1]);en.push(o[0][0])}});
  if(!jp.length)return null;
  return {jp:jp.join("。")+"。",en:en.map(s=>s[0].toUpperCase()+s.slice(1)).join(". ")+"."};
 }
 const it=P.items[sel.item];let hd="",tl="",mods=[],en=[];
 G.forEach((g,gi)=>pick(gi).forEach(o=>{if(g.t==="pre")hd+=o[1];else if(g.t==="of")tl+="の"+o[1];else mods.push(o[1]);
  if(g.t==="pre")en.unshift(o[0]);else en.push(o[0])}));
 const pre=en.length&&G[0].t==="pre"&&pick(0).length?en.shift():"";
 const head=hd+it[1]+tl, cnt=sel.c>=0?OBCOUNT[sel.c]:null;
 let jp=head;
 if(mods.length)jp+="、"+(P.join==="last"?mods.join("、")+"で":mods.map(m=>m+"で").join("、"));
 else if(!cnt)jp+="で";
 if(cnt)jp+="、"+cnt[1];
 jp+="お{願|ねが}いします";
 const name=(pre?pre+" ":"")+(pre?it[0].toLowerCase():it[0]);
 return {jp,en:(cnt?cnt[0]+" × ":"")+name+(en.length?", "+en.join(", "):"")};
}
export function obRandom(pk){
 const P=OB[pk],sel={item:P.items?Math.floor(Math.random()*P.items.length):0,c:P.count&&Math.random()<.25?Math.floor(Math.random()*OBCOUNT.length):-1,g:[]};
 const r=Math.random;
 P.groups.forEach((g,gi)=>{
  if(g.t==="pre"){sel.g[gi]=[Math.floor(r()*g.o.length)];return}
  if(g.one){sel.g[gi]=r()<.5?[Math.floor(r()*g.o.length)]:[];return}
  sel.g[gi]=g.o.map((_,i)=>i).filter(()=>r()<.25).slice(0,2);
 });
 if(P.join==="replies"&&!sel.g.some(x=>x.length))sel.g[0]=[0];
 /* keep it a mouthful, not a novel: at most 3 options */
 let n=0;sel.g.forEach((x,gi)=>{if(P.groups[gi].t==="pre")return;sel.g[gi]=x.filter(()=>++n<=3)});
 /* always at least one change, so there is something to practice */
 if(!n){const gs=P.groups.map((g,gi)=>gi).filter(gi=>P.groups[gi].t!=="pre");const gi=gs[Math.floor(r()*gs.length)];sel.g[gi]=[Math.floor(r()*P.groups[gi].o.length)]}
 return sel;
}
export function obEmpty(pk){const P=OB[pk];return {item:0,c:-1,g:P.groups.map(g=>g.t==="pre"?[0]:[])}}
