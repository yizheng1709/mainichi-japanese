#!/usr/bin/env python3
# Historical: already applied. It edited the single-file app; the data now lives in app/src/data/ (phrases.js, culture.js) and app/src/legacy.js (grammar G), so update the paths before reusing it.
"""12 new phrase themes, a hearsay grammar lesson (によると / そうです / らしい) and 14 culture lessons.
Idempotent: skips phrase ids, grammar ids and culture ids already in app/src/legacy.js."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, "app", "src", "legacy.js")
s = open(P, encoding="utf-8").read()

NEWTAGS = [("date", "Dating"), ("desc", "Describing people"), ("pol", "Politics & news"), ("gov", "City office & government"),
           ("weather", "Weather"), ("hair", "Hair salon"), ("nail", "Nail salon"), ("derm", "Dermatologist"),
           ("doctor", "Doctor's visit"), ("massage", "Massage"), ("grocery", "Grocery store"), ("depato", "Department store")]
# existing small-talk phrases that move into the new themes (ids kept, so progress stays)
RETAG = {"wx_": "weather", "hd_": "hair"}
NEWWHO = {"doctor": "Doctor", "nurse": "Nurse", "receptionist": "Receptionist", "therapist": "Therapist",
          "nail artist": "Nail artist", "news": "News"}

N = [
# ---------- Dating ----------
["dt_free","date",2,"{今度|こんど}の{週末|しゅうまつ}、{空|あ}いてますか","Are you free this weekend?","{今度|こんど}の{週末|しゅうまつ}{空|あ}いてる？","空いてる = free (time or seats)."],
["dt_meal","date",2,"よかったら、{今度|こんど}ご{飯|はん}{行|い}きませんか","If you'd like, want to get dinner sometime?","{今度|こんど}ご{飯|はん}{行|い}かない？","The standard low-pressure ask. 〜ませんか = won't you…?"],
["dt_line","date",2,"LINEを{交換|こうかん}しませんか","Shall we swap LINE?","LINE{交換|こうかん}しよう","LINE (ライン) is Japan's main messaging app."],
["dt_two","date",3,"{二人|ふたり}で{出|で}かけませんか","Want to go out, just the two of us?","{二人|ふたり}で{出|で}かけない？","二人で makes it clearly a date, not a group hangout."],
["dt_where","date",1,"どこに{行|い}きたいですか","Where would you like to go?","どこ{行|い}きたい？",""],
["dt_meet","date",3,"{駅|えき}の{改札|かいさつ}で{待|ま}ち{合|あ}わせしましょう","Let's meet at the station ticket gates.","{改札|かいさつ}で{待|ま}ち{合|あ}わせね","待ち合わせ = meeting at a set place. Ticket gates are the classic spot."],
["dt_late","date",2,"ごめんなさい、{少|すこ}し{遅|おく}れます","Sorry, I'll be a little late.","ごめん、ちょっと{遅|おく}れる","Being late is a big deal; message before the time."],
["dt_fun","date",2,"{今日|きょう}はすごく{楽|たの}しかったです","I had a great time today.","{今日|きょう}めっちゃ{楽|たの}しかった！",""],
["dt_again","date",2,"また{会|あ}いたいです","I'd like to see you again.","また{会|あ}いたいな",""],
["dt_split","date",2,"{割|わ}り{勘|かん}にしましょう","Let's split the bill.","{割|わ}り{勘|かん}にしよう","割り勘 = splitting evenly. Who pays on dates varies; offering is polite."],
["dt_treat","date",2,"{今日|きょう}は{私|わたし}がおごります","Today's on me.","{今日|きょう}はおごるよ","おごる = to treat someone."],
["dt_type","date",2,"どんな{人|ひと}がタイプですか","What's your type?","どんな{人|ひと}がタイプ？","タイプ = the kind of person you're into."],
["dt_single","date",2,"{彼氏|かれし}はいますか","Do you have a boyfriend?","{彼氏|かれし}いる？","彼女 (かのじょ) = girlfriend. People ask this surprisingly directly."],
["dt_confess","date",3,"{好|す}きです。{付|つ}き{合|あ}ってください","I like you. Will you go out with me?","{好|す}き。{付|つ}き{合|あ}って","The 告白 (こくはく, confession): dating officially starts after it."],
["dt_months","date",3,"{付|つ}き{合|あ}って{三|さん}か{月|げつ}です","We've been dating for three months.","{付|つ}き{合|あ}って{三|さん}か{月|げつ}","Couples often celebrate monthly anniversaries early on."],
["dt_suits","date",2,"その{服|ふく}、{似合|にあ}ってますね","That outfit really suits you.","その{服|ふく}{似合|にあ}ってるね","似合う = to suit someone."],
["dt_walk","date",3,"{駅|えき}まで{送|おく}りますね","I'll walk you to the station.","{駅|えき}まで{送|おく}るよ","送る = to see someone off or take them somewhere."],
["dt_home","date",2,"{着|つ}いたら{連絡|れんらく}してください","Message me when you get home.","{着|つ}いたら{連絡|れんらく}してね",""],
["dt_app","date",3,"マッチングアプリで{知|し}り{合|あ}いました","We met on a dating app.","マッチングアプリで{知|し}り{合|あ}った","Dating apps are called マッチングアプリ, often マチアプ."],
["dt_goukon","date",3,"{合|ごう}コンに{行|い}ったことがありますか","Have you ever been to a group blind date?","{合|ごう}コン{行|い}ったことある？","合コン = a group dinner where friends bring friends to meet."],
# ---------- Describing people ----------
["pp_tall","desc",1,"{背|せ}が{高|たか}いですね","You're tall, aren't you?","{背|せ}{高|たか}いね","背が低い (ひくい) = short."],
["pp_glasses","desc",2,"{髪|かみ}が{短|みじか}くて、メガネをかけています","He has short hair and wears glasses.","","Glasses: かける. Hat: かぶる. Earrings: つける."],
["pp_kind","desc",1,"とても{優|やさ}しい{人|ひと}です","They're a very kind person.","めっちゃ{優|やさ}しい",""],
["pp_funny","desc",1,"{面白|おもしろ}い{人|ひと}ですね","They're funny, aren't they?","{面白|おもしろ}い{人|ひと}だね",""],
["pp_age","desc",3,"{二十代|にじゅうだい}{後半|こうはん}くらいです","About late twenties.","","〜代 = decade of age: 30代 = in their thirties. 前半 = early, 後半 = late."],
["pp_like","desc",3,"お{母|かあ}さんに{似|に}ていますね","You look like your mother.","お{母|かあ}さんに{似|に}てるね","〜に似ている = to resemble."],
["pp_coat","desc",2,"{赤|あか}いコートを{着|き}ている{人|ひと}です","It's the person in the red coat.","","着る for the upper body, はく for pants and shoes, かぶる for hats."],
["pp_majime","desc",2,"まじめな{人|ひと}です","They're a serious, hard-working person.","","まじめ is praise: diligent and reliable."],
["pp_shy","desc",3,"{人見知|ひとみし}りです","I'm shy around new people.","{人見知|ひとみし}りなんだ","A very common way to describe yourself."],
["pp_bright","desc",2,"{明|あか}るい{性格|せいかく}です","They have a cheerful personality.","","性格 = personality."],
["pp_stylish","desc",1,"おしゃれですね","You're so stylish.","おしゃれだね",""],
["pp_cool","desc",1,"かっこいいですね","He's so cool.","かっこいい！","Means good-looking for people, cool for things."],
["pp_cute","desc",1,"かわいいですね","She's so cute.","かわいい！","Used for anything from babies to bags."],
["pp_young","desc",2,"{若|わか}く{見|み}えますね","You look young.","{若|わか}く{見|み}えるね","A standard compliment. 見える = to look, seem."],
["pp_what","desc",1,"どんな{人|ひと}ですか","What kind of person are they?","どんな{人|ひと}？",""],
["pp_figure","desc",3,"{細|ほそ}くてスタイルがいいです","She's slim and has a nice figure.","","スタイルがいい = good figure, not fashion. People comment on weight more openly than in the US."],
["pp_smart","desc",1,"{頭|あたま}がいいですね","You're smart.","{頭|あたま}いいね",""],
["pp_strict","desc",2,"ちょっと{厳|きび}しい{人|ひと}です","They're a bit strict.","",""],
["pp_laidback","desc",3,"のんびりした{人|ひと}です","They're laid-back.","","のんびり = relaxed, unhurried."],
["pp_mature","desc",3,"{大人|おとな}っぽいですね","You seem so mature.","{大人|おとな}っぽいね","〜っぽい = -ish. 子どもっぽい = childish."],
# ---------- Politics & news ----------
["po_election","pol",2,"{来月|らいげつ}、{選挙|せんきょ}がありますね","There's an election next month, isn't there?","",""],
["po_vote","pol",2,"{投票|とうひょう}に{行|い}きましたか","Did you go and vote?","{投票|とうひょう}{行|い}った？",""],
["po_party","pol",3,"どの{政党|せいとう}を{支持|しじ}していますか","Which party do you support?","","Quite personal in Japan; many people avoid talking politics."],
["po_pm","pol",2,"{総理大臣|そうりだいじん}は{誰|だれ}ですか","Who is the prime minister?","","News often uses 首相 (しゅしょう)."],
["po_nointerest","pol",2,"{政治|せいじ}にはあまり{興味|きょうみ}がないです","I'm not very interested in politics.","{政治|せいじ}あんまり{興味|きょうみ}ない","A common, safe way to opt out."],
["po_news","pol",1,"ニュースで{見|み}ました","I saw it on the news.","ニュースで{見|み}た",""],
["po_tax","pol",3,"また{税金|ぜいきん}が{上|あ}がるそうです","I hear taxes are going up again.","また{税金|ぜいきん}{上|あ}がるって","そうです after a plain verb = 'I heard'."],
["po_approval","pol",3,"{内閣|ないかく}{支持率|しじりつ}が{下|さ}がっています","The cabinet's approval rating is falling. (news)","","支持率 = approval rating. It's reported almost weekly."],
["po_ldp","pol",3,"{自民党|じみんとう}は{長|なが}く{政権|せいけん}を{担|にな}ってきました","The LDP has been in power for a long time.","","自民党 = Liberal Democratic Party. 政権 = (holding) government."],
["po_trucks","pol",2,"{選挙|せんきょ}カーがうるさいですね","The campaign trucks are so loud.","{選挙|せんきょ}カーうるさいね","Candidates drive around repeating their names over loudspeakers."],
["po_turnout","pol",3,"{若者|わかもの}の{投票率|とうひょうりつ}が{低|ひく}いです","Young people's turnout is low.","",""],
["po_eighteen","pol",3,"{日本|にほん}では{十八歳|じゅうはっさい}から{投票|とうひょう}できます","In Japan you can vote from 18.","","Lowered from 20 in 2016."],
["po_think","pol",2,"これについてどう{思|おも}いますか","What do you think about this?","これどう{思|おも}う？",""],
["po_favor","pol",2,"{賛成|さんせい}です","I'm in favor.","{賛成|さんせい}！","反対 (はんたい) = against."],
["po_hard","pol",2,"{難|むずか}しい{問題|もんだい}ですね","That's a difficult issue.","{難|むずか}しいね","The polite way to avoid taking a side."],
["po_scandal","pol",2,"また{政治家|せいじか}のスキャンダルですか","Another politician scandal?","また{政治家|せいじか}のスキャンダル？",""],
["po_prices","pol",3,"{物価|ぶっか}{対策|たいさく}が{必要|ひつよう}だと{思|おも}います","I think we need measures against rising prices.","","物価 = cost of living. 対策 = countermeasures."],
["po_diet","pol",3,"{国会|こっかい}で{議論|ぎろん}されています","It's being debated in the Diet. (news)","","国会 = the Diet, Japan's parliament."],
["po_governor","pol",3,"{知事|ちじ}{選挙|せんきょ}は{誰|だれ}が{勝|か}ちましたか","Who won the governor's election?","","Each prefecture elects a 知事 (governor)."],
["po_speech","pol",3,"{駅前|えきまえ}で{演説|えんぜつ}していますね","Someone's giving a speech outside the station.","","Street speeches (街頭演説) at stations are a campaign staple."],
# ---------- City office & government ----------
["gv_office","gov",2,"{区役所|くやくしょ}はどこですか","Where is the ward office?","","市役所 (しやくしょ) = city hall."],
["gv_movein","gov",3,"{転入届|てんにゅうとどけ}を{出|だ}したいです","I'd like to register my move-in.","","Due within 14 days of moving to a new town."],
["gv_juminhyo","gov",3,"{住民票|じゅうみんひょう}を{一通|いっつう}お{願|ねが}いします","One copy of my residence certificate, please.","","通 = the counter for documents."],
["gv_card","gov",3,"{在留|ざいりゅう}カードを{見|み}せてください","Please show your residence card. (staff)","","Foreign residents must carry it."],
["gv_mynumber","gov",2,"マイナンバーカードを{作|つく}りたいです","I'd like to get a My Number card.","","Japan's national ID number card."],
["gv_form","gov",3,"この{書類|しょるい}の{書|か}き{方|かた}を{教|おし}えてください","Could you show me how to fill out this form?","","〜方 (かた) = how to 〜."],
["gv_ticket","gov",3,"{番号札|ばんごうふだ}をお{取|と}りください","Please take a number. (staff)","",""],
["gv_window","gov",3,"{何番|なんばん}の{窓口|まどぐち}ですか","Which window number?","","窓口 = service counter."],
["gv_called","gov",3,"{番号|ばんごう}が{呼|よ}ばれるまでお{待|ま}ちください","Please wait until your number is called. (staff)","",""],
["gv_hanko","gov",2,"はんこは{必要|ひつよう}ですか","Do I need a personal seal?","","More forms take signatures now, but some still ask for an inked seal."],
["gv_tax","gov",3,"{住民税|じゅうみんぜい}はどこで{払|はら}えますか","Where can I pay resident tax?","","Many tax and utility bills can be paid at a konbini."],
["gv_pension","gov",3,"{年金|ねんきん}について{聞|き}きたいです","I'd like to ask about the pension.","",""],
["gv_insurance","gov",3,"{国民健康保険|こくみんけんこうほけん}に{入|はい}りたいです","I'd like to join national health insurance.","","Often shortened to 国保 (こくほ)."],
["gv_english","gov",2,"{英語|えいご}の{書類|しょるい}はありますか","Do you have the form in English?","",""],
["gv_embassy","gov",2,"アメリカ{大使館|たいしかん}に{行|い}きたいです","I want to go to the US embassy.","",""],
["gv_visa","gov",3,"ビザを{更新|こうしん}したいです","I'd like to renew my visa.","","Done at the regional immigration bureau, 入管 (にゅうかん)."],
["gv_deadline","gov",2,"{締|し}め{切|き}りはいつですか","When's the deadline?","",""],
["gv_id","gov",3,"{身分証明書|みぶんしょうめいしょ}をお{持|も}ちですか","Do you have ID? (staff)","","Often shortened to 身分証."],
["gv_done","gov",3,"お{手続|てつづ}きは{以上|いじょう}です","That completes the procedure. (staff)","","手続き = paperwork, procedure."],
["gv_bring","gov",3,"{何|なに}を{持|も}って{行|い}けばいいですか","What should I bring?","{何|なに}{持|も}ってけばいい？",""],
# ---------- Weather (plus the wx_ small-talk phrases) ----------
["wt_today","weather",1,"{今日|きょう}の{天気|てんき}はどうですか","What's the weather like today?","{今日|きょう}の{天気|てんき}どう？",""],
["wt_forecast","weather",3,"{天気予報|てんきよほう}によると、{明日|あした}は{雨|あめ}だそうです","According to the forecast, it'll rain tomorrow.","{天気予報|てんきよほう}だと{明日|あした}{雨|あめ}だって","See the grammar lesson 'I heard: によると / そうです'."],
["wt_umbrella","weather",2,"{傘|かさ}を{持|も}って{行|い}ったほうがいいですよ","You'd better take an umbrella.","{傘|かさ}{持|も}ってったほうがいいよ",""],
["wt_typhoon","weather",2,"{台風|たいふう}が{来|き}ていますね","A typhoon is coming.","{台風|たいふう}{来|き}てるね","Typhoon season peaks August to October; trains may stop."],
["wt_snow","weather",1,"{雪|ゆき}が{降|ふ}っていますね","It's snowing.","{雪|ゆき}{降|ふ}ってるね",""],
["wt_sunny","weather",2,"{明日|あした}は{晴|は}れるといいですね","Hope it's sunny tomorrow.","{明日|あした}{晴|は}れるといいね","〜といいですね = I hope 〜."],
["wt_pollen","weather",3,"{花粉症|かふんしょう}がひどいです","My hay fever is terrible.","{花粉症|かふんしょう}やばい","Spring cedar pollen; forecasts include pollen levels."],
["wt_heatstroke","weather",3,"{熱中症|ねっちゅうしょう}に{気|き}をつけてください","Watch out for heatstroke.","{熱中症|ねっちゅうしょう}{気|き}をつけてね","Summer TV warns about it every day."],
["wt_high","weather",3,"{最高気温|さいこうきおん}は{三十五度|さんじゅうごど}だそうです","I hear the high is 35 degrees.","","Celsius. 最低気温 = the low."],
# ---------- Hair salon (plus the hd_ phrases) ----------
["hs_book","hair",2,"カットの{予約|よやく}をしたいです","I'd like to book a haircut.","",""],
["hs_photo","hair",2,"この{写真|しゃしん}みたいにしてください","Please make it like this photo.","","Bringing a photo is normal and saves a lot of explaining."],
["hs_cut","hair",1,"カットだけお{願|ねが}いします","Just a cut, please.","",""],
["hs_color","hair",2,"カラーもお{願|ねが}いします","Color too, please.","",""],
["hs_bangs","hair",3,"{前髪|まえがみ}は{眉毛|まゆげ}くらいの{長|なが}さでお{願|ねが}いします","Bangs at about eyebrow length, please.","",""],
["hs_thin","hair",3,"{量|りょう}を{減|へ}らしてください","Please thin it out.","","量 = the amount of hair. すく also means to thin out."],
["hs_layer","hair",3,"レイヤーを{入|い}れてください","Please add layers.","",""],
["hs_perm","hair",2,"パーマをかけたいです","I'd like a perm.","","パーマをかける = to get a perm."],
["hs_tie","hair",3,"{結|むす}べる{長|なが}さは{残|のこ}してください","Leave it long enough to tie up.","",""],
["hs_back","hair",3,"{後|うし}ろはこんな{感|かん}じです","This is how the back looks. (hairdresser)","","They show you with a hand mirror. Say 大丈夫です or もう少し短く."],
["hs_ok","hair",1,"これで{大丈夫|だいじょうぶ}です","This is fine.","",""],
["hs_shorter","hair",2,"もう{少|すこ}し{短|みじか}くしてください","A bit shorter, please.","",""],
["hs_shampoo","hair",3,"シャンプーはどうされますか","Would you like a shampoo? (hairdresser)","",""],
["hs_wax","hair",3,"ワックスをつけてもよろしいですか","Shall I put some styling wax in? (hairdresser)","","No thanks: つけなくて大丈夫です."],
# ---------- Nail salon ----------
["nl_book","nail",2,"ジェルネイルの{予約|よやく}をしたいです","I'd like to book gel nails.","",""],
["nl_off","nail",2,"オフもお{願|ねが}いします","Removal too, please.","","オフ = removing the old gel."],
["nl_design","nail",2,"このデザインにしたいです","I'd like this design.","","Show a photo; many salons have design books."],
["nl_color","nail",2,"{色|いろ}はどれにしますか","Which color would you like? (nail artist)","",""],
["nl_one","nail",2,"ワンカラーでお{願|ねが}いします","One solid color, please.","","Also: グラデーション (gradient), フレンチ (French)."],
["nl_length","nail",2,"{長|なが}さはこのままでお{願|ねが}いします","Keep the length as is, please.","",""],
["nl_shape","nail",3,"{形|かたち}はラウンドにしてください","A round shape, please.","","Also スクエア, オーバル, ポイント (pointed)."],
["nl_short","nail",3,"{短|みじか}めに{整|ととの}えてください","Please file them short.","","〜め = on the 〜 side."],
["nl_foot","nail",2,"フットネイルもできますか","Do you do toenails too?","",""],
["nl_total","nail",2,"{全部|ぜんぶ}でいくらになりますか","How much will it be altogether?","",""],
["nl_hurt","nail",1,"ちょっと{痛|いた}いです","It hurts a little.","",""],
["nl_hot","nail",1,"{熱|あつ}いです","It's hot.","","Gel lamps can feel hot; staff will pause for you."],
["nl_art","nail",3,"アートは{何本|なんぼん}にしますか","How many nails with art? (nail artist)","","Prices often go by the number of art nails. 本 counts fingers here."],
["nl_stones","nail",3,"ストーンを{付|つ}けたいです","I'd like to add rhinestones.","",""],
["nl_cuticle","nail",3,"{甘皮|あまかわ}ケアもお{願|ねが}いします","Cuticle care too, please.","","甘皮 = cuticle."],
["nl_dry","nail",3,"{乾|かわ}くまでどのくらいですか","How long until it's dry?","",""],
["nl_last","nail",2,"どのくらい{持|も}ちますか","How long will it last?","","持つ = to last."],
["nl_chip","nail",3,"{欠|か}けたら{直|なお}してもらえますか","If one chips, could you fix it?","","Many salons fix chips free within a week or two."],
["nl_love","nail",1,"すごくかわいいです！","It's so cute!","めっちゃかわいい！",""],
["nl_again","nail",1,"また{来|き}ます","I'll come again.","",""],
# ---------- Dermatologist ----------
["dm_rash","derm",3,"{肌|はだ}に{湿疹|しっしん}ができました","I've got a rash on my skin.","",""],
["dm_itchy","derm",2,"ここがすごくかゆいです","It's really itchy here.","",""],
["dm_acne","derm",2,"ニキビがひどいです","My acne is bad.","","大人ニキビ = adult acne."],
["dm_dry","derm",3,"{肌|はだ}がとても{乾燥|かんそう}しています","My skin is very dry.","",""],
["dm_when","derm",1,"いつからですか","Since when? (doctor)","",""],
["dm_since","derm",2,"{三日前|みっかまえ}からです","Since three days ago.","",""],
["dm_allergy","derm",2,"アレルギーはありますか","Do you have any allergies? (doctor)","",""],
["dm_bite","derm",2,"{虫|むし}に{刺|さ}されました","I got bitten by a bug.","","刺される = to be stung or bitten."],
["dm_sunburn","derm",2,"{日焼|ひや}けがひどいです","I have a bad sunburn.","",""],
["dm_ointment","derm",3,"{塗|ぬ}り{薬|ぐすり}を{出|だ}しておきますね","I'll prescribe an ointment. (doctor)","","塗り薬 = medicine you apply. 飲み薬 = medicine you swallow."],
["dm_howoften","derm",3,"{一日|いちにち}{何回|なんかい}{塗|ぬ}ればいいですか","How many times a day should I apply it?","",""],
["dm_steroid","derm",3,"ステロイドは{入|はい}っていますか","Does it contain steroids?","",""],
["dm_mole","derm",3,"このほくろが{気|き}になります","I'm worried about this mole.","","気になる = to bother you, be on your mind."],
["dm_spread","derm",2,"{広|ひろ}がっています","It's spreading.","",""],
["dm_sensitive","derm",3,"{敏感肌|びんかんはだ}です","I have sensitive skin.","",""],
["dm_inscard","derm",3,"{保険証|ほけんしょう}はお{持|も}ちですか","Do you have your insurance card? (receptionist)","","Without Japanese insurance you pay the full cost. Bring your passport."],
["dm_first","derm",3,"{初診|しょしん}です","It's my first visit.","","First visits start with a questionnaire, 問診票 (もんしんひょう)."],
["dm_wash","derm",3,"{石鹸|せっけん}で{洗|あら}ってもいいですか","Can I wash it with soap?","",""],
["dm_scar","derm",3,"{跡|あと}が{残|のこ}りますか","Will it leave a mark?","",""],
["dm_hives","derm",3,"じんましんが{出|で}ました","I broke out in hives.","",""],
# ---------- Doctor's visit ----------
["dc_walkin","doctor",3,"{予約|よやく}なしでも{診|み}てもらえますか","Can I be seen without an appointment?","","診る = to examine (a patient)."],
["dc_temp","doctor",2,"{熱|ねつ}が{三十八度|さんじゅうはちど}あります","I have a 38-degree fever.","","Celsius. Clinics take your temperature at the desk."],
["dc_cough","doctor",2,"{咳|せき}が{止|と}まりません","I can't stop coughing.","",""],
["dc_throat","doctor",1,"{喉|のど}が{痛|いた}いです","My throat hurts.","",""],
["dc_stomach","doctor",3,"お{腹|なか}を{壊|こわ}しました","I have an upset stomach.","","Literally 'broke my stomach'."],
["dc_dizzy","doctor",2,"めまいがします","I feel dizzy.","",""],
["dc_nausea","doctor",2,"{吐|は}き{気|け}がします","I feel nauseous.","",""],
["dc_where","doctor",1,"どこが{痛|いた}いですか","Where does it hurt? (doctor)","",""],
["dc_breathe","doctor",2,"{大|おお}きく{息|いき}を{吸|す}ってください","Take a deep breath. (doctor)","","吐いて (はいて) = breathe out."],
["dc_mouth","doctor",1,"{口|くち}を{開|あ}けてください","Please open your mouth. (doctor)","",""],
["dc_form","doctor",3,"{問診票|もんしんひょう}にご{記入|きにゅう}ください","Please fill in the medical questionnaire. (receptionist)","","Ask for an English one: 英語の問診票はありますか."],
["dc_meds","doctor",2,"{今|いま}{飲|の}んでいる{薬|くすり}はありますか","Are you taking any medicine now? (doctor)","","Medicine is 'drunk' (飲む) in Japanese."],
["dc_rx","doctor",3,"{処方箋|しょほうせん}を{出|だ}しておきますね","I'll write you a prescription. (doctor)","","Take it to a pharmacy (薬局); there's usually one next door."],
["dc_cold","doctor",1,"{風邪|かぜ}ですね","It's a cold. (doctor)","",""],
["dc_rest","doctor",2,"ゆっくり{休|やす}んでください","Get plenty of rest. (doctor)","",""],
["dc_work","doctor",2,"{仕事|しごと}に{行|い}ってもいいですか","Can I go to work?","",""],
["dc_cert","doctor",3,"{英語|えいご}の{診断書|しんだんしょ}をもらえますか","Could I get a medical certificate in English?","","Useful for travel insurance claims."],
["dc_cost","doctor",3,"{保険|ほけん}がないと、いくらぐらいかかりますか","About how much is it without insurance?","",""],
["dc_howlong","doctor",2,"どのくらいで{治|なお}りますか","How long until I'm better?","","治る = to heal, get better."],
["dc_test","doctor",3,"{念|ねん}のため{検査|けんさ}しましょう","Let's run a test, just in case. (doctor)","","念のため = just to be safe."],
# ---------- Massage ----------
["ms_course","massage",2,"{六十分|ろくじゅっぷん}コースでお{願|ねが}いします","The 60-minute course, please.","",""],
["ms_where","massage",3,"どこが{凝|こ}っていますか","Where are you stiff? (therapist)","","凝る = stiff muscles. 肩こり (stiff shoulders) is a national complaint."],
["ms_shoulders","massage",3,"{肩|かた}と{首|くび}がすごく{凝|こ}っています","My shoulders and neck are really stiff.","",""],
["ms_back","massage",2,"{腰|こし}が{痛|いた}いです","My lower back hurts.","","腰 = lower back. 背中 (せなか) = back."],
["ms_pressure","massage",3,"{力加減|ちからかげん}はいかがですか","How's the pressure? (therapist)","",""],
["ms_stronger","massage",2,"もう{少|すこ}し{強|つよ}めでお{願|ねが}いします","A little stronger, please.","",""],
["ms_softer","massage",2,"もう{少|すこ}し{弱|よわ}めでお{願|ねが}いします","A little softer, please.","",""],
["ms_right","massage",1,"ちょうどいいです","That's just right.","",""],
["ms_ouch","massage",2,"そこはちょっと{痛|いた}いです","That spot hurts a bit.","",""],
["ms_facedown","massage",3,"うつ{伏|ぶ}せになってください","Please lie face down. (therapist)","",""],
["ms_faceup","massage",3,"{仰向|あおむ}けになってください","Please turn onto your back. (therapist)","",""],
["ms_change","massage",2,"こちらに{着替|きが}えてください","Please change into these. (therapist)","",""],
["ms_oil","massage",2,"オイルマッサージはありますか","Do you do oil massage?","",""],
["ms_foot","massage",3,"{足|あし}つぼマッサージもできますか","Do you do reflexology too?","","足つぼ = pressure points on the feet."],
["ms_extend","massage",3,"{延長|えんちょう}できますか","Can I extend?","",""],
["ms_cold","massage",1,"{寒|さむ}くないですか","Are you cold? (therapist)","",""],
["ms_slept","massage",2,"{寝|ね}てしまいました","I fell asleep.","{寝|ね}ちゃった","〜てしまう = ended up doing."],
["ms_lighter","massage",3,"{体|からだ}が{軽|かる}くなりました","My body feels so much lighter.","","The classic thank-you line after a massage."],
["ms_female","massage",3,"{女性|じょせい}のスタッフでお{願|ねが}いできますか","Could I have a female therapist?","","男性 (だんせい) = male."],
["ms_today","massage",2,"{今日|きょう}は{空|あ}いていますか","Do you have openings today?","",""],
# ---------- Grocery store ----------
["gr_bag","grocery",3,"レジ{袋|ぶくろ}はご{利用|りよう}ですか","Do you need a bag? (staff)","","Bags cost a few yen. Reply 大丈夫です or お願いします."],
["gr_eggs","grocery",1,"{卵|たまご}はどこにありますか","Where are the eggs?","",""],
["gr_sale","grocery",1,"これはセールですか","Is this on sale?","",""],
["gr_halfprice","grocery",3,"{半額|はんがく}シールは{何時|なんじ}ごろ{貼|は}られますか","Around what time do the half-price stickers go on?","","Supermarkets mark down bentō and sashimi in the evening."],
["gr_self","grocery",2,"セルフレジはどこですか","Where's the self-checkout?","",""],
["gr_machine","grocery",3,"お{支払|しはら}いはあちらの{機械|きかい}でお{願|ねが}いします","Please pay at the machine over there. (staff)","","Common setup: staff scan, you pay at a machine."],
["gr_today","grocery",3,"これは{今日|きょう}{入|はい}ったものですか","Did this come in today?","",""],
["gr_100g","grocery",2,"{百|ひゃく}グラムいくらですか","How much per 100 grams?","","Meat and fish are priced per 100 g."],
["gr_cut","grocery",2,"{切|き}ってもらえますか","Could you cut it for me?","",""],
["gr_sashimi","grocery",3,"お{刺身|さしみ}を{三人前|さんにんまえ}お{願|ねが}いします","Sashimi for three, please.","","人前 = servings."],
["gr_domestic","grocery",2,"{国産|こくさん}ですか","Is it from Japan?","","国産 = domestic. It usually costs more."],
["gr_bestby","grocery",3,"{賞味期限|しょうみきげん}はいつまでですか","When's the best-before date?","","消費期限 = use-by date (stricter, for fresh food)."],
["gr_sample","grocery",2,"{試食|ししょく}してもいいですか","May I try a sample?","",""],
["gr_ice","grocery",3,"{保冷剤|ほれいざい}をもらえますか","Could I get an ice pack?","",""],
["gr_ownbag","grocery",2,"{袋|ふくろ}は{持|も}っています","I have my own bag.","",""],
["gr_section","grocery",2,"{豆腐|とうふ}の{売|う}り{場|ば}はどこですか","Where's the tofu section?","","売り場 = section of a store."],
["gr_season","grocery",3,"{今|いま}、{旬|しゅん}の{野菜|やさい}はどれですか","Which vegetables are in season now?","","旬 = peak season."],
["gr_hours","grocery",1,"{何時|なんじ}まで{開|あ}いていますか","What time are you open until?","",""],
["gr_bulk","grocery",3,"まとめて{買|か}うとお{得|とく}ですよ","It's cheaper if you buy several. (staff)","","お得 = good deal."],
["gr_pointcard","grocery",2,"ポイントカードは{持|も}っていません","I don't have a points card.","","Answer to ポイントカードはお持ちですか."],
# ---------- Department store ----------
["dp_depachika","depato",2,"デパ{地下|ちか}はどこですか","Where's the basement food hall?","","デパ地下 = the food floor in the basement."],
["dp_menswear","depato",3,"{紳士服|しんしふく}は{何階|なんがい}ですか","What floor is menswear on?","","婦人服 (ふじんふく) = womenswear."],
["dp_giftwrap","depato",2,"プレゼント{用|よう}に{包|つつ}んでもらえますか","Could you gift-wrap it?","","Wrapping is usually free and beautiful."],
["dp_noshi","depato",3,"のしはお{付|つ}けしますか","Would you like a noshi gift band? (clerk)","","のし = a formal paper band on gifts, printed with the occasion."],
["dp_taxfree","depato",2,"{免税|めんぜい}カウンターはどこですか","Where's the tax-free counter?","",""],
["dp_stock","depato",3,"{在庫|ざいこ}を{確認|かくにん}してもらえますか","Could you check the stock?","",""],
["dp_extrabag","depato",3,"{手提|てさ}げ{袋|ぶくろ}をもう{一枚|いちまい}もらえますか","Could I have one more shopping bag?","","Handy for giving gifts separately."],
["dp_cosme","depato",2,"{化粧品|けしょうひん}{売|う}り{場|ば}は{何階|なんがい}ですか","Which floor are cosmetics on?","","Usually the first floor (1階)."],
["dp_sample","depato",2,"サンプルをもらえますか","Could I get a sample?","",""],
["dp_keeps","depato",3,"{日持|ひも}ちするお{菓子|かし}はありますか","Do you have sweets that keep well?","","日持ち = how long food keeps; key for omiyage."],
["dp_ship","depato",3,"{配送|はいそう}できますか","Can you ship it?","",""],
["dp_hotel","depato",3,"ホテルまで{届|とど}けてもらえますか","Could you deliver it to my hotel?","",""],
["dp_restaurants","depato",3,"レストラン{街|がい}は{何階|なんがい}ですか","Which floor are the restaurants on?","","Usually the top floors."],
["dp_fukubukuro","depato",3,"{福袋|ふくぶくろ}はいつから{売|う}りますか","When do the lucky bags go on sale?","","Sealed mystery bags sold at New Year."],
["dp_open","depato",2,"{開店|かいてん}は{何時|なんじ}ですか","What time does the store open?","","At opening, staff line the aisles and bow."],
["dp_card","depato",2,"{海外|かいがい}のカードは{使|つか}えますか","Can I use a foreign card?","",""],
["dp_brand","depato",2,"このブランドは{何階|なんがい}にありますか","Which floor is this brand on?","",""],
["dp_box","depato",3,"{箱|はこ}に{入|い}れてもらえますか","Could you put it in a box?","",""],
["dp_box2","depato",3,"{小分|こわ}けの{袋|ふくろ}をいただけますか","Could I get small bags to split these up?","","小分け = dividing into small portions, for handing out souvenirs."],
["dp_info","depato",2,"インフォメーションはどこですか","Where's the information desk?","",""],
]

GRAM = {"id": "kiita", "title": "I heard: 〜によると / 〜そうです / 〜らしい", "pattern": "source + によると、plain form + そうです",
 "how": ["Plain form + そうです = 'I heard that…': {雨|あめ}が{降|ふ}るそうです",
         "Noun / な-adjective + だそうです: {休|やす}みだそうです · {有名|ゆうめい}だそうです",
         "Name the source with によると: ニュースによると · {噂|うわさ}によると (rumor has it)",
         "らしい = apparently, from what I hear: {結婚|けっこん}するらしいです",
         "Casual: 〜って: {明日|あした}{雨|あめ}だって",
         "Don't mix up: {降|ふ}るそうです (I heard it'll fall) · {降|ふ}りそうです (it looks like it'll fall)"],
 "use": "For passing on news, forecasts and gossip. {噂|うわさ}によると… is how a juicy story starts, and dramas use らしい and って constantly.",
 "ex": [["{天気予報|てんきよほう}によると、{明日|あした}は{雪|ゆき}だそうです","According to the forecast, it'll snow tomorrow."],
        ["{噂|うわさ}によると、あの{二人|ふたり}は{付|つ}き{合|あ}っているらしいです","Rumor has it those two are dating."],
        ["あの{店|みせ}、すごく{美味|おい}しいそうですよ","I hear that place is really good."],
        ["{田中|たなか}さん、{会社|かいしゃ}を{辞|や}めるって","Apparently Tanaka is quitting the company."]],
 "dr": [["I heard it'll rain tomorrow.","{明日|あした}は{雨|あめ}が{降|ふ}るそうです","{降|ふ}る + そうです"],
        ["According to the news, there was an earthquake.","ニュースによると、{地震|じしん}があったそうです","ニュースによると + past + そうです"],
        ["Rumor has it he's getting married.","{噂|うわさ}によると、{彼|かれ}は{結婚|けっこん}するらしいです","{噂|うわさ}によると + らしい"],
        ["I hear that museum is closed today.","あの{美術館|びじゅつかん}は{今日|きょう}{休|やす}みだそうです","Noun + だそうです"],
        ["Apparently it's really popular.","すごく{人気|にんき}らしいです","Noun + らしい"]],
 "mc": [["{明日|あした}は{雨|あめ}が＿＿そうです","I heard it'll rain tomorrow.",["{降|ふ}る","{降|ふ}り","{降|ふ}って"],0,"Hearsay: plain form + そうです"],
        ["{雨|あめ}が＿＿そうですね（{空|そら}を{見|み}て）","Looks like it'll rain (looking at the sky).",["{降|ふ}り","{降|ふ}る","{降|ふ}った"],0,"Looks like: stem + そう"],
        ["あの{人|ひと}は{先生|せんせい}＿＿そうです","I heard that person is a teacher.",["だ","の","な"],0,"Noun + だそうです"],
        ["ニュース＿＿、{電車|でんしゃ}が{止|と}まっているそうです","According to the news, the trains are stopped.",["によると","にとって","について"],0,"Source + によると"],
        ["{噂|うわさ}によると、{二人|ふたり}は{別|わか}れた＿＿","Rumor has it the two broke up.",["らしいです","ようにです","そうだです"],0,"らしい = apparently"],
        ["あのラーメン{屋|や}は{美味|おい}しい＿＿よ","I hear that ramen shop is good.",["そうです","そうな","らしいな"],0,"い-adjective + そうです (hearsay)"],
        ["{彼女|かのじょ}、{来週|らいしゅう}{日本|にほん}に{来|く}る＿＿","She's coming to Japan next week, apparently. (casual)",["って","でも","から"],0,"Casual hearsay: って"]]}

CULT = [
("politics","Society & politics","Politics in Japan",
 ["Japan is a parliamentary democracy. One party, the {自民党|じみんとう} (Liberal Democratic Party, LDP), has led almost every government since 1955, losing power only briefly in 1993–94 and 2009–12. Prime ministers change often, and power struggles between party factions ({派閥|はばつ}) often matter more than elections.",
  "Campaigns are short and strict: candidates mostly drive {選挙|せんきょ}カー around shouting their names and give speeches outside stations. The voting age fell to 18 in 2016, but young people's turnout is low. In 2025 Japan got its first woman prime minister."],
 [["{選挙|せんきょ}","election"],["{政党|せいとう}","political party"],["{自民党|じみんとう}","the LDP"]],
 ["Which party has led Japan for most of the time since 1955?",["The Communist Party","The Liberal Democratic Party (LDP)","The Socialist Party","No party"],1]),
("government","Society & politics","How the government works",
 ["The postwar {憲法|けんぽう} (constitution, 1947) makes the people sovereign and the emperor a symbol with no political power. Its Article 9 renounces war, and whether to revise it is a long-running debate.",
  "The Diet ({国会|こっかい}) has two houses: the House of Representatives ({衆議院|しゅうぎいん}), the more powerful one, and the House of Councillors ({参議院|さんぎいん}). The Diet chooses the prime minister. Locally, Japan has 47 prefectures, each with an elected governor ({知事|ちじ}), and your city or ward office ({役所|やくしょ}) handles residence records, health insurance and taxes."],
 [["{国会|こっかい}","the Diet (parliament)"],["{憲法|けんぽう}","constitution"],["{役所|やくしょ}","city / ward office"]],
 ["Who chooses the prime minister?",["The emperor","A direct national vote","The Diet","The governors"],2]),
("kansaikanto","Daily life","Kansai vs Kantō",
 ["Japan's two big regions are friendly rivals: Kantō (Tokyo, Yokohama) and Kansai (Osaka, Kyoto, Kobe). Even the power grid splits: the east runs on 50 Hz, the west on 60 Hz, because the two regions bought generators from Germany and the US in the 1890s.",
  "On escalators Tokyo stands on the left, Osaka on the right. Kansai broth is pale and dashi-forward; Kantō's is darker with soy sauce. Eel is cut open from the back in Kantō and from the belly in Kansai. Osaka people have a reputation as funny and blunt, with a love of a bargain: いくらやった？ ('how much was it?') is a compliment opener."],
 [["{関東|かんとう}","Kantō (Tokyo area)"],["{関西|かんさい}","Kansai (Osaka area)"],["{出汁|だし}","soup stock"]],
 ["Which side do people stand on in Osaka escalators?",["Left","Right","Middle","Either"],1]),
("onsen2","Travel & etiquette","Onsen: water, history and types",
 ["Japan sits on volcanoes and has around 3,000 hot spring areas. Each spring has a water type ({泉質|せんしつ}) posted on the wall: sulphur springs smell of eggs, iron springs turn orange, and alkaline ones feel silky. 源泉かけ流し means fresh spring water flows in without being recirculated.",
  "Monkeys in Nagano famously bathe in them, and towns like Beppu and Kusatsu grew around them. You can go for a day (日帰り温泉), dip your feet for free at a {足湯|あしゆ}, or book a private family bath ({貸切風呂|かしきりぶろ}), handy for tattoos. A {銭湯|せんとう} is a neighborhood public bath that usually uses heated tap water, not a spring."],
 [["{泉質|せんしつ}","type of spring water"],["{足湯|あしゆ}","foot bath"],["{貸切風呂|かしきりぶろ}","private bath"]],
 ["What does 源泉かけ流し mean?",["Recycled water","Fresh spring water flowing straight in","Mixed-gender bath","Cold water"],1]),
("royal","Society & politics","The imperial family",
 ["Japan has the world's oldest continuing hereditary monarchy. The emperor ({天皇|てんのう}) is a symbol of the nation with no political power. Emperor Naruhito took the throne in 2019 when his father Akihito stepped down, the first abdication in about 200 years. That started the {令和|れいわ} era.",
  "Era names still appear on forms and documents: 令和7年 = 2025. Under current law only men can inherit the throne, and with few young male heirs, whether to allow women to reign is a live debate. Twice a year the public can enter the palace to see the family greet crowds from a balcony."],
 [["{天皇|てんのう}","emperor"],["{皇室|こうしつ}","imperial family"],["{令和|れいわ}","the current era name"]],
 ["What role does the emperor have today?",["Head of government","A symbol of the nation, with no political power","Army commander","Chief judge"],1]),
("depato","Daily life","Department stores",
 ["Japanese department stores ({百貨店|ひゃっかてん}, or デパート) grew from Edo-era kimono shops: Mitsukoshi traces its roots to 1673. Service is famous. At opening, staff line the aisles and bow, and gifts are wrapped beautifully for free.",
  "The basement food hall, デパ{地下|ちか}, sells luxury sweets, bentō and fruit, which is why gift melons can cost a fortune. Cosmetics are on the first floor and restaurants on the top. At New Year, people line up for {福袋|ふくぶくろ}, sealed lucky bags of goods worth more than the price."],
 [["{百貨店|ひゃっかてん}","department store"],["デパ{地下|ちか}","basement food hall"],["{福袋|ふくぶくろ}","New Year lucky bag"]],
 ["What's in a デパ地下?",["Car park","Food hall","Cinema","Rooftop garden"],1]),
("architecture","Daily life","Architecture",
 ["Traditional buildings are wood on stone bases, with {畳|たたみ} mat floors, sliding paper doors ({障子|しょうじ}) and deep eaves for summer rain. Ise Grand Shrine is rebuilt from scratch every 20 years, keeping the craft alive. Horyu-ji's wooden pagoda has survived about 1,300 years of earthquakes.",
  "Modern architects like Kenzō Tange and Tadao Ando, known for smooth concrete, made Japan an architecture powerhouse. Houses, though, are seen as losing value: many are torn down and rebuilt after about 30 years, and strict quake codes keep changing how they're built."],
 [["{畳|たたみ}","straw floor mat"],["{障子|しょうじ}","paper sliding door"],["{建築|けんちく}","architecture"]],
 ["How often is Ise Grand Shrine rebuilt?",["Never","Every 20 years","Every 100 years","After each earthquake"],1]),
("space","Daily life","Living with little space",
 ["Most people live in cities, and space is tight. Apartments are described by rooms: 1K = one room plus kitchen, 2LDK = two bedrooms plus a living, dining and kitchen area. Room size is measured in tatami mats ({畳|じょう}): a 6-畳 room is about 10 m².",
  "Japan answers small space with clever design: futons fold away, capsule hotels stack beds, and tiny houses ({狭小住宅|きょうしょうじゅうたく}) squeeze onto odd plots. Meanwhile the countryside has the opposite problem: about 9 million empty homes ({空き家|あきや}) as people move to cities."],
 [["{狭|せま}い","small, cramped"],["{間取|まど}り","floor plan"],["{空き家|あきや}","empty house"]],
 ["What does 1K mean in an apartment listing?",["One kitchen only","One room plus a kitchen","One king bed","1,000 yen"],1]),
("foreigners","Society & politics","Views on foreigners",
 ["About 3% of Japan's population are foreign residents, a record and rising fast as workers arrive to fill labor shortages. Tourism has boomed too, to over 36 million visitors in 2024, and complaints about crowds ({観光公害|かんこうこうがい}, overtourism) are common news.",
  "{外国人|がいこくじん} is the neutral word. The short form {外人|がいじん} can feel distancing. Many foreigners hear {日本語|にほんご}、{上手|じょうず}ですね after one sentence: it's usually kindness, not sarcasm. Staring or an empty seat beside you on the train can happen, but so does great hospitality. Speaking even a little Japanese changes how people treat you."],
 [["{外国人|がいこくじん}","foreigner (neutral)"],["{観光客|かんこうきゃく}","tourist"],["{日本語|にほんご}、{上手|じょうず}ですね","Your Japanese is good"]],
 ["Which word for foreigner is the neutral, polite one?",["外人","外国人","異人","よそ者"],1]),
("economy","Society & politics","Japan's economy",
 ["Japan was the world's second-biggest economy until China passed it in 2010, and Germany passed it in 2023. After the bubble burst in the early 1990s came the 'lost decades': slow growth, flat wages and prices that barely moved or even fell ({デフレ|でふれ}, deflation).",
  "Lately things have shifted: prices are rising again, the yen ({円|えん}) has been weak, which makes Japan cheap for tourists, and the Bank of Japan raised interest rates in 2024 for the first time in 17 years. An aging, shrinking workforce is the big long-term challenge."],
 [["{経済|けいざい}","economy"],["{物価|ぶっか}","prices, cost of living"],["{円安|えんやす}","weak yen"]],
 ["What made Japan cheap for tourists recently?",["A weak yen","Free trains","No taxes","Deflation in hotels"],0]),
("housewife","Work & media","The housewife role",
 ["The {専業主婦|せんぎょうしゅふ}, a full-time housewife, was the postwar ideal: the husband earned and handed over his pay, and the wife ran the house and finances and gave him an allowance ({小遣|こづか}い). Tax and pension rules still reward a spouse who earns below certain limits, nicknamed 'income walls' (年収の壁).",
  "Today most married women work, but often part-time, and they still do most of the housework and childcare. Bentō for the family, PTA duties and the phrase {良妻賢母|りょうさいけんぼ} ('good wife, wise mother') show how the role was framed. Younger couples increasingly split chores, and 'ikumen' (involved dads) became a buzzword."],
 [["{専業主婦|せんぎょうしゅふ}","full-time housewife"],["{共働|ともばたら}き","dual-income couple"],["{小遣|こづか}い","allowance, pocket money"]],
 ["Who traditionally managed the household money?",["The husband","The wife","The company","The grandparents"],1]),
("salaryman","Work & media","The salaryman",
 ["The サラリーマン (salaryman) is the office worker in a dark suit, the symbol of postwar Japan's growth. The classic deal: join a big company straight from university in a single hiring season (新卒一括採用), stay for life ({終身雇用|しゅうしんこよう}), and rise by seniority ({年功序列|ねんこうじょれつ}).",
  "In return came long hours, after-work drinking with the boss, and transfers wherever the company sent you, sometimes alone (単身赴任). That model is fading: more people change jobs, remote work grew after 2020, and overtime caps arrived in 2019. Still, the evening train full of suits is a scene you'll recognize from anime."],
 [["サラリーマン","salaryman, office worker"],["{終身雇用|しゅうしんこよう}","lifetime employment"],["{年功序列|ねんこうじょれつ}","promotion by seniority"]],
 ["What did 終身雇用 promise?",["High pay","A job for life at one company","Free housing","Early retirement"],1]),
("teishoku","Food & seasons","Teishoku: the set meal",
 ["A {定食|ていしょく} is a set meal on one tray: a main dish, rice, miso soup and small pickles. It follows the old ideal of {一汁三菜|いちじゅうさんさい}, 'one soup, three dishes', a balanced home-style meal.",
  "Teishoku restaurants and chains serve them all day for around ¥800–1,200, often with free rice refills (ご{飯|はん}おかわり{自由|じゆう}). Classics: grilled mackerel (サバの{塩焼|しおや}き), ginger pork ({生姜焼|しょうがや}き), fried chicken (から{揚|あ}げ). Order by the main dish name + {定食|ていしょく}."],
 [["{定食|ていしょく}","set meal"],["{一汁三菜|いちじゅうさんさい}","one soup, three dishes"],["おかわり","a refill"]],
 ["What does a teishoku usually include?",["Just noodles","Main dish, rice, miso soup and pickles","Only dessert","A drink and snack"],1]),
("beauty","Work & media","The beauty industry",
 ["Japan has one of the world's largest cosmetics markets. Shiseido, founded in 1872, is among the oldest brands. Skincare comes before makeup: layers of lotion ({化粧水|けしょうすい}), serum and sunscreen. Pale, even skin is the classic ideal, so 'whitening' ({美白|びはく}) products, which aim to fade spots, fill the shelves.",
  "Cosmetic surgery is common but discreet. The most popular procedure is creating a double eyelid ({二重|ふたえ}), often with a quick stitch method. Small, low-downtime treatments are called プチ{整形|せいけい} ('petite surgery'). Men's skincare and makeup have grown fast too, helped by K-pop and idol culture."],
 [["{化粧品|けしょうひん}","cosmetics"],["{美白|びはく}","whitening, spot-fading"],["{整形|せいけい}","cosmetic surgery"]],
 ["What is the most popular cosmetic procedure in Japan?",["Nose job","Double eyelid","Facelift","Chin implant"],1]),
]

# ---------- apply ----------
plain = lambda t: re.sub(r'\{([^|{}]+)\|[^{}]+\}', r'\1', t)
ids = set(re.findall(r'^\["([^"]+)"', s, re.M))
ex = {}
for m in re.finditer(r'^\["([^"]+)",\s*"([a-z]+)",\s*\d,\s*"([^"]*)"', s, re.M):
    ex[plain(m.group(3))] = m.group(1)
assert len({n[0] for n in N}) == len(N), "duplicate new id"
dup = [(n[0], ex[plain(n[3])]) for n in N if plain(n[3]) in ex]
if dup: print("same Japanese as an existing phrase (skipped):", dup)
add = [n for n in N if n[0] not in ids and plain(n[3]) not in ex]

# phrases: append to D
end = s.index("\n];", s.index("const D=["))
if add:
    s = s[:end].rstrip(",") + ",\n" + ",\n".join(json.dumps(n, ensure_ascii=False) for n in add) + s[end:]
# retag
for pre, tag in RETAG.items():
    s, k = re.subn(r'^(\["%s[^"]*",\s*")talk(")' % re.escape(pre), r'\1%s\2' % tag, s, flags=re.M)
    print("retagged", k, pre, "->", tag)
# themes
m = re.search(r'const TAGS=\{(.*?)\};', s)
body = m.group(1)
for k, v in NEWTAGS:
    if '%s:"' % k not in body: body += ',%s:%s' % (k, json.dumps(v))
s = s[:m.start(1)] + body + s[m.end(1):]
m = re.search(r'const WHO=\{(.*?)\};', s)
body = m.group(1)
for k, v in NEWWHO.items():
    if json.dumps(k) + ":" not in body: body += ',%s:%s' % (json.dumps(k), json.dumps(v))
s = s[:m.start(1)] + body + s[m.end(1):]
# kanji categories: add the new phrase themes (only short phrases are used there)
KC = {"med": ["doctor", "derm"], "shop": ["grocery", "depato"], "people": ["date", "desc"], "life": ["hair", "nail", "massage", "gov", "pol"], "town": ["weather"]}
for cid, tags in KC.items():
    m = re.search(r'\["%s","[^"]+",\[[^\]]*\],\[([^\]]*)\]\]' % cid, s)
    cur = json.loads("[" + m.group(1) + "]")
    new = cur + [t for t in tags if t not in cur]
    s = s[:m.start(1)] + ",".join(json.dumps(t) for t in new) + s[m.end(1):]
# grammar: after "sou"
if '{id:"%s"' % GRAM["id"] not in s:
    gs = s.index("const G=[");ge = s.index("\n];", gs)
    js = json.dumps(GRAM, ensure_ascii=False, separators=(",", ":"))
    js = re.sub(r'"(id|title|pattern|how|use|ex|dr|mc)":', r"\1:", js)
    s = s[:ge] + ",\n" + js + s[ge:]
    s = s.replace("sou:4,", "sou:4,%s:4," % GRAM["id"], 1)
# culture
cs = s.index("const C=[");ce = s.index("\n];", cs)
have = set(re.findall(r'\{id:"([^"]+)"', s[cs:ce]))
rows = []
for cid, topic, title, p, w, q in CULT:
    if cid in have: continue
    js = json.dumps({"id": cid, "topic": topic, "title": title, "p": p, "w": w, "q": q}, ensure_ascii=False, separators=(",", ":"))
    rows.append(re.sub(r'"(id|topic|title|p|w|q)":', r"\1:", js))
if rows: s = s[:ce] + ",\n" + ",\n".join(rows) + s[ce:]
open(P, "w", encoding="utf-8").write(s)
print("phrases added", len(add), "culture added", len(rows))
