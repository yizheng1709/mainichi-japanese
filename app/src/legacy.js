/* The original single-file app, being split into modules and React components piece by piece. */
{
/* ---------- content: [id, tag, level, japanese, english, casual, note] ; {漢字|かな} marks readings ---------- */
const D=[
["sumimasen","basics",1,"すみません","Excuse me / sorry (to get attention)","ごめん","Used constantly: calling staff over, squeezing past someone, light apologies."],
["daijoubu","basics",1,"{大丈夫|だいじょうぶ}です","No thanks / I'm fine","{大丈夫|だいじょうぶ}","The real way to decline: a bag, a straw, a receipt, more water."],
["onegai","basics",1,"お{願|ねが}いします","Please (when asking for something)","お{願|ねが}い","Put it after any noun: これ、お願いします."],
["arigatou","basics",1,"ありがとうございます","Thank you","ありがとう",""],
["doumo","basics",1,"どうも","Thanks (quick, light)","どうも","A quick thanks to staff or someone holding a door."],
["mouikkai","basics",1,"もう{一回|いっかい}お{願|ねが}いします","One more time, please","もう{一回|いっかい}{言|い}って？","More natural in speech than もう一度."],
["yukkuri","basics",2,"ゆっくり{話|はな}してもらえますか","Could you speak slowly?","ゆっくり{話|はな}して","〜てもらえますか is the everyday polite request."],
["sukoshi","basics",2,"{日本語|にほんご}は{少|すこ}しだけです","I only speak a little Japanese","",""],
["tte","basics",2,"〜って{何|なん}ですか","What's ~? (asking about a word)","〜って{何|なに}？","って is the spoken quote marker; you'll hear it in every conversation."],
["nantte","basics",2,"{日本語|にほんご}で{何|なん}て{言|い}いますか","How do you say it in Japanese?","{日本語|にほんご}で{何|なん}て{言|い}うの？",""],
["wakarimashita","basics",1,"{分|わ}かりました","Got it / understood","わかった",""],
["wakaranai","basics",1,"ちょっと{分|わ}からないです","I don't quite understand","わかんない","Softer than 分かりません. わかんない is the contracted casual form."],
["chotto","basics",2,"ちょっと…","Hmm, that's a bit… (a polite no)","ちょっと…","A trailing ちょっと… is how people say no without saying no."],
["ryoukai","basics",2,"{了解|りょうかい}です","Got it / roger","{了解|りょうかい}","Everywhere in texts and among coworkers."],
["fukuro","konbini",1,"{袋|ふくろ}、お{願|ねが}いします","A bag, please","",""],
["fukuroiran", "konbini", 1, "{袋|ふくろ}、{大丈夫|だいじょうぶ}です", "I don't need a bag", "{袋|ふくろ}いらないです", "大丈夫です = no thanks. Locals drop は in quick replies."],
["atatame","konbini",2,"{温|あたた}めますか","Shall I heat it up? (clerk)","","You'll hear this with bento at a konbini. Answer お願いします or 大丈夫です."],
["pointcard","konbini",2,"ポイントカードはお{持|も}ちですか","Do you have a points card? (clerk)","","Answer: ないです or 大丈夫です."],
["card","shop",1,"カードで{払|はら}えますか","Can I pay by card?","カードで{払|はら}える？",""],
["ic","konbini",2,"{交通系|こうつうけい}ICで","With my transit IC card (Suica etc.)","","Say it to the clerk, then tap your card or phone."],
["ijou","konbini",2,"{以上|いじょう}でよろしいですか","Will that be all? (clerk)","","Answer: はい."],
["receipt", "konbini", 2, "レシート、{大丈夫|だいじょうぶ}です", "I don't need the receipt", "", "大丈夫です = no thanks. Many people just wave a hand slightly."],
["ikura","shop",1,"これ、いくらですか","How much is this?","これいくら？",""],
["shichaku","shop",2,"{試着|しちゃく}してもいいですか","Can I try it on?","",""],
["hokanoiro","shop",2,"{他|ほか}の{色|いろ}はありますか","Do you have other colors?","{他|ほか}の{色|いろ}ある？",""],
["menzei","shop",2,"{免税|めんぜい}できますか","Can I get tax-free?","",""],
["miteru","shop",2,"{見|み}てるだけです","I'm just looking","","Spoken Japanese drops the い: 見ている → 見てる."],
["nanmei","food",1,"{何名様|なんめいさま}ですか","How many people? (staff)","","The first thing you hear walking into a restaurant."],
["futari","food",1,"{二人|ふたり}です","Two people","","Hold up fingers too; everyone does."],
["tennai","coffee",3,"{店内|てんない}でお{召|め}し{上|あ}がりですか","Will you be eating in? (staff)","","Formal staff speech. Answer: はい or 持ち帰りで."],
["mochikaeri","coffee",2,"{持|も}ち{帰|かえ}りで","To go, please","テイクアウトで","Both are common; テイクアウト is fine too."],
["korenishimasu","food",1,"これにします","I'll have this","これにする","Point at the menu and say it."],
["osusume","food",1,"おすすめは{何|なん}ですか","What do you recommend?","おすすめは？",""],
["okaikei","food",1,"お{会計|かいけい}お{願|ねが}いします","The check, please","","Or make an X with your index fingers."],
["betsubetsu","food",2,"{別々|べつべつ}でお{願|ねが}いします","Separate checks, please","",""],
["eigomenu","food",1,"{英語|えいご}のメニューはありますか","Do you have an English menu?","",""],
["karai","food",2,"{辛|から}いのは{苦手|にがて}です","I'm not good with spicy food","{辛|から}いの{苦手|にがて}","苦手 is the soft, polite way to say you dislike something."],
["oishii","food",1,"{美味|おい}しいです","It's delicious","うまい！","うまい is casual and very common, especially among men."],
["itadakimasu","food",1,"いただきます","(said before eating)","",""],
["gochisou","food",1,"ごちそうさまでした","Thank you for the meal (after eating)","ごちそうさま","Say it to the staff as you leave."],
["omizu", "food", 2, "すみません、お{水|みず}お{願|ねが}いします", "Water, please", "お{水|みず}もらえますか", "Call staff with すみません first. お願いします or もらえますか sounds softer than ください."],
["oomori","food",3,"{大盛|おおもり}で","Large portion, please","","For ramen, gyudon and rice."],
["yoyakunai","resv",2,"{予約|よやく}してないんですが","I don't have a reservation, but…","","The trailing が invites them to help. Very natural."],
["aitemasu","food",2,"ここ、{空|あ}いてますか","Is this seat free?","ここ{空|あ}いてる？",""],
["eki","dir",1,"{駅|えき}はどこですか","Where is the station?","{駅|えき}どこ？",""],
["ikitai","dir",2,"〜に{行|い}きたいんですが","I'd like to go to ~…","","んですが softens it into a request for help."],
["tomarimasu","train",2,"この{電車|でんしゃ}は{渋谷|しぶや}に{止|と}まりますか","Does this train stop at Shibuya?","",""],
["nanbansen","train",2,"{何番線|なんばんせん}ですか","Which platform number?","",""],
["norikae","train",2,"{乗|の}り{換|か}えはどこですか","Where do I transfer?","","乗り換え is in every station announcement."],
["tsugiwa","train",2,"{次|つぎ}は{新宿|しんじゅく}です","Next stop is Shinjuku (announcement)","","Listen for 次は… on every train."],
["doa","train",2,"ドアが{閉|し}まります","The doors are closing (announcement)","",""],
["aruite","dir",2,"{歩|ある}いて{何分|なんぷん}ぐらいですか","About how many minutes on foot?","{歩|ある}いて{何分|なんぷん}ぐらい？",""],
["chikai","dir",1,"ここから{近|ちか}いですか","Is it close from here?","",""],
["mayotta","dir",2,"{道|みち}に{迷|まよ}ってしまいました","I got lost","{迷|まよ}っちゃった","〜ちゃった is the spoken form of 〜てしまった."],
["checkin","hotel",1,"チェックインお{願|ねが}いします","Check-in, please","",""],
["yoyakushita","resv",2,"{予約|よやく}した〜です","I have a reservation under ~","","Literally: I'm ~ who booked."],
["nimotsu","hotel",2,"{荷物|にもつ}を{預|あず}かってもらえますか","Could you hold my luggage?","",""],
["wifi","hotel",1,"Wi-Fiのパスワードは{何|なん}ですか","What's the Wi-Fi password?","",""],
["choushoku","hotel",2,"{朝食|ちょうしょく}は{何時|なんじ}からですか","What time does breakfast start?","",""],
["toire","basics",1,"トイレはどこですか","Where is the toilet?","","お手洗い is a little more polite."],
["shashin","sight",2,"{写真|しゃしん}を{撮|と}ってもいいですか","May I take a photo?","{写真|しゃしん}{撮|と}っていい？",""],
["totte","sight",2,"{写真|しゃしん}を{撮|と}ってもらえますか","Could you take a photo of us?","",""],
["dokokara","talk",1,"どちらから{来|き}ましたか","Where are you from?","どこから{来|き}たの？","Answer: 〜から来ました."],
["ryokoude","talk",2,"{旅行|りょこう}で{来|き}ました","I'm here on a trip","",""],
["nankaime","talk",2,"{日本|にほん}は{何回目|なんかいめ}ですか","How many times have you been to Japan?","","Answer with 〜回目です, e.g. 三回目です."],
["yasumi","talk",2,"{休|やす}みの{日|ひ}は{何|なに}してるんですか","What do you do on your days off?","{休|やす}みの{日|ひ}{何|なに}してるの？","What people actually ask instead of the textbook 趣味は何ですか."],
["shigoto","talk",2,"お{仕事|しごと}は{何|なに}をされてるんですか","What do you do for work?","{仕事|しごと}{何|なに}してるの？",""],
["yoroshiku","talk",1,"よろしくお{願|ねが}いします","Nice to meet you / thanks in advance","よろしく",""],
["otsukare","talk",2,"お{疲|つか}れ{様|さま}です","Good work / hi (among coworkers, friends)","お{疲|つか}れ","A greeting as much as a thank-you."],
["hisashiburi","talk",1,"お{久|ひさ}しぶりです","Long time no see","{久|ひさ}しぶり！",""],
["jaamata","talk",1,"じゃあ、また","See you","じゃあね / またね","さようなら sounds final; friends rarely use it."],
["kiwotsukete","talk",2,"{気|き}をつけてください","Take care","{気|き}をつけて",""],
["kanpai","cafe",1,"{乾杯|かんぱい}！","Cheers!","",""],
["ojama","talk",3,"お{邪魔|じゃま}します","Sorry to intrude (entering someone's home)","",""],
["shitsurei","talk",2,"{失礼|しつれい}します","Excuse me (entering or leaving a room)","",""],
["issho","talk",2,"{一緒|いっしょ}に{行|い}きませんか","Would you like to go together?","{一緒|いっしょ}に{行|い}かない？",""],
["tanoshimi","talk",2,"{楽|たの}しみです","I'm looking forward to it","{楽|たの}しみ！",""],
["sounandesu","react",1,"そうなんですか","Oh, is that so?","そうなんだ","The most common listening response. Use it a lot."],
["naruhodo","react",1,"なるほど","I see","なるほどね",""],
["tashikani","react",2,"たしかに","True, good point","たしかに","Heard constantly in variety shows and YouTube."],
["sugoi","react",1,"すごいですね","That's amazing","すごい！ / すげー","すげー is rough and casual."],
["yabai","react",2,"やばいです","That's crazy (good or bad)","やばい","Casual. Can mean amazing or terrible; context decides."],
["maji","react",2,"{本当|ほんとう}ですか","Really?","マジで？ / ほんとに？","マジで is everywhere in anime and among friends."],
["uso","react",2,"うそ！","No way!","うそでしょ！","Literally 'lie', but it just means surprise."],
["yokatta","react",1,"よかったです","I'm glad / thank goodness","よかった！",""],
["shouganai","react",2,"{仕方|しかた}ないですね","It can't be helped","しょうがない",""],
["taihen","react",1,"{大変|たいへん}ですね","That sounds tough","{大変|たいへん}だね",""],
["iidesune","react",1,"いいですね","Sounds good","いいね！",""],
["tsukareta","react",1,"{疲|つか}れました","I'm tired","{疲|つか}れた",""],
["onaka","react",1,"お{腹|なか}がすきました","I'm hungry","お{腹|なか}すいた","Spoken Japanese drops が."],
["nande","react",2,"どうしてですか","Why?","なんで？",""],
["matte","react",1,"ちょっと{待|ま}ってください","Wait a moment, please","{待|ま}って！",""],
["ikou","react",1,"{行|い}きましょう","Let's go","{行|い}こう！",""],
["ganbatte","react",1,"{頑張|がんば}ってください","Good luck / hang in there","{頑張|がんば}って！",""],
["muri","react",3,"{無理|むり}しないでください","Don't push yourself too hard","{無理|むり}しないで",""],
["zenzen","react",2,"{全然|ぜんぜん}{大丈夫|だいじょうぶ}です","Totally fine","{全然|ぜんぜん}{大丈夫|だいじょうぶ}","Textbooks say 全然 needs a negative; real speech uses it like this all the time."],
["shiranakatta","react",2,"{知|し}りませんでした","I didn't know that","{知|し}らなかった",""],
["imiwakan","react",3,"{意味|いみ}が{分|わ}かりません","That makes no sense","{意味|いみ}わかんない","A staple line in dramas and anime."],
["shinjirarenai","react",3,"{信|しん}じられないです","I can't believe it","{信|しん}じられない",""],
["natsukashii","react",3,"{懐|なつ}かしいです","That brings back memories","{懐|なつ}かしい！","No single English word; very common."],
["mottainai","react",3,"もったいないです","What a waste","もったいない",""],
["tasukete","help",2,"{助|たす}けてください","Help!","{助|たす}けて！",""],
["saifu","help",2,"{財布|さいふ}をなくしました","I lost my wallet","{財布|さいふ}なくした",""],
["guai","help",3,"{具合|ぐあい}が{悪|わる}いです","I feel sick","",""],
["byouin","help",2,"{病院|びょういん}はどこですか","Where is a hospital?","",""],
["daijoubuka","help",1,"{大丈夫|だいじょうぶ}ですか","Are you OK?","{大丈夫|だいじょうぶ}？",""],
["r-deguchi","sign",1,"{出口|でぐち}","Exit","",""],
["r-iriguchi","sign",1,"{入口|いりぐち}","Entrance","",""],
["r-kaisatsu","sign",2,"{改札|かいさつ}","Ticket gates","",""],
["r-kitaguchi","sign",2,"{北口|きたぐち}","North exit","","Also 南口 (south), 東口 (east), 西口 (west)."],
["r-norikae","sign",2,"{乗換|のりかえ}","Transfer","",""],
["r-seisan","sign",3,"{精算機|せいさんき}","Fare adjustment machine","","Use it if your IC card is short at the gate."],
["r-josei","sign",3,"{女性専用車|じょせいせんようしゃ}","Women-only car","",""],
["r-eigyou","sign",2,"{営業中|えいぎょうちゅう}","Open (for business)","",""],
["r-junbi","sign",3,"{準備中|じゅんびちゅう}","Closed (preparing)","","Often hung on restaurant doors between lunch and dinner."],
["r-genkin","sign",2,"{現金|げんきん}のみ","Cash only","",""],
["r-zeikomi","sign",2,"{税込|ぜいこみ}","Tax included","","税抜 (ぜいぬき) means tax not included."],
["r-hangaku","sign",3,"{半額|はんがく}","Half price","","Evening supermarket stickers."],
["r-muryou","sign",2,"{無料|むりょう}","Free (no charge)","",""],
["r-kinen","sign",2,"{禁煙|きんえん}","No smoking","",""],
["r-osu","sign",2,"{押|お}す","Push","","引く (ひく) means pull."],
["r-shiyou","sign",3,"{使用中|しようちゅう}","Occupied (in use)","",""],
["r-manshitsu","sign",3,"{満室|まんしつ}","No vacancy (full)","","空室 (くうしつ) means vacancy."],
["r-hijou","sign",3,"{非常口|ひじょうぐち}","Emergency exit","",""],
["hashi","konbini",3,"お{箸|はし}はお{付|つ}けしますか","Would you like chopsticks? (clerk)","","Answer お願いします or 大丈夫です."],
["spoon","konbini",1,"スプーン、お{願|ねが}いします","A spoon, please","",""],
["wakeru","konbini",3,"{袋|ふくろ}はお{分|わ}けしますか","Shall I bag these separately? (clerk)","","Usually asked when you buy hot and cold items together."],
["toirekari","konbini",3,"トイレをお{借|か}りしてもいいですか","May I use your restroom?","","Most konbini let you; asking is polite."],
["chuumon","food",2,"{注文|ちゅうもん}いいですか","Can I order?","{注文|ちゅうもん}いい？","Or just raise your hand and say すみません."],
["korenani","food",1,"これは{何|なん}ですか","What is this?","これ{何|なに}？",""],
["allergy","food",2,"{卵|たまご}アレルギーがあります","I'm allergic to eggs","","Swap 卵 for your allergy: 小麦 (こむぎ) wheat, えび shrimp, ナッツ nuts."],
["shokken","food",3,"{食券|しょっけん}はどこで{買|か}いますか","Where do I buy a meal ticket?","","Ramen and gyudon shops often have a ticket machine (券売機) by the door."],
["coffee", "coffee", 1, "ホットコーヒー、ひとつお{願|ねが}いします", "A hot coffee, please", "ホットコーヒーひとつ", "Locals name the item + ひとつ (one), then お願いします. Even shorter at a counter: ホットひとつで."],
["size","coffee",3,"サイズはどうなさいますか","What size would you like? (staff)","","Answer: Sで / Mで / Lで."],
["namabeer", "cafe", 2, "{生|なま}、{二|ふた}つお{願|ねが}いします", "Two draft beers, please", "{生|なま}{二|ふた}つ！", "生 alone means draft beer. Hold up two fingers too."],
["toriaezu","cafe",2,"とりあえずビールで","Beer to start, please","とりあえず{生|なま}で","The classic way to start at an izakaya."],
["otooshi","cafe",3,"お{通|とお}しです","Here's your small starter (a cover charge)","","Izakaya bring this automatically and add it to the bill. It's normal."],
["lastorder","cafe",2,"ラストオーダーです","It's last orders","",""],
["okawari", "cafe", 2, "おかわりお{願|ねが}いします", "Another one / a refill, please", "おかわり！", "For a drink refill you can also say 同じのもう一杯 (another of the same)."],
["massugu","dir",2,"まっすぐ{行|い}ってください","Go straight","まっすぐ{行|い}って","You'll hear this a lot when asking directions."],
["migi","dir",2,"{右|みぎ}に{曲|ま}がってください","Turn right","{右|みぎ}に{曲|ま}がって","左 (ひだり) is left."],
["shingou","dir",3,"{信号|しんごう}を{渡|わた}ってください","Cross at the traffic light","",""],
["chizu","dir",2,"{地図|ちず}で{教|おし}えてもらえますか","Could you show me on the map?","","Hold up your phone map as you ask."],
["chikakuni","dir",2,"この{近|ちか}くにコンビニはありますか","Is there a convenience store near here?","この{近|ちか}くにコンビニある？",""],
["kippu","train",2,"{切符|きっぷ}はどこで{買|か}えますか","Where can I buy a ticket?","",""],
["tsuginodensha","train",2,"{次|つぎ}の{電車|でんしゃ}は{何時|なんじ}ですか","What time is the next train?","",""],
["shuuden","train",3,"{終電|しゅうでん}は{何時|なんじ}ですか","What time is the last train?","{終電|しゅうでん}{何時|なんじ}？","Last trains leave around midnight; worth knowing."],
["yoyakushitai","resv",2,"{予約|よやく}したいんですが","I'd like to make a reservation","",""],
["konya","resv",3,"{今夜|こんや}{七時|しちじ}に{二人|ふたり}でお{願|ねが}いします","For two at 7 tonight, please","",""],
["nanjinara","resv",3,"{何時|なんじ}なら{空|あ}いてますか","What time do you have a table free?","",""],
["onamae","resv",2,"お{名前|なまえ}をお{願|ねが}いします","May I have your name? (staff)","",""],
["henkou","resv",3,"{予約|よやく}を{変更|へんこう}したいんですが","I'd like to change my reservation","",""],
["cancel","resv",2,"{予約|よやく}をキャンセルしたいんですが","I'd like to cancel my reservation","",""],
["checkout","hotel",1,"チェックアウトは{何時|なんじ}ですか","What time is check-out?","",""],
["towel","hotel",2,"タオルをもう{一枚|いちまい}もらえますか","Could I get one more towel?","",""],
["aircon","hotel",3,"エアコンが{動|うご}かないんですが","The air conditioning isn't working…","","The trailing が asks for help without saying 'please fix it'."],
["msize","shop",2,"Mサイズはありますか","Do you have a medium?","Mある？","Sizes are said エス, エム, エル."],
["korekudasai","shop",1,"これをください","I'll take this","これください",""],
["tsutsunde","shop",3,"プレゼント{用|よう}に{包|つつ}んでもらえますか","Could you gift-wrap it?","",""],
["otona","sight",2,"{大人|おとな}{二枚|にまい}お{願|ねが}いします","Two adult tickets, please","",""],
["nyuujou","sight",3,"{入場料|にゅうじょうりょう}はいくらですか","How much is admission?","",""],
["nanjimade","sight",2,"{何時|なんじ}まで{開|あ}いてますか","What time are you open until?","{何時|なんじ}まで？",""],
["kutsu","sight",2,"ここで{靴|くつ}を{脱|ぬ}ぎますか","Do I take my shoes off here?","","Temples, ryokan, some restaurants. Look for a step up and shoe racks."],
["goshuin","sight",3,"{御朱印|ごしゅいん}をお{願|ねが}いします","A temple stamp, please","","Shrines and temples write these in a 御朱印帳 book for a small fee."],
["tattoo","sight",3,"タトゥーは{大丈夫|だいじょうぶ}ですか","Are tattoos OK? (onsen)","","Many onsen still refuse tattoos; some allow them covered."],
["locker","sight",2,"コインロッカーはありますか","Are there coin lockers?","",""],
["r-satsuei","sign",3,"{撮影禁止|さつえいきんし}","No photography","",""],
["air_passport", "air", 1, "パスポートを{見|み}せてください", "Please show your passport. (officer)", "", "Hand it over with both hands, open to the photo page."],
["air_purpose", "air", 3, "{滞在|たいざい}の{目的|もくてき}は{何|なん}ですか", "What's the purpose of your stay? (immigration)", "", "Usually asked in English too. Answer: 観光です."],
["air_kanko", "air", 1, "{観光|かんこう}です", "Sightseeing.", "", "The answer to almost every 'why are you here?' question."],
["air_howlong", "air", 2, "{一週間|いっしゅうかん}です", "One week.", "", "For days: 五日間 (いつかかん, five days), 十日間 (とおかかん, ten days)."],
["air_claim", "air", 2, "{手荷物|てにもつ}{受取所|うけとりじょ}はどこですか", "Where's baggage claim?", "", "The sign reads 手荷物受取所."],
["air_nobag", "air", 3, "{荷物|にもつ}が{出|で}てこないんですが", "My bag hasn't come out.", "", "Go to the airline counter (or the baggage service desk) before leaving the hall."],
["air_declare", "air", 3, "{申告|しんこく}するものはありますか", "Anything to declare? (customs)", "", "If not: ありません."],
["air_sim", "air", 2, "SIMカードはどこで{買|か}えますか", "Where can I buy a SIM card?", "", "An eSIM bought before you fly is usually easier."],
["air_exchange", "air", 2, "{両替|りょうがえ}はどこでできますか", "Where can I exchange money?", "", "7-Eleven and post office ATMs take most foreign cards too."],
["air_bus", "air", 2, "リムジンバスの{乗|の}り{場|ば}はどこですか", "Where do I catch the airport limousine bus?", "", "乗り場 = the boarding spot for a bus, taxi or train."],
["air_window", "air", 2, "{窓側|まどがわ}の{席|せき}をお{願|ねが}いします", "A window seat, please.", "", "Aisle is 通路側 (つうろがわ)."],
["air_fare", "air", 2, "ここから{東京駅|とうきょうえき}までいくらですか", "How much is it from here to Tokyo Station?", "", "Swap in any place: ここから〜までいくらですか."],
["sk_reserved", "train", 2, "{指定席|していせき}を{一枚|いちまい}お{願|ねが}いします", "One reserved seat, please.", "", "Unreserved is 自由席 (じゆうせき)."],
["sk_jiyu", "train", 3, "{自由席|じゆうせき}は{何号車|なんごうしゃ}ですか", "Which cars are unreserved?", "", "号車 = car number. Platform signs show where each car stops."],
["sk_next", "train", 2, "{次|つぎ}の{新幹線|しんかんせん}は{何時|なんじ}ですか", "When's the next shinkansen?", "", ""],
["sk_kyoto", "train", 2, "{京都|きょうと}まで{何分|なんぷん}かかりますか", "How many minutes to Kyoto?", "", "For hours: 何時間 (なんじかん)."],
["sk_together", "train", 3, "{二人|ふたり}{並|なら}んで{座|すわ}れますか", "Can the two of us sit together?", "", "並んで = side by side."],
["sk_myseat", "train", 3, "すみません、そこ、{私|わたし}の{席|せき}だと{思|おも}うんですが", "Excuse me, I think that's my seat.", "", "Softer than saying it's your seat outright. Show your ticket."],
["sk_missed", "train", 3, "{乗|の}り{遅|おく}れてしまったんですが", "I missed my train.", "", "With a reserved ticket you can usually ride a later train's unreserved cars the same day. Ask at the ticket office."],
["sk_luggage", "train", 3, "{大|おお}きい{荷物|にもつ}を{置|お}く{場所|ばしょ}はありますか", "Is there space for big luggage?", "", "On the Tokaido, Sanyo and Kyushu shinkansen, very large bags need a seat booked with luggage space."],
["sk_charge", "train", 2, "ICカードにチャージしたいんですが", "I'd like to top up my IC card.", "", "チャージ = top up. Ticket machines have an English button."],
["sk_bento", "train", 2, "{駅弁|えきべん}はどこで{売|う}っていますか", "Where do they sell station bento?", "", "Eating on the shinkansen is normal; on local trains it isn't."],
["sk_depart", "train", 2, "まもなく{発車|はっしゃ}します", "Departing shortly. (announcement)", "", ""],
["sk_forget", "train", 3, "お{忘|わす}れ{物|もの}のないようご{注意|ちゅうい}ください", "Please make sure you have all your belongings. (announcement)", "", "Heard before every stop."],
["ry_room", "hotel", 2, "お{部屋|へや}にご{案内|あんない}します", "I'll show you to your room. (staff)", "", ""],
["ry_relax", "hotel", 1, "ごゆっくりどうぞ", "Please relax and enjoy. (staff)", "", "You'll hear it everywhere. A smile and ありがとうございます is the answer."],
["ry_dinner", "hotel", 2, "{夕食|ゆうしょく}は{何時|なんじ}からですか", "What time is dinner?", "", "Ryokan usually ask you to pick a dinner slot at check-in."],
["ry_choose", "hotel", 3, "{夕食|ゆうしょく}は{六時|ろくじ}と{七時|しちじ}、どちらがよろしいですか", "Dinner at six or seven, which would you prefer? (staff)", "", ""],
["ry_futon", "hotel", 3, "{布団|ふとん}は{何時|なんじ}ごろ{敷|し}いてもらえますか", "Around what time will the futon be laid out?", "", "Staff lay the futon out while you're at dinner."],
["ry_yukata", "hotel", 3, "{浴衣|ゆかた}の{着方|きかた}を{教|おし}えてもらえますか", "Could you show me how to wear the yukata?", "", "Left side over right. Right over left is only for the dead."],
["ry_bath", "hotel", 2, "お{風呂|ふろ}は{何時|なんじ}まで{入|はい}れますか", "Until what time can I use the bath?", "", ""],
["ry_private", "hotel", 3, "{貸切|かしきり}{風呂|ぶろ}はありますか", "Is there a private bath?", "", "Good if you have tattoos or want privacy."],
["ry_men", "hotel", 2, "{男湯|おとこゆ}はどちらですか", "Which is the men's bath?", "", "Women's is 女湯 (おんなゆ). Look for 男 and 女 on the curtains; they sometimes swap overnight."],
["ry_wash", "hotel", 2, "{体|からだ}を{洗|あら}ってから{入|はい}ってください", "Please wash before getting in.", "", "Sit on the stool and shower first. Rinse the stool after."],
["ry_towel", "hotel", 2, "タオルはお{湯|ゆ}に{入|い}れないでください", "Please don't put towels in the water.", "", "Keep the small towel on your head or by the side."],
["ry_hall", "hotel", 3, "{朝食|ちょうしょく}は{大広間|おおひろま}でご{用意|ようい}しております", "Breakfast is served in the main hall. (staff)", "", "ご用意しております is very polite staff speech for 'is ready'."],
["ph_pharmacy", "help", 2, "{近|ちか}くに{薬局|やっきょく}はありますか", "Is there a pharmacy nearby?", "", "Drugstores (ドラッグストア) sell most basics. A 薬局 can also fill prescriptions."],
["ph_cold", "help", 2, "{風邪薬|かぜぐすり}はありますか", "Do you have cold medicine?", "", ""],
["ph_head", "help", 1, "{頭|あたま}が{痛|いた}いです", "I have a headache.", "{頭|あたま}{痛|いた}い", "Swap the body part: お腹 (stomach), 喉 (のど, throat), 歯 (は, tooth)."],
["ph_fever", "help", 1, "{熱|ねつ}があります", "I have a fever.", "", ""],
["ph_stomach", "help", 3, "{昨日|きのう}からお{腹|なか}の{調子|ちょうし}が{悪|わる}いんです", "My stomach's been off since yesterday.", "", "調子が悪い = not working well. Works for body parts and machines."],
["ph_medallergy", "help", 2, "{薬|くすり}のアレルギーがあります", "I'm allergic to some medicine.", "", "Show the name of the medicine on your phone."],
["ph_howtake", "help", 3, "{一日|いちにち}{三回|さんかい}、{食後|しょくご}に{飲|の}んでください", "Take it three times a day after meals. (pharmacist)", "", "Medicine is 'drunk' (飲む) in Japanese, even pills."],
["ph_drowsy", "help", 3, "これは{眠|ねむ}くなりますか", "Will this make me drowsy?", "", ""],
["ph_doctor", "help", 2, "{英語|えいご}が{話|はな}せるお{医者|いしゃ}さんはいますか", "Is there a doctor who speaks English?", "", ""],
["ph_ambulance", "help", 1, "{救急車|きゅうきゅうしゃ}を{呼|よ}んでください", "Please call an ambulance.", "", "Ambulance and fire: 119. Police: 110."],
["ph_hurt", "help", 2, "{足|あし}をけがしました", "I hurt my leg.", "", "足 is both leg and foot."],
["ph_insurance", "help", 3, "{旅行|りょこう}{保険|ほけん}に{入|はい}っています", "I have travel insurance.", "", "Clinics often want payment up front; keep the receipt for your insurer."],
["lp_phone", "help", 2, "スマホをなくしてしまいました", "I lost my phone.", "スマホなくした", "〜てしまいました adds 'and it's bad news'."],
["lp_left", "help", 3, "{電車|でんしゃ}に{忘|わす}れ{物|もの}をしてしまいました", "I left something on the train.", "", "Lost items are often returned. Note the line, the time and the car number."],
["lp_center", "help", 2, "{忘|わす}れ{物|もの}センターはどこですか", "Where's the lost-and-found?", "", ""],
["lp_koban", "help", 1, "{交番|こうばん}はどこですか", "Where's the police box?", "", "交番 are small police posts on many corners. Officers help with directions too."],
["lp_wrong", "help", 3, "{電車|でんしゃ}を{間違|まちが}えてしまいました", "I got on the wrong train.", "", ""],
["lp_lasttrain", "help", 3, "{終電|しゅうでん}を{逃|のが}してしまいました", "I missed the last train.", "{終電|しゅうでん}{逃|のが}した", "Options: taxi, a capsule hotel, karaoke or a manga café until the first train."],
["lp_battery", "help", 3, "スマホの{充電|じゅうでん}が{切|き}れそうです", "My phone's about to die.", "", ""],
["lp_charge", "help", 2, "{充電|じゅうでん}できるところはありますか", "Is there somewhere I can charge my phone?", "", "Konbini sell battery packs; some cafés have outlets (コンセント)."],
["lp_whereami", "help", 1, "ここはどこですか", "Where am I?", "", "Show your map and ask: 今ここですか (Am I here?)."],
["lp_write", "help", 2, "{紙|かみ}に{書|か}いてもらえますか", "Could you write it down?", "", "Easier than catching an address by ear."],
["lp_stolen", "help", 3, "{財布|さいふ}を{盗|ぬす}まれました", "My wallet was stolen.", "", ""],
["lp_embassy", "help", 3, "{大使館|たいしかん}に{連絡|れんらく}したいです", "I want to contact my embassy.", "", ""],
["tx_driver", "dir", 1, "どちらまでですか", "Where to? (driver)", "", ""],
["tx_here", "dir", 1, "ここまでお{願|ねが}いします", "To this place, please. (showing the address)", "", "Show the address on your phone; drivers may not know a small shop's name."],
["tx_station", "dir", 1, "{東京駅|とうきょうえき}までお{願|ねが}いします", "To Tokyo Station, please.", "", ""],
["tx_fine", "dir", 1, "ここで{大丈夫|だいじょうぶ}です", "Here is fine.", "", "The natural way to say 'drop me here'."],
["tx_stop", "dir", 2, "そこで{止|と}めてください", "Please stop there.", "", ""],
["tx_howlong", "dir", 1, "どのくらいかかりますか", "How long will it take?", "", "Also works for cost, depending on context."],
["tx_trunk", "dir", 2, "トランクを{開|あ}けてもらえますか", "Could you open the trunk?", "", "Don't touch the back door: it opens and closes itself."],
["tx_hurry", "dir", 2, "{急|いそ}いでもらえますか", "Could you hurry, please?", "", ""],
["tx_receipt", "dir", 2, "{領収書|りょうしゅうしょ}をください", "A receipt, please.", "", "領収書 is a formal receipt; レシート is the printed slip."],
["tx_stand", "dir", 1, "タクシー{乗|の}り{場|ば}はどこですか", "Where's the taxi stand?", "", ""],
["tx_call", "dir", 2, "タクシーを{呼|よ}んでもらえますか", "Could you call me a taxi?", "", "Apps like GO work in big cities."],
["tx_highway", "dir", 3, "{高速|こうそく}を{使|つか}ってもいいですか", "Is it OK to take the expressway? (driver)", "", "It's faster but adds tolls. はい or 下の道で (surface roads) お願いします."],
["lc_shop", "talk", 2, "この{辺|へん}でおすすめのお{店|みせ}はありますか", "Any places you'd recommend around here?", "この{辺|へん}でおすすめある？", ""],
["lc_famous", "talk", 2, "この{辺|へん}は{何|なに}が{有名|ゆうめい}ですか", "What's this area known for?", "", ""],
["lc_meibutsu", "talk", 2, "ここの{名物|めいぶつ}は{何|なん}ですか", "What's the local specialty?", "", "名物 = what a place is famous for, usually food."],
["lc_locals", "talk", 3, "{地元|じもと}の{人|ひと}がよく{行|い}くお{店|みせ}はありますか", "Is there somewhere locals like to go?", "", ""],
["lc_cheap", "talk", 2, "{安|やす}くて{美味|おい}しいところはありますか", "Anywhere cheap and good?", "", ""],
["lc_walk", "talk", 1, "{歩|ある}いて{行|い}けますか", "Can I walk there?", "{歩|ある}いて{行|い}ける？", ""],
["lc_crowded", "talk", 2, "{週末|しゅうまつ}は{混|こ}んでいますか", "Is it crowded on weekends?", "", ""],
["lc_when", "talk", 3, "{何時|なんじ}ごろ{行|い}くのがいいですか", "Around what time is best to go?", "", ""],
["lc_photo", "talk", 3, "{写真|しゃしん}を{撮|と}るならどこがいいですか", "Where's good for photos?", "", "〜なら = if it's 〜 you're after."],
["lc_hidden", "talk", 3, "{観光客|かんこうきゃく}があまり{行|い}かない{場所|ばしょ}はありますか", "Anywhere tourists don't really go?", "", ""],
["lc_try", "talk", 2, "へえ、{行|い}ってみます", "Oh, I'll give it a try.", "へえ、{行|い}ってみる", "〜てみる = try doing."],
["lc_thanks", "talk", 2, "{教|おし}えてくれてありがとうございます", "Thanks for telling me.", "{教|おし}えてくれてありがとう", ""],
["fd_nomeat", "food", 2, "{肉|にく}と{魚|さかな}が{食|た}べられません", "I can't eat meat or fish.", "", "Clearer than ベジタリアン. Fish stock (だし) is in almost everything, so ask."],
["fd_dashi", "food", 3, "{出汁|だし}に{魚|さかな}は{入|はい}っていますか", "Is there fish in the broth?", "", ""],
["fd_pork", "food", 2, "{豚肉|ぶたにく}は{入|はい}っていますか", "Does this have pork in it?", "", ""],
["fd_nuki", "food", 3, "ネギ{抜|ぬ}きでお{願|ねが}いします", "No green onions, please.", "", "〜抜き = without 〜. Works with any ingredient."],
["fd_counter", "food", 2, "カウンター{席|せき}でも{大丈夫|だいじょうぶ}です", "Counter seats are fine.", "", ""],
["fd_machine", "food", 3, "{食券機|しょっけんき}の{使|つか}い{方|かた}を{教|おし}えてもらえますか", "Could you show me how the ticket machine works?", "", "Many ramen shops: pay at the machine by the door, then hand the ticket to staff."],
["fd_spice", "food", 3, "{辛|から}さを{選|えら}べますか", "Can I choose how spicy it is?", "", ""],
["fd_wait", "food", 2, "どのくらい{待|ま}ちますか", "How long's the wait?", "", ""],
["fd_list", "food", 3, "こちらにお{名前|なまえ}を{書|か}いてお{待|ま}ちください", "Please write your name here and wait. (staff)", "", "Busy places keep a list by the door. Katakana or romaji is fine."],
["fd_what", "food", 2, "これは{何|なん}の{料理|りょうり}ですか", "What kind of dish is this?", "", ""],
["fd_raw", "food", 1, "これは{生|なま}ですか", "Is this raw?", "", ""],
["fd_same", "food", 1, "{同|おな}じのでお{願|ねが}いします", "I'll have the same.", "{同|おな}じので", "の replaces もの in speech. Point at your neighbor's dish and say this."],
["wx_hot", "weather", 1, "{今日|きょう}は{暑|あつ}いですね", "It's hot today, isn't it?", "{今日|きょう}{暑|あつ}いね", "The classic opener. Agreeing is the point: そうですね."],
["wx_cold", "weather", 2, "{寒|さむ}くなりましたね", "It's gotten cold, hasn't it?", "{寒|さむ}くなったね", ""],
["wx_nice", "weather", 1, "いい{天気|てんき}ですね", "Lovely weather, isn't it?", "いい{天気|てんき}だね", ""],
["wx_agree", "weather", 1, "そうですね、{本当|ほんとう}に", "Yes, really.", "ね、ほんとに", "The all-purpose reply to any weather comment."],
["wx_humid", "weather", 2, "{蒸|む}し{暑|あつ}いですね", "It's so hot and humid.", "{蒸|む}し{暑|あつ}いね", "Japanese summers are famously humid; this is the word everyone uses."],
["wx_rain", "weather", 2, "よく{降|ふ}りますね", "It really keeps raining.", "よく{降|ふ}るね", ""],
["wx_tsuyu", "weather", 3, "もうすぐ{梅雨|つゆ}ですね", "Rainy season's almost here.", "もうすぐ{梅雨|つゆ}だね", "梅雨 runs from about June to mid-July in most of Japan."],
["wx_sakura", "weather", 2, "{桜|さくら}はもう{咲|さ}いていますか", "Are the cherry blossoms out yet?", "{桜|さくら}もう{咲|さ}いてる？", ""],
["wx_hanami", "weather", 2, "お{花見|はなみ}に{行|い}きましたか", "Did you go cherry-blossom viewing?", "お{花見|はなみ}{行|い}った？", ""],
["wx_koyo", "weather", 3, "{紅葉|こうよう}がきれいな{季節|きせつ}ですね", "It's the season for beautiful autumn leaves.", "{紅葉|こうよう}きれいだね", ""],
["wx_shiki", "weather", 3, "{日本|にほん}は{季節|きせつ}がはっきりしていますね", "Japan's seasons are so distinct.", "", "Many Japanese people are proud of the four seasons (四季, しき). A sure way to start a nice chat."],
["wx_care", "weather", 2, "{暑|あつ}いので{気|き}をつけてください", "It's hot, so take care.", "{暑|あつ}いから{気|き}をつけてね", ""],
["fq_jouzu", "talk", 1, "{日本語|にほんご}が{上手|じょうず}ですね", "Your Japanese is good! (you'll hear this)", "{日本語|にほんご}{上手|じょうず}だね", "Often said after just one word. Don't agree; use the next phrase."],
["fq_madamada", "talk", 1, "いえいえ、まだまだです", "Oh no, I've still got a long way to go.", "いやいや、まだまだ", "The expected modest reply to any compliment."],
["fq_country", "talk", 1, "どこの{国|くに}から{来|き}ましたか", "Which country are you from?", "どこから{来|き}たの？", ""],
["fq_from", "talk", 1, "アメリカから{来|き}ました", "I'm from the US.", "アメリカから", "Swap in your country: イギリス (UK), カナダ (Canada), オーストラリア (Australia)."],
["fq_studylong", "talk", 2, "{日本語|にほんご}はどのくらい{勉強|べんきょう}していますか", "How long have you been studying Japanese?", "{日本語|にほんご}どのくらい{勉強|べんきょう}してるの？", ""],
["fq_highschool", "talk", 3, "{高校|こうこう}で{四年間|よねんかん}{勉強|べんきょう}しました", "I studied it for four years in high school.", "{高校|こうこう}で{四年|よねん}やってた", "やってた (was doing it) is very natural casual speech."],
["fq_forgot", "talk", 2, "でも、だいぶ{忘|わす}れてしまいました", "But I've forgotten a lot.", "でも、けっこう{忘|わす}れちゃった", "〜ちゃった is the casual form of 〜てしまった."],
["fq_natto", "talk", 2, "{納豆|なっとう}は{食|た}べられますか", "Can you eat natto? (you'll hear this)", "{納豆|なっとう}{食|た}べられる？", "A favorite friendly test. Any answer gets a laugh."],
["fq_why", "talk", 3, "どうして{日本|にほん}に{興味|きょうみ}を{持|も}ったんですか", "What got you interested in Japan?", "なんで{日本|にほん}に{興味|きょうみ}{持|も}ったの？", ""],
["fq_like", "talk", 2, "{日本|にほん}のどこが{好|す}きですか", "What do you like about Japan?", "{日本|にほん}のどこが{好|す}き？", ""],
["fq_answer", "talk", 3, "ご{飯|はん}が{美味|おい}しくて、{人|ひと}が{優|やさ}しいところです", "The food is delicious and people are kind.", "ご{飯|はん}{美味|おい}しいし、みんな{優|やさ}しいから", "〜ところ here means 'the thing about it'."],
["fq_kuchi", "talk", 3, "{日本|にほん}の{食|た}べ{物|もの}は{口|くち}に{合|あ}いますか", "Does Japanese food suit your taste?", "{日本|にほん}の{食|た}べ{物|もの}、{口|くち}に{合|あ}う？", "口に合う = suits your palate. A kind, very common question."],
["iz_seat", "cafe", 2, "{隣|となり}、いいですか", "Mind if I sit next to you?", "{隣|となり}いい？", ""],
["iz_often", "cafe", 2, "よく{来|く}るんですか", "Do you come here often?", "よく{来|く}るの？", "Just friendly in Japanese, not a pick-up line."],
["iz_drinking", "cafe", 2, "{何|なに}を{飲|の}んでいるんですか", "What are you drinking?", "{何|なに}{飲|の}んでるの？", ""],
["iz_live", "cafe", 2, "この{辺|へん}に{住|す}んでいるんですか", "Do you live around here?", "この{辺|へん}に{住|す}んでるの？", ""],
["iz_sake", "cafe", 2, "{日本酒|にほんしゅ}のおすすめはありますか", "Any sake you'd recommend?", "{日本酒|にほんしゅ}のおすすめある？", ""],
["iz_karakuchi", "cafe", 3, "{辛口|からくち}と{甘口|あまくち}、どちらが{好|す}きですか", "Do you prefer dry or sweet?", "{辛口|からくち}と{甘口|あまくち}、どっちが{好|す}き？", "For sake: 辛口 = dry, 甘口 = sweet."],
["iz_master", "cafe", 2, "マスター、これ{美味|おい}しいですね", "This is delicious! (to the owner)", "マスター、これうまいね", "The owner behind the counter is often called マスター or 大将 (たいしょう)."],
["iz_pour", "cafe", 2, "お{注|つ}ぎしますね", "Let me pour for you.", "{注|つ}ぐね", "Pour for others, not yourself; they'll pour for you in return."],
["iz_strong", "cafe", 2, "お{酒|さけ}、{強|つよ}いですね", "You can really hold your drink!", "お{酒|さけ}{強|つよ}いね", ""],
["iz_weak", "cafe", 2, "お{酒|さけ}はあまり{強|つよ}くないんです", "I'm not much of a drinker.", "お{酒|さけ}あんまり{強|つよ}くないんだ", "A polite way to slow down or turn down another round."],
["iz_another", "cafe", 2, "もう{一杯|いっぱい}いかがですか", "How about another one?", "もう{一杯|いっぱい}どう？", ""],
["iz_toast", "cafe", 3, "{出会|であ}いに{乾杯|かんぱい}！", "To meeting you, cheers!", "", "Toast to anything: 〜に乾杯."],
["hb_hobby", "talk", 1, "{趣味|しゅみ}は{何|なん}ですか", "What are your hobbies?", "{趣味|しゅみ}は？", ""],
["hb_mine", "talk", 2, "{趣味|しゅみ}は{料理|りょうり}と{旅行|りょこう}です", "My hobbies are cooking and travel.", "{料理|りょうり}と{旅行|りょこう}が{好|す}き", ""],
["hb_anime", "talk", 1, "アニメは{見|み}ますか", "Do you watch anime?", "アニメ{見|み}る？", ""],
["hb_fav", "talk", 2, "{好|す}きなアニメは{何|なん}ですか", "What's your favorite anime?", "{好|す}きなアニメは？", ""],
["hb_drama", "talk", 2, "おすすめのドラマはありますか", "Any dramas you'd recommend?", "おすすめのドラマある？", ""],
["hb_music", "talk", 2, "どんな{音楽|おんがく}を{聴|き}きますか", "What kind of music do you listen to?", "どんな{音楽|おんがく}{聴|き}く？", ""],
["hb_mywork", "talk", 3, "IT{関係|かんけい}の{仕事|しごと}をしています", "I work in IT.", "IT{系|けい}の{仕事|しごと}してる", "〜関係 or 〜系 = something in the field of 〜. Handy when you don't know the exact job title."],
["hb_busy", "talk", 2, "{仕事|しごと}は{忙|いそが}しいですか", "Is work busy?", "{仕事|しごと}{忙|いそが}しい？", ""],
["hb_next", "talk", 2, "{次|つぎ}はどこに{行|い}く{予定|よてい}ですか", "Where are you heading next?", "{次|つぎ}どこ{行|い}くの？", ""],
["hb_been", "talk", 3, "{北海道|ほっかいどう}に{行|い}ったことがありますか", "Have you been to Hokkaido?", "{北海道|ほっかいどう}{行|い}ったことある？", ""],
["hb_metoo", "talk", 1, "{私|わたし}も{好|す}きです！", "I like it too!", "{私|わたし}も{好|す}き！", "Finding something in common is the fastest way into a conversation."],
["hb_know", "talk", 1, "あ、{知|し}ってます！", "Oh, I know that one!", "あ、{知|し}ってる！", ""],
["az_soudesune", "react", 1, "そうですね", "Right. / I agree.", "そうだね", "Agreeing, or buying a moment to think."],
["az_hee", "react", 1, "へえ", "Oh really? / Huh!", "へえ", "Interest and mild surprise. Say it with a rising tone."],
["az_desuyone", "react", 2, "ですよね", "Exactly, right?", "だよね", "Strong agreement."],
["az_unun", "react", 1, "うん、うん", "Yeah, yeah.", "うん、うん", "Little nods while someone talks. In polite talk use はい、はい."],
["az_hai", "react", 1, "はい", "Yes. / I'm listening.", "うん", "はい in conversation often means 'I'm following', not 'I agree'."],
["az_wakaru", "react", 1, "わかります", "I know what you mean.", "わかる！", "Empathy: 'I get it'."],
["az_sorede", "react", 2, "それで？", "And then?", "で？", "Encourages the speaker to keep going."],
["az_iinaa", "react", 2, "いいなあ", "Lucky you! / I'm jealous.", "いいなあ", "A friendly, envious 'that sounds great'."],
["az_sasuga", "react", 2, "さすがですね", "Impressive, as expected of you!", "さすが！", "Praise for someone's skill: 'that's you all over'."],
["az_omoshiroi", "react", 1, "{面白|おもしろ}いですね", "That's interesting! / That's funny!", "{面白|おもしろ}い！", ""],
["az_zannen", "react", 2, "それは{残念|ざんねん}でしたね", "That's a shame.", "{残念|ざんねん}だったね", ""],
["az_maa", "react", 3, "まあ、そうですね", "Well, I suppose so.", "まあね", "Soft, partial agreement. Often a polite 'not really'."],
["ed_fun", "talk", 1, "{今日|きょう}は{楽|たの}しかったです", "Today was fun.", "{今日|きょう}{楽|たの}しかった！", ""],
["ed_talk", "talk", 2, "お{話|はなし}できてよかったです", "It was great talking with you.", "{話|はな}せてよかった！", ""],
["ed_line", "talk", 2, "LINEを{交換|こうかん}しませんか", "Shall we swap LINE?", "LINE{交換|こうかん}しない？", "LINE is Japan's main messaging app; you scan each other's QR code."],
["ed_insta", "talk", 2, "インスタをやっていますか", "Are you on Instagram?", "インスタやってる？", ""],
["ed_meet", "talk", 1, "また{会|あ}いましょう", "Let's meet again.", "また{会|あ}おうね", ""],
["ed_enjoy", "talk", 2, "{旅行|りょこう}、{楽|たの}しんでください", "Enjoy your trip! (you'll hear this)", "{旅行|りょこう}{楽|たの}しんでね", ""],
["ed_thanks", "talk", 2, "いろいろありがとうございました", "Thanks for everything.", "いろいろありがとう", ""],
["ed_go", "talk", 2, "そろそろ{行|い}きますね", "I'd better get going.", "そろそろ{行|い}くね", "そろそろ = it's about time. The gentle way to leave."],
["ed_contact", "talk", 2, "また{連絡|れんらく}します", "I'll be in touch.", "また{連絡|れんらく}するね", ""],
["ed_visit", "talk", 3, "{今度|こんど}はうちの{国|くに}にも{来|き}てください", "Come and visit my country sometime.", "{今度|こんど}うちの{国|くに}にも{来|き}てね", ""],
["ed_osaki", "talk", 3, "お{先|さき}に{失礼|しつれい}します", "Excuse me for leaving first.", "お{先|さき}に", "Said when you leave before others: at work, a group dinner, the onsen."],
["ed_genki", "talk", 2, "お{元気|げんき}で", "Take care. (a longer goodbye)", "{元気|げんき}でね", "For when you may not see someone for a while."],
["hd_today", "hair", 2, "{今日|きょう}はどうしますか", "What are we doing today? (hairdresser)", "", "The first question at a salon."],
["hd_trim", "hair", 2, "{少|すこ}しだけ{切|き}ってください", "Just a little off, please.", "", "For length: 3センチくらい (about 3 cm)."],
["hd_short", "hair", 3, "{短|みじか}めでお{願|ねが}いします", "On the short side, please.", "", "〜め = a bit on the 〜 side: 短め, 長め (ながめ), 軽め (かるめ)."],
["hd_itchy", "hair", 2, "かゆいところはありませんか", "Anywhere itchy? (during shampoo)", "", "Asked at every shampoo. The answer: 大丈夫です."],
["hd_temp", "hair", 3, "お{湯|ゆ}の{温度|おんど}は{大丈夫|だいじょうぶ}ですか", "Is the water temperature OK?", "", ""],
["hd_dayoff", "hair", 2, "{今日|きょう}はお{休|やす}みですか", "Day off today? (hairdresser)", "{今日|きょう}{休|やす}み？", ""],
["tc_kanko", "talk", 1, "{観光|かんこう}ですか", "Here for sightseeing? (taxi driver)", "{観光|かんこう}？", ""],
["tc_traffic", "talk", 2, "{今日|きょう}は{混|こ}んでいますね", "Traffic's heavy today.", "{今日|きょう}{混|こ}んでるね", ""],
["tc_until", "talk", 2, "{日本|にほん}にはいつまでいるんですか", "How long are you in Japan?", "いつまでいるの？", ""],
["tc_monday", "talk", 2, "{来週|らいしゅう}の{月曜日|げつようび}までです", "Until next Monday.", "{来週|らいしゅう}の{月曜|げつよう}まで", ""],
["tc_reco", "talk", 3, "{運転手|うんてんしゅ}さんのおすすめのお{店|みせ}はありますか", "Any restaurants you'd recommend? (to a taxi driver)", "", "Taxi drivers know the best local places to eat."],
["tc_first", "talk", 2, "{京都|きょうと}は{初|はじ}めてですか", "Is this your first time in Kyoto?", "{京都|きょうと}{初|はじ}めて？", ""],
["fm_live", "talk", 1, "どちらに{住|す}んでいますか", "Where do you live?", "どこに{住|す}んでるの？", ""],
["fm_ny", "talk", 2, "ニューヨークに{住|す}んでいます", "I live in New York.", "ニューヨークに{住|す}んでる", "Swap in your city."],
["fm_family", "talk", 2, "ご{家族|かぞく}は{何人|なんにん}ですか", "How many people are in your family?", "{何人|なんにん}{家族|かぞく}？", ""],
["fm_siblings", "talk", 2, "ご{兄弟|きょうだい}はいますか", "Do you have brothers or sisters?", "{兄弟|きょうだい}いる？", ""],
["fm_sister", "talk", 3, "{姉|あね}が{一人|ひとり}います", "I have one older sister.", "お{姉|ねえ}ちゃんが{一人|ひとり}いる", "Your own family: 姉, 兄 (あに), 妹 (いもうと), 弟 (おとうと). Someone else's: お姉さん, お兄さん…"],
["fm_married", "talk", 3, "{結婚|けっこん}していますか", "Are you married? (older people may ask)", "{結婚|けっこん}してる？", "Less rude than it sounds in English. A vague answer is fine."],
["fm_pets", "talk", 2, "ペットを{飼|か}っていますか", "Do you have any pets?", "ペット{飼|か}ってる？", ""],
["fm_dog", "talk", 2, "{犬|いぬ}を{飼|か}っています", "I have a dog.", "{犬|いぬ}{飼|か}ってる", "Cat: 猫 (ねこ)."],
["fm_photo", "talk", 1, "{写真|しゃしん}、{見|み}ますか", "Want to see a photo?", "{写真|しゃしん}{見|み}る？", ""],
["fm_alone", "talk", 3, "{一人暮|ひとりぐ}らしです", "I live on my own.", "{一人暮|ひとりぐ}らし", ""],
["fm_parents", "talk", 2, "{両親|りょうしん}と{住|す}んでいます", "I live with my parents.", "{親|おや}と{住|す}んでる", ""],
["fm_shusshin", "talk", 2, "ご{出身|しゅっしん}はどちらですか", "Where are you originally from?", "{出身|しゅっしん}どこ？", "出身 = hometown. Japanese people ask each other this too."],
["cf_iced", "coffee", 1, "アイスコーヒーのMでお{願|ねが}いします", "A medium iced coffee, please.", "アイスのMで", "Say item + の + size + で. Sizes: S, M, L. At Starbucks: ショート, トール, グランデ, ベンティ."],
["cf_oat", "coffee", 3, "カフェラテ、オーツミルクに{変更|へんこう}できますか", "Can I switch the latte to oat milk?", "", "〜に変更できますか = can I change it to 〜? Works for any swap."],
["cf_ice", "coffee", 3, "{氷|こおり}{少|すく}なめでお{願|ねが}いします", "Light ice, please.", "", "〜少なめ / 〜多め (おおめ) = less / more of 〜."],
["cf_decaf", "coffee", 2, "デカフェはありますか", "Do you have decaf?", "", ""],
["cf_mobile", "coffee", 3, "モバイルオーダーの{受|う}け{取|と}りはどこですか", "Where do I pick up a mobile order?", "", ""],
["cf_name", "coffee", 3, "お{名前|なまえ}をお{伺|うかが}いしてもよろしいですか", "May I have your name? (staff)", "", "Some chains write names on cups; most call out the drink instead."],
["cf_morning", "coffee", 2, "モーニングセットはありますか", "Do you have a morning set?", "", "The kissaten breakfast deal: thick toast, egg and coffee, often until 11. In Nagoya the food often comes free with your coffee."],
["cf_blend", "coffee", 1, "ブレンド、ひとつお{願|ねが}いします", "One house blend, please.", "ブレンドひとつ", "At a kissaten, ブレンド is the house coffee. Item + ひとつ is how everyone orders."],
["cf_siphon", "coffee", 3, "サイフォンで{淹|い}れているんですか", "Do you brew it with a siphon?", "", "淹れる (いれる) = to brew coffee or tea."],
["cf_nonsmoking", "coffee", 2, "{禁煙席|きんえんせき}はありますか", "Do you have non-smoking seats?", "", "Some old kissaten still allow smoking. 喫煙席 (きつえんせき) = smoking seats."],
["cf_cake", "coffee", 2, "ケーキセットにできますか", "Can I make it a cake set?", "", "A drink and cake for a set price, common in kissaten and cafés."],
["cf_atmos", "coffee", 3, "{雰囲気|ふんいき}がいいお{店|みせ}ですね", "This place has a lovely atmosphere.", "{雰囲気|ふんいき}いいね", "Owners love hearing this."],
["cf_wifi", "coffee", 1, "Wi-Fiは{使|つか}えますか", "Is there Wi-Fi I can use?", "", ""],
["cf_outlet", "coffee", 2, "コンセントがある{席|せき}はありますか", "Are there seats with power outlets?", "", "コンセント = power outlet."],
["cf_awhile", "coffee", 3, "しばらく{座|すわ}っていてもいいですか", "Is it OK if I sit here for a while?", "", ""],
["cf_limit", "coffee", 3, "{時間制限|じかんせいげん}はありますか", "Is there a time limit?", "", "Busy cafés may post ご利用は90分まで (90 minutes max)."],
["cf_laptop", "coffee", 2, "パソコンを{使|つか}ってもいいですか", "Is it OK to use a laptop here?", "", "Some kissaten ban laptops; look for a パソコン禁止 sign."],
["cf_orderfirst", "coffee", 3, "{先|さき}にご{注文|ちゅうもん}をお{伺|うかが}いします", "I'll take your order first. (staff)", "", "At many chains you order and pay first, then find a seat."],
["cf_side", "coffee", 2, "{横|よこ}でお{待|ま}ちください", "Please wait to the side. (staff)", "", ""],
["cf_ready", "coffee", 2, "お{待|ま}たせしました。カフェラテのお{客様|きゃくさま}", "Sorry for the wait. Caffe latte? (staff)", "", "Orders are called by drink: 〜のお客様 = the customer with the 〜."],
["cf_tray", "coffee", 3, "{返却口|へんきゃくぐち}はどちらですか", "Where do I return my tray?", "", "At chains you take your own tray to the 返却口."],
["cf_hereshort", "coffee", 1, "{店内|てんない}で", "For here.", "", "The answer to 店内でお召し上がりですか. To go: 持ち帰りで."],
["cf_hots", "coffee", 1, "ホットのSで", "A small hot (coffee).", "", "Shorthand at chains: ホット / アイス + の + size + で. The で means 'I'll go with'."],
["cf_pointone", "coffee", 1, "これ、ひとつお{願|ねが}いします", "One of these, please. (pointing at the menu)", "これひとつ", "Pointing at the menu is completely normal. No need to read the name."],
["cf_andalso", "coffee", 2, "それと、スコーンもお{願|ねが}いします", "And a scone too, please.", "あと、スコーンも", "それと / あと = and also. Add anything with 〜も."],
["cf_thatsall", "coffee", 1, "{以上|いじょう}で", "That's all.", "", "Answer to ご注文は以上でよろしいですか. Or just はい."],
["cf_card", "coffee", 1, "カードで", "By card. (paying)", "", "Also: PayPayで, 交通系ICで, 現金で (cash). Usually pay first at chains."],
["cm_beforeshime", "food", 3, "しめの{前|まえ}に、ご{追加|ついか}のご{注文|ちゅうもん}はございますか", "Anything else to order before the final course? (staff)", "", "しめ (〆) = the closing carb course of a hot pot or course: udon, rice porridge (雑炊) or ramen. Staff ask so the kitchen can time it."],
["cm_bringudon", "food", 3, "そろそろおうどんをお{持|も}ちしてもよろしいですか", "Shall I bring the udon now? (staff)", "", "そろそろ = about time. お持ちする is humble speech for bringing."],
["cm_shimechoice", "food", 3, "しめはうどんと{雑炊|ぞうすい}からお{選|えら}びいただけます", "For the final course you can choose udon or rice porridge. (staff)", "", "雑炊 = rice simmered in the leftover broth, often with egg."],
["cm_drinkmore", "food", 2, "お{飲|の}み{物|もの}のおかわりはいかがですか", "Would you like another drink? (staff)", "", "いかがですか = how about…? (polite)."],
["cm_lastorder", "food", 3, "ラストオーダーのお{時間|じかん}ですが、よろしいですか", "It's time for last orders. Anything else? (staff)", "", "よろしいですか here means 'are you all set?'"],
["cm_moremeat", "food", 3, "お{肉|にく}の{追加|ついか}はいかがなさいますか", "Would you like to add more meat? (staff)", "", "いかがなさいますか = what would you like to do? (very polite)."],
["cm_clear", "food", 2, "お{下|さ}げしてもよろしいですか", "May I clear this away? (staff)", "", "Reply はい、お願いします or まだ食べています."],
["cm_shokuji", "food", 3, "{次|つぎ}がお{食事|しょくじ}になります", "Next is the rice/noodle course. (staff)", "", "In a course, お食事 means the rice or noodle dish near the end, not 'the meal'."],
["cm_dessert", "food", 2, "デザートをお{持|も}ちしてもよろしいですか", "Shall I bring dessert? (staff)", "", ""],
["cm_enough", "food", 2, "お{料理|りょうり}の{量|りょう}は{足|た}りていますか", "Is there enough food? (staff)", "", ""],
["cm_drinkdecided", "food", 2, "お{飲|の}み{物|もの}はお{決|き}まりですか", "Have you decided on drinks? (staff)", "", "Drinks are ordered first at most restaurants."],
["cm_allhere", "food", 3, "ご{注文|ちゅうもん}は{以上|いじょう}でお{揃|そろ}いでしょうか", "Have all your dishes arrived? (staff)", "", "お揃い = everything is here. Reply はい or まだ〇〇が来ていません."],
["cm_noextra", "food", 2, "{追加|ついか}は{大丈夫|だいじょうぶ}です。しめをお{願|ねが}いします", "Nothing more, thanks. The final course, please.", "{追加|ついか}は{大丈夫|だいじょうぶ}。しめお{願|ねが}い", "大丈夫です = no thanks."],
["cm_beerfirst", "food", 2, "その{前|まえ}に、ビールをもう{二|ふた}つお{願|ねが}いします", "Before that, two more beers, please.", "その{前|まえ}にビールもう{二|ふた}つ", "その前に = before that."],
["cm_later", "food", 2, "もう{少|すこ}し{後|あと}でお{願|ねが}いします", "A little later, please.", "もうちょっと{後|あと}で", "Use it when staff offer the next course too early."],
["cm_meatadd", "food", 3, "お{肉|にく}を{一人前|いちにんまえ}{追加|ついか}でお{願|ねが}いします", "One more portion of meat, please.", "", "一人前 = one serving. 二人前 = two servings."],
["cm_udonplease", "food", 2, "しめはうどんでお{願|ねが}いします", "Udon for the final course, please.", "", ""],
["cm_zousui", "food", 3, "{雑炊|ぞうすい}にできますか", "Could we have rice porridge instead?", "", "〜にできますか = can I make it 〜?"],
["cm_stilleating", "food", 1, "まだ{食|た}べています", "We're still eating.", "まだ{食|た}べてる", "Answer when staff ask to clear a plate."],
["cm_full", "food", 1, "お{腹|なか}いっぱいです", "I'm full.", "お{腹|なか}いっぱい", ""],
["cm_water", "food", 2, "お{水|みず}をいただけますか", "Could I have some water?", "", "いただけますか is softer than ください."],
["cm_takeaway", "food", 2, "これ、{下|さ}げてもらって{大丈夫|だいじょうぶ}です", "You can take this away.", "", ""],
["cm_norush", "food", 2, "ゆっくりで{大丈夫|だいじょうぶ}です", "No rush.", "ゆっくりでいいよ", ""],
["cm_alldelicious", "food", 2, "{全部|ぜんぶ}{美味|おい}しかったです", "Everything was delicious.", "{全部|ぜんぶ}おいしかった！", "Said when paying or leaving. Staff love hearing it."],
["hp_cook", "food", 2, "お{作|つく}りしますね", "I'll cook it for you. (staff)", "", "At sukiyaki restaurants staff often cook the first round at the table."],
["hp_egg", "food", 3, "{溶|と}き{卵|たまご}につけてお{召|め}し{上|あ}がりください", "Please dip it in the beaten egg. (staff)", "", "Sukiyaki is eaten dipped in raw beaten egg."],
["hp_moreegg", "food", 2, "{卵|たまご}をもう{一|ひと}つもらえますか", "Could I get another egg?", "{卵|たまご}もう{一|ひと}つ", ""],
["hp_cooked", "food", 3, "{火|ひ}が{通|とお}ったらお{召|め}し{上|あ}がりください", "Please eat it once it's cooked through. (staff)", "", "火が通る = to be cooked through."],
["hp_sauce", "food", 3, "{割|わり}{下|した}を{足|た}してもいいですか", "Can I add more sukiyaki sauce?", "", "割下 = the sweet soy broth for sukiyaki."],
["hp_heat", "food", 2, "{火|ひ}を{弱|よわ}めてもらえますか", "Could you turn the heat down?", "", "強めて = turn it up."],
["hp_ourselves", "food", 2, "{自分|じぶん}たちで{作|つく}ってもいいですか", "Is it OK if we cook it ourselves?", "", ""],
["hp_shabu", "food", 3, "さっとくぐらせてお{召|め}し{上|あ}がりください", "Just swish it through the broth, then eat. (staff)", "", "For shabu-shabu: a few seconds in the broth is enough."],
["hp_aku", "food", 3, "アクをお{取|と}りしますね", "I'll skim off the foam. (staff)", "", "アク = the scum that rises to the top of the pot."],
["hp_veg", "food", 2, "{野菜|やさい}を{追加|ついか}できますか", "Can we add more vegetables?", "", ""],
["hp_dips", "food", 3, "ポン{酢|ず}とごまだれがございます", "There's ponzu and sesame sauce. (staff)", "", "Ponzu = citrus soy sauce. ごまだれ = sesame dip."],
["hp_hot", "food", 2, "お{鍋|なべ}が{熱|あつ}いのでお{気|き}をつけください", "The pot is hot, please be careful. (staff)", "", ""],
["ks_allergy", "food", 3, "{苦手|にがて}なものやアレルギーはございますか", "Any foods you dislike or are allergic to? (staff)", "", "Often asked at booking or when you sit down."],
["ks_shellfish", "food", 2, "{甲殻類|こうかくるい}のアレルギーがあります", "I'm allergic to shellfish.", "", "甲殻類 = crustaceans (shrimp, crab). 貝 = shellfish like clams."],
["ks_raw", "food", 2, "{生|なま}ものが{苦手|にがて}です", "I'm not good with raw food.", "{生|なま}もの{苦手|にがて}なんだ", ""],
["ks_sakizuke", "food", 3, "こちらは{先付|さきづ}けです", "This is the starter. (staff)", "", "先付け = the small opening dish of a kaiseki course."],
["ks_last", "food", 3, "こちらが{最後|さいご}のお{料理|りょうり}になります", "This is the last dish. (staff)", "", ""],
["ks_nextdish", "food", 3, "{次|つぎ}のお{料理|りょうり}をお{持|も}ちしてもよろしいですか", "Shall I bring the next dish? (staff)", "", ""],
["ks_whatfish", "food", 2, "これは{何|なん}という{魚|さかな}ですか", "What fish is this?", "これ{何|なん}の{魚|さかな}？", ""],
["ks_howeat", "food", 2, "どうやって{食|た}べればいいですか", "How should I eat this?", "どうやって{食|た}べるの？", "Chefs are happy to explain: salt or soy, one bite or two."],
["ks_omakase", "food", 2, "おまかせでお{願|ねが}いします", "I'll leave it up to you.", "おまかせで", "Chef's choice. Common at sushi counters."],
["ks_seasonal", "food", 3, "{季節|きせつ}のものが{食|た}べたいです", "I'd like something seasonal.", "", ""],
["ks_thanks", "food", 2, "{本当|ほんとう}に{美味|おい}しかったです。ごちそうさまでした", "It was truly delicious. Thank you for the meal.", "", "Say it to the chef on your way out."],
["ks_taisho", "food", 3, "{大将|たいしょう}、これ{最高|さいこう}ですね", "Chef, this is amazing!", "{大将|たいしょう}、これ{最高|さいこう}！", "大将 = friendly way to address the chef-owner at a counter."],
["tg_seecard", "tcg", 1, "このカードを{見|み}せてもらえますか", "Could I see this card?", "このカード{見|み}せてもらえる？", "Singles in the showcase (ショーケース) are taken out by staff."],
["tg_showcase", "tcg", 1, "ショーケースのこれ、お{願|ねが}いします", "This one in the showcase, please.", "", "Point at it. Many shops number each card."],
["tg_sar", "tcg", 2, "ピカチュウのSARはありますか", "Do you have the Pikachu SAR?", "", "Pokémon rarities: AR, SR, SAR (special art rare), UR. Read as letters: エスエーアール."],
["tg_condition", "tcg", 2, "{状態|じょうたい}はどうですか", "What condition is it in?", "{状態|じょうたい}どう？", ""],
["tg_damage", "tcg", 2, "{傷|きず}ありですか", "Is it damaged?", "", "Price tags say 美品 (near mint), 傷あり / キズ (played) or 状態B."],
["tg_price", "tcg", 1, "このカード、いくらですか", "How much is this card?", "これいくら？", ""],
["tg_cheaper", "tcg", 3, "もう{少|すこ}し{安|やす}くなりますか", "Could it be a little cheaper?", "", "Chain shops don't haggle. Small shops sometimes do for bundles."],
["tg_storage", "tcg", 2, "ストレージを{見|み}てもいいですか", "Can I look through the bulk boxes?", "", "ストレージ = bins of cheap loose cards."],
["tg_english", "tcg", 2, "{英語版|えいごばん}はありますか", "Do you have the English version?", "", "日本語版 = Japanese version."],
["tg_checkcond", "tcg", 3, "{状態|じょうたい}をご{確認|かくにん}されますか", "Would you like to check the condition? (staff)", "", "Staff hand it over in a sleeve. Look, then say 大丈夫です."],
["tg_outofstock", "tcg", 2, "{在庫|ざいこ}{切|ぎ}れです", "It's out of stock. (staff)", "", ""],
["tg_hold", "tcg", 2, "{取|と}り{置|お}きできますか", "Can you hold it for me?", "", "取り置き = reserving an item to pick up later."],
["tg_newbox", "tcg", 2, "{最新弾|さいしんだん}のボックスはありますか", "Do you have boxes of the newest set?", "", "弾 = set/expansion. 最新弾 = newest set."],
["tg_shrink", "tcg", 2, "シュリンク{付|つ}きですか", "Is it shrink-wrapped?", "", "シュリンク付き = factory sealed. シュリンクなし = no wrap."],
["tg_limit", "tcg", 2, "お{一人様|ひとりさま}{一点|いってん}{限|かぎ}りです", "Limit one per person. (staff)", "", "Popular sets have strict limits."],
["tg_loose", "tcg", 2, "パックをバラで{買|か}えますか", "Can I buy single packs?", "", "バラ = loose, separately."],
["tg_lottery", "tcg", 2, "{抽選|ちゅうせん}{販売|はんばい}ですか", "Is it sold by lottery?", "", "Hot sets are often sold by lottery (抽選) instead of first come."],
["tg_enter", "tcg", 3, "{抽選|ちゅうせん}の{申|もう}し{込|こ}みはどこですか", "Where do I enter the lottery?", "", ""],
["tg_restock", "tcg", 2, "{次|つぎ}の{入荷|にゅうか}はいつですか", "When is the next restock?", "", "入荷 = stock arriving."],
["tg_soldout", "tcg", 2, "{完売|かんばい}しました", "It's sold out. (staff)", "", "Also: 売り切れ."],
["tg_retail", "tcg", 2, "{定価|ていか}ですか", "Is that retail price?", "", "定価 = retail. プレ値 = marked-up premium price."],
["tg_id", "tcg", 3, "{当選|とうせん}された{方|かた}は、{身分証|みぶんしょう}をご{提示|ていじ}ください", "Lottery winners, please show ID. (staff)", "", "Bring your passport for lottery sales."],
["tg_opened", "tcg", 2, "{開封済|かいふうず}みですか", "Has it been opened?", "", "未開封 = unopened."],
["tg_taxfree", "tcg", 2, "このボックス、{免税|めんぜい}で{買|か}えますか", "Can I buy this box tax-free?", "", "Usually over ¥5,000 with your passport, at shops that offer it."],
["dt_free", "date", 2, "{今度|こんど}の{週末|しゅうまつ}、{空|あ}いてますか", "Are you free this weekend?", "{今度|こんど}の{週末|しゅうまつ}{空|あ}いてる？", "空いてる = free (time or seats)."],
["dt_meal", "date", 2, "よかったら、{今度|こんど}ご{飯|はん}{行|い}きませんか", "If you'd like, want to get dinner sometime?", "{今度|こんど}ご{飯|はん}{行|い}かない？", "The standard low-pressure ask. 〜ませんか = won't you…?"],
["dt_two", "date", 3, "{二人|ふたり}で{出|で}かけませんか", "Want to go out, just the two of us?", "{二人|ふたり}で{出|で}かけない？", "二人で makes it clearly a date, not a group hangout."],
["dt_where", "date", 1, "どこに{行|い}きたいですか", "Where would you like to go?", "どこ{行|い}きたい？", ""],
["dt_meet", "date", 3, "{駅|えき}の{改札|かいさつ}で{待|ま}ち{合|あ}わせしましょう", "Let's meet at the station ticket gates.", "{改札|かいさつ}で{待|ま}ち{合|あ}わせね", "待ち合わせ = meeting at a set place. Ticket gates are the classic spot."],
["dt_late", "date", 2, "ごめんなさい、{少|すこ}し{遅|おく}れます", "Sorry, I'll be a little late.", "ごめん、ちょっと{遅|おく}れる", "Being late is a big deal; message before the time."],
["dt_fun", "date", 2, "{今日|きょう}はすごく{楽|たの}しかったです", "I had a great time today.", "{今日|きょう}めっちゃ{楽|たの}しかった！", ""],
["dt_again", "date", 2, "また{会|あ}いたいです", "I'd like to see you again.", "また{会|あ}いたいな", ""],
["dt_split", "date", 2, "{割|わ}り{勘|かん}にしましょう", "Let's split the bill.", "{割|わ}り{勘|かん}にしよう", "割り勘 = splitting evenly. Who pays on dates varies; offering is polite."],
["dt_treat", "date", 2, "{今日|きょう}は{私|わたし}がおごります", "Today's on me.", "{今日|きょう}はおごるよ", "おごる = to treat someone."],
["dt_type", "date", 2, "どんな{人|ひと}がタイプですか", "What's your type?", "どんな{人|ひと}がタイプ？", "タイプ = the kind of person you're into."],
["dt_single", "date", 2, "{彼氏|かれし}はいますか", "Do you have a boyfriend?", "{彼氏|かれし}いる？", "彼女 (かのじょ) = girlfriend. People ask this surprisingly directly."],
["dt_confess", "date", 3, "{好|す}きです。{付|つ}き{合|あ}ってください", "I like you. Will you go out with me?", "{好|す}き。{付|つ}き{合|あ}って", "The 告白 (こくはく, confession): dating officially starts after it."],
["dt_months", "date", 3, "{付|つ}き{合|あ}って{三|さん}か{月|げつ}です", "We've been dating for three months.", "{付|つ}き{合|あ}って{三|さん}か{月|げつ}", "Couples often celebrate monthly anniversaries early on."],
["dt_suits", "date", 2, "その{服|ふく}、{似合|にあ}ってますね", "That outfit really suits you.", "その{服|ふく}{似合|にあ}ってるね", "似合う = to suit someone."],
["dt_walk", "date", 3, "{駅|えき}まで{送|おく}りますね", "I'll walk you to the station.", "{駅|えき}まで{送|おく}るよ", "送る = to see someone off or take them somewhere."],
["dt_home", "date", 2, "{着|つ}いたら{連絡|れんらく}してください", "Message me when you get home.", "{着|つ}いたら{連絡|れんらく}してね", ""],
["dt_app", "date", 3, "マッチングアプリで{知|し}り{合|あ}いました", "We met on a dating app.", "マッチングアプリで{知|し}り{合|あ}った", "Dating apps are called マッチングアプリ, often マチアプ."],
["dt_goukon", "date", 3, "{合|ごう}コンに{行|い}ったことがありますか", "Have you ever been to a group blind date?", "{合|ごう}コン{行|い}ったことある？", "合コン = a group dinner where friends bring friends to meet."],
["pp_tall", "desc", 1, "{背|せ}が{高|たか}いですね", "You're tall, aren't you?", "{背|せ}{高|たか}いね", "背が低い (ひくい) = short."],
["pp_glasses", "desc", 2, "{髪|かみ}が{短|みじか}くて、メガネをかけています", "He has short hair and wears glasses.", "", "Glasses: かける. Hat: かぶる. Earrings: つける."],
["pp_kind", "desc", 1, "とても{優|やさ}しい{人|ひと}です", "They're a very kind person.", "めっちゃ{優|やさ}しい", ""],
["pp_funny", "desc", 1, "{面白|おもしろ}い{人|ひと}ですね", "They're funny, aren't they?", "{面白|おもしろ}い{人|ひと}だね", ""],
["pp_age", "desc", 3, "{二十代|にじゅうだい}{後半|こうはん}くらいです", "About late twenties.", "", "〜代 = decade of age: 30代 = in their thirties. 前半 = early, 後半 = late."],
["pp_like", "desc", 3, "お{母|かあ}さんに{似|に}ていますね", "You look like your mother.", "お{母|かあ}さんに{似|に}てるね", "〜に似ている = to resemble."],
["pp_coat", "desc", 2, "{赤|あか}いコートを{着|き}ている{人|ひと}です", "It's the person in the red coat.", "", "着る for the upper body, はく for pants and shoes, かぶる for hats."],
["pp_majime", "desc", 2, "まじめな{人|ひと}です", "They're a serious, hard-working person.", "", "まじめ is praise: diligent and reliable."],
["pp_shy", "desc", 3, "{人見知|ひとみし}りです", "I'm shy around new people.", "{人見知|ひとみし}りなんだ", "A very common way to describe yourself."],
["pp_bright", "desc", 2, "{明|あか}るい{性格|せいかく}です", "They have a cheerful personality.", "", "性格 = personality."],
["pp_stylish", "desc", 1, "おしゃれですね", "You're so stylish.", "おしゃれだね", ""],
["pp_cool", "desc", 1, "かっこいいですね", "He's so cool.", "かっこいい！", "Means good-looking for people, cool for things."],
["pp_cute", "desc", 1, "かわいいですね", "She's so cute.", "かわいい！", "Used for anything from babies to bags."],
["pp_young", "desc", 2, "{若|わか}く{見|み}えますね", "You look young.", "{若|わか}く{見|み}えるね", "A standard compliment. 見える = to look, seem."],
["pp_what", "desc", 1, "どんな{人|ひと}ですか", "What kind of person are they?", "どんな{人|ひと}？", ""],
["pp_figure", "desc", 3, "{細|ほそ}くてスタイルがいいです", "She's slim and has a nice figure.", "", "スタイルがいい = good figure, not fashion. People comment on weight more openly than in the US."],
["pp_smart", "desc", 1, "{頭|あたま}がいいですね", "You're smart.", "{頭|あたま}いいね", ""],
["pp_strict", "desc", 2, "ちょっと{厳|きび}しい{人|ひと}です", "They're a bit strict.", "", ""],
["pp_laidback", "desc", 3, "のんびりした{人|ひと}です", "They're laid-back.", "", "のんびり = relaxed, unhurried."],
["pp_mature", "desc", 3, "{大人|おとな}っぽいですね", "You seem so mature.", "{大人|おとな}っぽいね", "〜っぽい = -ish. 子どもっぽい = childish."],
["po_election", "pol", 2, "{来月|らいげつ}、{選挙|せんきょ}がありますね", "There's an election next month, isn't there?", "", ""],
["po_vote", "pol", 2, "{投票|とうひょう}に{行|い}きましたか", "Did you go and vote?", "{投票|とうひょう}{行|い}った？", ""],
["po_party", "pol", 3, "どの{政党|せいとう}を{支持|しじ}していますか", "Which party do you support?", "", "Quite personal in Japan; many people avoid talking politics."],
["po_pm", "pol", 2, "{総理大臣|そうりだいじん}は{誰|だれ}ですか", "Who is the prime minister?", "", "News often uses 首相 (しゅしょう)."],
["po_nointerest", "pol", 2, "{政治|せいじ}にはあまり{興味|きょうみ}がないです", "I'm not very interested in politics.", "{政治|せいじ}あんまり{興味|きょうみ}ない", "A common, safe way to opt out."],
["po_news", "pol", 1, "ニュースで{見|み}ました", "I saw it on the news.", "ニュースで{見|み}た", ""],
["po_tax", "pol", 3, "また{税金|ぜいきん}が{上|あ}がるそうです", "I hear taxes are going up again.", "また{税金|ぜいきん}{上|あ}がるって", "そうです after a plain verb = 'I heard'."],
["po_approval", "pol", 3, "{内閣|ないかく}{支持率|しじりつ}が{下|さ}がっています", "The cabinet's approval rating is falling. (news)", "", "支持率 = approval rating. It's reported almost weekly."],
["po_ldp", "pol", 3, "{自民党|じみんとう}は{長|なが}く{政権|せいけん}を{担|にな}ってきました", "The LDP has been in power for a long time.", "", "自民党 = Liberal Democratic Party. 政権 = (holding) government."],
["po_trucks", "pol", 2, "{選挙|せんきょ}カーがうるさいですね", "The campaign trucks are so loud.", "{選挙|せんきょ}カーうるさいね", "Candidates drive around repeating their names over loudspeakers."],
["po_turnout", "pol", 3, "{若者|わかもの}の{投票率|とうひょうりつ}が{低|ひく}いです", "Young people's turnout is low.", "", ""],
["po_eighteen", "pol", 3, "{日本|にほん}では{十八歳|じゅうはっさい}から{投票|とうひょう}できます", "In Japan you can vote from 18.", "", "Lowered from 20 in 2016."],
["po_think", "pol", 2, "これについてどう{思|おも}いますか", "What do you think about this?", "これどう{思|おも}う？", ""],
["po_favor", "pol", 2, "{賛成|さんせい}です", "I'm in favor.", "{賛成|さんせい}！", "反対 (はんたい) = against."],
["po_hard", "pol", 2, "{難|むずか}しい{問題|もんだい}ですね", "That's a difficult issue.", "{難|むずか}しいね", "The polite way to avoid taking a side."],
["po_scandal", "pol", 2, "また{政治家|せいじか}のスキャンダルですか", "Another politician scandal?", "また{政治家|せいじか}のスキャンダル？", ""],
["po_prices", "pol", 3, "{物価|ぶっか}{対策|たいさく}が{必要|ひつよう}だと{思|おも}います", "I think we need measures against rising prices.", "", "物価 = cost of living. 対策 = countermeasures."],
["po_diet", "pol", 3, "{国会|こっかい}で{議論|ぎろん}されています", "It's being debated in the Diet. (news)", "", "国会 = the Diet, Japan's parliament."],
["po_governor", "pol", 3, "{知事|ちじ}{選挙|せんきょ}は{誰|だれ}が{勝|か}ちましたか", "Who won the governor's election?", "", "Each prefecture elects a 知事 (governor)."],
["po_speech", "pol", 3, "{駅前|えきまえ}で{演説|えんぜつ}していますね", "Someone's giving a speech outside the station.", "", "Street speeches (街頭演説) at stations are a campaign staple."],
["gv_office", "gov", 2, "{区役所|くやくしょ}はどこですか", "Where is the ward office?", "", "市役所 (しやくしょ) = city hall."],
["gv_movein", "gov", 3, "{転入届|てんにゅうとどけ}を{出|だ}したいです", "I'd like to register my move-in.", "", "Due within 14 days of moving to a new town."],
["gv_juminhyo", "gov", 3, "{住民票|じゅうみんひょう}を{一通|いっつう}お{願|ねが}いします", "One copy of my residence certificate, please.", "", "通 = the counter for documents."],
["gv_card", "gov", 3, "{在留|ざいりゅう}カードを{見|み}せてください", "Please show your residence card. (staff)", "", "Foreign residents must carry it."],
["gv_mynumber", "gov", 2, "マイナンバーカードを{作|つく}りたいです", "I'd like to get a My Number card.", "", "Japan's national ID number card."],
["gv_form", "gov", 3, "この{書類|しょるい}の{書|か}き{方|かた}を{教|おし}えてください", "Could you show me how to fill out this form?", "", "〜方 (かた) = how to 〜."],
["gv_ticket", "gov", 3, "{番号札|ばんごうふだ}をお{取|と}りください", "Please take a number. (staff)", "", ""],
["gv_window", "gov", 3, "{何番|なんばん}の{窓口|まどぐち}ですか", "Which window number?", "", "窓口 = service counter."],
["gv_called", "gov", 3, "{番号|ばんごう}が{呼|よ}ばれるまでお{待|ま}ちください", "Please wait until your number is called. (staff)", "", ""],
["gv_hanko", "gov", 2, "はんこは{必要|ひつよう}ですか", "Do I need a personal seal?", "", "More forms take signatures now, but some still ask for an inked seal."],
["gv_tax", "gov", 3, "{住民税|じゅうみんぜい}はどこで{払|はら}えますか", "Where can I pay resident tax?", "", "Many tax and utility bills can be paid at a konbini."],
["gv_pension", "gov", 3, "{年金|ねんきん}について{聞|き}きたいです", "I'd like to ask about the pension.", "", ""],
["gv_insurance", "gov", 3, "{国民健康保険|こくみんけんこうほけん}に{入|はい}りたいです", "I'd like to join national health insurance.", "", "Often shortened to 国保 (こくほ)."],
["gv_english", "gov", 2, "{英語|えいご}の{書類|しょるい}はありますか", "Do you have the form in English?", "", ""],
["gv_embassy", "gov", 2, "アメリカ{大使館|たいしかん}に{行|い}きたいです", "I want to go to the US embassy.", "", ""],
["gv_visa", "gov", 3, "ビザを{更新|こうしん}したいです", "I'd like to renew my visa.", "", "Done at the regional immigration bureau, 入管 (にゅうかん)."],
["gv_deadline", "gov", 2, "{締|し}め{切|き}りはいつですか", "When's the deadline?", "", ""],
["gv_id", "gov", 3, "{身分証明書|みぶんしょうめいしょ}をお{持|も}ちですか", "Do you have ID? (staff)", "", "Often shortened to 身分証."],
["gv_done", "gov", 3, "お{手続|てつづ}きは{以上|いじょう}です", "That completes the procedure. (staff)", "", "手続き = paperwork, procedure."],
["gv_bring", "gov", 3, "{何|なに}を{持|も}って{行|い}けばいいですか", "What should I bring?", "{何|なに}{持|も}ってけばいい？", ""],
["wt_today", "weather", 1, "{今日|きょう}の{天気|てんき}はどうですか", "What's the weather like today?", "{今日|きょう}の{天気|てんき}どう？", ""],
["wt_forecast", "weather", 3, "{天気予報|てんきよほう}によると、{明日|あした}は{雨|あめ}だそうです", "According to the forecast, it'll rain tomorrow.", "{天気予報|てんきよほう}だと{明日|あした}{雨|あめ}だって", "See the grammar lesson 'I heard: によると / そうです'."],
["wt_umbrella", "weather", 2, "{傘|かさ}を{持|も}って{行|い}ったほうがいいですよ", "You'd better take an umbrella.", "{傘|かさ}{持|も}ってったほうがいいよ", ""],
["wt_typhoon", "weather", 2, "{台風|たいふう}が{来|き}ていますね", "A typhoon is coming.", "{台風|たいふう}{来|き}てるね", "Typhoon season peaks August to October; trains may stop."],
["wt_snow", "weather", 1, "{雪|ゆき}が{降|ふ}っていますね", "It's snowing.", "{雪|ゆき}{降|ふ}ってるね", ""],
["wt_sunny", "weather", 2, "{明日|あした}は{晴|は}れるといいですね", "Hope it's sunny tomorrow.", "{明日|あした}{晴|は}れるといいね", "〜といいですね = I hope 〜."],
["wt_pollen", "weather", 3, "{花粉症|かふんしょう}がひどいです", "My hay fever is terrible.", "{花粉症|かふんしょう}やばい", "Spring cedar pollen; forecasts include pollen levels."],
["wt_heatstroke", "weather", 3, "{熱中症|ねっちゅうしょう}に{気|き}をつけてください", "Watch out for heatstroke.", "{熱中症|ねっちゅうしょう}{気|き}をつけてね", "Summer TV warns about it every day."],
["wt_high", "weather", 3, "{最高気温|さいこうきおん}は{三十五度|さんじゅうごど}だそうです", "I hear the high is 35 degrees.", "", "Celsius. 最低気温 = the low."],
["hs_book", "hair", 2, "カットの{予約|よやく}をしたいです", "I'd like to book a haircut.", "", ""],
["hs_photo", "hair", 2, "この{写真|しゃしん}みたいにしてください", "Please make it like this photo.", "", "Bringing a photo is normal and saves a lot of explaining."],
["hs_cut", "hair", 1, "カットだけお{願|ねが}いします", "Just a cut, please.", "", ""],
["hs_color", "hair", 2, "カラーもお{願|ねが}いします", "Color too, please.", "", ""],
["hs_bangs", "hair", 3, "{前髪|まえがみ}は{眉毛|まゆげ}くらいの{長|なが}さでお{願|ねが}いします", "Bangs at about eyebrow length, please.", "", ""],
["hs_thin", "hair", 3, "{量|りょう}を{減|へ}らしてください", "Please thin it out.", "", "量 = the amount of hair. すく also means to thin out."],
["hs_layer", "hair", 3, "レイヤーを{入|い}れてください", "Please add layers.", "", ""],
["hs_perm", "hair", 2, "パーマをかけたいです", "I'd like a perm.", "", "パーマをかける = to get a perm."],
["hs_tie", "hair", 3, "{結|むす}べる{長|なが}さは{残|のこ}してください", "Leave it long enough to tie up.", "", ""],
["hs_back", "hair", 3, "{後|うし}ろはこんな{感|かん}じです", "This is how the back looks. (hairdresser)", "", "They show you with a hand mirror. Say 大丈夫です or もう少し短く."],
["hs_ok", "hair", 1, "これで{大丈夫|だいじょうぶ}です", "This is fine.", "", ""],
["hs_shorter", "hair", 2, "もう{少|すこ}し{短|みじか}くしてください", "A bit shorter, please.", "", ""],
["hs_shampoo", "hair", 3, "シャンプーはどうされますか", "Would you like a shampoo? (hairdresser)", "", ""],
["hs_wax", "hair", 3, "ワックスをつけてもよろしいですか", "Shall I put some styling wax in? (hairdresser)", "", "No thanks: つけなくて大丈夫です."],
["nl_book", "nail", 2, "ジェルネイルの{予約|よやく}をしたいです", "I'd like to book gel nails.", "", ""],
["nl_off", "nail", 2, "オフもお{願|ねが}いします", "Removal too, please.", "", "オフ = removing the old gel."],
["nl_design", "nail", 2, "このデザインにしたいです", "I'd like this design.", "", "Show a photo; many salons have design books."],
["nl_color", "nail", 2, "{色|いろ}はどれにしますか", "Which color would you like? (nail artist)", "", ""],
["nl_one", "nail", 2, "ワンカラーでお{願|ねが}いします", "One solid color, please.", "", "Also: グラデーション (gradient), フレンチ (French)."],
["nl_length", "nail", 2, "{長|なが}さはこのままでお{願|ねが}いします", "Keep the length as is, please.", "", ""],
["nl_shape", "nail", 3, "{形|かたち}はラウンドにしてください", "A round shape, please.", "", "Also スクエア, オーバル, ポイント (pointed)."],
["nl_short", "nail", 3, "{短|みじか}めに{整|ととの}えてください", "Please file them short.", "", "〜め = on the 〜 side."],
["nl_foot", "nail", 2, "フットネイルもできますか", "Do you do toenails too?", "", ""],
["nl_total", "nail", 2, "{全部|ぜんぶ}でいくらになりますか", "How much will it be altogether?", "", ""],
["nl_hurt", "nail", 1, "ちょっと{痛|いた}いです", "It hurts a little.", "", ""],
["nl_hot", "nail", 1, "{熱|あつ}いです", "It's hot.", "", "Gel lamps can feel hot; staff will pause for you."],
["nl_art", "nail", 3, "アートは{何本|なんぼん}にしますか", "How many nails with art? (nail artist)", "", "Prices often go by the number of art nails. 本 counts fingers here."],
["nl_stones", "nail", 3, "ストーンを{付|つ}けたいです", "I'd like to add rhinestones.", "", ""],
["nl_cuticle", "nail", 3, "{甘皮|あまかわ}ケアもお{願|ねが}いします", "Cuticle care too, please.", "", "甘皮 = cuticle."],
["nl_dry", "nail", 3, "{乾|かわ}くまでどのくらいですか", "How long until it's dry?", "", ""],
["nl_last", "nail", 2, "どのくらい{持|も}ちますか", "How long will it last?", "", "持つ = to last."],
["nl_chip", "nail", 3, "{欠|か}けたら{直|なお}してもらえますか", "If one chips, could you fix it?", "", "Many salons fix chips free within a week or two."],
["nl_love", "nail", 1, "すごくかわいいです！", "It's so cute!", "めっちゃかわいい！", ""],
["nl_again", "nail", 1, "また{来|き}ます", "I'll come again.", "", ""],
["dm_rash", "derm", 3, "{肌|はだ}に{湿疹|しっしん}ができました", "I've got a rash on my skin.", "", ""],
["dm_itchy", "derm", 2, "ここがすごくかゆいです", "It's really itchy here.", "", ""],
["dm_acne", "derm", 2, "ニキビがひどいです", "My acne is bad.", "", "大人ニキビ = adult acne."],
["dm_dry", "derm", 3, "{肌|はだ}がとても{乾燥|かんそう}しています", "My skin is very dry.", "", ""],
["dm_when", "derm", 1, "いつからですか", "Since when? (doctor)", "", ""],
["dm_since", "derm", 2, "{三日前|みっかまえ}からです", "Since three days ago.", "", ""],
["dm_allergy", "derm", 2, "アレルギーはありますか", "Do you have any allergies? (doctor)", "", ""],
["dm_bite", "derm", 2, "{虫|むし}に{刺|さ}されました", "I got bitten by a bug.", "", "刺される = to be stung or bitten."],
["dm_sunburn", "derm", 2, "{日焼|ひや}けがひどいです", "I have a bad sunburn.", "", ""],
["dm_ointment", "derm", 3, "{塗|ぬ}り{薬|ぐすり}を{出|だ}しておきますね", "I'll prescribe an ointment. (doctor)", "", "塗り薬 = medicine you apply. 飲み薬 = medicine you swallow."],
["dm_howoften", "derm", 3, "{一日|いちにち}{何回|なんかい}{塗|ぬ}ればいいですか", "How many times a day should I apply it?", "", ""],
["dm_steroid", "derm", 3, "ステロイドは{入|はい}っていますか", "Does it contain steroids?", "", ""],
["dm_mole", "derm", 3, "このほくろが{気|き}になります", "I'm worried about this mole.", "", "気になる = to bother you, be on your mind."],
["dm_spread", "derm", 2, "{広|ひろ}がっています", "It's spreading.", "", ""],
["dm_sensitive", "derm", 3, "{敏感肌|びんかんはだ}です", "I have sensitive skin.", "", ""],
["dm_inscard", "derm", 3, "{保険証|ほけんしょう}はお{持|も}ちですか", "Do you have your insurance card? (receptionist)", "", "Without Japanese insurance you pay the full cost. Bring your passport."],
["dm_first", "derm", 3, "{初診|しょしん}です", "It's my first visit.", "", "First visits start with a questionnaire, 問診票 (もんしんひょう)."],
["dm_wash", "derm", 3, "{石鹸|せっけん}で{洗|あら}ってもいいですか", "Can I wash it with soap?", "", ""],
["dm_scar", "derm", 3, "{跡|あと}が{残|のこ}りますか", "Will it leave a mark?", "", ""],
["dm_hives", "derm", 3, "じんましんが{出|で}ました", "I broke out in hives.", "", ""],
["dc_walkin", "doctor", 3, "{予約|よやく}なしでも{診|み}てもらえますか", "Can I be seen without an appointment?", "", "診る = to examine (a patient)."],
["dc_temp", "doctor", 2, "{熱|ねつ}が{三十八度|さんじゅうはちど}あります", "I have a 38-degree fever.", "", "Celsius. Clinics take your temperature at the desk."],
["dc_cough", "doctor", 2, "{咳|せき}が{止|と}まりません", "I can't stop coughing.", "", ""],
["dc_throat", "doctor", 1, "{喉|のど}が{痛|いた}いです", "My throat hurts.", "", ""],
["dc_stomach", "doctor", 3, "お{腹|なか}を{壊|こわ}しました", "I have an upset stomach.", "", "Literally 'broke my stomach'."],
["dc_dizzy", "doctor", 2, "めまいがします", "I feel dizzy.", "", ""],
["dc_nausea", "doctor", 2, "{吐|は}き{気|け}がします", "I feel nauseous.", "", ""],
["dc_where", "doctor", 1, "どこが{痛|いた}いですか", "Where does it hurt? (doctor)", "", ""],
["dc_breathe", "doctor", 2, "{大|おお}きく{息|いき}を{吸|す}ってください", "Take a deep breath. (doctor)", "", "吐いて (はいて) = breathe out."],
["dc_mouth", "doctor", 1, "{口|くち}を{開|あ}けてください", "Please open your mouth. (doctor)", "", ""],
["dc_form", "doctor", 3, "{問診票|もんしんひょう}にご{記入|きにゅう}ください", "Please fill in the medical questionnaire. (receptionist)", "", "Ask for an English one: 英語の問診票はありますか."],
["dc_meds", "doctor", 2, "{今|いま}{飲|の}んでいる{薬|くすり}はありますか", "Are you taking any medicine now? (doctor)", "", "Medicine is 'drunk' (飲む) in Japanese."],
["dc_rx", "doctor", 3, "{処方箋|しょほうせん}を{出|だ}しておきますね", "I'll write you a prescription. (doctor)", "", "Take it to a pharmacy (薬局); there's usually one next door."],
["dc_cold", "doctor", 1, "{風邪|かぜ}ですね", "It's a cold. (doctor)", "", ""],
["dc_rest", "doctor", 2, "ゆっくり{休|やす}んでください", "Get plenty of rest. (doctor)", "", ""],
["dc_work", "doctor", 2, "{仕事|しごと}に{行|い}ってもいいですか", "Can I go to work?", "", ""],
["dc_cert", "doctor", 3, "{英語|えいご}の{診断書|しんだんしょ}をもらえますか", "Could I get a medical certificate in English?", "", "Useful for travel insurance claims."],
["dc_cost", "doctor", 3, "{保険|ほけん}がないと、いくらぐらいかかりますか", "About how much is it without insurance?", "", ""],
["dc_howlong", "doctor", 2, "どのくらいで{治|なお}りますか", "How long until I'm better?", "", "治る = to heal, get better."],
["dc_test", "doctor", 3, "{念|ねん}のため{検査|けんさ}しましょう", "Let's run a test, just in case. (doctor)", "", "念のため = just to be safe."],
["ms_course", "massage", 2, "{六十分|ろくじゅっぷん}コースでお{願|ねが}いします", "The 60-minute course, please.", "", ""],
["ms_where", "massage", 3, "どこが{凝|こ}っていますか", "Where are you stiff? (therapist)", "", "凝る = stiff muscles. 肩こり (stiff shoulders) is a national complaint."],
["ms_shoulders", "massage", 3, "{肩|かた}と{首|くび}がすごく{凝|こ}っています", "My shoulders and neck are really stiff.", "", ""],
["ms_back", "massage", 2, "{腰|こし}が{痛|いた}いです", "My lower back hurts.", "", "腰 = lower back. 背中 (せなか) = back."],
["ms_pressure", "massage", 3, "{力加減|ちからかげん}はいかがですか", "How's the pressure? (therapist)", "", ""],
["ms_stronger", "massage", 2, "もう{少|すこ}し{強|つよ}めでお{願|ねが}いします", "A little stronger, please.", "", ""],
["ms_softer", "massage", 2, "もう{少|すこ}し{弱|よわ}めでお{願|ねが}いします", "A little softer, please.", "", ""],
["ms_right", "massage", 1, "ちょうどいいです", "That's just right.", "", ""],
["ms_ouch", "massage", 2, "そこはちょっと{痛|いた}いです", "That spot hurts a bit.", "", ""],
["ms_facedown", "massage", 3, "うつ{伏|ぶ}せになってください", "Please lie face down. (therapist)", "", ""],
["ms_faceup", "massage", 3, "{仰向|あおむ}けになってください", "Please turn onto your back. (therapist)", "", ""],
["ms_change", "massage", 2, "こちらに{着替|きが}えてください", "Please change into these. (therapist)", "", ""],
["ms_oil", "massage", 2, "オイルマッサージはありますか", "Do you do oil massage?", "", ""],
["ms_foot", "massage", 3, "{足|あし}つぼマッサージもできますか", "Do you do reflexology too?", "", "足つぼ = pressure points on the feet."],
["ms_extend", "massage", 3, "{延長|えんちょう}できますか", "Can I extend?", "", ""],
["ms_cold", "massage", 1, "{寒|さむ}くないですか", "Are you cold? (therapist)", "", ""],
["ms_slept", "massage", 2, "{寝|ね}てしまいました", "I fell asleep.", "{寝|ね}ちゃった", "〜てしまう = ended up doing."],
["ms_lighter", "massage", 3, "{体|からだ}が{軽|かる}くなりました", "My body feels so much lighter.", "", "The classic thank-you line after a massage."],
["ms_female", "massage", 3, "{女性|じょせい}のスタッフでお{願|ねが}いできますか", "Could I have a female therapist?", "", "男性 (だんせい) = male."],
["ms_today", "massage", 2, "{今日|きょう}は{空|あ}いていますか", "Do you have openings today?", "", ""],
["gr_bag", "grocery", 3, "レジ{袋|ぶくろ}はご{利用|りよう}ですか", "Do you need a bag? (staff)", "", "Bags cost a few yen. Reply 大丈夫です or お願いします."],
["gr_eggs", "grocery", 1, "{卵|たまご}はどこにありますか", "Where are the eggs?", "", ""],
["gr_sale", "grocery", 1, "これはセールですか", "Is this on sale?", "", ""],
["gr_halfprice", "grocery", 3, "{半額|はんがく}シールは{何時|なんじ}ごろ{貼|は}られますか", "Around what time do the half-price stickers go on?", "", "Supermarkets mark down bentō and sashimi in the evening."],
["gr_self", "grocery", 2, "セルフレジはどこですか", "Where's the self-checkout?", "", ""],
["gr_machine", "grocery", 3, "お{支払|しはら}いはあちらの{機械|きかい}でお{願|ねが}いします", "Please pay at the machine over there. (staff)", "", "Common setup: staff scan, you pay at a machine."],
["gr_today", "grocery", 3, "これは{今日|きょう}{入|はい}ったものですか", "Did this come in today?", "", ""],
["gr_100g", "grocery", 2, "{百|ひゃく}グラムいくらですか", "How much per 100 grams?", "", "Meat and fish are priced per 100 g."],
["gr_cut", "grocery", 2, "{切|き}ってもらえますか", "Could you cut it for me?", "", ""],
["gr_sashimi", "grocery", 3, "お{刺身|さしみ}を{三人前|さんにんまえ}お{願|ねが}いします", "Sashimi for three, please.", "", "人前 = servings."],
["gr_domestic", "grocery", 2, "{国産|こくさん}ですか", "Is it from Japan?", "", "国産 = domestic. It usually costs more."],
["gr_bestby", "grocery", 3, "{賞味期限|しょうみきげん}はいつまでですか", "When's the best-before date?", "", "消費期限 = use-by date (stricter, for fresh food)."],
["gr_sample", "grocery", 2, "{試食|ししょく}してもいいですか", "May I try a sample?", "", ""],
["gr_ice", "grocery", 3, "{保冷剤|ほれいざい}をもらえますか", "Could I get an ice pack?", "", ""],
["gr_ownbag", "grocery", 2, "{袋|ふくろ}は{持|も}っています", "I have my own bag.", "", ""],
["gr_section", "grocery", 2, "{豆腐|とうふ}の{売|う}り{場|ば}はどこですか", "Where's the tofu section?", "", "売り場 = section of a store."],
["gr_season", "grocery", 3, "{今|いま}、{旬|しゅん}の{野菜|やさい}はどれですか", "Which vegetables are in season now?", "", "旬 = peak season."],
["gr_hours", "grocery", 1, "{何時|なんじ}まで{開|あ}いていますか", "What time are you open until?", "", ""],
["gr_bulk", "grocery", 3, "まとめて{買|か}うとお{得|とく}ですよ", "It's cheaper if you buy several. (staff)", "", "お得 = good deal."],
["gr_pointcard", "grocery", 2, "ポイントカードは{持|も}っていません", "I don't have a points card.", "", "Answer to ポイントカードはお持ちですか."],
["dp_depachika", "depato", 2, "デパ{地下|ちか}はどこですか", "Where's the basement food hall?", "", "デパ地下 = the food floor in the basement."],
["dp_menswear", "depato", 3, "{紳士服|しんしふく}は{何階|なんがい}ですか", "What floor is menswear on?", "", "婦人服 (ふじんふく) = womenswear."],
["dp_noshi", "depato", 3, "のしはお{付|つ}けしますか", "Would you like a noshi gift band? (clerk)", "", "のし = a formal paper band on gifts, printed with the occasion."],
["dp_taxfree", "depato", 2, "{免税|めんぜい}カウンターはどこですか", "Where's the tax-free counter?", "", ""],
["dp_stock", "depato", 3, "{在庫|ざいこ}を{確認|かくにん}してもらえますか", "Could you check the stock?", "", ""],
["dp_extrabag", "depato", 3, "{手提|てさ}げ{袋|ぶくろ}をもう{一枚|いちまい}もらえますか", "Could I have one more shopping bag?", "", "Handy for giving gifts separately."],
["dp_cosme", "depato", 2, "{化粧品|けしょうひん}{売|う}り{場|ば}は{何階|なんがい}ですか", "Which floor are cosmetics on?", "", "Usually the first floor (1階)."],
["dp_sample", "depato", 2, "サンプルをもらえますか", "Could I get a sample?", "", ""],
["dp_keeps", "depato", 3, "{日持|ひも}ちするお{菓子|かし}はありますか", "Do you have sweets that keep well?", "", "日持ち = how long food keeps; key for omiyage."],
["dp_ship", "depato", 3, "{配送|はいそう}できますか", "Can you ship it?", "", ""],
["dp_hotel", "depato", 3, "ホテルまで{届|とど}けてもらえますか", "Could you deliver it to my hotel?", "", ""],
["dp_restaurants", "depato", 3, "レストラン{街|がい}は{何階|なんがい}ですか", "Which floor are the restaurants on?", "", "Usually the top floors."],
["dp_fukubukuro", "depato", 3, "{福袋|ふくぶくろ}はいつから{売|う}りますか", "When do the lucky bags go on sale?", "", "Sealed mystery bags sold at New Year."],
["dp_open", "depato", 2, "{開店|かいてん}は{何時|なんじ}ですか", "What time does the store open?", "", "At opening, staff line the aisles and bow."],
["dp_card", "depato", 2, "{海外|かいがい}のカードは{使|つか}えますか", "Can I use a foreign card?", "", ""],
["dp_brand", "depato", 2, "このブランドは{何階|なんがい}にありますか", "Which floor is this brand on?", "", ""],
["dp_box", "depato", 3, "{箱|はこ}に{入|い}れてもらえますか", "Could you put it in a box?", "", ""],
["dp_box2", "depato", 3, "{小分|こわ}けの{袋|ふくろ}をいただけますか", "Could I get small bags to split these up?", "", "小分け = dividing into small portions, for handing out souvenirs."],
["dp_info", "depato", 2, "インフォメーションはどこですか", "Where's the information desk?", "", ""]
];
const TAGS={basics:"Basics",air:"Airport & arrival",konbini:"Convenience store",food:"Restaurant",coffee:"Coffee shops",cafe:"Bars & izakaya",dir:"Directions & taxis",train:"Trains & shinkansen",resv:"Reservations",hotel:"Hotel & ryokan",shop:"Shopping",sight:"Sightseeing",talk:"Small talk",react:"Media reactions",help:"Health, trouble & lost items",sign:"Signs & kanji",tcg:"TCG shops",date:"Dating",desc:"Describing people",pol:"Politics & news",gov:"City office & government",weather:"Weather",hair:"Hair salon",nail:"Nail salon",derm:"Dermatologist",doctor:"Doctor's visit",massage:"Massage",grocery:"Grocery store",depato:"Department store"};
/* phrases said TO you: speaker comes from a trailing "(staff)" etc. in the English, which is then shown as a badge instead */
const WHO={staff:"Staff",clerk:"Shop clerk",announcement:"Announcement","you'll hear this":"Locals",driver:"Driver","taxi driver":"Driver",hairdresser:"Hairdresser","during shampoo":"Hairdresser",officer:"Immigration officer",immigration:"Immigration officer",customs:"Customs officer",pharmacist:"Pharmacist","older people may ask":"Older locals","doctor":"Doctor","nurse":"Nurse","receptionist":"Receptionist","therapist":"Therapist","nail artist":"Nail artist","news":"News"};
const WHOID={lastorder:"Staff",ry_wash:"Staff",ry_towel:"Staff"};
const TB={"coffee": "ホットコーヒーをください", "cf_iced": "アイスコーヒーのMサイズをください", "cf_blend": "ブレンドをひとつお{願|ねが}いします", "cf_oat": "カフェラテをオーツミルクに{変更|へんこう}できますか", "omizu": "お{水|みず}ください", "fd_same": "{同|おな}じものをください", "fukuroiran": "{袋|ふくろ}は{大丈夫|だいじょうぶ}です", "receipt": "レシートは{大丈夫|だいじょうぶ}です", "namabeer": "{生|なま}ビール、{二|ふた}つお{願|ねが}いします", "okawari": "おかわりください"};
const ITEM=Object.fromEntries(D.map(d=>{const m=d[4].match(/\s*\(([^)]+)\)\s*$/),w=m&&WHO[m[1]]||WHOID[d[0]]||"";return[d[0],{id:d[0],tag:d[1],lvl:d[2],jp:d[3],en:m&&WHO[m[1]]?d[4].slice(0,m.index):d[4],cas:d[5],note:d[6],who:w,tb:TB[d[0]]||""}]}));
const HEARICON='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 2.5h12v8.5H7.5L4 14v-3H2z" fill="currentColor"/></svg>';
const whoHTML=it=>it&&it.who?`<span class="heard">${HEARICON}You’ll hear this · ${esc(it.who)}</span>`:"";
const TAGSORT=Object.keys(TAGS).sort((a,b)=>TAGS[a].localeCompare(TAGS[b]));
const ORDER=D.slice().sort((a,b)=>a[2]-b[2]).map(d=>d[0]);

const STATIC_DIALOGUES=[
{title:"At the konbini",lines:[["A","いらっしゃいませ。"],["A","{温|あたた}めますか？","Shall I heat it up?"],["B","はい、お{願|ねが}いします。","Yes, please."],["A","{袋|ふくろ}はご{利用|りよう}ですか？","Do you need a bag?"],["B","{大丈夫|だいじょうぶ}です。","No, I'm fine."],["A","お{支払|しはら}いは？","How will you pay?"],["B","{交通系|こうつうけい}ICで。","With my IC card."]],qs:[{q:"Does the customer want a bag?",o:["Yes","No","Two bags","Didn't say"],a:1},{q:"How does the customer pay?",o:["Cash","Credit card","Transit IC card","Points card"],a:2}]},
{title:"At a ramen shop",lines:[["A","{何名様|なんめいさま}ですか？","How many people?"],["B","{二人|ふたり}です。{英語|えいご}のメニューはありますか？","Two. Is there an English menu?"],["A","はい、こちらです。","Yes, here you are."],["B","おすすめは{何|なん}ですか？","What do you recommend?"],["A","{味噌|みそ}ラーメンが{人気|にんき}です。","Miso ramen is popular."],["B","じゃあ、これにします。{大盛|おおもり}で。","Then I'll have this. Large."]],qs:[{q:"How many people are eating?",o:["One","Two","Three","Four"],a:1},{q:"What size did the customer order?",o:["Small","Regular","Large","Didn't say"],a:2}]}
];
const MEDIA=[
["NHK News Web Easy","https://www3.nhk.or.jp/news/easy/","Reading","Real news rewritten in simple Japanese, with furigana and audio. Read one story a day."],
["Comprehensible Japanese","https://cijapanese.com/","Listening","Videos taught entirely in Japanese with pictures, sorted from complete beginner up. Start at beginner and move up when it feels easy."],
["Nihongo con Teppei","https://nihongoconteppei.com/","Listening","Short everyday podcast episodes in natural spoken Japanese. Great for commutes."],
["Satori Reader","https://www.satorireader.com/","Reading","Graded stories with audio, tap-for-reading and explanations. Some free content, then paid."],
["Tadoku graded readers","https://tadoku.org/japanese/en/","Reading","Free short graded books from level 0, written for extensive reading."],
["Language Reactor","https://www.languagereactor.com/","Media","Browser extension that shows Japanese and English subtitles together on Netflix and YouTube. Save lines you like and add them to your study."]
];

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RB=/\{([^|}]+)\|([^}]+)\}/g;
const ruby=s=>esc(s).replace(RB,'<ruby tabindex="0">$1<rt>$2</rt></ruby>');
const kana=s=>String(s||"").replace(RB,"$2");
const plain=s=>String(s||"").replace(RB,"$1");
const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const norm=s=>toHira(String(s||"")).replace(/[\s、。，．,.!?！？「」…~〜・'\-]/g,"").toLowerCase();
const DAY=864e5;
const ymd=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const endToday=()=>{const d=new Date();d.setHours(23,59,59,999);return +d};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* romaji -> hiragana for typing without a Japanese keyboard */
const RK={a:"あ",i:"い",u:"う",e:"え",o:"お"};
(()=>{const rows={k:"かきくけこ",g:"がぎぐげご",s:"さしすせそ",z:"ざじずぜぞ",t:"たちつてと",d:"だぢづでど",n:"なにぬねの",h:"はひふへほ",b:"ばびぶべぼ",p:"ぱぴぷぺぽ",m:"まみむめも",r:"らりるれろ"};
 for(const c in rows)"aiueo".split("").forEach((v,j)=>RK[c+v]=rows[c][j]);
 Object.assign(RK,{ya:"や",yu:"ゆ",yo:"よ",wa:"わ",wo:"を",shi:"し",chi:"ち",tsu:"つ",fu:"ふ",ji:"じ",fa:"ふぁ",fi:"ふぃ",fe:"ふぇ",fo:"ふぉ",xtsu:"っ",xtu:"っ",ltu:"っ",xa:"ぁ",xi:"ぃ",xu:"ぅ",xe:"ぇ",xo:"ぉ",xya:"ゃ",xyu:"ゅ",xyo:"ょ","-":"ー"});
 const y={ky:"き",gy:"ぎ",sh:"し",sy:"し",j:"じ",jy:"じ",zy:"じ",ch:"ち",ty:"ち",cy:"ち",ny:"に",hy:"ひ",by:"び",py:"ぴ",my:"み",ry:"り",dy:"ぢ"};
 for(const c in y){RK[c+"a"]=y[c]+"ゃ";RK[c+"u"]=y[c]+"ゅ";RK[c+"o"]=y[c]+"ょ"}
 RK.she="しぇ";RK.wi="うぃ";RK.we="うぇ";RK.va="ゔぁ";RK.vi="ゔぃ";RK.vu="ゔ";RK.ve="ゔぇ";RK.vo="ゔぉ";RK.je="じぇ";RK.che="ちぇ";RK.ti="てぃ";RK.di="でぃ";
})();
function romaToKana(s,final){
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

/* ---------- state ---------- */
const KEY="mainichi-jp-v1";
let S={items:{},placed:false,newPerDay:6,romaji:true,rate:0.9,scheme:"matcha",va:"claude:glassy",vb:"claude:rounded",log:{},savedAt:0,theme:null,themeDate:null,kanji:{},kw:{},gDone:[],gDate:null,gToday:null,cDone:[],cLast:null,gScores:{},jScores:{}};
try{const l=JSON.parse(localStorage.getItem(KEY)||"null");if(l&&l.items)S=Object.assign(S,l)}catch(e){}
S.kanji=S.kanji||{};S.kw=S.kw||{};S.gDone=S.gDone||[];S.cDone=S.cDone||[];S.gScores=S.gScores||{};S.jScores=S.jScores||{};S.inp=S.inp||{goal:15,log:{},notes:[],timer:null};S.vKnown=S.vKnown||{};S.vq=S.vq||{};S.kq=S.kq||{};S.kwp=S.kwp||{};S.kwTrace=!!S.kwTrace;S.cq=S.cq||null;S.kqz=S.kqz||null;S.rpw=S.rpw||{};S.rpLog=S.rpLog||[];S.ach=S.ach||{};S.ax=Object.assign({ob:0,owl:0,bird:0,pd:{}},S.ax||{});
let achT=null,db=null,remoteReady=false,saveT=null,sample=null,tts=null;
function save(){
 S.savedAt=Date.now();
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(db&&remoteReady){clearTimeout(saveT);saveT=setTimeout(pushRemote,1500)}
 renderBoard();
 clearTimeout(achT);achT=setTimeout(achCheck,400);
}
async function pushRemote(){
 try{await db.doc("progress/main").set({savedAt:S.savedAt,state:JSON.stringify(S),summary:summary()});$("#sync").textContent="Progress synced to your Claude account · tutor can read it."}
 catch(e){$("#sync").textContent="Couldn't sync just now; progress is still saved in this browser."}
}
const todayLog=()=>S.log[ymd()]||(S.log[ymd()]={r:0,n:0});
function statusOf(id){const s=S.items[id];if(!s)return"new";return s.ivl>=7?"known":"learning"}
function dueIds(){const e=endToday();return Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].due<=e).sort((a,b)=>S.items[a].due-S.items[b].due)}
const themeToday=()=>S.themeDate===ymd()&&TAGS[S.theme]?S.theme:null;
function newIds(){const t=themeToday();if(!t)return[];const c=pChunks(t)[planP(t)]||[];return c.filter(id=>!S.items[id])}
function themeStats(t){const ids=ORDER.filter(id=>ITEM[id].tag===t);return{all:ids.length,started:ids.filter(id=>S.items[id]).length}}
function newLeft(){return Math.max(0,S.newPerDay-todayLog().n)}

function grade(id,g){
 const s=S.items[id]||(S.items[id]={ivl:0,ease:2.5,reps:0,lapses:0,due:0});
 const now=Date.now();
 if(g<=2){
  /* not right yet: relearn now, keep in today's session */
  if(s.ivl>=1){if(g===1){s.lapses++;s.ease=Math.max(1.3,s.ease-.2);s.ivl=Math.max(1,s.ivl*.25)}else s.ease=Math.max(1.3,s.ease-.15)}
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
function preview(id,g){
 if(g<=2)return"again today";
 const s=S.items[id];let v;
 if(!s||(s.ivl<1&&!s.relearn))v=g===3?1:4;
 else if(s.relearn)v=g===3?Math.max(1,s.ivl):Math.max(2,s.ivl*1.5);
 else v=g===3?s.ivl*s.ease:s.ivl*(s.ease+.15)*1.3;
 return v<30?Math.round(v)+(Math.round(v)===1?" day":" days"):Math.round(v/30)+" mo";
}

/* ---------- kanji log: every kanji shown on screen ---------- */
const KJ=/[\u4e00-\u9fff々]/;
function seenK(...strs){
 let ch=false;const day=ymd();
 for(const str of strs){
  if(!str)continue;
  const words=[];String(str).replace(RB,(m,k,r)=>{words.push([k,r]);return""});
  const bare=String(str).replace(RB,"");
  for(const c of bare)if(KJ.test(c))words.push([c,""]);
  for(const [k,r] of words){
   if(!KJ.test(k))continue;
   if(r&&!S.kw[k])S.kw[k]={r,p:plain(str)};
   for(const c of k){if(!KJ.test(c))continue;const e=S.kanji[c]||(S.kanji[c]={f:day,n:0,w:[]});e.n++;if(r&&!e.w.includes(k)&&e.w.length<12)e.w.push(k);ch=true}
  }
 }
 if(ch)save();
}


/* ---------- color schemes: tokens per scheme, light and dark ---------- */
const SCHEMES={
 station:{n:"Station board",L:{bg:"#ffffff",ink:"#14171f",mute:"#5b6170",line:"#e3e5ea",card:"#ffffff",soft:"#f2f4f8",ind:"#1b2f5e",ind2:"#1b2f5e",ver:"#e0402b",sup:"#3d5a99",deep:"#2b2f38",onacc:"#ffffff",ok:"#1d7a46",warn:"#a35b00"},D:{bg:"#0e1320",ink:"#e8ebf2",mute:"#9aa3b5",line:"#262f44",card:"#161d2e",soft:"#1b2438",ind:"#2c4685",ind2:"#8fa6e0",ver:"#ef5a43",sup:"#4d6db3",deep:"#2a3040",onacc:"#ffffff",ok:"#5fd197",warn:"#f0b45a"}},
 torii:{n:"Torii",L:{bg:"#ffffff",ink:"#1b1a19",mute:"#5f5b57",line:"#ebe5e1",card:"#ffffff",soft:"#f7f1ee",ind:"#c8361f",ind2:"#b02f1b",ver:"#1e6b52",sup:"#8c2414",deep:"#2a2826",onacc:"#ffffff",ok:"#1e6b52",warn:"#a35b00"},D:{bg:"#141110",ink:"#f1ebe8",mute:"#a9a09b",line:"#332b28",card:"#1d1816",soft:"#26201d",ind:"#c23d27",ind2:"#ef7a63",ver:"#3fa384",sup:"#9c3220",deep:"#2f2a27",onacc:"#0e1a15",ok:"#4cc39b",warn:"#f0b45a"}},
 matcha:{n:"Matcha & washi",L:{bg:"#f6f3ea",ink:"#23261e",mute:"#60645a",line:"#e2ddcf",card:"#fffdf7",soft:"#eeeadd",ind:"#4f7a3a",ind2:"#3f6a2c",ver:"#a8325a",sup:"#2f5226",deep:"#3a3d33",onacc:"#ffffff",ok:"#3f7f34",warn:"#9a5a00"},D:{bg:"#14160f",ink:"#ecebe2",mute:"#a3a596",line:"#2c3024",card:"#1b1e15",soft:"#23271c",ind:"#4f7d39",ind2:"#8fc172",ver:"#d4628a",sup:"#3e6a31",deep:"#2d3127",onacc:"#1c0b12",ok:"#7fcf6b",warn:"#e8b25c"}},
 sakura:{n:"Sakura & sumi",L:{bg:"#ffffff",ink:"#1d1f24",mute:"#5f626b",line:"#e9e6e8",card:"#ffffff",soft:"#fbf0f3",ind:"#262a33",ind2:"#262a33",ver:"#d64f78",sup:"#5a6070",deep:"#3a3f4b",onacc:"#ffffff",ok:"#1d7a55",warn:"#a35b00"},D:{bg:"#121318",ink:"#eeeef2",mute:"#a0a2ad",line:"#2b2d36",card:"#1a1b22",soft:"#24222b",ind:"#3a3f4d",ind2:"#c3c8d6",ver:"#f27ca0",sup:"#666d80",deep:"#30333e",onacc:"#2a0c16",ok:"#5fd1a3",warn:"#f0b45a"}},
 fuji:{n:"Fuji sky",L:{bg:"#ffffff",ink:"#10263d",mute:"#55657a",line:"#e1e8f0",card:"#ffffff",soft:"#eef5fb",ind:"#2a74b3",ind2:"#1f639c",ver:"#e85a3c",sup:"#1d5a8f",deep:"#1f3550",onacc:"#ffffff",ok:"#18795a",warn:"#a35b00"},D:{bg:"#0c1622",ink:"#e6eef7",mute:"#9badc2",line:"#213245",card:"#12202f",soft:"#182a3c",ind:"#2f7cbd",ind2:"#7db8ea",ver:"#f47a5e",sup:"#2c6aa3",deep:"#22384f",onacc:"#2a0d06",ok:"#5fd1a6",warn:"#f0b45a"}}
};
function applyScheme(){const sc=SCHEMES[S.scheme]||SCHEMES.matcha,r=document.documentElement.style;for(const k in sc.L)r.setProperty("--"+k,`light-dark(${sc.L[k]},${sc.D[k]})`)}
applyScheme();

/* ---------- audio ---------- */
/* Voices: "claude:<name>" or "sys:<voiceURI>". Two voices (A/B) alternate so you hear different speakers. Text keeps its kanji so the voice gets word breaks and pitch right. */
const CV=[["glassy","Claude voice · Glassy"],["rounded","Claude voice · Rounded"],["airy","Claude voice · Airy"],["buttery","Claude voice · Buttery"]];
const MACV={kyoko:"female",otoya:"male","o-ren":"female",hattori:"male"};
const jaVoices=()=>{try{return speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang))}catch(e){return[]}};
const vLabel=v=>{const k=Object.keys(MACV).find(k=>v.name.toLowerCase().startsWith(k));return v.name+(k?" ("+MACV[k]+")":"")+(/enhanced|premium|siri/i.test(v.name)?" ★":"")};
const sayText=t=>String(t||"").replace(/〜/g,"なになに");/* word breaks inside kanji compounds, so Claude voices don't mis-split kana (さつえい きんし, not さつえ いきんし) */
const SPK={"おかいけいおねがいします":"おかいけい おねがいします","すみません、おみずおねがいします":"すみません、おみず おねがいします","しゃしんとっていい？":"しゃしん とっていい？","やすみのひなにしてるの？":"やすみのひ なにしてるの？","しごとなにしてるの？":"しごと なにしてるの？","ぜんぜんだいじょうぶです":"ぜんぜん だいじょうぶです","ぜんぜんだいじょうぶ":"ぜんぜん だいじょうぶ","じょせいせんようしゃ":"じょせい せんようしゃ","税抜 (ぜいぬき) means tax not included.":"税 抜 (ぜいぬき) means tax not included.","なま、ふたつおねがいします":"なま、ふたつ おねがいします","しゅうでんなんじ？":"しゅうでん なんじ？","おとなにまいおねがいします":"おとな にまい おねがいします","さつえいきんし":"さつえい きんし","していせきをいちまいおねがいします":"してい せきをいちまい おねがいします","Unreserved is 自由席 (じゆうせき).":"Unreserved is 自由 席 (じゆうせき).","おおきいにもつをおくばしょはありますか":"おおきい にもつをおく ばしょはありますか","おとこゆはどちらですか":"おとこ ゆはどちらですか","Women's is 女湯 (おんなゆ). Look for 男 and 女 on the curtains; they sometimes swap overnight.":"Women's is 女 湯 (おんなゆ). Look for 男 and 女 on the curtains; they sometimes swap overnight.","あたまいたい":"あたま いたい","いちにちさんかい、しょくごにのんでください":"いちにち さんかい、しょくごにのんでください","りょこうほけんにはいっています":"りょこう ほけんにはいっています","しゅうでんのがした":"しゅうでん のがした","かんこうきゃくがあまりいかないばしょはありますか":"かんこう きゃくがあまりいかないばしょはありますか","きょうあついね":"きょう あついね","にほんごじょうずだね":"にほんご じょうずだね","なっとうたべられる？":"なっとう たべられる？","ごはんおいしいし、みんなやさしいから":"ごはん おいしいし、みんなやさしいから","なにのんでるの？":"なに のんでるの？","おさけつよいね":"おさけ つよいね","どんなおんがくきく？":"どんなおんがく きく？","しごといそがしい？":"しごと いそがしい？","つぎはどこにいくよていですか":"つぎはどこにいく よていですか","きょうたのしかった！":"きょう たのしかった！","りょこうたのしんでね":"りょこう たのしんでね","おさきにしつれいします":"おさきに しつれいします","きょうやすみ？":"きょう やすみ？","きょうこんでるね":"きょう こんでるね","きょうとはじめて？":"きょうと はじめて？","なんにんかぞく？":"なんにん かぞく？","いぬかってる":"いぬ かってる","しゃしんみる？":"しゃしん みる？","こおりすくなめでおねがいします":"こおり すくなめでおねがいします","きんえんせきはありますか":"きんえん せきはありますか","Some old kissaten still allow smoking. 喫煙席 (きつえんせき) = smoking seats.":"Some old kissaten still allow smoking. 喫煙 席 (きつえんせき) = smoking seats.","じかんせいげんはありますか":"じかん せいげんはありますか","そのまえに、ビールをもうふたつおねがいします":"そのまえに、ビールをもうふたつ おねがいします","もうすこしあとでおねがいします":"もうすこし あとで おねがいします","おにくをいちにんまえついかでおねがいします":"おにくをいちにんまえ ついかでおねがいします","ぜんぶおいしかったです":"ぜんぶ おいしかったです","ときたまごにつけておめしあがりください":"とき たまごにつけておめしあがりください","ほんとうにおいしかったです。ごちそうさまでした":"ほんとうに おいしかったです。ごちそうさまでした","もうすこしやすくなりますか":"もうすこし やすくなりますか","ちゅうせんはんばいですか":"ちゅうせん はんばいですか","こんどのしゅうまつあいてる？":"こんどのしゅうまつ あいてる？","よかったら、こんどごはんいきませんか":"よかったら、こんど ごはん いきませんか","こんどごはんいかない？":"こんど ごはん いかない？","ごめんなさい、すこしおくれます":"ごめんなさい、すこし おくれます","そのふくにあってるね":"そのふく にあってるね","ごうコンいったことある？":"ごうコン いったことある？","せたかいね":"せ たかいね","とてもやさしいひとです":"とてもやさしい ひとです","おもしろいひとですね":"おもしろい ひとですね","おもしろいひとだね":"おもしろい ひとだね","にじゅうだいこうはんくらいです":"に じゅうだい こうはんくらいです","あかるいせいかくです":"あかるい せいかくです","わかくみえますね":"わかく みえますね","わかくみえるね":"わかく みえるね","ちょっときびしいひとです":"ちょっときびしい ひとです","そうりだいじんはだれですか":"そうり だいじんはだれですか","またぜいきんあがるって":"またぜいきん あがるって","ないかくしじりつがさがっています":"ないかく しじりつがさがっています","じみんとうはながくせいけんをになってきました":"じみんとうはながく せいけんをになってきました","むずかしいもんだいですね":"むずかしい もんだいですね","ぶっかたいさくがひつようだとおもいます":"ぶっか たいさくがひつようだとおもいます","ちじせんきょはだれがかちましたか":"ちじ せんきょはだれがかちましたか","じゅうみんぜいはどこではらえますか":"じゅうみん ぜいはどこではらえますか","こくみんけんこうほけんにはいりたいです":"こくみん けんこう ほけんにはいりたいです","みぶんしょうめいしょをおもちですか":"みぶん しょうめいしょをおもちですか","なにもってけばいい？":"なに もってけばいい？","てんきよほうによると、あしたはあめだそうです":"てんき よほうによると、あしたはあめだそうです","てんきよほうだとあしたあめだって":"てんき よほうだとあした あめだって","かさもってったほうがいいよ":"かさ もってったほうがいいよ","たいふうきてるね":"たいふう きてるね","ゆきふってるね":"ゆき ふってるね","あしたはれるといいね":"あした はれるといいね","ねっちゅうしょうきをつけてね":"ねっちゅうしょう きをつけてね","さいこうきおんはさんじゅうごどだそうです":"さいこう きおんはさん じゅう ごどだそうです","むすべるながさはのこしてください":"むすべる ながさはのこしてください","They show you with a hand mirror. Say 大丈夫です or もう少し短く.":"They show you with a hand mirror. Say 大丈夫です or もう少し 短く.","もうすこしみじかくしてください":"もうすこし みじかくしてください","いちにちなんかいぬればいいですか":"いちにち なんかい ぬればいいですか","びんかんはだです":"びんかん はだです","ねつがさんじゅうはちどあります":"ねつがさん じゅう はちどあります","おおきくいきをすってください":"おおきく いきをすってください","いまのんでいるくすりはありますか":"いま のんでいるくすりはありますか","ちからかげんはいかがですか":"ちから かげんはいかがですか","もうすこしつよめでおねがいします":"もうすこし つよめでおねがいします","もうすこしよわめでおねがいします":"もうすこし よわめでおねがいします","これはきょうはいったものですか":"これはきょう はいったものですか","おさしみをさんにんまえおねがいします":"おさしみをさんにんまえ おねがいします","しょうみきげんはいつまでですか":"しょうみ きげんはいつまでですか","Before a noun: たかいみせ, but しずかなみせ (な shows up here)":"Before a noun: たかい みせ, but しずかなみせ (な shows up here)","あしたとうきょうにいきます":"あした とうきょうにいきます","あしたきょうとにいきます":"あした きょうとにいきます","きのうかいました":"きのう かいました","もういちどいってもらえますか":"もういちど いってもらえますか","にほんごがすこしわかります":"にほんごがすこし わかります","にほんご＿＿すこしはなせます":"にほんご＿＿すこし はなせます","Before a noun, が can become の: せのたかいひと = a tall person":"Before a noun, が can become の: せのたかい ひと = a tall person","せのたかいひと":"せのたかい ひと","あのせのたかいひとはだれですか":"あのせのたかい ひとはだれですか","せ＿＿たかいひと":"せ＿＿たかい ひと","あしたいく？ — うん、いく":"あした いく？ — うん、いく","きのうなにたべた？":"きのう なに たべた？","しょうしょうおまちください":"しょうしょう おまちください","あしたきょうとにいき＿＿":"あした きょうとにいき＿＿","Drop は, が, を when it's clear: これすき？, ごはんたべた？":"Drop は, が, を when it's clear: これすき？, ごはん たべた？","あしたひま？":"あした ひま？","いまなにしてる？":"いま なにしてる？","ごはんたべた？":"ごはん たべた？","あした、えいがみに＿＿？":"あした、えいが みに＿＿？","ケーキ、ぜんぶたべ＿＿":"ケーキ、ぜんぶ たべ＿＿","たべもののなかで、ラーメンがいちばんすきです":"たべもののなかで、ラーメンがいちばん すきです","このみっつのなかで、＿＿がいちばんやすいですか":"このみっつのなかで、＿＿がいちばん やすいですか","すこしやす＿＿してもらえますか":"すこし やす＿＿してもらえますか","チェックアウトはじゅういちじです＿＿？":"チェックアウトはじゅう いちじです＿＿？","Before: dictionary form + まえに: ねるまえに":"Before: dictionary form + まえに: ねる まえに","ねるまえにはをみがきます":"ねる まえにはをみがきます","ねるまえにほんをよみます":"ねる まえにほんをよみます","にほんごがすこしはなせます":"にほんごがすこし はなせます","かしこまりました。しょうしょうおまちください":"かしこまりました。しょうしょう おまちください","はやくいったほうがいいですよ":"はやく いったほうがいいですよ","こんどのみにいきませんか":"こんど のみにいきませんか","いっしょにばんごはんをたべませんか":"いっしょにばん ごはんをたべませんか","あしたはやくおきなきゃ":"あした はやく おきなきゃ","きのうのみすぎました":"きのう のみすぎました","Cultural note: eating while walking (たべあるき) is frowned on in many places.":"Cultural note: eating while walking (たべ あるき) is frowned on in many places.","Casual: なになにって: あしたあめだって":"Casual: なになにって: あした あめだって","てんきよほうによると、あしたはゆきだそうです":"てんき よほうによると、あしたはゆきだそうです","あのびじゅつかんはきょうやすみだそうです":"あのびじゅつかんはきょう やすみだそうです","Dictionary form + ことにしています: まいあさはしることにしています":"Dictionary form + ことにしています: まいあさ はしることにしています","ねるまえはコーヒーをのまないことにしています":"ねる まえはコーヒーをのまないことにしています","まいばんほんをよむことにしています":"まいばん ほんをよむことにしています","あしたしけんだから、あそぶわけにはいきません":"あした しけんだから、あそぶわけにはいきません","いっしょうけんめいべんきょうしたにもかかわらず、おちてしまった":"いっしょうけんめい べんきょうしたにもかかわらず、おちてしまった","ゆめをじつげんすべく、まいにちどりょくしている":"ゆめをじつげんすべく、まいにち どりょくしている","ごうかくすべく、かれはまいにちべんきょうした":"ごうかくすべく、かれはまいにち べんきょうした","When a train is late, rail companies hand out a ちえんしょうめいしょ (delay certificate) so commuters can show their employer. A train leaving 20 seconds early once made national news with a formal apology.":"When a train is late, rail companies hand out a ちえん しょうめいしょ (delay certificate) so commuters can show their employer. A train leaving 20 seconds early once made national news with a formal apology.","Years of slow growth and falling prices followed, the 'lost decades'. Young people graduating in the 1990s–2000s faced the しゅうしょくひょうがき, the 'employment ice age', which shaped a cautious, saving generation.":"Years of slow growth and falling prices followed, the 'lost decades'. Young people graduating in the 1990s–2000s faced the しゅうしょく ひょうがき, the 'employment ice age', which shaped a cautious, saving generation.","しゅうしょくひょうがき":"しゅうしょく ひょうがき","Fans support their favorite (おし) by buying merch and votes, a practice called おしかつ. Strict image rules, including no-dating clauses, have drawn growing criticism.":"Fans support their favorite (おし) by buying merch and votes, a practice called おし かつ. Strict image rules, including no-dating clauses, have drawn growing criticism.","おしかつ":"おし かつ","Most TV anime is funded by a せいさくいいんかい, a production committee of publishers, toy makers, music labels and TV stations who share costs and profits.":"Most TV anime is funded by a せいさく いいんかい, a production committee of publishers, toy makers, music labels and TV stations who share costs and profits.","せいさくいいんかい":"せいさく いいんかい","おとこゆ":"おとこ ゆ","Seats near the doors marked ゆうせんせき are priority seats for the elderly, pregnant or injured. Wear your backpack on your front in a crowd, and line up at the marked spots on the platform.":"Seats near the doors marked ゆうせん せき are priority seats for the elderly, pregnant or injured. Wear your backpack on your front in a crowd, and line up at the marked spots on the platform.","ゆうせんせき":"ゆうせん せき","Japanese food is built around しゅん: the short season when an ingredient is at its best. Menus change through the year and shops push seasonal limited items (きせつげんてい).":"Japanese food is built around しゅん: the short season when an ingredient is at its best. Menus change through the year and shops push seasonal limited items (きせつ げんてい).","きせつげんてい":"きせつ げんてい","Japan makes hundreds of anime series a year, mostly in 3-month seasons (クール). Many start as manga or light novels and are funded by a committee of companies (せいさくいいんかい).":"Japan makes hundreds of anime series a year, mostly in 3-month seasons (クール). Many start as manga or light novels and are funded by a committee of companies (せいさく いいんかい).","Reader polls decide which series survive, so weak ones get canceled fast. Manga is read right to left, and big bookstores and manga cafés (まんがきっさ) carry thousands of titles.":"Reader polls decide which series survive, so weak ones get canceled fast. Manga is read right to left, and big bookstores and manga cafés (まんが きっさ) carry thousands of titles.","Your favorite character, idol or member is your おし, and supporting them is おしかつ: buying merch, going to events, decorating bags with badges (痛バッグ).":"Your favorite character, idol or member is your おし, and supporting them is おし かつ: buying merch, going to events, decorating bags with badges (痛バッグ).","From about 1467 to 1600, Japan split into warring domains: the せんごくじだい. Castles went up across the country, many rebuilt today as tourist sites.":"From about 1467 to 1600, Japan split into warring domains: the せんごく じだい. Castles went up across the country, many rebuilt today as tourist sites.","せんごくじだい":"せんごく じだい","てんかとういつ":"てんか とういつ","へいあんじだい":"へいあん じだい","Japan has thousands of earthquakes (じしん) a year, most too small to feel. Phones get loud alerts (緊急地震速報) seconds before strong shaking.":"Japan has thousands of earthquakes (じしん) a year, most too small to feel. Phones get loud alerts (緊急 地震 速報) seconds before strong shaking.","Japan answers small space with clever design: futons fold away, capsule hotels stack beds, and tiny houses (きょうしょうじゅうたく) squeeze onto odd plots. Meanwhile the countryside has the opposite problem: about 9 million empty homes (あきや) as people move to cities.":"Japan answers small space with clever design: futons fold away, capsule hotels stack beds, and tiny houses (きょうしょう じゅうたく) squeeze onto odd plots. Meanwhile the countryside has the opposite problem: about 9 million empty homes (あきや) as people move to cities.","About 3% of Japan's population are foreign residents, a record and rising fast as workers arrive to fill labor shortages. Tourism has boomed too, to over 36 million visitors in 2024, and complaints about crowds (かんこうこうがい, overtourism) are common news.":"About 3% of Japan's population are foreign residents, a record and rising fast as workers arrive to fill labor shortages. Tourism has boomed too, to over 36 million visitors in 2024, and complaints about crowds (かんこう こうがい, overtourism) are common news.","かんこうきゃく":"かんこう きゃく","The せんぎょうしゅふ, a full-time housewife, was the postwar ideal: the husband earned and handed over his pay, and the wife ran the house and finances and gave him an allowance (こづかい). Tax and pension rules still reward a spouse who earns below certain limits, nicknamed 'income walls' (年収の壁).":"The せんぎょう しゅふ, a full-time housewife, was the postwar ideal: the husband earned and handed over his pay, and the wife ran the house and finances and gave him an allowance (こづかい). Tax and pension rules still reward a spouse who earns below certain limits, nicknamed 'income walls' (年収の壁).","せんぎょうしゅふ":"せんぎょう しゅふ","The サラリーマン (salaryman) is the office worker in a dark suit, the symbol of postwar Japan's growth. The classic deal: join a big company straight from university in a single hiring season (新卒一括採用), stay for life (しゅうしんこよう), and rise by seniority (ねんこうじょれつ).":"The サラリーマン (salaryman) is the office worker in a dark suit, the symbol of postwar Japan's growth. The classic deal: join a big company straight from university in a single hiring season (新卒 一括 採用), stay for life (しゅうしん こよう), and rise by seniority (ねんこうじょれつ).","しゅうしんこよう":"しゅうしん こよう","在宅勤務が 広がり、通勤時間が なくなった ことを 喜ぶ 人は 多い。一方で、仕事と 私生活の 境目が あいまいに なり、かえって 長く 働いて しまう という 声も ある。":"在宅 勤務が 広がり、通勤 時間が なくなった ことを 喜ぶ 人は 多い。一方で、仕事と 私生活の 境目が あいまいに なり、かえって 長く 働いて しまう という 声も ある。","筆者に よると、在宅勤務の 問題点は 何か。":"筆者に よると、在宅 勤務の 問題点は 何か。","この 本は [[三百円]]です。":"この 本は [[三 百円]]です。","三百 is さんびゃく: 3 × 100 changes ひゃく to びゃく.":"三 百 is さんびゃく: 3 × 100 changes ひゃく to びゃく."};
const kanaT=t=>{const k=kana(t);return SPK[k]||k},kanjiT=t=>plain(t);
let vTurn=0,refillV=()=>{};
function sysSpeak(t,vid,pitch){return new Promise(res=>{try{const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";u.rate=S.rate;const vs=jaVoices();const v=vs.find(x=>x.voiceURI===vid)||vs[0];if(v)u.voice=v;if(pitch)u.pitch=pitch;u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(e){res()}})}
async function speakWith(vid,t){
 if(vid.startsWith("claude:")&&tts){try{await tts.speak(kanaT(t),{language:"ja",rate:S.rate,voice:vid.slice(7)});return}catch(e){}}
 try{speechSynthesis.cancel()}catch(e){}
 await sysSpeak(kanjiT(t),vid.startsWith("sys:")?vid.slice(4):"");
}
async function say(text){const vid=(vTurn++%2)?S.vb:S.va;await speakWith(vid,sayText(text))}

/* ---------- board ---------- */
function streak(){let n=0;const d=new Date();if(!S.log[ymd(d)])d.setDate(d.getDate()-1);while(S.log[ymd(d)]&&S.log[ymd(d)].r>0){n++;d.setDate(d.getDate()-1)}return n}
function renderBoard(){
 const y=new Date();y.setDate(y.getDate()-1);const yl=S.log[ymd(y)];
 $("#yday").textContent=(yl?yl.r:0)+" reviews";
 const t1=endToday()+DAY;$("#tmr").textContent=Object.values(S.items).filter(s=>s.due>endToday()&&s.due<=t1).length+" due";
 $("#streak").textContent="Streak "+streak()+(streak()===1?" day":" days");
 try{const r=achRank();$("#rankt").textContent=r.cur[1]+" · "+r.pts}catch(e){}
 $("#known").textContent=Object.keys(S.items).filter(id=>isPhrase(id)&&statusOf(id)==="known").length+" of "+D.length+" phrases known";
}

/* ---------- today / session ---------- */
let Q=[],qTotal=0,phase="home",listenDone=false;
const T=$("#v-today");
const STEPIC={review:"repeat",new:"circle-plus",grammar:"book-open-text",listen:"headphones",media:"tv",culture:"landmark"};
function steps(cur){
 const lg=todayLog(),due=dueIds().length;
 const st=[["review","Review",due?due+" due":"All done",!due&&lg.r>0],(()=>{const t=themeToday();if(!t)return["new","New phrases","Pick a theme",false];const i=planP(t),k="p:"+t+":"+i,dn=loggedToday(k);return["new","New phrases",TAGS[t]+" "+(i+1)+(dn?"":pDone(t,i)?" · review":" · "+newIds().length+" new"),dn]})(),["grammar","Grammar",grammarToday()?plain(grammarToday().title).split(":")[0]+(grammarIsReview()?" · review":""):"All learned",grammarDoneToday()],["listen","Listen","Short dialogue",listenDone],["media","Real Japanese",inpTot()+" / "+S.inp.goal+" min",inpTot()>=S.inp.goal]];
 const cu=cultureToday();
 if(cu){const dn=loggedToday("c:"+cu.id);st.push(["culture","+ Culture",cu.title+(!dn&&S.cDone.includes(cu.id)?" · review":""),dn])}
 if(st.every(s=>s[3])&&!S.ax.pd[ymd()]){S.ax.pd[ymd()]=1;save()}
 const tagN=cur===""?"button":"div";
 return '<div class="steps">'+st.map(s=>`<${tagN} ${tagN==="button"?`type="button" data-step="${s[0]}"`:""} class="step ${s[3]?"done":""} ${cur===s[0]?"now":""}"><b>${STEPIC[s[0]]?`<i class="ic i-${STEPIC[s[0]]}"></i>`:""}${s[1].replace(/^\+ /,"")}</b>${s[2]}</${tagN}>`).join("")+"</div>"+(cur===""?'<p class="mute small" style="margin:-8px 0 14px">Tap any step to do it, in any order.</p>':'<div class="row" style="margin:-8px 0 12px"><button type="button" data-home class="small"><i class="ic i-arrow-left"></i>All steps</button><span class="mute small">Your answers so far are saved.</span></div>');
}
function home(){
 phase="home";
 if(!S.placed){T.innerHTML=`<h2>Welcome back to Japanese</h2><p>Start with a scored placement test (about 10 minutes): 24 phrases, from basic to harder. You type each one in Japanese and Claude grades it. Phrases you get right go to light review; the rest become your new material, most useful first.</p><div class="row"><button class="pri" id="go-place">Start placement test</button><button id="skip-place">Skip, start from zero</button></div>`;
  $("#go-place").onclick=startPlacement;$("#skip-place").onclick=()=>{S.placed=true;save();home()};return}
 const due=dueIds().length,nl=newIds().length,th=themeToday();
 const fails=dueIds().filter(id=>S.items[id].relearn).length;
 T.innerHTML=`<h2>${due+nl?"Today's session":th?"Done for today. お疲れ様でした！":"Pick today's theme"}</h2>${steps("")}${ringHTML()}
 <p class="small" style="margin:0 0 6px"><b>Today's theme</b> <span class="mute">· new phrases come from here; reviews mix every theme</span></p>
 <div class="themes">${TAGSORT.map(t=>{const st=themeStats(t);return `<button data-th="${t}" aria-pressed="${t===th}" ${st.started>=st.all?'class="full"':''}>${TAGS[t]}<small>${st.started}/${st.all} started</small></button>`}).join("")}</div>
 ${th&&!nl&&!loggedToday("p:"+th+":"+planP(th))?`<p class="note">You already did ${esc(TAGS[th])} ${planP(th)+1}, so today it's a review. Tap New phrases to review it, or pick any lesson in the Lessons tab.</p>`:""}
 ${fails?`<p class="note"><b>${fails} missed phrase${fails>1?"s":""}</b> waiting. Each stays in your session until you get it right.</p>`:""}
 <div class="row"><button class="pri" id="go" ${due+nl?"":"disabled"}>Start all: ${due} reviews${th?" + "+nl+" new":""}</button>${grammarToday()&&!grammarDoneToday()?`<button id="go-gram">${grammarIsReview()?"Grammar review":"Grammar"}: ${ruby(grammarToday().title.split(":")[0])}</button>`:""}${cultureDue()?`<button id="go-cult">Culture: ${esc(cultureDue().title)}</button>`:""}<button id="go-listen">Listening dialogue</button><button id="go-media">Real media picks</button><button id="go-lessons"><i class="ic i-graduation-cap"></i>All lessons</button></div>
 ${achStrip()}
 ${th?"":'<p class="mute small">Pick a theme to add new phrases. You can start your reviews without one.</p>'}`;
 T.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{S.theme=b.dataset.th;S.themeDate=ymd();save();home()});
 T.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{const k=b.dataset.step;
  if(k==="review"){if(due||orderPlaces().length||buildKeys().length)startSession("rev");else stepNote("No reviews due right now. Come back later, or learn new phrases.")}
  else if(k==="new"){if(!th)stepNote("Pick a theme below first, then tap New phrases.");else startPhraseLesson(th,planP(th))}
  else if(k==="grammar"){if(grammarToday())startGrammar();else show("library")}
  else if(k==="listen")startListen();
  else if(k==="media")show("media");
  else if(k==="culture"){const cu=cultureToday();if(cu)startCulture(cu)}});
 function stepNote(m){let n=$("#stepnote");if(!n){n=document.createElement("p");n.id="stepnote";n.className="note";T.querySelector(".steps").after(n)}n.textContent=m}
 $("#ring").onclick=()=>show("media");$("#go").onclick=()=>startSession();if($("#go-gram"))$("#go-gram").onclick=startGrammar;if($("#go-cult"))$("#go-cult").onclick=()=>startCulture(cultureDue());$("#go-listen").onclick=startListen;$("#go-media").onclick=()=>show("media");$("#go-lessons").onclick=()=>show("library");
}
function startSession(mode){
 if(typeof mode!=="string")mode="";curLesson=null;
 Q=mode==="new"?[]:dueIds().map(id=>({id,kind:"rev"}));
 const n=mode==="rev"?[]:newIds();
 if(n.length&&themeToday())curLesson="p:"+themeToday()+":"+planP(themeToday());
 n.forEach((id,i)=>{Q.splice(Math.min(Q.length,(i+1)*4),0,{id,kind:"intro"})});
 const op=mode==="new"?[]:[...orderPlaces().map(pk=>({pk})),...buildKeys().map(bk=>({bk}))].sort(()=>Math.random()-.5).slice(0,2);
 op.forEach(({pk,bk})=>{const c=pk?obCompose(pk,obRandom(pk)):blCompose(bk,blRandom(bk));if(c)Q.splice(Math.floor(Math.random()*(Q.length+1)),0,{kind:"order",o:pk?{pk,...c}:{bk,...c}})});
 qTotal=Q.length;next();
}
function modeFor(id){const it=ITEM[id],s=S.items[id];if(it.mcq)return"mc";if(it.tag==="sign")return"read";if(it.tag==="grammar")return"speak";return(s&&s.reps%2===1)?"listen":"speak"}
function head(kind,label){const done=qTotal-Q.length;return `${steps(kind==="intro"?"new":"review")}<div class="bar" aria-hidden="true"><i style="width:${qTotal?Math.round(done/qTotal*100):0}%"></i></div><div class="card"><div class="ctop ${kind}"><span>${label}</span><span>${Q.length+1} left</span></div><div class="cbody" id="cb">`}
function next(){
 phase="session";
 if(!Q.length){if(curLesson){logLesson(curLesson);curLesson=null}home();T.insertAdjacentHTML("afterbegin",`<p class="note"><b>Session complete.</b> Next: ${grammarToday()&&!grammarDoneToday()?"today's grammar, then ":""}the listening dialogue${cultureDue()?", a culture mini lesson":""} and 10 minutes of real Japanese.</p>`);return}
 const q=Q.shift(),it=ITEM[q.id];
 if(q.kind==="order")return orderCard(q.o);
 if(q.kind==="intro")return intro(it);
 const m=modeFor(it.id);
 if(m==="mc")return mcReview(it);
 if(m==="listen"){
  T.innerHTML=head("listen","Listen · what does it mean?")+`${whoHTML(it)?`<p style="margin:0 0 10px">${whoHTML(it)}</p>`:""}<button class="play" id="pl" aria-label="Play audio"><i class="ic i-play"></i></button><p class="mute">Listen, say the meaning to yourself, then check.</p><div id="rev"></div><div class="row" id="act"><button class="pri" id="show">Show answer</button></div></div></div>`;
  $("#pl").onclick=()=>say(it.jp);say(it.jp);$("#show").onclick=()=>reveal(it,null);
 }else if(m==="read"){
  T.innerHTML=head("read","Read · type the reading")+`<div class="jp huge">${esc(plain(it.jp))}</div>${ansBox()}<div id="rev"></div></div></div>`;
  bindAns(it,"read");seenK(it.jp);
 }else{
  T.innerHTML=head("speak","Say it in Japanese")+`<span class="tag">${esc(tagLabel(it))}</span>${whoHTML(it)}<p class="prompt">${ruby(it.en)}</p><p class="mute small">Say it out loud, then type it. Polite form first.</p>${ansBox()}<div id="rev"></div></div></div>`;
  bindAns(it,"speak");
 }
}
function ansBox(){return `<form class="ans" id="af"><input type="text" id="ai" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" placeholder="${S.romaji?"type romaji or Japanese":"日本語で"}">${S.romaji?'<button type="button" class="kk" id="kk" aria-pressed="false" title="Switch hiragana / katakana (or hold Shift for katakana)">あ</button>':""}<button class="pri">Check</button></form><div class="row"><button id="idk">I don't know</button>${S.romaji?'<span class="mute small">あ/ア switches to katakana · or hold Shift while typing</span>':""}</div>`}
async function judge(it,mode,typed,busy){
 const a=norm(typed);
 if(it.conj){const ok=[kana(it.jp),plain(it.jp)].map(norm).includes(a);return {v:ok?"correct":"wrong",fb:ok?"Correct.":"Answer: "+plain(it.jp),you:typed}}
 if(mode==="read"){const ok=a===norm(kana(it.jp));return {v:ok?"correct":"wrong",fb:ok?"Correct reading.":"Reading: "+kana(it.jp),you:typed}}
 const acc=[kana(it.jp),plain(it.jp),...(it.tb?[kana(it.tb),plain(it.tb)]:[]),...String(it.cas).split("/").flatMap(c=>[kana(c),plain(c)])].map(norm).filter(Boolean);
 if(acc.includes(a))return {v:"correct",fb:"Exactly right.",you:typed};
 if(sample){
  if(busy)busy();
  try{
   const r=await sample.json(`You are a friendly Japanese teacher. A learner (polite-first, travel and media focus) was asked to say this in Japanese: "${plain(it.en)}".${it.ord?` It is an order at a ${it.ord}: every requested option must be included (any order, any natural phrasing such as で/にして/抜き/なし). A missing or wrong option makes it "close" at most.`:""}${it.bld?` It is a request (${it.bld}): every part of the model answer must be included (any order, any natural phrasing). A missing or wrong part makes it "close" at most.`:""}${it.gp?` This drills the grammar point "${it.gp}": they must use it; if they do not, the verdict is "close" at most.`:""} Model answer: "${plain(it.jp)}" (casual: "${plain(it.cas)||"none"}"${it.tb?`; textbook form "${plain(it.tb)}" is also correct, but mention the more natural way`:""}). The learner typed: "${typed}". Judge whether a Japanese person would understand it as meaning the same thing and whether it is natural. Accept other natural phrasings and the casual form. Ignore missing punctuation and kana vs kanji. Reply with JSON only: {"verdict":"correct"|"close"|"wrong","feedback":"one or two short sentences in English: what is good, the main fix if any","natural":"the most natural Japanese version of what they meant"}`,{modelTier:"quick"});
   return {v:["correct","close","wrong"].includes(r.verdict)?r.verdict:"close",fb:r.feedback,nat:r.natural,you:typed};
  }catch(err){}
 }
 return null;
}
const toKata=s=>s.replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
let kataMode=false;
function convert(v,final){
 /* lowercase runs follow the あ/ア toggle; UPPERCASE (Shift) runs become katakana */
 return v.replace(/[A-Z][A-Z'\-]*|[a-z'\-]+/g,run=>{const upper=/[A-Z]/.test(run[0]);const k=romaToKana(run,final);return(upper||kataMode)?toKata(k):k});
}
function romajiInput(inp){
 kataMode=false;
 inp.addEventListener("compositionend",()=>{inp.dataset.ce=Date.now()});
 inp.addEventListener("input",e=>{if(e.isComposing||!S.romaji)return;if(/[a-z]/i.test(inp.value))inp.value=convert(inp.value,false)});
 const kk=$("#kk");if(kk)kk.onclick=()=>{kataMode=!kataMode;kk.textContent=kataMode?"ア":"あ";kk.setAttribute("aria-pressed",kataMode);inp.focus()};
 kanjiAssist(inp);
}
/* ---------- kanji autofill: the kana you just typed -> kanji choices ----------
   dictionary: IPADIC (dict/<hex of first kana>.json, loaded when first needed), app words ranked first.
   Live bar under the box; Tab takes the first choice; Space or 漢 shows every choice. */
const KD={},KDP={};
const kdFile=ch=>ch.codePointAt(0).toString(16);
function kdLoad(ch){const f=kdFile(ch);if(KD[f])return Promise.resolve(KD[f]);return KDP[f]||(KDP[f]=fetch("dict/"+f+".json").then(r=>r.ok?r.json():{}).catch(()=>({})).then(d=>{KD[f]=d;return d}))}
const kdGet=k=>{const d=KD[kdFile(k)];return d&&d[k]};
/* endings typed after a verb/adjective stem: ます forms, た/て forms, ない, たい, adjective endings */
const KEND=/^(ます|ました|ません|ませんでした|ましょう|ますか|たい|たいです|たかった|た|て|ている|ています|てる|てください|る|ない|ないです|なかった|れる|られる|ば|よう|ろ|い|いです|く|くて|くない|かった|かったです|さ|そう|だ|で|です|でした)$/;
/* する after a noun: 予約します, 勉強して */
const KSURU=/^(します|しました|しません|しましょう|したい|したいです|して|している|しています|してください|した|する|しない|できます|できますか)$/;
function kdCands(run,all){
 const out=[],seen=new Set(),add=(w,len,rd)=>{const key=len+"|"+w;if(!seen.has(key)){seen.add(key);out.push({w,len,rd})}};
 for(let i=0;i<run.length;i++){
  const sub=run.slice(i);if(!all&&sub.length<2)continue;
  (kdGet(sub)||[]).forEach(w=>{if(w[0]!=="~")add(w,sub.length,sub)});
  /* conjugated: dictionary stem + the kana you typed after it (たべます → 食べます) */
  for(let j=sub.length-1;j>=1;j--){const pre=sub.slice(0,j),rest=sub.slice(j);if(!KEND.test(rest)&&!KSURU.test(rest))continue;(kdGet(pre)||[]).filter(w=>w[0]==="~"||(KSURU.test(rest)&&w.length>=2&&KJW.test(w[w.length-1]))).slice(0,all?6:3).forEach(w=>add(w.replace(/^~/,"")+rest,sub.length,sub))}
 }
 return out.slice(0,all?40:5);
}
function kanjiAssist(inp){
 if(S.kaf===false||inp.dataset.kaf)return;inp.dataset.kaf=1;
 const bar=document.createElement("div");bar.className="kbar";bar.setAttribute("aria-label","Kanji choices");
 (inp.form||inp).after(bar);
 let all=false,cands=[],run="";
 const tail=()=>{const pos=inp.selectionStart??inp.value.length,m=inp.value.slice(0,pos).match(/[ぁ-ゖー]{1,12}$/);return {pos,run:m?m[0]:""}};
 const draw=()=>{
  bar.innerHTML=`<button type="button" class="kbtn" data-kall aria-label="Show all kanji choices" title="Show all kanji choices (Space)">漢</button>`+
   (cands.length?cands.map((c,i)=>`<button type="button" data-kc2="${i}" title="${esc(c.rd)}"><span lang="ja">${esc(c.w)}</span>${i===0?'<small>Tab</small>':""}</button>`).join(""):`<span class="small mute">${run?(all?"No kanji for “"+esc(run)+"”":""):"Type in kana; kanji choices show here."}</span>`);
 };
 const update=async()=>{
  const t=tail();run=t.run;if(!run){cands=[];all=false;return draw()}
  await Promise.all([...new Set(run)].map(kdLoad));
  if(tail().run!==run)return;
  cands=kdCands(run,all);draw();
 };
 const pick=i=>{const c=cands[i];if(!c)return;const t=tail();const st=t.pos-c.len;
  inp.value=inp.value.slice(0,st)+c.w+inp.value.slice(t.pos);const np=st+c.w.length;inp.setSelectionRange(np,np);inp.focus();seenK(c.w);all=false;update()};
 inp.addEventListener("input",e=>{if(e.isComposing)return;all=false;update()});
 inp.addEventListener("keyup",e=>{if(/^Arrow|Home|End/.test(e.key))update()});
 inp.addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;
  if(e.key==="Tab"&&!e.shiftKey&&cands.length){e.preventDefault();pick(0)}
  else if(e.key===" "&&run){e.preventDefault();all=true;update()}
  else if(e.key==="Escape"&&all){all=false;update()}});
 bar.addEventListener("mousedown",e=>e.preventDefault());
 bar.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.kall!=null){all=!all;update();inp.focus()}else pick(+b.dataset.kc2)};
 draw();
}
/* Safari submits the form on the Enter that confirms a kanji choice; ignore that one */
const justComposed=inp=>Date.now()-(+inp.dataset.ce||0)<150;
function bindAns(it,mode){
 const inp=$("#ai");inp.focus();romajiInput(inp);
 $("#idk").onclick=()=>reveal(it,{v:"wrong",fb:"No problem. Read it, hear it, and say it out loud twice."});
 $("#af").onsubmit=async e=>{e.preventDefault();
  if(justComposed(inp))return;
  if(S.romaji)inp.value=convert(inp.value,true);
  if(!norm(inp.value))return;
  $("#af").querySelector("button").disabled=true;$("#idk").disabled=true;
  const r=await judge(it,mode,inp.value,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
  reveal(it,r||{v:"close",fb:"Compare with the model answer and grade yourself honestly.",you:inp.value});
 };
}
function reveal(it,res){
 const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();const act=$("#act");if(act)act.remove();
 const sug=res?{correct:3,close:2,wrong:1}[res.v]:0;
 $("#rev").innerHTML=(res?`<div class="verdict ${res.v}"><b>${{correct:"Correct",close:"Close",wrong:"Not yet"}[res.v]}</b>${res.you?'You typed: '+esc(res.you)+'<br>':''}${esc(res.fb||"")}${res.nat?'<br>Natural: '+esc(res.nat):''}</div>`:"")+
 `<div class="jp" id="rj" style="margin-top:12px">${ruby(it.jp)}</div><div class="row" style="margin-top:4px"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button id="ra">Show readings</button></div><p class="en">${ruby(it.en)}</p>${whoHTML(it)}${it.cas?`<div class="cas"><span class="lab">Casual</span>${ruby(it.cas)}</div>`:""}${it.tb?`<div class="cas tb"><span class="lab">Textbook</span>${ruby(it.tb)} <span class="mute" style="font-size:13px">· correct but stiffer</span></div>`:""}${obBtn(it)}${it.note?`<div class="note">${ruby(it.note)}</div>`:""}${wbHTML(it.id)}${kanjiRow(it.jp)}
 ${res&&res.v==="wrong"?`<p class="small mute" style="margin-top:14px">Say it out loud twice. It comes back later in this session until you get it right.</p><div class="grades" style="grid-template-columns:1fr"><button class="pri" data-g="1">Got it, show me again later</button></div>`:
 `<div class="grades" ${res&&res.v==="close"?'style="grid-template-columns:repeat(2,minmax(0,1fr))"':""}>${(res&&res.v==="close"?[[1,"Again"],[2,"Hard"]]:[[1,"Again"],[2,"Hard"],[3,"Good"],[4,"Easy"]]).map(([g,l])=>`<button data-g="${g}" class="${g===sug?"sug":""}">${l}<small>${preview(it.id,g)}</small></button>`).join("")}</div>${res&&res.v==="close"?'<p class="small mute">Close isn’t right yet, so it comes back this session.</p>':""}`}`;
 seenK(it.jp,it.cas);
 $("#rp").onclick=()=>say(it.jp);$("#ra").onclick=()=>$("#rj").classList.toggle("allr");
 if(modeFor(it.id)!=="listen")say(it.jp);
 T.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const g=+b.dataset.g;grade(it.id,g);if(g<=2)Q.splice(Math.min(Q.length,3+Math.floor(Math.random()*3)),0,{id:it.id,kind:"rev"});next()});
}
function intro(it){
 T.innerHTML=head("new","New phrase")+`<span class="tag">${esc(TAGS[it.tag])}</span>${whoHTML(it)}<div class="jp" id="rj">${ruby(it.jp)}</div><div class="row" style="margin-top:4px"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button id="ra">Show readings</button></div><p class="en">${esc(it.en)}</p>${it.cas?`<div class="cas"><span class="lab">Casual</span>${ruby(it.cas)}</div>`:""}${it.tb?`<div class="cas tb"><span class="lab">Textbook</span>${ruby(it.tb)} <span class="mute" style="font-size:13px">· correct but stiffer</span></div>`:""}${obBtn(it)}${it.note?`<div class="note">${esc(it.note)}</div>`:""}${wbHTML(it.id)}${kanjiRow(it.jp)}<p class="mute small">Hear it, repeat it out loud twice (shadowing), then test yourself right away.</p><div class="row"><button class="pri" id="ok">Got it, test me</button><button id="knew">I already know this</button></div></div></div>`;
 $("#rp").onclick=()=>say(it.jp);$("#ra").onclick=()=>$("#rj").classList.toggle("allr");say(it.jp);seenK(it.jp,it.cas);
 $("#ok").onclick=()=>{S.items[it.id]={ivl:0,ease:2.5,reps:0,lapses:0,due:Date.now()};todayLog().n++;save();Q.splice(Math.min(Q.length,2),0,{id:it.id,kind:"rev"});next()};
 $("#knew").onclick=()=>{S.items[it.id]={ivl:7,ease:2.6,reps:2,lapses:0,due:Date.now()+7*DAY};save();next()};
}

const VGROUPS=[["basics", "Everyday basics", [["num", "Numbers & counters"], ["time", "Time & dates"], ["people", "People & family"], ["body", "Body & health"], ["nature", "Weather, nature & colors"], ["town", "Places in town"]]], ["travel", "Travel & food", [["food", "Food & dishes"], ["drinks", "Drinks: café & bar"], ["eatout", "Eating out & ordering"], ["transport", "Getting around"], ["money", "Shopping & money"]]], ["core", "Core verbs & adjectives", [["verbs", "Core verbs"], ["adj", "Adjectives"], ["adv", "Adverbs & connectors"]]], ["media", "Media & hobbies", [["emo", "Feelings & reactions"], ["anime", "Anime, drama & slang"], ["hobby", "Hobbies & games"]]], ["life", "Life & culture", [["home", "Home, work & school"], ["clothes", "Clothes, fashion & beauty"], ["onsen", "Onsen, ryokan & culture"], ["tech", "Tech, phones & internet"]]]];
const VOC=[
["num", "5", "{一|ひと}つ", "one (thing)", "num", "これを{一|ひと}つください", "One of these, please."],
["num", "5", "{二|ふた}つ", "two (things)", "num", "{二|ふた}つでいくらですか", "How much for two?"],
["num", "5", "{三|みっ}つ", "three (things)", "num", "おにぎりを{三|みっ}つ{買|か}いました", "I bought three rice balls."],
["num", "5", "{一人|ひとり}", "one person; alone", "n", "{一人|ひとり}です", "Just one (person)."],
["num", "5", "{二人|ふたり}", "two people", "n", "{二人|ふたり}で{旅行|りょこう}します", "The two of us are traveling."],
["num", "5", "〜{人|にん}", "counter for people (3+)", "ctr", "{三人|さんにん}です", "Three people."],
["num", "5", "〜{枚|まい}", "counter for flat things (tickets, paper)", "ctr", "{切符|きっぷ}を{二枚|にまい}ください", "Two tickets, please."],
["num", "5", "〜{本|ほん}", "counter for long things (bottles, pens)", "ctr", "ビールを{二本|にほん}ください", "Two bottles of beer, please."],
["num", "5", "〜{杯|はい}", "counter for cups / glasses", "ctr", "もう{一杯|いっぱい}どうですか", "How about another glass?"],
["num", "5", "〜{個|こ}", "counter for small objects", "ctr", "{卵|たまご}を{三個|さんこ}{使|つか}います", "Use three eggs."],
["num", "5", "〜{円|えん}", "yen", "ctr", "{全部|ぜんぶ}で{千円|せんえん}です", "It's 1,000 yen in total."],
["num", "5", "{百|ひゃく}", "hundred", "num", "{三百円|さんびゃくえん}です", "It's 300 yen."],
["num", "5", "{千|せん}", "thousand", "num", "{三千円|さんぜんえん}でした", "It was 3,000 yen."],
["num", "5", "{万|まん}", "ten thousand", "num", "{一万円|いちまんえん}{札|さつ}しかありません", "I only have a 10,000-yen note."],
["num", "4", "〜{番|ばん}", "number … (in a sequence)", "ctr", "{三番|さんばん}ホームです", "It's platform 3."],
["num", "4", "〜{階|かい}", "floor (of a building)", "ctr", "トイレは{二階|にかい}です", "The toilet is on the 2nd floor."],
["num", "4", "〜{回|かい}", "… times", "ctr", "{日本|にほん}は{三回目|さんかいめ}です", "This is my third time in Japan."],
["num", "4", "〜{名|めい}", "counter for people (polite)", "ctr", "{二名|にめい}で{予約|よやく}しました", "I booked for two."],
["num", "4", "〜{泊|はく}", "nights (of a stay)", "ctr", "{二泊|にはく}します", "I'll stay two nights."],
["num", "3", "{半分|はんぶん}", "half", "n", "{半分|はんぶん}ずつにしましょう", "Let's split it half and half."],
["num", "3", "センチ", "centimeter", "ctr", "{一|いっ}センチくらい{切|き}ってください", "Cut about 1 cm, please."],
["num", "3", "キロ", "kilo(gram/meter)", "ctr", "{駅|えき}から{二|に}キロです", "It's 2 km from the station."],
["num", "3", "メートル", "meter", "ctr", "{百|ひゃく}メートル{先|さき}です", "It's 100 meters ahead."],
["num", "3", "グラム", "gram", "ctr", "{二百|にひゃく}グラムください", "200 grams, please."],
["num", "3", "パーセント", "percent", "ctr", "{十|じゅっ}パーセント{引|び}きです", "It's 10% off."],
["num", "5", "{四|よっ}つ", "four (things)", "num", "{四|よっ}つください", "Four, please."],
["num", "5", "{五|いつ}つ", "five (things)", "num", "{五|いつ}つ{入|はい}っています", "There are five inside."],
["num", "5", "{十|とお}", "ten (things)", "num", "{全部|ぜんぶ}で{十|とお}あります", "There are ten in all."],
["num", "5", "〜{歳|さい}", "… years old", "ctr", "{三十歳|さんじゅっさい}です", "I'm thirty."],
["num", "5", "〜{台|だい}", "counter for machines, cars", "ctr", "タクシーを{一台|いちだい}{呼|よ}んでください", "Please call a taxi."],
["num", "4", "〜{匹|ひき}", "counter for small animals", "ctr", "{猫|ねこ}が{二匹|にひき}います", "There are two cats."],
["num", "4", "〜{冊|さつ}", "counter for books", "ctr", "{漫画|まんが}を{三冊|さんさつ}{買|か}いました", "I bought three manga."],
["num", "4", "〜{足|そく}", "counter for pairs of shoes / socks", "ctr", "{靴下|くつした}を{二足|にそく}", "Two pairs of socks"],
["num", "4", "〜{軒|けん}", "counter for buildings, shops", "ctr", "{二軒目|にけんめ}に{行|い}きましょう", "Let's go to a second bar."],
["num", "3", "〜{倍|ばい}", "… times as much", "ctr", "{値段|ねだん}が{二倍|にばい}になりました", "The price doubled."],
["num", "3", "{割|わり}", "10 percent (in discounts)", "ctr", "{全品|ぜんぴん}{二割|にわり}{引|び}きです", "20% off everything."],
["num", "3", "{約|やく}", "about, approximately", "pre", "{約|やく}{三十分|さんじゅっぷん}かかります", "It takes about 30 minutes."],
["num", "3", "{合計|ごうけい}", "total", "n", "{合計|ごうけい}でいくらですか", "How much in total?"],
["num", "2", "{偶数|ぐうすう}", "even number", "n", "{偶数|ぐうすう}の{日|ひ}は{休|やす}みです", "It's closed on even-numbered days."],
["num", "2", "{桁|けた}", "digit, place (in a number)", "n", "{値段|ねだん}の{桁|けた}を{間違|まちが}えました", "I misread the number of digits in the price."],
["time", "5", "{今日|きょう}", "today", "n", "{今日|きょう}は{暑|あつ}いですね", "It's hot today."],
["time", "5", "{明日|あした}", "tomorrow", "n", "{明日|あした}{京都|きょうと}に{行|い}きます", "I'm going to Kyoto tomorrow."],
["time", "5", "{昨日|きのう}", "yesterday", "n", "{昨日|きのう}{着|つ}きました", "I arrived yesterday."],
["time", "5", "{今|いま}", "now", "n", "{今|いま}{行|い}きます", "I'm coming now."],
["time", "5", "{朝|あさ}", "morning", "n", "{朝|あさ}ごはんは{何時|なんじ}からですか", "What time is breakfast from?"],
["time", "5", "{夜|よる}", "night, evening", "n", "{夜|よる}は{寒|さむ}いです", "It's cold at night."],
["time", "5", "〜{時|じ}", "… o'clock", "ctr", "{七時|しちじ}に{起|お}きます", "I get up at seven."],
["time", "5", "〜{分|ふん}", "… minutes", "ctr", "{駅|えき}まで{五分|ごふん}です", "It's five minutes to the station."],
["time", "5", "{毎日|まいにち}", "every day", "n", "{毎日|まいにち}{日本語|にほんご}を{勉強|べんきょう}しています", "I study Japanese every day."],
["time", "5", "{週末|しゅうまつ}", "weekend", "n", "{週末|しゅうまつ}は{混|こ}みます", "It gets crowded on weekends."],
["time", "5", "{来週|らいしゅう}", "next week", "n", "{来週|らいしゅう}{帰|かえ}ります", "I go home next week."],
["time", "5", "{去年|きょねん}", "last year", "n", "{去年|きょねん}も{来|き}ました", "I came last year too."],
["time", "5", "{午前|ごぜん}", "a.m., morning", "n", "{午前|ごぜん}{中|ちゅう}に{届|とど}きます", "It arrives in the morning."],
["time", "5", "{午後|ごご}", "p.m., afternoon", "n", "{午後|ごご}{三時|さんじ}にチェックインです", "Check-in is at 3 p.m."],
["time", "4", "{平日|へいじつ}", "weekday", "n", "{平日|へいじつ}は{空|す}いています", "It's quiet on weekdays."],
["time", "4", "{祝日|しゅくじつ}", "national holiday", "n", "{月曜日|げつようび}は{祝日|しゅくじつ}です", "Monday is a national holiday."],
["time", "4", "{最近|さいきん}", "recently, these days", "adv", "{最近|さいきん}{忙|いそが}しいです", "I've been busy lately."],
["time", "4", "{後|あと}で", "later", "adv", "{後|あと}で{連絡|れんらく}します", "I'll get in touch later."],
["time", "3", "{締|し}め{切|き}り", "deadline", "n", "{締|し}め{切|き}りは{明日|あした}です", "The deadline is tomorrow."],
["time", "3", "{連休|れんきゅう}", "long weekend, run of holidays", "n", "{連休|れんきゅう}はどこも{混|こ}みます", "Everywhere is busy during the holidays."],
["time", "4", "{明後日|あさって}", "the day after tomorrow", "n", "{明後日|あさって}{帰|かえ}ります", "I'm going home the day after tomorrow."],
["time", "5", "{今週|こんしゅう}", "this week", "n", "{今週|こんしゅう}は{忙|いそが}しいです", "I'm busy this week."],
["time", "5", "{土曜日|どようび}", "Saturday", "n", "{土曜日|どようび}の{夜|よる}は{空|あ}いていますか", "Do you have space Saturday night?"],
["time", "5", "〜{半|はん}", "half past …", "ctr", "{七時半|しちじはん}に{会|あ}いましょう", "Let's meet at 7:30."],
["time", "4", "{今朝|けさ}", "this morning", "n", "{今朝|けさ}から{熱|ねつ}があります", "I've had a fever since this morning."],
["time", "4", "〜ごろ", "around (a time)", "ctr", "{十時|じゅうじ}ごろ{着|つ}きます", "I'll arrive around ten."],
["time", "3", "{早|はや}め", "a bit early", "ana", "{早|はや}めにチェックインできますか", "Can I check in early?"],
["time", "4", "〜{年間|ねんかん}", "for … years", "ctr", "{四年間|よねんかん}{勉強|べんきょう}しました", "I studied for four years."],
["time", "3", "スケジュール", "schedule", "n", "スケジュールを{確認|かくにん}します", "I'll check my schedule."],
["time", "3", "シーズン", "season (busy, sale, anime)", "n", "{今|いま}は{紅葉|こうよう}シーズンです", "It's autumn-leaf season now."],
["time", "3", "ゴールデンウィーク", "Golden Week (early May holidays)", "n", "ゴールデンウィークは{混|こ}みます", "It's crowded during Golden Week."],
["time", "3", "モーニング", "breakfast set (at cafés)", "n", "モーニングは{十一時|じゅういちじ}までです", "The breakfast set is until 11."],
["time", "3", "お{祝|いわ}い", "celebration", "n", "{誕生日|たんじょうび}のお{祝|いわ}いです", "It's a birthday celebration."],
["time", "5", "{次|つぎ}", "next", "n", "{次|つぎ}の{電車|でんしゃ}は{何時|なんじ}ですか", "When's the next train?"],
["time", "5", "{先週|せんしゅう}", "last week", "n", "{先週|せんしゅう}{着|つ}きました", "I arrived last week."],
["time", "5", "{今晩|こんばん}", "tonight", "n", "{今晩|こんばん}{空|あ}いていますか", "Are you free tonight?"],
["time", "5", "{毎朝|まいあさ}", "every morning", "n", "{毎朝|まいあさ}{散歩|さんぽ}します", "I go for a walk every morning."],
["time", "5", "{時間|じかん}", "time; hours", "n", "{時間|じかん}がありません", "I don't have time."],
["time", "5", "{誕生日|たんじょうび}", "birthday", "n", "{明日|あした}は{誕生日|たんじょうび}です", "Tomorrow is my birthday."],
["time", "4", "{予定|よてい}", "plan, schedule", "n", "{明日|あした}の{予定|よてい}は？", "What are your plans tomorrow?"],
["time", "4", "{途中|とちゅう}", "on the way, midway", "n", "{途中|とちゅう}で{降|お}ります", "I'll get off on the way."],
["time", "4", "{久|ひさ}しぶり", "after a long time", "ana", "{久|ひさ}しぶりですね", "Long time no see."],
["time", "3", "{開店|かいてん}", "opening (of a shop)", "vn", "{開店|かいてん}は{十時|じゅうじ}です", "It opens at ten."],
["time", "3", "{閉店|へいてん}", "closing (of a shop)", "vn", "もうすぐ{閉店|へいてん}です", "We're closing soon."],
["time", "3", "{定休日|ていきゅうび}", "regular closing day", "n", "{月曜|げつよう}は{定休日|ていきゅうび}です", "It's closed on Mondays."],
["time", "3", "{年末年始|ねんまつねんし}", "New Year holidays", "n", "{年末年始|ねんまつねんし}は{休|やす}みです", "Closed over New Year."],
["time", "2", "{期限|きげん}", "time limit, expiry", "n", "{賞味期限|しょうみきげん}を{確認|かくにん}します", "I'll check the best-before date."],
["time", "2", "{直前|ちょくぜん}", "just before", "n", "{出発|しゅっぱつ}の{直前|ちょくぜん}に{気|き}づきました", "I noticed right before leaving."],
["time", "1", "{刻一刻|こくいっこく}と", "moment by moment", "adv", "{時間|じかん}が{刻一刻|こくいっこく}と{迫|せま}っています", "Time is running out by the minute."],
["people", "5", "{家族|かぞく}", "family", "n", "{家族|かぞく}と{来|き}ました", "I came with my family."],
["people", "5", "{友達|ともだち}", "friend", "n", "{友達|ともだち}を{待|ま}っています", "I'm waiting for a friend."],
["people", "5", "{母|はは}", "(my) mother", "n", "{母|はは}は{料理|りょうり}が{好|す}きです", "My mother likes cooking."],
["people", "5", "{父|ちち}", "(my) father", "n", "{父|ちち}は{日本|にほん}が{大好|だいす}きです", "My father loves Japan."],
["people", "5", "お{母|かあ}さん", "mother (someone's / calling)", "n", "お{母|かあ}さんはお{元気|げんき}ですか", "How is your mother?"],
["people", "5", "{兄弟|きょうだい}", "siblings", "n", "{兄弟|きょうだい}はいますか", "Do you have any siblings?"],
["people", "5", "{子供|こども}", "child", "n", "{子供|こども}{料金|りょうきん}はありますか", "Is there a child's price?"],
["people", "5", "{大人|おとな}", "adult", "n", "{大人|おとな}{二人|ふたり}です", "Two adults."],
["people", "5", "{男|おとこ}の{人|ひと}", "man", "n", "あの{男|おとこ}の{人|ひと}に{聞|き}いてください", "Please ask that man."],
["people", "5", "{女|おんな}の{人|ひと}", "woman", "n", "{受付|うけつけ}の{女|おんな}の{人|ひと}", "The woman at reception"],
["people", "4", "{彼氏|かれし}", "boyfriend", "n", "{彼氏|かれし}と{旅行|りょこう}{中|ちゅう}です", "I'm traveling with my boyfriend."],
["people", "4", "{彼女|かのじょ}", "girlfriend; she", "n", "{彼女|かのじょ}は{大阪|おおさか}{出身|しゅっしん}です", "She's from Osaka."],
["people", "4", "{夫|おっと}", "(my) husband", "n", "{夫|おっと}は{先|さき}に{帰|かえ}りました", "My husband went back first."],
["people", "4", "{妻|つま}", "(my) wife", "n", "{妻|つま}と{二人|ふたり}です", "It's my wife and me."],
["people", "4", "{店員|てんいん}", "shop staff", "n", "{店員|てんいん}さんに{聞|き}いてみます", "I'll ask the staff."],
["people", "4", "{客|きゃく}", "customer, guest", "n", "お{客|きゃく}さんが{多|おお}いですね", "There are a lot of customers."],
["people", "4", "{外国人|がいこくじん}", "foreigner", "n", "{外国人|がいこくじん}に{人気|にんき}があります", "It's popular with foreigners."],
["people", "3", "{先輩|せんぱい}", "senior (at school/work)", "n", "{先輩|せんぱい}に{誘|さそ}われました", "My senior invited me."],
["people", "3", "{後輩|こうはい}", "junior (at school/work)", "n", "{後輩|こうはい}におごりました", "I treated my junior."],
["people", "3", "{知|し}り{合|あ}い", "acquaintance", "n", "{知|し}り{合|あ}いの{店|みせ}です", "It's a friend's shop."],
["people", "3", "{教師|きょうし}", "teacher (job title)", "n", "{教師|きょうし}をしています", "I'm a teacher."],
["people", "2", "{看護師|かんごし}", "nurse", "n", "{姉|あね}は{看護師|かんごし}です", "My older sister is a nurse."],
["people", "4", "{会社員|かいしゃいん}", "office worker", "n", "{会社員|かいしゃいん}です", "I work at a company."],
["people", "5", "{学生|がくせい}", "student", "n", "{大学|だいがく}の{学生|がくせい}です", "I'm a university student."],
["people", "4", "{高校|こうこう}", "high school", "n", "{高校|こうこう}で{日本語|にほんご}を{勉強|べんきょう}しました", "I studied Japanese in high school."],
["people", "2", "{独学|どくがく}", "self-study", "vn", "{独学|どくがく}で{勉強|べんきょう}しています", "I'm teaching myself."],
["people", "3", "{興味|きょうみ}", "interest", "n", "{日本|にほん}の{文化|ぶんか}に{興味|きょうみ}があります", "I'm interested in Japanese culture."],
["people", "3", "きっかけ", "what got you started, trigger", "n", "{日本語|にほんご}を{始|はじ}めたきっかけは{何|なん}ですか", "What got you into Japanese?"],
["people", "4", "{出身|しゅっしん}", "hometown, where you're from", "n", "ご{出身|しゅっしん}はどちらですか", "Where are you from?"],
["people", "4", "エンジニア", "engineer", "n", "エンジニアをしています", "I'm an engineer."],
["people", "4", "スタッフ", "staff", "n", "スタッフに{聞|き}いてみます", "I'll ask the staff."],
["people", "3", "ファン", "fan", "n", "このアニメの{大|だい}ファンです", "I'm a huge fan of this anime."],
["people", "3", "カップル", "couple", "n", "カップルが{多|おお}いですね", "There are lots of couples."],
["people", "3", "パートナー", "partner", "n", "パートナーと{来|き}ました", "I came with my partner."],
["people", "5", "アメリカ", "the US", "n", "アメリカから{来|き}ました", "I'm from the US."],
["people", "4", "イギリス", "the UK (from Portuguese Inglês)", "n", "イギリスに{住|す}んでいます", "I live in the UK."],
["people", "4", "カナダ", "Canada", "n", "カナダ{出身|しゅっしん}です", "I'm from Canada."],
["people", "4", "オーストラリア", "Australia", "n", "オーストラリアから{来|き}ました", "I'm from Australia."],
["people", "4", "シンガポール", "Singapore", "n", "シンガポールで{働|はたら}いています", "I work in Singapore."],
["people", "3", "〜{関係|かんけい}", "… related, in the … field", "n", "IT{関係|かんけい}の{仕事|しごと}をしています", "I work in IT."],
["people", "5", "{日本語|にほんご}", "Japanese (language)", "n", "{日本語|にほんご}を{勉強|べんきょう}しています", "I'm studying Japanese."],
["people", "5", "{英語|えいご}", "English (language)", "n", "{英語|えいご}を{話|はな}せますか", "Do you speak English?"],
["people", "5", "{姉|あね}", "(my) older sister", "n", "{姉|あね}は{東京|とうきょう}に{住|す}んでいます", "My older sister lives in Tokyo."],
["people", "5", "{兄|あに}", "(my) older brother", "n", "{兄|あに}と{来|き}ました", "I came with my older brother."],
["people", "5", "{妹|いもうと}", "(my) younger sister", "n", "{妹|いもうと}にお{土産|みやげ}を{買|か}います", "I'm buying a souvenir for my younger sister."],
["people", "5", "{弟|おとうと}", "(my) younger brother", "n", "{弟|おとうと}はゲームが{好|す}きです", "My younger brother loves games."],
["people", "5", "{先生|せんせい}", "teacher; doctor", "n", "{先生|せんせい}に{聞|き}いてください", "Please ask the teacher/doctor."],
["people", "4", "{近所|きんじょ}", "neighborhood", "n", "{近所|きんじょ}のパン{屋|や}", "The bakery in the neighborhood"],
["people", "4", "{上司|じょうし}", "boss", "n", "{上司|じょうし}と{飲|の}みに{行|い}きます", "I'm going drinking with my boss."],
["people", "4", "{同僚|どうりょう}", "coworker", "n", "{同僚|どうりょう}にお{土産|みやげ}を{配|くば}ります", "I hand out souvenirs to coworkers."],
["people", "4", "{赤|あか}ちゃん", "baby", "n", "{赤|あか}ちゃんがいます", "There's a baby."],
["people", "3", "{祖父母|そふぼ}", "grandparents", "n", "{祖父母|そふぼ}は{田舎|いなか}に{住|す}んでいます", "My grandparents live in the countryside."],
["people", "3", "{親戚|しんせき}", "relatives", "n", "{親戚|しんせき}が{集|あつ}まります", "The relatives gather."],
["people", "3", "{常連|じょうれん}", "regular customer", "n", "この{店|みせ}の{常連|じょうれん}です", "I'm a regular here."],
["people", "2", "{恩人|おんじん}", "someone you owe a great debt to", "n", "{彼|かれ}は{私|わたし}の{恩人|おんじん}です", "I owe him a great deal."],
["people", "2", "{幼馴染|おさななじみ}", "childhood friend", "n", "{幼馴染|おさななじみ}と{再会|さいかい}しました", "I met my childhood friend again."],
["people", "1", "{世間|せけん}", "society, the public", "n", "{世間|せけん}の{目|め}を{気|き}にします", "They worry about what people think."],
["body", "5", "{頭|あたま}", "head", "n", "{頭|あたま}が{痛|いた}いです", "I have a headache."],
["body", "5", "お{腹|なか}", "stomach", "n", "お{腹|なか}が{空|す}きました", "I'm hungry."],
["body", "5", "{目|め}", "eye", "n", "{目|め}がかゆいです", "My eyes are itchy."],
["body", "5", "{口|くち}", "mouth", "n", "{口|くち}に{合|あ}いますか", "Does it suit your taste?"],
["body", "5", "{手|て}", "hand", "n", "{手|て}を{洗|あら}ってきます", "I'll go wash my hands."],
["body", "5", "{足|あし}", "foot, leg", "n", "{歩|ある}きすぎて{足|あし}が{痛|いた}いです", "My feet hurt from walking too much."],
["body", "5", "{歯|は}", "tooth", "n", "{歯|は}が{痛|いた}いです", "I have a toothache."],
["body", "5", "{病気|びょうき}", "illness", "n", "{病気|びょうき}じゃないです。{疲|つか}れただけです", "I'm not sick, just tired."],
["body", "5", "{薬|くすり}", "medicine", "n", "{薬|くすり}を{飲|の}みました", "I took some medicine."],
["body", "5", "{病院|びょういん}", "hospital, clinic", "n", "{近|ちか}くに{病院|びょういん}はありますか", "Is there a clinic nearby?"],
["body", "4", "{熱|ねつ}", "fever", "n", "{熱|ねつ}があります", "I have a fever."],
["body", "4", "{風邪|かぜ}", "a cold", "n", "{風邪|かぜ}を{引|ひ}きました", "I caught a cold."],
["body", "4", "{喉|のど}", "throat", "n", "{喉|のど}が{痛|いた}いです", "I have a sore throat."],
["body", "4", "{咳|せき}", "cough", "n", "{咳|せき}が{止|と}まりません", "I can't stop coughing."],
["body", "4", "{怪我|けが}", "injury", "vn", "{足|あし}を{怪我|けが}しました", "I hurt my foot."],
["body", "4", "{疲|つか}れる", "to get tired", "v2", "{今日|きょう}はすごく{疲|つか}れました", "I'm really tired today."],
["body", "3", "{頭痛|ずつう}", "headache", "n", "{頭痛|ずつう}の{薬|くすり}はありますか", "Do you have headache medicine?"],
["body", "3", "{吐|は}き{気|け}", "nausea", "n", "{少|すこ}し{吐|は}き{気|け}がします", "I feel a bit nauseous."],
["body", "3", "{寝不足|ねぶそく}", "lack of sleep", "n", "{時差|じさ}ボケで{寝不足|ねぶそく}です", "I'm short on sleep from jet lag."],
["body", "3", "{時差|じさ}ボケ", "jet lag", "n", "まだ{時差|じさ}ボケです", "I'm still jet-lagged."],
["body", "2", "{腹痛|ふくつう}", "stomachache", "n", "{腹痛|ふくつう}に{効|き}く{薬|くすり}はありますか", "Do you have something for a stomachache?"],
["body", "1", "{痰|たん}", "phlegm", "n", "{痰|たん}が{絡|から}みます", "I've got phlegm in my throat."],
["body", "2", "{乗|の}り{物|もの}{酔|よ}い", "motion sickness", "n", "{乗|の}り{物|もの}{酔|よ}いの{薬|くすり}をください", "Motion sickness medicine, please."],
["body", "3", "{痛|いた}み", "pain", "n", "{痛|いた}みが{強|つよ}いです", "The pain is strong."],
["body", "3", "{鼻水|はなみず}", "runny nose", "n", "{鼻水|はなみず}が{止|と}まりません", "My nose won't stop running."],
["body", "2", "{鼻|はな}づまり", "stuffy nose", "n", "{鼻|はな}づまりで{眠|ねむ}れません", "I can't sleep because of my stuffy nose."],
["body", "2", "{胸|むね}やけ", "heartburn", "n", "{食|た}べすぎて{胸|むね}やけがします", "I ate too much and have heartburn."],
["body", "3", "{二日酔|ふつかよ}い", "hangover", "n", "{今日|きょう}は{二日酔|ふつかよ}いです", "I'm hungover today."],
["body", "2", "かゆみ", "itchiness", "n", "{目|め}のかゆみがひどいです", "My eyes are really itchy."],
["body", "2", "{筋肉痛|きんにくつう}", "sore muscles", "n", "{歩|ある}きすぎて{筋肉痛|きんにくつう}です", "My muscles are sore from walking too much."],
["body", "2", "{生理痛|せいりつう}", "period cramps", "n", "{生理痛|せいりつう}の{薬|くすり}をください", "Medicine for period cramps, please."],
["body", "2", "{錠剤|じょうざい}", "tablet, pill", "n", "{錠剤|じょうざい}がいいです", "I'd prefer tablets."],
["body", "2", "{粉薬|こなぐすり}", "powdered medicine", "n", "{粉薬|こなぐすり}は{苦手|にがて}です", "I'm not good with powdered medicine."],
["body", "2", "{塗|ぬ}り{薬|ぐすり}", "ointment, cream", "n", "{塗|ぬ}り{薬|ぐすり}はありますか", "Do you have an ointment?"],
["body", "2", "{食前|しょくぜん}", "before meals", "n", "{食前|しょくぜん}に{飲|の}んでください", "Take it before meals."],
["body", "2", "{食後|しょくご}", "after meals", "n", "{食後|しょくご}に{飲|の}みます", "I take it after meals."],
["body", "3", "{肩|かた}", "shoulder", "n", "{肩|かた}がこっています", "My shoulders are stiff."],
["body", "2", "{眉|まゆ}", "eyebrow", "n", "{前髪|まえがみ}は{眉|まゆ}くらいでお{願|ねが}いします", "Bangs to eyebrow length, please."],
["body", "3", "アレルギー", "allergy", "n", "{卵|たまご}アレルギーがあります", "I'm allergic to eggs."],
["body", "3", "カプセル", "capsule", "n", "カプセルは{飲|の}みにくいです", "Capsules are hard to swallow."],
["body", "3", "マスク", "face mask", "n", "マスクをしてください", "Please wear a mask."],
["body", "3", "ストレス", "stress", "n", "{最近|さいきん}ストレスが{多|おお}いです", "I've been stressed lately."],
["body", "3", "ダイエット", "diet (to lose weight)", "vn", "ダイエット{中|ちゅう}です", "I'm on a diet."],
["body", "3", "アスピリン", "aspirin", "n", "アスピリンは{飲|の}めません", "I can't take aspirin."],
["body", "5", "{顔|かお}", "face", "n", "{顔|かお}を{洗|あら}います", "I wash my face."],
["body", "5", "{耳|みみ}", "ear", "n", "{耳|みみ}が{痛|いた}いです", "My ear hurts."],
["body", "5", "{体|からだ}", "body", "n", "{体|からだ}に{気|き}をつけてください", "Take care of yourself."],
["body", "5", "{元気|げんき}", "healthy, energetic", "ana", "お{元気|げんき}ですか", "How are you?"],
["body", "4", "{背中|せなか}", "back", "n", "{背中|せなか}が{痛|いた}いです", "My back hurts."],
["body", "4", "{痛|いた}い", "painful, sore", "ai", "ここが{痛|いた}いです", "It hurts here."],
["body", "4", "{眠|ねむ}い", "sleepy", "ai", "{今日|きょう}は{眠|ねむ}いです", "I'm sleepy today."],
["body", "4", "{太|ふと}る", "to gain weight", "v1", "{日本|にほん}で{太|ふと}りました", "I gained weight in Japan."],
["body", "3", "{下痢|げり}", "diarrhoea", "n", "{下痢|げり}の{薬|くすり}はありますか", "Do you have medicine for diarrhoea?"],
["body", "3", "{便秘|べんぴ}", "constipation", "n", "{便秘|べんぴ}{気味|ぎみ}です", "I'm a bit constipated."],
["body", "3", "{花粉症|かふんしょう}", "hay fever", "n", "{花粉症|かふんしょう}がひどいです", "My hay fever is bad."],
["body", "3", "{虫刺|むしさ}され", "insect bite", "n", "{虫刺|むしさ}されの{薬|くすり}", "Insect-bite cream"],
["body", "3", "{日焼|ひや}け", "sunburn, tan", "vn", "{日焼|ひや}けしました", "I got sunburnt."],
["body", "2", "{処方箋|しょほうせん}", "prescription", "n", "{処方箋|しょほうせん}がないと{買|か}えません", "You can't buy it without a prescription."],
["body", "1", "{倦怠感|けんたいかん}", "fatigue, lethargy", "n", "{倦怠感|けんたいかん}があります", "I feel sluggish."],
["nature", "5", "{天気|てんき}", "weather", "n", "いい{天気|てんき}ですね", "Nice weather, isn't it?"],
["nature", "5", "{雨|あめ}", "rain", "n", "{雨|あめ}が{降|ふ}っています", "It's raining."],
["nature", "5", "{雪|ゆき}", "snow", "n", "{北海道|ほっかいどう}で{雪|ゆき}を{見|み}ました", "I saw snow in Hokkaido."],
["nature", "5", "{空|そら}", "sky", "n", "{空|そら}がきれいですね", "The sky is beautiful."],
["nature", "5", "{山|やま}", "mountain", "n", "{富士山|ふじさん}が{見|み}えます", "You can see Mt Fuji."],
["nature", "5", "{海|うみ}", "sea", "n", "{海|うみ}の{近|ちか}くに{泊|と}まります", "I'm staying near the sea."],
["nature", "5", "{川|かわ}", "river", "n", "{川|かわ}{沿|ぞ}いを{歩|ある}きました", "I walked along the river."],
["nature", "5", "{花|はな}", "flower", "n", "{花|はな}がたくさん{咲|さ}いています", "Lots of flowers are blooming."],
["nature", "5", "{赤|あか}い", "red", "ai", "{赤|あか}い{鳥居|とりい}", "A red torii gate"],
["nature", "5", "{青|あお}い", "blue (also green for traffic lights)", "ai", "{信号|しんごう}が{青|あお}になりました", "The light turned green."],
["nature", "5", "{白|しろ}い", "white", "ai", "{白|しろ}いシャツ", "A white shirt"],
["nature", "5", "{黒|くろ}い", "black", "ai", "{黒|くろ}いかばんを{忘|わす}れました", "I left behind a black bag."],
["nature", "4", "{台風|たいふう}", "typhoon", "n", "{台風|たいふう}で{電車|でんしゃ}が{止|と}まりました", "The trains stopped because of the typhoon."],
["nature", "4", "{地震|じしん}", "earthquake", "n", "{昨日|きのう}{地震|じしん}がありました", "There was an earthquake yesterday."],
["nature", "4", "{季節|きせつ}", "season", "n", "{一番|いちばん}{好|す}きな{季節|きせつ}は{秋|あき}です", "My favorite season is autumn."],
["nature", "4", "{紅葉|こうよう}", "autumn leaves", "n", "{紅葉|こうよう}が{見頃|みごろ}です", "The autumn leaves are at their best."],
["nature", "4", "{緑|みどり}", "green", "n", "{緑|みどり}が{多|おお}い{町|まち}ですね", "It's a very green town."],
["nature", "3", "{梅雨|つゆ}", "rainy season", "n", "{梅雨|つゆ}が{明|あ}けました", "The rainy season is over."],
["nature", "3", "{天気予報|てんきよほう}", "weather forecast", "n", "{天気予報|てんきよほう}では{晴|は}れです", "The forecast says sunny."],
["nature", "3", "{湿気|しっけ}", "humidity", "n", "{湿気|しっけ}がすごいです", "It's so humid."],
["nature", "4", "ピンク", "pink", "n", "ピンクの{桜|さくら}がきれいです", "The pink cherry blossoms are beautiful."],
["nature", "4", "オレンジ", "orange", "n", "オレンジ{色|いろ}のをください", "The orange one, please."],
["nature", "3", "グレー", "gray", "n", "グレーのコートを{探|さが}しています", "I'm looking for a gray coat."],
["nature", "3", "ベージュ", "beige", "n", "ベージュはありますか", "Do you have it in beige?"],
["nature", "3", "ハイキング", "hiking", "vn", "{山|やま}でハイキングしました", "I went hiking in the mountains."],
["nature", "5", "{晴|は}れ", "sunny", "n", "{明日|あした}は{晴|は}れです", "It'll be sunny tomorrow."],
["nature", "5", "{曇|くも}り", "cloudy", "n", "{今日|きょう}は{曇|くも}りです", "It's cloudy today."],
["nature", "5", "{風|かぜ}", "wind", "n", "{風|かぜ}が{強|つよ}いです", "It's windy."],
["nature", "5", "{春|はる}", "spring", "n", "{春|はる}は{桜|さくら}がきれいです", "Cherry blossoms are pretty in spring."],
["nature", "5", "{夏|なつ}", "summer", "n", "{日本|にほん}の{夏|なつ}は{暑|あつ}いです", "Japanese summers are hot."],
["nature", "5", "{秋|あき}", "autumn", "n", "{秋|あき}に{京都|きょうと}へ{行|い}きたいです", "I want to go to Kyoto in autumn."],
["nature", "5", "{冬|ふゆ}", "winter", "n", "{冬|ふゆ}はスキーをします", "I ski in winter."],
["nature", "4", "{黄色|きいろ}", "yellow", "n", "{黄色|きいろ}い{線|せん}の{内側|うちがわ}", "Behind the yellow line"],
["nature", "4", "{茶色|ちゃいろ}", "brown", "n", "{茶色|ちゃいろ}のかばん", "A brown bag"],
["nature", "4", "{景色|けしき}", "scenery", "n", "{景色|けしき}がきれいですね", "What beautiful scenery."],
["nature", "3", "{夕焼|ゆうや}け", "sunset glow", "n", "{夕焼|ゆうや}けがきれいです", "The sunset is lovely."],
["nature", "3", "{猛暑|もうしょ}", "heatwave", "n", "{今年|ことし}は{猛暑|もうしょ}です", "It's a scorching summer this year."],
["nature", "3", "{熱中症|ねっちゅうしょう}", "heatstroke", "n", "{熱中症|ねっちゅうしょう}に{気|き}をつけて", "Watch out for heatstroke."],
["nature", "2", "{警報|けいほう}", "(weather) warning", "n", "{大雨|おおあめ}{警報|けいほう}が{出|で}ています", "There's a heavy-rain warning."],
["nature", "1", "{津波|つなみ}", "tsunami", "n", "{津波|つなみ}の{心配|しんぱい}はありません", "There's no tsunami risk."],
["town", "5", "{駅|えき}", "station", "n", "{駅|えき}はどこですか", "Where's the station?"],
["town", "5", "{店|みせ}", "shop, restaurant", "n", "この{店|みせ}は{有名|ゆうめい}です", "This place is famous."],
["town", "5", "{銀行|ぎんこう}", "bank", "n", "{銀行|ぎんこう}のATMを{使|つか}いたいです", "I want to use a bank ATM."],
["town", "5", "{郵便局|ゆうびんきょく}", "post office", "n", "{郵便局|ゆうびんきょく}で{送|おく}ります", "I'll send it at the post office."],
["town", "5", "{公園|こうえん}", "park", "n", "{公園|こうえん}で{花見|はなみ}をしました", "We had a cherry-blossom picnic in the park."],
["town", "5", "{道|みち}", "road, way", "n", "{道|みち}に{迷|まよ}いました", "I got lost."],
["town", "5", "{右|みぎ}", "right", "n", "{次|つぎ}の{角|かど}を{右|みぎ}です", "Right at the next corner."],
["town", "5", "{左|ひだり}", "left", "n", "{左|ひだり}に{曲|ま}がってください", "Turn left, please."],
["town", "5", "{近|ちか}く", "nearby", "n", "{近|ちか}くにコンビニはありますか", "Is there a konbini nearby?"],
["town", "5", "{入口|いりぐち}", "entrance", "n", "{入口|いりぐち}はあちらです", "The entrance is over there."],
["town", "5", "{出口|でぐち}", "exit", "n", "{東口|ひがしぐち}の{出口|でぐち}で{会|あ}いましょう", "Let's meet at the east exit."],
["town", "4", "{交番|こうばん}", "police box", "n", "{交番|こうばん}で{道|みち}を{聞|き}きました", "I asked for directions at the police box."],
["town", "4", "{信号|しんごう}", "traffic light", "n", "{信号|しんごう}を{渡|わた}ってすぐです", "It's right after the traffic light."],
["town", "4", "{角|かど}", "corner", "n", "{角|かど}のコンビニ", "The konbini on the corner"],
["town", "4", "{向|む}かい", "across from", "n", "{駅|えき}の{向|む}かいです", "It's across from the station."],
["town", "4", "{商店街|しょうてんがい}", "shopping street", "n", "{商店街|しょうてんがい}を{歩|ある}きましょう", "Let's walk the shopping street."],
["town", "4", "{神社|じんじゃ}", "Shinto shrine", "n", "{有名|ゆうめい}な{神社|じんじゃ}です", "It's a famous shrine."],
["town", "4", "お{寺|てら}", "Buddhist temple", "n", "{古|ふる}いお{寺|てら}を{見|み}ました", "I saw an old temple."],
["town", "3", "{改札|かいさつ}", "ticket gates", "n", "{改札|かいさつ}の{前|まえ}で{待|ま}っています", "I'm waiting in front of the ticket gates."],
["town", "3", "{突|つ}き{当|あ}たり", "end of the street / corridor", "n", "{突|つ}き{当|あ}たりを{左|ひだり}です", "Left at the end."],
["town", "3", "{住所|じゅうしょ}", "address", "n", "この{住所|じゅうしょ}までお{願|ねが}いします", "To this address, please."],
["town", "4", "{一番|いちばん}", "the most; number one", "adv", "{一番|いちばん}{近|ちか}い{駅|えき}はどこですか", "Where's the nearest station?"],
["town", "5", "コンビニ", "convenience store", "n", "この{近|ちか}くにコンビニはありますか", "Is there a konbini nearby?"],
["town", "5", "トイレ", "toilet, restroom", "n", "トイレをお{借|か}りしてもいいですか", "May I use the restroom?"],
["town", "4", "スーパー", "supermarket", "n", "スーパーで{買|か}い{物|もの}をします", "I'll shop at the supermarket."],
["town", "4", "デパート", "department store", "n", "デパートの{地下|ちか}で{買|か}いました", "I bought it in the department store basement."],
["town", "5", "ホテル", "hotel", "n", "ホテルまでどのくらいかかりますか", "How long to the hotel?"],
["town", "5", "レストラン", "restaurant", "n", "いいレストランを{知|し}っていますか", "Do you know a good restaurant?"],
["town", "4", "カフェ", "café", "n", "カフェで{休|やす}みましょう", "Let's take a break at a café."],
["town", "3", "ビル", "building", "n", "あのビルの{三階|さんがい}です", "It's on the third floor of that building."],
["town", "3", "エレベーター", "elevator", "n", "エレベーターはどこですか", "Where's the elevator?"],
["town", "3", "エスカレーター", "escalator", "n", "エスカレーターで{二階|にかい}に{行|い}ってください", "Take the escalator to the 2nd floor."],
["town", "5", "{図書館|としょかん}", "library", "n", "{図書館|としょかん}で{勉強|べんきょう}します", "I study at the library."],
["town", "5", "{学校|がっこう}", "school", "n", "{学校|がっこう}の{近|ちか}くです", "It's near the school."],
["town", "5", "{前|まえ}", "in front of; before", "n", "{駅|えき}の{前|まえ}で{待|ま}ちます", "I'll wait in front of the station."],
["town", "5", "{後|うし}ろ", "behind", "n", "{後|うし}ろに{並|なら}んでください", "Please line up behind."],
["town", "5", "{隣|となり}", "next to", "n", "コンビニの{隣|となり}です", "It's next to the konbini."],
["town", "4", "{橋|はし}", "bridge", "n", "{橋|はし}を{渡|わた}ってください", "Cross the bridge."],
["town", "4", "{建物|たてもの}", "building", "n", "{白|しろ}い{建物|たてもの}です", "It's the white building."],
["town", "4", "{薬局|やっきょく}", "pharmacy", "n", "{薬局|やっきょく}はどこですか", "Where's a pharmacy?"],
["town", "4", "{横断歩道|おうだんほどう}", "crosswalk", "n", "{横断歩道|おうだんほどう}を{渡|わた}ります", "I cross at the crosswalk."],
["town", "3", "{地下|ちか}", "underground, basement", "n", "{地下|ちか}{一階|いっかい}にあります", "It's on the first basement floor."],
["town", "3", "{繁華街|はんかがい}", "busy downtown area", "n", "{夜|よる}の{繁華街|はんかがい}", "The downtown area at night"],
["town", "3", "{住宅街|じゅうたくがい}", "residential area", "n", "{静|しず}かな{住宅街|じゅうたくがい}", "A quiet residential area"],
["town", "3", "{目印|めじるし}", "landmark", "n", "{目印|めじるし}は{赤|あか}い{看板|かんばん}です", "The landmark is a red sign."],
["town", "2", "{郊外|こうがい}", "suburbs", "n", "{郊外|こうがい}に{住|す}んでいます", "I live in the suburbs."],
["town", "1", "{界隈|かいわい}", "the neighborhood around", "n", "この{界隈|かいわい}は{古本屋|ふるほんや}が{多|おお}い", "There are many second-hand bookshops around here."],
["food", "5", "ご{飯|はん}", "rice; meal", "n", "ご{飯|はん}を{食|た}べに{行|い}きましょう", "Let's go eat."],
["food", "5", "{肉|にく}", "meat", "n", "{肉|にく}は{食|た}べません", "I don't eat meat."],
["food", "5", "{魚|さかな}", "fish", "n", "この{魚|さかな}は{何|なん}ですか", "What is this fish?"],
["food", "5", "{野菜|やさい}", "vegetables", "n", "{野菜|やさい}が{多|おお}いのがいいです", "I'd like lots of vegetables."],
["food", "5", "{卵|たまご}", "egg", "n", "{卵|たまご}アレルギーがあります", "I'm allergic to eggs."],
["food", "5", "{果物|くだもの}", "fruit", "n", "{日本|にほん}の{果物|くだもの}は{高|たか}いです", "Fruit in Japan is expensive."],
["food", "5", "{甘|あま}い", "sweet", "ai", "{甘|あま}いものが{好|す}きです", "I like sweet things."],
["food", "5", "{辛|から}い", "spicy", "ai", "{辛|から}いのは{苦手|にがて}です", "I'm not good with spicy food."],
["food", "4", "{味|あじ}", "taste, flavor", "n", "{優|やさ}しい{味|あじ}ですね", "It has a gentle flavor."],
["food", "4", "{豚肉|ぶたにく}", "pork", "n", "{豚肉|ぶたにく}は{入|はい}っていますか", "Is there pork in it?"],
["food", "4", "{鶏肉|とりにく}", "chicken", "n", "{鶏肉|とりにく}の{料理|りょうり}がいいです", "I'd like a chicken dish."],
["food", "4", "{牛肉|ぎゅうにく}", "beef", "n", "{牛肉|ぎゅうにく}が{柔|やわ}らかいです", "The beef is tender."],
["food", "4", "{醤油|しょうゆ}", "soy sauce", "n", "{醤油|しょうゆ}をつけて{食|た}べます", "You eat it with soy sauce."],
["food", "4", "{唐揚|からあ}げ", "Japanese fried chicken", "n", "{唐揚|からあ}げ{定食|ていしょく}にします", "I'll have the fried chicken set."],
["food", "3", "しょうが{焼|や}き", "ginger pork", "n", "しょうが{焼|や}き{定食|ていしょく}でお{願|ねが}いします", "The ginger pork set, please."],
["food", "4", "カレーライス", "curry rice", "n", "カレーライス、{辛|から}めでお{願|ねが}いします", "Curry rice, extra spicy, please."],
["food", "3", "{親子丼|おやこどん}", "chicken & egg rice bowl", "n", "{親子丼|おやこどん}を{一|ひと}つお{願|ねが}いします", "One chicken and egg bowl, please."],
["food", "4", "{天|てん}ぷら", "tempura", "n", "{天|てん}ぷらうどんにします", "I'll have tempura udon."],
["food", "4", "うどん", "udon noodles", "n", "{温|あたた}かいうどんが{食|た}べたいです", "I want some hot udon."],
["food", "3", "カツ{丼|どん}", "pork cutlet bowl", "n", "カツ{丼|どん}、{大盛|おおも}りでお{願|ねが}いします", "A large pork cutlet bowl, please."],
["food", "3", "ネギ", "green onion", "n", "ネギ{抜|ぬ}きでお{願|ねが}いします", "No green onions, please."],
["food", "4", "{玉|たま}ねぎ", "onion", "n", "{玉|たま}ねぎが{苦手|にがて}です", "I don't like onions."],
["food", "3", "わさび", "wasabi", "n", "わさび{抜|ぬ}きでお{願|ねが}いします", "No wasabi, please."],
["food", "3", "パクチー", "cilantro", "n", "パクチーは{入|はい}っていますか", "Does it have cilantro in it?"],
["food", "3", "ドレッシング", "salad dressing", "n", "ドレッシングは{別|べつ}でお{願|ねが}いします", "Dressing on the side, please."],
["food", "4", "ソース", "sauce", "n", "ソースをかけますか", "Shall I put sauce on it?"],
["food", "4", "ラーメン", "ramen", "n", "この{近|ちか}くにおいしいラーメン{屋|や}はありますか", "Is there a good ramen shop near here?"],
["food", "3", "{味噌|みそ}", "miso", "n", "{味噌|みそ}ラーメンでお{願|ねが}いします", "Miso ramen, please."],
["food", "2", "{豚骨|とんこつ}", "pork-bone (broth)", "n", "{豚骨|とんこつ}ラーメンが{好|す}きです", "I like pork-bone ramen."],
["food", "2", "つけ{麺|めん}", "dipping noodles", "n", "つけ{麺|めん}の{大盛|おおも}りをください", "Large dipping noodles, please."],
["food", "3", "{油|あぶら}", "oil, fat", "n", "{油|あぶら}{少|すく}なめでお{願|ねが}いします", "Less oil, please."],
["food", "2", "{味玉|あじたま}", "seasoned soft-boiled egg", "n", "{味玉|あじたま}を{追加|ついか}できますか", "Can I add a seasoned egg?"],
["food", "2", "チャーシュー", "sliced braised pork", "n", "チャーシュー{麺|めん}にします", "I'll have the chashu ramen."],
["food", "3", "のり", "seaweed (nori)", "n", "のり{追加|ついか}でお{願|ねが}いします", "Extra seaweed, please."],
["food", "3", "デザート", "dessert", "n", "デザートは{何|なに}がありますか", "What desserts do you have?"],
["food", "3", "ピーマン", "green pepper (from French piment)", "n", "ピーマンが{苦手|にがて}です", "I don't like green peppers."],
["food", "3", "〜{丼|どん}", "… rice bowl", "n", "カツ{丼|どん}を{一|ひと}つください", "One pork cutlet bowl, please."],
["food", "5", "{食|た}べ{物|もの}", "food", "n", "{好|す}きな{食|た}べ{物|もの}は{何|なん}ですか", "What's your favorite food?"],
["food", "5", "パン", "bread", "n", "{朝|あさ}はパンを{食|た}べます", "I have bread in the morning."],
["food", "5", "{塩|しお}", "salt", "n", "{塩|しお}で{食|た}べてください", "Please eat it with salt."],
["food", "5", "{美味|おい}しい", "delicious", "ai", "とても{美味|おい}しいです", "It's very good."],
["food", "4", "{苦|にが}い", "bitter", "ai", "このコーヒーは{苦|にが}いです", "This coffee is bitter."],
["food", "4", "{酸|す}っぱい", "sour", "ai", "{梅干|うめぼ}しは{酸|す}っぱいです", "Pickled plums are sour."],
["food", "4", "{弁当|べんとう}", "boxed lunch", "n", "{駅弁|えきべん}を{買|か}いましょう", "Let's buy a station bento."],
["food", "4", "{麺|めん}", "noodles", "n", "{麺|めん}が{好|す}きです", "I love noodles."],
["food", "3", "{薄味|うすあじ}", "lightly seasoned", "n", "{京都|きょうと}は{薄味|うすあじ}です", "Kyoto food is lightly seasoned."],
["food", "3", "{食感|しょっかん}", "texture", "n", "{面白|おもしろ}い{食感|しょっかん}ですね", "Interesting texture."],
["food", "3", "{旬|しゅん}", "in season", "n", "{今|いま}が{旬|しゅん}です", "It's in season now."],
["food", "3", "{名物|めいぶつ}", "local speciality", "n", "ここの{名物|めいぶつ}は{何|なん}ですか", "What's the local speciality here?"],
["food", "2", "{絶品|ぜっぴん}", "superb (dish)", "n", "このプリンは{絶品|ぜっぴん}です", "This pudding is superb."],
["food", "2", "{香|こう}ばしい", "fragrant, toasty", "ai", "{香|こう}ばしい{香|かお}り", "A toasty aroma"],
["food", "1", "{舌鼓|したつづみ}を{打|う}つ", "to smack your lips (enjoy food)", "v1", "{郷土料理|きょうどりょうり}に{舌鼓|したつづみ}を{打|う}ちました", "We savored the local cuisine."],
["drinks", "5", "{水|みず}", "water", "n", "{水|みず}をください", "Water, please."],
["drinks", "5", "お{茶|ちゃ}", "tea", "n", "{温|あたた}かいお{茶|ちゃ}をどうぞ", "Here's some warm tea."],
["drinks", "5", "お{酒|さけ}", "alcohol; sake", "n", "お{酒|さけ}は{飲|の}めません", "I can't drink alcohol."],
["drinks", "4", "{生|なま}", "raw; draft (beer)", "n", "{生|なま}の{魚|さかな}は{大丈夫|だいじょうぶ}です", "Raw fish is fine for me."],
["drinks", "3", "{飲|の}み{放題|ほうだい}", "all-you-can-drink", "n", "{飲|の}み{放題|ほうだい}をつけますか", "Do you want to add all-you-can-drink?"],
["drinks", "5", "コーヒー", "coffee", "n", "ホットコーヒーでお{願|ねが}いします", "A hot coffee, please."],
["drinks", "4", "カフェラテ", "caffe latte", "n", "カフェラテのMでお{願|ねが}いします", "A medium latte, please."],
["drinks", "3", "カプチーノ", "cappuccino", "n", "カプチーノ、{豆乳|とうにゅう}でお{願|ねが}いします", "A cappuccino with soy milk, please."],
["drinks", "3", "アメリカーノ", "americano", "n", "アイスアメリカーノでお{願|ねが}いします", "An iced americano, please."],
["drinks", "4", "{抹茶|まっちゃ}", "matcha (green tea)", "n", "{抹茶|まっちゃ}ラテをください", "A matcha latte, please."],
["drinks", "4", "ホット", "hot (drink)", "n", "ホットでお{願|ねが}いします", "Hot, please."],
["drinks", "4", "アイス", "iced (drink); ice cream", "n", "アイスでお{願|ねが}いします", "Iced, please."],
["drinks", "3", "オーツミルク", "oat milk", "n", "オーツミルクに{変更|へんこう}できますか", "Can I switch to oat milk?"],
["drinks", "3", "{豆乳|とうにゅう}", "soy milk", "n", "{豆乳|とうにゅう}でお{願|ねが}いします", "With soy milk, please."],
["drinks", "2", "{低脂肪|ていしぼう}", "low-fat", "n", "{低脂肪|ていしぼう}ミルクでお{願|ねが}いします", "With low-fat milk, please."],
["drinks", "4", "{砂糖|さとう}", "sugar", "n", "{砂糖|さとう}なしでお{願|ねが}いします", "No sugar, please."],
["drinks", "3", "シロップ", "syrup", "n", "シロップ{少|すく}なめでお{願|ねが}いします", "Less syrup, please."],
["drinks", "3", "デカフェ", "decaf", "n", "デカフェはありますか", "Do you have decaf?"],
["drinks", "3", "ショット", "shot (of espresso)", "n", "ショット{追加|ついか}でお{願|ねが}いします", "An extra shot, please."],
["drinks", "3", "ホイップ", "whipped cream", "n", "ホイップなしでお{願|ねが}いします", "No whipped cream, please."],
["drinks", "4", "{氷|こおり}", "ice", "n", "{氷|こおり}{少|すく}なめでお{願|ねが}いします", "Light ice, please."],
["drinks", "3", "ハイボール", "highball (whisky soda)", "n", "ハイボール、{濃|こ}いめでお{願|ねが}いします", "A strong highball, please."],
["drinks", "3", "レモンサワー", "lemon sour", "n", "レモンサワーを{二|ふた}つお{願|ねが}いします", "Two lemon sours, please."],
["drinks", "3", "{梅酒|うめしゅ}", "plum wine", "n", "{梅酒|うめしゅ}のロックをください", "Plum wine on the rocks, please."],
["drinks", "2", "{焼酎|しょうちゅう}", "shochu", "n", "{芋焼酎|いもじょうちゅう}のお{湯割|ゆわ}りをお{願|ねが}いします", "Sweet-potato shochu with hot water, please."],
["drinks", "3", "ロック", "on the rocks", "n", "ロックでお{願|ねが}いします", "On the rocks, please."],
["drinks", "2", "ソーダ{割|わ}り", "mixed with soda", "n", "{梅酒|うめしゅ}のソーダ{割|わ}りにします", "I'll have plum wine with soda."],
["drinks", "2", "{水割|みずわ}り", "mixed with water", "n", "{焼酎|しょうちゅう}の{水割|みずわ}りをください", "Shochu with water, please."],
["drinks", "2", "お{湯割|ゆわ}り", "mixed with hot water", "n", "{寒|さむ}いのでお{湯割|ゆわ}りにします", "It's cold, so I'll have it with hot water."],
["drinks", "3", "ドリンクバー", "self-serve drinks bar", "n", "ドリンクバーをつけますか", "Would you like to add the drinks bar?"],
["drinks", "3", "ラテ", "latte", "n", "ラテのLでお{願|ねが}いします", "A large latte, please."],
["drinks", "4", "ティー", "tea (Western-style)", "n", "アイスティーをお{願|ねが}いします", "An iced tea, please."],
["drinks", "4", "お{湯|ゆ}", "hot water", "n", "お{湯|ゆ}をもらえますか", "Could I get some hot water?"],
["drinks", "2", "{芋焼酎|いもじょうちゅう}", "sweet-potato shochu", "n", "{芋焼酎|いもじょうちゅう}のロックをください", "Sweet-potato shochu on the rocks, please."],
["drinks", "2", "{麦焼酎|むぎじょうちゅう}", "barley shochu", "n", "{麦焼酎|むぎじょうちゅう}の{水割|みずわ}りをください", "Barley shochu with water, please."],
["drinks", "5", "{牛乳|ぎゅうにゅう}", "milk", "n", "{牛乳|ぎゅうにゅう}を{入|い}れますか", "Do you take milk?"],
["eatout", "3", "{定食|ていしょく}", "set meal", "n", "{日替|ひが}わり{定食|ていしょく}にします", "I'll have the daily set meal."],
["eatout", "3", "{食|た}べ{放題|ほうだい}", "all-you-can-eat", "n", "{食|た}べ{放題|ほうだい}は{九十分|きゅうじゅっぷん}です", "All-you-can-eat is 90 minutes."],
["eatout", "3", "{大盛|おおも}り", "large portion", "n", "{大盛|おおも}りは{無料|むりょう}ですか", "Is a large portion free?"],
["eatout", "3", "{少|すく}なめ", "a little less", "n", "ご{飯|はん}{少|すく}なめでお{願|ねが}いします", "Less rice, please."],
["eatout", "3", "{多|おお}め", "a little more", "n", "ネギ{多|おお}めでお{願|ねが}いします", "Extra green onions, please."],
["eatout", "3", "〜{抜|ぬ}き", "without …, hold the …", "n", "わさび{抜|ぬ}きにできますか", "Can you make it without wasabi?"],
["eatout", "3", "{辛|から}さ", "spiciness", "n", "{辛|から}さを{選|えら}べます", "You can choose the spice level."],
["eatout", "2", "{控|ひか}えめ", "toned down, light on", "ana", "{辛|から}さ{控|ひか}えめでお{願|ねが}いします", "Mild, please."],
["eatout", "2", "かため", "on the firm side", "n", "{麺|めん}はかためが{好|す}きです", "I like my noodles firm."],
["eatout", "2", "{濃|こ}いめ", "on the strong side", "n", "{味|あじ}{濃|こ}いめでお{願|ねが}いします", "Rich flavor, please."],
["eatout", "2", "{薄|うす}め", "on the weak/light side", "n", "{味|あじ}{薄|うす}めでお{願|ねが}いします", "Light flavor, please."],
["eatout", "3", "トッピング", "topping", "vn", "トッピングに{味玉|あじたま}をお{願|ねが}いします", "A seasoned egg as a topping, please."],
["eatout", "3", "{追加|ついか}", "extra, add-on", "vn", "ショットを{追加|ついか}できますか", "Can I add a shot?"],
["eatout", "2", "{替玉|かえだま}", "extra noodles (refill)", "n", "{替玉|かえだま}お{願|ねが}いします", "Extra noodles, please."],
["eatout", "4", "お{箸|はし}", "chopsticks", "n", "お{箸|はし}を{一膳|いちぜん}お{願|ねが}いします", "One pair of chopsticks, please."],
["eatout", "4", "スプーン", "spoon", "n", "スプーンをもらえますか", "Could I get a spoon?"],
["eatout", "4", "フォーク", "fork", "n", "フォークはありますか", "Do you have a fork?"],
["eatout", "3", "コース", "set course (meal)", "n", "コースでお{願|ねが}いします", "The set course, please."],
["eatout", "5", "メニュー", "menu", "n", "{英語|えいご}のメニューはありますか", "Do you have an English menu?"],
["eatout", "3", "カウンター{席|せき}", "counter seat", "n", "カウンター{席|せき}でもいいですか", "Is the counter OK?"],
["eatout", "3", "テーブル{席|せき}", "table seat", "n", "テーブル{席|せき}は{空|あ}いていますか", "Is a table free?"],
["eatout", "2", "{個室|こしつ}", "private room", "n", "{個室|こしつ}を{予約|よやく}したいです", "I'd like to book a private room."],
["eatout", "2", "{子|こ}ども{連|づ}れ", "with children", "n", "{子|こ}ども{連|づ}れでも{大丈夫|だいじょうぶ}ですか", "Is it OK to come with kids?"],
["eatout", "4", "ランチ", "lunch", "n", "ランチセットはありますか", "Do you have a lunch set?"],
["eatout", "3", "テイクアウト", "takeout", "vn", "テイクアウトできますか", "Can I get it to go?"],
["eatout", "3", "ラストオーダー", "last order", "n", "ラストオーダーは{何時|なんじ}ですか", "When is last order?"],
["eatout", "3", "バイキング", "all-you-can-eat buffet", "n", "{朝食|ちょうしょく}はバイキングです", "Breakfast is a buffet."],
["eatout", "4", "{予約|よやく}", "reservation, booking", "vn", "{七時|しちじ}に{予約|よやく}したいです", "I'd like to book for seven."],
["eatout", "4", "{席|せき}", "seat", "n", "{席|せき}は{空|あ}いていますか", "Are there seats free?"],
["eatout", "3", "{辛|から}め", "on the spicy side", "n", "{辛|から}めでお{願|ねが}いします", "Extra spicy, please."],
["eatout", "2", "{食物|しょくもつ}アレルギー", "food allergy", "n", "{食物|しょくもつ}アレルギーがあります", "I have a food allergy."],
["eatout", "3", "カウンター", "counter", "n", "カウンターでもいいですか", "Is the counter OK?"],
["eatout", "4", "テーブル", "table", "n", "テーブルを{拭|ふ}いてもらえますか", "Could you wipe the table?"],
["transport", "5", "{電車|でんしゃ}", "train", "n", "{電車|でんしゃ}で{行|い}きます", "I'll go by train."],
["transport", "5", "{地下鉄|ちかてつ}", "subway", "n", "{地下鉄|ちかてつ}が{便利|べんり}です", "The subway is convenient."],
["transport", "5", "バス", "bus", "n", "バス{停|てい}はどこですか", "Where's the bus stop?"],
["transport", "5", "{切符|きっぷ}", "ticket", "n", "{切符|きっぷ}をなくしました", "I lost my ticket."],
["transport", "5", "{空港|くうこう}", "airport", "n", "{空港|くうこう}までどのくらいですか", "How long to the airport?"],
["transport", "5", "{飛行機|ひこうき}", "plane", "n", "{飛行機|ひこうき}が{遅|おく}れています", "The flight is delayed."],
["transport", "5", "{荷物|にもつ}", "luggage", "n", "{荷物|にもつ}を{預|あず}けられますか", "Can I leave my luggage?"],
["transport", "4", "{新幹線|しんかんせん}", "bullet train", "n", "{新幹線|しんかんせん}で{大阪|おおさか}へ{行|い}きます", "I'm taking the shinkansen to Osaka."],
["transport", "4", "{乗|の}り{換|か}え", "transfer", "n", "{乗|の}り{換|か}えは{一回|いっかい}です", "There's one transfer."],
["transport", "4", "{終電|しゅうでん}", "last train", "n", "{終電|しゅうでん}は{何時|なんじ}ですか", "What time is the last train?"],
["transport", "4", "{特急|とっきゅう}", "limited express", "n", "{特急|とっきゅう}は{止|と}まりません", "The limited express doesn't stop here."],
["transport", "4", "{各駅停車|かくえきていしゃ}", "local train (all stops)", "n", "{各駅停車|かくえきていしゃ}に{乗|の}ってください", "Take the local train."],
["transport", "4", "{指定席|していせき}", "reserved seat", "n", "{指定席|していせき}を{取|と}りました", "I got a reserved seat."],
["transport", "4", "{自由席|じゆうせき}", "non-reserved seat", "n", "{自由席|じゆうせき}は{何号車|なんごうしゃ}ですか", "Which cars are non-reserved?"],
["transport", "4", "{片道|かたみち}", "one way", "n", "{片道|かたみち}でお{願|ねが}いします", "One way, please."],
["transport", "4", "{往復|おうふく}", "round trip", "n", "{往復|おうふく}で{買|か}うと{安|やす}いです", "A round trip is cheaper."],
["transport", "3", "{遅延|ちえん}", "delay", "n", "{人身事故|じんしんじこ}で{遅延|ちえん}しています", "There's a delay due to an accident."],
["transport", "3", "{運休|うんきゅう}", "service canceled", "n", "{台風|たいふう}で{運休|うんきゅう}です", "Service is canceled due to the typhoon."],
["transport", "3", "{満席|まんせき}", "fully booked (seats)", "n", "{次|つぎ}の{便|びん}は{満席|まんせき}です", "The next flight is full."],
["transport", "3", "{乗|の}り{過|す}ごす", "to miss your stop", "v1", "{寝|ね}ていて{乗|の}り{過|す}ごしました", "I fell asleep and missed my stop."],
["transport", "2", "グリーン{車|しゃ}", "Green Car (first class)", "n", "グリーン{車|しゃ}は{高|たか}いです", "The Green Car is expensive."],
["transport", "3", "{窓側|まどがわ}", "window side", "n", "{窓側|まどがわ}の{席|せき}がいいです", "I'd like a window seat."],
["transport", "3", "{通路側|つうろがわ}", "aisle side", "n", "{通路側|つうろがわ}でお{願|ねが}いします", "An aisle seat, please."],
["transport", "2", "{隣同士|となりどうし}", "next to each other", "n", "{隣同士|となりどうし}の{席|せき}は{空|あ}いていますか", "Are there seats together?"],
["transport", "3", "{乗|の}り{場|ば}", "boarding area, stand", "n", "タクシー{乗|の}り{場|ば}はどこですか", "Where's the taxi stand?"],
["transport", "4", "バス{停|てい}", "bus stop", "n", "バス{停|てい}まで{歩|ある}いて{五分|ごふん}です", "It's a five-minute walk to the bus stop."],
["transport", "3", "トランク", "car trunk; suitcase", "n", "トランクを{開|あ}けてもらえますか", "Could you open the trunk?"],
["transport", "2", "{交通系|こうつうけい}IC", "transit IC card (Suica etc.)", "n", "{交通系|こうつうけい}ICで{払|はら}えますか", "Can I pay with a transit IC card?"],
["transport", "4", "{乗|の}り{物|もの}", "vehicle, ride", "n", "{乗|の}り{物|もの}に{弱|よわ}いです", "I get motion sick easily."],
["transport", "5", "タクシー", "taxi", "n", "タクシーを{呼|よ}んでもらえますか", "Could you call me a taxi?"],
["transport", "4", "ホーム", "platform", "n", "{三番|さんばん}ホームはどこですか", "Where's platform 3?"],
["transport", "3", "レンタカー", "rental car", "n", "レンタカーを{借|か}りたいです", "I'd like to rent a car."],
["transport", "3", "コインロッカー", "coin locker", "n", "コインロッカーはどこですか", "Where are the coin lockers?"],
["transport", "3", "ガソリンスタンド", "gas station", "n", "ガソリンスタンドを{探|さが}しています", "I'm looking for a gas station."],
["transport", "3", "フライト", "flight", "n", "フライトが{遅|おく}れています", "The flight is delayed."],
["transport", "3", "ゲート", "(boarding) gate", "n", "{搭乗|とうじょう}ゲートは{何番|なんばん}ですか", "What's the boarding gate number?"],
["transport", "2", "〜{系|けい}", "… type, … related", "n", "{交通系|こうつうけい}ICカードは{使|つか}えますか", "Can I use a transit IC card?"],
["transport", "5", "{車|くるま}", "car", "n", "{車|くるま}で{行|い}きます", "I'll go by car."],
["transport", "5", "{自転車|じてんしゃ}", "bicycle", "n", "{自転車|じてんしゃ}を{借|か}りたいです", "I'd like to rent a bike."],
["transport", "5", "{歩|ある}く", "to walk", "v1", "{駅|えき}まで{歩|ある}きます", "I'll walk to the station."],
["transport", "5", "{乗|の}る", "to ride, get on", "v1", "{次|つぎ}の{電車|でんしゃ}に{乗|の}ります", "I'll take the next train."],
["transport", "5", "{降|お}りる", "to get off", "v2", "{次|つぎ}で{降|お}ります", "I'm getting off at the next stop."],
["transport", "4", "{運転|うんてん}", "driving", "vn", "{日本|にほん}で{運転|うんてん}できますか", "Can I drive in Japan?"],
["transport", "4", "{駐車場|ちゅうしゃじょう}", "parking lot", "n", "{駐車場|ちゅうしゃじょう}はありますか", "Is there parking?"],
["transport", "4", "{時刻表|じこくひょう}", "schedule, timetable", "n", "{時刻表|じこくひょう}を{見|み}ます", "I'll check the schedule."],
["transport", "3", "{始発|しはつ}", "first train", "n", "{始発|しはつ}で{帰|かえ}ります", "I'll go home on the first train."],
["transport", "3", "{快速|かいそく}", "rapid train", "n", "{快速|かいそく}は{速|はや}いです", "The rapid is faster."],
["transport", "3", "{渋滞|じゅうたい}", "traffic jam", "n", "{道|みち}が{渋滞|じゅうたい}しています", "The roads are jammed."],
["transport", "3", "{車両|しゃりょう}", "train car", "n", "{女性専用|じょせいせんよう}{車両|しゃりょう}", "Women-only car"],
["transport", "2", "{経由|けいゆ}", "via", "n", "{名古屋|なごや}{経由|けいゆ}で{行|い}きます", "I'll go via Nagoya."],
["transport", "2", "{振替輸送|ふりかえゆそう}", "alternative transport (during disruption)", "n", "{振替輸送|ふりかえゆそう}を{行|おこな}っています", "Alternative transport is running."],
["transport", "1", "{見合|みあ}わせ", "suspension (of service)", "n", "{運転|うんてん}を{見合|みあ}わせています", "Service is suspended."],
["money", "5", "{高|たか}い", "expensive; tall", "ai", "ちょっと{高|たか}いですね", "It's a bit pricey."],
["money", "5", "{安|やす}い", "cheap", "ai", "この{店|みせ}は{安|やす}いです", "This shop is cheap."],
["money", "5", "お{金|かね}", "money", "n", "お{金|かね}を{下|お}ろしたいです", "I want to withdraw money."],
["money", "5", "{財布|さいふ}", "wallet", "n", "{財布|さいふ}を{落|お}としました", "I dropped my wallet."],
["money", "5", "{買|か}い{物|もの}", "shopping", "n", "{買|か}い{物|もの}に{行|い}きます", "I'm going shopping."],
["money", "5", "お{土産|みやげ}", "souvenir", "n", "お{土産|みやげ}を{探|さが}しています", "I'm looking for souvenirs."],
["money", "4", "{現金|げんきん}", "cash", "n", "{現金|げんきん}だけですか", "Cash only?"],
["money", "4", "{値段|ねだん}", "price", "n", "{値段|ねだん}が{書|か}いてありません", "There's no price on it."],
["money", "4", "{税込|ぜいこみ}", "tax included", "n", "{税込|ぜいこみ}{千円|せんえん}です", "It's 1,000 yen including tax."],
["money", "4", "{免税|めんぜい}", "tax-free", "n", "{免税|めんぜい}カウンターはどこですか", "Where's the tax-free counter?"],
["money", "4", "{割引|わりびき}", "discount", "n", "{学生|がくせい}{割引|わりびき}はありますか", "Is there a student discount?"],
["money", "4", "{試着|しちゃく}", "trying on clothes", "vn", "{試着|しちゃく}してもいいですか", "May I try it on?"],
["money", "4", "{売|う}り{切|き}れ", "sold out", "n", "{今日|きょう}はもう{売|う}り{切|き}れです", "It's already sold out today."],
["money", "4", "{袋|ふくろ}", "bag", "n", "{袋|ふくろ}はいりません", "I don't need a bag."],
["money", "4", "{両替|りょうがえ}", "currency exchange", "vn", "どこで{両替|りょうがえ}できますか", "Where can I exchange money?"],
["money", "3", "お{釣|つ}り", "change (money back)", "n", "お{釣|つり}が{足|た}りません", "The change is short."],
["money", "3", "{定価|ていか}", "list price", "n", "{定価|ていか}より{安|やす}いです", "It's cheaper than list price."],
["money", "3", "{支払|しはら}い", "payment", "n", "お{支払|しはら}いはカードでお{願|ねが}いします", "I'll pay by card."],
["money", "3", "{割|わ}り{勘|かん}", "splitting the bill", "n", "{割|わ}り{勘|かん}にしましょう", "Let's split the bill."],
["money", "3", "{品切|しなぎ}れ", "out of stock", "n", "そのサイズは{品切|しなぎ}れです", "That size is out of stock."],
["money", "4", "カード", "card (credit, points, trading)", "n", "カードで{払|はら}えますか", "Can I pay by card?"],
["money", "4", "レシート", "receipt", "n", "レシートは{大丈夫|だいじょうぶ}です", "I don't need the receipt."],
["money", "2", "{取|と}り{置|お}き", "holding an item for later", "vn", "{明日|あした}まで{取|と}り{置|お}きできますか", "Can you hold it until tomorrow?"],
["money", "2", "{買取|かいとり}", "buying from customers", "vn", "{買取|かいとり}カウンターはどこですか", "Where's the buy counter?"],
["money", "4", "セール", "sale", "n", "{今|いま}セール{中|ちゅう}ですか", "Is there a sale on now?"],
["money", "3", "ポイントカード", "points card", "n", "ポイントカードは{持|も}っていません", "I don't have a points card."],
["money", "3", "クーポン", "coupon", "n", "このクーポンは{使|つか}えますか", "Can I use this coupon?"],
["money", "3", "キャッシュレス", "cashless", "n", "キャッシュレス{決済|けっさい}はできますか", "Can I pay cashless?"],
["money", "3", "サイズ", "size", "n", "{他|ほか}のサイズはありますか", "Do you have other sizes?"],
["money", "5", "レジ", "cash register, checkout", "n", "レジはどこですか", "Where's the checkout?"],
["money", "5", "いくら", "how much", "n", "これはいくらですか", "How much is this?"],
["money", "5", "{売|う}る", "to sell", "v1", "どこで{売|う}っていますか", "Where do they sell it?"],
["money", "4", "{払|はら}う", "to pay", "v1", "カードで{払|はら}います", "I'll pay by card."],
["money", "4", "{領収書|りょうしゅうしょ}", "receipt (formal)", "n", "{領収書|りょうしゅうしょ}をください", "A receipt, please."],
["money", "4", "{返品|へんぴん}", "return (an item)", "vn", "{返品|へんぴん}できますか", "Can I return this?"],
["money", "4", "{取|と}り{替|か}える", "to swap (for another)", "v2", "サイズを{取|と}り{替|か}えられますか", "Can I swap the size?"],
["money", "3", "{在庫|ざいこ}", "stock", "n", "{在庫|ざいこ}はありますか", "Do you have it in stock?"],
["money", "3", "{手数料|てすうりょう}", "fee, commission", "n", "{手数料|てすうりょう}はかかりますか", "Is there a fee?"],
["money", "3", "{値下|ねさ}げ", "price cut", "vn", "{値下|ねさ}げしています", "It's been marked down."],
["money", "3", "{半額|はんがく}", "half price", "n", "{夜|よる}は{半額|はんがく}になります", "It's half price in the evening."],
["money", "3", "{福袋|ふくぶくろ}", "lucky bag", "n", "{正月|しょうがつ}に{福袋|ふくぶくろ}を{買|か}いました", "I bought a lucky bag at New Year."],
["money", "2", "{物価|ぶっか}", "cost of living", "n", "{東京|とうきょう}は{物価|ぶっか}が{高|たか}いです", "Tokyo is expensive to live in."],
["money", "2", "{円安|えんやす}", "weak yen", "n", "{円安|えんやす}で{買|か}い{物|もの}が{安|やす}いです", "Shopping's cheap with the weak yen."],
["money", "1", "{散財|さんざい}", "splurging", "vn", "{旅行|りょこう}で{散財|さんざい}しました", "I splurged on the trip."],
["verbs", "5", "{行|い}く", "to go", "v1", "{明日|あした}{浅草|あさくさ}に{行|い}きます", "I'm going to Asakusa tomorrow."],
["verbs", "5", "{来|く}る", "to come", "vk", "また{来|き}ます", "I'll come again."],
["verbs", "5", "{帰|かえ}る", "to go home, return", "v1", "そろそろ{帰|かえ}ります", "I'll head home soon."],
["verbs", "5", "{食|た}べる", "to eat", "v2", "{何|なに}を{食|た}べたいですか", "What do you want to eat?"],
["verbs", "5", "{飲|の}む", "to drink", "v1", "コーヒーを{飲|の}みませんか", "Shall we get coffee?"],
["verbs", "5", "{見|み}る", "to see, watch", "v2", "{毎晩|まいばん}アニメを{見|み}ます", "I watch anime every night."],
["verbs", "5", "{聞|き}く", "to listen; to ask", "v1", "{駅員|えきいん}さんに{聞|き}きました", "I asked the station staff."],
["verbs", "5", "{話|はな}す", "to speak", "v1", "{少|すこ}し{日本語|にほんご}を{話|はな}します", "I speak a little Japanese."],
["verbs", "5", "{買|か}う", "to buy", "v1", "{何|なに}を{買|か}いましたか", "What did you buy?"],
["verbs", "5", "{待|ま}つ", "to wait", "v1", "ちょっと{待|ま}ってください", "Please wait a moment."],
["verbs", "5", "{分|わ}かる", "to understand", "v1", "すみません、{分|わ}かりません", "Sorry, I don't understand."],
["verbs", "5", "する", "to do", "vs", "{何|なに}をしていますか", "What are you doing?"],
["verbs", "5", "ある", "to exist (things), have", "v1", "Wi-Fiはありますか", "Is there Wi-Fi?"],
["verbs", "5", "いる", "to exist (people/animals)", "v2", "{何人|なんにん}いますか", "How many people are there?"],
["verbs", "4", "{探|さが}す", "to look for", "v1", "{駅|えき}を{探|さが}しています", "I'm looking for the station."],
["verbs", "4", "{忘|わす}れる", "to forget; leave behind", "v2", "{傘|かさ}を{忘|わす}れました", "I left my umbrella."],
["verbs", "4", "{使|つか}う", "to use", "v1", "カードは{使|つか}えますか", "Can I use a card?"],
["verbs", "4", "{決|き}める", "to decide", "v2", "まだ{決|き}めていません", "I haven't decided yet."],
["verbs", "3", "{間|ま}に{合|あ}う", "to make it in time", "v1", "{終電|しゅうでん}に{間|ま}に{合|あ}いました", "I made the last train."],
["verbs", "3", "{頼|たの}む", "to order; to ask a favor", "v1", "{何|なに}を{頼|たの}みますか", "What are you ordering?"],
["verbs", "3", "{寄|よ}る", "to stop by", "v1", "{途中|とちゅう}でコンビニに{寄|よ}ってもらえますか", "Could we stop at a konbini on the way?"],
["verbs", "3", "{預|あず}かる", "to keep, look after (something for someone)", "v1", "{荷物|にもつ}を{預|あず}かってもらえますか", "Could you keep my bags?"],
["verbs", "3", "{預|あず}ける", "to leave (something) with someone", "v2", "フロントに{荷物|にもつ}を{預|あず}けました", "I left my bags at the front desk."],
["verbs", "4", "{止|と}める", "to stop (a car, etc.)", "v2", "ここで{止|と}めてください", "Please stop here."],
["verbs", "4", "{急|いそ}ぐ", "to hurry", "v1", "{急|いそ}いでいます", "I'm in a hurry."],
["verbs", "5", "{開|あ}ける", "to open", "v2", "{窓|まど}を{開|あ}けてもいいですか", "May I open the window?"],
["verbs", "3", "{効|き}く", "to work, be effective (medicine)", "v1", "この{薬|くすり}はよく{効|き}きます", "This medicine works well."],
["verbs", "4", "{住|す}む", "to live (somewhere)", "v1", "ニューヨークに{住|す}んでいます", "I live in New York."],
["verbs", "5", "{切|き}る", "to cut", "v1", "{少|すこ}しだけ{切|き}ってください", "Just cut a little, please."],
["verbs", "5", "{作|つく}る", "to make", "v1", "{前髪|まえがみ}を{作|つく}りたいです", "I'd like bangs."],
["verbs", "4", "{見|み}せる", "to show", "v2", "このカードを{見|み}せてもらえますか", "Could I see this card?"],
["verbs", "4", "{入|い}れる", "to put in", "v2", "{砂糖|さとう}を{入|い}れますか", "Do you take sugar?"],
["verbs", "3", "{減|へ}らす", "to reduce", "v1", "{量|りょう}を{減|へ}らしてください", "Please make it less."],
["verbs", "3", "{温|あたた}める", "to heat up", "v2", "{温|あたた}めますか", "Shall I heat it up?"],
["verbs", "4", "{空|あ}く", "to be free, become vacant", "v1", "{席|せき}は{空|あ}いていますか", "Is the seat free?"],
["verbs", "5", "{持|も}つ", "to hold, have", "v1", "{袋|ふくろ}は{持|も}っています", "I have a bag."],
["verbs", "4", "かかる", "to take (time, money)", "v1", "{駅|えき}までどのくらいかかりますか", "How long does it take to the station?"],
["verbs", "2", "{買|か}い{取|と}る", "to buy (from a customer)", "v1", "このカードを{買|か}い{取|と}ってもらえますか", "Would you buy this card?"],
["verbs", "4", "もらう", "to receive, get", "v1", "お{水|みず}をもらえますか", "Could I get some water?"],
["verbs", "3", "サボる", "to skip, slack off (from French sabotage)", "v1", "{今日|きょう}はジムをサボりました", "I skipped the gym today."],
["verbs", "3", "ググる", "to google", "v1", "{分|わ}からなかったらググってください", "If you don't know, google it."],
["verbs", "3", "メモする", "to make a note", "vs", "{住所|じゅうしょ}をメモしました", "I wrote down the address."],
["verbs", "3", "キャンセルする", "to cancel", "vs", "{予約|よやく}をキャンセルしたいです", "I'd like to cancel my reservation."],
["verbs", "5", "できる", "can, be able to", "v2", "カードで{払|はら}うことはできますか", "Is it possible to pay by card?"],
["verbs", "5", "{読|よ}む", "to read", "v1", "{漫画|まんが}を{読|よ}みます", "I read manga."],
["verbs", "5", "{書|か}く", "to write", "v1", "ここに{名前|なまえ}を{書|か}いてください", "Please write your name here."],
["verbs", "5", "{寝|ね}る", "to sleep", "v2", "{早|はや}く{寝|ね}ます", "I'll go to bed early."],
["verbs", "5", "{起|お}きる", "to wake up", "v2", "{六時|ろくじ}に{起|お}きました", "I woke up at six."],
["verbs", "5", "{教|おし}える", "to teach, tell", "v2", "{道|みち}を{教|おし}えてください", "Please tell me the way."],
["verbs", "5", "{入|はい}る", "to enter", "v1", "{入|はい}ってもいいですか", "May I come in?"],
["verbs", "4", "{届|とど}く", "to arrive (delivery)", "v1", "{荷物|にもつ}が{届|とど}きました", "The package arrived."],
["verbs", "4", "{手伝|てつだ}う", "to help", "v1", "{手伝|てつだ}いましょうか", "Shall I help?"],
["verbs", "4", "{泊|と}まる", "to stay overnight", "v1", "{旅館|りょかん}に{泊|と}まります", "I'm staying at a ryokan."],
["verbs", "3", "{迷|まよ}う", "to get lost; to hesitate", "v1", "どれにするか{迷|まよ}っています", "I can't decide which."],
["verbs", "3", "{諦|あきら}める", "to give up", "v2", "{諦|あきら}めないで", "Don't give up."],
["verbs", "3", "{比|くら}べる", "to compare", "v2", "{値段|ねだん}を{比|くら}べます", "I'll compare prices."],
["verbs", "2", "{見逃|みのが}す", "to miss (seeing)", "v1", "{最終回|さいしゅうかい}を{見逃|みのが}しました", "I missed the finale."],
["verbs", "2", "{振|ふ}り{込|こ}む", "to transfer (money)", "v1", "{銀行|ぎんこう}に{振|ふ}り{込|こ}みます", "I'll transfer it to the bank."],
["verbs", "1", "{賄|まかな}う", "to cover (costs), manage", "v1", "バイト{代|だい}で{旅費|りょひ}を{賄|まかな}います", "I cover travel costs with part-time pay."],
["adj", "5", "{大|おお}きい", "big", "ai", "{大|おお}きいサイズはありますか", "Do you have a bigger size?"],
["adj", "5", "{小|ちい}さい", "small", "ai", "{小|ちい}さいお{店|みせ}です", "It's a small place."],
["adj", "5", "{新|あたら}しい", "new", "ai", "{新|あたら}しいカフェができました", "A new café opened."],
["adj", "5", "{古|ふる}い", "old (things)", "ai", "{古|ふる}い{町並|まちな}みが{好|す}きです", "I like old streetscapes."],
["adj", "5", "{近|ちか}い", "near", "ai", "ホテルは{駅|えき}から{近|ちか}いです", "The hotel is close to the station."],
["adj", "5", "{遠|とお}い", "far", "ai", "ちょっと{遠|とお}いですね", "It's a bit far."],
["adj", "5", "{楽|たの}しい", "fun", "ai", "{旅行|りょこう}は{楽|たの}しかったです", "The trip was fun."],
["adj", "5", "{忙|いそが}しい", "busy", "ai", "{今週|こんしゅう}は{忙|いそが}しいです", "I'm busy this week."],
["adj", "5", "{有名|ゆうめい}", "famous", "ana", "{有名|ゆうめい}なラーメン{屋|や}です", "It's a famous ramen shop."],
["adj", "5", "{静|しず}か", "quiet", "ana", "{静|しず}かな{部屋|へや}がいいです", "I'd like a quiet room."],
["adj", "5", "きれい", "pretty; clean", "ana", "{夜景|やけい}がきれいですね", "The night view is beautiful."],
["adj", "5", "{便利|べんり}", "convenient", "ana", "コンビニは{便利|べんり}です", "Konbini are convenient."],
["adj", "5", "{大丈夫|だいじょうぶ}", "OK, fine; no thanks", "ana", "{大丈夫|だいじょうぶ}ですか", "Are you OK?"],
["adj", "4", "{混|こ}んでいる", "crowded", "v1", "{電車|でんしゃ}が{混|こ}んでいます", "The train is packed."],
["adj", "4", "{危|あぶ}ない", "dangerous; watch out!", "ai", "{危|あぶ}ない！", "Watch out!"],
["adj", "4", "{珍|めずら}しい", "rare, unusual", "ai", "{珍|めずら}しいカードですね", "That's a rare card."],
["adj", "4", "{懐|なつ}かしい", "nostalgic", "ai", "この{曲|きょく}、{懐|なつ}かしい！", "This song brings back memories!"],
["adj", "4", "{残念|ざんねん}", "a shame, too bad", "ana", "{休|やす}みなんて{残念|ざんねん}です", "What a shame it's closed."],
["adj", "3", "{素敵|すてき}", "lovely", "ana", "{素敵|すてき}なお{店|みせ}ですね", "What a lovely place."],
["adj", "3", "{美味|おい}しそう", "looks delicious", "ana", "{美味|おい}しそう！", "That looks delicious!"],
["adj", "4", "{短|みじか}い", "short", "ai", "{短|みじか}くしてください", "Please make it short."],
["adj", "4", "{長|なが}い", "long", "ai", "{長|なが}い{列|れつ}ですね", "That's a long line."],
["adj", "3", "{濃|こ}い", "strong, rich, thick", "ai", "{味|あじ}が{濃|こ}いです", "The flavor is strong."],
["adj", "3", "{薄|うす}い", "weak, thin, light", "ai", "このお{茶|ちゃ}は{薄|うす}いです", "This tea is weak."],
["adj", "3", "シンプル", "simple", "ana", "シンプルなデザインが{好|す}きです", "I like simple designs."],
["adj", "3", "ラッキー", "lucky", "ana", "{当|あ}たった！ラッキー！", "I won! Lucky!"],
["adj", "3", "リアル", "realistic; real life", "ana", "このフィギュア、リアルですね", "This figure is so realistic."],
["adj", "3", "ハンサム", "handsome", "ana", "{主人公|しゅじんこう}がハンサムです", "The main character is handsome."],
["adj", "5", "{暑|あつ}い", "hot (weather)", "ai", "{今日|きょう}は{暑|あつ}いです", "It's hot today."],
["adj", "5", "{寒|さむ}い", "cold (weather)", "ai", "{外|そと}は{寒|さむ}いです", "It's cold outside."],
["adj", "5", "{難|むずか}しい", "difficult", "ai", "{漢字|かんじ}は{難|むずか}しいです", "Kanji are hard."],
["adj", "5", "{簡単|かんたん}", "easy", "ana", "{簡単|かんたん}な{日本語|にほんご}でお{願|ねが}いします", "In simple Japanese, please."],
["adj", "5", "{面白|おもしろ}い", "interesting, funny", "ai", "この{番組|ばんぐみ}は{面白|おもしろ}いです", "This show is funny."],
["adj", "4", "{賑|にぎ}やか", "lively", "ana", "{賑|にぎ}やかな{町|まち}ですね", "It's a lively town."],
["adj", "4", "{丁寧|ていねい}", "polite, careful", "ana", "{丁寧|ていねい}に{説明|せつめい}してくれました", "They explained carefully."],
["adj", "4", "{汚|きたな}い", "dirty", "ai", "{部屋|へや}が{汚|きたな}いです", "The room is dirty."],
["adj", "3", "{適当|てきとう}", "suitable; careless", "ana", "{適当|てきとう}でいいよ", "Whatever's fine."],
["adj", "3", "{贅沢|ぜいたく}", "luxurious", "ana", "{贅沢|ぜいたく}な{時間|じかん}でした", "It was a luxurious time."],
["adj", "3", "{地味|じみ}", "plain, low-key", "ana", "{地味|じみ}な{色|いろ}が{好|す}きです", "I like subdued colors."],
["adj", "3", "{派手|はで}", "flashy", "ana", "{派手|はで}なシャツですね", "That's a flashy shirt."],
["adj", "2", "{心地|ここち}よい", "pleasant, comfortable", "ai", "{心地|ここち}よい{風|かぜ}", "A pleasant breeze"],
["adj", "2", "{厳|きび}しい", "strict, harsh", "ai", "{規則|きそく}が{厳|きび}しいです", "The rules are strict."],
["adj", "1", "{趣|おもむき}がある", "tasteful, full of character", "v1", "{趣|おもむき}がある{町並|まちな}み", "A street with real character"],
["adv", "5", "とても", "very", "adv", "とても{美味|おい}しかったです", "It was very delicious."],
["adv", "5", "ちょっと", "a little; (hesitant 'well…')", "adv", "ちょっと{難|むずか}しいです", "That's a bit difficult."],
["adv", "5", "もう", "already; more", "adv", "もう{一回|いっかい}お{願|ねが}いします", "Once more, please."],
["adv", "5", "まだ", "still, not yet", "adv", "まだです", "Not yet."],
["adv", "5", "よく", "often; well", "adv", "よく{来|き}ますか", "Do you come here often?"],
["adv", "5", "ゆっくり", "slowly; take your time", "adv", "ゆっくり{話|はな}してください", "Please speak slowly."],
["adv", "5", "{一緒|いっしょ}に", "together", "adv", "{一緒|いっしょ}に{行|い}きませんか", "Shall we go together?"],
["adv", "5", "でも", "but", "conj", "{高|たか}いです。でも、{美味|おい}しいです", "It's expensive. But it's tasty."],
["adv", "5", "だから", "so, that's why", "conj", "だから{早|はや}く{来|き}ました", "That's why I came early."],
["adv", "4", "{多分|たぶん}", "probably", "adv", "{多分|たぶん}{大丈夫|だいじょうぶ}です", "It's probably fine."],
["adv", "4", "{絶対|ぜったい}", "definitely", "adv", "{絶対|ぜったい}また{来|き}ます", "I'll definitely come again."],
["adv", "4", "{全然|ぜんぜん}", "(not) at all", "adv", "{全然|ぜんぜん}{大丈夫|だいじょうぶ}です", "It's totally fine."],
["adv", "4", "{結構|けっこう}", "quite; (no thanks)", "adv", "{結構|けっこう}{混|こ}んでいますね", "It's pretty crowded."],
["adv", "4", "{初|はじ}めて", "for the first time", "adv", "{京都|きょうと}は{初|はじ}めてです", "It's my first time in Kyoto."],
["adv", "4", "やっぱり", "as expected; after all", "adv", "やっぱりラーメンにします", "I'll go with ramen after all."],
["adv", "4", "{急|きゅう}に", "suddenly", "adv", "{急|きゅう}に{雨|あめ}が{降|ふ}ってきました", "It suddenly started raining."],
["adv", "3", "なるべく", "as much as possible", "adv", "なるべく{早|はや}く{来|き}てください", "Come as early as you can."],
["adv", "3", "とりあえず", "for now, to start", "adv", "とりあえずビールで", "Beer to start."],
["adv", "3", "せっかく", "since (we went to the trouble)", "adv", "せっかくだから{食|た}べてみます", "Since I'm here, I'll try it."],
["adv", "3", "ついでに", "while you're at it", "adv", "ついでにお{土産|みやげ}も{買|か}います", "I'll grab souvenirs while I'm at it."],
["adv", "4", "どうやって", "how, by what means", "adv", "{駅|えき}までどうやって{行|い}けばいいですか", "How do I get to the station?"],
["adv", "4", "どのくらい", "how much / how long", "adv", "どのくらいかかりますか", "How long does it take?"],
["adv", "3", "そのまま", "as it is", "adv", "{前髪|まえがみ}はそのままでお{願|ねが}いします", "Leave the bangs as they are, please."],
["adv", "3", "まだまだ", "still far from it, not yet", "adv", "{日本語|にほんご}はまだまだです", "My Japanese still has a long way to go."],
["adv", "4", "くらい", "about, around", "adv", "{三|さん}センチくらい{切|き}ってください", "Cut about 3 cm, please."],
["adv", "5", "すぐ", "right away", "adv", "すぐ{行|い}きます", "I'll go right away."],
["adv", "5", "{少|すこ}し", "a little", "adv", "{少|すこ}し{待|ま}ってください", "Please wait a little."],
["adv", "5", "{全部|ぜんぶ}", "all", "n", "{全部|ぜんぶ}でいくらですか", "How much for everything?"],
["adv", "5", "それから", "and then", "conj", "それから{京都|きょうと}に{行|い}きました", "Then I went to Kyoto."],
["adv", "4", "{特|とく}に", "especially", "adv", "{特|とく}にないです", "Nothing in particular."],
["adv", "4", "{必|かなら}ず", "without fail", "adv", "{必|かなら}ず{連絡|れんらく}します", "I'll definitely contact you."],
["adv", "4", "ちゃんと", "properly", "adv", "ちゃんと{寝|ね}てください", "Get proper sleep."],
["adv", "4", "なかなか", "quite; (not) easily", "adv", "なかなか{来|こ}ないですね", "It's taking a while to come."],
["adv", "3", "わざわざ", "going to the trouble", "adv", "わざわざありがとうございます", "Thank you for going out of your way."],
["adv", "3", "さすがに", "as you'd expect, even so", "adv", "さすがに{疲|つか}れました", "Unsurprisingly, I'm tired."],
["adv", "3", "ところで", "by the way", "conj", "ところで、{明日|あした}は{暇|ひま}？", "By the way, are you free tomorrow?"],
["adv", "3", "むしろ", "rather", "adv", "むしろ{安|やす}いと{思|おも}います", "If anything, I think it's cheap."],
["adv", "2", "いよいよ", "at last", "adv", "いよいよ{明日|あした}{出発|しゅっぱつ}です", "We finally leave tomorrow."],
["adv", "2", "あいにく", "unfortunately", "adv", "あいにく{満席|まんせき}です", "Unfortunately we're full."],
["adv", "1", "{概|がい}して", "generally", "adv", "{概|がい}して{親切|しんせつ}な{人|ひと}が{多|おお}い", "People are generally kind."],
["emo", "5", "{嬉|うれ}しい", "happy, glad", "ai", "{会|あ}えて{嬉|うれ}しいです", "I'm happy to see you."],
["emo", "5", "{悲|かな}しい", "sad", "ai", "{悲|かな}しい{話|はなし}ですね", "That's a sad story."],
["emo", "5", "{好|す}き", "to like", "ana", "このキャラが{好|す}きです", "I like this character."],
["emo", "5", "{嫌|きら}い", "to dislike", "ana", "{虫|むし}が{嫌|きら}いです", "I hate bugs."],
["emo", "4", "{怖|こわ}い", "scary", "ai", "この{映画|えいが}、{怖|こわ}い！", "This movie is scary!"],
["emo", "4", "{寂|さび}しい", "lonely", "ai", "{帰|かえ}るのが{寂|さび}しいです", "I'm sad to leave."],
["emo", "4", "びっくりする", "to be surprised", "vs", "{本当|ほんとう}にびっくりしました", "I was really surprised."],
["emo", "4", "{恥|は}ずかしい", "embarrassing, shy", "ai", "{日本語|にほんご}を{話|はな}すのは{恥|は}ずかしいです", "I'm shy about speaking Japanese."],
["emo", "4", "{心配|しんぱい}", "worry", "vn", "{心配|しんぱい}しないでください", "Don't worry."],
["emo", "4", "{安心|あんしん}", "relief", "vn", "それを{聞|き}いて{安心|あんしん}しました", "I'm relieved to hear that."],
["emo", "4", "{感動|かんどう}", "being moved", "vn", "ラストシーンに{感動|かんどう}しました", "The last scene moved me."],
["emo", "3", "{悔|くや}しい", "frustrating (after losing)", "ai", "{負|ま}けて{悔|くや}しい！", "I'm so annoyed I lost!"],
["emo", "3", "{羨|うらや}ましい", "envious", "ai", "{羨|うらや}ましいです", "I'm jealous!"],
["emo", "3", "{緊張|きんちょう}", "nerves, tension", "vn", "すごく{緊張|きんちょう}しています", "I'm really nervous."],
["emo", "3", "{面倒|めんどう}くさい", "what a hassle", "ai", "{面倒|めんどう}くさいな", "Ugh, what a pain."],
["emo", "3", "{切|せつ}ない", "bittersweet, heartrending", "ai", "{切|せつ}ない{話|はなし}だね", "It's a heartbreaking story."],
["emo", "3", "ほっとする", "to feel relieved", "vs", "{間|ま}に{合|あ}ってほっとしました", "I was relieved I made it."],
["emo", "3", "イライラする", "to be irritated", "vs", "{待|ま}たされてイライラしました", "I got annoyed waiting."],
["emo", "3", "ドキドキする", "heart pounding", "vs", "{試合|しあい}の{前|まえ}はドキドキします", "My heart pounds before a match."],
["emo", "3", "わくわくする", "to be excited", "vs", "{明日|あした}の{旅行|りょこう}、わくわくします", "I'm excited about tomorrow's trip."],
["emo", "5", "はじめまして", "nice to meet you (first meeting)", "int", "はじめまして、よろしくお{願|ねが}いします", "Nice to meet you."],
["emo", "5", "よろしくお{願|ねが}いします", "nice to meet you; thanks in advance", "int", "これからよろしくお{願|ねが}いします", "I look forward to working with you."],
["emo", "3", "ショック", "shock", "n", "{売|う}り{切|き}れでショックでした", "I was gutted it was sold out."],
["emo", "3", "テンション", "energy, mood (hype)", "n", "テンションが{上|あ}がります！", "I'm so hyped!"],
["emo", "3", "ストレス{発散|はっさん}", "stress relief", "n", "カラオケはストレス{発散|はっさん}になります", "Karaoke is good stress relief."],
["emo", "5", "すみません", "excuse me; sorry; thanks", "int", "すみません、{駅|えき}はどこですか", "Excuse me, where's the station?"],
["emo", "5", "{楽|たの}しみ", "looking forward to", "n", "{旅行|りょこう}が{楽|たの}しみです", "I'm looking forward to the trip."],
["emo", "5", "{大好|だいす}き", "love (a thing)", "ana", "{日本|にほん}が{大好|だいす}きです", "I love Japan."],
["emo", "4", "{困|こま}る", "to be in trouble", "v1", "{困|こま}っています", "I'm in a bit of trouble."],
["emo", "4", "{驚|おどろ}く", "to be surprised", "v1", "{安|やす}さに{驚|おどろ}きました", "I was surprised how cheap it was."],
["emo", "4", "{怒|おこ}る", "to get angry", "v1", "{怒|おこ}らないでください", "Please don't be angry."],
["emo", "4", "{泣|な}く", "to cry", "v1", "{映画|えいが}で{泣|な}きました", "I cried at the movie."],
["emo", "4", "{笑|わら}う", "to laugh", "v1", "みんな{笑|わら}っていました", "Everyone was laughing."],
["emo", "3", "{退屈|たいくつ}", "bored", "ana", "{退屈|たいくつ}な{会議|かいぎ}", "A boring meeting"],
["emo", "3", "{落|お}ち{込|こ}む", "to feel down", "v1", "{少|すこ}し{落|お}ち{込|こ}んでいます", "I'm feeling a bit down."],
["emo", "3", "{気|き}まずい", "awkward", "ai", "{気|き}まずい{雰囲気|ふんいき}", "An awkward atmosphere"],
["emo", "3", "{照|て}れる", "to get bashful", "v2", "{褒|ほ}められて{照|て}れました", "I got shy when complimented."],
["emo", "2", "{感激|かんげき}", "deeply moved", "vn", "{本物|ほんもの}に{会|あ}えて{感激|かんげき}しました", "I was thrilled to meet them in person."],
["emo", "2", "もどかしい", "frustrating (can't express)", "ai", "{言|い}いたいことが{言|い}えなくてもどかしい", "It's frustrating not being able to say what I mean."],
["emo", "2", "{虚|むな}しい", "empty, futile", "ai", "{虚|むな}しい{気持|きも}ち", "An empty feeling"],
["emo", "1", "{感慨深|かんがいぶか}い", "deeply moving (reflective)", "ai", "{十年|じゅうねん}ぶりの{日本|にほん}は{感慨深|かんがいぶか}いです", "Japan after ten years is very moving."],
["anime", "5", "{映画|えいが}", "movie", "n", "{映画|えいが}を{見|み}に{行|い}きましょう", "Let's go see a movie."],
["anime", "5", "{歌|うた}", "song", "n", "この{歌|うた}、{知|し}っていますか", "Do you know this song?"],
["anime", "4", "{主人公|しゅじんこう}", "main character", "n", "{主人公|しゅじんこう}が{強|つよ}すぎます", "The protagonist is too strong."],
["anime", "4", "{声優|せいゆう}", "voice actor", "n", "{好|す}きな{声優|せいゆう}は{誰|だれ}ですか", "Who's your favorite voice actor?"],
["anime", "4", "{番組|ばんぐみ}", "TV program", "n", "{面白|おもしろ}い{番組|ばんぐみ}ですね", "It's a funny show."],
["anime", "4", "{最終回|さいしゅうかい}", "final episode", "n", "{昨日|きのう}が{最終回|さいしゅうかい}でした", "Yesterday was the final episode."],
["anime", "4", "{原作|げんさく}", "original work (manga/novel)", "n", "{原作|げんさく}の{漫画|まんが}も{読|よ}みました", "I read the original manga too."],
["anime", "3", "{推|お}し", "your favorite (idol, character)", "n", "{私|わたし}の{推|お}しはこの{子|こ}です", "This one's my favorite."],
["anime", "3", "{聖地巡礼|せいちじゅんれい}", "visiting real anime locations", "n", "{聖地巡礼|せいちじゅんれい}で{来|き}ました", "I came to visit the anime locations."],
["anime", "3", "ネタバレ", "spoiler", "n", "ネタバレしないで！", "No spoilers!"],
["anime", "3", "{伏線|ふくせん}", "foreshadowing", "n", "{伏線|ふくせん}がすごい", "The foreshadowing is amazing."],
["anime", "3", "{神回|かみかい}", "amazing episode", "n", "{今週|こんしゅう}は{神回|かみかい}だった", "This week's episode was incredible."],
["anime", "3", "{実写化|じっしゃか}", "live-action adaptation", "n", "{実写化|じっしゃか}が{決|き}まりました", "A live-action version was announced."],
["anime", "3", "マジ", "seriously (slang)", "ana", "マジで？", "Seriously?"],
["anime", "3", "やばい", "crazy (good or bad)", "ai", "これ、やばい！", "This is insane!"],
["anime", "3", "うざい", "annoying (rude)", "ai", "{広告|こうこく}がうざい", "These ads are so annoying."],
["anime", "3", "ガチ", "for real, hardcore (slang)", "ana", "ガチで{好|す}き", "I seriously love it."],
["anime", "3", "エモい", "emotional, nostalgic (slang)", "ai", "この{景色|けしき}、エモい", "This view hits different."],
["anime", "2", "{尊|とうと}い", "precious (fan slang: too good)", "ai", "この{二人|ふたり}、{尊|とうと}い…", "These two are just too precious…"],
["anime", "2", "{中二病|ちゅうにびょう}", "'eighth-grader syndrome' (edgy fantasies)", "n", "{中二病|ちゅうにびょう}っぽいセリフ", "A very edgy, chuunibyou line"],
["anime", "4", "アニメ", "anime", "n", "{好|す}きなアニメは{何|なん}ですか", "What's your favorite anime?"],
["anime", "3", "コスプレ", "cosplay", "vn", "イベントでコスプレしました", "I cosplayed at an event."],
["anime", "3", "フィギュア", "figure (collectible)", "n", "このフィギュアはいくらですか", "How much is this figure?"],
["anime", "3", "オープニング", "opening (theme song)", "n", "オープニングの{曲|きょく}が{好|す}きです", "I like the opening song."],
["anime", "3", "エンディング", "ending (theme song)", "n", "エンディングで{泣|な}きました", "I cried at the ending."],
["anime", "3", "キャラ", "character", "n", "{推|お}しキャラは{誰|だれ}ですか", "Who's your favorite character?"],
["anime", "5", "{漫画|まんが}{家|か}", "manga artist", "n", "{好|す}きな{漫画家|まんがか}は{誰|だれ}ですか", "Who's your favorite manga artist?"],
["anime", "4", "{続|つづ}き", "continuation, sequel", "n", "{続|つづ}きが{気|き}になる", "I need to know what happens next."],
["anime", "4", "{字幕|じまく}", "subtitles", "n", "{字幕|じまく}なしで{見|み}たいです", "I want to watch without subtitles."],
["anime", "4", "{吹|ふ}き{替|か}え", "dub", "n", "{吹|ふ}き{替|か}え{版|ばん}", "Dubbed version"],
["anime", "3", "{新作|しんさく}", "new work/season", "n", "{新作|しんさく}が{発表|はっぴょう}されました", "A new season was announced."],
["anime", "3", "{再放送|さいほうそう}", "rerun", "n", "{再放送|さいほうそう}を{見|み}ました", "I watched the rerun."],
["anime", "3", "{配信|はいしん}", "streaming", "vn", "{配信|はいしん}で{見|み}られます", "You can stream it."],
["anime", "3", "{録画|ろくが}", "recording (TV)", "vn", "{録画|ろくが}しておきます", "I'll record it."],
["anime", "3", "オタク", "otaku, superfan", "n", "アニメオタクです", "I'm an anime otaku."],
["anime", "3", "{神|かみ}", "god-tier (slang)", "n", "この{作画|さくが}は{神|かみ}", "This animation is god-tier."],
["anime", "3", "{作画|さくが}", "animation quality", "n", "{作画|さくが}がきれい", "The animation looks great."],
["anime", "2", "{名言|めいげん}", "famous line", "n", "この{名言|めいげん}が{好|す}き", "I love this famous line."],
["anime", "2", "{黒幕|くろまく}", "mastermind", "n", "{黒幕|くろまく}は{誰|だれ}だ？", "Who's the mastermind?"],
["anime", "2", "{覚醒|かくせい}", "awakening (power-up)", "vn", "{主人公|しゅじんこう}が{覚醒|かくせい}した", "The protagonist awakened."],
["anime", "1", "{勧善懲悪|かんぜんちょうあく}", "good triumphing over evil", "n", "{勧善懲悪|かんぜんちょうあく}の{物語|ものがたり}", "A story where good beats evil"],
["hobby", "5", "{趣味|しゅみ}", "hobby", "n", "{趣味|しゅみ}は{何|なん}ですか", "What are your hobbies?"],
["hobby", "5", "{写真|しゃしん}", "photo", "n", "{写真|しゃしん}を{撮|と}ってもいいですか", "May I take a photo?"],
["hobby", "5", "{旅行|りょこう}", "travel", "vn", "{旅行|りょこう}が{大好|だいす}きです", "I love traveling."],
["hobby", "5", "ゲーム", "video game; game", "n", "ゲームをよくします", "I play games a lot."],
["hobby", "4", "{漫画|まんが}", "manga", "n", "{漫画|まんが}を{集|あつ}めています", "I collect manga."],
["hobby", "4", "{集|あつ}める", "to collect", "v2", "カードを{集|あつ}めています", "I collect cards."],
["hobby", "4", "{試合|しあい}", "match, game (sports)", "n", "{試合|しあい}に{勝|か}ちました", "I won the match."],
["hobby", "4", "{勝|か}つ", "to win", "v1", "{一回|いっかい}も{勝|か}てません", "I can't win even once."],
["hobby", "4", "{負|ま}ける", "to lose", "v2", "{惜|お}しくも{負|ま}けました", "I narrowly lost."],
["hobby", "3", "{対戦|たいせん}", "a match (vs someone)", "vn", "{対戦|たいせん}お{願|ねが}いします", "Would you play a match with me?"],
["hobby", "3", "{大会|たいかい}", "tournament", "n", "{来週|らいしゅう}の{大会|たいかい}に{出|で}ます", "I'm entering next week's tournament."],
["hobby", "3", "デッキ", "deck", "n", "{新|あたら}しいデッキを{組|く}みました", "I built a new deck."],
["hobby", "3", "{開封|かいふう}", "opening (packs)", "vn", "パックを{開封|かいふう}しましょう", "Let's open some packs."],
["hobby", "3", "{当|あ}たり", "a hit (good pull)", "n", "{当|あ}たりが{出|で}ました！", "I pulled a hit!"],
["hobby", "3", "{外|はず}れ", "a miss (bad pull)", "n", "{全部|ぜんぶ}{外|はず}れでした", "All duds."],
["hobby", "3", "{交換|こうかん}", "trade, exchange", "vn", "このカードと{交換|こうかん}しませんか", "Want to trade for this card?"],
["hobby", "3", "{限定|げんてい}", "limited (edition)", "n", "{日本|にほん}{限定|げんてい}のグッズです", "It's Japan-only merch."],
["hobby", "3", "グッズ", "merch", "n", "グッズ{売|う}り{場|ば}はどこですか", "Where's the merch stand?"],
["hobby", "3", "{予約|よやく}{特典|とくてん}", "pre-order bonus", "n", "{予約|よやく}{特典|とくてん}がもらえます", "You get a pre-order bonus."],
["hobby", "2", "{環境|かんきょう}", "the meta (in card games)", "n", "{今|いま}の{環境|かんきょう}は{何|なに}が{強|つよ}いですか", "What's strong in the current meta?"],
["hobby", "2", "{美品|びひん}", "near mint", "n", "{美品|びひん}がいいです", "I'd like a near-mint one."],
["hobby", "3", "{傷|きず}", "scratch, damage", "n", "{傷|きず}ありでも{大丈夫|だいじょうぶ}です", "Played condition is fine."],
["hobby", "3", "{英語版|えいごばん}", "English version", "n", "{英語版|えいごばん}はありますか", "Do you have the English version?"],
["hobby", "3", "ポケモンカード", "Pokémon cards (ポケカ for short)", "n", "ポケモンカードを{集|あつ}めています", "I collect Pokémon cards."],
["hobby", "3", "プロモ", "promo card", "n", "プロモカードはもらえますか", "Do I get a promo card?"],
["hobby", "4", "カラオケ", "karaoke", "n", "カラオケに{行|い}きませんか", "Want to go to karaoke?"],
["hobby", "3", "ガチャ", "capsule toy; random draw", "n", "ガチャを{回|まわ}しました", "I did a gacha pull."],
["hobby", "3", "パック", "pack (of cards)", "n", "パックを{五|ご}パックください", "Five packs, please."],
["hobby", "3", "ボックス", "box (of packs)", "n", "ボックスはまだありますか", "Do you still have boxes?"],
["hobby", "3", "レア", "rare (card)", "n", "レアが{出|で}ました！", "I pulled a rare!"],
["hobby", "5", "{音楽|おんがく}", "music", "n", "{音楽|おんがく}を{聞|き}くのが{好|す}きです", "I like listening to music."],
["hobby", "5", "{料理|りょうり}", "cooking", "vn", "{料理|りょうり}が{趣味|しゅみ}です", "Cooking is my hobby."],
["hobby", "5", "{散歩|さんぽ}", "a walk", "vn", "{公園|こうえん}を{散歩|さんぽ}しました", "I took a walk in the park."],
["hobby", "4", "{釣|つ}り", "fishing", "n", "{週末|しゅうまつ}は{釣|つ}りに{行|い}きます", "I go fishing on weekends."],
["hobby", "4", "{登山|とざん}", "mountain climbing", "n", "{登山|とざん}が{好|す}きです", "I like hiking up mountains."],
["hobby", "4", "{練習|れんしゅう}", "practice", "vn", "{毎日|まいにち}{練習|れんしゅう}しています", "I practice every day."],
["hobby", "3", "{抽選|ちゅうせん}", "lottery (sales)", "n", "{抽選|ちゅうせん}に{当|あ}たりました", "I won the lottery sale."],
["hobby", "3", "{未開封|みかいふう}", "unopened", "n", "{未開封|みかいふう}のボックス", "An unopened box"],
["hobby", "3", "{相場|そうば}", "market price", "n", "このカードの{相場|そうば}はいくら？", "What's this card going for?"],
["hobby", "3", "{高騰|こうとう}", "price spike", "vn", "{人気|にんき}カードが{高騰|こうとう}しています", "Popular cards are spiking in price."],
["hobby", "3", "{転売|てんばい}", "reselling (scalping)", "vn", "{転売|てんばい}{禁止|きんし}", "No reselling"],
["hobby", "2", "{収集|しゅうしゅう}", "collecting", "vn", "カードを{収集|しゅうしゅう}しています", "I collect cards."],
["hobby", "2", "{初心者|しょしんしゃ}", "beginner", "n", "{初心者|しょしんしゃ}{歓迎|かんげい}", "Beginners welcome"],
["hobby", "2", "{上級者|じょうきゅうしゃ}", "advanced player", "n", "{上級者|じょうきゅうしゃ}{向|む}けのデッキ", "A deck for advanced players"],
["hobby", "1", "{醍醐味|だいごみ}", "the real joy (of something)", "n", "{開封|かいふう}がTCGの{醍醐味|だいごみ}です", "Opening packs is the real joy of TCGs."],
["home", "5", "{部屋|へや}", "room", "n", "{部屋|へや}は{何階|なんがい}ですか", "What floor is the room on?"],
["home", "5", "{家|いえ}", "house, home", "n", "{家|いえ}に{帰|かえ}ります", "I'm going home."],
["home", "5", "{台所|だいどころ}", "kitchen", "n", "{台所|だいどころ}を{使|つか}ってもいいですか", "May I use the kitchen?"],
["home", "5", "{窓|まど}", "window", "n", "{窓|まど}を{開|あ}けてもいいですか", "May I open the window?"],
["home", "5", "{鍵|かぎ}", "key, lock", "n", "{鍵|かぎ}をなくしました", "I lost my key."],
["home", "5", "{会社|かいしゃ}", "company, office", "n", "{会社|かいしゃ}に{行|い}きます", "I'm going to the office."],
["home", "5", "{仕事|しごと}", "work, job", "n", "{仕事|しごと}は{何|なん}ですか", "What do you do?"],
["home", "5", "{勉強|べんきょう}", "study", "vn", "{毎日|まいにち}{勉強|べんきょう}します", "I study every day."],
["home", "4", "{冷蔵庫|れいぞうこ}", "fridge", "n", "{冷蔵庫|れいぞうこ}に{入|い}れてください", "Please put it in the fridge."],
["home", "4", "{洗濯|せんたく}", "laundry", "vn", "どこで{洗濯|せんたく}できますか", "Where can I do laundry?"],
["home", "4", "{掃除|そうじ}", "cleaning", "vn", "{部屋|へや}を{掃除|そうじ}します", "I'll clean the room."],
["home", "4", "{会議|かいぎ}", "meeting", "n", "{午後|ごご}は{会議|かいぎ}です", "I have a meeting this afternoon."],
["home", "4", "{宿題|しゅくだい}", "homework", "n", "{宿題|しゅくだい}が{多|おお}いです", "There's a lot of homework."],
["home", "3", "{残業|ざんぎょう}", "overtime", "vn", "{今日|きょう}も{残業|ざんぎょう}です", "Overtime again today."],
["home", "3", "{在宅勤務|ざいたくきんむ}", "working from home", "n", "{週|しゅう}{二回|にかい}{在宅勤務|ざいたくきんむ}です", "I work from home twice a week."],
["home", "3", "{出張|しゅっちょう}", "business trip", "vn", "{大阪|おおさか}に{出張|しゅっちょう}します", "I'm on a business trip to Osaka."],
["home", "3", "{家賃|やちん}", "rent", "n", "{東京|とうきょう}は{家賃|やちん}が{高|たか}いです", "Rent is high in Tokyo."],
["home", "3", "{文房具|ぶんぼうぐ}", "stationery", "n", "{日本|にほん}の{文房具|ぶんぼうぐ}は{人気|にんき}です", "Japanese stationery is popular."],
["home", "2", "{有給|ゆうきゅう}", "paid leave", "n", "{有給|ゆうきゅう}を{取|と}って{旅行|りょこう}します", "I'm taking paid leave to travel."],
["home", "1", "{稟議|りんぎ}", "formal approval process", "n", "{稟議|りんぎ}が{通|とお}りました", "The proposal got approved."],
["home", "4", "アパート", "apartment (small, low-rise)", "n", "{駅|えき}の{近|ちか}くのアパートに{住|す}んでいます", "I live in an apartment near the station."],
["home", "3", "マンション", "condo, apartment building", "n", "マンションの{十階|じゅっかい}です", "It's on the 10th floor of the apartment building."],
["home", "3", "アルバイト", "part-time job (from German Arbeit)", "vn", "{大学|だいがく}のときアルバイトをしていました", "I had a part-time job in college."],
["home", "4", "エアコン", "air conditioner", "n", "エアコンをつけてもいいですか", "May I turn on the AC?"],
["home", "4", "パソコン", "computer (PC)", "n", "パソコンで{仕事|しごと}をします", "I work on a computer."],
["home", "3", "オフィス", "office", "n", "オフィスは{渋谷|しぶや}にあります", "The office is in Shibuya."],
["clothes", "5", "{服|ふく}", "clothes", "n", "{服|ふく}を{買|か}いに{行|い}きます", "I'm going clothes shopping."],
["clothes", "5", "{靴|くつ}", "shoes", "n", "{靴|くつ}を{脱|ぬ}いでください", "Please take off your shoes."],
["clothes", "5", "{帽子|ぼうし}", "hat", "n", "{帽子|ぼうし}をかぶります", "I put on a hat."],
["clothes", "5", "{着|き}る", "to wear (on body)", "v2", "{浴衣|ゆかた}を{着|き}ました", "I wore a yukata."],
["clothes", "5", "{履|は}く", "to wear (shoes, pants)", "v1", "{靴|くつ}を{履|は}きます", "I put on shoes."],
["clothes", "4", "{似合|にあ}う", "to suit (someone)", "v1", "よく{似合|にあ}っていますね", "It really suits you."],
["clothes", "4", "{試着室|しちゃくしつ}", "fitting room", "n", "{試着室|しちゃくしつ}はどこですか", "Where's the fitting room?"],
["clothes", "4", "{大|おお}きめ", "on the large side", "n", "{大|おお}きめのサイズはありますか", "Do you have a larger size?"],
["clothes", "4", "{化粧|けしょう}", "make-up", "vn", "{化粧|けしょう}を{直|なお}します", "I'll fix my make-up."],
["clothes", "4", "{日焼|ひや}け{止|ど}め", "sunscreen", "n", "{日焼|ひや}け{止|ど}めを{塗|ぬ}ります", "I put on sunscreen."],
["clothes", "3", "{美容院|びよういん}", "hair salon", "n", "{美容院|びよういん}を{予約|よやく}しました", "I booked a hair salon."],
["clothes", "3", "{化粧水|けしょうすい}", "toner/lotion", "n", "{化粧水|けしょうすい}のおすすめは？", "Any toner you'd recommend?"],
["clothes", "3", "{素材|そざい}", "material, fabric", "n", "{素材|そざい}は{綿|めん}ですか", "Is it cotton?"],
["clothes", "3", "{丈|たけ}", "length (of clothing)", "n", "{丈|たけ}が{長|なが}いです", "It's too long."],
["clothes", "3", "{流行|りゅうこう}", "trend", "vn", "{今年|ことし}の{流行|りゅうこう}", "This year's trend"],
["clothes", "3", "{古着|ふるぎ}", "second-hand clothes", "n", "{下北沢|しもきたざわ}で{古着|ふるぎ}を{探|さが}します", "I'll hunt for vintage clothes in Shimokitazawa."],
["clothes", "2", "{裾上|すそあ}げ", "hemming", "vn", "{裾上|すそあ}げできますか", "Can you hem these?"],
["clothes", "2", "{乾燥肌|かんそうはだ}", "dry skin", "n", "{乾燥肌|かんそうはだ}{用|よう}のクリーム", "Cream for dry skin"],
["clothes", "2", "{着物|きもの}レンタル", "kimono rental", "n", "{着物|きもの}レンタルで{京都|きょうと}を{歩|ある}きます", "We'll walk Kyoto in rented kimono."],
["clothes", "1", "{粋|いき}", "stylish, chic (Edo style)", "ana", "{粋|いき}な{着|き}こなし", "A chic way of wearing it"],
["clothes", "3", "カット", "haircut", "vn", "カットでお{願|ねが}いします", "A cut, please."],
["clothes", "3", "カラー", "hair color; color", "n", "カットとカラーでお{願|ねが}いします", "A cut and color, please."],
["clothes", "2", "{毛先|けさき}", "ends (of hair)", "n", "{毛先|けさき}だけ{切|き}ってください", "Just trim the ends, please."],
["clothes", "2", "{整|ととの}える", "to tidy up, trim", "v2", "{毛先|けさき}を{整|ととの}えるくらいでお{願|ねが}いします", "Just tidy the ends, please."],
["clothes", "3", "{前髪|まえがみ}", "bangs", "n", "{前髪|まえがみ}を{作|つく}りたいです", "I'd like bangs."],
["clothes", "3", "{長|なが}さ", "length", "n", "この{長|なが}さでお{願|ねが}いします", "This length, please."],
["clothes", "2", "{全体的|ぜんたいてき}", "overall", "ana", "{全体的|ぜんたいてき}に{短|みじか}くしてください", "Short all over, please."],
["clothes", "3", "{量|りょう}", "amount, volume", "n", "{量|りょう}を{減|へ}らしてください", "Please thin it out."],
["clothes", "2", "レイヤー", "layers (haircut)", "n", "レイヤーを{入|い}れてください", "Please add layers."],
["clothes", "3", "シャンプー", "shampoo", "vn", "シャンプーもお{願|ねが}いします", "Shampoo too, please."],
["clothes", "3", "ワックス", "hair wax", "n", "ワックスなしで{大丈夫|だいじょうぶ}です", "No wax, thanks."],
["clothes", "4", "Tシャツ", "T-shirt", "n", "このTシャツのMはありますか", "Do you have this T-shirt in medium?"],
["clothes", "3", "ジーンズ", "jeans", "n", "ジーンズを{試着|しちゃく}したいです", "I'd like to try on the jeans."],
["clothes", "3", "スカート", "skirt", "n", "{短|みじか}いスカートです", "It's a short skirt."],
["clothes", "3", "ワンピース", "dress (one-piece)", "n", "このワンピース、かわいいですね", "This dress is cute."],
["clothes", "3", "メイク", "makeup", "vn", "メイクを{直|なお}してきます", "I'll go fix my makeup."],
["clothes", "3", "ファッション", "fashion", "n", "{原宿|はらじゅく}のファッションが{好|す}きです", "I like Harajuku fashion."],
["onsen", "5", "お{風呂|ふろ}", "bath", "n", "お{風呂|ふろ}に{入|はい}ります", "I take a bath."],
["onsen", "5", "お{祭|まつ}り", "festival", "n", "{夏|なつ}のお{祭|まつ}りに{行|い}きます", "I'm going to a summer festival."],
["onsen", "4", "{温泉|おんせん}", "hot spring", "n", "{温泉|おんせん}に{入|はい}りたいです", "I want to soak in a hot spring."],
["onsen", "4", "{旅館|りょかん}", "Japanese inn", "n", "{旅館|りょかん}に{泊|と}まります", "I'm staying at a ryokan."],
["onsen", "4", "{浴衣|ゆかた}", "light cotton kimono", "n", "{浴衣|ゆかた}で{夕食|ゆうしょく}に{行|い}けます", "You can go to dinner in a yukata."],
["onsen", "4", "{布団|ふとん}", "futon", "n", "{布団|ふとん}を{敷|し}きます", "I'll lay out the futon."],
["onsen", "4", "{花火|はなび}", "fireworks", "n", "{花火|はなび}{大会|たいかい}を{見|み}ました", "I watched a fireworks show."],
["onsen", "3", "{露天風呂|ろてんぶろ}", "open-air bath", "n", "{露天風呂|ろてんぶろ}から{山|やま}が{見|み}えます", "You can see mountains from the open-air bath."],
["onsen", "3", "{貸切風呂|かしきりぶろ}", "private bath", "n", "{貸切風呂|かしきりぶろ}を{予約|よやく}できますか", "Can I book a private bath?"],
["onsen", "3", "{入浴|にゅうよく}", "bathing", "vn", "{入浴|にゅうよく}{時間|じかん}は{何時|なんじ}までですか", "Until what time can we bathe?"],
["onsen", "3", "{刺青|いれずみ}", "tattoo", "n", "{刺青|いれずみ}がある{方|かた}は{入|はい}れません", "People with tattoos can't enter."],
["onsen", "3", "{仲居|なかい}さん", "ryokan attendant", "n", "{仲居|なかい}さんがお{茶|ちゃ}を{入|い}れてくれました", "The attendant made us tea."],
["onsen", "3", "{初詣|はつもうで}", "first shrine visit of the year", "n", "{初詣|はつもうで}に{行|い}きました", "I made my first shrine visit of the year."],
["onsen", "3", "お{参|まい}り", "visiting a shrine/temple", "vn", "{神社|じんじゃ}にお{参|まい}りします", "I'll pay my respects at the shrine."],
["onsen", "3", "おみくじ", "fortune slip", "n", "おみくじで{大吉|だいきち}が{出|で}ました", "I got 'great luck' on my fortune."],
["onsen", "3", "{御朱印|ごしゅいん}", "shrine/temple stamp", "n", "{御朱印|ごしゅいん}を{集|あつ}めています", "I collect shrine stamps."],
["onsen", "2", "{湯冷|ゆざ}め", "chill after a bath", "vn", "{湯冷|ゆざ}めしないように", "So you don't catch a chill after bathing"],
["onsen", "2", "{源泉|げんせん}かけ{流|なが}し", "pure, free-flowing spring water", "n", "{源泉|げんせん}かけ{流|なが}しの{温泉|おんせん}", "A hot spring with pure source water"],
["onsen", "2", "{参道|さんどう}", "approach to a shrine", "n", "{参道|さんどう}にお{店|みせ}が{並|なら}んでいます", "Shops line the shrine approach."],
["onsen", "1", "{侘|わ}び{寂|さ}び", "beauty in simplicity and age", "n", "{侘|わ}び{寂|さ}びを{感|かん}じる{庭|にわ}", "A garden with a sense of wabi-sabi"],
["onsen", "3", "チェックイン", "check-in", "vn", "チェックインは{何時|なんじ}からですか", "What time is check-in?"],
["onsen", "3", "チェックアウト", "checkout", "vn", "チェックアウトお{願|ねが}いします", "Check-out, please."],
["onsen", "2", "レイトチェックアウト", "late checkout", "n", "レイトチェックアウトはできますか", "Can I check out late?"],
["onsen", "3", "{禁煙|きんえん}", "non-smoking", "n", "{禁煙|きんえん}の{部屋|へや}はありますか", "Do you have a non-smoking room?"],
["onsen", "3", "ツイン", "twin room", "n", "ツインの{部屋|へや}でお{願|ねが}いします", "A twin room, please."],
["onsen", "3", "ダブル", "double (room)", "n", "ダブルの{部屋|へや}は{空|あ}いていますか", "Is a double room available?"],
["onsen", "2", "{和室|わしつ}", "Japanese-style room", "n", "{和室|わしつ}に{泊|と}まりたいです", "I'd like to stay in a Japanese-style room."],
["onsen", "5", "タオル", "towel", "n", "タオルを{追加|ついか}でもらえますか", "Could I get an extra towel?"],
["onsen", "3", "{枕|まくら}", "pillow", "n", "{枕|まくら}をもう{一|ひと}つもらえますか", "Could I get another pillow?"],
["onsen", "3", "{毛布|もうふ}", "blanket", "n", "{毛布|もうふ}が{欲|ほ}しいです", "I'd like a blanket."],
["onsen", "4", "{歯|は}ブラシ", "toothbrush", "n", "{歯|は}ブラシはありますか", "Do you have toothbrushes?"],
["onsen", "3", "{朝食|ちょうしょく}", "breakfast", "n", "{朝食|ちょうしょく}は{何時|なんじ}からですか", "What time does breakfast start?"],
["onsen", "3", "フロント", "front desk", "n", "フロントに{電話|でんわ}してください", "Please call the front desk."],
["onsen", "3", "ロビー", "lobby", "n", "ロビーで{待|ま}っています", "I'll wait in the lobby."],
["onsen", "3", "スリッパ", "slippers", "n", "ここでスリッパを{脱|ぬ}いでください", "Please take off your slippers here."],
["onsen", "3", "ボディソープ", "body wash", "n", "ボディソープはどれですか", "Which one is the body wash?"],
["tech", "5", "{電話|でんわ}", "phone, call", "vn", "{後|あと}で{電話|でんわ}します", "I'll call you later."],
["tech", "5", "{写真|しゃしん}を{撮|と}る", "to take a photo", "v1", "{写真|しゃしん}を{撮|と}ってもらえますか", "Could you take our photo?"],
["tech", "4", "{充電|じゅうでん}", "charging", "vn", "{充電|じゅうでん}できる{場所|ばしょ}はありますか", "Is there somewhere to charge?"],
["tech", "4", "{充電器|じゅうでんき}", "charger", "n", "{充電器|じゅうでんき}を{借|か}りられますか", "Can I borrow a charger?"],
["tech", "4", "{電池|でんち}", "battery", "n", "{電池|でんち}が{切|き}れそうです", "My battery's about to die."],
["tech", "4", "{調|しら}べる", "to look up", "v2", "ネットで{調|しら}べます", "I'll look it up online."],
["tech", "4", "{連絡先|れんらくさき}", "contact details", "n", "{連絡先|れんらくさき}を{交換|こうかん}しましょう", "Let's swap contacts."],
["tech", "3", "{電波|でんぱ}", "signal", "n", "ここは{電波|でんぱ}が{悪|わる}いです", "The signal's bad here."],
["tech", "3", "{接続|せつぞく}", "connection", "vn", "Wi-Fiに{接続|せつぞく}できません", "I can't connect to Wi-Fi."],
["tech", "3", "{暗証番号|あんしょうばんごう}", "PIN", "n", "{暗証番号|あんしょうばんごう}を{入力|にゅうりょく}してください", "Please enter your PIN."],
["tech", "3", "{入力|にゅうりょく}", "input, typing in", "vn", "{名前|なまえ}を{入力|にゅうりょく}します", "I'll type in my name."],
["tech", "3", "{既読|きどく}", "read (message seen)", "n", "{既読|きどく}スルーされた", "They left me on read."],
["tech", "3", "{保存|ほぞん}", "saving (a file)", "vn", "{写真|しゃしん}を{保存|ほぞん}しました", "I saved the photo."],
["tech", "3", "{更新|こうしん}", "update, renewal", "vn", "アプリを{更新|こうしん}してください", "Please update the app."],
["tech", "3", "{投稿|とうこう}", "post (social media)", "vn", "インスタに{投稿|とうこう}しました", "I posted it on Instagram."],
["tech", "3", "{炎上|えんじょう}", "going viral (badly)", "vn", "その{投稿|とうこう}は{炎上|えんじょう}しました", "That post blew up (in a bad way)."],
["tech", "2", "{通信量|つうしんりょう}", "data usage", "n", "{通信量|つうしんりょう}が{足|た}りません", "I'm out of data."],
["tech", "2", "{文字化|もじば}け", "garbled text", "vn", "メールが{文字化|もじば}けしています", "The email text is garbled."],
["tech", "2", "{不具合|ふぐあい}", "glitch, defect", "n", "アプリに{不具合|ふぐあい}があります", "The app has a glitch."],
["tech", "1", "{脆弱性|ぜいじゃくせい}", "(security) vulnerability", "n", "{脆弱性|ぜいじゃくせい}が{見|み}つかりました", "A vulnerability was found."],
["tech", "3", "パスワード", "password", "n", "Wi-Fiのパスワードは{何|なん}ですか", "What's the Wi-Fi password?"],
["tech", "4", "スマホ", "smartphone", "n", "スマホの{充電|じゅうでん}が{切|き}れました", "My phone died."],
["tech", "3", "アプリ", "app", "n", "このアプリで{予約|よやく}できます", "You can book with this app."],
["tech", "3", "ダウンロード", "download", "vn", "アプリをダウンロードしてください", "Please download the app."],
["tech", "3", "バッテリー", "battery", "n", "バッテリーがもうすぐ{切|き}れます", "My battery's almost dead."],
["tech", "3", "ログイン", "log in", "vn", "ログインできません", "I can't log in."]
];
/* ---------- Tango (単語): vocabulary lists by category and JLPT level ---------- */
const VID=v=>"v:"+plain(v[2]);
const VLIST={};VGROUPS.forEach(g=>g[2].forEach(l=>VLIST[l[0]]={name:l[1],group:g[1]}));
VOC.forEach(v=>{ITEM[VID(v)]={id:VID(v),tag:"vocab",lvl:+v[1],jp:v[2],en:v[3],cas:"",note:"",who:"",tb:"",v:{list:v[0],jl:+v[1],pos:v[4],ex:v[5],exen:v[6]}}});
const vWords=l=>VOC.filter(v=>v[0]===l&&(!S.vLv||+v[1]===S.vLv));
const lvBadge=n=>`<span class="jl n${n}">N${n}</span>`;
function renderTango(){
 const V=$("#v-tango");
 V.innerHTML=`<h2>単語 Tango · word lists</h2><p class="mute small">${VOC.length} high-frequency words in ${VGROUPS.reduce((n,g)=>n+g[2].length,0)} lists. Add words to your reviews, mark ones you know, or take a quick quiz. JLPT levels are estimates (there's no official list since 2010).</p>
 <div class="row" style="margin:0 0 6px">${[0,5,4,3,2,1].map(n=>`<button class="obc${(S.vLv||0)===n?" on":""}" data-vlv="${n}" aria-pressed="${(S.vLv||0)===n}">${n?"N"+n:"All levels"}</button>`).join("")}</div>`+
 VGROUPS.map(g=>`<h3>${esc(g[1])}</h3><div class="vgrid">${g[2].map(([id,name])=>{const all=VOC.filter(v=>v[0]===id),ws=vWords(id);if(!ws.length)return"";
  const inR=ws.filter(v=>S.items[VID(v)]).length,kn=ws.filter(v=>S.vKnown[VID(v)]).length,sc=S.vq[id],lv=[5,4,3,2,1].map(n=>[n,all.filter(v=>+v[1]===n).length]).filter(x=>x[1]);
  return `<button class="vcard" data-vl="${id}"><b>${esc(name)}</b><span class="small mute">${ws.length} words · ${lv.map(x=>"N"+x[0]+" "+x[1]).join(" · ")}</span><span class="small">${inR} in reviews · ${kn} known</span><span class="small mute">${sc?`Quiz best ${sc.best}/${sc.of} · last ${sc.last}/${sc.of}`:"No quiz yet"}</span></button>`}).join("")}</div>`).join("");
 V.querySelectorAll("[data-vlv]").forEach(b=>b.onclick=()=>{S.vLv=+b.dataset.vlv||0;save();renderTango()});
 V.querySelectorAll("[data-vl]").forEach(b=>b.onclick=()=>openVList(b.dataset.vl));
}
function vAdd(id,now){if(S.items[id])return false;S.items[id]={ivl:0,ease:2.5,reps:0,lapses:0,due:now?Date.now():Date.now()};return true}
function openVList(l){
 const V=$("#v-tango"),ws=vWords(l);
 const draw=()=>{
  const toAdd=ws.filter(v=>!S.items[VID(v)]&&!S.vKnown[VID(v)]).length;
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="vback"><i class="ic i-arrow-left"></i>All lists</button></div><h2>${esc(VLIST[l].name)}</h2><p class="mute small">${esc(VLIST[l].group)} · ${ws.length} words${S.vLv?" at N"+S.vLv:""} · tap kanji for readings</p>
  <div class="row" style="margin:0 0 10px"><button class="pri" id="vall" ${toAdd?"":"disabled"}>+ Add ${toAdd} to reviews</button><button id="vquiz">Quiz (${Math.min(10,ws.length)})</button>${S.vq[l]?`<span class="small mute">Best ${S.vq[l].best}/${S.vq[l].of} · Last ${S.vq[l].last}/${S.vq[l].of} · ${S.vq[l].date}</span>`:""}</div>
  <div>${ws.map(v=>{const id=VID(v),inR=!!S.items[id],kn=!!S.vKnown[id];return `<div class="vrow${kn?" kn":""}"><button data-vp="${esc(id)}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j" lang="ja">${ruby(v[2])} ${lvBadge(v[1])}</div><div>${esc(v[3])} ${posHTML(v[4])}</div><div class="vex"><button class="mini" data-vs="${esc(v[5])}" aria-label="Play example"><i class="ic i-volume-2"></i></button> <span lang="ja">${ruby(v[5])}</span> <span class="mute">${esc(v[6])}</span></div>${kanjiRow(v[2])}</div><div class="vbtn">${KJW.test(plain(v[2]))?`<button data-vw="${esc(id)}"><i class="ic i-pencil"></i>Practice kanji</button>`:""}<button data-vr="${esc(id)}" ${inR?"disabled":""}>${inR?"In reviews ✓":"+ Review"}</button><button data-vk="${esc(id)}" aria-pressed="${kn}">${kn?"Known ✓":"I know it"}</button></div></div>`}).join("")}</div>`;
  seenK(...ws.map(v=>v[2]),...ws.map(v=>v[5]));
  $("#vback").onclick=renderTango;$("#vquiz").onclick=()=>vQuiz(l);
  $("#vall").onclick=()=>{ws.forEach(v=>{if(!S.vKnown[VID(v)])vAdd(VID(v))});save();draw()};
  V.querySelectorAll("[data-vp]").forEach(b=>b.onclick=()=>say(ITEM[b.dataset.vp].jp));
  V.querySelectorAll("[data-vs]").forEach(b=>b.onclick=()=>say(b.dataset.vs));
  V.querySelectorAll("[data-vr]").forEach(b=>b.onclick=()=>{vAdd(b.dataset.vr);save();draw()});
  V.querySelectorAll("[data-vw]").forEach(b=>b.onclick=()=>{const v=ws.find(x=>VID(x)===b.dataset.vw),ks=[...new Set([...plain(v[2])].filter(c=>KJW.test(c)&&c!=="々"))],y=window.scrollY;
   kWrite(ks,plain(v[2]),null,()=>{draw();window.scrollTo(0,y)},{V,direct:true,cue:{jp:v[2],en:v[3]}})});
  V.querySelectorAll("[data-vk]").forEach(b=>b.onclick=()=>{const id=b.dataset.vk;if(S.vKnown[id])delete S.vKnown[id];else S.vKnown[id]=1;save();draw()});
 };
 draw();window.scrollTo(0,0);
}
function vQuiz(l){
 const V=$("#v-tango"),pool=vWords(l),qs=shuffle(pool.slice()).slice(0,10);let i=0,score=0;const missed=[];
 const kanjiW=pool.filter(v=>/[一-鿿]/.test(plain(v[2])));
 const opts=(right,key,from)=>shuffle([right,...shuffle(from.filter(x=>key(x)!==key(right))).filter((x,j,a)=>a.findIndex(y=>key(y)===key(x))===j).slice(0,3)]);
 const ask=()=>{
  if(i>=qs.length)return end();
  const v=qs[i],canRead=/[一-鿿]/.test(plain(v[2]))&&kanjiW.length>=4,types=["meaning","listen",...(canRead?["reading"]:[])],t=types[Math.floor(Math.random()*types.length)];
  let prompt,choices,label,key;
  if(t==="meaning"){label="What does it mean?";prompt=`<div class="jp" lang="ja">${ruby(v[2])}</div>`;key=x=>x[3];choices=opts(v,key,pool).map(x=>[x===v,esc(x[3])])}
  else if(t==="listen"){label="Listen · what does it mean?";prompt=`<button class="play" id="vpl" aria-label="Play audio"><i class="ic i-play"></i></button>`;key=x=>x[3];choices=opts(v,key,pool).map(x=>[x===v,esc(x[3])])}
  else{label="How do you read it?";prompt=`<div class="jp huge" lang="ja">${esc(plain(v[2]))}</div>`;key=x=>kana(x[2]);choices=opts(v,key,kanjiW).map(x=>[x===v,esc(kana(x[2]))])}
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="vback"><i class="ic i-arrow-left"></i>${esc(VLIST[l].name)}</button></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><div class="card"><div class="ctop place"><span>${esc(VLIST[l].name)} quiz · ${label}</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${prompt}<div class="opts">${choices.map((c,j)=>`<button data-c="${j}">${c[1]}</button>`).join("")}</div><div id="rev"></div></div></div>`;
  $("#vback").onclick=()=>openVList(l);
  if(t==="listen"){$("#vpl").onclick=()=>say(v[2]);say(v[2])}
  if(t!=="listen")seenK(v[2]);
  V.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=choices[+b.dataset.c][0];
   box.querySelectorAll("button").forEach(x=>{if(choices[+x.dataset.c][0])x.classList.add("right")});if(!ok){b.classList.add("bad");missed.push(v)}else score++;
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b><span lang="ja">${ruby(v[2])}</span> (${esc(kana(v[2]))}) = ${esc(v[3])} ${posHTML(v[4])}<br><span lang="ja">${ruby(v[5])}</span> <span class="mute">${esc(v[6])}</span>${ok?"":"<br>Added to your reviews until you get it right."}</div><div class="row"><button class="pri" id="vnx">${i+1<qs.length?"Next":"See score"}</button><button id="vrp"><i class="ic i-volume-2"></i>Play</button></div>`;
   if(t!=="listen")say(v[2]);
   $("#vrp").onclick=()=>say(v[2]);$("#vnx").onclick=()=>{i++;ask()};$("#vnx").focus()});
 };
 const end=()=>{
  const prev=S.vq[l];S.vq[l]={best:Math.max(score,prev?prev.best:0),last:score,of:qs.length,date:ymd()};
  missed.forEach(v=>{const id=VID(v);if(S.items[id]){S.items[id].due=Date.now();S.items[id].relearn=true}else{vAdd(id);S.items[id].relearn=true}delete S.vKnown[id]});
  save();
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="vback"><i class="ic i-arrow-left"></i>${esc(VLIST[l].name)}</button></div><div class="card"><div class="ctop place"><span>Quiz score</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p><p class="mute">Best ${S.vq[l].best}/${qs.length}</p>${missed.length?`<p><b>Missed (now in your reviews until you get them right):</b></p><div>${missed.map(v=>`<div lang="ja" style="margin:4px 0">${ruby(v[2])} <span class="mute">${esc(kana(v[2]))} · ${esc(v[3])}</span></div>`).join("")}</div>`:"<p>Perfect. 完璧！</p>"}<div class="row"><button class="pri" id="vagain">Retake quiz</button><button id="vlist">Back to list</button></div></div></div>`;
  $("#vback").onclick=$("#vlist").onclick=()=>openVList(l);$("#vagain").onclick=()=>vQuiz(l);window.scrollTo(0,0);
 };
 ask();window.scrollTo(0,0);
}

/* ---------- order builder: tap options, the full order builds itself ---------- */
/* group t: pre = before item, of = item の X, mod = X で ; one = single choice */
const OB={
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
const OBCOUNT=[["2","{二|ふた}つ"],["3","{三|みっ}つ"]];
const OBFOR={coffee:"coffee",cf_iced:"coffee",cf_blend:"coffee",cf_oat:"coffee",cf_hots:"coffee",cf_pointone:"coffee",cf_ice:"coffee",cf_decaf:"coffee",cf_andalso:"coffee",cf_cake:"coffee",mochikaeri:"coffee",
 korenishimasu:"food",chuumon:"food",oomori:"food",fd_nuki:"food",fd_same:"food",fd_spice:"food",omizu:"food",
 fukuro:"konbini",fukuroiran:"konbini",spoon:"konbini",receipt:"konbini",ic:"konbini",atatame:"konbini",hashi:"konbini",
 namabeer:"bar",toriaezu:"bar",okawari:"bar"};
/* sel: {item:i, c:count index or -1, g:[[option indexes] per group]} -> {jp, en} */
function obCompose(pk,sel){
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
function obRandom(pk){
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
function obEmpty(pk){const P=OB[pk];return {item:0,c:-1,g:P.groups.map(g=>g.t==="pre"?[0]:[])}}
function mountOB(el,pk){
 let sel=obEmpty(pk);
 const draw=()=>{
  const P=OB[pk],out=obCompose(pk,sel);
  const chip=(on,attr,label)=>`<button type="button" class="obc${on?" on":""}" ${attr} aria-pressed="${!!on}">${label}</button>`;
  el.innerHTML=`<div class="ob"><div class="obtabs">${Object.keys(OB).map(k=>chip(k===pk,`data-obp="${k}"`,esc(OB[k].name))).join("")}</div>`+
   (P.items?`<div class="obg"><span class="lab">Item</span>${P.items.map((x,i)=>chip(sel.item===i,`data-obi="${i}"`,esc(x[0]))).join("")}</div>`:"")+
   P.groups.map((g,gi)=>`<div class="obg"><span class="lab">${esc(g.en)}${g.one?"":" · any"}</span>${g.o.map((o,oi)=>chip((sel.g[gi]||[]).includes(oi),`data-obg="${gi}" data-obo="${oi}"`,esc(o[0]))).join("")}</div>`).join("")+
   (P.count?`<div class="obg"><span class="lab">How many</span>${chip(sel.c<0,'data-obc="-1"',"1")}${OBCOUNT.map((c,i)=>chip(sel.c===i,`data-obc="${i}"`,c[0])).join("")}</div>`:"")+
   `<div class="obout">${out?`<div class="jp" style="font-size:22px">${ruby(out.jp)}</div><p class="en" style="margin:6px 0 0">${esc(out.en)}</p>`:'<p class="mute">Pick something above.</p>'}<div class="row" style="margin-top:10px"><button type="button" data-oba="play"${out?"":" disabled"}><i class="ic i-volume-2"></i>Play</button><button type="button" data-oba="rand"><i class="ic i-dices"></i>Random order</button><button type="button" data-oba="clear">Clear</button></div></div>`+
   `<p class="small mute" style="margin:8px 0 0">${pk==="ramen"?"Ramen shops often take the noodle/flavor/oil requests in one breath: かため、こいめ、おおめ. Extra noodles later: {替玉|かえだま}お願いします.":pk==="konbini"?"These are your replies when the clerk asks. You only need the ones that come up.":"Item first, then each change + で. Tap readings on kanji."}</p></div>`;
  el.querySelectorAll("ruby").length;
  if(out)seenK(out.jp);
 };
 el.onclick=e=>{const b=e.target.closest("button");if(!b||!el.contains(b))return;const d=b.dataset;
  if(d.obp){pk=d.obp;sel=obEmpty(pk)}
  else if(d.obi!=null)sel.item=+d.obi;
  else if(d.obc!=null)sel.c=+d.obc;
  else if(d.obg!=null){const gi=+d.obg,oi=+d.obo,g=OB[pk].groups[gi],cur=sel.g[gi]||[];
   if(g.t==="pre")sel.g[gi]=[oi];
   else if(g.one)sel.g[gi]=cur.includes(oi)?[]:[oi];
   else sel.g[gi]=cur.includes(oi)?cur.filter(x=>x!==oi):[...cur,oi]}
  else if(d.oba==="play"){const o=obCompose(pk,sel);if(o)say(o.jp);return}
  else if(d.oba==="rand"){sel=obRandom(pk);draw();const o=obCompose(pk,sel);if(o)say(o.jp);return}
  else if(d.oba==="clear")sel=obEmpty(pk);
  else return;
  draw()};
 draw();
}
const obBtn=it=>OBFOR[it.id]?`<div class="obbox"><button type="button" class="obopen" data-ob="${OBFOR[it.id]}"><i class="ic i-blocks"></i>Build a full order</button><div class="obwrap"></div></div>`:"";
document.addEventListener("click",e=>{const b=e.target.closest("[data-ob]");if(!b)return;const w=b.parentElement.querySelector(".obwrap");
 if(w.firstChild){w.innerHTML="";b.setAttribute("aria-expanded","false");return}
 b.setAttribute("aria-expanded","true");mountOB(w,b.dataset.ob)});

/* random full orders in reviews: unlocked once you have studied 3+ phrases in that place's theme */
function orderPlaces(){return Object.keys(OB).filter(k=>Object.keys(S.items).filter(id=>ITEM[id]&&ITEM[id].tag===OB[k].tag).length>=3)}
function orderCard(o){
 const M=o.bk?BL[o.bk]:OB[o.pk];
 const it={id:"_order",tag:M.tag,jp:o.jp,en:o.en,cas:"",tb:"",ord:o.bk?"":M.name,bld:o.bk?M.name:""};
 T.innerHTML=head("speak",o.bk?"Say this in Japanese":"Order this in Japanese")+`<span class="tag"><i class="ic i-blocks"></i> ${esc(M.name)}</span><p class="prompt">${esc(o.en)}</p><p class="mute small">${o.pk==="konbini"?"You're at the register. Reply to the clerk with all of these.":o.bk?"Say it all out loud, then type it. Include every part.":"Say the whole order out loud, then type it. Include every option."}</p>${ansBox()}<div id="rev"></div></div></div>`;
 const inp=$("#ai");inp.focus();romajiInput(inp);
 const done=res=>{const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();
  const again=res.v!=="correct";
  $("#rev").innerHTML=`<div class="verdict ${res.v}"><b>${{correct:"Correct",close:"Close",wrong:"Not yet"}[res.v]}</b>${res.you?"You typed: "+esc(res.you)+"<br>":""}${esc(res.fb||"")}${res.nat?"<br>Natural: "+esc(res.nat):""}</div><div class="jp" id="rj" style="margin-top:12px">${ruby(o.jp)}</div><div class="row" style="margin-top:4px"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button id="ra">Show readings</button></div>${again?'<p class="small mute" style="margin-top:14px">Say it out loud twice. This order comes back later in this session until you get it right.</p>':""}<div class="row"><button class="pri" id="nx">${again?"Got it, show me again later":"Next"}</button></div>`;
  seenK(o.jp);say(o.jp);$("#rp").onclick=()=>say(o.jp);$("#ra").onclick=()=>$("#rj").classList.toggle("allr");
  $("#nx").onclick=()=>{if(again)Q.splice(Math.min(Q.length,3+Math.floor(Math.random()*3)),0,{kind:"order",o});next()};$("#nx").focus()};
 $("#idk").onclick=()=>done({v:"wrong",fb:o.bk?"No problem. Build it one short sentence at a time.":o.pk==="konbini"?"No problem. One short reply per thing the clerk asks.":"No problem. Build it in your head: item first, then each change + で."});
 $("#af").onsubmit=async e=>{e.preventDefault();
  if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!norm(inp.value))return;
  $("#af").querySelector("button").disabled=true;$("#idk").disabled=true;
  const r=await judge(it,"speak",inp.value,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
  if(r)return done(r);
  const typed=inp.value;
  $("#rev").innerHTML=`<p class="mute">Claude couldn't check this one. Compare yours with the answer:</p><p>You typed: ${esc(typed)}</p><div class="jp">${ruby(o.jp)}</div><div class="row"><button id="sy">Mine has everything</button><button id="sn">I missed something</button></div>`;
  $("#sy").onclick=()=>done({v:"correct",fb:"Self-marked.",you:typed});$("#sn").onclick=()=>done({v:"close",fb:"Self-marked.",you:typed});
 };
}

/* ---------- sentence builders: reservations, trains, directions, taxi, hotel, pharmacy, haircut, TCG, self-intro ---------- */
/* option: [chip label, jp, english sentence?]; group: {en, one?, req? (always one picked), wrap?:[jpPre,jpPost,enPre,enPost,enPreForOne?]}
   a builder without compose joins one short sentence per group */
const blCap=s=>s?s[0].toUpperCase()+s.slice(1):s,blList=a=>a.length<3?a.join(" and "):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
function blPart(g,xs){
 if(!xs.length)return null;
 if(g.wrap){const w=g.wrap;return [w[0]+xs.map(x=>x[1]).join("と")+w[1],((xs.length===1&&w[4])||w[2])+blList(xs.map(x=>x[0]))+w[3]]}
 return xs.map(x=>[x[1],x[2]||blCap(x[0])+"."]);
}
function blJoin(parts){parts=parts.filter(Boolean);if(!parts.length)return null;
 return {jp:parts.map(p=>p[0]).join("。")+"。",en:parts.map(p=>blCap(p[1])).join(" ")}}
const blRest=(B,p,from)=>B.groups.map((g,gi)=>gi>=from?blPart(g,p(gi)):null).filter(Boolean).flatMap(x=>Array.isArray(x[0])?x:[x]);
const STN=[["Tokyo","{東京|とうきょう}"],["Shinagawa","{品川|しながわ}"],["Nagoya","{名古屋|なごや}"],["Kyoto","{京都|きょうと}"],["Shin-Osaka","{新大阪|しんおおさか}"],["Hiroshima","{広島|ひろしま}"]];
const BL={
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
/* ---------- counters: number readings 1–10 for each counter, with the sound changes ---------- */
const CT={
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
const ctW=(id,n)=>{const c=CT[id],w=c.d?(n===10?"十":n+"つ"):n+c.k;return `{${w}|${c.r[n-1]}}`};
/* the wrong-but-tempting readings: no sound change, or the wrong one */
const CNUM="いち に さん よん ご ろく なな はち きゅう じゅう".split(" "),CGEM="いっ に さん よん ご ろっ なな はっ きゅう じゅっ".split(" ");
const DAK={は:"ば",ひ:"び",ふ:"ぶ",へ:"べ",ほ:"ぼ",か:"が",こ:"ご",さ:"ざ",そ:"ぞ",と:"ど",ち:"ぢ"},HAN={は:"ぱ",ひ:"ぴ",ふ:"ぷ",へ:"ぺ",ほ:"ぽ"};
const CBASE={ko:"こ",mai:"まい",hon:"ほん",satsu:"さつ",hiki:"ひき",tou:"とう",wa:"わ",mei:"めい",hai:"はい",dai:"だい",chaku:"ちゃく",soku:"そく",haku:"はく",kai:"かい",hako:"はこ",pack:"パック",nin:"にん"};
/* also-correct readings, never offered as wrong answers */
const CALT={ko:["はちこ"],tou:["はちとう"],satsu:["はちさつ"],haku:["はちはく"],chaku:["はちちゃく"],soku:["はちそく"],kai:["はちかい"],hako:["はちはこ","さんぱこ","さんばこ","ろくはこ","じゅうはこ"],pack:["じゅうパック"],nin:["しちにん"],mei:["しちめい"],hai:["はちはい"]};
function ctWrong(id,n){const c=CT[id],R=c.r[n-1];let u=[];
 if(c.d||id==="nin"&&n<3)u=CT.tsu.r.concat(["いちにん","ににん","いちり","にり"]);
 else{const base=CBASE[id]||c.r[1].slice(1),h=base[0],t=base.slice(1),gem=/^[かきくけこさしすせそたちつてとはひふへほぱぴぷぺぽパ]/.test(base);
  u=[CNUM[n-1]+base,CNUM[n-1]+(DAK[h]||h)+t,CNUM[n-1]+(HAN[h]||h)+t];
  if(gem&&CGEM[n-1]!==CNUM[n-1])u.push(CGEM[n-1]+base,CGEM[n-1]+(DAK[h]||h)+t,CGEM[n-1]+(HAN[h]||h)+t);
  if(n===4)u.push("し"+base);if(n===9)u.push("く"+base)}
 u=shuffle([...new Set(u)].filter(x=>x!==R&&!(CALT[id]||[]).includes(x)));
 for(const m of shuffle([0,1,2,3,4,5,6,7,8,9]))if(u.length<3&&m!==n-1&&!u.includes(c.r[m]))u.push(c.r[m]);
 return u.slice(0,3)}
/* the counter chart + a 10-question quiz, under the Counters builder */
function counterChart(el){
 const ids=Object.keys(CT);let open=null;
 const draw=()=>{el.innerHTML=`<h2 style="margin-top:22px">Counter chart</h2><p class="mute small">Japanese counts things by shape and kind. Tap a counter for 1–10. Watch the sound changes on 1, 3, 6, 8 and 10 (いっぽん, さんぼん, ろっぽん…).</p>
 <div class="row" style="margin:0 0 10px;align-items:center"><button class="pri" id="cquiz">Counter quiz (10)</button><span class="small mute">${S.cq?`Best ${S.cq.best}/${S.cq.of} · last ${S.cq.last}/${S.cq.of}`:""}</span></div>
 ${ids.map(id=>{const c=CT[id];return `<div class="card" style="margin:0 0 8px"><button type="button" class="obc" data-ct="${id}" aria-expanded="${open===id}" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center;border:0;background:none"><span lang="ja" style="font-size:24px;min-width:2.2em">${esc(c.k)}</span><span><b>${esc(c.en)}</b><br><span class="small mute">${esc(c.ex)}</span></span></button>${open===id?`<div class="cbody" style="padding-top:0">${c.r.map((r,i)=>`<div class="drow"><button data-cts="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(ctW(id,i+1))}</div><div class="small mute">${esc(r)}</div></div></div>`).join("")}<p class="small mute">How many? <span lang="ja">${esc(c.q)}</span></p></div>`:""}</div>`}).join("")}`;
  el.querySelectorAll("[data-ct]").forEach(b=>b.onclick=()=>{open=open===b.dataset.ct?null:b.dataset.ct;draw()});
  el.querySelectorAll("[data-cts]").forEach(b=>b.onclick=()=>say(ctW(open,+b.dataset.cts+1)));
  $("#cquiz").onclick=()=>counterQuiz(el,()=>draw());
 };draw();
}
function counterQuiz(el,back){
 const items=BL.count.groups[0].o.filter(o=>o[1]&&!/^(これ|この)/.test(o[1])),qs=[];let i=0,score=0;
 for(let j=0;j<10;j++){if(Math.random()<.55){const id=shuffle(Object.keys(CT))[0],n=1+Math.floor(Math.random()*10);qs.push({t:"read",id,n})}else{const o=items[Math.floor(Math.random()*items.length)];qs.push({t:"which",o})}}
 const ask=()=>{if(i>=qs.length)return end();const q=qs[i];let prompt,choices,ans,say1;
  if(q.t==="read"){const c=CT[q.id];prompt=`<p class="mute">How do you read it? <span class="small">(${esc(c.en)})</span></p><div class="jp huge" lang="ja">${esc(plain(ctW(q.id,q.n)))}</div>`;ans=c.r[q.n-1];choices=shuffle([ans,...ctWrong(q.id,q.n)]);say1=ctW(q.id,q.n)}
  else{const o=q.o,c=CT[o[2]];prompt=`<p class="mute">Which counter for <b>${esc(o[0])}</b>?</p><div class="jp" lang="ja">${ruby(o[1])}</div>`;ans=c.k;
   const pool=Object.keys(CT).filter(k=>k!==o[2]&&!(o[2]==="nin"&&k==="mei")&&!(o[2]==="mei"&&k==="nin")).map(k=>CT[k].k);choices=shuffle([ans,...shuffle(pool).slice(0,3)]);say1=o[1].replace(/^.*$/,m=>m)+ctW(o[2],2)}
  el.innerHTML=`<div class="row" style="margin:22px 0 12px"><button id="cqb"><i class="ic i-arrow-left"></i>Counter chart</button></div><div class="bar" aria-hidden="true"><i style="width:${i*10}%"></i></div><div class="card"><div class="ctop place"><span>Counter quiz</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${prompt}<div class="opts">${choices.map((c,j)=>`<button data-cc="${j}" lang="ja">${esc(c)}</button>`).join("")}</div><div id="crev"></div></div></div>`;
  $("#cqb").onclick=back;
  el.querySelectorAll("[data-cc]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=choices[+b.dataset.cc]===ans;
   box.querySelectorAll("button").forEach(x=>{if(choices[+x.dataset.cc]===ans)x.classList.add("right")});if(ok)score++;else b.classList.add("bad");
   const ex=q.t==="read"?`${esc(plain(ctW(q.id,q.n)))} = ${esc(ans)}`:`${esc(q.o[0])} → ${esc(ans)} (${esc(CT[q.o[2]].en)}): <span lang="ja">${ruby(q.o[1]+ctW(q.o[2],2))}</span>`;
   $("#crev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b>${ex}</div><div class="row"><button class="pri" id="cqn">${i+1<qs.length?"Next":"See score"}</button><button id="cqp"><i class="ic i-volume-2"></i>Play</button></div>`;
   say(say1);$("#cqp").onclick=()=>say(say1);$("#cqn").onclick=()=>{i++;ask()};$("#cqn").focus()});
 };
 const end=()=>{const pv=S.cq;S.cq={best:Math.max(score,pv?pv.best:0),last:score,of:qs.length,date:ymd()};save();
  el.innerHTML=`<div class="card" style="margin-top:22px"><div class="ctop place"><span>Counter quiz</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p><p class="mute">Best ${S.cq.best}/${qs.length}</p><div class="row"><button class="pri" id="cqa">Another quiz</button><button id="cqd">Back to the chart</button></div></div></div>`;
  $("#cqa").onclick=()=>counterQuiz(el,back);$("#cqd").onclick=back};
 ask();
}
function blCompose(bk,sel){
 const B=BL[bk],p=gi=>(sel.g[gi]||[]).map(i=>B.groups[gi].o[i]);
 if(B.compose)return B.compose(p);
 return blJoin(blRest(B,p,0));
}
function blEmpty(bk){return {g:BL[bk].groups.map(g=>g.req?[0]:[])}}
function blRandom(bk){
 const B=BL[bk],r=Math.random,sel={g:[]};
 B.groups.forEach((g,gi)=>{const pick=()=>Math.floor(r()*g.o.length);
  if(g.req)sel.g[gi]=[pick()];else if(g.one)sel.g[gi]=r()<.45?[pick()]:[];else sel.g[gi]=g.o.map((_,i)=>i).filter(()=>r()<.25).slice(0,2)});
 /* a mouthful, not a novel: at most 3 optional groups */
 let n=0;sel.g.forEach((x,gi)=>{if(B.groups[gi].req||!x.length)return;if(++n>3)sel.g[gi]=[]});
 if(!n){const gs=B.groups.map((g,gi)=>gi).filter(gi=>!B.groups[gi].req),gi=gs[Math.floor(r()*gs.length)];sel.g[gi]=[Math.floor(r()*B.groups[gi].o.length)]}
 if(B.fix)B.fix(sel);
 return sel;
}
function mountBL(el,bk){
 let sel=blEmpty(bk);
 const chip=(on,attr,label)=>`<button type="button" class="obc${on?" on":""}" ${attr} aria-pressed="${!!on}">${label}</button>`;
 const draw=()=>{
  const B=BL[bk],out=blCompose(bk,sel);
  el.innerHTML=`<div class="ob">`+B.groups.map((g,gi)=>`<div class="obg"><span class="lab">${esc(g.en)}${g.one?"":" · any"}</span>${g.o.map((o,oi)=>chip((sel.g[gi]||[]).includes(oi),`data-blg="${gi}" data-blo="${oi}"`,esc(o[0]))).join("")}</div>`).join("")+
   `<div class="obout">${out?`<div class="jp" style="font-size:22px">${ruby(out.jp)}</div><p class="en" style="margin:6px 0 0">${esc(out.en)}</p>`:'<p class="mute">Pick something above.</p>'}<div class="row" style="margin-top:10px"><button type="button" data-bla="play"${out?"":" disabled"}><i class="ic i-volume-2"></i>Play</button><button type="button" data-bla="rand"><i class="ic i-dices"></i>Random</button><button type="button" data-bla="clear">Clear</button></div></div>`+
   `<p class="small mute" style="margin:8px 0 0">${ruby(B.hint)}</p></div>`;
  if(out)seenK(out.jp);
 };
 el.onclick=e=>{const b=e.target.closest("button");if(!b||!el.contains(b))return;const d=b.dataset;
  if(d.blg!=null){const gi=+d.blg,oi=+d.blo,g=BL[bk].groups[gi],cur=sel.g[gi]||[];
   if(g.req)sel.g[gi]=[oi];else if(g.one)sel.g[gi]=cur.includes(oi)?[]:[oi];else sel.g[gi]=cur.includes(oi)?cur.filter(x=>x!==oi):[...cur,oi]}
  else if(d.bla==="play"){const o=blCompose(bk,sel);if(o)say(o.jp);return}
  else if(d.bla==="rand"){sel=blRandom(bk);draw();const o=blCompose(bk,sel);if(o)say(o.jp);return}
  else if(d.bla==="clear")sel=blEmpty(bk);
  else return;
  draw()};
 draw();
}
/* Builders tab: orders + every sentence builder */
let bTab="resv";
function renderBuild(){
 const V=$("#v-build"),keys=[...Object.keys(BL),"order"],nm=k=>k==="order"?"Orders (café, food, bar…)":BL[k].name;
 V.innerHTML=`<h1 class="ltitle">Builders</h1><p class="mute small">Tap options and a full, natural sentence builds itself. <i class="ic i-volume-2"></i> plays it; <i class="ic i-dices"></i> gives you a random one to say out loud. Once you've studied 3+ phrases in a theme, random ones also show up in your reviews.</p><div class="obtabs" style="margin-top:12px">${keys.map(k=>`<button type="button" class="obc${k===bTab?" on":""}" data-bt="${k}" aria-pressed="${k===bTab}">${esc(nm(k))}</button>`).join("")}</div><div id="bwrap"></div><div id="bextra"></div>`;
 V.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>{bTab=b.dataset.bt;renderBuild()});
 const w=$("#bwrap");if(bTab==="order")mountOB(w,"coffee");else mountBL(w,bTab);if(bTab==="count")counterChart($("#bextra"));
}
/* random builder cards in reviews: theme builders unlock at 3+ studied phrases in their theme; the haircut builder at 20 phrases overall */
function buildKeys(){const n=Object.keys(S.items);return Object.keys(BL).filter(k=>BL[k].tag?n.filter(id=>ITEM[id]&&ITEM[id].tag===BL[k].tag).length>=3:n.length>=20)}

/* ---------- roleplay: Claude plays the staff or local, the learner types replies ---------- */
/* each: id, name, tag (phrase theme), who (Claude's role), scene (for the prompt), tasks (mission pool; 3–4 are picked) */
const RP=[
{id:"konbini",name:"Konbini checkout",tag:"konbini",who:"the convenience-store clerk",scene:"At a konbini register. The learner brings a bento and a drink to the counter.",
 tasks:["Get your bento heated up","Say you don't need a bag","Ask for chopsticks","Pay with your transit IC card","Pay by card","Say you don't need the receipt","Ask where the ATM is","Buy a coffee from the machine (ask for a small hot one)"]},
{id:"cafe",name:"Café",tag:"coffee",who:"the café barista",scene:"At a café counter. The barista greets the learner and takes the order.",
 tasks:["Order an iced latte, medium size","Ask for oat milk","Ask for less ice","Say it's for here, not to go","Order a hot coffee to go","Add a slice of cake","Ask what they recommend","Ask if they have decaf"]},
{id:"restaurant",name:"Restaurant",tag:"food",who:"the restaurant server",scene:"A casual Japanese restaurant. The server greets the learner at the entrance.",
 tasks:["Say there are 2 people","Ask for an English menu","Ask what they recommend","Order the fried chicken set meal","Ask for a large portion of rice","Say you can't eat green onions","Ask for some water","Ask for the check, paid separately"]},
{id:"ramen",name:"Ramen shop",tag:"food",who:"the ramen shop staff member",scene:"A small ramen shop. The learner bought a meal ticket and hands it over at the counter.",
 tasks:["Ask for firm noodles","Ask for a rich flavor","Ask for less oil","Add a seasoned egg","Order extra noodles (kaedama) partway through","Ask if you can pay by card","Ask for a paper apron"]},
{id:"izakaya",name:"Izakaya",tag:"cafe",who:"the izakaya server",scene:"A lively izakaya in the evening. The server shows the learner to a seat and takes drink orders.",
 tasks:["Order a draft beer to start","Ask what's good to eat","Order a highball, strong","Ask if there's an all-you-can-drink plan","Order another round of the same","Ask about the table charge (otōshi)","Ask what time last order is"]},
{id:"resv",name:"Reserving a table (phone)",tag:"resv",who:"the restaurant staff member answering the phone",scene:"A phone call to a restaurant. Staff answer with the restaurant name.",
 tasks:["Book for 2 people on Dec 20 at 7 pm","Ask for counter seats","Ask for the set course","Say it's a birthday","Mention a food allergy","Ask if kids are OK","Give your name for the booking","Ask if they have an English menu"]},
{id:"hotel",name:"Hotel front desk",tag:"hotel",who:"the hotel front-desk clerk",scene:"At a hotel front desk in the afternoon.",
 tasks:["Check in (you have a reservation)","Ask what time breakfast is","Ask for the Wi-Fi password","Ask them to keep your bags after checkout","Ask for late checkout","Ask for an extra towel","Ask where the nearest konbini is","Ask if you can check in early"]},
{id:"train",name:"Shinkansen ticket counter",tag:"train",who:"the JR ticket-counter clerk",scene:"At a JR ticket counter (midori no madoguchi) at Tokyo Station.",
 tasks:["Buy 2 tickets to Kyoto","Ask for reserved seats","Ask for a window seat","Ask for seats together","Ask for the next train","Buy a round trip","Ask which platform it leaves from","Ask how long it takes"]},
{id:"dir",name:"Asking directions",tag:"dir",who:"a friendly local passer-by",scene:"On a street near a station. The learner stops a local to ask for help; the local answers.",
 tasks:["Ask where the station is","Ask how long it takes on foot","Ask if there's a konbini nearby","Ask which exit to use","Ask if you can walk there","Thank them politely"]},
{id:"taxi",name:"Taxi",tag:"dir",who:"the taxi driver",scene:"The learner gets into a taxi. The driver asks where to.",
 tasks:["Go to Tokyo Station","Show an address and ask to go there","Ask to stop at a konbini on the way","Ask to open the trunk","Say you're in a hurry","Ask to stop here","Ask if you can pay by card","Ask for a receipt"]},
{id:"pharm",name:"Pharmacy",tag:"help",who:"the pharmacist",scene:"At a drugstore pharmacy counter.",
 tasks:["Ask for medicine for a headache","Say it started yesterday","Say you have no allergies","Ask for something non-drowsy","Ask how many times a day to take it","Ask for something for a sore throat","Ask if it's OK after meals"]},
{id:"hair",name:"Hair salon",tag:"",who:"the hairstylist",scene:"At a hair salon. The stylist seats the learner and asks what they'd like.",
 tasks:["Ask for a cut","Ask for about 3 cm off","Ask to keep the bangs as they are","Ask for it a bit shorter overall","Show a photo and ask for this style","Say no shampoo","Say no styling product"]},
{id:"tcg",name:"Pokémon card shop",tag:"tcg",who:"the card-shop clerk",scene:"At a Pokémon card shop in Akihabara with singles in a glass showcase.",
 tasks:["Ask if they have the Pikachu SAR","Ask to see a card in the showcase","Ask about the card's condition","Ask the price","Ask if it can be cheaper for two","Ask them to hold it until tomorrow","Ask when the next restock is","Ask if the box is tax-free"]},
{id:"shop",name:"Clothes shop",tag:"shop",who:"the shop assistant",scene:"In a clothing shop in Shibuya.",
 tasks:["Say you're just looking","Ask to try it on","Ask for a bigger size","Ask if there are other colors","Ask if it's tax-free","Ask how much it is","Say you'll take it"]},
{id:"talk",name:"Small talk with a local",tag:"talk",who:"a friendly local sitting next to the learner at an izakaya counter",scene:"At an izakaya counter, the local starts chatting with the learner.",
 tasks:["Say where you're from","Say what you do for work","Say how long you've studied Japanese","Say why you like Japan","Talk about your hobbies","Ask for a food recommendation nearby","Ask about their hobbies"]},
{id:"koban",name:"Lost item at a kōban",tag:"help",who:"the police officer at the kōban (police box)",scene:"At a kōban. The learner lost something.",
 tasks:["Say you lost your wallet","Say where you think you lost it","Say when you lost it","Describe it (black, leather)","Give your phone number","Ask what to do next"]},
];
let rpSel="cafe",rpMode="free",rpS=null;
const rpOK=()=>!!sample;
function renderRoleplay(){
 const V=$("#v-rp");
 if(rpS&&!rpS.over)return rpDraw();
 V.innerHTML=`<h1 class="ltitle">Roleplay</h1><p class="mute small">Pick a place. Claude plays the staff or local in natural Japanese; you type your replies (romaji is fine). Corrections and new words come at the end, so you can stay in the moment.</p>
 ${rpOK()?"":'<p class="note">Roleplay needs Claude to play the other person. Open this app inside Claude to use it.</p>'}
 <div class="obtabs" style="margin-top:12px">${RP.map(r=>`<button type="button" class="obc${r.id===rpSel?" on":""}" data-rps="${r.id}" aria-pressed="${r.id===rpSel}">${esc(r.name)}</button>`).join("")}</div>
 <h2 style="margin-top:4px">How do you want to play?</h2>
 <div class="row" role="group" aria-label="Mode"><button type="button" class="obc${rpMode==="free"?" on":""}" data-rpm="free" aria-pressed="${rpMode==="free"}">Freestyle</button><button type="button" class="obc${rpMode==="mission"?" on":""}" data-rpm="mission" aria-pressed="${rpMode==="mission"}">Mission</button></div>
 <p class="small mute">${rpMode==="free"?"Say whatever you want. End whenever you like.":"You get a checklist of things to do in Japanese. Each ticks off as you manage it."}</p>
 <div class="row"><button class="pri" id="rpgo"${rpOK()?"":" disabled"}>Start: ${esc(RP.find(r=>r.id===rpSel).name)}</button></div>
 ${S.rpLog.length?`<h2>Recent</h2>${S.rpLog.slice(-5).reverse().map(l=>`<div class="small" style="margin:4px 0">${esc(l.d)} · ${esc((RP.find(r=>r.id===l.s)||{name:l.s}).name)} · ${l.m==="mission"?`mission ${l.done}/${l.of}`:"freestyle"} · ${l.turns} turns</div>`).join("")}`:""}`;
 V.querySelectorAll("[data-rps]").forEach(b=>b.onclick=()=>{rpSel=b.dataset.rps;renderRoleplay()});
 V.querySelectorAll("[data-rpm]").forEach(b=>b.onclick=()=>{rpMode=b.dataset.rpm;renderRoleplay()});
 $("#rpgo").onclick=()=>rpStart(rpSel,rpMode);
}
function rpStart(id,mode){
 const r=RP.find(x=>x.id===id);
 rpS={r,mode,lines:[],tasks:mode==="mission"?shuffle(r.tasks.slice()).slice(0,3+Math.floor(Math.random()*2)).map(t=>({t,done:false})):[],busy:true,over:false,ended:false,turns:0};
 rpDraw();rpTurn();
}
function rpLearnerContext(){
 const known=Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].reps>0&&ITEM[id].tag!=="grammar"&&ITEM[id].tag!=="jlpt").map(id=>plain(ITEM[id].jp));
 return `The learner studied Japanese for 4 years in high school (AP score 4) but forgot most of it; now relearning for travel and Japanese media. They speak polite です/ます Japanese. Phrases and words they have studied: ${shuffle(known).slice(0,40).join("、")||"(just starting)"}.`;
}
async function rpTurn(){
 const s=rpS,r=s.r;s.busy=true;rpDraw();
 const tx=s.lines.map(l=>(l.me?"LEARNER: ":"YOU: ")+(l.me?l.jp:plain(l.jp))).join("\n");
 const prompt=`You are role-playing ${r.who} in Japan for a Japanese learner. Scene: ${r.scene}
${rpLearnerContext()}
Rules: Stay in character and speak only natural Japanese as a real ${r.who} would (staff use standard service keigo such as いらっしゃいませ, 〜でございます, かしこまりました; locals speak friendly, natural Japanese). Keep each line short: 1–2 sentences, simple enough for a returning learner, but use the words real people use, and now and then one useful new word to grow their vocabulary. Respond to what the learner actually said; if it is unclear or wrong, react as a real person would (ask again, guess politely). Never correct their Japanese or switch to English during the roleplay. Do not do the learner's tasks for them.${s.tasks.length?`
The learner's secret checklist (do not mention it): ${s.tasks.map((t,i)=>i+": "+t.t).join("; ")}. Mark a task done only when the learner's own Japanese clearly accomplished it. Leave room for them to bring up each one (a natural pause or "ほかに何かございますか" is fine).`:""}
Conversation so far:
${tx||"(nothing yet: you speak first, opening the scene naturally)"}
Reply with JSON only: {"jp":"your next line in Japanese, with kanji readings marked like {漢字|かんじ} for every kanji word","en":"English translation","done":[indexes of checklist tasks completed so far, cumulative],"end":true if the scene has naturally finished (goodbye said${s.tasks.length?", or every task is done and you have wrapped up":""}) else false}`;
 let out=null;
 try{out=await sample.json(prompt,{modelTier:"quick"})}catch(e){}
 s.busy=false;
 if(!out||!out.jp){s.err="Claude didn't answer. Try sending again.";return rpDraw()}
 s.err="";
 const line={me:false,jp:String(out.jp),en:String(out.en||"")};s.lines.push(line);
 if(Array.isArray(out.done))out.done.forEach(i=>{if(s.tasks[+i])s.tasks[+i].done=true});
 if(out.end)s.ended=true;
 seenK(line.jp);rpDraw();say(line.jp);
}
function rpDraw(){
 const V=$("#v-rp"),s=rpS,r=s.r;
 V.innerHTML=`<div class="row" style="margin:0 0 10px"><button id="rpback"><i class="ic i-arrow-left"></i>Scenarios</button></div>
 <div class="card"><div class="ctop speak"><span><i class="ic i-drama"></i>${esc(r.name)}</span><span>${s.mode==="mission"?`Mission ${s.tasks.filter(t=>t.done).length}/${s.tasks.length}`:"Freestyle"}</span></div><div class="cbody">
 ${s.tasks.length?`<div class="small" style="margin:0 0 10px"><b>Your mission</b>${s.tasks.map(t=>`<div style="margin:3px 0">${t.done?'<i class="ic i-square-check-big" style="color:var(--ok)" aria-label="done"></i>':'<i class="ic i-square" aria-label="to do"></i>'} ${esc(t.t)}</div>`).join("")}</div>`:""}
 <div id="rplog">${s.lines.map((l,i)=>`<div class="line ${l.me?"B":"A"}"><span class="who">${l.me?"You":'<i class="ic i-user-round" style="width:16px;height:16px"></i>'}</span><div><div class="t" lang="ja">${l.me?esc(l.jp):ruby(l.jp)}</div>${l.me?"":`<div class="row" style="margin:2px 0 0;gap:6px"><button type="button" class="obc" data-rpp="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><button type="button" class="obc" data-rpe="${i}" aria-expanded="${!!l.showEn}">${l.showEn?"Hide":"English"}</button></div>${l.showEn?`<div class="e">${esc(l.en)}</div>`:""}`}</div></div>`).join("")}</div>
 ${s.busy?'<p class="mute">…</p>':""}${s.err?`<p class="note">${esc(s.err)}</p>`:""}
 ${s.hint?`<p class="note"><i class="ic i-lightbulb"></i> Try: <span lang="ja">${ruby(s.hint.jp)}</span> <span class="mute">(${esc(s.hint.en)})</span></p>`:""}
 ${s.ended?'<p class="note">The scene has wrapped up. See how you did.</p>':""}
 <form class="ans" id="rpf"><input type="text" id="ai" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" placeholder="${S.romaji?"type romaji or Japanese":"日本語で"}"${s.busy||s.ended?" disabled":""}>${S.romaji?'<button type="button" class="kk" id="kk" aria-pressed="false">あ</button>':""}<button class="pri"${s.busy||s.ended?" disabled":""}>Send</button></form>
 <div class="row"><button id="rphint"${s.busy||s.ended?" disabled":""}>💡 Hint</button><button id="rpend" class="${s.ended?"pri":""}"${s.busy?" disabled":""}>Finish & get feedback</button></div>
 </div></div>`;
 $("#rpback").onclick=()=>{rpS=null;renderRoleplay()};
 V.querySelectorAll("[data-rpp]").forEach(b=>b.onclick=()=>say(s.lines[+b.dataset.rpp].jp));
 V.querySelectorAll("[data-rpe]").forEach(b=>b.onclick=()=>{const l=s.lines[+b.dataset.rpe];l.showEn=!l.showEn;rpDraw()});
 const inp=$("#ai");if(!s.busy&&!s.ended){inp.focus();romajiInput(inp)}
 $("#rpf").onsubmit=e=>{e.preventDefault();if(s.busy||s.ended)return;if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);const v=inp.value.trim();if(!v)return;
  s.lines.push({me:true,jp:v});s.turns++;s.hint=null;rpTurn()};
 $("#rphint").onclick=async()=>{if(s.busy)return;s.busy=true;rpDraw();let h=null;
  try{h=await sample.json(`A Japanese learner is in a roleplay. Scene: ${r.scene} The other person is ${r.who}. ${rpLearnerContext()}${s.tasks.length?` Their remaining tasks: ${s.tasks.filter(t=>!t.done).map(t=>t.t).join("; ")}.`:""}
Conversation so far:
${s.lines.map(l=>(l.me?"LEARNER: ":"OTHER: ")+(l.me?l.jp:plain(l.jp))).join("\n")}
Suggest the learner's natural next line: polite です/ます, short, the way locals really say it (item + で / お願いします rather than 〜をください). Reply with JSON only: {"jp":"the line, with readings marked like {漢字|かんじ}","en":"English"}`,{modelTier:"quick"})}catch(e){}
  s.busy=false;s.hint=h&&h.jp?{jp:String(h.jp),en:String(h.en||"")}:null;if(!s.hint)s.err="Couldn't get a hint just now.";rpDraw()};
 $("#rpend").onclick=rpFinish;
 const lg=$("#rplog");if(lg&&lg.lastElementChild)lg.lastElementChild.scrollIntoView({block:"nearest"});
}
async function rpFinish(){
 const s=rpS,r=s.r,V=$("#v-rp");s.over=true;
 const mine=s.lines.filter(l=>l.me);
 S.rpLog.push({d:ymd(),s:r.id,m:s.mode,done:s.tasks.filter(t=>t.done).length,of:s.tasks.length,turns:s.turns});S.rpLog=S.rpLog.slice(-30);save();
 if(!mine.length){rpS=null;return renderRoleplay()}
 V.innerHTML=`<div class="card"><div class="ctop place"><span><i class="ic i-drama"></i>${esc(r.name)} · feedback</span><span>${ymd()}</span></div><div class="cbody"><p class="mute">Claude is reviewing your Japanese…</p></div></div>`;
 let f=null;
 try{f=await sample.json(`You are a friendly Japanese teacher. A learner (polite-first, relearning for travel and media) just did a roleplay. Scene: ${r.scene} The other person was ${r.who}.${s.tasks.length?` Their checklist: ${s.tasks.map(t=>t.t+(t.done?" (done)":" (not done)")).join("; ")}.`:""}
Transcript:
${s.lines.map(l=>(l.me?"LEARNER: ":"OTHER: ")+(l.me?l.jp:plain(l.jp))).join("\n")}
Give feedback on the learner's lines only. Reply with JSON only: {"overall":"one or two encouraging sentences in English on how it went","fixes":[{"you":"what they typed","better":"the natural polite version, readings marked like {漢字|かんじ}","why":"under 15 words"}] (at most 5, only lines that were wrong or unnatural; prefer how locals really say it),"words":[{"jp":"useful word or short phrase from this scene, readings marked like {漢字|かんじ}","en":"meaning"}] (4 to 8 items: words the other person used that the learner may not know, plus words the learner needed but lacked)${s.tasks.length?`,"missed":"if any task was not done, one line showing how to say it in Japanese with readings marked, else empty"`:""}}`,{modelTier:"quick"})}catch(e){}
 if(!f){V.innerHTML=`<div class="card"><div class="cbody"><p>Claude couldn't review this one. Your conversation:</p>${s.lines.map(l=>`<p lang="ja">${l.me?"You: "+esc(l.jp):ruby(l.jp)}</p>`).join("")}<div class="row"><button class="pri" id="rpnew">New roleplay</button></div></div></div>`;$("#rpnew").onclick=()=>{rpS=null;renderRoleplay()};return}
 const words=(Array.isArray(f.words)?f.words:[]).slice(0,8).map(w=>({jp:String(w.jp||""),en:String(w.en||"")})).filter(w=>w.jp);
 const fixes=(Array.isArray(f.fixes)?f.fixes:[]).slice(0,5);
 const idOf=w=>{const p=plain(w.jp),v=VOC.find(x=>plain(x[2])===p);return v?VID(v):"r:"+p};
 V.innerHTML=`<div class="card"><div class="ctop place"><span><i class="ic i-drama"></i>${esc(r.name)} · feedback</span><span>${s.mode==="mission"?`Mission ${s.tasks.filter(t=>t.done).length}/${s.tasks.length}`:`${s.turns} turns`}</span></div><div class="cbody">
 <p>${esc(String(f.overall||""))}</p>
 ${s.tasks.length?`<div class="small" style="margin:8px 0">${s.tasks.map(t=>`<div>${t.done?'<i class="ic i-square-check-big" style="color:var(--ok)" aria-label="done"></i>':'<i class="ic i-square" aria-label="to do"></i>'} ${esc(t.t)}</div>`).join("")}</div>${f.missed?`<p class="small">For next time: <span lang="ja">${ruby(String(f.missed))}</span></p>`:""}`:""}
 <h3>Fixes</h3>${fixes.length?fixes.map(x=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div><div class="small mute">You: ${esc(String(x.you||""))}</div><div class="j" lang="ja">${ruby(String(x.better||""))}</div><div class="small mute">${esc(String(x.why||""))}</div></div></div>`).join(""):"<p>Nothing to fix. Nice.</p>"}
 <h3>New words</h3>${words.map((w,i)=>{const id=idOf(w),inR=!!S.items[id];return `<div class="drow"><button data-rws="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j" lang="ja">${ruby(w.jp)}</div><div class="small mute">${esc(w.en)}</div></div><button data-rwa="${i}" style="white-space:nowrap;min-width:max-content;padding-inline:10px" aria-label="Add to reviews"${inR?" disabled":""}>${inR?"✓":"+ Add"}</button></div>`}).join("")||"<p class='mute'>None this time.</p>"}
 ${words.length>1?'<div class="row"><button id="rwall">+ Add all to reviews</button></div>':""}
 <p class="small mute">Tap a word for its reading.</p>
 <div class="row"><button class="pri" id="rpagain">Play it again</button><button id="rpnew">New roleplay</button></div></div></div>`;
 seenK(...words.map(w=>w.jp),...fixes.map(x=>String(x.better||"")));
 const add=w=>{const id=idOf(w);if(id.startsWith("r:")){S.rpw[id]={jp:w.jp,en:w.en};registerRP(id)}vAdd(id)};
 V.querySelectorAll("[data-rws]").forEach(b=>b.onclick=()=>say(words[+b.dataset.rws].jp));
 V.querySelectorAll("[data-rwa]").forEach(b=>b.onclick=()=>{add(words[+b.dataset.rwa]);save();b.disabled=true;b.textContent="✓"});
 if($("#rwall"))$("#rwall").onclick=()=>{words.forEach(add);save();V.querySelectorAll("[data-rwa]").forEach(b=>{b.disabled=true;b.textContent="✓"})};
 $("#rpagain").onclick=()=>rpStart(r.id,s.mode);$("#rpnew").onclick=()=>{rpS=null;renderRoleplay()};
}
/* words saved from roleplays become review items, shown as Tango · From roleplays */
VLIST.rp={name:"From roleplays",group:"Roleplay"};VLIST.kj={name:"From the Kanji tab",group:"Kanji"};
function registerRP(id){if(ITEM[id]||!S.rpw[id])return;const w=S.rpw[id];ITEM[id]={id,tag:"vocab",lvl:0,jp:w.jp,en:w.en,cas:"",note:w.src==="kanji"?"Saved from the Kanji tab.":"Saved from a roleplay.",who:"",tb:"",v:{list:w.src==="kanji"?"kj":"rp",jl:0,pos:"n",ex:"",exen:""}}}
Object.keys(S.rpw).forEach(registerRP);

/* ---------- grammar: one point a day; its drills join the reviews ---------- */
/* each: id, title, pattern, how[], use, examples[[jp,en]], drills[[english prompt, answer, hint]] */
const G=[
{id:"masu",title:"Polite verbs: 〜ます forms",pattern:"verb stem + ます / ません / ました / ませんでした",
 how:["Group 1 (u-verbs): change the last -u sound to -i, add ます: {行|い}く → {行|い}きます, {飲|の}む → {飲|の}みます, {買|か}う → {買|か}います","Group 2 (ru-verbs): drop る, add ます: {食|た}べる → {食|た}べます, {見|み}る → {見|み}ます","Irregular: する → します, {来|く}る → {来|き}ます","Negative ません · past ました · past negative ませんでした"],
 use:"The default with anyone you don't know well: staff, strangers, coworkers.",
 ex:[["{明日|あした}{東京|とうきょう}に{行|い}きます","I'm going to Tokyo tomorrow."],["お{酒|さけ}は{飲|の}みません","I don't drink alcohol."],["{昨日|きのう}ラーメンを{食|た}べました","I ate ramen yesterday."]],
 dr:[["I'll go to Kyoto tomorrow.","{明日|あした}{京都|きょうと}に{行|い}きます","{行|い}く → {行|い}きます"],["I don't eat meat.","{肉|にく}は{食|た}べません","Negative: ません"],["I bought it yesterday.","{昨日|きのう}{買|か}いました","Past: ました"]]},
{id:"te",title:"The て-form: the glue of Japanese",pattern:"verb → 〜て / 〜で",
 how:["う・つ・る → って: {買|か}う → {買|か}って, {待|ま}つ → {待|ま}って, {乗|の}る → {乗|の}って","む・ぶ・ぬ → んで: {飲|の}む → {飲|の}んで, {遊|あそ}ぶ → {遊|あそ}んで","く → いて, ぐ → いで: {書|か}く → {書|か}いて, {泳|およ}ぐ → {泳|およ}いで (exception: {行|い}く → {行|い}って)","す → して: {話|はな}す → {話|はな}して","Group 2: drop る + て: {食|た}べる → {食|た}べて · Irregular: する → して, {来|く}る → {来|き}て"],
 use:"Needed for requests, 'and then', ongoing actions and permission. Worth learning cold.",
 ex:[["ちょっと{待|ま}ってください","Please wait a moment."],["{駅|えき}に{行|い}って、{電車|でんしゃ}に{乗|の}ります","I'll go to the station and get on the train."]],
 dr:[["Make the て-form of {飲|の}む (to drink).","{飲|の}んで","む → んで"],["Please wait.","{待|ま}ってください","{待|ま}つ → {待|ま}って"],["Make the て-form of {行|い}く (to go).","{行|い}って","The one exception to く → いて"]]},
{id:"tai",title:"I want to ~: 〜たいです",pattern:"verb stem + たいです",
 how:["Take the ます form and swap ます for たい: {行|い}きます → {行|い}きたい, {食|た}べます → {食|た}べたい","Add です to be polite: {行|い}きたいです","Don't want: 〜たくないです · wanted: 〜たかったです"],
 use:"For things (nouns) you want, use 〜がほしいです. When asking for help, 〜たいんですが sounds softer. Don't ask a superior 〜たいですか; it sounds blunt.",
 ex:[["{温泉|おんせん}に{行|い}きたいです","I want to go to an onsen."],["お{寿司|すし}が{食|た}べたいです","I want to eat sushi."],["{今日|きょう}は{出|で}かけたくないです","I don't want to go out today."]],
 dr:[["I want to go to Osaka.","{大阪|おおさか}に{行|い}きたいです","{行|い}きます → {行|い}きたい"],["I want to eat ramen.","ラーメンが{食|た}べたいです","が or を both work"],["I don't want to go.","{行|い}きたくないです","たい → たくない"]]},
{id:"request",title:"Asking for things: 〜てください / 〜てもらえますか",pattern:"て-form + ください / もらえますか",
 how:["て-form + ください: {見|み}せてください","Softer: て-form + もらえますか: {見|み}せてもらえますか","More formal: 〜ていただけますか"],
 use:"〜てください can sound like an instruction. With staff and strangers, 〜てもらえますか is friendlier.",
 ex:[["もう{一度|いちど}{言|い}ってもらえますか","Could you say that again?"],["ここに{書|か}いてください","Please write it here."]],
 dr:[["Could you speak slowly?","ゆっくり{話|はな}してもらえますか","{話|はな}す → {話|はな}して"],["Please show me.","{見|み}せてください","{見|み}せる → {見|み}せて"],["Could you write it here?","ここに{書|か}いてもらえますか","{書|か}く → {書|か}いて"]]},
{id:"temoii",title:"May I ~?: 〜てもいいですか",pattern:"て-form + もいいですか",
 how:["{撮|と}る → {撮|と}って → {撮|と}ってもいいですか","Yes: いいですよ / どうぞ","No: すみません、ちょっと…"],
 use:"Casual: 〜ていい？ ({撮|と}っていい？).",
 ex:[["ここに{座|すわ}ってもいいですか","May I sit here?"],["{試着|しちゃく}してもいいですか","May I try it on?"]],
 dr:[["May I take a photo?","{写真|しゃしん}を{撮|と}ってもいいですか","{撮|と}る → {撮|と}って"],["May I sit here?","ここに{座|すわ}ってもいいですか","{座|すわ}る → {座|すわ}って"],["May I use this?","これを{使|つか}ってもいいですか","{使|つか}う → {使|つか}って"]]},
{id:"teiru",title:"Doing now, or a state: 〜ています",pattern:"て-form + います",
 how:["{待|ま}つ → {待|ま}って → {待|ま}っています","Spoken Japanese drops the い: {待|ま}ってます; casual {待|ま}ってる","States, too: {住|す}んでいます (I live), {知|し}っています (I know)"],
 use:"'I don't know' is {知|し}りません, not {知|し}っていません. ~てる is everywhere in anime.",
 ex:[["{今|いま}、{駅|えき}で{待|ま}ってます","I'm waiting at the station now."],["{雨|あめ}が{降|ふ}っています","It's raining."]],
 dr:[["I'm waiting at the station.","{駅|えき}で{待|ま}っています","{待|ま}つ → {待|ま}って + います"],["It's raining.","{雨|あめ}が{降|ふ}っています","{降|ふ}る → {降|ふ}って"],["Do you know (it)?","{知|し}っていますか","{知|し}る → {知|し}って"]]},
{id:"plain",title:"Plain forms: how friends and anime talk",pattern:"dictionary · ない · た · なかった",
 how:["Dictionary: {行|い}く, {食|た}べる, する, {来|く}る","Negative: group 1 -u → -anai ({行|い}かない, {買|か}わない); group 2 drop る + ない ({食|た}べない); しない, {来|こ}ない","Past: same sound changes as て-form, with た/だ: {行|い}った, {飲|の}んだ, {食|た}べた","Past negative: ない → なかった: {行|い}かなかった"],
 use:"Used with friends and family, and in anime and inner thoughts. Also the base for んです, と思います and ほうがいい.",
 ex:[["{明日|あした}{行|い}く？ — うん、{行|い}く","Going tomorrow? — Yeah, I'm going."],["{昨日|きのう}{何|なに}{食|た}べた？","What did you eat yesterday?"]],
 dr:[["Plain past of {食|た}べる (ate).","{食|た}べた","Group 2: drop る + た"],["Plain negative of {行|い}く (don't go).","{行|い}かない","-u → -anai"],["Casual: Did you see it?","{見|み}た？","{見|み}る → {見|み}た"]]},
{id:"takoto",title:"Have done before: 〜たことがあります",pattern:"た-form + ことがあります",
 how:["た-form: {行|い}った, {食|た}べた, した","+ ことがあります: {行|い}ったことがあります","Never: 〜たことがありません (or ないです)"],
 use:"Great small-talk question: 〜たことがありますか? (Have you ever…?)",
 ex:[["{京都|きょうと}に{行|い}ったことがあります","I've been to Kyoto."],["{納豆|なっとう}を{食|た}べたことがありますか","Have you ever eaten natto?"]],
 dr:[["I've been to Kyoto.","{京都|きょうと}に{行|い}ったことがあります","{行|い}く → {行|い}った"],["Have you ever eaten natto?","{納豆|なっとう}を{食|た}べたことがありますか","{食|た}べる → {食|た}べた"],["I've never climbed Mt. Fuji.","{富士山|ふじさん}に{登|のぼ}ったことがありません","{登|のぼ}る → {登|のぼ}った"]]},
{id:"tari",title:"Things like A and B: 〜たり〜たりします",pattern:"た-form + り, た-form + り + します",
 how:["Put each action in た-form and add り: {食|た}べたり, {飲|の}んだり","Finish with します (habit/plan) or しました (past): {食|た}べたり{飲|の}んだりしました","Want to: 〜たり〜たりしたいです"],
 use:"Means 'things like … and …', a sample, not the full list. Perfect for 'What did you do on the weekend?'",
 ex:[["{週末|しゅうまつ}は{映画|えいが}を{見|み}たり、{買|か}い{物|もの}したりしました","On the weekend I watched a movie, went shopping, that kind of thing."],["{京都|きょうと}でお{寺|てら}を{見|み}たり、{抹茶|まっちゃ}を{飲|の}んだりしたいです","In Kyoto I want to see temples, drink matcha and so on."]],
 dr:[["On weekends I do things like watch movies and read books.","{週末|しゅうまつ}は{映画|えいが}を{見|み}たり、{本|ほん}を{読|よ}んだりします","{読|よ}む → {読|よ}んだり"],["In Tokyo I did things like shopping and eating.","{東京|とうきょう}で{買|か}い{物|もの}したり、{食|た}べたりしました","Past: end with しました"],["I want to do things like go to an onsen and eat sushi.","{温泉|おんせん}に{行|い}ったり、お{寿司|すし}を{食|た}べたりしたいです","End with したいです"]]},
{id:"hougaii",title:"It's better to ~: 〜たほうがいいです",pattern:"た-form + ほうがいいです · ない-form + ほうがいいです",
 how:["Do it: た-form + ほうがいいです: {予約|よやく}したほうがいいです","Better not: ない-form (not た!) + ほうがいいです: {行|い}かないほうがいいです","Soften it: 〜たほうがいいと{思|おも}いますよ"],
 use:"It's fairly strong advice. Japanese speakers often soften it with と思います.",
 ex:[["{早|はや}く{行|い}ったほうがいいですよ","You'd better go early."],["{夜|よる}は{一人|ひとり}で{歩|ある}かないほうがいいです","Better not to walk alone at night."]],
 dr:[["You'd better make a reservation.","{予約|よやく}したほうがいいです","する → した"],["It's better to bring cash.","{現金|げんきん}を{持|も}って{行|い}ったほうがいいです","{持|も}って{行|い}く → {持|も}って{行|い}った"],["It's better not to eat it.","{食|た}べないほうがいいです","ない-form, not た-form"]]},
{id:"ndesu",title:"Explaining and softening: 〜んです / 〜んですが",pattern:"plain form + んです · noun + なんです",
 how:["Plain form + んです: {行|い}くんです, {行|い}ったんです","Nouns and な-adjectives: + なんです: {初|はじ}めてなんです","Add が at the end to open a request: {予約|よやく}してないんですが…","Ask for an explanation: どうしたんですか (What happened?)"],
 use:"Adds 'the thing is…'. Real speech is full of it; textbooks underuse it.",
 ex:[["{財布|さいふ}をなくしたんです","The thing is, I lost my wallet."],["{道|みち}に{迷|まよ}ったんですが…","I'm lost… (could you help?)"]],
 dr:[["The thing is, I lost my phone.","スマホをなくしたんです","なくした + んです"],["I'd like to go to Shibuya… (asking for help)","{渋谷|しぶや}に{行|い}きたいんですが","たい + んですが"],["What happened?","どうしたんですか","した + んですか"]]},
{id:"mashou",title:"Let's / shall I: 〜ましょう / 〜ましょうか",pattern:"verb stem + ましょう(か)",
 how:["stem + ましょう: {行|い}きましょう (Let's go)","+ か to offer or suggest: {手伝|てつだ}いましょうか (Shall I help?)","Casual: {行|い}こう / {行|い}こうか"],
 use:"Offers with ましょうか are very polite and common from staff.",
 ex:[["そろそろ{行|い}きましょう","Let's get going."],["{写真|しゃしん}を{撮|と}りましょうか","Shall I take a photo for you?"]],
 dr:[["Let's eat.","{食|た}べましょう","{食|た}べます → {食|た}べましょう"],["Shall I take a photo (for you)?","{写真|しゃしん}を{撮|と}りましょうか","Add か to offer"],["Let's go together.","{一緒|いっしょ}に{行|い}きましょう","{行|い}きます → {行|い}きましょう"]]},
{id:"masenka",title:"Inviting: 〜ませんか",pattern:"verb stem + ませんか",
 how:["{行|い}きます → {行|い}きませんか (Won't you go? = Want to go?)","Casual: {行|い}かない？"],
 use:"Softer than ましょう because it leaves room to say no.",
 ex:[["{今度|こんど}{飲|の}みに{行|い}きませんか","Want to go for a drink sometime?"],["お{茶|ちゃ}しませんか","Want to grab a coffee?"]],
 dr:[["Would you like to have dinner together?","{一緒|いっしょ}に{晩|ばん}ご{飯|はん}を{食|た}べませんか","{食|た}べます → {食|た}べませんか"],["Want to go for a drink sometime?","{今度|こんど}{飲|の}みに{行|い}きませんか","{飲|の}みに{行|い}く = go drinking"],["Would you like to watch a movie?","{映画|えいが}を{見|み}ませんか","{見|み}ます → {見|み}ませんか"]]},
{id:"omou",title:"I think ~: 〜と思います",pattern:"plain form + と{思|おも}います · noun + だと{思|おも}います",
 how:["Plain form + と{思|おも}います: {雨|あめ}が{降|ふ}ると{思|おも}います","Nouns and な-adjectives need だ: {大丈夫|だいじょうぶ}だと{思|おも}います","I don't think…: make the first part negative: {来|こ}ないと{思|おも}います"],
 use:"Softens opinions. Japanese speakers use it much more than English speakers say 'I think'.",
 ex:[["{明日|あした}は{雨|あめ}だと{思|おも}います","I think it'll rain tomorrow."],["それはちょっと{高|たか}いと{思|おも}います","I think that's a bit expensive."]],
 dr:[["I think it's delicious.","{美味|おい}しいと{思|おも}います","い-adjective + と{思|おも}います"],["I think it will rain tomorrow.","{明日|あした}は{雨|あめ}が{降|ふ}ると{思|おも}います","{降|ふ}る (plain) + と"],["I don't think he'll come.","{彼|かれ}は{来|こ}ないと{思|おも}います","Negative goes in the first part"]]},
{id:"nakya",title:"Have to: 〜ないといけません / 〜なきゃ",pattern:"ない-form − い + ければなりません · ないと · なきゃ",
 how:["Formal: {行|い}かない → {行|い}かなければなりません","Everyday: {行|い}かないといけません","Casual: {行|い}かなきゃ / {行|い}かないと"],
 use:"なきゃ is everywhere in anime and real life: もう{行|い}かなきゃ! (I gotta go!)",
 ex:[["もう{帰|かえ}らないといけません","I have to go home now."],["{明日|あした}{早|はや}く{起|お}きなきゃ","I gotta get up early tomorrow."]],
 dr:[["I have to go now.","もう{行|い}かないといけません","{行|い}かない + といけません"],["I have to buy a ticket.","{切符|きっぷ}を{買|か}わないといけません","{買|か}う → {買|か}わない"],["Casual: Gotta go home!","{帰|かえ}らなきゃ","{帰|かえ}る → {帰|かえ}らない → {帰|かえ}らなきゃ"]]},
{id:"sugiru",title:"Too much: 〜すぎます",pattern:"verb stem / adjective stem + すぎます",
 how:["Verb stem + すぎます: {食|た}べすぎました (I ate too much)","い-adjective: drop い: {高|たか}い → {高|たか}すぎます","な-adjective: {静|しず}か → {静|しず}かすぎます"],
 use:"Also as a noun: {飲|の}みすぎ (drinking too much).",
 ex:[["{昨日|きのう}{飲|の}みすぎました","I drank too much yesterday."],["これはちょっと{高|たか}すぎます","This is a bit too expensive."]],
 dr:[["I ate too much.","{食|た}べすぎました","{食|た}べ + すぎました"],["It's too expensive.","{高|たか}すぎます","{高|たか}い → {高|たか}"],["It's too hot (weather).","{暑|あつ}すぎます","{暑|あつ}い → {暑|あつ}"]]},
{id:"temiru",title:"Try doing: 〜てみます",pattern:"て-form + みます",
 how:["{食|た}べる → {食|た}べて → {食|た}べてみます (I'll try eating it)","Want to try: 〜てみたいです","Please try: 〜てみてください"],
 use:"Great for food and new experiences.",
 ex:[["{納豆|なっとう}を{食|た}べてみました","I tried natto."],["{着物|きもの}を{着|き}てみたいです","I want to try wearing a kimono."]],
 dr:[["I'll try asking.","{聞|き}いてみます","{聞|き}く → {聞|き}いて"],["I want to try wearing a kimono.","{着物|きもの}を{着|き}てみたいです","〜てみたいです"],["Please try it (eating).","{食|た}べてみてください","〜てみてください"]]},
{id:"node",title:"Because: 〜から / 〜ので",pattern:"reason + から / ので + result",
 how:["Reason + から + result: {高|たか}いから{買|か}いません","ので is softer and more polite: {時間|じかん}がないので、タクシーで{行|い}きます","Nouns and な-adjectives: {雨|あめ}だから / {雨|あめ}なので"],
 use:"Use ので for polite explanations and excuses; から is more direct.",
 ex:[["{疲|つか}れたので、{先|さき}に{帰|かえ}ります","I'm tired, so I'll head home first."],["{雨|あめ}だから、タクシーで{行|い}こう","It's raining, so let's take a taxi."]],
 dr:[["Because I'm tired, I'll go home first.","{疲|つか}れたので、{先|さき}に{帰|かえ}ります","{疲|つか}れた + ので"],["It's expensive, so I won't buy it.","{高|たか}いので、{買|か}いません","い-adjective + ので"],["It's raining, so let's take a taxi.","{雨|あめ}なので、タクシーで{行|い}きましょう","Noun + なので"]]},
{id:"nagara",title:"While doing: 〜ながら",pattern:"verb stem + ながら",
 how:["{歩|ある}きます → {歩|ある}きながら","{食|た}べます → {食|た}べながら","Same person does both actions; the main action comes last."],
 use:"Cultural note: eating while walking ({食|た}べ{歩|ある}き) is frowned on in many places.",
 ex:[["{音楽|おんがく}を{聞|き}きながら{勉強|べんきょう}します","I study while listening to music."]],
 dr:[["I study while listening to music.","{音楽|おんがく}を{聞|き}きながら{勉強|べんきょう}します","{聞|き}きます → {聞|き}きながら"],["Let's talk while eating.","{食|た}べながら{話|はな}しましょう","{食|た}べ + ながら"],["I watch YouTube while eating.","{食|た}べながらYouTubeを{見|み}ます","Main action last"]]},
{id:"tsumori",title:"Plan to: 〜つもりです",pattern:"dictionary form + つもりです",
 how:["{行|い}く + つもりです: {行|い}くつもりです","Not planning to: {行|い}かないつもりです","For fixed schedules: 〜{予定|よてい}です"],
 use:"Talks about your intention; {予定|よてい} is for things already arranged.",
 ex:[["{来年|らいねん}また{日本|にほん}に{行|い}くつもりです","I plan to go to Japan again next year."]],
 dr:[["I plan to go to Japan again next year.","{来年|らいねん}また{日本|にほん}に{行|い}くつもりです","Dictionary form + つもり"],["I plan to stay in Kyoto for three days.","{京都|きょうと}に{三日|みっか}{泊|と}まるつもりです","{泊|と}まる = stay overnight"],["I'm not planning to buy it.","{買|か}わないつもりです","ない-form + つもり"]]},
{id:"sou",title:"Looks like: 〜そうです",pattern:"adjective stem / verb stem + そうです",
 how:["い-adjective: drop い: {美味|おい}しい → {美味|おい}しそう","な-adjective: {元気|げんき} → {元気|げんき}そう","Verb stem: {降|ふ}ります → {降|ふ}りそう (looks like it'll fall)","Exception: いい → よさそう"],
 use:"Constant on food TV and in real life: {美味|おい}しそう！ (That looks delicious!)",
 ex:[["うわ、{美味|おい}しそう！","Wow, that looks delicious!"],["{雨|あめ}が{降|ふ}りそうですね","Looks like it's going to rain."]],
 dr:[["That looks delicious!","{美味|おい}しそうですね","{美味|おい}しい → {美味|おい}しそう"],["Looks like it will rain.","{雨|あめ}が{降|ふ}りそうです","{降|ふ}ります → {降|ふ}りそう"],["Looks good, doesn't it?","よさそうですね","いい → よさそう"]]},
{id:"kiita",title:"I heard: 〜によると / 〜そうです / 〜らしい",pattern:"source + によると、plain form + そうです",how:["Plain form + そうです = 'I heard that…': {雨|あめ}が{降|ふ}るそうです","Noun / な-adjective + だそうです: {休|やす}みだそうです · {有名|ゆうめい}だそうです","Name the source with によると: ニュースによると · {噂|うわさ}によると (rumor has it)","らしい = apparently, from what I hear: {結婚|けっこん}するらしいです","Casual: 〜って: {明日|あした}{雨|あめ}だって","Don't mix up: {降|ふ}るそうです (I heard it'll fall) · {降|ふ}りそうです (it looks like it'll fall)"],use:"For passing on news, forecasts and gossip. {噂|うわさ}によると… is how a juicy story starts, and dramas use らしい and って constantly.",ex:[["{天気予報|てんきよほう}によると、{明日|あした}は{雪|ゆき}だそうです","According to the forecast, it'll snow tomorrow."],["{噂|うわさ}によると、あの{二人|ふたり}は{付|つ}き{合|あ}っているらしいです","Rumor has it those two are dating."],["あの{店|みせ}、すごく{美味|おい}しいそうですよ","I hear that place is really good."],["{田中|たなか}さん、{会社|かいしゃ}を{辞|や}めるって","Apparently Tanaka is quitting the company."]],dr:[["I heard it'll rain tomorrow.","{明日|あした}は{雨|あめ}が{降|ふ}るそうです","{降|ふ}る + そうです"],["According to the news, there was an earthquake.","ニュースによると、{地震|じしん}があったそうです","ニュースによると + past + そうです"],["Rumor has it he's getting married.","{噂|うわさ}によると、{彼|かれ}は{結婚|けっこん}するらしいです","{噂|うわさ}によると + らしい"],["I hear that museum is closed today.","あの{美術館|びじゅつかん}は{今日|きょう}{休|やす}みだそうです","Noun + だそうです"],["Apparently it's really popular.","すごく{人気|にんき}らしいです","Noun + らしい"]],mc:[["{明日|あした}は{雨|あめ}が＿＿そうです","I heard it'll rain tomorrow.",["{降|ふ}る","{降|ふ}り","{降|ふ}って"],0,"Hearsay: plain form + そうです"],["{雨|あめ}が＿＿そうですね（{空|そら}を{見|み}て）","Looks like it'll rain (looking at the sky).",["{降|ふ}り","{降|ふ}る","{降|ふ}った"],0,"Looks like: stem + そう"],["あの{人|ひと}は{先生|せんせい}＿＿そうです","I heard that person is a teacher.",["だ","の","な"],0,"Noun + だそうです"],["ニュース＿＿、{電車|でんしゃ}が{止|と}まっているそうです","According to the news, the trains are stopped.",["によると","にとって","について"],0,"Source + によると"],["{噂|うわさ}によると、{二人|ふたり}は{別|わか}れた＿＿","Rumor has it the two broke up.",["らしいです","ようにです","そうだです"],0,"らしい = apparently"],["あのラーメン{屋|や}は{美味|おい}しい＿＿よ","I hear that ramen shop is good.",["そうです","そうな","らしいな"],0,"い-adjective + そうです (hearsay)"],["{彼女|かのじょ}、{来週|らいしゅう}{日本|にほん}に{来|く}る＿＿","She's coming to Japan next week, apparently. (casual)",["って","でも","から"],0,"Casual hearsay: って"]]}
];

/* ---------- culture & history: a mini lesson every 3 days ---------- */
const C=[
{id:"kuuki",topic:"Social rules",title:"Reading the air",p:["Japanese has a phrase for sensing what isn't said: {空気|くうき}を{読|よ}む, 'reading the air'. People are expected to pick up on mood, hints and silence rather than wait to be told directly.","That's why a trailing ちょっと… means no, and why direct refusals feel harsh. Someone who misses the signals gets called KY ({空気|くうき}が{読|よ}めない), a slang label from the 2000s that still turns up in anime and variety shows."],w:[["{空気|くうき}を{読|よ}む","to read the air (the mood)"]],q:["What does ちょっと… usually signal?",["Yes, gladly","A polite no","Wait a second","I'm confused"],1]},
{id:"honne",topic:"Social rules",title:"Honne and tatemae",p:["{本音|ほんね} is what you really think; {建前|たてまえ} is the face you show in public. Keeping them apart isn't seen as lying. It keeps group life smooth.","A host saying 'come again anytime' may be tatemae. In Kyoto, offering guests ぶぶ{漬|づ}け (rice with tea) is a famous, half-joking example of a polite hint that it's time to leave. Close friends and drinking parties are where honne comes out."],w:[["{本音|ほんね}","true feelings"],["{建前|たてまえ}","public face"]],q:["Where does honne most often come out?",["Business meetings","With close friends and over drinks","On formal letters","At the bank"],1]},
{id:"uchisoto",topic:"Social rules",title:"Inside and outside",p:["Japanese society runs on {内|うち} (in-group) and {外|そと} (out-group): family, company or club versus everyone else. The language itself shifts with it.","When talking to an outsider, you lower your own group and raise theirs, even your boss. A receptionist will say {田中|たなか}は{今|いま}{席|せき}を{外|はず}しております, dropping さん from her own boss's name, because the caller is the outsider."],w:[["{内|うち}","inside, my group"],["{外|そと}","outside, others"]],q:["Why might a receptionist drop さん from her boss's name?",["She dislikes him","Her boss is in-group; the caller is outside","It's a typo","さん is only for women"],1]},
{id:"senpai",topic:"Social rules",title:"Senpai and kōhai",p:["{先輩|せんぱい} (seniors) and {後輩|こうはい} (juniors) structure schools, clubs and companies. Even one year of age or seniority sets who uses polite speech, who pours drinks and who carries equipment.","In return, senpai are expected to guide and often treat juniors to meals. That's why you'll hear '{先輩|せんぱい}!' in so many anime: the relationship is a core part of Japanese school life."],w:[["{先輩|せんぱい}","senior"],["{後輩|こうはい}","junior"]],q:["What is a senpai often expected to do for a kōhai?",["Nothing","Guide them and treat them to meals","Speak more politely to them","Call them sensei"],1]},
{id:"speechlv",topic:"Social rules",title:"Choosing how polite to be",p:["Every Japanese sentence signals a relationship: {敬語|けいご} up to {目上|めうえ} people, です/ます with equals you don't know well, casual タメ{口|ぐち} with friends and {目下|めした}. That's why people ask your age or school year early on: they need it to pick a level.","Going casual is a step closer, so it's usually offered by the senior person: タメ{口|ぐち}でいいよ ('you can talk casually'). Switching on your own can feel rude; staying stiff too long can feel cold. Part-time staff use a set script nicknamed バイト{敬語|けいご}, like こちらコーヒーになります, which purists call wrong. Foreigners get lots of slack, so です/ます is always safe."],w:[["{目上|めうえ}","people above you"],["{目下|めした}","people below you"],["タメ{口|ぐち}でいいよ","You can talk casually with me"]],q:["What's the usual way to move to casual speech?",["Just start using it","The senior person offers: タメ口でいいよ","Ask a teacher","Write it down"],1]},
{id:"meiwaku",topic:"Social rules",title:"Don't be a bother",p:["{迷惑|めいわく} means trouble or nuisance to others, and avoiding it shapes daily life. Phone calls on trains are taboo, so announcements ask you to set phones to マナーモード (silent).","People line up neatly on platforms, carry their trash home when there are no bins, and wear masks when sick. The motivation is less about rules than not inconveniencing others."],w:[["{迷惑|めいわく}","nuisance, trouble to others"],["マナーモード","silent mode"]],q:["Why are trains so quiet?",["It's illegal to talk","Avoiding being a nuisance to others","Phones don't work","Trains are soundproof"],1]},
{id:"gomi",topic:"Daily life",title:"Sorting the trash",p:["Many towns split garbage into burnable ({燃|も}えるゴミ), non-burnable, plastics, cans, bottles and PET bottles, each with its own pickup day. Rules vary by city, and residents get detailed charts.","Public bins are rare, partly since the 1995 Tokyo subway sarin attack, after which many were removed. Travelers usually carry trash until they find a konbini bin."],w:[["{燃|も}えるゴミ","burnable trash"],["ゴミ{箱|ばこ}","trash can"]],q:["Why are public trash cans rare?",["Japan has no trash","Many were removed after the 1995 subway attack","They're illegal","Only konbini sell bags"],1]},
{id:"trains",topic:"Daily life",title:"Why the trains are on time",p:["Japanese trains are famous for punctuality; the average Shinkansen delay is under a minute. Staff use {指差喚呼|しさかんこ}, pointing and calling out signals, which research shows cuts errors.","When a train is late, rail companies hand out a {遅延証明書|ちえんしょうめいしょ} (delay certificate) so commuters can show their employer. A train leaving 20 seconds early once made national news with a formal apology."],w:[["{遅延|ちえん}","delay"],["{指差喚呼|しさかんこ}","pointing and calling"]],q:["What is a 遅延証明書?",["A train ticket","A certificate proving your train was delayed","A seat reservation","A lost-property form"],1]},
{id:"konbini",topic:"Daily life",title:"Konbini as infrastructure",p:["Japan has over 50,000 convenience stores. Beyond food, they let you pay bills and taxes, pick up concert tickets, send parcels, print documents, use ATMs that take foreign cards, and buy event tickets.","Seasonal items, from おでん in winter to limited-edition sweets, are a big deal, and new products launch weekly. For many people living alone, the konbini is the kitchen."],w:[["コンビニ","convenience store"],["{新商品|しんしょうひん}","new product"]],q:["Which of these can you NOT usually do at a konbini?",["Pay a utility bill","Pick up concert tickets","Use an ATM","Renew your passport"],3]},
{id:"tips",topic:"Daily life",title:"No tipping, and still some cash",p:["Tipping isn't done in Japan; leaving money can confuse staff, who may chase you to return it. Good service, おもてなし, is considered part of the job.","Cash was long king, and some small restaurants and shrines are still {現金|げんきん}のみ. Cashless payment has grown fast, but carrying some yen is still wise. Money is placed on a small tray at the register, not handed over directly."],w:[["おもてなし","wholehearted hospitality"],["{現金|げんきん}","cash"]],q:["Where do you put your money when paying?",["In the clerk's hand","On the small tray","On the floor","In a tip jar"],1]},
{id:"omiyage",topic:"Daily life",title:"Gifts and omiyage",p:["After a trip, people bring back お{土産|みやげ} (local snacks) for coworkers and friends. Every region has its specialty, and stations are full of beautifully boxed sweets made for this.","Twice a year, many also send formal gifts: お{中元|ちゅうげん} in summer and お{歳暮|せいぼ} at year-end. Gifts are offered with both hands, often with a modest phrase like つまらないものですが ('it's nothing much')."],w:[["お{土産|みやげ}","souvenir gift"],["つまらないものですが","it's only a small thing (when giving a gift)"]],q:["What do people bring coworkers after a trip?",["Postcards","Local snacks (omiyage)","Cash","Nothing"],1]},
{id:"edo",topic:"History",title:"The Edo period (1603–1868)",p:["After centuries of war, the Tokugawa shogunate ruled from Edo (today's Tokyo) for over 250 years of peace. Foreign contact was tightly limited, and society was ordered into classes.","Cities boomed. Kabuki, ukiyo-e prints and sushi as fast food from street stalls all came from Edo's merchant culture. Many 'traditional' things travelers see today, from festivals to fine craftsmanship, took shape then."],w:[["{江戸|えど}","Edo, old Tokyo"],["{浮世絵|うきよえ}","ukiyo-e woodblock prints"]],q:["Which came from Edo's city culture?",["Anime","Sushi as street food","Baseball","Bullet trains"],1]},
{id:"meiji",topic:"History",title:"Meiji: catching up fast (1868–1912)",p:["When Western ships forced Japan open, a new government restored the emperor and set out to modernize at astonishing speed. The first railway ran from Shinbashi to Yokohama in 1872.","Samurai lost their status, Western clothes and schools spread, and Japan built factories, an army and a constitution within a generation. Mixing imported ideas with local ones remains a Japanese habit: think ramen, curry rice and Christmas KFC."],w:[["{明治|めいじ}","Meiji era"],["{鉄道|てつどう}","railway"]],q:["When did Japan's first railway open?",["1603","1872","1945","1964"],1]},
{id:"postwar",topic:"History",title:"From ruins to boom",p:["After defeat in 1945, Japan rebuilt under US occupation and then grew at record speed. The 1964 Tokyo Olympics and the brand-new Shinkansen showed the world a modern nation.","Big companies offered lifetime employment and pay by seniority, creating the classic salaryman. That deal shaped family life (a working father, a homemaking mother) and still influences expectations today."],w:[["{新幹線|しんかんせん}","bullet train"],["サラリーマン","salaryman, office worker"]],q:["What opened in time for the 1964 Olympics?",["The first railway","The Shinkansen","Tokyo Disneyland","Tokyo Skytree"],1]},
{id:"bubble",topic:"History",title:"The bubble and the lost decades",p:["In the late 1980s land and stock prices soared; the land under Tokyo's Imperial Palace was famously said to be worth more than all of California. The bubble burst around 1990.","Years of slow growth and falling prices followed, the 'lost decades'. Young people graduating in the 1990s–2000s faced the {就職氷河期|しゅうしょくひょうがき}, the 'employment ice age', which shaped a cautious, saving generation."],w:[["バブル","the bubble economy"],["{就職氷河期|しゅうしょくひょうがき}","employment ice age"]],q:["What was the 'employment ice age'?",["A cold winter","A period when graduates struggled to find jobs","A ski resort boom","A company name"],1]},
{id:"aging",topic:"History",title:"An aging society",p:["Nearly 30% of Japanese people are 65 or older, one of the highest shares in the world, and the population has been shrinking since the late 2000s.","You see it in rural towns with empty houses ({空|あ}き{家|や}), elderly taxi drivers and konbini staff, robots in care homes and a growing number of foreign workers. It's one of the biggest forces shaping Japan's future."],w:[["{高齢化|こうれいか}","population aging"],["{空|あ}き{家|や}","empty house"]],q:["About what share of people in Japan are 65+?",["5%","Nearly 30%","60%","Under 1%"],1]},
{id:"work",topic:"Work & media",title:"Work culture",p:["Long hours, {残業|ざんぎょう} (overtime), have been part of office life, and Japanese even has a word for death from overwork: {過労死|かろうし}. After-work drinking parties ({飲|の}み{会|かい}) build team bonds.","Reforms since 2019 cap overtime, and younger workers increasingly push for balance. Greetings like お{疲|つか}れ{様|さま}です, which you already know, come straight from this culture of shared effort."],w:[["{残業|ざんぎょう}","overtime"],["{飲|の}み{会|かい}","drinking party"]],q:["What does 残業 mean?",["Day off","Overtime","Lunch break","Promotion"],1]},
{id:"idols",topic:"Work & media",title:"Idol culture",p:["Japanese アイドル are performers sold on closeness to fans as much as talent. Groups like AKB48 built the 'idols you can meet' model: theater shows and handshake events.","Fans support their favorite ({推|お}し) by buying merch and votes, a practice called {推|お}し{活|かつ}. Strict image rules, including no-dating clauses, have drawn growing criticism."],w:[["{推|お}し","your favorite (idol, character)"],["{推|お}し{活|かつ}","supporting your favorite"]],q:["What is your 推し?",["Your boss","Your favorite idol or character","Your hometown","A snack"],1]},
{id:"anime",topic:"Work & media",title:"How anime gets made",p:["Most TV anime is funded by a {製作委員会|せいさくいいんかい}, a production committee of publishers, toy makers, music labels and TV stations who share costs and profits.","Studios do the actual work, often on tight schedules, and many junior animators earn very little. The industry is huge abroad, so streaming money is slowly changing how shows are funded."],w:[["{製作委員会|せいさくいいんかい}","production committee"],["アニメーター","animator"]],q:["Who usually funds a TV anime?",["The government","A production committee of companies","Fans directly","The animators"],1]},
{id:"variety",topic:"Work & media",title:"Variety TV",p:["Japanese バラエティ{番組|ばんぐみ} (variety shows) mix comedy, games and food. Bold on-screen captions, テロップ, repeat what people say, which makes them great listening and reading practice.","Many comedians work in duos: the ボケ says something silly, and the ツッコミ snaps back with a correction (often なんでやねん！ in Kansai dialect). You'll spot this rhythm in anime too."],w:[["ボケ","the funny one, the fool"],["ツッコミ","the straight man who corrects"]],q:["What is the ツッコミ's job?",["Cook the food","Correct the silly partner","Hold the camera","Sing"],1]},
{id:"onsen",topic:"Travel & etiquette",title:"Onsen rules",p:["At a hot spring ({温泉|おんせん}) you wash and rinse fully at the shower stools before getting in. The bath is for soaking, not cleaning, so no soap or towels go in the water.","Bathing is nude and split by gender: look for {男|おとこ} (men, often a blue curtain) and {女|おんな} (women, often red). Many onsen still turn away visible tattoos, so check first or look for タトゥーOK places, or cover small ones with a patch."],w:[["{温泉|おんせん}","hot spring"],["{男湯|おとこゆ}","men's bath"],["{女湯|おんなゆ}","women's bath"]],q:["What do you do before getting into the onsen?",["Put your towel in the water","Wash and rinse at the shower stools","Put on a swimsuit","Nothing, just get in"],1]},
{id:"shrinetemple",topic:"Travel & etiquette",title:"Shrines vs temples",p:["Shrines ({神社|じんじゃ}) are Shinto and have a {鳥居|とりい} gate at the entrance. Temples ({お寺|おてら}) are Buddhist, often with a big gate, a main hall and incense.","At a shrine: bow, toss a coin, bow twice, clap twice, pray, bow once (二礼二拍手一礼). At a temple you don't clap: put your hands together quietly. Most Japanese visit both and don't see a conflict."],w:[["{神社|じんじゃ}","Shinto shrine"],["{お寺|おてら}","Buddhist temple"],["{鳥居|とりい}","shrine gate"]],q:["Where do you clap your hands when you pray?",["At a temple","At a shrine","At both","At neither"],1]},
{id:"chopsticks",topic:"Travel & etiquette",title:"Chopstick taboos",p:["Never stand chopsticks ({箸|はし}) upright in rice, and never pass food from chopsticks to chopsticks. Both copy funeral rites, so they feel very wrong at a table.","Also avoid pointing with them, licking them, or hovering over dishes deciding. When taking from a shared plate, people often use the other end or serving chopsticks ({取り箸|とりばし}). Rest them on the holder ({箸置き|はしおき})."],w:[["{箸|はし}","chopsticks"],["{箸置き|はしおき}","chopstick rest"],["{取り箸|とりばし}","serving chopsticks"]],q:["Why is standing chopsticks in rice taboo?",["It's messy","It looks like a funeral rite","It means you're full","It's bad luck for exams"],1]},
{id:"trainmanners",topic:"Travel & etiquette",title:"Train manners",p:["On trains people keep quiet: phones on silent (マナーモード) and no calls. Eating on local trains is frowned on, but bentō and beer on the shinkansen are normal.","Seats near the doors marked {優先席|ゆうせんせき} are priority seats for the elderly, pregnant or injured. Wear your backpack on your front in a crowd, and line up at the marked spots on the platform."],w:[["{優先席|ゆうせんせき}","priority seat"],["マナーモード","silent mode"],["{車内|しゃない}","inside the train"]],q:["Where is eating a bentō normal?",["On a crowded commuter train","On the shinkansen","On the subway","Never"],1]},
{id:"ryokan",topic:"Travel & etiquette",title:"Staying at a ryokan",p:["A {旅館|りょかん} is a traditional inn: tatami rooms, futons laid out at night, and usually dinner and breakfast included. Take shoes off at the entrance and slippers off before stepping on tatami.","You can wear the {浴衣|ゆかた} in the room, at dinner and around the inn. Wrap left side over right; right over left is how the dead are dressed. Dinner times are set, so arrive on time."],w:[["{旅館|りょかん}","traditional inn"],["{浴衣|ゆかた}","cotton robe"],["{畳|たたみ}","tatami mat"]],q:["How do you wrap a yukata?",["Right side over left","Left side over right","Either way","Tied at the back only"],1]},
{id:"shoes",topic:"Travel & etiquette",title:"Shoes off",p:["Homes, ryokan, some restaurants, temples and even changing rooms want shoes off. The step-down entrance area is the {玄関|げんかん}: shoes stay there, pointing out.","Toilets often have their own トイレスリッパ. Wear them only in the toilet and don't forget to switch back: walking out in toilet slippers is a classic tourist mistake."],w:[["{玄関|げんかん}","entrance hall"],["スリッパ","slippers"],["{靴|くつ}を{脱|ぬ}ぐ","take off shoes"]],q:["What is the classic slipper mistake?",["Wearing slippers on tatami","Leaving the toilet in toilet slippers","Both of these","Neither"],2]},
{id:"queue",topic:"Travel & etiquette",title:"Lining up",p:["Japan lines up neatly: for trains, buses, elevators and popular restaurants. A long line ({行列|ぎょうれつ}) is seen as proof that a shop is good, so some people join just because it's long.","On escalators people stand on one side: the left in Tokyo, the right in Osaka. Railways now ask everyone to stand still on both sides, but the habit is strong."],w:[["{行列|ぎょうれつ}","queue, line"],["{並|なら}ぶ","to line up"],["{最後尾|さいこうび}","end of the line"]],q:["Which side do people stand on escalators in Osaka?",["Left","Right","Middle","Both"],1]},
{id:"trash2",topic:"Travel & etiquette",title:"Where did the bins go?",p:["Public bins are rare in Japan. Many were removed after the 1995 Tokyo subway sarin attack, and towns save money by not emptying them. People carry their trash home.","Look for bins at konbini, train stations and next to vending machines (for cans and bottles only). Separating burnable ({燃えるゴミ|もえるごみ}), PET bottles and cans is expected."],w:[["ゴミ{箱|ばこ}","trash bin"],["{燃|も}えるゴミ","burnable trash"],["ペットボトル","plastic bottle"]],q:["Why are public bins rare?",["They're illegal","Removed after a 1995 attack and to save money","Japan makes no trash","Bins are only underground"],1]},
{id:"money2",topic:"Travel & etiquette",title:"Paying: trays and IC cards",p:["At the register, put cash or your card on the small tray ({トレー|とれー}) instead of handing it over. The cashier counts change back to you on the tray too.","IC cards like Suica, PASMO and ICOCA work on trains, buses, konbini and vending machines all over Japan. Say 「カードで」 to pay by card, or 「Suicaで」 for an IC card."],w:[["トレー","cash tray"],["{交通系|こうつうけい}IC","transit IC card"],["チャージ","top-up"]],q:["What do you do with cash at the register?",["Hand it to the cashier","Put it on the tray","Leave it on the counter edge","Put it in a tip jar"],1]},
{id:"gifts2",topic:"Travel & etiquette",title:"Visiting someone's home",p:["Bring a small gift ({手土産|てみやげ}), often sweets from your town. Hand it over with both hands and a humble line like つまらないものですが ('it's nothing much').","Say お{邪魔|じゃま}します ('sorry to intrude') as you enter and お{邪魔|じゃま}しました when you leave. Shoes off, pointing to the door, and don't wander into rooms you weren't invited into."],w:[["{手土産|てみやげ}","visiting gift"],["お{邪魔|じゃま}します","sorry to intrude (entering)"],["つまらないものですが","it's nothing much, but…"]],q:["What do you say as you enter someone's home?",["いただきます","お邪魔します","ただいま","ごちそうさま"],1]},
{id:"shun",topic:"Food & seasons",title:"Eating with the seasons",p:["Japanese food is built around {旬|しゅん}: the short season when an ingredient is at its best. Menus change through the year and shops push seasonal limited items ({季節限定|きせつげんてい}).","Spring brings bamboo shoots and sakura sweets, summer eel and cold noodles, autumn sanma fish, chestnuts and mushrooms, winter hot pot ({鍋|なべ}) and mandarins."],w:[["{旬|しゅん}","in season, at its best"],["{季節限定|きせつげんてい}","seasonal limited"],["{鍋|なべ}","hot pot"]],q:["What does 旬 mean?",["Spicy","The peak season for a food","Breakfast","A kind of noodle"],1]},
{id:"hanami",topic:"Food & seasons",title:"Hanami",p:["Late March to early April, cherry blossoms ({桜|さくら}) bloom from south to north, tracked on TV as the 'sakura front'. Friends and coworkers picnic under the trees: {花見|はなみ}.","Junior staff are sometimes sent early to save a spot with a blue tarp. The blossoms last about a week, a symbol of how beautiful things don't last (物の哀れ)."],w:[["{花見|はなみ}","flower viewing"],["{桜|さくら}","cherry blossom"],["{満開|まんかい}","full bloom"]],q:["How long do cherry blossoms usually last?",["A day","About a week","A month","All spring"],1]},
{id:"matsuri",topic:"Food & seasons",title:"Summer festivals",p:["Summer means {祭|まつ}り: festivals with portable shrines ({神輿|みこし}) carried through the streets, taiko drums, and food stalls ({屋台|やたい}) selling yakisoba, takoyaki and shaved ice.","People wear yukata, play goldfish scooping, and many festivals end with fireworks ({花火|はなび}). Famous ones include Kyoto's Gion Matsuri and Aomori's Nebuta."],w:[["{祭|まつ}り","festival"],["{屋台|やたい}","food stall"],["{花火|はなび}","fireworks"]],q:["What is a 屋台?",["A shrine","A food stall","A drum","A firework"],1]},
{id:"obon",topic:"Food & seasons",title:"Obon",p:["{お盆|おぼん}, mid-August, is when ancestors' spirits are said to return home. Families visit hometowns and graves, so trains and highways are packed.","Small fires welcome the spirits and see them off; some towns float lanterns down rivers. Bon dances ({盆踊り|ぼんおどり}) in a circle around a tower are open to anyone, tourists included."],w:[["{お盆|おぼん}","Obon festival of the dead"],["{盆踊り|ぼんおどり}","Bon dance"],["{帰省|きせい}","going back to one's hometown"]],q:["Why are trains packed during Obon?",["School trips","People go back to their hometowns","It's a shopping sale","Sports finals"],1]},
{id:"newyear",topic:"Food & seasons",title:"New Year (Shōgatsu)",p:["New Year is the biggest holiday. On Dec 31 people eat {年越し|としこし}そば (long noodles for a long life) and hear temple bells ring 108 times.","In the first days of January families eat おせち in layered boxes, visit a shrine ({初詣|はつもうで}), and children get money in envelopes ({お年玉|おとしだま}). Many shops close for a few days."],w:[["{初詣|はつもうで}","first shrine visit of the year"],["{お年玉|おとしだま}","New Year money for kids"],["あけましておめでとうございます","Happy New Year"]],q:["What do people eat on New Year's Eve?",["Curry","Soba noodles","Christmas cake","Ramen"],1]},
{id:"christmas",topic:"Food & seasons",title:"Christmas, Japan style",p:["Christmas isn't a holiday in Japan. It's a date night for couples, and families order Christmas cake: a white sponge with strawberries.","Since a 1970s ad campaign, fried chicken has become the Christmas meal, and many people pre-order KFC weeks ahead. Then on the 26th, decorations come down for New Year."],w:[["クリスマスケーキ","Christmas cake"],["{予約|よやく}","pre-order, booking"],["{恋人|こいびと}","partner (romantic)"]],q:["What is a popular Christmas meal in Japan?",["Turkey","Fried chicken","Sushi","Hot pot"],1]},
{id:"ramenregion",topic:"Food & seasons",title:"Ramen by region",p:["Ramen styles change by city. Sapporo is famous for miso ramen, Fukuoka (Hakata) for creamy pork-bone {豚骨|とんこつ} with thin noodles, Tokyo for soy-sauce {醤油|しょうゆ}.","In Hakata you can order extra noodles ({替え玉|かえだま}) into your leftover soup. Slurping is normal: it cools the noodles and shows you're enjoying them."],w:[["{豚骨|とんこつ}","pork-bone broth"],["{替え玉|かえだま}","extra noodles refill"],["{味噌|みそ}","miso"]],q:["Which city is famous for tonkotsu ramen?",["Sapporo","Fukuoka (Hakata)","Kyoto","Sendai"],1]},
{id:"ekiben",topic:"Food & seasons",title:"Ekiben",p:["{駅弁|えきべん} are boxed lunches sold at stations, each showing off local food: crab in Hokkaido, beef in Kobe, sea bream in the south. Some come in ceramic pots you keep.","Eating one on the shinkansen is part of the trip. Tokyo Station's 祭 shop sells ekiben from all over the country in one place."],w:[["{駅弁|えきべん}","station boxed lunch"],["{名物|めいぶつ}","local specialty"],["お{弁当|べんとう}","boxed lunch"]],q:["Where is it normal to eat an ekiben?",["On a crowded subway","On the shinkansen","In a temple","In a library"],1]},
{id:"wagashi",topic:"Food & seasons",title:"Wagashi and tea",p:["{和菓子|わがし} are traditional sweets, often made from sweet bean paste ({餡|あん}) and rice. Their shapes and colors follow the seasons: sakura in spring, maple leaves in autumn.","They're made to go with bitter green tea ({抹茶|まっちゃ}). At a tea ceremony you eat the sweet first, then turn the bowl before drinking."],w:[["{和菓子|わがし}","Japanese sweets"],["{抹茶|まっちゃ}","powdered green tea"],["あんこ","sweet bean paste"]],q:["At a tea ceremony, when do you eat the sweet?",["After the tea","Before the tea","Never","With your left hand only"],1]},
{id:"izakaya2",topic:"Food & seasons",title:"Izakaya customs",p:["At an izakaya you'll often get a small dish you didn't order: the {お通し|おとおし}. It's a seating charge (a few hundred yen) and normal, not a mistake.","Groups start with とりあえずビール ('beer for now') and a {乾杯|かんぱい}. Pour for others, not yourself, and wait for the toast before drinking. Dishes are shared."],w:[["{お通し|おとおし}","table-charge appetizer"],["{乾杯|かんぱい}","cheers"],["とりあえず","for now, to start"]],q:["What is お通し?",["A free gift","A small appetizer that works as a seating charge","The bill","A dessert"],1]},
{id:"animeindustry",topic:"Pop culture",title:"The anime industry",p:["Japan makes hundreds of anime series a year, mostly in 3-month seasons (クール). Many start as manga or light novels and are funded by a committee of companies ({製作委員会|せいさくいいんかい}).","The money comes from Blu-rays, streaming, merch and music, so animators often earn little. Studios like Kyoto Animation, MAPPA and Ufotable have fans who follow the studio, not just the show."],w:[["アニメ","anime"],["{製作委員会|せいさくいいんかい}","production committee"],["{声優|せいゆう}","voice actor"]],q:["How long is a typical anime season (cour)?",["1 month","About 3 months","6 months","A year"],1]},
{id:"manga",topic:"Pop culture",title:"How manga is published",p:["Most manga first run in weekly or monthly magazines like {週刊少年|しゅうかんしょうねん}ジャンプ, a few chapters at a time. Popular series are collected into volumes ({単行本|たんこうぼん}).","Reader polls decide which series survive, so weak ones get canceled fast. Manga is read right to left, and big bookstores and manga cafés ({漫画喫茶|まんがきっさ}) carry thousands of titles."],w:[["{漫画|まんが}","manga"],["{単行本|たんこうぼん}","collected volume"],["{連載|れんさい}","serialization"]],q:["What decides which Jump series survive?",["The author's age","Reader polls","TV ratings","Random draw"],1]},
{id:"pokemon",topic:"Pop culture",title:"Pokémon in Japan",p:["Pokémon started in 1996 as a Game Boy game by Game Freak. Its name comes from ポケットモンスター. The card game (ポケカ) followed the same year and is huge again.","Pokémon Centers sell exclusive merch, and new card sets often sell out on release day. Shops may limit buyers to a few packs each ({お一人様|おひとりさま}○パックまで) because of resellers."],w:[["ポケカ","Pokémon card game (short)"],["{発売日|はつばいび}","release day"],["{完売|かんばい}","sold out"]],q:["Why do shops limit packs per person?",["Packs are dangerous","Resellers buy them all","It's the law","Cards are free"],1]},
{id:"jpop",topic:"Pop culture",title:"J-pop and anime songs",p:["J-pop and anime are tied together: an anime's opening and ending songs ({主題歌|しゅだいか}) can launch a band. Artists like YOASOBI, LiSA and Kenshi Yonezu broke out through anime.","Karaoke (カラオケ) is everywhere, in private booths you rent by the hour. Anime songs (アニソン) are a whole genre with their own concerts."],w:[["{主題歌|しゅだいか}","theme song"],["アニソン","anime song"],["カラオケ","karaoke"]],q:["Where do people usually do karaoke in Japan?",["On stage in a bar","In private rented rooms","On the street","At home only"],1]},
{id:"games",topic:"Pop culture",title:"Games and arcades",p:["Japan gave the world Nintendo, PlayStation, Sega and Capcom. Arcades (ゲームセンター, ゲーセン) are still alive, though now mostly crane games (UFOキャッチャー) and photo booths (プリクラ).","Rhythm games and fighting games keep a loyal crowd. Akihabara in Tokyo and Den Den Town in Osaka are the go-to places for games, retro consoles and anime goods."],w:[["ゲーセン","arcade (short)"],["UFOキャッチャー","crane game"],["プリクラ","photo sticker booth"]],q:["What fills most modern Japanese arcades?",["Pinball","Crane games and photo booths","Board games","Bowling"],1]},
{id:"otaku",topic:"Pop culture",title:"Otaku and oshi",p:["オタク once meant socially awkward superfans; now many people say it about themselves happily. Akihabara is the famous center.","Your favorite character, idol or member is your {推し|おし}, and supporting them is {推し活|おしかつ}: buying merch, going to events, decorating bags with badges (痛バッグ)."],w:[["{推し|おし}","your favorite (idol, character)"],["{推し活|おしかつ}","supporting your favorite"],["オタク","superfan, geek"]],q:["What does 推し mean?",["Your boss","Your favorite idol or character","A push button","A train"],1]},
{id:"slang",topic:"Pop culture",title:"Everyday slang",p:["Young people shorten everything: スマホ (smartphone), コンビニ, マック/マクド (McDonald's in Tokyo/Osaka). New verbs add る: ググる (to google), バズる (to go viral).","やばい can mean terrible or amazing, depending on tone. エモい means emotional or nostalgic, and ウケる means 'that's hilarious'. Use these with friends, not with staff."],w:[["やばい","awful / amazing"],["バズる","to go viral"],["ウケる","that's hilarious"]],q:["How do people in Osaka shorten McDonald's?",["マック","マクド","ドナ","メック"],1]},
{id:"vtuber",topic:"Pop culture",title:"VTubers",p:["VTubers stream as animated avatars, with a real person's voice and motion behind them. Agencies like hololive and NIJISANJI made them huge in Japan and abroad.","Fans send paid chat messages (スパチャ, Super Chats) and watch long streams of games, singing and chatting. Watching them is a popular way to practice listening to casual Japanese."],w:[["{配信|はいしん}","livestream"],["スパチャ","Super Chat (paid message)"],["{切り抜き|きりぬき}","clip (highlight video)"]],q:["What is スパチャ?",["A snack","A paid chat message","A dance","A game console"],1]},
{id:"ghibli",topic:"Pop culture",title:"Studio Ghibli",p:["Studio Ghibli, founded in 1985 by Hayao Miyazaki and Isao Takahata, made となりのトトロ, Spirited Away and many more. Spirited Away won the Oscar for animated feature in 2003.","The Ghibli Museum in Mitaka needs tickets booked in advance, and Ghibli Park opened in Aichi in 2022. Ghibli films are a gentle way to start watching anime in Japanese."],w:[["{千|せん}と{千尋|ちひろ}の{神隠|かみかく}し","Spirited Away"],["{映画|えいが}","movie"],["{美術館|びじゅつかん}","museum"]],q:["Which Ghibli film won an Oscar?",["My Neighbor Totoro","Spirited Away","Kiki's Delivery Service","Ponyo"],1]},
{id:"seiyuu",topic:"Pop culture",title:"Voice actors are stars",p:["In Japan, voice actors ({声優|せいゆう}) are celebrities: they sing, hold concerts, host radio shows and have fan clubs.","There are vocational schools just for voice acting. Fans follow a voice across many shows, and a famous seiyuu can draw viewers to a new anime on their name alone."],w:[["{声優|せいゆう}","voice actor"],["{役|やく}","role"],["ファンクラブ","fan club"]],q:["What else do popular voice actors often do?",["Nothing else","Sing and hold concerts","Drive trains","Run shrines"],1]},
{id:"samurai",topic:"History",title:"Samurai",p:["{侍|さむらい} were the warrior class for about 700 years, serving lords ({大名|だいみょう}). In the peaceful Edo period most became officials and teachers rather than fighters.","The Meiji government abolished the class in the 1870s and banned carrying swords in public. Their ideals, later called {武士道|ぶしどう}, still shape films, anime and ideas about loyalty."],w:[["{侍|さむらい}","samurai"],["{大名|だいみょう}","feudal lord"],["{刀|かたな}","sword"]],q:["When was the samurai class abolished?",["1600s","1870s","1945","1990s"],1]},
{id:"sengoku",topic:"History",title:"The Warring States",p:["From about 1467 to 1600, Japan split into warring domains: the {戦国時代|せんごくじだい}. Castles went up across the country, many rebuilt today as tourist sites.","Three men unified Japan: Oda Nobunaga, Toyotomi Hideyoshi and Tokugawa Ieyasu. After winning the Battle of Sekigahara in 1600, Ieyasu founded the Edo shogunate."],w:[["{戦国時代|せんごくじだい}","Warring States period"],["{城|しろ}","castle"],["{天下統一|てんかとういつ}","unifying the country"]],q:["Which battle in 1600 led to the Edo shogunate?",["Nagashino","Sekigahara","Okinawa","Dan-no-ura"],1]},
{id:"heian",topic:"History",title:"Heian court and kana",p:["During the Heian period (794–1185) the court lived in Kyoto. Writing in Chinese characters was for men's official work, so women at court wrote in a new script: hiragana.","That's how Murasaki Shikibu wrote {源氏物語|げんじものがたり} (The Tale of Genji), often called the world's first novel, around 1000. Katakana grew from monks' shorthand notes."],w:[["ひらがな","hiragana"],["{源氏物語|げんじものがたり}","The Tale of Genji"],["{平安時代|へいあんじだい}","Heian period"]],q:["Who wrote The Tale of Genji?",["A monk","Murasaki Shikibu, a court woman","A shogun","An emperor"],1]},
{id:"sakoku",topic:"History",title:"The closed country",p:["From the 1630s the Edo shogunate limited contact with the outside world: {鎖国|さこく}. Only the Dutch and Chinese could trade, at Dejima island in Nagasaki.","In 1853 US Commodore Perry arrived with 'black ships' ({黒船|くろふね}) and forced Japan to open its ports. The shock helped bring down the shogunate within 15 years."],w:[["{鎖国|さこく}","national isolation"],["{黒船|くろふね}","black ships"],["{開国|かいこく}","opening the country"]],q:["Where could the Dutch trade during sakoku?",["Tokyo Bay","Dejima in Nagasaki","Osaka Castle","Hokkaido"],1]},
{id:"ww2",topic:"History",title:"War and its memory",p:["Japan's war in Asia and the Pacific ended in August 1945, after the atomic bombings of Hiroshima and Nagasaki. The US then occupied Japan until 1952.","The 1947 constitution renounces war (Article 9). Hiroshima's Peace Memorial Museum and the A-Bomb Dome are moving places to visit; how the war is taught and remembered is still debated."],w:[["{平和|へいわ}","peace"],["{戦争|せんそう}","war"],["{原爆|げんばく}ドーム","A-Bomb Dome"]],q:["What does Article 9 of the constitution do?",["Sets the tax rate","Renounces war","Creates the emperor","Bans foreign trade"],1]},
{id:"religion",topic:"History",title:"Shinto and Buddhism together",p:["Most Japanese don't call themselves religious, yet mix traditions: shrine visits for New Year and babies, Christian-style weddings, and Buddhist funerals.","Shinto honors {神|かみ} (spirits in nature and places); Buddhism arrived from Korea and China in the 500s. For a thousand years they were blended, until the Meiji government separated them in 1868."],w:[["{神|かみ}","god, spirit"],["{仏教|ぶっきょう}","Buddhism"],["{神道|しんとう}","Shinto"]],q:["Which kind of funeral is most common in Japan?",["Shinto","Buddhist","Christian","None"],1]},
{id:"dialects",topic:"Daily life",title:"Dialects: Kansai-ben",p:["Standard Japanese is based on Tokyo speech, but regions have strong dialects ({方言|ほうげん}). The best known is Kansai-ben from Osaka and Kyoto, loved by comedians.","In Kansai, ありがとう becomes おおきに (older), だめ becomes あかん, and です/だ becomes や: そうや. ほんま means 'really'. You'll hear it in anime for funny or warm characters."],w:[["{方言|ほうげん}","dialect"],["{関西弁|かんさいべん}","Kansai dialect"],["あかん","no good (Kansai)"]],q:["What does あかん mean in Kansai-ben?",["Thank you","No good / don't","Really","Delicious"],1]},
{id:"regions",topic:"Daily life",title:"The 47 prefectures",p:["Japan has 47 {都道府県|とどうふけん}: 1 metropolis (Tokyo-to), 1 circuit (Hokkaido), 2 urban prefectures (Osaka-fu, Kyoto-fu) and 43 prefectures (-ken).","Each has its own specialties, mascots (ゆるキャラ) and souvenirs. People often ask {出身|しゅっしん}はどこですか? (Where are you from?) and swap notes on hometown food."],w:[["{都道府県|とどうふけん}","prefectures"],["{出身|しゅっしん}","hometown, origin"],["ゆるキャラ","local mascot"]],q:["How many prefectures does Japan have?",["23","47","50","100"],1]},
{id:"school",topic:"Daily life",title:"School life",p:["The school year starts in April. Students clean their own classrooms ({掃除|そうじ}), eat lunch together in class, and join after-school clubs ({部活|ぶかつ}) almost every day.","Entrance exams for high school and university are a big deal, and many students attend cram schools ({塾|じゅく}) at night. School uniforms are standard from junior high."],w:[["{部活|ぶかつ}","school club"],["{塾|じゅく}","cram school"],["{制服|せいふく}","uniform"]],q:["When does the Japanese school year start?",["January","April","September","October"],1]},
{id:"earthquakes",topic:"Daily life",title:"Living with earthquakes",p:["Japan has thousands of earthquakes ({地震|じしん}) a year, most too small to feel. Phones get loud alerts (緊急地震速報) seconds before strong shaking.","If one hits: get under a table, keep away from windows, don't run outside. Buildings are built to sway. Hotels post evacuation maps, and {避難所|ひなんじょ} signs show where to go."],w:[["{地震|じしん}","earthquake"],["{避難所|ひなんじょ}","evacuation shelter"],["{津波|つなみ}","tsunami"]],q:["What should you do first in a strong earthquake indoors?",["Run outside","Get under a table","Use the elevator","Open all windows"],1]},
{id:"seasonsgreet",topic:"Daily life",title:"Talking about the weather",p:["Weather is the safest small talk. People open with {暑|あつ}いですね or {寒|さむ}いですね, and letters begin with a seasonal greeting.","June–July is the rainy season ({梅雨|つゆ}), late summer brings typhoons ({台風|たいふう}), and humid summers make heatstroke warnings common. Umbrella stands outside shops are normal."],w:[["{梅雨|つゆ}","rainy season"],["{台風|たいふう}","typhoon"],["{暑|あつ}いですね","It's hot, isn't it?"]],q:["When is the rainy season (tsuyu)?",["January","June–July","October","December"],1]},
{id:"politics",topic:"Society & politics",title:"Politics in Japan",p:["Japan is a parliamentary democracy. One party, the {自民党|じみんとう} (Liberal Democratic Party, LDP), has led almost every government since 1955, losing power only briefly in 1993–94 and 2009–12. Prime ministers change often, and power struggles between party factions ({派閥|はばつ}) often matter more than elections.","Campaigns are short and strict: candidates mostly drive {選挙|せんきょ}カー around shouting their names and give speeches outside stations. The voting age fell to 18 in 2016, but young people's turnout is low. In 2025 Japan got its first woman prime minister."],w:[["{選挙|せんきょ}","election"],["{政党|せいとう}","political party"],["{自民党|じみんとう}","the LDP"]],q:["Which party has led Japan for most of the time since 1955?",["The Communist Party","The Liberal Democratic Party (LDP)","The Socialist Party","No party"],1]},
{id:"government",topic:"Society & politics",title:"How the government works",p:["The postwar {憲法|けんぽう} (constitution, 1947) makes the people sovereign and the emperor a symbol with no political power. Its Article 9 renounces war, and whether to revise it is a long-running debate.","The Diet ({国会|こっかい}) has two houses: the House of Representatives ({衆議院|しゅうぎいん}), the more powerful one, and the House of Councillors ({参議院|さんぎいん}). The Diet chooses the prime minister. Locally, Japan has 47 prefectures, each with an elected governor ({知事|ちじ}), and your city or ward office ({役所|やくしょ}) handles residence records, health insurance and taxes."],w:[["{国会|こっかい}","the Diet (parliament)"],["{憲法|けんぽう}","constitution"],["{役所|やくしょ}","city / ward office"]],q:["Who chooses the prime minister?",["The emperor","A direct national vote","The Diet","The governors"],2]},
{id:"kansaikanto",topic:"Daily life",title:"Kansai vs Kantō",p:["Japan's two big regions are friendly rivals: Kantō (Tokyo, Yokohama) and Kansai (Osaka, Kyoto, Kobe). Even the power grid splits: the east runs on 50 Hz, the west on 60 Hz, because the two regions bought generators from Germany and the US in the 1890s.","On escalators Tokyo stands on the left, Osaka on the right. Kansai broth is pale and dashi-forward; Kantō's is darker with soy sauce. Eel is cut open from the back in Kantō and from the belly in Kansai. Osaka people have a reputation as funny and blunt, with a love of a bargain: いくらやった？ ('how much was it?') is a compliment opener."],w:[["{関東|かんとう}","Kantō (Tokyo area)"],["{関西|かんさい}","Kansai (Osaka area)"],["{出汁|だし}","soup stock"]],q:["Which side do people stand on in Osaka escalators?",["Left","Right","Middle","Either"],1]},
{id:"onsen2",topic:"Travel & etiquette",title:"Onsen: water, history and types",p:["Japan sits on volcanoes and has around 3,000 hot spring areas. Each spring has a water type ({泉質|せんしつ}) posted on the wall: sulphur springs smell of eggs, iron springs turn orange, and alkaline ones feel silky. 源泉かけ流し means fresh spring water flows in without being recirculated.","Monkeys in Nagano famously bathe in them, and towns like Beppu and Kusatsu grew around them. You can go for a day (日帰り温泉), dip your feet for free at a {足湯|あしゆ}, or book a private family bath ({貸切風呂|かしきりぶろ}), handy for tattoos. A {銭湯|せんとう} is a neighborhood public bath that usually uses heated tap water, not a spring."],w:[["{泉質|せんしつ}","type of spring water"],["{足湯|あしゆ}","foot bath"],["{貸切風呂|かしきりぶろ}","private bath"]],q:["What does 源泉かけ流し mean?",["Recycled water","Fresh spring water flowing straight in","Mixed-gender bath","Cold water"],1]},
{id:"royal",topic:"Society & politics",title:"The imperial family",p:["Japan has the world's oldest continuing hereditary monarchy. The emperor ({天皇|てんのう}) is a symbol of the nation with no political power. Emperor Naruhito took the throne in 2019 when his father Akihito stepped down, the first abdication in about 200 years. That started the {令和|れいわ} era.","Era names still appear on forms and documents: 令和7年 = 2025. Under current law only men can inherit the throne, and with few young male heirs, whether to allow women to reign is a live debate. Twice a year the public can enter the palace to see the family greet crowds from a balcony."],w:[["{天皇|てんのう}","emperor"],["{皇室|こうしつ}","imperial family"],["{令和|れいわ}","the current era name"]],q:["What role does the emperor have today?",["Head of government","A symbol of the nation, with no political power","Army commander","Chief judge"],1]},
{id:"depato",topic:"Daily life",title:"Department stores",p:["Japanese department stores ({百貨店|ひゃっかてん}, or デパート) grew from Edo-era kimono shops: Mitsukoshi traces its roots to 1673. Service is famous. At opening, staff line the aisles and bow, and gifts are wrapped beautifully for free.","The basement food hall, デパ{地下|ちか}, sells luxury sweets, bentō and fruit, which is why gift melons can cost a fortune. Cosmetics are on the first floor and restaurants on the top. At New Year, people line up for {福袋|ふくぶくろ}, sealed lucky bags of goods worth more than the price."],w:[["{百貨店|ひゃっかてん}","department store"],["デパ{地下|ちか}","basement food hall"],["{福袋|ふくぶくろ}","New Year lucky bag"]],q:["What's in a デパ地下?",["Car park","Food hall","Cinema","Rooftop garden"],1]},
{id:"architecture",topic:"Daily life",title:"Architecture",p:["Traditional buildings are wood on stone bases, with {畳|たたみ} mat floors, sliding paper doors ({障子|しょうじ}) and deep eaves for summer rain. Ise Grand Shrine is rebuilt from scratch every 20 years, keeping the craft alive. Horyu-ji's wooden pagoda has survived about 1,300 years of earthquakes.","Modern architects like Kenzō Tange and Tadao Ando, known for smooth concrete, made Japan an architecture powerhouse. Houses, though, are seen as losing value: many are torn down and rebuilt after about 30 years, and strict quake codes keep changing how they're built."],w:[["{畳|たたみ}","straw floor mat"],["{障子|しょうじ}","paper sliding door"],["{建築|けんちく}","architecture"]],q:["How often is Ise Grand Shrine rebuilt?",["Never","Every 20 years","Every 100 years","After each earthquake"],1]},
{id:"space",topic:"Daily life",title:"Living with little space",p:["Most people live in cities, and space is tight. Apartments are described by rooms: 1K = one room plus kitchen, 2LDK = two bedrooms plus a living, dining and kitchen area. Room size is measured in tatami mats ({畳|じょう}): a 6-畳 room is about 10 m².","Japan answers small space with clever design: futons fold away, capsule hotels stack beds, and tiny houses ({狭小住宅|きょうしょうじゅうたく}) squeeze onto odd plots. Meanwhile the countryside has the opposite problem: about 9 million empty homes ({空き家|あきや}) as people move to cities."],w:[["{狭|せま}い","small, cramped"],["{間取|まど}り","floor plan"],["{空き家|あきや}","empty house"]],q:["What does 1K mean in an apartment listing?",["One kitchen only","One room plus a kitchen","One king bed","1,000 yen"],1]},
{id:"foreigners",topic:"Society & politics",title:"Views on foreigners",p:["About 3% of Japan's population are foreign residents, a record and rising fast as workers arrive to fill labor shortages. Tourism has boomed too, to over 36 million visitors in 2024, and complaints about crowds ({観光公害|かんこうこうがい}, overtourism) are common news.","{外国人|がいこくじん} is the neutral word. The short form {外人|がいじん} can feel distancing. Many foreigners hear {日本語|にほんご}、{上手|じょうず}ですね after one sentence: it's usually kindness, not sarcasm. Staring or an empty seat beside you on the train can happen, but so does great hospitality. Speaking even a little Japanese changes how people treat you."],w:[["{外国人|がいこくじん}","foreigner (neutral)"],["{観光客|かんこうきゃく}","tourist"],["{日本語|にほんご}、{上手|じょうず}ですね","Your Japanese is good"]],q:["Which word for foreigner is the neutral, polite one?",["外人","外国人","異人","よそ者"],1]},
{id:"economy",topic:"Society & politics",title:"Japan's economy",p:["Japan was the world's second-biggest economy until China passed it in 2010, and Germany passed it in 2023. After the bubble burst in the early 1990s came the 'lost decades': slow growth, flat wages and prices that barely moved or even fell ({デフレ|でふれ}, deflation).","Lately things have shifted: prices are rising again, the yen ({円|えん}) has been weak, which makes Japan cheap for tourists, and the Bank of Japan raised interest rates in 2024 for the first time in 17 years. An aging, shrinking workforce is the big long-term challenge."],w:[["{経済|けいざい}","economy"],["{物価|ぶっか}","prices, cost of living"],["{円安|えんやす}","weak yen"]],q:["What made Japan cheap for tourists recently?",["A weak yen","Free trains","No taxes","Deflation in hotels"],0]},
{id:"housewife",topic:"Work & media",title:"The housewife role",p:["The {専業主婦|せんぎょうしゅふ}, a full-time housewife, was the postwar ideal: the husband earned and handed over his pay, and the wife ran the house and finances and gave him an allowance ({小遣|こづか}い). Tax and pension rules still reward a spouse who earns below certain limits, nicknamed 'income walls' (年収の壁).","Today most married women work, but often part-time, and they still do most of the housework and childcare. Bentō for the family, PTA duties and the phrase {良妻賢母|りょうさいけんぼ} ('good wife, wise mother') show how the role was framed. Younger couples increasingly split chores, and 'ikumen' (involved dads) became a buzzword."],w:[["{専業主婦|せんぎょうしゅふ}","full-time housewife"],["{共働|ともばたら}き","dual-income couple"],["{小遣|こづか}い","allowance, pocket money"]],q:["Who traditionally managed the household money?",["The husband","The wife","The company","The grandparents"],1]},
{id:"salaryman",topic:"Work & media",title:"The salaryman",p:["The サラリーマン (salaryman) is the office worker in a dark suit, the symbol of postwar Japan's growth. The classic deal: join a big company straight from university in a single hiring season (新卒一括採用), stay for life ({終身雇用|しゅうしんこよう}), and rise by seniority ({年功序列|ねんこうじょれつ}).","In return came long hours, after-work drinking with the boss, and transfers wherever the company sent you, sometimes alone (単身赴任). That model is fading: more people change jobs, remote work grew after 2020, and overtime caps arrived in 2019. Still, the evening train full of suits is a scene you'll recognize from anime."],w:[["サラリーマン","salaryman, office worker"],["{終身雇用|しゅうしんこよう}","lifetime employment"],["{年功序列|ねんこうじょれつ}","promotion by seniority"]],q:["What did 終身雇用 promise?",["High pay","A job for life at one company","Free housing","Early retirement"],1]},
{id:"teishoku",topic:"Food & seasons",title:"Teishoku: the set meal",p:["A {定食|ていしょく} is a set meal on one tray: a main dish, rice, miso soup and small pickles. It follows the old ideal of {一汁三菜|いちじゅうさんさい}, 'one soup, three dishes', a balanced home-style meal.","Teishoku restaurants and chains serve them all day for around ¥800–1,200, often with free rice refills (ご{飯|はん}おかわり{自由|じゆう}). Classics: grilled mackerel (サバの{塩焼|しおや}き), ginger pork ({生姜焼|しょうがや}き), fried chicken (から{揚|あ}げ). Order by the main dish name + {定食|ていしょく}."],w:[["{定食|ていしょく}","set meal"],["{一汁三菜|いちじゅうさんさい}","one soup, three dishes"],["おかわり","a refill"]],q:["What does a teishoku usually include?",["Just noodles","Main dish, rice, miso soup and pickles","Only dessert","A drink and snack"],1]},
{id:"beauty",topic:"Work & media",title:"The beauty industry",p:["Japan has one of the world's largest cosmetics markets. Shiseido, founded in 1872, is among the oldest brands. Skincare comes before makeup: layers of lotion ({化粧水|けしょうすい}), serum and sunscreen. Pale, even skin is the classic ideal, so 'whitening' ({美白|びはく}) products, which aim to fade spots, fill the shelves.","Cosmetic surgery is common but discreet. The most popular procedure is creating a double eyelid ({二重|ふたえ}), often with a quick stitch method. Small, low-downtime treatments are called プチ{整形|せいけい} ('petite surgery'). Men's skincare and makeup have grown fast too, helped by K-pop and idol culture."],w:[["{化粧品|けしょうひん}","cosmetics"],["{美白|びはく}","whitening, spot-fading"],["{整形|せいけい}","cosmetic surgery"]],q:["What is the most popular cosmetic procedure in Japan?",["Nose job","Double eyelid","Facelift","Chin implant"],1]}
];

/* ---------- N3–N1 grammar lessons ---------- */
G.push(
{id:"kotoni",title:"Making it a rule: 〜ことにしています",pattern:"dictionary / ない-form + ことにしています",
 how:["Dictionary form + ことにしています: {毎朝|まいあさ}{走|はし}ることにしています","Rule NOT to: ない-form + ことにしています","Compare: ことにする = decide (once); ことにしている = a rule you keep"],
 use:"A personal rule or habit you decided on. Good for self-introductions and interviews.",
 ex:[["{毎朝|まいあさ}ジョギングすることにしています","I make it a rule to jog every morning."],["{寝|ね}る{前|まえ}はコーヒーを{飲|の}まないことにしています","I make it a rule not to drink coffee before bed."]],
 dr:[["I make it a rule to read every night.","{毎晩|まいばん}{本|ほん}を{読|よ}むことにしています","{読|よ}む + ことにしています"],["I make it a rule not to eat after 9.","{九時|くじ}{以降|いこう}は{食|た}べないことにしています","ない-form + ことにしています"],["I make it a rule to call my mother on Sundays.","{日曜日|にちようび}に{母|はは}に{電話|でんわ}することにしています","する + ことにしています"]]},
{id:"bakari",title:"Doing nothing but ~: 〜てばかりいます",pattern:"て-form + ばかりいます",
 how:["て-form + ばかりいます: {寝|ね}てばかりいます","Past: 〜てばかりいました","Casual: 〜てばっかり(いる)"],
 use:"Usually a complaint: someone does only that, too much.",
 ex:[["{弟|おとうと}はゲームをしてばかりいます","My little brother does nothing but play games."],["{休|やす}みの{日|ひ}は{寝|ね}てばかりいました","On my day off I just slept."]],
 dr:[["He does nothing but play games.","{彼|かれ}はゲームをしてばかりいます","する → して + ばかり"],["I've been doing nothing but eating.","{食|た}べてばかりいます","{食|た}べて + ばかり"],["Don't just watch TV, study!","テレビを{見|み}てばかりいないで、{勉強|べんきょう}しなさい","〜てばかりいないで"]]},
{id:"wakeniwa",title:"Can't very well ~: 〜わけにはいきません",pattern:"dictionary / ない-form + わけにはいきません",
 how:["Dictionary form + わけにはいきません: {休|やす}むわけにはいきません","ない-form + わけにはいきません = can't NOT do it (must): {行|い}かないわけにはいきません","Casual: 〜わけにはいかない"],
 use:"Not a physical 'can't': social or moral reasons make it impossible.",
 ex:[["{明日|あした}{試験|しけん}だから、{遊|あそ}ぶわけにはいきません","I have an exam tomorrow, so I can't very well go out."],["{先輩|せんぱい}の{誘|さそ}いだから、{行|い}かないわけにはいかない","It's my senpai's invitation, so I can't not go."]],
 dr:[["I can't very well take a day off.","{休|やす}むわけにはいきません","dict + わけにはいきません"],["I'm driving, so I can't drink.","{運転|うんてん}するので、{飲|の}むわけにはいきません","{飲|の}む + わけには"],["I can't not go.","{行|い}かないわけにはいきません","ない-form + わけには"]]},
{id:"uchini",title:"Before it changes: 〜うちに",pattern:"ない-form / ている / adjective + うちに",
 how:["ない-form + うちに: {暗|くら}くならないうちに (before it gets dark)","ている + うちに: {話|はな}しているうちに (while talking, something changed)","Adjectives and nouns: {若|わか}いうちに, {学生|がくせい}のうちに"],
 use:"Do it while the situation lasts, before it changes.",
 ex:[["{冷|さ}めないうちに{食|た}べてください","Please eat it before it gets cold."],["{日本|にほん}にいるうちに{富士山|ふじさん}に{登|のぼ}りたい","I want to climb Mt. Fuji while I'm in Japan."]],
 dr:[["Please eat it before it gets cold.","{冷|さ}めないうちに{食|た}べてください","ない-form + うちに"],["Let's go home before it gets dark.","{暗|くら}くならないうちに{帰|かえ}りましょう","{暗|くら}くならない + うちに"],["While I was reading, I fell asleep.","{本|ほん}を{読|よ}んでいるうちに{寝|ね}てしまいました","〜ているうちに"]]},
{id:"zuniwa",title:"Can't help ~ing: 〜ずにはいられません",pattern:"ない-form − ない + ずにはいられません",
 how:["Drop ない, add ず: {笑|わら}わない → {笑|わら}わず","+ にはいられません: {笑|わら}わずにはいられません","Irregular: する → せず, {来|く}る → {来|こ}ず"],
 use:"An urge you can't hold back. Casual equivalent: つい〜しちゃう.",
 ex:[["あの{映画|えいが}を{見|み}ると、{泣|な}かずにはいられません","I can't help crying when I watch that movie."],["{彼|かれ}の{話|はなし}を{聞|き}いて、{笑|わら}わずにはいられなかった","Hearing his story, I couldn't help laughing."]],
 dr:[["I can't help laughing.","{笑|わら}わずにはいられません","{笑|わら}う → {笑|わら}わず"],["I couldn't help buying it.","{買|か}わずにはいられませんでした","{買|か}う → {買|か}わず"],["I can't help worrying.","{心配|しんぱい}せずにはいられません","する → せず"]]},
{id:"wakeganai",title:"There's no way ~: 〜わけがない",pattern:"plain form + わけがありません",
 how:["Plain form + わけがない: {彼|かれ}が{来|く}るわけがない","Polite: 〜わけがありません","Don't mix up: わけではない (it's not that…) · わけにはいかない (can't very well…)"],
 use:"A strong denial based on reasoning. Dramas love it: そんなわけないでしょ！",
 ex:[["あんなに{練習|れんしゅう}したんだから、{負|ま}けるわけがない","We practiced that hard; there's no way we'll lose."],["{彼女|かのじょ}がそんなことを{言|い}うわけがありません","There's no way she'd say that."]],
 dr:[["There's no way he'll come.","{彼|かれ}が{来|く}るわけがありません","{来|く}る + わけがない"],["There's no way I'd forget.","{忘|わす}れるわけがありません","{忘|わす}れる + わけが"],["No way! (casual)","そんなわけないでしょ","そんな + わけない"]]},
{id:"nimokaka",title:"Despite ~: 〜にもかかわらず",pattern:"plain form / noun + にもかかわらず",
 how:["Plain form + にもかかわらず: {雨|あめ}が{降|ふ}っているにもかかわらず","Past: {注意|ちゅうい}したにもかかわらず","Noun: {雨|あめ}にもかかわらず"],
 use:"Formal and written: news, notices, reports. In conversation, のに is more common.",
 ex:[["{雨|あめ}にもかかわらず、たくさんの{人|ひと}が{集|あつ}まった","Despite the rain, lots of people gathered."],["{何度|なんど}も{注意|ちゅうい}したにもかかわらず、{彼|かれ}はまた{遅刻|ちこく}した","Despite repeated warnings, he was late again."]],
 dr:[["Despite the rain, the game was held.","{雨|あめ}にもかかわらず、{試合|しあい}は{行|おこな}われた","Noun + にもかかわらず"],["Despite studying hard, I failed.","{一生懸命|いっしょうけんめい}{勉強|べんきょう}したにもかかわらず、{落|お}ちてしまった","た-form + にもかかわらず"],["Despite being busy, she helped me.","{忙|いそが}しいにもかかわらず、{彼女|かのじょ}は{手伝|てつだ}ってくれた","い-adjective + にもかかわらず"]]},
{id:"zaru",title:"Have no choice but to ~: 〜ざるを得ない",pattern:"ない-form − ない + ざるを{得|え}ない",
 how:["Drop ない, add ざるを{得|え}ない: {行|い}かない → {行|い}かざるを{得|え}ない","Irregular: する → せざるを{得|え}ない, {来|く}る → {来|こ}ざるを{得|え}ない","Polite: 〜ざるを{得|え}ません"],
 use:"Formal: forced by circumstances, often reluctantly. Spoken equivalent: 〜しかない.",
 ex:[["{上司|じょうし}の{命令|めいれい}なら、{従|したが}わざるを{得|え}ない","If it's my boss's order, I have no choice but to follow it."],["{台風|たいふう}のため、{旅行|りょこう}を{中止|ちゅうし}せざるを{得|え}なかった","Because of the typhoon, we had to cancel the trip."]],
 dr:[["I have no choice but to go.","{行|い}かざるを{得|え}ません","{行|い}く → {行|い}かざる"],["We had no choice but to cancel.","{中止|ちゅうし}せざるを{得|え}ませんでした","する → せざる"],["I have no choice but to admit it.","{認|みと}めざるを{得|え}ません","{認|みと}める → {認|みと}めざる"]]},
{id:"beku",title:"In order to ~: 〜べく",pattern:"dictionary form + べく",
 how:["Dictionary form + べく: {調|しら}べるべく","する → するべく or すべく","Meaning: with the aim of ~, in order to ~"],
 use:"Stiffer than ために; appears in news, speeches and N1 reading.",
 ex:[["{夢|ゆめ}を{実現|じつげん}すべく、{毎日|まいにち}{努力|どりょく}している","I work hard every day to make my dream come true."],["{事故|じこ}の{原因|げんいん}を{調|しら}べるべく、{調査|ちょうさ}が{行|おこな}われた","An investigation was carried out to find the cause of the accident."]],
 dr:[["In order to pass, he studied every day.","{合格|ごうかく}すべく、{彼|かれ}は{毎日|まいにち}{勉強|べんきょう}した","する → すべく"],["To make the last train, I ran to the station.","{終電|しゅうでん}に{間|ま}に{合|あ}うべく、{駅|えき}まで{走|はし}った","{間|ま}に{合|あ}う + べく"],["She went to Japan in order to study Japanese.","{日本語|にほんご}を{学|まな}ぶべく、{彼女|かのじょ}は{日本|にほん}へ{渡|わた}った","{学|まな}ぶ + べく"]]},
{id:"nari",title:"The moment ~: 〜なり",pattern:"dictionary form + なり",
 how:["Dictionary form + なり: {家|いえ}に{帰|かえ}るなり","The second action is sudden or surprising","Used about someone else, not your own plans (for those: 〜たらすぐ)"],
 use:"Literary, N1-level. Common in novels and reading passages.",
 ex:[["{彼|かれ}は{部屋|へや}に{入|はい}るなり、{窓|まど}を{開|あ}けた","The moment he entered the room, he opened the window."],["{子|こ}どもは{母親|ははおや}の{顔|かお}を{見|み}るなり{泣|な}き{出|だ}した","The child burst into tears the moment it saw its mother."]],
 dr:[["The moment he got home, he went to bed.","{彼|かれ}は{家|いえ}に{帰|かえ}るなり、{寝|ね}てしまった","{帰|かえ}る + なり"],["The moment she saw me, she ran off.","{彼女|かのじょ}は{私|わたし}を{見|み}るなり、{走|はし}って{行|い}った","{見|み}る + なり"],["The moment he sat down, he started eating.","{彼|かれ}は{座|すわ}るなり、{食|た}べ{始|はじ}めた","{座|すわ}る + なり"]]}
);
/* ---------- foundation lessons: particles, adjectives, describing. mc = fill-the-blank [sentence with ＿＿, English, options, right index, why]; vs = compare rows [jp, en, note] ---------- */
G.push(
{id:"wa",title:"The topic: 〜は〜です",pattern:"A は B です · A は B じゃないです",
 how:["は (written は, said 'wa') marks the topic: 'as for A…'","A は B です = A is B: {私|わたし}は{学生|がくせい}です","Not: じゃないです (casual じゃない; formal ではありません)","Question: add か: {駅|えき}はどこですか","Once the topic is clear, drop it: ({私|わたし}は) アメリカ{人|じん}です"],
 use:"Japanese drops known topics all the time. Saying {私|わたし}は in every sentence sounds stiff; say it once, then leave it out.",
 ex:[["{私|わたし}はアメリカ{人|じん}です","I'm American."],["トイレはどこですか","Where's the toilet?"],["{今日|きょう}は{休|やす}みです","Today is my day off."]],
 dr:[["I'm a student.","{私|わたし}は{学生|がくせい}です","A は B です"],["Where is the station?","{駅|えき}はどこですか","どこ + ですか"],["This isn't mine.","これは{私|わたし}のじゃないです","Not: じゃないです"],["Today is Sunday.","{今日|きょう}は{日曜日|にちようび}です","{今日|きょう} is the topic"]],
 mc:[["トイレ＿＿どこですか","Where is the toilet?",["は","を","で"],0,"トイレ is the topic you're asking about → は"],["{私|わたし}＿＿{学生|がくせい}です","I'm a student.",["は","を","に"],0,"Topic → は"],["これは{私|わたし}の＿＿","This isn't mine.",["じゃないです","ないです","くないです"],0,"Noun + じゃないです"],["{今日|きょう}＿＿{休|やす}みです","Today is my day off.",["は","を","へ"],0,"{今日|きょう} is the topic"],["{趣味|しゅみ}＿＿{何|なん}ですか","What are your hobbies?",["は","を","に"],0,"Asking about a known topic → は"],["{駅|えき}はどこ＿＿","Where is the station?",["ですか","ますか","ですよ"],0,"Noun question: ですか"]]},
{id:"adj",title:"Adjectives: い and な",pattern:"{高|たか}いです / {高|たか}くないです · きれいです / きれいじゃないです",
 how:["い-adjectives end in い: {高|たか}い, {安|やす}い, おいしい. Polite: add です","Not: い → くないです ({高|たか}くないです) · past: い → かったです · past not: くなかったです","な-adjectives act like nouns: きれいです / きれいじゃないです / きれいでした / きれいじゃなかったです","Before a noun: {高|たか}い{店|みせ}, but {静|しず}かな{店|みせ} (な shows up here)","Exception: いい → よくないです, よかったです"],
 use:"Traps: きれい and {嫌|きら}い end in い but are な-adjectives. Joining two: {安|やす}くておいしい, {静|しず}かできれい.",
 ex:[["このラーメンはおいしいです","This ramen is tasty."],["{昨日|きのう}は{寒|さむ}かったです","It was cold yesterday."],["この{辺|へん}は{静|しず}かですね","It's quiet around here, isn't it?"],["{安|やす}くておいしい{店|みせ}","a cheap, tasty place"]],
 dr:[["It's not expensive.","{高|たか}くないです","い → くない"],["It was delicious.","おいしかったです","い → かった"],["It's not quiet.","{静|しず}かじゃないです","な-adj + じゃないです"],["It was good.","よかったです","いい → よかった"],["a famous temple","{有名|ゆうめい}なお{寺|てら}","な before a noun"]],
 mc:[["この{店|みせ}は{高|たか}＿＿","This shop isn't expensive.",["くないです","じゃないです","いじゃないです"],0,"い-adj: い → くないです"],["{昨日|きのう}は{寒|さむ}＿＿","It was cold yesterday.",["かったです","いでした","くでした"],0,"い → かったです (never いでした)"],["{部屋|へや}はきれい＿＿","The room wasn't clean.",["じゃなかったです","くなかったです","かったです"],0,"きれい is a な-adj, despite the い"],["{静|しず}か＿＿{町|まち}","a quiet town",["な","の","い"],0,"な-adj + な + noun"],["{映画|えいが}はとても＿＿","The movie was very good.",["よかったです","いかったです","いいでした"],0,"いい → よかった"],["{安|やす}＿＿おいしいです","It's cheap and tasty.",["くて","いで","くで"],0,"Joining い-adj: い → くて"]]},
{id:"aru",title:"There is: あります / います",pattern:"place に thing が あります · person / animal が います",
 how:["あります for things and plants; います for people and animals","Where: place に: {駅|えき}にコンビニがあります","Asking a shop: 〜はありますか ('do you have ~?')","Having: {時間|じかん}があります, {兄弟|きょうだい}がいます","Not: ありません / いません (casual ない / いない)"],
 use:"In shops, 〜ありますか is the go-to: Wi-Fiはありますか. Siblings and pets take います, not 'have'.",
 ex:[["{近|ちか}くにコンビニはありますか","Is there a convenience store nearby?"],["{猫|ねこ}が{二匹|にひき}います","I have two cats."],["すみません、{今日|きょう}は{時間|じかん}がありません","Sorry, I don't have time today."]],
 dr:[["Is there a toilet nearby?","{近|ちか}くにトイレはありますか","thing → あります"],["I have an older brother.","{兄|あに}がいます","person → います"],["Do you have a smaller size?","もっと{小|ちい}さいサイズはありますか","Shops: 〜はありますか"],["There's a cat over there.","あそこに{猫|ねこ}がいます","animal → います"],["I don't have time.","{時間|じかん}がありません","Not: ありません"]],
 mc:[["{駅|えき}の{前|まえ}に{銀行|ぎんこう}が＿＿","There's a bank in front of the station.",["あります","います","です"],0,"Things → あります"],["{公園|こうえん}に{犬|いぬ}が＿＿","There's a dog in the park.",["います","あります","です"],0,"Animals → います"],["{兄弟|きょうだい}が{二人|ふたり}＿＿","I have two siblings.",["います","あります","もちます"],0,"People → います"],["{近|ちか}く＿＿ATMはありますか","Is there an ATM nearby?",["に","で","を"],0,"Where something is → に"],["お{金|かね}が＿＿","I don't have money.",["ありません","いません","じゃないです"],0,"Things → ありません"],["Wi-Fi＿＿ありますか","Do you have Wi-Fi?",["は","を","で"],0,"Asking a shop: 〜はありますか"]]},
{id:"nide",title:"Where: に vs で (and を)",pattern:"に = to / at (being, arriving, time) · で = at (doing), by · を = object",
 how:["に: destination ({東京|とうきょう}に{行|い}きます), where something is ({駅|えき}にいます), a time ({七時|しちじ}に)","で: where an action happens ({駅|えき}で{待|ま}ちます), by / with ({電車|でんしゃ}で, {日本語|にほんご}で)","を: the thing acted on ({水|みず}を{飲|の}みます); also a place you go through or leave ({道|みち}を{渡|わた}る, {電車|でんしゃ}を{降|お}りる)","Test: is something being done there? → で. Just being or arriving there? → に"],
 use:"Classic mix-up: {図書館|としょかん}にいます (I'm at the library) vs {図書館|としょかん}で{勉強|べんきょう}します (I study at the library). へ works like に for direction.",
 vs:[["{駅|えき}にいます","I'm at the station.","Being there → に"],["{駅|えき}で{待|ま}っています","I'm waiting at the station.","Doing something there → で"],["{駅|えき}に{行|い}きます","I'm going to the station.","Destination → に"],["{電車|でんしゃ}で{行|い}きます","I'm going by train.","By means of → で"]],
 ex:[["{駅|えき}で{会|あ}いましょう","Let's meet at the station."],["{七時|しちじ}にホテルに{着|つ}きます","I arrive at the hotel at 7."],["カードで{払|はら}えますか","Can I pay by card?"]],
 dr:[["Let's meet at the station.","{駅|えき}で{会|あ}いましょう","Action happens there → で"],["I'm at the hotel.","ホテルにいます","Being there → に"],["I go to work by train.","{電車|でんしゃ}で{会社|かいしゃ}に{行|い}きます","By → で, destination → に"],["I'll get off at the next station.","{次|つぎ}の{駅|えき}で{降|お}ります","Where it happens → で"]],
 mc:[["{駅|えき}＿＿{待|ま}っています","I'm waiting at the station.",["で","に","を"],0,"Waiting is an action → で"],["{今|いま}、{駅|えき}＿＿います","I'm at the station now.",["に","で","を"],0,"Being somewhere → に"],["{京都|きょうと}＿＿{行|い}きたいです","I want to go to Kyoto.",["に","で","を"],0,"Destination → に (or へ)"],["タクシー＿＿{行|い}きましょう","Let's go by taxi.",["で","に","を"],0,"By means of → で"],["{九時|くじ}＿＿{起|お}きました","I got up at 9.",["に","で","を"],0,"A clock time → に"],["コーヒー＿＿{飲|の}みます","I'll drink coffee.",["を","に","で"],0,"The thing acted on → を"]]},
{id:"mono",title:"Also and of: も and の",pattern:"A も · A の B",
 how:["も = also / too. It replaces は, が and を: {私|わたし}も{行|い}きます","After other particles it stacks: にも, でも ({京都|きょうと}にも{行|い}きました)","With question words + negative: {何|なに}も (nothing), {誰|だれ}も (nobody)","の links nouns: {私|わたし}の{本|ほん} (my book), {日本|にほん}の{車|くるま} (a Japanese car)","の can stand for the thing: これは{私|わたし}のです (it's mine)"],
 use:"'Me too' is {私|わたし}もです, or just {私|わたし}も. {何|なに}も{食|た}べていません = I haven't eaten anything.",
 ex:[["{私|わたし}もです","Me too."],["{友達|ともだち}の{家|いえ}に{行|い}きます","I'm going to my friend's house."],["{何|なに}も{分|わ}かりません","I don't understand anything."]],
 dr:[["Me too.","{私|わたし}もです","も replaces は"],["This is my bag.","これは{私|わたし}のかばんです","{私|わたし}の + noun"],["I went to Osaka too.","{大阪|おおさか}にも{行|い}きました","に + も = にも"],["Nobody came.","{誰|だれ}も{来|き}ませんでした","{誰|だれ}も + negative"],["That's mine.","それは{私|わたし}のです","の = 'one' (mine)"]],
 mc:[["A: コーヒーが{好|す}きです　B: {私|わたし}＿＿{好|す}きです","A: I like coffee. B: Me too.",["も","は","の"],0,"Also → も"],["これは{誰|だれ}＿＿{傘|かさ}ですか","Whose umbrella is this?",["の","も","が"],0,"Possession → の"],["{何|なに}＿＿{食|た}べませんでした","I didn't eat anything.",["も","を","が"],0,"{何|なに}も + negative = nothing"],["{東京|とうきょう}＿＿{行|い}きました","I went to Tokyo too.",["にも","もに","をも"],0,"Particle + も: にも"],["それは{私|わたし}＿＿です","That's mine.",["の","も","が"],0,"{私|わたし}の = mine"],["{日本|にほん}＿＿{車|くるま}","a Japanese car",["の","な","も"],0,"Noun + の + noun"]]},
{id:"waga",title:"は vs が: the topic vs the focus",pattern:"known topic は · new or focused info が",
 how:["は = 'as for X…': the news is what comes after","が = 'X (and not something else)': the news is X itself","Question words always take が, never は: {誰|だれ}が{来|き}ましたか — and so does the answer: {田中|たなか}さんが{来|き}ました","Something you just noticed takes が: あ、バスが{来|き}ました","Fixed が: 〜が{好|す}き, 〜が{上手|じょうず}, 〜が{分|わ}かる, 〜があります / います, 〜がほしい"],
 use:"Rule of thumb: は answers 'what about X?', が answers 'which one / who?'. Inside a description of a noun, use が: {私|わたし}が{作|つく}ったケーキ (the cake I made).",
 vs:[["{私|わたし}は{田中|たなか}です","I'm Tanaka.","Self-intro: you're the topic"],["{私|わたし}が{田中|たなか}です","I'm the one who's Tanaka.","Answering 'Who's Tanaka?'"],["{猫|ねこ}が{好|す}きです","I like cats.","{好|す}き takes が"],["{猫|ねこ}は{好|す}きです","Cats, I do like (others, maybe not).","は adds contrast"]],
 ex:[["{誰|だれ}が{来|き}ますか","Who's coming?"],["{日本語|にほんご}が{少|すこ}し{分|わ}かります","I understand a little Japanese."],["あ、バスが{来|き}ました","Oh, here's the bus."]],
 dr:[["Who made this?","{誰|だれ}がこれを{作|つく}りましたか","Question words take が"],["I like sushi.","お{寿司|すし}が{好|す}きです","{好|す}き takes が"],["I understand a little Japanese.","{日本語|にほんご}が{少|すこ}し{分|わ}かります","{分|わ}かる takes が"],["Oh, it's raining.","あ、{雨|あめ}が{降|ふ}っています","Just noticed → が"]],
 mc:[["{誰|だれ}＿＿{来|き}ましたか","Who came?",["が","は","を"],0,"Question words never take は"],["{私|わたし}はラーメン＿＿{好|す}きです","I like ramen.",["が","を","は"],0,"〜が{好|す}きです"],["A: {誰|だれ}が{田中|たなか}さんですか　B: {私|わたし}＿＿{田中|たなか}です","A: Who's Tanaka? B: I am.",["が","は","も"],0,"Answers a 'who?' → が"],["{私|わたし}＿＿アメリカから{来|き}ました","I'm from the US.",["は","が","を"],0,"Self-intro: you're the topic → は"],["あ、{財布|さいふ}＿＿ない！","Oh no, my wallet's gone!",["が","は","を"],0,"A sudden discovery → が"],["{日本語|にほんご}＿＿{少|すこ}し{話|はな}せます","I can speak a little Japanese.",["が","で","に"],0,"Can-do forms take が"]]},
{id:"body",title:"Describing people: {背|せ}が{高|たか}いです",pattern:"person は + part が + adjective",
 how:["Japanese describes a person through a part: [person] は [part] が [adjective]","{彼|かれ}は{背|せ}が{高|たか}いです = He's tall (lit. as for him, his height is high)","Just {高|たか}いです means 'it's expensive' or 'it's high'. For a person's height, name the part: {背|せ}が","Same pattern for looks, skills and symptoms: {髪|かみ}が{長|なが}い, {目|め}が{大|おお}きい, {足|あし}が{速|はや}い, {頭|あたま}が{痛|いた}い","Before a noun, が can become の: {背|せ}の{高|たか}い{人|ひと} = a tall person"],
 use:"Most used: {背|せ}が{高|たか}い / {低|ひく}い (tall / short), {髪|かみ}が{長|なが}い / {短|みじか}い, {目|め}が{大|おお}きい, {顔|かお}が{小|ちい}さい (a compliment in Japan). Clothes and glasses use 〜ています: メガネをかけています, {赤|あか}いシャツを{着|き}ています.",
 vs:[["{彼|かれ}は{背|せ}が{高|たか}いです","He's tall.","Natural: name the part"],["{彼|かれ}は{高|たか}いです","He's expensive / high up.","Odd for height"],["{頭|あたま}が{痛|いた}いです","I have a headache.","Same pattern for symptoms"],["{背|せ}の{高|たか}い{人|ひと}","a tall person","が → の before a noun"]],
 ex:[["{姉|あね}は{髪|かみ}が{長|なが}いです","My older sister has long hair."],["{田中|たなか}さんは{背|せ}が{高|たか}くて、メガネをかけています","Tanaka is tall and wears glasses."],["ゾウは{鼻|はな}が{長|なが}いです","Elephants have long trunks."],["{彼女|かのじょ}は{目|め}が{大|おお}きいです","She has big eyes."]],
 dr:[["My older brother is tall.","{兄|あに}は{背|せ}が{高|たか}いです","person は {背|せ}が{高|たか}い"],["She has long hair.","{彼女|かのじょ}は{髪|かみ}が{長|なが}いです","{髪|かみ}が{長|なが}い"],["I have a headache.","{頭|あたま}が{痛|いた}いです","{頭|あたま}が{痛|いた}い"],["I'm short.","{私|わたし}は{背|せ}が{低|ひく}いです","{低|ひく}い = low / short"],["Who's that tall person?","あの{背|せ}の{高|たか}い{人|ひと}は{誰|だれ}ですか","{背|せ}の{高|たか}い + noun"]],
 mc:[["{彼|かれ}は＿＿{高|たか}いです","He is tall.",["{背|せ}が","{背|せ}を","{体|からだ}で"],0,"Name the part: {背|せ}が{高|たか}い"],["{姉|あね}は{髪|かみ}＿＿{長|なが}いです","My sister has long hair.",["が","を","に"],0,"part が adjective"],["{頭|あたま}＿＿{痛|いた}いです","I have a headache.",["が","を","で"],0,"Symptoms: part が{痛|いた}い"],["{背|せ}＿＿{高|たか}い{人|ひと}","a tall person",["の","を","で"],0,"Before a noun, が → の"],["{彼|かれ}はメガネを＿＿","He wears glasses.",["かけています","{着|き}ています","はいています"],0,"Glasses: かける · shirts: {着|き}る · shoes, pants: はく"],["{田中|たなか}さん＿＿{目|め}が{大|おお}きいです","Tanaka has big eyes.",["は","を","で"],0,"Person は, part が"]]},
{id:"suki",title:"Likes and skills: 〜が{好|す}きです",pattern:"noun が{好|す}きです · verb + のが{好|す}きです",
 how:["Likes, dislikes and skills take が: 〜が{好|す}き / {嫌|きら}い / {上手|じょうず} / {得意|とくい} / {苦手|にがて}","For a verb, add の to make it a noun: {歩|ある}くのが{好|す}きです (I like walking)","With こと, a bit more formal: {趣味|しゅみ}は{写真|しゃしん}を{撮|と}ることです","Love: {大好|だいす}きです · not really: あまり{好|す}きじゃないです"],
 use:"{嫌|きら}いです is strong; say あまり{好|す}きじゃないです or {苦手|にがて}です. Don't call yourself {上手|じょうず}; say {得意|とくい}. When praised: いえいえ、まだまだです.",
 ex:[["{旅行|りょこう}が{大好|だいす}きです","I love traveling."],["{料理|りょうり}するのが{好|す}きです","I like cooking."],["{辛|から}いものはちょっと{苦手|にがて}です","I'm not great with spicy food."]],
 dr:[["I like anime.","アニメが{好|す}きです","noun が{好|す}き"],["I like walking.","{歩|ある}くのが{好|す}きです","verb + のが"],["I'm not good with spicy food.","{辛|から}いものが{苦手|にがて}です","{苦手|にがて} = not good with"],["My hobby is reading.","{趣味|しゅみ}は{本|ほん}を{読|よ}むことです","verb + こと"],["I don't really like coffee.","コーヒーはあまり{好|す}きじゃないです","あまり + negative"]],
 mc:[["{猫|ねこ}＿＿{好|す}きです","I like cats.",["が","を","に"],0,"{好|す}き takes が"],["{泳|およ}ぐ＿＿{好|す}きです","I like swimming.",["のが","が","をが"],0,"Verb + のが"],["{日本語|にほんご}、{上手|じょうず}ですね！ — いえいえ、＿＿","Your Japanese is good! — Oh no, …",["まだまだです","{上手|じょうず}です","{得意|とくい}です"],0,"Modest reply: まだまだです"],["{辛|から}いものが＿＿です","I'm not good with spicy food.",["{苦手|にがて}","{下手|へた}","{上手|じょうず}"],0,"{苦手|にがて}: a soft 'not my thing'"],["{趣味|しゅみ}は{写真|しゃしん}を{撮|と}る＿＿です","My hobby is taking photos.",["こと","の","もの"],0,"{趣味|しゅみ}は〜ことです"],["コーヒーは＿＿{好|す}きじゃないです","I don't really like coffee.",["あまり","とても","よく"],0,"あまり + negative = not very"]]},
{id:"hikaku",title:"Comparing: より / ほうが / {一番|いちばん}",pattern:"A は B より〜 · A のほうが〜 · 〜で{一番|いちばん}〜",
 how:["A は B より〜です: {東京|とうきょう}は{大阪|おおさか}より{大|おお}きいです","Asking: A と B と、どちらが〜ですか","Answering: A のほうが〜です (A is more ~)","Most: 〜の{中|なか}で / 〜で {一番|いちばん}〜: {日本|にほん}で{一番|いちばん}{高|たか}い{山|やま}","Not as ~ as: A は B ほど〜くないです"],
 use:"Two choices → どちら (casual どっち); three or more → どれ. In shops: こっちのほうが{安|やす}いですか.",
 ex:[["{電車|でんしゃ}のほうが{速|はや}いです","The train is faster."],["{富士山|ふじさん}は{日本|にほん}で{一番|いちばん}{高|たか}い{山|やま}です","Mt Fuji is the tallest mountain in Japan."],["{夏|なつ}と{冬|ふゆ}と、どちらが{好|す}きですか","Which do you like better, summer or winter?"]],
 dr:[["Tokyo is bigger than Osaka.","{東京|とうきょう}は{大阪|おおさか}より{大|おお}きいです","A は B より"],["The train is faster.","{電車|でんしゃ}のほうが{速|はや}いです","A のほうが"],["Which is cheaper (of two)?","どちらが{安|やす}いですか","どちら + が"],["Of all foods, I like ramen best.","{食|た}べ{物|もの}の{中|なか}で、ラーメンが{一番|いちばん}{好|す}きです","〜の{中|なか}で{一番|いちばん}"]],
 mc:[["{東京|とうきょう}は{京都|きょうと}＿＿{大|おお}きいです","Tokyo is bigger than Kyoto.",["より","ほう","で"],0,"Than → より"],["バスより{電車|でんしゃ}の＿＿{速|はや}いです","The train is faster than the bus.",["ほうが","よりが","がほう"],0,"A のほうが"],["{日本|にほん}＿＿{一番|いちばん}{高|たか}い{山|やま}","the tallest mountain in Japan",["で","に","を"],0,"Range → で"],["{肉|にく}と{魚|さかな}と、＿＿がいいですか","Which would you like, meat or fish?",["どちら","どれ","{何|なに}"],0,"Two choices → どちら"],["この{三|みっ}つの{中|なか}で、＿＿が{一番|いちばん}{安|やす}いですか","Of these three, which is cheapest?",["どれ","どちら","どこ"],0,"Three or more → どれ"],["{今日|きょう}は{昨日|きのう}＿＿{寒|さむ}くないです","Today isn't as cold as yesterday.",["ほど","より","ほう"],0,"Not as ~ as: ほど + negative"]]},
{id:"naru",title:"Becoming: 〜くなります / 〜になります",pattern:"い-adj: い → くなります · な-adj / noun + になります",
 how:["い-adj: い → く + なります: {寒|さむ}い → {寒|さむ}くなりました","な-adj / noun + に + なります: {上手|じょうず}になりました, {医者|いしゃ}になりたいです","Verbs: + ようになりました = came to (be able to): {読|よ}めるようになりました","Making it so yourself: くします / にします: {静|しず}かにしてください"],
 use:"Choosing: 〜にします = 'I'll go with ~' (コーヒーにします). Staff say こちら、〜になります for 'here's your ~'.",
 ex:[["{寒|さむ}くなりましたね","It's gotten cold, hasn't it?"],["{日本語|にほんご}が{上手|じょうず}になりたいです","I want to get good at Japanese."],["じゃあ、これにします","OK, I'll go with this one."]],
 dr:[["It's gotten cold.","{寒|さむ}くなりました","い → くなる"],["I want to get good at Japanese.","{日本語|にほんご}が{上手|じょうず}になりたいです","な-adj + になる"],["I'll have coffee.","コーヒーにします","Choosing: 〜にします"],["Please be quiet.","{静|しず}かにしてください","Make it so: にする"],["I became able to read kanji.","{漢字|かんじ}が{読|よ}めるようになりました","〜ようになる"]],
 mc:[["{暑|あつ}＿＿なりました","It got hot.",["く","に","いに"],0,"い → く + なる"],["{元気|げんき}＿＿なりました","I got better.",["に","く","な"],0,"な-adj + に + なる"],["{二十歳|はたち}＿＿なりました","I turned 20.",["に","く","が"],0,"Noun + になる"],["A: {何|なに}にしますか　B: ビール＿＿します","A: What will you have? B: A beer.",["に","を","が"],0,"Choosing: 〜にします"],["{少|すこ}し{安|やす}＿＿してもらえますか","Could you make it a bit cheaper?",["く","に","くに"],0,"い → く + する"],["ひらがなが{読|よ}める＿＿なりました","I became able to read hiragana.",["ように","ようで","ために"],0,"Change in ability: ようになる"]]},
{id:"yone",title:"Sentence endings: よ / ね / よね",pattern:"〜ね (isn't it?) · 〜よ (I'm telling you) · 〜よね (right?)",
 how:["ね asks for agreement or shares a feeling: いい{天気|てんき}ですね","よ gives info the listener doesn't have: おいしいですよ ('it's good, you know')","よね checks something you're fairly sure of: {明日|あした}ですよね？","そうですね… (drawn out) = 'hmm, let me see' while you think"],
 use:"Too much よ sounds pushy; ね makes you sound friendly. Anime adds わ, ぞ, ぜ, な (gendered or rough); stick to よ and ね.",
 ex:[["{暑|あつ}いですね","It's hot, isn't it?"],["この{店|みせ}、おいしいですよ","This place is good, you know."],["{集合|しゅうごう}は{十時|じゅうじ}ですよね？","We're meeting at 10, right?"],["そうですね…","Hmm, let me see…"]],
 dr:[["It's cold, isn't it?","{寒|さむ}いですね","Sharing → ね"],["It's delicious, you know (try it).","おいしいですよ","New info → よ"],["It's tomorrow, right?","{明日|あした}ですよね","Checking → よね"],["Hmm, let me see…","そうですね…","Thinking → そうですね"]],
 mc:[["いい{天気|てんき}です＿＿","Nice weather, isn't it?",["ね","よ","か"],0,"Shared feeling → ね"],["A: これ、{辛|から}いですか　B: いいえ、{辛|から}くないです＿＿","A: Is this spicy? B: No, it's not (you know).",["よ","ね","よね"],0,"Info they don't have → よ"],["チェックアウトは{十一時|じゅういちじ}です＿＿？","Checkout is at 11, right?",["よね","よ","わ"],0,"Confirming → よね"],["A: {何|なに}が{好|す}きですか　B: そうです＿＿…ラーメンかな","A: What do you like? B: Hmm… ramen, maybe.",["ね","よ","か"],0,"Thinking: そうですね"],["{後|うし}ろから{車|くるま}が{来|き}てます＿＿！","A car's coming behind you!",["よ","ね","か"],0,"Warning, new info → よ"],["このケーキ、おいしいです＿＿","This cake is good, isn't it? (both eating)",["ね","よ","か"],0,"You both know it → ね"]]},
{id:"wacon",title:"Contrast は: 'this one, but not that'",pattern:"A は〜、B は〜 · 〜は〜ません",
 how:["は can mean 'this one, unlike others': {肉|にく}は{食|た}べません = meat, I don't eat (other things are fine)","Two はs set up a contrast: お{酒|さけ}は{飲|の}みますが、タバコは{吸|す}いません","It replaces が and を: {肉|にく}を → {肉|にく}は, {日本語|にほんご}が → {日本語|にほんご}は","It stacks on other particles: には, では, とは, からは: {東京|とうきょう}には{行|い}きました","Negatives love は: {今日|きょう}は{行|い}きません ('today, no — another day maybe')"],
 use:"A は often hints at an unsaid 'but…'. {少|すこ}しは{分|わ}かります = 'I understand a little (not much)'. Locals use it to say no softly: {今日|きょう}はちょっと…",
 vs:[["{肉|にく}を{食|た}べません","I don't eat meat.","Plain fact"],["{肉|にく}は{食|た}べません","Meat I don't eat (fish is fine).","Contrast"],["{日本語|にほんご}が{話|はな}せます","I can speak Japanese.","Plain fact"],["{日本語|にほんご}は{話|はな}せます","Japanese I can speak (Chinese, no).","Contrast"]],
 ex:[["{日曜日|にちようび}は{休|やす}みですが、{土曜日|どようび}は{仕事|しごと}です","Sunday's my day off, but Saturday I work."],["{京都|きょうと}には{行|い}きましたが、{奈良|なら}には{行|い}きませんでした","I went to Kyoto, but not to Nara."],["{今日|きょう}はちょっと…","Today's a bit… (a soft no)"]],
 dr:[["I drink beer, but not wine.","ビールは{飲|の}みますが、ワインは{飲|の}みません","Two はs for contrast"],["Meat, I don't eat.","{肉|にく}は{食|た}べません","を → は for contrast"],["I went to Tokyo, but not to Osaka.","{東京|とうきょう}には{行|い}きましたが、{大阪|おおさか}には{行|い}きませんでした","に + は = には"],["Today's a bit… (soft no)","{今日|きょう}はちょっと…","は hints 'another day is fine'"]],
 mc:[["{肉|にく}＿＿{食|た}べませんが、{魚|さかな}は{食|た}べます","I don't eat meat, but I eat fish.",["は","を","が"],0,"Contrast with {魚|さかな}は → は"],["{京都|きょうと}＿＿{行|い}きました","I went to Kyoto (but not elsewhere).",["には","をは","にが"],0,"に + は = には"],["ひらがな＿＿{読|よ}めますが、{漢字|かんじ}は{読|よ}めません","I can read hiragana, but not kanji.",["は","を","で"],0,"Two things contrasted → は … は"],["{少|すこ}し＿＿{分|わ}かります","I understand a little (not much).",["は","が","を"],0,"は hints 'only that much'"],["{今日|きょう}＿＿ちょっと…","Today's a bit… (soft no)",["は","が","を"],0,"Contrast: today no, another day maybe"],["{車|くるま}＿＿ありませんが、{自転車|じてんしゃ}はあります","I don't have a car, but I have a bike.",["は","が","を"],0,"が → は when contrasting"]]},
{id:"naide",title:"Please don't: 〜ないでください",pattern:"ない-form + でください",
 how:["ない-form + でください: {触|さわ}らないでください","Group 1: -u → -a + ないで: {撮|と}る → {撮|と}らないで","Group 2: drop る + ないで: {食|た}べないで","Irregular: しないで, {来|こ}ないで"],
 use:"Common on signs: {写真|しゃしん}を{撮|と}らないでください. Casual: {気|き}にしないで (don't worry about it). For food, locals say 〜{抜|ぬ}きで / なしで instead.",
 ex:[["ここで{写真|しゃしん}を{撮|と}らないでください","Please don't take photos here."],["{気|き}にしないでください","Please don't worry about it."],["{忘|わす}れないでください","Please don't forget."]],
 dr:[["Please don't touch.","{触|さわ}らないでください","{触|さわ}る → {触|さわ}らない"],["Please don't worry.","{心配|しんぱい}しないでください","する → しない"],["Please don't forget.","{忘|わす}れないでください","{忘|わす}れる → {忘|わす}れない"]]},
{id:"maeato",title:"Before and after: 〜{前|まえ}に / 〜た{後|あと}で",pattern:"dictionary + {前|まえ}に · た-form + {後|あと}で",
 how:["Before: dictionary form + {前|まえ}に: {寝|ね}る{前|まえ}に","After: た-form + {後|あと}で: {食|た}べた{後|あと}で","Nouns: {食事|しょくじ}の{前|まえ}に, {仕事|しごと}の{後|あと}で","Also: て-form + から = after (and then): {食|た}べてから{行|い}きます"],
 use:"Trap: {前|まえ}に always takes the dictionary form, even about the past: {日本|にほん}に{来|く}る{前|まえ}に (before I came to Japan).",
 ex:[["{寝|ね}る{前|まえ}に{歯|は}を{磨|みが}きます","I brush my teeth before bed."],["{仕事|しごと}が{終|お}わった{後|あと}で、{飲|の}みに{行|い}きましょう","Let's go for a drink after work."],["{日本|にほん}に{来|く}る{前|まえ}に、{少|すこ}し{勉強|べんきょう}しました","I studied a bit before I came to Japan."]],
 dr:[["I read before I sleep.","{寝|ね}る{前|まえ}に{本|ほん}を{読|よ}みます","dictionary + {前|まえ}に"],["Let's go after eating.","{食|た}べた{後|あと}で、{行|い}きましょう","た + {後|あと}で"],["Before coming to Japan, I studied Japanese.","{日本|にほん}に{来|く}る{前|まえ}に、{日本語|にほんご}を{勉強|べんきょう}しました","Always dictionary form before {前|まえ}に"]]},
{id:"tara",title:"If / when: 〜たら",pattern:"た-form + ら · なかったら",
 how:["た-form + ら: {行|い}ったら, {食|た}べたら, したら","Not: ない → なかったら: {行|い}かなかったら","Adjectives and nouns: {安|やす}かったら, {暇|ひま}だったら, {雨|あめ}だったら","Means 'if' or 'when (once) ~ happens': {着|つ}いたら{連絡|れんらく}します"],
 use:"The most useful 'if' in conversation. 〜たらどうですか = why don't you ~? (ば, なら and と also mean 'if'; たら covers most daily cases.)",
 ex:[["{駅|えき}に{着|つ}いたら{電話|でんわ}します","I'll call when I get to the station."],["{雨|あめ}だったら、{家|いえ}にいます","If it rains, I'll stay home."],["{休|やす}んだらどうですか","Why don't you take a rest?"]],
 dr:[["I'll call you when I arrive.","{着|つ}いたら{電話|でんわ}します","{着|つ}く → {着|つ}いたら"],["If it's cheap, I'll buy it.","{安|やす}かったら{買|か}います","い → かったら"],["If it rains, let's not go.","{雨|あめ}だったら、やめましょう","noun + だったら"]]},
{id:"kanou",title:"Can do: {話|はな}せます / {食|た}べられます",pattern:"Group 1: -u → -e + ます · Group 2: る → られます · する → できます",
 how:["Group 1: last -u → -e + ます: {話|はな}す → {話|はな}せます, {行|い}く → {行|い}けます, {飲|の}む → {飲|の}めます","Group 2: る → られます: {食|た}べる → {食|た}べられます, {見|み}る → {見|み}られます","Irregular: する → できます, {来|く}る → {来|こ}られます","The object usually takes が: {日本語|にほんご}が{話|はな}せます","Also: dictionary + ことができます (more formal)"],
 use:"Speech often drops the ら: {食|た}べれる, {見|み}れる. Common, but write the ら version. Shops: カードで{払|はら}えますか (can I pay by card?).",
 ex:[["{日本語|にほんご}が{少|すこ}し{話|はな}せます","I can speak a little Japanese."],["{納豆|なっとう}は{食|た}べられません","I can't eat natto."],["ここでWi-Fiが{使|つか}えますか","Can I use Wi-Fi here?"]],
 dr:[["I can speak a little Japanese.","{日本語|にほんご}が{少|すこ}し{話|はな}せます","{話|はな}す → {話|はな}せる"],["I can't eat raw fish.","{生|なま}の{魚|さかな}が{食|た}べられません","{食|た}べる → {食|た}べられる"],["Can I pay by card?","カードで{払|はら}えますか","{払|はら}う → {払|はら}える"],["I can't swim.","{泳|およ}げません","{泳|およ}ぐ → {泳|およ}げる"],["Can you come tomorrow?","{明日|あした}{来|こ}られますか","{来|く}る → {来|こ}られる"]],
 mc:[["{漢字|かんじ}が{読|よ}＿＿","I can read kanji.",["めます","まれます","みます"],0,"Group 1: む → め + ます"],["{刺身|さしみ}は{食|た}べ＿＿","I can't eat sashimi.",["られません","させません","ません"],0,"Group 2: る → られる"],["{明日|あした}は{行|い}＿＿","I can go tomorrow.",["けます","かれます","きます"],0,"く → け + ます"],["{運転|うんてん}＿＿","I can drive.",["できます","されます","しれます"],0,"する → できる"],["{日本語|にほんご}＿＿{話|はな}せます","I can speak Japanese.",["が","で","に"],0,"Potential usually takes が"],["ここで{写真|しゃしん}が{撮|と}＿＿か","Can I take photos here?",["れます","られます","ります"],0,"{撮|と}る is Group 1: る → れ"]]},
{id:"ageru",title:"Giving and receiving: あげる / くれる / もらう",pattern:"I give: あげる · given to me: くれる · I get: もらう",
 how:["あげる: I (or anyone) give to others: {友達|ともだち}にプレゼントをあげました","くれる: someone gives to me / my side: {友達|ともだち}がプレゼントをくれました","もらう: I receive from someone (に or から): {友達|ともだち}にプレゼントをもらいました","With verbs: 〜てくれる (does it for me), 〜てもらう (I get someone to), 〜てあげる (I do it for someone)"],
 use:"〜てあげる can sound condescending to superiors. 〜てくれてありがとう = thanks for ~ing. Japanese marks favors everywhere, so these show up constantly in media.",
 ex:[["{母|はは}がこのかばんをくれました","My mom gave me this bag."],["{手伝|てつだ}ってくれてありがとう","Thanks for helping me."],["{友達|ともだち}に{日本語|にほんご}を{教|おし}えてもらいました","A friend taught me Japanese."]],
 dr:[["My friend gave me this.","{友達|ともだち}がこれをくれました","Others → me: くれる"],["I gave my friend chocolate.","{友達|ともだち}にチョコをあげました","Me → others: あげる"],["I got a present from my sister.","{姉|あね}にプレゼントをもらいました","Receive: もらう"],["Thanks for coming.","{来|き}てくれてありがとう","〜てくれて"]],
 mc:[["{友達|ともだち}が{私|わたし}にお{土産|みやげ}を＿＿","A friend gave me a souvenir.",["くれました","あげました","もらいました"],0,"Others → me: くれる"],["{私|わたし}は{妹|いもうと}に{本|ほん}を＿＿","I gave my sister a book.",["あげました","くれました","もらいました"],0,"Me → others: あげる"],["{先生|せんせい}＿＿{本|ほん}をもらいました","I got a book from my teacher.",["に","が","を"],0,"From whom: に (or から)"],["{手伝|てつだ}って＿＿ありがとう","Thanks for helping me.",["くれて","あげて","もらって"],0,"A favor to me: 〜てくれて"],["{駅員|えきいん}さんに{道|みち}を{教|おし}えて＿＿","I got a station worker to show me the way.",["もらいました","あげました","くれました"],0,"Got someone to: 〜てもらう"],["{彼|かれ}が{道|みち}を{教|おし}えて＿＿","He showed me the way (kindly).",["くれました","もらいました","あげました"],0,"He did it for me: 〜てくれる"]]}
);
/* ---------- speech levels: 丁寧語 (polite), 敬語 (honorific / humble), タメ口 (casual) ---------- */
G.push(
{id:"teinei",title:"Polite speech: {丁寧語|ていねいご}",pattern:"です / ます · お〜 / ご〜 · {丁寧|ていねい}な words",
 how:["Who you talk to sets the level: {目上|めうえ} (above you: boss, teacher, customer, elders) → {敬語|けいご} · same level but not close, or strangers → {丁寧語|ていねいご} · close friends, family, {目下|めした} (below you: kids, juniors) → casual","{丁寧語|ていねいご} is the safe default when unsure","Verbs: 〜ます / 〜ません / 〜ました / 〜ませんでした","Nouns and な-adjectives: です / じゃないです (more formal: ではありません) / でした","い-adjectives: just add です: {高|たか}いです, {高|たか}くないです, {高|たか}かったです","Prefix お / ご makes nouns polite: お{水|みず}, お{名前|なまえ}, ご{飯|はん}, ご{家族|かぞく} (お for Japanese words, ご for Chinese-reading words)","Polite swaps: いい → よろしい, ちょっと → {少々|しょうしょう}, こっち → こちら, どこ → どちら, {誰|だれ} → どなた"],
 use:"Use it with staff, strangers, coworkers and anyone older you don't know well. You can't go wrong with it as a traveler. Never put お/ご on your own things: お{名前|なまえ}は？ (yours) but {名前|なまえ}は〜です (mine).",
 vs:[["{行|い}く？","Going?","{目下|めした} / friends: casual"],["{行|い}きますか","Are you going?","Same level / strangers: {丁寧語|ていねいご}"],["いらっしゃいますか","Will you be going?","{目上|めうえ}: {敬語|けいご}"]],
 ex:[["すみません、トイレはどちらですか","Excuse me, where's the toilet?"],["お{名前|なまえ}は{何|なん}ですか","What's your name?"],["これでよろしいですか","Is this alright?"],["{少々|しょうしょう}お{待|ま}ちください","One moment, please. (staff)"]],
 dr:[["Where is the station? (polite)","{駅|えき}はどちらですか","どこ → どちら"],["It wasn't expensive.","{高|たか}くなかったです","い-adj + です"],["Is this OK? (polite)","これでよろしいですか","いい → よろしい"],["Please give me water.","お{水|みず}をお{願|ねが}いします","お + {水|みず}"],["I didn't go yesterday.","{昨日|きのう}は{行|い}きませんでした","ませんでした"]],
 mc:[["{明日|あした}{京都|きょうと}に{行|い}き＿＿","I'm going to Kyoto tomorrow.",["ます","る","た"],0,"Polite verb → ます"],["{昨日|きのう}は{寒|さむ}かった＿＿","It was cold yesterday.",["です","でした","ました"],0,"い-adj past: かったです (never かったでした)"],["すみません、{駅|えき}は＿＿ですか","Excuse me, where is the station?",["どちら","どっち","どこだ"],0,"Polite where → どちら"],["＿＿{名前|なまえ}を{教|おし}えてください","Please tell me your name.",["お","ご","を"],0,"お{名前|なまえ}"],["＿＿{家族|かぞく}はお{元気|げんき}ですか","Is your family well?",["ご","お","の"],0,"Chinese-reading word → ご"],["これで＿＿ですか","Is this alright? (polite)",["よろしい","いい","よい"],0,"いい → よろしい"],["{私|わたし}の＿＿はエマです","My name is Emma.",["{名前|なまえ}","お{名前|なまえ}","ご{名前|なまえ}"],0,"No お on your own things"]]},
{id:"keigo",title:"Honorific & humble: {敬語|けいご}",pattern:"{尊敬語|そんけいご}: raise them · {謙譲語|けんじょうご}: lower yourself",
 how:["For {目上|めうえ} people (boss, teacher, client, customer) and in service jobs","{尊敬語|そんけいご} (respectful) = what THEY do: お + stem + になります: お{待|ま}ちになります, お{帰|かえ}りになります","{謙譲語|けんじょうご} (humble) = what I do for them: お + stem + します: お{持|も}ちします, ご{案内|あんない}します","Requests: お + stem + ください: お{待|ま}ちください, ご{確認|かくにん}ください","Special verbs: {行|い}く/{来|く}る/いる → いらっしゃる (them) · {参|まい}る / おる (me)","{言|い}う → おっしゃる / {申|もう}す · {食|た}べる → {召|め}し{上|あ}がる / いただく · する → なさる / いたす · {見|み}る → ご{覧|らん}になる / {拝見|はいけん}する · {知|し}る → ご{存|ぞん}じ / {存|ぞん}じる","です → でございます (staff)"],
 use:"You mostly need to UNDERSTAND it: shops, hotels, trains and announcements all use it. To say yourself: いただきます, {申|もう}します (my name is…), お{願|ねが}いいたします, and {承知|しょうち}しました / かしこまりました (understood) at work. Never use {尊敬語|そんけいご} about yourself.",
 vs:[["{先生|せんせい}がいらっしゃいました","The teacher came.","{尊敬語|そんけいご}: raise them"],["{私|わたし}が{参|まい}ります","I will go.","{謙譲語|けんじょうご}: lower me"],["{何|なに}を{召|め}し{上|あ}がりますか","What will you have?","{尊敬語|そんけいご}: {食|た}べる"],["いただきます","I'll humbly receive (let's eat).","{謙譲語|けんじょうご}: もらう / {食|た}べる"]],
 ex:[["いらっしゃいませ。{何名様|なんめいさま}ですか","Welcome. How many people? (staff)"],["ポイントカードはお{持|も}ちですか","Do you have a point card? (staff)"],["スミスと{申|もう}します","My name is Smith."],["お{荷物|にもつ}、お{持|も}ちしましょうか","Shall I carry your bags?"],["かしこまりました。{少々|しょうしょう}お{待|ま}ちください","Certainly. One moment, please. (staff)"]],
 dr:[["My name is Smith. (humble)","スミスと{申|もう}します","{言|い}う → {申|もう}す"],["Please wait a moment. (staff)","{少々|しょうしょう}お{待|ま}ちください","お + stem + ください"],["Shall I carry it for you?","お{持|も}ちしましょうか","お + stem + する (humble)"],["Is the manager here? (respectful)","{店長|てんちょう}さんはいらっしゃいますか","いる → いらっしゃる"],["Understood. (formal)","かしこまりました","{分|わ}かりました → かしこまりました"],["May I have a look? (humble)","{拝見|はいけん}してもいいですか","{見|み}る → {拝見|はいけん}する"]],
 mc:[["{山田|やまだ}と＿＿","My name is Yamada.",["{申|もう}します","おっしゃいます","{言|い}います"],0,"Your own name → humble {申|もう}す"],["{社長|しゃちょう}は{今|いま}、{会議室|かいぎしつ}に＿＿","The president is in the meeting room now.",["いらっしゃいます","おります","います"],0,"Raising someone else → いらっしゃる"],["{私|わたし}は{明日|あした}も{会社|かいしゃ}に＿＿","I'll be at the office tomorrow too.",["おります","いらっしゃいます","おいでになります"],0,"Yourself → humble おる"],["{先生|せんせい}が＿＿ことは{正|ただ}しいです","What the teacher says is right.",["おっしゃる","{申|もう}す","{申|もう}し{上|あ}げる"],0,"Teacher's action → おっしゃる"],["お{荷物|にもつ}を＿＿します","I'll carry your bags.",["お{持|も}ち","お{持|も}ちになり","{持|も}って"],0,"Humble: お + stem + します"],["{何|なに}を＿＿か","What would you like to eat? (to a guest)",["{召|め}し{上|あ}がります","いただきます","{食|た}べさせます"],0,"Guest eats → {召|め}し{上|あ}がる"],["こちらでお＿＿ください","Please wait here.",["{待|ま}ち","{待|ま}って","{待|ま}つ"],0,"お + stem + ください"]]},
{id:"casual",title:"Casual speech: タメ{口|ぐち}",pattern:"plain forms · drop だ / particles · よ / ね / じゃん",
 how:["For close friends, family, and {目下|めした} people (kids, juniors, {後輩|こうはい}). Your {先輩|せんぱい} may talk casually to you; answer politely until they tell you not to","Use plain forms instead of ます: {行|い}きます → {行|い}く, {食|た}べませんでした → {食|た}べなかった","Drop だ in questions: {本当|ほんとう}？ (not {本当|ほんとう}だ？). Women and soft speakers often drop it in statements too: きれい！","Questions: rising tone, no か: {行|い}く？ · Softer: {行|い}くの？","Drop は, が, を when it's clear: これ{好|す}き？, ご{飯|はん}{食|た}べた？","Shortcuts: 〜ている → 〜てる, 〜てしまう → 〜ちゃう, じゃない → じゃん, ではない → じゃない","Yes / no: うん / ううん (not はい / いいえ)"],
 use:"For friends, family, kids and people younger than you, or once someone switches to it with you. Using it too early with strangers or staff sounds rude. Anime is mostly casual, so this is what you'll hear most.",
 vs:[["{何|なに}をしていますか","What are you doing?","Polite"],["{何|なに}してる？","Whatcha doing?","Casual: を dropped, ている → てる"],["{食|た}べてしまいました","I (accidentally) ate it.","Polite"],["{食|た}べちゃった","Oops, I ate it.","Casual: てしまう → ちゃう"]],
 ex:[["{明日|あした}{暇|ひま}？","Free tomorrow?"],["うん、{行|い}く{行|い}く！","Yeah, I'm in!"],["これ、めっちゃおいしいじゃん","This is super tasty!"],["{今|いま}{何|なに}してる？","What are you doing now?"],["ごめん、{忘|わす}れちゃった","Sorry, I forgot."]],
 dr:[["Casual: Did you eat?","ご{飯|はん}{食|た}べた？","{食|た}べましたか → {食|た}べた？"],["Casual: What are you doing?","{何|なに}してる？","〜ている → 〜てる"],["Casual: Is that true?","{本当|ほんとう}？","No だ in questions"],["Casual: I forgot (oops).","{忘|わす}れちゃった","〜てしまった → 〜ちゃった"],["Casual: Yeah, I'm going.","うん、{行|い}く","はい → うん"],["Casual: Isn't it cute?","かわいいじゃん","じゃない → じゃん"]],
 mc:[["{明日|あした}、{映画|えいが}{見|み}に＿＿？","Want to go see a movie tomorrow? (casual)",["{行|い}く","{行|い}きます","{行|い}くか"],0,"Casual question: plain form + rising tone"],["A: お{腹|なか}すいた？　B: ＿＿、すいた","A: Hungry? B: Yeah, I am.",["うん","はい","ええ"],0,"Casual yes → うん"],["{今|いま}、{何|なに}し＿＿？","What are you doing right now?",["てる","ている","ていますか"],0,"〜ている → 〜てる in speech"],["ケーキ、{全部|ぜんぶ}{食|た}べ＿＿","I ate the whole cake (oops).",["ちゃった","ちゃう","てしまいました"],0,"〜てしまった → 〜ちゃった"],["それ、かわいい＿＿！","That's cute, isn't it!",["じゃん","です","だか"],0,"Casual 'isn't it' → じゃん"],["え、{本当|ほんとう}＿＿","Huh, really?",["？","だ？","ですか"],0,"Casual questions drop だ"],["{昨日|きのう}は{行|い}か＿＿","I didn't go yesterday.",["なかった","ないでした","ませんだった"],0,"Plain past negative: なかった"]]}
);
/* teaching order: foundations first; anything not listed keeps its place at the end */
{const ord=["wa","adj","aru","nide","mono","masu","te","tai","request","waga","body","suki","temoii","naide","teiru","plain","teinei","casual","hikaku","naru","yone","wacon","maeato","takoto","tari","tara","kanou","ageru","keigo"];
 const at=g=>{const i=ord.indexOf(g.id);return i<0?ord.length:i};const cur=G.slice();G.sort((a,b)=>at(a)-at(b)||cur.indexOf(a)-cur.indexOf(b))}
/* JLPT level for each lesson. There is no official JLPT grammar list since 2010; these follow common study lists. */
const LV={teinei:5,casual:5,keigo:4,wa:5,adj:5,aru:5,nide:5,mono:5,waga:5,body:5,suki:5,hikaku:5,naru:5,yone:5,naide:5,maeato:5,wacon:4,tara:4,kanou:4,ageru:4,masu:5,te:5,tai:5,request:5,temoii:4,teiru:5,plain:5,takoto:4,tari:4,hougaii:4,ndesu:4,mashou:5,masenka:5,omou:4,nakya:4,sugiru:4,temiru:4,node:4,nagara:4,tsumori:4,sou:4,kiita:4,kotoni:3,bakari:3,wakeniwa:3,uchini:3,zuniwa:2,wakeganai:2,nimokaka:2,zaru:1,beku:1,nari:1};

/* drills become review items */
G.forEach(g=>g.dr.forEach((d,i)=>{const id="g-"+g.id+"-"+i;ITEM[id]={id,tag:"grammar",lvl:0,jp:d[1],en:d[0],cas:"",note:"Hint: "+plain(d[2]),gp:plain(g.title),gid:g.id}}));
const tagLabel=it=>it.tag==="vocab"?"Tango · "+VLIST[it.v.list].name:it.tag==="grammar"||it.tag==="jlpt"?(it.tag==="grammar"?"Grammar · ":"")+it.gp:TAGS[it.tag];
const isPhrase=id=>ITEM[id]&&ITEM[id].tag!=="grammar"&&ITEM[id].tag!=="jlpt";

/* ---------- daily plan: Today suggests one lesson of each kind; any lesson can be done any time ---------- */
const PL_N=10;
const PCH={};
function pChunks(t){if(PCH[t])return PCH[t];const ids=ORDER.filter(id=>ITEM[id].tag===t),o=[];for(let i=0;i<ids.length;i+=PL_N)o.push(ids.slice(i,i+PL_N));return PCH[t]=o}
const pDone=(t,i)=>{const c=pChunks(t)[i];return !!c&&c.every(id=>S.items[id])};
const pStarted=(t,i)=>{const c=pChunks(t)[i];return !!c&&c.some(id=>S.items[id])};
function lToday(){if(!S.lDone||S.lDone.date!==ymd())S.lDone={date:ymd(),keys:[]};return S.lDone.keys}
function logLesson(k){const a=lToday();if(!a.includes(k))a.push(k);save()}
const loggedToday=k=>lToday().includes(k);
function plan(){
 if(S.plan&&S.plan.date===ymd())return S.plan;
 const old=S.plan||{},P={date:ymd(),p:{}};
 let gi;
 if(old.g){const i=G.findIndex(g=>g.id===old.g);gi=S.gDone.includes(old.g)?G.findIndex(g=>!S.gDone.includes(g.id)):i}
 else if(S.gDate===ymd()&&S.gToday)gi=G.findIndex(g=>g.id===S.gToday);
 else gi=G.findIndex(g=>!S.gDone.includes(g.id));
 P.g=G[gi]?G[gi].id:null;
 const since=S.cLast?Math.round((new Date(ymd())-new Date(S.cLast))/DAY):99;
 if(old.c&&!S.cDone.includes(old.c))P.c=old.c;
 else if(since>=3){const ci=old.c?C.findIndex(c=>c.id===old.c)+1:C.findIndex(c=>!S.cDone.includes(c.id));P.c=C[ci]?C[ci].id:null}
 else P.c=null;
 S.plan=P;save();return P;
}
/* today's phrase lesson for a theme: moves on one lesson a day once the last one is done; if you already did it ahead, it's today's review */
function planP(t){
 const P=plan();if(P.p[t]!=null)return P.p[t];
 S.pPtr=S.pPtr||{};const n=pChunks(t).length;let i=S.pPtr[t];
 if(i==null){i=pChunks(t).findIndex((c,j)=>!pDone(t,j));if(i<0)i=0}
 else if(pDone(t,i)&&i+1<n)i++;
 P.p[t]=i;S.pPtr[t]=i;save();return i;
}
function grammarToday(){const id=plan().g;return id?G.find(g=>g.id===id):null}
const grammarDoneToday=()=>{const id=plan().g;return !!id&&loggedToday("g:"+id)};
const grammarIsReview=()=>{const id=plan().g;return !!id&&S.gDone.includes(id)&&!loggedToday("g:"+id)};
function cultureToday(){const id=plan().c;return id?C.find(c=>c.id===id):null}
function cultureDue(){const c=cultureToday();return c&&!loggedToday("c:"+c.id)?c:null}
let curLesson=null;
function startPhraseLesson(t,i){
 const ids=pChunks(t)[i];if(!ids)return;
 show("today");phase="session";curLesson="p:"+t+":"+i;
 const fresh=ids.filter(id=>!S.items[id]);
 if(fresh.length){Q=[];fresh.forEach(id=>Q.push({id,kind:"intro"}))}
 else Q=shuffle(ids.map(id=>({id,kind:"rev"})));
 qTotal=Q.length;next();
}
/* ---------- verb engine: builds every conjugation, table and quiz question ---------- */
const I_ROW={う:"い",く:"き",ぐ:"ぎ",す:"し",つ:"ち",ぬ:"に",ぶ:"び",む:"み",る:"り"};
const A_ROW={う:"わ",く:"か",ぐ:"が",す:"さ",つ:"た",ぬ:"な",ぶ:"ば",む:"ま",る:"ら"};
const TE={う:"って",つ:"って",る:"って",む:"んで",ぶ:"んで",ぬ:"んで",く:"いて",ぐ:"いで",す:"して"};
/* id, kanji, reading, kana before ending, ending, group (1 u-verb, 2 ru-verb, 3 irregular), meaning, object for sentences, special */
const V=[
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
const VB=Object.fromEntries(V.map(v=>[v.id,v]));
function vform(v,base){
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
const COLS={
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
const answer=(v,c)=>vform(v,c[1])+c[2];
const TECAT={tte:["う・つ・る → って","{買|か}う → {買|か}って · {待|ま}つ → {待|ま}って · {乗|の}る → {乗|の}って"],nde:["む・ぶ・ぬ → んで","{飲|の}む → {飲|の}んで · {遊|あそ}ぶ → {遊|あそ}んで"],ite:["く → いて","{書|か}く → {書|か}いて"],ide:["ぐ → いで","{泳|およ}ぐ → {泳|およ}いで"],shite:["す → して","{話|はな}す → {話|はな}して"],ru:["る-verbs (Group 2): drop る","{食|た}べる → {食|た}べて"],irr:["Irregular","する → して · {来|く}る → {来|き}て"],exc:["Exceptions","{行|い}く → {行|い}って, not {行|い}いて · {帰|かえ}る looks like a る-verb but is Group 1 → {帰|かえ}って"]};
const GCAT={g1:["Group 1 (u-verbs): change the last sound","ます/たい use the い-row: {飲|の}む → {飲|の}み · ない uses the あ-row: {飲|の}む → {飲|の}ま (う → わ: {買|か}わない)"],ru:["Group 2 (る-verbs): drop る","{食|た}べる → {食|た}べ · {見|み}る → {見|み}"],irr:["Irregular","する → し (but せず, せざる) · {来|く}る → {来|き}ます but {来|こ}ない"],exc:["Looks like Group 2, but isn't","{帰|かえ}る is Group 1: {帰|かえ}ります, {帰|かえ}らない"]};
const TEPICK={tte:["kau","matsu","noru"],nde:["nomu","asobu"],ite:["kaku","kiku"],ide:["oyogu"],shite:["hanasu"],ru:["taberu","miru"],irr:["suru","kuru"],exc:["iku","kaeru"]};
const GPICK={g1:["kau","nomu","kaku","hanasu","matsu"],ru:["taberu","miru"],irr:["suru","kuru"],exc:["kaeru"]};
const isTeBase=c=>c[1]==="te"||c[1]==="ta";
const usesTe=g=>COLS[g.id].some(isTeBase);
function vcat(v,te){if(v.g===3)return"irr";if(v.g===2)return"ru";if(te)return v.sp?"exc":{う:"tte",つ:"tte",る:"tte",む:"nde",ぶ:"nde",ぬ:"nde",く:"ite",ぐ:"ide",す:"shite"}[v.e];return v.sp==="kaeru"?"exc":"g1"}
function hintFor(v,c){const te=isTeBase(c),t=te?TECAT:GCAT,k=vcat(v,te);return t[k][0]+": "+t[k][1]}
function wrongs(v,c){
 const ok=norm(kana(answer(v,c))),fakes=[];
 if(v.g===3){const base={...v,id:"x",sp:"",k:v.k,r:v.id==="kuru"?"く":"",t:v.id==="suru"?"す":""};fakes.push({...base,g:1,e:"る"},{...base,g:2})}
 else{["う","む","く","ぐ","す"].forEach(e=>fakes.push({...v,id:"x",e,g:1,sp:""}));fakes.push({...v,id:"x",g:2,sp:""});if(v.g===2)fakes.push({...v,id:"x",g:1,e:"る"})}
 const out=[];for(const f of fakes){const a=answer(f,c),n=norm(kana(a));if(n!==ok&&!out.some(o=>norm(kana(o))===n))out.push(a)}
 return shuffle(out).slice(0,3);
}
function registerConj(id){
 if(ITEM[id])return;const m=/^c-([a-z]+)-([a-z]+)-(\d+)$/.exec(id);if(!m)return;
 const g=G.find(x=>x.id===m[1]),v=VB[m[2]],c=COLS[m[1]]&&COLS[m[1]][+m[3]];if(!g||!v||!c)return;
 ITEM[id]={id,tag:"grammar",lvl:0,jp:answer(v,c),en:vform(v,"dict")+" ("+v.en+") → "+c[0],cas:"",note:"Rule: "+hintFor(v,c),gp:plain(g.title),gid:g.id,conj:true};
}
Object.keys(S.items).forEach(registerConj);
/* ---------- JLPT-style mini mocks: original questions in the official question formats ---------- */
const JINS={
 read:["＿＿の ことばの 読み方として 最もよいものを えらんで ください。","How is the underlined word read?"],
 write:["＿＿の ことばを 漢字で 書くとき、最もよいものを えらんで ください。","Which kanji spelling is right?"],
 ctx:["（　）に 入れるのに 最もよいものを えらんで ください。","Choose the best word for the blank."],
 para:["＿＿の 文と だいたい 同じ 意味の 文を えらんで ください。","Choose the closest meaning."],
 gram:["（　）に 入れるのに 最もよいものを えらんで ください。","Choose the best grammar for the blank."],
 order:["★に 入る 最もよいものを えらんで ください。","Put the pieces in order. Which one goes in ★?"],
 passage:["つぎの 文章を 読んで、しつもんに 答えて ください。","Read the passage and answer."]
};
/* each: k type, s sentence ([[ ]] = underlined), o options, a correct index, ex explanation, p passage */
const J={
5:[
 {k:"read",s:"あしたは [[雨]]が ふります。",o:["あめ","ゆき","かぜ","くも"],a:0,ex:"雨 = あめ (rain)."},
 {k:"read",s:"この 本は [[三百円]]です。",o:["さんびゃくえん","さんひゃくえん","さんぴゃくえん","さんばくえん"],a:0,ex:"三百 is さんびゃく: 3 × 100 changes ひゃく to びゃく."},
 {k:"write",s:"まいにち [[がっこう]]に いきます。",o:["学校","字校","学交","学枚"],a:0,ex:"学校 (がっこう) = school."},
 {k:"ctx",s:"わたしは まいあさ コーヒーを（　）。",o:["のみます","たべます","ききます","よみます"],a:0,ex:"You drink (のみます) coffee."},
 {k:"gram",s:"きのう デパート（　）くつを かいました。",o:["で","に","を","が"],a:0,ex:"で marks where an action happens."},
 {k:"gram",s:"この りんごは（　）おいしいです。",o:["とても","あまり","ぜんぜん","もう"],a:0,ex:"あまり and ぜんぜん need a negative verb; とても fits a positive."},
 {k:"order",s:"つくえの ＿＿ ＿＿ ★ ＿＿ あります。",o:["ほん","うえ","が","に"],a:0,ex:"つくえの うえ に ほん が あります。(There's a book on the desk.)"},
 {k:"passage",p:"わたしは まいしゅう どようびに プールへ いきます。にちようびは うちで べんきょうします。",s:"この 人は にちようびに なにを しますか。",o:["うちで べんきょうします","プールへ いきます","かいものを します","えいがを みます"],a:0,ex:"にちようびは うちで べんきょうします。"}
],
4:[
 {k:"read",s:"駅まで [[歩いて]] 十分 かかります。",o:["あるいて","はしって","あいて","あゆいて"],a:0,ex:"歩く = あるく (walk)."},
 {k:"read",s:"来週 [[旅行]]に 行きます。",o:["りょこう","りょうこう","りよこう","りょっこう"],a:0,ex:"旅行 = りょこう (trip)."},
 {k:"write",s:"ホテルに [[にもつ]]を あずけました。",o:["荷物","何物","荷者","貨物"],a:0,ex:"荷物 = にもつ (luggage). 貨物 is かもつ (freight)."},
 {k:"ctx",s:"道が わからなかったので、交番で（　）。",o:["たずねました","こたえました","おしえました","わすれました"],a:0,ex:"たずねる = to ask (for directions)."},
 {k:"gram",s:"雨が（　）そうですね。かさを 持って いきましょう。",o:["ふり","ふる","ふって","ふった"],a:0,ex:"Looks like (そう) attaches to the ます-stem: 降りそう."},
 {k:"gram",s:"日本に 来てから、まだ すしを 食べた（　）が ありません。",o:["こと","もの","ところ","ため"],a:0,ex:"〜たことがない = have never done."},
 {k:"order",s:"この かばんは ＿＿ ＿＿ ★ ＿＿ です。",o:["もらった","母","に","もの"],a:0,ex:"この かばんは 母 に もらった もの です。(This bag is one I got from my mother.)"},
 {k:"passage",p:"〔店の 入り口の はり紙〕本日は 午後3時まで 営業します。明日は 休みです。",s:"この 店は 今日 何時まで 開いて いますか。",o:["午後3時まで","午後5時まで","明日の 朝まで","今日は 休み"],a:0,ex:"本日 (today) … 午後3時まで 営業します。"}
],
3:[
 {k:"read",s:"会議の 資料を [[準備]]して おきます。",o:["じゅんび","じゅんぴ","しゅんび","じゅうび"],a:0,ex:"準備 = じゅんび (preparation)."},
 {k:"read",s:"電車が 遅れた [[原因]]は 事故だった。",o:["げんいん","げいいん","げんにん","がんいん"],a:0,ex:"原因 = げんいん (cause)."},
 {k:"ctx",s:"彼は 約束の 時間に なっても、（　）来なかった。",o:["とうとう","ようやく","さっそく","すっかり"],a:0,ex:"とうとう〜なかった = in the end, never (came)."},
 {k:"para",s:"この 町は [[にぎやかだ]]。",o:["人が 多くて 活気が ある","静かで 落ち着いて いる","古い 建物が 多い","交通が 便利だ"],a:0,ex:"にぎやか = lively, bustling."},
 {k:"gram",s:"明日は 早く 起きなければ ならないので、今夜は 早く 寝る（　）。",o:["ことにする","ことになる","ようになる","ところだ"],a:0,ex:"ことにする = decide to do (your own choice)."},
 {k:"gram",s:"忙しい（　）、毎日 日本語を 勉強して いる。",o:["のに","ので","から","ために"],a:0,ex:"のに = even though."},
 {k:"order",s:"ダイエット中なので、甘い ものは ＿＿ ＿＿ ★ ＿＿ いる。",o:["ように","できるだけ","食べない","して"],a:0,ex:"甘い ものは できるだけ 食べない ように して いる。"},
 {k:"passage",p:"田中さんへ　明日の 会議は、会議室が 使えないため、3階の 小会議室に 変更に なりました。時間は 変わりません。資料は 各自 印刷して きて ください。山田",s:"田中さんは 明日、何を しなければ なりませんか。",o:["資料を 印刷して 持って いく","会議の 時間を 変える","会議室を 予約する","山田さんに 資料を 送る"],a:0,ex:"資料は 各自 印刷して きて ください。"}
],
2:[
 {k:"read",s:"この 地域は 人口が [[減少]]して いる。",o:["げんしょう","げんしょ","かんしょう","げんじょう"],a:0,ex:"減少 = げんしょう (decrease)."},
 {k:"read",s:"事故の [[影響]]で 電車が 遅れて いる。",o:["えいきょう","えいこう","けいきょう","えいきょ"],a:0,ex:"影響 = えいきょう (influence, effect)."},
 {k:"ctx",s:"新しい 制度が 導入されて、手続きが（　）簡単に なった。",o:["大幅に","大げさに","大ざっぱに","大胆に"],a:0,ex:"大幅に = greatly, substantially."},
 {k:"para",s:"彼の 説明は [[あいまいだった]]。",o:["はっきり しなかった","長すぎた","まちがって いた","わかりやすかった"],a:0,ex:"あいまい = vague, unclear."},
 {k:"gram",s:"この 店は 味（　）、値段も 手ごろなので 人気が ある。",o:["はもちろん","にかかわらず","に反して","どころか"],a:0,ex:"AはもちろんBも = not only A but also B."},
 {k:"gram",s:"あれだけ 練習したのだから、合格できない（　）。",o:["わけがない","わけではない","わけだ","わけにはいかない"],a:0,ex:"〜わけがない = there's no way that…"},
 {k:"order",s:"彼女は 忙しい ＿＿ ＿＿ ★ ＿＿ 手伝って くれた。",o:["引っ越し","にもかかわらず","私の","を"],a:0,ex:"忙しい にもかかわらず 私の 引っ越し を 手伝って くれた。"},
 {k:"passage",p:"在宅勤務が 広がり、通勤時間が なくなった ことを 喜ぶ 人は 多い。一方で、仕事と 私生活の 境目が あいまいに なり、かえって 長く 働いて しまう という 声も ある。",s:"筆者に よると、在宅勤務の 問題点は 何か。",o:["仕事と 生活の 区別が つきにくく なる こと","通勤に 時間が かかる こと","給料が 減る こと","同僚と 話せなく なる こと"],a:0,ex:"仕事と 私生活の 境目が あいまいに なり…長く 働いて しまう。"}
],
1:[
 {k:"read",s:"彼の 提案は [[斬新]]だった。",o:["ざんしん","せんしん","ざんじん","さんしん"],a:0,ex:"斬新 = ざんしん (novel, original)."},
 {k:"read",s:"両国の 関係は [[依然]]として 緊張して いる。",o:["いぜん","えぜん","いねん","いせん"],a:0,ex:"依然として = いぜんとして (still, as before)."},
 {k:"ctx",s:"長年の 努力が（　）、ついに 研究が 認められた。",o:["実を結び","手を焼き","目を通し","腕を磨き"],a:0,ex:"実を結ぶ = to bear fruit, pay off."},
 {k:"para",s:"その 件は [[一応]] 確認して おいた。",o:["ひとまず","念入りに","ようやく","改めて"],a:0,ex:"一応 ≈ ひとまず (for now, tentatively)."},
 {k:"gram",s:"上司に 頼まれた 以上、引き受け（　）。",o:["ざるを得ない","かねない","ずにはおかない","んばかりだ"],a:0,ex:"〜ざるを得ない = have no choice but to."},
 {k:"gram",s:"彼は 部屋に 入る（　）、窓を 開けた。",o:["なり","べく","ものの","とはいえ"],a:0,ex:"〜なり = the moment…"},
 {k:"order",s:"新製品の 開発 ＿＿ ＿＿ ★ ＿＿ 調査を 行った。",o:["市場","に","先立ち","の"],a:0,ex:"新製品の 開発 に 先立ち 市場 の 調査を 行った。(Before developing the product, we surveyed the market.)"},
 {k:"passage",p:"言葉は、使う 人が いて 初めて 生きる。辞書に 載って いる 意味は、いわば 言葉の 標本に すぎない。",s:"筆者は 辞書の 意味を どのように 考えて いるか。",o:["実際の 使用から 離れた、言葉の 一部の 姿に すぎない","言葉の 正しい 意味の すべてで ある","使う 人に よって 変えては いけない","標本として 最も 価値が ある"],a:0,ex:"辞書の 意味は 言葉の 標本に すぎない = just a specimen, not the living language."}
]};
const LVNAME={5:"Beginner",4:"Upper beginner",3:"Intermediate",2:"Upper intermediate",1:"Advanced"};
function registerJ(id){if(ITEM[id])return;const m=/^j-(\d)-(\d+)$/.exec(id);if(!m||!J[m[1]]||!J[m[1]][+m[2]])return;const q=J[m[1]][+m[2]];ITEM[id]={id,tag:"jlpt",lvl:0,jp:q.o[q.a],en:q.s.replace(/\[\[|\]\]/g,""),cas:"",note:q.ex,gp:"JLPT N"+m[1],mcq:{lv:+m[1],i:+m[2]}}}
Object.keys(S.items).forEach(registerJ);
const WB={"sumimasen":[["すみません","すみません","int"]],"daijoubu":[["大丈夫","だいじょうぶ","ana"]],"onegai":[["お願い","おねがい","vn"]],"arigatou":[["ありがとう","ありがとう","int"]],"doumo":[["どうも","どうも","adv"]],"mouikkai":[["もう","もう","adv"],["一回","いっかい","nc"],["お願い","おねがい","vn"]],"yukkuri":[["ゆっくり","ゆっくり","adv"],["話し","話す","はなす","v1"]],"sukoshi":[["日本語","にほんご","n"],["少し","すこし","adv"]],"tte":[["何","なん","pron"]],"nantte":[["日本語","にほんご","n"],["何","なん","pron"],["言い","言う","いう","v1"]],"wakarimashita":[["分かり","分かる","わかる","v1"]],"wakaranai":[["ちょっと","ちょっと","adv"],["分から","分かる","わかる","v1"]],"chotto":[["ちょっと","ちょっと","adv"]],"ryoukai":[["了解","りょうかい","n"]],"fukuro":[["袋","ふくろ","n"],["お願い","おねがい","vn"]],"fukuroiran":[["袋","ふくろ","n"],["大丈夫","だいじょうぶ","ana"]],"atatame":[["温め","温める","あたためる","v2"]],"pointcard":[["ポイント","ぽいんと","n"],["カード","かーど","n"],["持ち","持つ","もつ","v1"]],"card":[["カード","かーど","n"],["払え","払う","はらう","v1"]],"ic":[["交通系IC","こうつうけいアイシー","n"]],"ijou":[["以上","いじょう","n"],["よろしい","よろしい","ai"]],"receipt":[["レシート","れしーと","n"],["大丈夫","だいじょうぶ","ana"]],"ikura":[["これ","これ","pron"],["いくら","いくら","n"]],"shichaku":[["試着","しちゃく","vn"]],"hokanoiro":[["他","ほか","n"],["色","いろ","n"],["あり","ある","ある","v1"]],"menzei":[["免税","めんぜい","n"],["でき","できる","できる","v2"]],"miteru":[["見","見る","みる","v2"]],"nanmei":[["何名様","なんめいさま","n"]],"futari":[["二人","ふたり","nc"]],"tennai":[["店内","てんない","n"],["召し上がり","召し上がる","めしあがる","v1"]],"mochikaeri":[["持ち帰り","もちかえり","n"]],"korenishimasu":[["これ","これ","pron"],["し","する","する","vs"]],"osusume":[["おすすめ","おすすめ","n"],["何","なん","pron"]],"okaikei":[["会計","かいけい","n"],["お願い","おねがい","vn"]],"betsubetsu":[["別々","べつべつ","n"],["お願い","おねがい","vn"]],"eigomenu":[["英語","えいご","n"],["メニュー","めにゅー","n"],["あり","ある","ある","v1"]],"karai":[["辛い","からい","ai"],["苦手","にがて","ana"]],"oishii":[["美味しい","おいしい","ai"]],"itadakimasu":[["いただき","いただく","いただく","v1"]],"gochisou":[["ごちそうさま","ごちそうさま","int"]],"omizu":[["すみません","すみません","int"],["水","みず","n"],["お願い","おねがい","vn"]],"oomori":[["大盛","大盛り","おおもり","n"]],"yoyakunai":[["予約","よやく","vn"]],"aitemasu":[["ここ","ここ","pron"],["空い","空く","あく","v1"]],"eki":[["駅","えき","n"],["どこ","どこ","pron"]],"ikitai":[["行き","行く","いく","v1"]],"tomarimasu":[["この","この","pre"],["電車","でんしゃ","n"],["渋谷","しぶや","n"],["止まり","止まる","とまる","v1"]],"nanbansen":[["何番線","なんばんせん","nc"]],"norikae":[["乗り換え","のりかえ","n"],["どこ","どこ","pron"]],"tsugiwa":[["次","つぎ","n"],["新宿","しんじゅく","n"]],"doa":[["ドア","どあ","n"],["閉まり","閉まる","しまる","v1"]],"aruite":[["歩い","歩く","あるく","v1"],["何分","なんぷん","nc"]],"chikai":[["ここ","ここ","pron"],["近い","ちかい","ai"]],"mayotta":[["道","みち","n"],["迷っ","迷う","まよう","v1"]],"checkin":[["チェックイン","ちぇっくいん","n"],["お願い","おねがい","vn"]],"yoyakushita":[["予約","よやく","vn"]],"nimotsu":[["荷物","にもつ","n"],["預かっ","預かる","あずかる","v1"]],"wifi":[["パスワード","ぱすわーど","n"],["何","なん","pron"]],"choushoku":[["朝食","ちょうしょく","n"],["何時","なんじ","nc"]],"toire":[["トイレ","といれ","n"],["どこ","どこ","pron"]],"shashin":[["写真","しゃしん","n"],["撮っ","撮る","とる","v1"]],"totte":[["写真","しゃしん","n"],["撮っ","撮る","とる","v1"]],"dokokara":[["どちら","どちら","pron"],["来","来る","くる","vk"]],"ryokoude":[["旅行","りょこう","n"],["来","来る","くる","vk"]],"nankaime":[["日本","にほん","n"],["何回","なんかい","nc"]],"yasumi":[["休み","やすみ","n"],["何","なに","pron"],["し","する","する","vs"]],"shigoto":[["仕事","しごと","n"],["何","なに","pron"],["さ","する","する","vs"]],"yoroshiku":[["よろしく","よろしく","adv"],["お願い","おねがい","vn"]],"otsukare":[["お疲れ様","おつかれさま","int"]],"hisashiburi":[["久しぶり","ひさしぶり","n"]],"jaamata":[["じゃあ","じゃあ","conj"],["また","また","adv"]],"kiwotsukete":[["気をつけ","気をつける","きをつける","v2"]],"kanpai":[["乾杯","かんぱい","n"]],"ojama":[["邪魔","じゃま","vn"]],"shitsurei":[["失礼","しつれい","vn"]],"issho":[["一緒","いっしょ","n"],["行き","行く","いく","v1"]],"tanoshimi":[["楽しみ","たのしみ","n"]],"sounandesu":[["そう","そう","adv"]],"naruhodo":[["なるほど","なるほど","int"]],"tashikani":[["たしかに","たしかに","adv"]],"sugoi":[["すごい","すごい","ai"]],"yabai":[["やばい","やばい","ai"]],"maji":[["本当","ほんとう","n"]],"uso":[["うそ","うそ","n"]],"yokatta":[["よかっ","よい","よい","ai"]],"shouganai":[["仕方ない","しかたない","ai"]],"taihen":[["大変","たいへん","ana"]],"iidesune":[["いい","いい","ai"]],"tsukareta":[["疲れ","疲れる","つかれる","v2"]],"onaka":[["お腹","おなか","n"],["すき","すく","すく","v1"]],"nande":[["どうして","どうして","adv"]],"matte":[["ちょっと","ちょっと","adv"],["待っ","待つ","まつ","v1"]],"ikou":[["行き","行く","いく","v1"]],"ganbatte":[["頑張っ","頑張る","がんばる","v1"]],"muri":[["無理","むり","ana"],["し","する","する","vs"]],"zenzen":[["全然","ぜんぜん","adv"],["大丈夫","だいじょうぶ","ana"]],"shiranakatta":[["知り","知る","しる","v1"]],"imiwakan":[["意味","いみ","n"],["分かり","分かる","わかる","v1"]],"shinjirarenai":[["信じ","信じる","しんじる","v2"]],"natsukashii":[["懐かしい","なつかしい","ai"]],"mottainai":[["もったいない","もったいない","ai"]],"tasukete":[["助け","助ける","たすける","v2"]],"saifu":[["財布","さいふ","n"],["なくし","なくす","なくす","v1"]],"guai":[["具合","ぐあい","n"],["悪い","わるい","ai"]],"byouin":[["病院","びょういん","n"],["どこ","どこ","pron"]],"daijoubuka":[["大丈夫","だいじょうぶ","ana"]],"r-deguchi":[["出口","でぐち","n"]],"r-iriguchi":[["入口","いりぐち","n"]],"r-kaisatsu":[["改札","かいさつ","n"]],"r-kitaguchi":[["北口","きたぐち","n"]],"r-norikae":[["乗換","のりかえ","n"]],"r-seisan":[["精算機","せいさんき","n"]],"r-josei":[["女性","じょせい","n"],["専用車","せんようしゃ","n"]],"r-eigyou":[["営業中","えいぎょうちゅう","n"]],"r-junbi":[["準備中","じゅんびちゅう","n"]],"r-genkin":[["現金","げんきん","n"]],"r-zeikomi":[["税込","ぜいこみ","n"]],"r-hangaku":[["半額","はんがく","n"]],"r-muryou":[["無料","むりょう","n"]],"r-kinen":[["禁煙","きんえん","n"]],"r-osu":[["押す","おす","v1"]],"r-shiyou":[["使用中","しようちゅう","n"]],"r-manshitsu":[["満室","まんしつ","n"]],"r-hijou":[["非常口","ひじょうぐち","n"]],"hashi":[["箸","はし","n"],["付け","付ける","つける","v2"],["し","する","する","vs"]],"spoon":[["スプーン","すぷーん","n"],["お願い","おねがい","vn"]],"wakeru":[["袋","ふくろ","n"],["分け","分ける","わける","v2"],["し","する","する","vs"]],"toirekari":[["トイレ","といれ","n"],["借り","借りる","かりる","v2"],["し","する","する","vs"]],"chuumon":[["注文","ちゅうもん","n"],["いい","いい","ai"]],"korenani":[["これ","これ","pron"],["何","なん","pron"]],"allergy":[["卵","たまご","n"],["アレルギー","あれるぎー","n"],["あり","ある","ある","v1"]],"shokken":[["食券","しょっけん","n"],["どこ","どこ","pron"],["買い","買う","かう","v1"]],"coffee":[["ホット","ほっと","n"],["コーヒー","こーひー","n"],["ひとつ","ひとつ","n"],["お願い","おねがい","vn"]],"size":[["サイズ","さいず","n"],["どう","どう","adv"],["なさい","なさる","なさる","v1"]],"namabeer":[["生","なま","n"],["二つ","ふたつ","num"],["お願いします","おねがいします","vn"]],"toriaezu":[["とりあえず","とりあえず","adv"],["ビール","びーる","n"]],"otooshi":[["お通し","おとおし","n"]],"lastorder":[["ラストオーダー","らすとおーだー","n"]],"okawari":[["かわり","かわり","n"],["お願い","おねがい","vn"]],"massugu":[["まっすぐ","まっすぐ","adv"],["行っ","行く","いく","v1"]],"migi":[["右","みぎ","n"],["曲がっ","曲がる","まがる","v1"]],"shingou":[["信号","しんごう","n"],["渡っ","渡る","わたる","v1"]],"chizu":[["地図","ちず","n"],["教え","教える","おしえる","v2"]],"chikakuni":[["この","この","pre"],["近く","ちかく","n"],["コンビニ","こんびに","n"],["あり","ある","ある","v1"]],"kippu":[["切符","きっぷ","n"],["どこ","どこ","pron"],["買え","買う","かう","v1"]],"tsuginodensha":[["次","つぎ","n"],["電車","でんしゃ","n"],["何時","なんじ","nc"]],"shuuden":[["終電","しゅうでん","n"],["何時","なんじ","nc"]],"yoyakushitai":[["予約","よやく","vn"]],"konya":[["今夜","こんや","n"],["七時","しちじ","nc"],["二人","ふたり","nc"],["お願い","おねがい","vn"]],"nanjinara":[["何時","なんじ","nc"],["空い","空く","あく","v1"]],"onamae":[["名前","なまえ","n"],["お願い","おねがい","vn"]],"henkou":[["予約","よやく","n"],["変更","へんこう","vn"]],"cancel":[["予約","よやく","n"],["キャンセル","きゃんせる","vn"]],"checkout":[["チェックアウト","ちぇっくあうと","vn"],["何時","なんじ","nc"]],"towel":[["タオル","たおる","n"],["もう","もう","adv"],["一枚","いちまい","nc"],["もらえ","もらう","もらう","v1"]],"aircon":[["エアコン","えあこん","n"],["動か","動く","うごく","v1"]],"msize":[["サイズ","さいず","n"],["あり","ある","ある","v1"]],"korekudasai":[["これ","これ","pron"],["ください","くださる","くださる","v1"]],"tsutsunde":[["プレゼント","ぷれぜんと","n"],["包ん","包む","つつむ","v1"]],"otona":[["大人","おとな","n"],["二枚","にまい","nc"],["お願い","おねがい","vn"]],"nyuujou":[["入場料","にゅうじょうりょう","n"],["いくら","いくら","n"]],"nanjimade":[["何時","なんじ","n"],["開い","開く","ひらく","v1"]],"kutsu":[["ここ","ここ","pron"],["靴","くつ","n"],["脱ぎ","脱ぐ","ぬぐ","v1"]],"goshuin":[["御朱印","ごしゅいん","n"],["お願い","おねがい","vn"]],"tattoo":[["タトゥー","たとぅー","n"],["大丈夫","だいじょうぶ","ana"]],"locker":[["コインロッカー","こいんろっかー","n"],["あり","ある","ある","v1"]],"r-satsuei":[["撮影","さつえい","n"],["禁止","きんし","n"]],"air_passport":[["パスポート","ぱすぽーと","n"],["見せ","見せる","みせる","v2"]],"air_purpose":[["滞在","たいざい","n"],["目的","もくてき","n"],["何","なん","pron"]],"air_kanko":[["観光","かんこう","n"]],"air_howlong":[["一週間","いっしゅうかん","nc"]],"air_claim":[["手荷物","てにもつ","n"],["受取所","うけとりじょ","n"],["どこ","どこ","pron"]],"air_nobag":[["荷物","にもつ","n"],["出","出る","でる","v2"]],"air_declare":[["申告","しんこく","vn"],["あり","ある","ある","v1"]],"air_sim":[["SIMカード","しむかーど","n"],["どこ","どこ","pron"],["買え","買う","かう","v1"]],"air_exchange":[["両替","りょうがえ","n"],["どこ","どこ","pron"],["でき","できる","できる","v2"]],"air_bus":[["リムジン","りむじん","n"],["バス","ばす","n"],["乗り場","のりば","n"],["どこ","どこ","pron"]],"air_window":[["窓側","まどがわ","n"],["席","せき","n"],["お願い","おねがい","vn"]],"air_fare":[["ここ","ここ","pron"],["東京駅","とうきょうえき","n"],["いくら","いくら","n"]],"sk_reserved":[["指定席","していせき","n"],["一枚","いちまい","nc"],["お願い","おねがい","vn"]],"sk_jiyu":[["自由席","じゆうせき","n"],["何号車","なんごうしゃ","nc"]],"sk_next":[["次","つぎ","n"],["新幹線","しんかんせん","n"],["何時","なんじ","nc"]],"sk_kyoto":[["京都","きょうと","n"],["何分","なんぷん","nc"],["かかり","かかる","かかる","v1"]],"sk_together":[["二人","ふたり","nc"],["並ん","並ぶ","ならぶ","v1"],["座れ","座る","すわる","v1"]],"sk_myseat":[["すみません","すみません","int"],["そこ","そこ","pron"],["私","わたし","pron"],["席","せき","n"],["思う","おもう","v1"]],"sk_missed":[["乗り遅れ","乗り遅れる","のりおくれる","v2"]],"sk_luggage":[["大きい","おおきい","ai"],["荷物","にもつ","n"],["置く","おく","v1"],["場所","ばしょ","n"],["あり","ある","ある","v1"]],"sk_charge":[["ICカード","あいしーかーど","n"],["チャージ","ちゃーじ","vn"]],"sk_bento":[["駅弁","えきべん","n"],["どこ","どこ","pron"],["売っ","売る","うる","v1"]],"sk_depart":[["まもなく","まもなく","adv"],["発車","はっしゃ","vn"]],"sk_forget":[["忘れ物","わすれもの","n"],["ない","ない","ai"],["注意","ちゅうい","n"]],"ry_room":[["部屋","へや","n"],["案内","あんない","vn"]],"ry_relax":[["ゆっくり","ゆっくり","adv"],["どうぞ","どうぞ","int"]],"ry_dinner":[["夕食","ゆうしょく","n"],["何時","なんじ","nc"]],"ry_choose":[["夕食","ゆうしょく","n"],["六時","ろくじ","nc"],["七時","しちじ","nc"],["どちら","どちら","pron"],["よろしい","よろしい","ai"]],"ry_futon":[["布団","ふとん","n"],["何時","なんじ","nc"],["敷い","敷く","しく","v1"]],"ry_yukata":[["浴衣","ゆかた","n"],["着方","きかた","n"],["教え","教える","おしえる","v2"]],"ry_bath":[["風呂","ふろ","n"],["何時","なんじ","nc"],["入れ","入る","はいる","v1"]],"ry_private":[["貸切風呂","かしきりぶろ","n"],["あり","ある","ある","v1"]],"ry_men":[["男湯","おとこゆ","n"],["どちら","どちら","pron"]],"ry_wash":[["体","からだ","n"],["洗っ","洗う","あらう","v1"],["入っ","入る","はいる","v1"]],"ry_towel":[["タオル","たおる","n"],["お湯","おゆ","n"],["入れ","入れる","いれる","v2"]],"ry_hall":[["朝食","ちょうしょく","n"],["大広間","おおひろま","n"],["用意","ようい","vn"]],"ph_pharmacy":[["近く","ちかく","n"],["薬局","やっきょく","n"],["あり","ある","ある","v1"]],"ph_cold":[["風邪薬","かぜぐすり","n"],["あり","ある","ある","v1"]],"ph_head":[["頭","あたま","n"],["痛い","いたい","ai"]],"ph_fever":[["熱","ねつ","n"],["あり","ある","ある","v1"]],"ph_stomach":[["昨日","きのう","n"],["お腹","おなか","n"],["調子","ちょうし","n"],["悪い","わるい","ai"]],"ph_medallergy":[["薬","くすり","n"],["アレルギー","あれるぎー","n"],["あり","ある","ある","v1"]],"ph_howtake":[["一日","いちにち","nc"],["三回","さんかい","nc"],["食後","しょくご","n"],["飲ん","飲む","のむ","v1"]],"ph_drowsy":[["これ","これ","pron"],["眠く","眠い","ねむい","ai"],["なり","なる","なる","v1"]],"ph_doctor":[["英語","えいご","n"],["話せる","話す","はなす","v1"],["医者","いしゃ","n"],["い","いる","いる","v2"]],"ph_ambulance":[["救急車","きゅうきゅうしゃ","n"],["呼ん","呼ぶ","よぶ","v1"]],"ph_hurt":[["足","あし","n"],["けが","けが","vn"]],"ph_insurance":[["旅行","りょこう","n"],["保険","ほけん","n"],["入っ","入る","はいる","v1"]],"lp_phone":[["スマホ","すまほ","n"],["なくし","なくす","なくす","v1"]],"lp_left":[["電車","でんしゃ","n"],["忘れ物","わすれもの","n"],["し","する","する","vs"]],"lp_center":[["忘れ物","わすれもの","n"],["センター","せんたー","n"],["どこ","どこ","pron"]],"lp_koban":[["交番","こうばん","n"],["どこ","どこ","pron"]],"lp_wrong":[["電車","でんしゃ","n"],["間違え","間違える","まちがえる","v2"]],"lp_lasttrain":[["終電","しゅうでん","n"],["逃し","逃す","のがす","v1"]],"lp_battery":[["スマホ","すまほ","n"],["充電","じゅうでん","n"],["切れ","切れる","きれる","v2"]],"lp_charge":[["充電","じゅうでん","n"],["できる","できる","v2"],["あり","ある","ある","v1"]],"lp_whereami":[["ここ","ここ","pron"],["どこ","どこ","pron"]],"lp_write":[["紙","かみ","n"],["書い","書く","かく","v1"]],"lp_stolen":[["財布","さいふ","n"],["盗ま","盗む","ぬすむ","v1"]],"lp_embassy":[["大使館","たいしかん","n"],["連絡","れんらく","vn"]],"tx_driver":[["どちら","どちら","pron"]],"tx_here":[["ここ","ここ","pron"],["お願い","おねがい","vn"]],"tx_station":[["東京駅","とうきょうえき","n"],["お願い","おねがい","vn"]],"tx_fine":[["ここ","ここ","pron"],["大丈夫","だいじょうぶ","ana"]],"tx_stop":[["そこ","そこ","pron"],["止め","止める","とめる","v2"]],"tx_howlong":[["どの","どの","pre"],["かかり","かかる","かかる","v1"]],"tx_trunk":[["トランク","とらんく","n"],["開け","開ける","あける","v2"]],"tx_hurry":[["急い","急ぐ","いそぐ","v1"]],"tx_receipt":[["領収書","りょうしゅうしょ","n"],["ください","くださる","くださる","v1"]],"tx_stand":[["タクシー","たくしー","n"],["乗り場","のりば","n"],["どこ","どこ","pron"]],"tx_call":[["タクシー","たくしー","n"],["呼ん","呼ぶ","よぶ","v1"]],"tx_highway":[["高速","こうそく","n"],["使っ","使う","つかう","v1"]],"lc_shop":[["この","この","pre"],["辺","へん","n"],["おすすめ","おすすめ","n"],["店","みせ","n"],["あり","ある","ある","v1"]],"lc_famous":[["この","この","pre"],["辺","へん","n"],["何","なに","pron"],["有名","ゆうめい","ana"]],"lc_meibutsu":[["ここ","ここ","pron"],["名物","めいぶつ","n"],["何","なん","pron"]],"lc_locals":[["地元","じもと","n"],["人","ひと","n"],["よく","よく","adv"],["行く","いく","v1"],["店","みせ","n"],["あり","ある","ある","v1"]],"lc_cheap":[["安く","安い","やすい","ai"],["美味しい","おいしい","ai"],["あり","ある","ある","v1"]],"lc_walk":[["歩い","歩く","あるく","v1"],["行け","行く","いく","v1"]],"lc_crowded":[["週末","しゅうまつ","n"],["混ん","混む","こむ","v1"]],"lc_when":[["何時","なんじ","nc"],["行く","いく","v1"],["いい","いい","ai"]],"lc_photo":[["写真","しゃしん","n"],["撮る","とる","v1"],["どこ","どこ","pron"],["いい","いい","ai"]],"lc_hidden":[["観光客","かんこうきゃく","n"],["あまり","あまり","adv"],["行か","行く","いく","v1"],["場所","ばしょ","n"],["あり","ある","ある","v1"]],"lc_try":[["へえ","へえ","int"],["行っ","行く","いく","v1"]],"lc_thanks":[["教え","教える","おしえる","v2"],["ありがとう","ありがとう","int"]],"fd_nomeat":[["肉","にく","n"],["魚","さかな","n"],["食べ","食べる","たべる","v2"]],"fd_dashi":[["出汁","だし","n"],["魚","さかな","n"],["入っ","入る","はいる","v1"]],"fd_pork":[["豚肉","ぶたにく","n"],["入っ","入る","はいる","v1"]],"fd_nuki":[["ネギ","ねぎ","n"],["抜き","ぬき","n"],["お願い","おねがい","vn"]],"fd_counter":[["カウンター","かうんたー","n"],["席","せき","n"],["大丈夫","だいじょうぶ","ana"]],"fd_machine":[["食券機","しょっけんき","n"],["使い方","つかいかた","n"],["教え","教える","おしえる","v2"]],"fd_spice":[["辛さ","からさ","n"],["選べ","選ぶ","えらぶ","v1"]],"fd_wait":[["どの","どの","pre"],["待ち","待つ","まつ","v1"]],"fd_list":[["こちら","こちら","pron"],["名前","なまえ","n"],["書い","書く","かく","v1"],["待ち","待つ","まつ","v1"]],"fd_what":[["これ","これ","pron"],["何","なん","pron"],["料理","りょうり","n"]],"fd_raw":[["これ","これ","pron"],["生","なま","n"]],"fd_same":[["同じ","おなじ","pre"],["お願いします","おねがいします","vn"]],"wx_hot":[["今日","きょう","n"],["暑い","あつい","ai"]],"wx_cold":[["寒く","寒い","さむい","ai"],["なり","なる","なる","v1"]],"wx_nice":[["いい","いい","ai"],["天気","てんき","n"]],"wx_agree":[["そうですね","そうですね","int"],["本当に","ほんとうに","adv"]],"wx_humid":[["蒸し暑い","むしあつい","ai"]],"wx_rain":[["よく","よく","adv"],["降り","降る","ふる","v1"]],"wx_tsuyu":[["もうすぐ","もうすぐ","adv"],["梅雨","つゆ","n"]],"wx_sakura":[["桜","さくら","n"],["もう","もう","adv"],["咲い","咲く","さく","v1"]],"wx_hanami":[["花見","はなみ","n"],["行き","行く","いく","v1"]],"wx_koyo":[["紅葉","こうよう","n"],["きれい","きれい","ana"],["季節","きせつ","n"]],"wx_shiki":[["日本","にほん","n"],["季節","きせつ","n"],["はっきり","はっきり","adv"],["し","する","する","vs"]],"wx_care":[["暑い","あつい","ai"],["気","き","n"],["つけ","つける","つける","v2"]],"fq_jouzu":[["日本語","にほんご","n"],["上手","じょうず","ana"]],"fq_madamada":[["いえいえ","いえいえ","int"],["まだまだ","まだまだ","adv"]],"fq_country":[["どこ","どこ","pron"],["国","くに","n"],["来","来る","くる","vk"]],"fq_from":[["アメリカ","あめりか","n"],["来","来る","くる","vk"]],"fq_studylong":[["日本語","にほんご","n"],["どの","どの","pre"],["勉強","べんきょう","vn"]],"fq_highschool":[["高校","こうこう","n"],["四年間","よねんかん","nc"],["勉強","べんきょう","vn"]],"fq_forgot":[["でも","でも","conj"],["だいぶ","だいぶ","adv"],["忘れ","忘れる","わすれる","v2"]],"fq_natto":[["納豆","なっとう","n"],["食べ","食べる","たべる","v2"]],"fq_why":[["どうして","どうして","adv"],["日本","にほん","n"],["興味","きょうみ","n"],["持っ","持つ","もつ","v1"]],"fq_like":[["日本","にほん","n"],["どこ","どこ","pron"],["好き","すき","ana"]],"fq_answer":[["ご飯","ごはん","n"],["美味しく","美味しい","おいしい","ai"],["人","ひと","n"],["優しい","やさしい","ai"]],"fq_kuchi":[["日本","にほん","n"],["食べ物","たべもの","n"],["口","くち","n"],["合い","合う","あう","v1"]],"iz_seat":[["隣","となり","n"],["いい","いい","ai"]],"iz_often":[["よく","よく","adv"],["来る","くる","vk"]],"iz_drinking":[["何","なに","pron"],["飲ん","飲む","のむ","v1"]],"iz_live":[["この","この","pre"],["辺","へん","n"],["住ん","住む","すむ","v1"]],"iz_sake":[["日本酒","にほんしゅ","n"],["おすすめ","おすすめ","n"],["あり","ある","ある","v1"]],"iz_karakuchi":[["辛口","からくち","n"],["甘口","あまくち","n"],["どちら","どちら","pron"],["好き","すき","ana"]],"iz_master":[["マスター","ますたー","n"],["これ","これ","pron"],["美味しい","おいしい","ai"]],"iz_pour":[["注ぎ","注ぐ","つぐ","v1"]],"iz_strong":[["酒","さけ","n"],["強い","つよい","ai"]],"iz_weak":[["酒","さけ","n"],["あまり","あまり","adv"],["強く","強い","つよい","ai"]],"iz_another":[["もう","もう","adv"],["一杯","いっぱい","nc"],["いかが","いかが","adv"]],"iz_toast":[["出会い","であい","n"],["乾杯","かんぱい","n"]],"hb_hobby":[["趣味","しゅみ","n"],["何","なん","pron"]],"hb_mine":[["趣味","しゅみ","n"],["料理","りょうり","n"],["旅行","りょこう","n"]],"hb_anime":[["アニメ","あにめ","n"],["見","見る","みる","v2"]],"hb_fav":[["好き","すき","ana"],["アニメ","あにめ","n"],["何","なん","pron"]],"hb_drama":[["おすすめ","おすすめ","n"],["ドラマ","どらま","n"],["あり","ある","ある","v1"]],"hb_music":[["どんな","どんな","pre"],["音楽","おんがく","n"],["聴き","聴く","きく","v1"]],"hb_mywork":[["IT関係","あいてぃーかんけい","n"],["仕事","しごと","n"],["し","する","する","vs"]],"hb_busy":[["仕事","しごと","n"],["忙しい","いそがしい","ai"]],"hb_next":[["次","つぎ","n"],["どこ","どこ","pron"],["行く","いく","v1"],["予定","よてい","n"]],"hb_been":[["北海道","ほっかいどう","n"],["行っ","行く","いく","v1"],["あり","ある","ある","v1"]],"hb_metoo":[["私","わたし","pron"],["好き","すき","ana"]],"hb_know":[["あ","あ","int"],["知っ","知る","しる","v1"]],"az_soudesune":[["そうですね","そうですね","int"]],"az_hee":[["へえ","へえ","int"]],"az_desuyone":[["ですよね","ですよね","int"]],"az_unun":[["うん","うん","int"]],"az_hai":[["はい","はい","int"]],"az_wakaru":[["わかり","わかる","わかる","v1"]],"az_sorede":[["それで","それで","conj"]],"az_iinaa":[["いい","いい","ai"]],"az_sasuga":[["さすが","さすが","adv"]],"az_omoshiroi":[["面白い","おもしろい","ai"]],"az_zannen":[["それ","それ","pron"],["残念","ざんねん","ana"]],"az_maa":[["まあ","まあ","adv"],["そうですね","そうですね","int"]],"ed_fun":[["今日","きょう","n"],["楽しかっ","楽しい","たのしい","ai"]],"ed_talk":[["お話","おはなし","n"],["でき","できる","できる","v2"]],"ed_line":[["交換","こうかん","vn"]],"ed_insta":[["インスタ","いんすた","n"],["やっ","やる","やる","v1"]],"ed_meet":[["また","また","adv"],["会い","会う","あう","v1"]],"ed_enjoy":[["旅行","りょこう","n"],["楽しん","楽しむ","たのしむ","v1"]],"ed_thanks":[["いろいろ","いろいろ","adv"],["ありがとう","ありがとう","int"]],"ed_go":[["そろそろ","そろそろ","adv"],["行き","行く","いく","v1"]],"ed_contact":[["また","また","adv"],["連絡","れんらく","vn"]],"ed_visit":[["今度","こんど","n"],["うち","うち","n"],["国","くに","n"],["来","来る","くる","vk"]],"ed_osaki":[["お先に","おさきに","adv"],["失礼","しつれい","vn"]],"ed_genki":[["元気","げんき","ana"]],"hd_today":[["今日","きょう","n"],["どう","どう","adv"],["し","する","する","vs"]],"hd_trim":[["少し","すこし","adv"],["切っ","切る","きる","v1"]],"hd_short":[["短め","みじかめ","n"],["お願い","おねがい","vn"]],"hd_itchy":[["かゆい","かゆい","ai"],["あり","ある","ある","v1"]],"hd_temp":[["お湯","おゆ","n"],["温度","おんど","n"],["大丈夫","だいじょうぶ","ana"]],"hd_dayoff":[["今日","きょう","n"],["休み","やすみ","n"]],"tc_kanko":[["観光","かんこう","n"]],"tc_traffic":[["今日","きょう","n"],["混ん","混む","こむ","v1"]],"tc_until":[["日本","にほん","n"],["いつ","いつ","pron"],["いる","いる","v2"]],"tc_monday":[["来週","らいしゅう","n"],["月曜日","げつようび","n"]],"tc_reco":[["運転手","うんてんしゅ","n"],["おすすめ","おすすめ","n"],["店","みせ","n"],["あり","ある","ある","v1"]],"tc_first":[["京都","きょうと","n"],["初めて","はじめて","adv"]],"fm_live":[["どちら","どちら","pron"],["住ん","住む","すむ","v1"]],"fm_ny":[["ニューヨーク","にゅーよーく","n"],["住ん","住む","すむ","v1"]],"fm_family":[["家族","かぞく","n"],["何人","なんにん","nc"]],"fm_siblings":[["兄弟","きょうだい","n"],["い","いる","いる","v2"]],"fm_sister":[["姉","あね","n"],["一人","ひとり","nc"],["い","いる","いる","v2"]],"fm_married":[["結婚","けっこん","vn"]],"fm_pets":[["ペット","ぺっと","n"],["飼っ","飼う","かう","v1"]],"fm_dog":[["犬","いぬ","n"],["飼っ","飼う","かう","v1"]],"fm_photo":[["写真","しゃしん","n"],["見","見る","みる","v2"]],"fm_alone":[["一人暮らし","ひとりぐらし","n"]],"fm_parents":[["両親","りょうしん","n"],["住ん","住む","すむ","v1"]],"fm_shusshin":[["出身","しゅっしん","n"],["どちら","どちら","pron"]],"cf_iced":[["アイス","あいす","n"],["コーヒー","こーひー","n"],["お願い","おねがい","vn"]],"cf_oat":[["カフェラテ","かふぇらて","n"],["オーツミルク","おーつみるく","n"],["変更","へんこう","n"],["でき","できる","できる","v2"]],"cf_ice":[["氷","こおり","n"],["少なめ","すくなめ","n"],["お願い","おねがい","vn"]],"cf_decaf":[["デカフェ","でかふぇ","n"],["あり","ある","ある","v1"]],"cf_mobile":[["モバイル","もばいる","n"],["オーダー","おーだー","n"],["受け取り","うけとり","n"],["どこ","どこ","pron"]],"cf_name":[["名前","なまえ","n"],["伺い","伺う","うかがう","v1"],["よろしい","よろしい","ai"]],"cf_morning":[["モーニング","もーにんぐ","n"],["セット","せっと","n"],["あり","ある","ある","v1"]],"cf_blend":[["ブレンド","ぶれんど","n"],["ひとつ","ひとつ","n"],["お願い","おねがい","vn"]],"cf_siphon":[["サイフォン","さいふぉん","n"],["淹れ","淹れる","いれる","v2"]],"cf_nonsmoking":[["禁煙席","きんえんせき","n"],["あり","ある","ある","v1"]],"cf_cake":[["ケーキ","けーき","n"],["セット","せっと","n"],["でき","できる","できる","v2"]],"cf_atmos":[["雰囲気","ふんいき","n"],["いい","いい","ai"],["店","みせ","n"]],"cf_wifi":[["Wi-Fi","わいふぁい","n"],["使え","使う","つかう","v1"]],"cf_outlet":[["コンセント","こんせんと","n"],["ある","ある","v1"],["席","せき","n"]],"cf_awhile":[["しばらく","しばらく","adv"],["座っ","座る","すわる","v1"]],"cf_limit":[["時間制限","じかんせいげん","n"],["あり","ある","ある","v1"]],"cf_laptop":[["パソコン","ぱそこん","n"],["使っ","使う","つかう","v1"]],"cf_orderfirst":[["先","さき","n"],["注文","ちゅうもん","vn"],["伺い","伺う","うかがう","v1"]],"cf_side":[["横","よこ","n"],["待ち","待つ","まつ","v1"]],"cf_ready":[["待たせ","待たせる","またせる","v2"],["カフェラテ","かふぇらて","n"],["お客様","おきゃくさま","n"]],"cf_tray":[["返却口","へんきゃくぐち","n"],["どちら","どちら","pron"]],"cf_hereshort":[["店内","てんない","n"]],"cf_hots":[["ホット","ほっと","n"],["S","えす","n"]],"cf_pointone":[["これ","これ","pron"],["ひとつ","ひとつ","n"],["お願い","おねがい","vn"]],"cf_andalso":[["それと","それと","conj"],["スコーン","すこーん","n"],["お願い","おねがい","vn"]],"cf_thatsall":[["以上","いじょう","n"]],"cf_card":[["カード","かーど","n"]],"cm_beforeshime":[["しめ","しめ","n"],["前","まえ","n"],["追加","ついか","n"],["注文","ちゅうもん","n"],["ござい","ござる","ござる","v1"]],"cm_bringudon":[["そろそろ","そろそろ","adv"],["うどん","うどん","n"],["持ち","持つ","もつ","v1"],["し","する","する","vs"],["よろしい","よろしい","ai"]],"cm_shimechoice":[["しめ","しめ","n"],["うどん","うどん","n"],["雑炊","ぞうすい","n"],["選び","選ぶ","えらぶ","v1"],["いただけ","いただける","いただける","v2"]],"cm_drinkmore":[["飲み物","のみもの","n"],["おかわり","おかわり","vn"],["いかが","いかが","adv"]],"cm_lastorder":[["ラスト","らすと","n"],["オーダー","おーだー","n"],["時間","じかん","n"],["よろしい","よろしい","ai"]],"cm_moremeat":[["肉","にく","n"],["追加","ついか","vn"],["いかが","いかが","adv"],["なさい","なさる","なさる","v1"]],"cm_clear":[["下げ","下げる","さげる","v2"],["よろしい","よろしい","ai"]],"cm_shokuji":[["次","つぎ","n"],["食事","しょくじ","n"],["なり","なる","なる","v1"]],"cm_dessert":[["デザート","でざーと","n"],["持ち","持つ","もつ","v1"],["し","する","する","vs"],["よろしい","よろしい","ai"]],"cm_enough":[["料理","りょうり","n"],["量","りょう","n"],["足り","足りる","たりる","v2"]],"cm_drinkdecided":[["飲み物","のみもの","n"],["決まり","決まる","きまる","v1"]],"cm_allhere":[["注文","ちゅうもん","vn"],["以上","いじょう","n"],["揃い","揃う","そろう","v1"]],"cm_noextra":[["追加","ついか","n"],["大丈夫","だいじょうぶ","ana"],["しめ","しめ","n"],["お願い","おねがい","vn"]],"cm_beerfirst":[["その","その","pre"],["前","まえ","n"],["ビール","びーる","n"],["もう","もう","adv"],["二つ","ふたつ","n"],["お願い","おねがい","vn"]],"cm_later":[["もう少し","もうすこし","adv"],["後で","あとで","adv"],["お願い","おねがい","vn"]],"cm_meatadd":[["肉","にく","n"],["一人前","いちにんまえ","nc"],["追加","ついか","n"],["お願い","おねがい","vn"]],"cm_udonplease":[["しめ","しめ","n"],["うどん","うどん","n"],["お願い","おねがい","vn"]],"cm_zousui":[["雑炊","ぞうすい","n"],["でき","できる","できる","v2"]],"cm_stilleating":[["まだ","まだ","adv"],["食べ","食べる","たべる","v2"]],"cm_full":[["お腹","おなか","n"]],"cm_water":[["水","みず","n"],["いただけ","いただける","いただける","v2"]],"cm_takeaway":[["これ","これ","pron"],["下げ","下げる","さげる","v2"],["大丈夫","だいじょうぶ","ana"]],"cm_norush":[["ゆっくり","ゆっくり","adv"],["大丈夫","だいじょうぶ","ana"]],"cm_alldelicious":[["全部","ぜんぶ","n"],["美味しかっ","美味しい","おいしい","ai"]],"hp_cook":[["作り","作る","つくる","v1"]],"hp_egg":[["溶き","溶く","とく","v1"],["卵","たまご","n"],["つけ","つける","つける","v2"],["召し上がり","召し上がる","めしあがる","v1"]],"hp_moreegg":[["卵","たまご","n"],["もう","もう","adv"],["一つ","ひとつ","n"],["もらえ","もらう","もらう","v1"]],"hp_cooked":[["火","ひ","n"],["通っ","通る","とおる","v1"],["召し上がり","召し上がる","めしあがる","v1"]],"hp_sauce":[["割下","わりした","n"],["足し","足す","たす","v1"]],"hp_heat":[["火","ひ","n"],["弱め","弱める","よわめる","v2"]],"hp_ourselves":[["自分","じぶん","n"],["作っ","作る","つくる","v1"]],"hp_shabu":[["さっと","さっと","adv"],["くぐら","くぐる","くぐる","v1"],["召し上がり","召し上がる","めしあがる","v1"]],"hp_aku":[["アク","あく","n"],["取り","取る","とる","v1"],["し","する","する","vs"]],"hp_veg":[["野菜","やさい","n"],["追加","ついか","n"],["でき","できる","できる","v2"]],"hp_dips":[["ポン酢","ぽんず","n"],["ごまだれ","ごまだれ","n"],["ござい","ござる","ござる","v1"]],"hp_hot":[["鍋","なべ","n"],["熱い","あつい","ai"],["気をつけ","気をつける","きをつける","v2"]],"ks_allergy":[["苦手","にがて","ana"],["アレルギー","あれるぎー","n"],["ござい","ござる","ござる","v1"]],"ks_shellfish":[["甲殻類","こうかくるい","n"],["アレルギー","あれるぎー","n"],["あり","ある","ある","v1"]],"ks_raw":[["生もの","なまもの","n"],["苦手","にがて","ana"]],"ks_sakizuke":[["こちら","こちら","pron"],["先付け","さきづけ","n"]],"ks_last":[["こちら","こちら","pron"],["最後","さいご","n"],["料理","りょうり","n"],["なり","なる","なる","v1"]],"ks_nextdish":[["次","つぎ","n"],["料理","りょうり","n"],["持ち","持つ","もつ","v1"],["し","する","する","vs"],["よろしい","よろしい","ai"]],"ks_whatfish":[["これ","これ","pron"],["何","なん","pron"],["魚","さかな","n"]],"ks_howeat":[["どう","どう","adv"],["やっ","やる","やる","v1"],["食べれ","食べる","たべる","v2"]],"ks_omakase":[["おまかせ","おまかせ","n"],["お願い","おねがい","vn"]],"ks_seasonal":[["季節","きせつ","n"],["食べ","食べる","たべる","v2"]],"ks_thanks":[["本当に","ほんとうに","adv"],["美味しかっ","美味しい","おいしい","ai"],["ごちそうさま","ごちそうさま","int"]],"ks_taisho":[["大将","たいしょう","n"],["これ","これ","pron"],["最高","さいこう","n"]],"tg_seecard":[["この","この","pre"],["カード","かーど","n"],["見せ","見せる","みせる","v2"]],"tg_showcase":[["ショーケース","しょーけーす","n"],["これ","これ","pron"],["お願い","おねがい","vn"]],"tg_sar":[["ピカチュウ","ぴかちゅう","n"],["あり","ある","ある","v1"]],"tg_condition":[["状態","じょうたい","n"],["どう","どう","adv"]],"tg_damage":[["傷あり","きずあり","n"]],"tg_price":[["この","この","pre"],["カード","かーど","n"],["いくら","いくら","n"]],"tg_cheaper":[["もう少し","もうすこし","adv"],["安く","安い","やすい","ai"],["なり","なる","なる","v1"]],"tg_storage":[["ストレージ","すとれーじ","n"],["見","見る","みる","v2"]],"tg_english":[["英語版","えいごばん","n"],["あり","ある","ある","v1"]],"tg_checkcond":[["状態","じょうたい","n"],["確認","かくにん","vn"]],"tg_outofstock":[["在庫切れ","ざいこぎれ","n"]],"tg_hold":[["取り置き","とりおき","n"],["でき","できる","できる","v2"]],"tg_newbox":[["最新弾","さいしんだん","n"],["ボックス","ぼっくす","n"],["あり","ある","ある","v1"]],"tg_shrink":[["シュリンク","しゅりんく","n"],["付き","つき","n"]],"tg_limit":[["お一人様","おひとりさま","n"],["一点","いってん","nc"],["限り","かぎり","n"]],"tg_loose":[["パック","ぱっく","n"],["バラ","ばら","n"],["買え","買う","かう","v1"]],"tg_lottery":[["抽選","ちゅうせん","n"],["販売","はんばい","n"]],"tg_enter":[["抽選","ちゅうせん","n"],["申し込み","もうしこみ","n"],["どこ","どこ","pron"]],"tg_restock":[["次","つぎ","n"],["入荷","にゅうか","vn"],["いつ","いつ","pron"]],"tg_soldout":[["完売","かんばい","vn"]],"tg_retail":[["定価","ていか","n"]],"tg_id":[["当選","とうせん","vn"],["方","かた","n"],["身分証","みぶんしょう","n"],["提示","ていじ","vn"]],"tg_opened":[["開封済み","かいふうずみ","n"]],"tg_taxfree":[["この","この","pre"],["ボックス","ぼっくす","n"],["免税","めんぜい","n"],["買え","買う","かう","v1"]],"dt_free":[["今度","こんど","n"],["週末","しゅうまつ","n"],["空い","空く","あく","v1"]],"dt_meal":[["よかっ","よい","よい","ai"],["今度","こんど","n"],["ご飯","ごはん","n"],["行き","行く","いく","v1"]],"dt_two":[["二人","ふたり","nc"],["出かけ","出かける","でかける","v2"]],"dt_where":[["どこ","どこ","pron"],["行き","行く","いく","v1"]],"dt_meet":[["駅","えき","n"],["改札","かいさつ","n"],["待ち合わせ","まちあわせ","n"],["し","する","する","vs"]],"dt_late":[["ごめんなさい","ごめんなさい","int"],["少し","すこし","adv"],["遅れ","遅れる","おくれる","v2"]],"dt_fun":[["今日","きょう","n"],["すごく","すごい","すごい","ai"],["楽しかっ","楽しい","たのしい","ai"]],"dt_again":[["また","また","adv"],["会い","会う","あう","v1"]],"dt_split":[["割り勘","わりかん","n"],["し","する","する","vs"]],"dt_treat":[["今日","きょう","n"],["私","わたし","pron"],["おごり","おごる","おごる","v1"]],"dt_type":[["どんな","どんな","pre"],["人","ひと","n"],["タイプ","たいぷ","n"]],"dt_single":[["彼氏","かれし","n"],["い","いる","いる","v2"]],"dt_confess":[["好き","すき","ana"],["付き合っ","付き合う","つきあう","v1"]],"dt_months":[["付き合っ","付き合う","つきあう","v1"],["三か月","さんかげつ","nc"]],"dt_suits":[["その","その","pre"],["服","ふく","n"],["似合っ","似合う","にあう","v1"]],"dt_walk":[["駅","えき","n"],["送り","送る","おくる","v1"]],"dt_home":[["着い","着く","つく","v1"],["連絡","れんらく","vn"]],"dt_app":[["マッチングアプリ","まっちんぐあぷり","n"],["知り合い","知り合う","しりあう","v1"]],"dt_goukon":[["合コン","ごうこん","n"],["行っ","行く","いく","v1"],["あり","ある","ある","v1"]],"pp_tall":[["背","せ","n"],["高い","たかい","ai"]],"pp_glasses":[["髪","かみ","n"],["短く","短い","みじかい","ai"],["メガネ","めがね","n"],["かけ","かける","かける","v2"]],"pp_kind":[["とても","とても","adv"],["優しい","やさしい","ai"],["人","ひと","n"]],"pp_funny":[["面白い","おもしろい","ai"],["人","ひと","n"]],"pp_age":[["二十代","にじゅうだい","nc"],["後半","こうはん","n"]],"pp_like":[["お母さん","おかあさん","n"],["似","似る","にる","v2"]],"pp_coat":[["赤い","あかい","ai"],["コート","こーと","n"],["着","着る","きる","v2"],["人","ひと","n"]],"pp_majime":[["まじめ","まじめ","ana"],["人","ひと","n"]],"pp_shy":[["人見知り","ひとみしり","n"]],"pp_bright":[["明るい","あかるい","ai"],["性格","せいかく","n"]],"pp_stylish":[["おしゃれ","おしゃれ","ana"]],"pp_cool":[["かっこいい","かっこいい","ai"]],"pp_cute":[["かわいい","かわいい","ai"]],"pp_young":[["若く","若い","わかい","ai"],["見え","見える","みえる","v2"]],"pp_what":[["どんな","どんな","pre"],["人","ひと","n"]],"pp_figure":[["細く","細い","ほそい","ai"],["スタイル","すたいる","n"],["いい","いい","ai"]],"pp_smart":[["頭","あたま","n"],["いい","いい","ai"]],"pp_strict":[["ちょっと","ちょっと","adv"],["厳しい","きびしい","ai"],["人","ひと","n"]],"pp_laidback":[["のんびり","のんびり","adv"],["し","する","する","vs"],["人","ひと","n"]],"pp_mature":[["大人","おとな","n"]],"po_election":[["来月","らいげつ","n"],["選挙","せんきょ","n"],["あり","ある","ある","v1"]],"po_vote":[["投票","とうひょう","n"],["行き","行く","いく","v1"]],"po_party":[["どの","どの","pre"],["政党","せいとう","n"],["支持","しじ","vn"]],"po_pm":[["総理","そうり","n"],["大臣","だいじん","n"],["誰","だれ","pron"]],"po_nointerest":[["政治","せいじ","n"],["あまり","あまり","adv"],["興味","きょうみ","n"],["ない","ない","ai"]],"po_news":[["ニュース","にゅーす","n"],["見","見る","みる","v2"]],"po_tax":[["また","また","adv"],["税金","ぜいきん","n"],["上がる","あがる","v1"],["そう","そう","n"]],"po_approval":[["内閣","ないかく","n"],["支持","しじ","n"],["下がっ","下がる","さがる","v1"]],"po_ldp":[["自民党","じみんとう","n"],["長く","長い","ながい","ai"],["政権","せいけん","n"],["担っ","担う","になう","v1"]],"po_trucks":[["選挙","せんきょ","n"],["カー","かー","n"],["うるさい","うるさい","ai"]],"po_turnout":[["若者","わかもの","n"],["投票","とうひょう","n"],["低い","ひくい","ai"]],"po_eighteen":[["日本","にほん","n"],["十八歳","じゅうはっさい","nc"],["投票","とうひょう","vn"],["でき","できる","できる","v2"]],"po_think":[["これ","これ","pron"],["どう","どう","adv"],["思い","思う","おもう","v1"]],"po_favor":[["賛成","さんせい","n"]],"po_hard":[["難しい","むずかしい","ai"],["問題","もんだい","n"]],"po_scandal":[["また","また","adv"],["政治","せいじ","n"],["スキャンダル","すきゃんだる","n"]],"po_prices":[["物価","ぶっか","n"],["対策","たいさく","n"],["必要","ひつよう","ana"],["思い","思う","おもう","v1"]],"po_diet":[["国会","こっかい","n"],["議論","ぎろん","vn"]],"po_governor":[["知事","ちじ","n"],["選挙","せんきょ","n"],["誰","だれ","pron"],["勝ち","勝つ","かつ","v1"]],"po_speech":[["駅前","えきまえ","n"],["演説","えんぜつ","vn"]],"gv_office":[["区役所","くやくしょ","n"],["どこ","どこ","pron"]],"gv_movein":[["転入","てんにゅう","n"],["出し","出す","だす","v1"]],"gv_juminhyo":[["住民","じゅうみん","n"],["一通","いっつう","nc"],["お願い","おねがい","vn"]],"gv_card":[["在留","ざいりゅう","n"],["カード","かーど","n"],["見せ","見せる","みせる","v2"]],"gv_mynumber":[["マイナンバーカード","まいなんばーかーど","n"],["作り","作る","つくる","v1"]],"gv_form":[["この","この","pre"],["書類","しょるい","n"],["書き方","かきかた","n"],["教え","教える","おしえる","v2"]],"gv_ticket":[["番号","ばんごう","n"],["取り","取る","とる","v1"]],"gv_window":[["何番","なんばん","nc"],["窓口","まどぐち","n"]],"gv_called":[["番号","ばんごう","n"],["呼ば","呼ぶ","よぶ","v1"],["お待ち","おまち","n"]],"gv_hanko":[["はんこ","はんこ","n"],["必要","ひつよう","ana"]],"gv_tax":[["住民","じゅうみん","n"],["税","ぜい","n"],["どこ","どこ","pron"],["払え","払う","はらう","v1"]],"gv_pension":[["年金","ねんきん","n"],["聞き","聞く","きく","v1"]],"gv_insurance":[["国民","こくみん","n"],["健康","けんこう","ana"],["保険","ほけん","n"],["入り","入る","はいる","v1"]],"gv_english":[["英語","えいご","n"],["書類","しょるい","n"],["あり","ある","ある","v1"]],"gv_embassy":[["アメリカ大使館","あめりかたいしかん","n"],["行き","行く","いく","v1"]],"gv_visa":[["ビザ","びざ","n"],["更新","こうしん","vn"]],"gv_deadline":[["締め切り","しめきり","n"],["い","いる","いる","v2"]],"gv_id":[["身分","みぶん","n"],["証明","しょうめい","n"],["持ち","持つ","もつ","v1"]],"gv_done":[["手続き","てつづき","n"]],"gv_bring":[["何","なに","pron"],["持っ","持つ","もつ","v1"]],"wt_today":[["今日","きょう","n"],["天気","てんき","n"],["どう","どう","adv"]],"wt_forecast":[["天気","てんき","n"],["予報","よほう","n"],["よる","よる","v1"],["明日","あした","n"],["雨","あめ","n"],["そう","そう","n"]],"wt_umbrella":[["傘","かさ","n"],["持っ","持つ","もつ","v1"],["いい","いい","ai"]],"wt_typhoon":[["台風","たいふう","n"],["来","来る","くる","vk"]],"wt_snow":[["雪","ゆき","n"],["降っ","降る","ふる","v1"]],"wt_sunny":[["明日","あした","n"],["晴れる","はれる","v2"],["いい","いう","いう","v1"]],"wt_pollen":[["花粉症","かふんしょう","n"],["ひどい","ひどい","ai"]],"wt_heatstroke":[["熱中症","ねっちゅうしょう","n"],["気","き","n"],["つけ","つける","つける","v2"]],"wt_high":[["最高気温","さいこうきおん","n"],["三十五度","さんじゅうごど","nc"]],"hs_book":[["カット","かっと","n"],["予約","よやく","n"],["し","する","する","vs"]],"hs_photo":[["この","この","pre"],["写真","しゃしん","n"],["し","する","する","vs"]],"hs_cut":[["カット","かっと","n"],["お願い","おねがい","vn"]],"hs_color":[["カラー","からー","n"],["お願い","おねがい","vn"]],"hs_bangs":[["前髪","まえがみ","n"],["眉毛","まゆげ","n"],["長","長い","ながい","ai"],["お願い","おねがい","vn"]],"hs_thin":[["量","りょう","n"],["減らし","減らす","へらす","v1"]],"hs_layer":[["レイヤー","れいやー","n"],["入れ","入れる","いれる","v2"]],"hs_perm":[["パーマ","ぱーま","n"],["かけ","かける","かける","v2"]],"hs_tie":[["結べる","むすべる","v2"],["長","長い","ながい","ai"],["残し","残す","のこす","v1"]],"hs_back":[["後ろ","うしろ","n"],["こんな","こんな","pre"],["感じ","かんじ","n"]],"hs_ok":[["これ","これ","pron"],["大丈夫","だいじょうぶ","ana"]],"hs_shorter":[["もう少し","もうすこし","adv"],["短く","短い","みじかい","ai"],["し","する","する","vs"]],"hs_shampoo":[["シャンプー","しゃんぷー","n"],["どう","どう","adv"],["さ","する","する","vs"]],"hs_wax":[["ワックス","わっくす","n"],["つけ","つける","つける","v2"],["よろしい","よろしい","ai"]],"nl_book":[["ジェルネイル","じぇるねいる","n"],["予約","よやく","n"],["し","する","する","vs"]],"nl_off":[["オフ","おふ","n"],["お願い","おねがい","vn"]],"nl_design":[["この","この","pre"],["デザイン","でざいん","n"],["し","する","する","vs"]],"nl_color":[["色","いろ","n"],["どれ","どれ","pron"],["し","する","する","vs"]],"nl_one":[["ワンカラー","わんからー","n"],["お願い","おねがい","vn"]],"nl_length":[["長","長い","ながい","ai"],["この","この","pre"],["お願い","おねがい","vn"]],"nl_shape":[["形","かたち","n"],["ラウンド","らうんど","n"],["し","する","する","vs"]],"nl_short":[["短め","みじかめ","ana"],["整え","整える","ととのえる","v2"]],"nl_foot":[["フットネイル","ふっとねいる","n"],["でき","できる","できる","v2"]],"nl_total":[["全部","ぜんぶ","n"],["いくら","いくら","n"],["なり","なる","なる","v1"]],"nl_hurt":[["ちょっと","ちょっと","adv"],["痛い","いたい","ai"]],"nl_hot":[["熱い","あつい","ai"]],"nl_art":[["アート","あーと","n"],["何本","なんぼん","nc"],["し","する","する","vs"]],"nl_stones":[["ストーン","すとーん","n"],["付け","付ける","つける","v2"]],"nl_cuticle":[["甘皮","あまかわ","n"],["ケア","けあ","n"],["お願い","おねがい","vn"]],"nl_dry":[["乾く","かわく","v1"],["どの","どの","pre"]],"nl_last":[["どの","どの","pre"],["持ち","持つ","もつ","v1"]],"nl_chip":[["欠け","欠ける","かける","v2"],["直し","直す","なおす","v1"]],"nl_love":[["すごく","すごい","すごい","ai"],["かわいい","かわいい","ai"]],"nl_again":[["また","また","adv"],["来","来る","くる","vk"]],"dm_rash":[["肌","はだ","n"],["湿疹","しっしん","n"],["でき","できる","できる","v2"]],"dm_itchy":[["ここ","ここ","pron"],["すごく","すごい","すごい","ai"],["かゆい","かゆい","ai"]],"dm_acne":[["ニキビ","にきび","n"],["ひどい","ひどい","ai"]],"dm_dry":[["肌","はだ","n"],["とても","とても","adv"],["乾燥","かんそう","vn"]],"dm_when":[["いつ","いつ","pron"]],"dm_since":[["三日前","みっかまえ","n"]],"dm_allergy":[["アレルギー","あれるぎー","n"],["あり","ある","ある","v1"]],"dm_bite":[["虫","むし","n"],["刺さ","刺す","さす","v1"]],"dm_sunburn":[["日焼け","ひやけ","n"],["ひどい","ひどい","ai"]],"dm_ointment":[["塗り薬","ぬりぐすり","n"],["出し","出す","だす","v1"]],"dm_howoften":[["一日","いちにち","nc"],["何回","なんかい","nc"],["塗れ","塗る","ぬる","v1"]],"dm_steroid":[["ステロイド","すてろいど","n"],["入っ","入る","はいる","v1"]],"dm_mole":[["この","この","pre"],["ほくろ","ほくろ","n"],["気","き","n"],["なり","なる","なる","v1"]],"dm_spread":[["広がっ","広がる","ひろがる","v1"]],"dm_sensitive":[["敏感","びんかん","ana"],["肌","はだ","n"]],"dm_inscard":[["保険","ほけん","n"],["持ち","持つ","もつ","v1"]],"dm_first":[["初診","しょしん","n"]],"dm_wash":[["石鹸","せっけん","n"],["洗っ","洗う","あらう","v1"]],"dm_scar":[["跡","あと","n"],["残り","残る","のこる","v1"]],"dm_hives":[["じんましん","じんましん","n"],["出","出る","でる","v2"]],"dc_walkin":[["予約","よやく","n"],["なし","ない","ない","ai"],["診","診る","みる","v2"]],"dc_temp":[["熱","ねつ","n"],["三十八度","さんじゅうはちど","nc"],["あり","ある","ある","v1"]],"dc_cough":[["咳","せき","n"],["止まり","止まる","とまる","v1"]],"dc_throat":[["喉","のど","n"],["痛い","いたい","ai"]],"dc_stomach":[["お腹","おなか","n"],["壊し","壊す","こわす","v1"]],"dc_dizzy":[["めまい","めまい","n"],["し","する","する","vs"]],"dc_nausea":[["吐き気","はきけ","n"],["し","する","する","vs"]],"dc_where":[["どこ","どこ","pron"],["痛い","いたい","ai"]],"dc_breathe":[["大きく","大きい","おおきい","ai"],["息","いき","n"],["吸っ","吸う","すう","v1"]],"dc_mouth":[["口","くち","n"],["開け","開ける","あける","v2"]],"dc_form":[["問診","もんしん","n"],["記入","きにゅう","n"]],"dc_meds":[["今","いま","n"],["飲ん","飲む","のむ","v1"],["薬","くすり","n"],["あり","ある","ある","v1"]],"dc_rx":[["処方箋","しょほうせん","n"],["出し","出す","だす","v1"]],"dc_cold":[["風邪","かぜ","n"]],"dc_rest":[["ゆっくり","ゆっくり","adv"],["休ん","休む","やすむ","v1"]],"dc_work":[["仕事","しごと","n"],["行っ","行く","いく","v1"]],"dc_cert":[["英語","えいご","n"],["診断","しんだん","n"],["もらえ","もらう","もらう","v1"]],"dc_cost":[["保険","ほけん","n"],["ない","ない","ai"],["いくら","いくら","n"],["かかり","かかる","かかる","v1"]],"dc_howlong":[["どの","どの","pre"],["治り","治る","なおる","v1"]],"dc_test":[["念","ねん","n"],["検査","けんさ","vn"]],"ms_course":[["六十分","ろくじゅっぷん","nc"],["コース","こーす","n"],["お願い","おねがい","vn"]],"ms_where":[["どこ","どこ","pron"],["凝っ","凝る","こる","v1"]],"ms_shoulders":[["肩","かた","n"],["首","くび","n"],["すごく","すごい","すごい","ai"],["凝っ","凝る","こる","v1"]],"ms_back":[["腰","こし","n"],["痛い","いたい","ai"]],"ms_pressure":[["力","ちから","n"],["加減","かげん","n"],["いかが","いかが","ana"]],"ms_stronger":[["もう少し","もうすこし","adv"],["強め","強める","つよめる","v2"],["お願い","おねがい","vn"]],"ms_softer":[["もう少し","もうすこし","adv"],["弱め","弱める","よわめる","v2"],["お願い","おねがい","vn"]],"ms_right":[["ちょうど","ちょうど","adv"],["いい","いい","ai"]],"ms_ouch":[["そこ","そこ","pron"],["ちょっと","ちょっと","adv"],["痛い","いたい","ai"]],"ms_facedown":[["うつ伏せ","うつぶせ","n"],["なっ","なる","なる","v1"]],"ms_faceup":[["仰向け","あおむけ","n"],["なっ","なる","なる","v1"]],"ms_change":[["こちら","こちら","pron"],["着替え","着替える","きがえる","v2"]],"ms_oil":[["オイル","おいる","n"],["マッサージ","まっさーじ","n"],["あり","ある","ある","v1"]],"ms_foot":[["足つぼ","あしつぼ","n"],["マッサージ","まっさーじ","n"],["でき","できる","できる","v2"]],"ms_extend":[["延長","えんちょう","n"],["でき","できる","できる","v2"]],"ms_cold":[["寒く","寒い","さむい","ai"]],"ms_slept":[["寝","寝る","ねる","v2"]],"ms_lighter":[["体","からだ","n"],["軽く","軽い","かるい","ai"],["なり","なる","なる","v1"]],"ms_female":[["女性","じょせい","n"],["スタッフ","すたっふ","n"],["お願い","おねがい","n"],["でき","できる","できる","v2"]],"ms_today":[["今日","きょう","n"],["空い","空く","あく","v1"]],"gr_bag":[["レジ","れじ","n"],["利用","りよう","n"]],"gr_eggs":[["卵","たまご","n"],["どこ","どこ","pron"],["あり","ある","ある","v1"]],"gr_sale":[["これ","これ","pron"],["セール","せーる","n"]],"gr_halfprice":[["半額","はんがく","n"],["シール","しーる","n"],["何時","なんじ","nc"],["貼ら","貼る","はる","v1"]],"gr_self":[["セルフ","せるふ","n"],["レジ","れじ","n"],["どこ","どこ","pron"]],"gr_machine":[["支払い","しはらい","n"],["あちら","あちら","pron"],["機械","きかい","n"],["お願い","おねがい","vn"]],"gr_today":[["これ","これ","pron"],["今日","きょう","n"],["入っ","入る","はいる","v1"]],"gr_100g":[["百グラム","ひゃくぐらむ","nc"],["いくら","いくら","n"]],"gr_cut":[["切っ","切る","きる","v1"]],"gr_sashimi":[["刺身","さしみ","n"],["三人前","さんにんまえ","nc"],["お願い","おねがい","vn"]],"gr_domestic":[["国産","こくさん","n"]],"gr_bestby":[["賞味","しょうみ","n"],["期限","きげん","n"],["いつ","いつ","pron"]],"gr_sample":[["試食","ししょく","vn"]],"gr_ice":[["保冷","ほれい","n"],["もらえ","もらう","もらう","v1"]],"gr_ownbag":[["袋","ふくろ","n"],["持っ","持つ","もつ","v1"]],"gr_section":[["豆腐","とうふ","n"],["売り場","うりば","n"],["どこ","どこ","pron"]],"gr_season":[["今","いま","n"],["旬","しゅん","n"],["野菜","やさい","n"],["どれ","どれ","pron"]],"gr_hours":[["何時","なんじ","nc"],["開い","開く","あく","v1"]],"gr_bulk":[["まとめ","まとめる","まとめる","v2"],["買う","かう","v1"],["得","とく","n"]],"gr_pointcard":[["ポイント","ぽいんと","n"],["カード","かーど","n"],["持っ","持つ","もつ","v1"]],"dp_depachika":[["デパ","でぱ","n"],["地下","ちか","n"],["どこ","どこ","pron"]],"dp_menswear":[["紳士","しんし","n"],["何階","なんがい","nc"]],"dp_noshi":[["のし","のし","n"],["付け","付ける","つける","v2"],["し","する","する","vs"]],"dp_taxfree":[["免税","めんぜい","n"],["カウンター","かうんたー","n"],["どこ","どこ","pron"]],"dp_stock":[["在庫","ざいこ","n"],["確認","かくにん","vn"]],"dp_extrabag":[["手提げ袋","てさげぶくろ","n"],["もう","もう","adv"],["一枚","いちまい","nc"],["もらえ","もらう","もらう","v1"]],"dp_cosme":[["化粧品","けしょうひん","n"],["売り場","うりば","n"],["何階","なんがい","nc"]],"dp_sample":[["サンプル","さんぷる","n"],["もらえ","もらう","もらう","v1"]],"dp_keeps":[["日持ち","ひもち","n"],["する","する","vs"],["お菓子","おかし","n"],["あり","ある","ある","v1"]],"dp_ship":[["配送","はいそう","n"],["でき","できる","できる","v2"]],"dp_hotel":[["ホテル","ほてる","n"],["届け","届ける","とどける","v2"]],"dp_restaurants":[["レストラン","れすとらん","n"],["何階","なんがい","nc"]],"dp_fukubukuro":[["福袋","ふくぶくろ","n"],["い","いる","いる","v2"],["売り","売る","うる","v1"]],"dp_open":[["開店","かいてん","n"],["何時","なんじ","nc"]],"dp_card":[["海外","かいがい","n"],["カード","かーど","n"],["使え","使える","つかえる","v2"]],"dp_brand":[["この","この","pre"],["ブランド","ぶらんど","n"],["何階","なんがい","nc"],["あり","ある","ある","v1"]],"dp_box":[["箱","はこ","n"],["入れ","入れる","いれる","v2"]],"dp_box2":[["小分け","こわけ","n"],["袋","ふくろ","n"],["いただけ","いただける","いただける","v2"]],"dp_info":[["インフォメーション","いんふぉめーしょん","n"],["どこ","どこ","pron"]],"g:wa:0":[["私","わたし","pron"],["アメリカ","あめりか","n"]],"g:wa:1":[["トイレ","といれ","n"],["どこ","どこ","pron"]],"g:wa:2":[["今日","きょう","n"],["休み","やすみ","n"]],"g:adj:0":[["この","この","pre"],["ラーメン","らーめん","n"],["おいしい","おいしい","ai"]],"g:adj:1":[["昨日","きのう","n"],["寒かっ","寒い","さむい","ai"]],"g:adj:2":[["この","この","pre"],["辺","へん","n"],["静か","しずか","ana"]],"g:adj:3":[["安く","安い","やすい","ai"],["おいしい","おいしい","ai"],["店","みせ","n"]],"g:aru:0":[["近く","ちかく","n"],["コンビニ","こんびに","n"],["あり","ある","ある","v1"]],"g:aru:1":[["猫","ねこ","n"],["二匹","にひき","nc"],["い","いる","いる","v2"]],"g:aru:2":[["すみません","すみません","int"],["今日","きょう","n"],["時間","じかん","n"],["あり","ある","ある","v1"]],"g:nide:0":[["駅","えき","n"],["会い","会う","あう","v1"]],"g:nide:1":[["七時","しちじ","nc"],["ホテル","ほてる","n"],["着き","着く","つく","v1"]],"g:nide:2":[["カード","かーど","n"],["払え","払う","はらう","v1"]],"g:mono:0":[["私","わたし","pron"]],"g:mono:1":[["友達","ともだち","n"],["家","いえ","n"],["行き","行く","いく","v1"]],"g:mono:2":[["何","なに","pron"],["分かり","分かる","わかる","v1"]],"g:masu:0":[["明日","あした","n"],["東京","とうきょう","n"],["行き","行く","いく","v1"]],"g:masu:1":[["酒","さけ","n"],["飲み","飲む","のむ","v1"]],"g:masu:2":[["昨日","きのう","n"],["ラーメン","らーめん","n"],["食べ","食べる","たべる","v2"]],"g:te:0":[["ちょっと","ちょっと","adv"],["待っ","待つ","まつ","v1"]],"g:te:1":[["駅","えき","n"],["行っ","行く","いく","v1"],["電車","でんしゃ","n"],["乗り","乗る","のる","v1"]],"g:tai:0":[["温泉","おんせん","n"],["行き","行く","いく","v1"]],"g:tai:1":[["寿司","すし","n"],["食べ","食べる","たべる","v2"]],"g:tai:2":[["今日","きょう","n"],["出かけ","出かける","でかける","v2"]],"g:request:0":[["もう一度","もういちど","adv"],["言っ","言う","いう","v1"]],"g:request:1":[["ここ","ここ","pron"],["書い","書く","かく","v1"]],"g:waga:0":[["誰","だれ","pron"],["来","来る","くる","vk"]],"g:waga:1":[["日本語","にほんご","n"],["少し","すこし","adv"],["分かり","分かる","わかる","v1"]],"g:waga:2":[["あ","あ","int"],["バス","ばす","n"],["来","来る","くる","vk"]],"g:body:0":[["姉","あね","n"],["髪","かみ","n"],["長い","ながい","ai"]],"g:body:1":[["田中","たなか","n"],["背","せ","n"],["高く","高い","たかい","ai"],["メガネ","めがね","n"],["かけ","かける","かける","v2"]],"g:body:2":[["ゾウ","ぞう","n"],["鼻","はな","n"],["長い","ながい","ai"]],"g:body:3":[["彼女","かのじょ","pron"],["目","め","n"],["大きい","おおきい","ai"]],"g:suki:0":[["旅行","りょこう","n"],["大好き","だいすき","ana"]],"g:suki:1":[["料理","りょうり","vn"],["好き","すき","ana"]],"g:suki:2":[["辛い","つらい","ai"],["ちょっと","ちょっと","adv"],["苦手","にがて","ana"]],"g:temoii:0":[["ここ","ここ","pron"],["座っ","座る","すわる","v1"]],"g:temoii:1":[["試着","しちゃく","vn"]],"g:naide:0":[["ここ","ここ","pron"],["写真","しゃしん","n"],["撮ら","撮る","とる","v1"]],"g:naide:1":[["気","き","n"],["し","する","する","vs"]],"g:naide:2":[["忘れ","忘れる","わすれる","v2"]],"g:teiru:0":[["今","いま","n"],["駅","えき","n"],["待っ","待つ","まつ","v1"]],"g:teiru:1":[["雨","あめ","n"],["降っ","降る","ふる","v1"]],"g:plain:0":[["明日","あした","n"],["行く","いく","v1"],["うん","うん","int"]],"g:plain:1":[["昨日","きのう","n"],["何","なに","pron"],["食べ","食べる","たべる","v2"]],"g:teinei:0":[["すみません","すみません","int"],["トイレ","といれ","n"],["どちら","どちら","pron"]],"g:teinei:1":[["名前","なまえ","n"],["何","なん","pron"]],"g:teinei:2":[["これ","これ","pron"],["よろしい","よろしい","ai"]],"g:teinei:3":[["少々","しょうしょう","adv"],["お待ち","おまち","n"]],"g:casual:0":[["明日","あした","n"],["暇","ひま","n"]],"g:casual:1":[["うん","うん","int"],["行く行く","ゆくゆく","adv"]],"g:casual:2":[["これ","これ","pron"],["めっちゃ","めっちゃ","adv"],["おいしい","おいしい","ai"]],"g:casual:3":[["今","いま","n"],["何","なに","pron"],["し","する","する","vs"]],"g:casual:4":[["ごめん","ごめん","int"],["忘れ","忘れる","わすれる","v2"]],"g:hikaku:0":[["電車","でんしゃ","n"],["速い","はやい","ai"]],"g:hikaku:1":[["富士山","ふじさん","n"],["日本","にほん","n"],["一番","いちばん","n"],["高い","たかい","ai"],["山","やま","n"]],"g:hikaku:2":[["夏","なつ","n"],["冬","ふゆ","n"],["どちら","どちら","pron"],["好き","すき","ana"]],"g:naru:0":[["寒く","寒い","さむい","ai"],["なり","なる","なる","v1"]],"g:naru:1":[["日本語","にほんご","n"],["上手","じょうず","ana"],["なり","なる","なる","v1"]],"g:naru:2":[["じゃあ","じゃあ","conj"],["これ","これ","pron"],["し","する","する","vs"]],"g:yone:0":[["暑い","あつい","ai"]],"g:yone:1":[["この","この","pre"],["店","みせ","n"],["おいしい","おいしい","ai"]],"g:yone:2":[["集合","しゅうごう","n"],["十時","じゅうじ","nc"]],"g:yone:3":[],"g:wacon:0":[["日曜日","にちようび","n"],["休み","やすみ","n"],["土曜日","どようび","n"],["仕事","しごと","n"]],"g:wacon:1":[["京都","きょうと","n"],["行き","行く","いく","v1"],["奈良","なら","n"]],"g:wacon:2":[["今日","きょう","n"],["ちょっと","ちょっと","adv"]],"g:maeato:0":[["寝る","ねる","v2"],["前","まえ","n"],["歯","は","n"],["磨き","磨く","みがく","v1"]],"g:maeato:1":[["仕事","しごと","n"],["終わっ","終わる","おわる","v1"],["飲み","飲む","のむ","v1"],["行き","行く","いく","v1"]],"g:maeato:2":[["日本","にほん","n"],["来る","くる","vk"],["前","まえ","n"],["少し","すこし","adv"],["勉強","べんきょう","vn"]],"g:takoto:0":[["京都","きょうと","n"],["行っ","行く","いく","v1"],["あり","ある","ある","v1"]],"g:takoto:1":[["納豆","なっとう","n"],["食べ","食べる","たべる","v2"],["あり","ある","ある","v1"]],"g:tari:0":[["週末","しゅうまつ","n"],["映画","えいが","n"],["見","見る","みる","v2"],["買い物","かいもの","vn"]],"g:tari:1":[["京都","きょうと","n"],["お寺","おてら","n"],["見","見る","みる","v2"],["抹茶","まっちゃ","n"],["飲ん","飲む","のむ","v1"],["し","する","する","vs"]],"g:tara:0":[["駅","えき","n"],["着い","着く","つく","v1"],["電話","でんわ","vn"]],"g:tara:1":[["雨","あめ","n"],["家","いえ","n"],["い","いる","いる","v2"]],"g:tara:2":[["休ん","休む","やすむ","v1"],["どう","どう","adv"]],"g:kanou:0":[["日本語","にほんご","n"],["少し","すこし","adv"],["話せ","話せる","はなせる","v2"]],"g:kanou:1":[["納豆","なっとう","n"],["食べ","食べる","たべる","v2"]],"g:kanou:2":[["ここ","ここ","pron"],["使え","使える","つかえる","v2"]],"g:ageru:0":[["母","はは","n"],["この","この","pre"],["かばん","かばん","n"],["くれ","くれる","くれる","v2"]],"g:ageru:1":[["手伝っ","手伝う","てつだう","v1"],["ありがとう","ありがとう","int"]],"g:ageru:2":[["友達","ともだち","n"],["日本語","にほんご","n"],["教え","教える","おしえる","v2"]],"g:keigo:0":[["いらっしゃい","いらっしゃる","いらっしゃる","v1"],["何","なに","pron"]],"g:keigo:1":[["ポイント","ぽいんと","n"],["カード","かーど","n"],["持ち","持つ","もつ","v1"]],"g:keigo:2":[["スミス","すみす","n"],["申し","申す","もうす","v1"]],"g:keigo:3":[["荷物","にもつ","n"],["持ち","持つ","もつ","v1"],["し","する","する","vs"]],"g:keigo:4":[["かしこまり","かしこまる","かしこまる","v1"],["少々","しょうしょう","adv"],["お待ち","おまち","n"]],"g:hougaii:0":[["早く","早い","はやい","ai"],["行っ","行く","いく","v1"],["いい","いい","ai"]],"g:hougaii:1":[["夜","よる","n"],["一人","ひとり","nc"],["歩か","歩く","あるく","v1"],["いい","いい","ai"]],"g:ndesu:0":[["財布","さいふ","n"],["なくし","なくす","なくす","v1"]],"g:ndesu:1":[["道","みち","n"],["迷っ","迷う","まよう","v1"]],"g:mashou:0":[["そろそろ","そろそろ","adv"],["行き","行く","いく","v1"]],"g:mashou:1":[["写真","しゃしん","n"],["撮り","撮る","とる","v1"]],"g:masenka:0":[["今度","こんど","n"],["飲み","飲む","のむ","v1"],["行き","行く","いく","v1"]],"g:masenka:1":[["お茶","おちゃ","n"],["し","する","する","vs"]],"g:omou:0":[["明日","あした","n"],["雨","あめ","n"],["思い","思う","おもう","v1"]],"g:omou:1":[["それ","それ","pron"],["ちょっと","ちょっと","adv"],["高い","たかい","ai"],["思い","思う","おもう","v1"]],"g:nakya:0":[["もう","もう","adv"],["帰ら","帰る","かえる","v1"]],"g:nakya:1":[["明日","あした","n"],["早く","早い","はやい","ai"],["起き","起きる","おきる","v2"]],"g:sugiru:0":[["昨日","きのう","n"],["飲み","飲む","のむ","v1"]],"g:sugiru:1":[["これ","これ","pron"],["ちょっと","ちょっと","adv"],["高","高い","たかい","ai"]],"g:temiru:0":[["納豆","なっとう","n"],["食べ","食べる","たべる","v2"]],"g:temiru:1":[["着物","きもの","n"],["着","着る","きる","v2"]],"g:node:0":[["疲れ","疲れる","つかれる","v2"],["先","さき","n"],["帰り","帰る","かえる","v1"]],"g:node:1":[["雨","あめ","n"],["タクシー","たくしー","n"],["行こ","行く","いく","v1"]],"g:nagara:0":[["音楽","おんがく","n"],["聞き","聞く","きく","v1"],["勉強","べんきょう","vn"]],"g:tsumori:0":[["来年","らいねん","n"],["また","また","adv"],["日本","にほん","n"],["行く","いく","v1"]],"g:sou:0":[["うわ","うわ","int"],["美味し","美味しい","おいしい","ai"]],"g:sou:1":[["雨","あめ","n"],["降り","降りる","おりる","v2"]],"g:kiita:0":[["天気","てんき","n"],["予報","よほう","n"],["よる","よる","v1"],["明日","あした","n"],["雪","ゆき","n"],["そう","そう","n"]],"g:kiita:1":[["噂","うわさ","n"],["よる","よる","v1"],["二人","ふたり","nc"],["付き合っ","付き合う","つきあう","v1"]],"g:kiita:2":[["あの","あの","pre"],["店","みせ","n"],["すごく","すごい","すごい","ai"],["美味しい","おいしい","ai"]],"g:kiita:3":[["田中","たなか","n"],["会社","かいしゃ","n"],["辞める","やめる","v2"]],"g:kotoni:0":[["毎朝","まいあさ","n"],["ジョギング","じょぎんぐ","n"],["する","する","vs"]],"g:kotoni:1":[["寝る","ねる","v2"],["前","まえ","n"],["コーヒー","こーひー","n"],["飲ま","飲む","のむ","v1"],["し","する","する","vs"]],"g:bakari:0":[["弟","おとうと","n"],["ゲーム","げーむ","n"],["し","する","する","vs"]],"g:bakari:1":[["休み","やすみ","n"],["寝","寝る","ねる","v2"]],"g:wakeniwa:0":[["明日","あした","n"],["試験","しけん","n"],["遊ぶ","あそぶ","v1"],["いき","いく","いく","v1"]],"g:wakeniwa:1":[["先輩","せんぱい","n"],["誘い","さそい","n"],["行か","行く","いく","v1"],["いか","いく","いく","v1"]],"g:uchini:0":[["冷め","冷める","さめる","v2"],["食べ","食べる","たべる","v2"]],"g:uchini:1":[["日本","にほん","n"],["いる","いる","v2"],["富士山","ふじさん","n"],["登り","登る","のぼる","v1"]],"g:zuniwa:0":[["あの","あの","pre"],["映画","えいが","n"],["見る","みる","v2"],["泣か","泣く","なく","v1"],["はいら","はいる","はいる","v1"]],"g:zuniwa:1":[["彼","かれ","pron"],["話","はなし","n"],["聞い","聞く","きく","v1"],["笑わ","笑う","わらう","v1"],["い","いる","いる","v2"]],"g:wakeganai:0":[["あんなに","あんなに","adv"],["練習","れんしゅう","vn"],["負ける","まける","v2"],["ない","ない","ai"]],"g:wakeganai:1":[["彼女","かのじょ","pron"],["そんな","そんな","pre"],["言う","いう","v1"],["あり","ある","ある","v1"]],"g:nimokaka:0":[["雨","あめ","n"],["かかわら","かかわる","かかわる","v1"],["たくさん","たくさん","n"],["人","ひと","n"],["集まっ","集まる","あつまる","v1"]],"g:nimokaka:1":[["何度","なんど","nc"],["注意","ちゅうい","vn"],["かかわら","かかわる","かかわる","v1"],["彼","かれ","pron"],["また","また","adv"],["遅刻","ちこく","vn"]],"g:zaru:0":[["上司","じょうし","n"],["命令","めいれい","n"],["従わ","従う","したがう","v1"],["得","得る","える","v2"]],"g:zaru:1":[["台風","たいふう","n"],["旅行","りょこう","n"],["中止","ちゅうし","vn"],["得","得る","える","v2"]],"g:beku:0":[["夢","ゆめ","n"],["実現","じつげん","vn"],["毎日","まいにち","n"],["努力","どりょく","vn"]],"g:beku:1":[["事故","じこ","n"],["原因","げんいん","n"],["調べる","しらべる","v2"],["調査","ちょうさ","n"],["行わ","行う","おこなう","v1"]],"g:nari:0":[["彼","かれ","pron"],["部屋","へや","n"],["入る","はいる","v1"],["窓","まど","n"],["開け","開ける","あける","v2"]],"g:nari:1":[["子ども","こども","n"],["母親","ははおや","n"],["顔","かお","n"],["見る","みる","v2"],["泣き","泣く","なく","v1"]],"j:1:0":[["彼","かれ","pron"],["提案","ていあん","n"],["斬新","ざんしん","ana"]],"j:1:1":[["両国","りょうこく","n"],["関係","かんけい","n"],["依然として","いぜんとして","adv"],["緊張","きんちょう","vn"]],"j:1:2":[["長年","ながねん","n"],["努力","どりょく","n"],["実","み","n"],["結び","結ぶ","むすぶ","v1"],["ついに","ついに","adv"],["研究","けんきゅう","n"],["認め","認める","みとめる","v2"]],"j:1:3":[["その","その","pre"],["件","けん","n"],["一応","いちおう","adv"],["確認","かくにん","vn"]],"j:1:4":[["上司","じょうし","n"],["頼ま","頼む","たのむ","v1"],["引き受け","引き受ける","ひきうける","v2"],["得","得る","える","v2"]],"j:1:5":[["彼","かれ","pron"],["部屋","へや","n"],["入る","はいる","v1"],["窓","まど","n"],["開け","開ける","あける","v2"]],"j:1:6":[["製品","せいひん","n"],["開発","かいはつ","n"],["先立ち","先立つ","さきだつ","v1"],["市場","しじょう","n"],["調査","ちょうさ","n"],["行っ","行う","おこなう","v1"]],"j:1:7":[["実際","じっさい","adv"],["使用","しよう","n"],["離れ","離れる","はなれる","v2"],["言葉","ことば","n"],["一部","いちぶ","n"],["姿","すがた","n"],["すぎ","すぎる","すぎる","v2"]],"j:2:0":[["この","この","pre"],["地域","ちいき","n"],["人口","じんこう","n"],["減少","げんしょう","vn"]],"j:2:1":[["事故","じこ","n"],["影響","えいきょう","n"],["電車","でんしゃ","n"],["遅れ","遅れる","おくれる","v2"]],"j:2:2":[["新しい","あたらしい","ai"],["制度","せいど","n"],["導入","どうにゅう","vn"],["手続き","てつづき","n"],["大幅","おおはば","ana"],["簡単","かんたん","ana"],["なっ","なる","なる","v1"]],"j:2:3":[["彼","かれ","pron"],["説明","せつめい","n"],["あいまい","あいまい","ana"]],"j:2:4":[["この","この","pre"],["店","みせ","n"],["味","あじ","n"],["もちろん","もちろん","adv"],["値段","ねだん","n"],["手ごろ","てごろ","ana"],["人気","にんき","n"],["ある","ある","v1"]],"j:2:5":[["あれ","あれ","pron"],["練習","れんしゅう","vn"],["合格","ごうかく","n"],["でき","できる","できる","v2"],["ない","ない","ai"]],"j:2:6":[["忙しい","いそがしい","ai"],["かかわら","かかわる","かかわる","v1"],["私","わたし","pron"],["引っ越し","ひっこし","n"],["手伝っ","手伝う","てつだう","v1"]],"j:2:7":[["仕事","しごと","n"],["生活","せいかつ","n"],["区別","くべつ","n"],["つき","つく","つく","v1"],["なる","なる","v1"]],"j:3:0":[["会議","かいぎ","n"],["資料","しりょう","n"],["準備","じゅんび","vn"]],"j:3:1":[["電車","でんしゃ","n"],["遅れ","遅れる","おくれる","v2"],["原因","げんいん","n"],["事故","じこ","n"]],"j:3:2":[["彼","かれ","pron"],["約束","やくそく","n"],["時間","じかん","n"],["なっ","なる","なる","v1"],["とうとう","とうとう","adv"],["来","来る","くる","vk"]],"j:3:3":[["この","この","pre"],["町","まち","n"],["にぎやか","にぎやか","ana"]],"j:3:4":[["明日","あした","n"],["早く","早い","はやい","ai"],["起き","起きる","おきる","v2"],["今夜","こんや","n"],["寝る","ねる","v2"],["する","する","vs"]],"j:3:5":[["忙しい","いそがしい","ai"],["毎日","まいにち","n"],["日本語","にほんご","n"],["勉強","べんきょう","vn"]],"j:3:6":[["甘い","あまい","ai"],["できる","できる","v2"],["食べ","食べる","たべる","v2"],["し","する","する","vs"]],"j:3:7":[["資料","しりょう","n"],["印刷","いんさつ","vn"],["持っ","持つ","もつ","v1"]],"j:4:0":[["駅","えき","n"],["歩い","歩く","あるく","v1"],["十分","じゅっぷん","n"],["かかり","かかる","かかる","v1"]],"j:4:1":[["来週","らいしゅう","n"],["旅行","りょこう","n"],["行き","行く","いく","v1"]],"j:4:2":[["ホテル","ほてる","n"],["荷物","にもつ","n"],["あずけ","あずける","あずける","v2"]],"j:4:3":[["道","みち","n"],["わから","わかる","わかる","v1"],["交番","こうばん","n"],["たずね","たずねる","たずねる","v2"]],"j:4:4":[["雨","あめ","n"],["ふり","ふる","ふる","v1"],["かさ","かさ","n"],["持っ","持つ","もつ","v1"]],"j:4:5":[["日本","にほん","n"],["来","来る","くる","vk"],["まだ","まだ","adv"],["すし","すし","n"],["食べ","食べる","たべる","v2"],["あり","ある","ある","v1"]],"j:4:6":[["この","この","pre"],["かばん","かばん","n"],["母","はは","n"],["もらっ","もらう","もらう","v1"]],"j:4:7":[["午後","ごご","n"],["時","じ","ctr"]],"j:5:0":[["あした","あした","n"],["雨","あめ","n"],["ふり","ふる","ふる","v1"]],"j:5:1":[["この","この","pre"],["本","ほん","n"],["三","さん","num"],["百円","ひゃくえん","nc"]],"j:5:2":[["まいにち","毎日","まいにち","n"],["学校","がっこう","n"],["いき","いく","いく","v1"]],"j:5:3":[["わたし","わたし","pron"],["まいあさ","毎朝","まいあさ","n"],["コーヒー","こーひー","n"],["のみ","のむ","のむ","v1"]],"j:5:4":[["きのう","きのう","n"],["デパート","でぱーと","n"],["くつ","くつ","n"],["かい","かう","かう","v1"]],"j:5:5":[["この","この","pre"],["りんご","りんご","n"],["とても","とても","adv"],["おいしい","おいしい","ai"]],"j:5:6":[["つくえ","机","つくえ","n"],["うえ","上","うえ","n"],["ほん","本","ほん","n"],["あり","ある","ある","v1"]],"j:5:7":[["うち","うち","n"],["きょう","きょう","n"],["し","する","する","vs"]]};
const LEX={"大丈夫":["大丈夫","だいじょうぶ","ana"],"お願い":["お願い","おねがい","vn"],"一":["一","いち","num"],"回":["回","かい","ctr"],"一回":["一回","いっかい","nc"],"話し":["話す","はなす","v1"],"話す":["話す","はなす","v1"],"日本語":["日本語","にほんご","n"],"少し":["少し","すこし","adv"],"何":["何","なん","num"],"言い":["言う","いう","v1"],"言う":["言う","いう","v1"],"分かり":["分かる","わかる","v1"],"分かる":["分かる","わかる","v1"],"分から":["分かる","わかる","v1"],"了解":["了解","りょうかい","n"],"袋":["袋","ふくろ","n"],"温め":["温める","あたためる","v2"],"温める":["温める","あたためる","v2"],"持ち":["持つ","もつ","v1"],"持つ":["持つ","もつ","v1"],"払え":["払う","はらう","v1"],"払える":["払える","はらえる","v2"],"払う":["払う","はらう","v1"],"交通":["交通","こうつう","n"],"交通系IC":["交通系IC","こうつうけいアイシー","n"],"以上":["以上","いじょう","n"],"試":["試","試","n"],"試着":["試着","しちゃく","vn"],"他":["他","ほか","n"],"色":["色","いろ","n"],"免税":["免税","めんぜい","n"],"見":["見る","みる","v2"],"見る":["見る","みる","v2"],"何名様":["何名様","なんめいさま","n"],"二":["二","に","num"],"人":["人","ひと","n"],"二人":["二人","ふたり","nc"],"店内":["店内","てんない","n"],"召し上がり":["召し上がる","めしあがる","v1"],"召し上がる":["召し上がる","めしあがる","v1"],"持ち帰り":["持ち帰り","もちかえり","n"],"会計":["会計","かいけい","n"],"別々":["別々","べつべつ","n"],"英語":["英語","えいご","n"],"辛い":["辛い","つらい","ai"],"苦手":["苦手","にがて","ana"],"美味しい":["美味しい","おいしい","ai"],"水":["水","みず","n"],"盛":["盛","さかり","n"],"大盛":["大盛り","おおもり","n"],"大盛り":["大盛り","おおもり","n"],"予約":["予約","よやく","n"],"空い":["空く","あく","v1"],"空く":["空く","あく","v1"],"駅":["駅","えき","n"],"行き":["行く","いく","v1"],"行く":["行く","いく","v1"],"電車":["電車","でんしゃ","n"],"渋谷":["渋谷","しぶや","n"],"止まり":["止まる","とまる","v1"],"止まる":["止まる","とまる","v1"],"番線":["番線","ばんせん","ctr"],"何番線":["何番線","なんばんせん","nc"],"乗り換え":["乗り換え","のりかえ","n"],"次":["次","つぎ","n"],"新宿":["新宿","しんじゅく","n"],"閉まり":["閉まる","しまる","v1"],"閉まる":["閉まる","しまる","v1"],"歩い":["歩く","あるく","v1"],"歩く":["歩く","あるく","v1"],"分":["分","ふん","ctr"],"何分":["何分","なんぷん","nc"],"近い":["近い","ちかい","ai"],"道":["道","みち","n"],"迷っ":["迷う","まよう","v1"],"迷う":["迷う","まよう","v1"],"荷物":["荷物","にもつ","n"],"預かっ":["預かる","あずかる","v1"],"預かる":["預かる","あずかる","v1"],"朝食":["朝食","ちょうしょく","n"],"時":["時","じ","ctr"],"何時":["何時","なんじ","nc"],"写真":["写真","しゃしん","n"],"撮っ":["撮る","とる","v1"],"撮る":["撮る","とる","v1"],"来":["来る","くる","vk"],"来る":["来る","くる","vk"],"旅行":["旅行","りょこう","n"],"日本":["日本","にほん","n"],"何回":["何回","なんかい","nc"],"休み":["休み","やすみ","n"],"仕事":["仕事","しごと","n"],"お疲れ様":["お疲れ様","おつかれさま","int"],"久しぶり":["久しぶり","ひさしぶり","n"],"気":["気","き","n"],"気をつけ":["気をつける","きをつける","v2"],"気をつける":["気をつける","きをつける","v2"],"乾杯":["乾杯","かんぱい","n"],"邪魔":["邪魔","じゃま","vn"],"失礼":["失礼","しつれい","vn"],"一緒":["一緒","いっしょ","n"],"楽しみ":["楽しみ","たのしみ","n"],"本当":["本当","ほんとう","n"],"仕方":["仕方","しかた","n"],"仕方ない":["仕方ない","しかたない","ai"],"大変":["大変","たいへん","ana"],"疲れ":["疲れる","つかれる","v2"],"疲れる":["疲れる","つかれる","v2"],"お腹":["お腹","おなか","n"],"待っ":["待つ","まつ","v1"],"待つ":["待つ","まつ","v1"],"頑張っ":["頑張る","がんばる","v1"],"頑張る":["頑張る","がんばる","v1"],"無理":["無理","むり","ana"],"全然":["全然","ぜんぜん","adv"],"知り":["知る","しる","v1"],"知る":["知る","しる","v1"],"意味":["意味","いみ","n"],"信じ":["信じる","しんじる","v2"],"信じる":["信じる","しんじる","v2"],"懐かしい":["懐かしい","なつかしい","ai"],"助け":["助ける","たすける","v2"],"助ける":["助ける","たすける","v2"],"財布":["財布","さいふ","n"],"具合":["具合","ぐあい","n"],"悪い":["悪い","わるい","ai"],"病院":["病院","びょういん","n"],"出口":["出口","でぐち","n"],"入口":["入口","いりぐち","n"],"改札":["改札","かいさつ","n"],"北口":["北口","きたぐち","n"],"乗換":["乗換","のりかえ","n"],"精算":["精算","せいさん","n"],"精算機":["精算機","せいさんき","n"],"女性":["女性","じょせい","n"],"専用":["専用","せんよう","n"],"専用車":["専用車","せんようしゃ","n"],"営業":["営業","えいぎょう","n"],"営業中":["営業中","えいぎょうちゅう","n"],"準備":["準備","じゅんび","vn"],"準備中":["準備中","じゅんびちゅう","n"],"現金":["現金","げんきん","n"],"税込":["税込","ぜいこみ","n"],"半額":["半額","はんがく","n"],"無料":["無料","むりょう","n"],"禁煙":["禁煙","きんえん","n"],"押す":["押す","おす","v1"],"使用":["使用","しよう","n"],"使用中":["使用中","しようちゅう","n"],"満室":["満室","まんしつ","n"],"非常口":["非常口","ひじょうぐち","n"],"箸":["箸","はし","n"],"付け":["付ける","つける","v2"],"付ける":["付ける","つける","v2"],"分け":["分ける","わける","v2"],"分ける":["分ける","わける","v2"],"借り":["借りる","かりる","v2"],"借りる":["借りる","かりる","v2"],"注文":["注文","ちゅうもん","vn"],"卵":["卵","たまご","n"],"食券":["食券","しょっけん","n"],"買い":["買う","かう","v1"],"買う":["買う","かう","v1"],"生":["生","なま","n"],"二つ":["二つ","ふたつ","n"],"お願いします":["お願いします","おねがいします","vn"],"お通し":["お通し","おとおし","n"],"行っ":["行う","おこなう","v1"],"右":["右","みぎ","n"],"曲がっ":["曲がる","まがる","v1"],"曲がる":["曲がる","まがる","v1"],"信号":["信号","しんごう","n"],"渡っ":["渡る","わたる","v1"],"渡る":["渡る","わたる","v1"],"地図":["地図","ちず","n"],"教え":["教える","おしえる","v2"],"教える":["教える","おしえる","v2"],"近く":["近く","ちかく","n"],"切符":["切符","きっぷ","n"],"買え":["買う","かう","v1"],"買える":["買える","かえる","v2"],"終電":["終電","しゅうでん","n"],"今夜":["今夜","こんや","n"],"七":["七","なな","num"],"七時":["七時","しちじ","nc"],"名前":["名前","なまえ","n"],"変更":["変更","へんこう","n"],"枚":["枚","まい","ctr"],"一枚":["一枚","いちまい","nc"],"動か":["動く","うごく","v1"],"動く":["動く","うごく","v1"],"包ん":["包む","つつむ","v1"],"包む":["包む","つつむ","v1"],"大人":["大人","おとな","n"],"二枚":["二枚","にまい","nc"],"入場":["入場","にゅうじょう","n"],"入場料":["入場料","にゅうじょうりょう","n"],"開い":["開く","あく","v1"],"開く":["開く","あく","v1"],"靴":["靴","くつ","n"],"脱ぎ":["脱ぐ","ぬぐ","v1"],"脱ぐ":["脱ぐ","ぬぐ","v1"],"御朱印":["御朱印","ごしゅいん","n"],"撮影":["撮影","さつえい","n"],"禁止":["禁止","きんし","n"],"見せ":["見せる","みせる","v2"],"見せる":["見せる","みせる","v2"],"滞在":["滞在","たいざい","n"],"目的":["目的","もくてき","n"],"観光":["観光","かんこう","n"],"週間":["週間","しゅうかん","ctr"],"一週間":["一週間","いっしゅうかん","nc"],"手荷物":["手荷物","てにもつ","n"],"受取":["受取","うけとり","n"],"受取所":["受取所","うけとりじょ","n"],"出":["出る","でる","v2"],"出る":["出る","でる","v2"],"申告":["申告","しんこく","vn"],"両替":["両替","りょうがえ","n"],"乗り場":["乗り場","のりば","n"],"窓側":["窓側","まどがわ","n"],"席":["席","せき","n"],"東京":["東京","とうきょう","n"],"東京駅":["東京駅","とうきょうえき","n"],"指定":["指定","してい","n"],"指定席":["指定席","していせき","n"],"自由":["自由","じゆう","ana"],"号車":["号車","ごうしゃ","n"],"自由席":["自由席","じゆうせき","n"],"何号車":["何号車","なんごうしゃ","nc"],"新幹線":["新幹線","しんかんせん","n"],"京都":["京都","きょうと","n"],"並ん":["並ぶ","ならぶ","v1"],"並ぶ":["並ぶ","ならぶ","v1"],"座れ":["座る","すわる","v1"],"座れる":["座れる","すわれる","v2"],"座る":["座る","すわる","v1"],"私":["私","わたし","pron"],"思う":["思う","おもう","v1"],"乗り遅れ":["乗り遅れる","のりおくれる","v2"],"乗り遅れる":["乗り遅れる","のりおくれる","v2"],"大きい":["大きい","おおきい","ai"],"置く":["置く","おく","v1"],"場所":["場所","ばしょ","n"],"駅弁":["駅弁","えきべん","n"],"売っ":["売る","うる","v1"],"売る":["売る","うる","v1"],"発車":["発車","はっしゃ","vn"],"忘れ物":["忘れ物","わすれもの","n"],"注意":["注意","ちゅうい","vn"],"部屋":["部屋","へや","n"],"案内":["案内","あんない","vn"],"夕食":["夕食","ゆうしょく","n"],"六":["六","ろく","num"],"六時":["六時","ろくじ","nc"],"布団":["布団","ふとん","n"],"敷い":["敷く","しく","v1"],"敷く":["敷く","しく","v1"],"浴衣":["浴衣","ゆかた","n"],"着":["着る","きる","v2"],"着る":["着る","きる","v2"],"着方":["着方","きかた","n"],"風呂":["風呂","ふろ","n"],"入れ":["入れる","いれる","v2"],"入れる":["入れる","いれる","v2"],"入る":["入る","はいる","v1"],"貸切":["貸切","かしきり","n"],"貸切風呂":["貸切風呂","かしきりぶろ","n"],"男":["男","おとこ","n"],"湯":["湯","ゆ","n"],"男湯":["男湯","おとこゆ","n"],"体":["体","からだ","n"],"洗っ":["洗う","あらう","v1"],"洗う":["洗う","あらう","v1"],"入っ":["入る","はいる","v1"],"お湯":["お湯","おゆ","n"],"大広間":["大広間","おおひろま","n"],"用意":["用意","ようい","vn"],"薬局":["薬局","やっきょく","n"],"風邪":["風邪","かぜ","n"],"風邪薬":["風邪薬","かぜぐすり","n"],"頭":["頭","あたま","n"],"痛い":["痛い","いたい","ai"],"熱":["熱","ねつ","n"],"昨日":["昨日","きのう","n"],"調子":["調子","ちょうし","n"],"薬":["薬","くすり","n"],"日":["日","にち","ctr"],"三":["三","さん","num"],"食後":["食後","しょくご","n"],"飲ん":["飲む","のむ","v1"],"飲む":["飲む","のむ","v1"],"一日":["一日","いちにち","nc"],"三回":["三回","さんかい","nc"],"眠く":["眠い","ねむい","ai"],"眠い":["眠い","ねむい","ai"],"話せる":["話せる","はなせる","v2"],"医者":["医者","いしゃ","n"],"救急":["救急","きゅうきゅう","n"],"呼ん":["呼ぶ","よぶ","v1"],"呼ぶ":["呼ぶ","よぶ","v1"],"救急車":["救急車","きゅうきゅうしゃ","n"],"足":["足","あし","n"],"保険":["保険","ほけん","n"],"交番":["交番","こうばん","n"],"間違え":["間違える","まちがえる","v2"],"間違える":["間違える","まちがえる","v2"],"逃し":["逃す","のがす","v1"],"逃す":["逃す","のがす","v1"],"充電":["充電","じゅうでん","n"],"切れ":["切れる","きれる","v2"],"切れる":["切れる","きれる","v2"],"紙":["紙","かみ","n"],"書い":["書く","かく","v1"],"書く":["書く","かく","v1"],"盗ま":["盗む","ぬすむ","v1"],"盗む":["盗む","ぬすむ","v1"],"大使館":["大使館","たいしかん","n"],"連絡":["連絡","れんらく","vn"],"止め":["止める","とめる","v2"],"止める":["止める","とめる","v2"],"開け":["開ける","あける","v2"],"開ける":["開ける","あける","v2"],"急い":["急ぐ","いそぐ","v1"],"急ぐ":["急ぐ","いそぐ","v1"],"領収":["領収","りょうしゅう","n"],"領収書":["領収書","りょうしゅうしょ","n"],"高速":["高速","こうそく","n"],"使っ":["使う","つかう","v1"],"使う":["使う","つかう","v1"],"辺":["辺","へん","n"],"店":["店","みせ","n"],"有名":["有名","ゆうめい","ana"],"名物":["名物","めいぶつ","n"],"地元":["地元","じもと","n"],"安く":["安い","やすい","ai"],"安い":["安い","やすい","ai"],"行け":["行く","いく","v1"],"行ける":["行ける","いける","v2"],"週末":["週末","しゅうまつ","n"],"混ん":["混む","こむ","v1"],"混む":["混む","こむ","v1"],"客":["客","きゃく","n"],"行か":["行く","いく","v1"],"観光客":["観光客","かんこうきゃく","n"],"肉":["肉","にく","n"],"魚":["魚","さかな","n"],"食べ":["食べる","たべる","v2"],"食べる":["食べる","たべる","v2"],"出汁":["出汁","だし","n"],"豚肉":["豚肉","ぶたにく","n"],"抜き":["抜き","ぬき","n"],"使い方":["使い方","つかいかた","n"],"食券機":["食券機","しょっけんき","n"],"辛":["辛い","つらい","ai"],"選べ":["選ぶ","えらぶ","v1"],"選べる":["選べる","えらべる","v2"],"辛さ":["辛さ","からさ","n"],"選ぶ":["選ぶ","えらぶ","v1"],"待ち":["待つ","まつ","v1"],"お待ち":["お待ち","おまち","n"],"料理":["料理","りょうり","vn"],"同じ":["同じ","おなじ","pre"],"今日":["今日","きょう","n"],"暑い":["暑い","あつい","ai"],"寒く":["寒い","さむい","ai"],"寒い":["寒い","さむい","ai"],"天気":["天気","てんき","n"],"本当に":["本当に","ほんとうに","adv"],"蒸し暑い":["蒸し暑い","むしあつい","ai"],"降り":["降りる","おりる","v2"],"降りる":["降りる","おりる","v2"],"降る":["降る","ふる","v1"],"梅雨":["梅雨","つゆ","n"],"桜":["桜","さくら","n"],"咲い":["咲く","さく","v1"],"咲く":["咲く","さく","v1"],"花見":["花見","はなみ","n"],"紅葉":["紅葉","こうよう","n"],"季節":["季節","きせつ","n"],"上手":["上手","じょうず","ana"],"国":["国","くに","n"],"勉強":["勉強","べんきょう","vn"],"高校":["高校","こうこう","n"],"四":["四","よん","num"],"年間":["年間","ねんかん","ctr"],"四年間":["四年間","よねんかん","nc"],"忘れ":["忘れる","わすれる","v2"],"忘れる":["忘れる","わすれる","v2"],"納豆":["納豆","なっとう","n"],"興味":["興味","きょうみ","n"],"持っ":["持つ","もつ","v1"],"好き":["好き","すき","ana"],"ご飯":["ご飯","ごはん","n"],"美味しく":["美味しい","おいしい","ai"],"優しい":["優しい","やさしい","ai"],"食べ物":["食べ物","たべもの","n"],"口":["口","くち","n"],"合い":["合う","あう","v1"],"合う":["合う","あう","v1"],"隣":["隣","となり","n"],"住ん":["住む","すむ","v1"],"住む":["住む","すむ","v1"],"日本酒":["日本酒","にほんしゅ","n"],"辛口":["辛口","からくち","n"],"甘口":["甘口","あまくち","n"],"注ぎ":["注ぐ","つぐ","v1"],"注ぐ":["注ぐ","つぐ","v1"],"酒":["酒","さけ","n"],"強い":["強い","つよい","ai"],"強く":["強い","つよい","ai"],"一杯":["一杯","いっぱい","nc"],"出会い":["出会い","であい","n"],"趣味":["趣味","しゅみ","n"],"音楽":["音楽","おんがく","n"],"聴き":["聴く","きく","v1"],"聴く":["聴く","きく","v1"],"関係":["関係","かんけい","n"],"IT関係":["IT関係","あいてぃーかんけい","n"],"忙しい":["忙しい","いそがしい","ai"],"予定":["予定","よてい","n"],"北海道":["北海道","ほっかいどう","n"],"知っ":["知る","しる","v1"],"面白い":["面白い","おもしろい","ai"],"残念":["残念","ざんねん","ana"],"楽しかっ":["楽しい","たのしい","ai"],"楽しい":["楽しい","たのしい","ai"],"お話":["お話","おはなし","n"],"交換":["交換","こうかん","vn"],"会い":["会う","あう","v1"],"会う":["会う","あう","v1"],"楽しん":["楽しむ","たのしむ","v1"],"楽しむ":["楽しむ","たのしむ","v1"],"今度":["今度","こんど","n"],"お先に":["お先に","おさきに","adv"],"元気":["元気","げんき","ana"],"切っ":["切る","きる","v1"],"切る":["切る","きる","v1"],"短め":["短め","みじかめ","ana"],"温度":["温度","おんど","n"],"来週":["来週","らいしゅう","n"],"月曜日":["月曜日","げつようび","n"],"運転":["運転","うんてん","n"],"運転手":["運転手","うんてんしゅ","n"],"初めて":["初めて","はじめて","adv"],"家族":["家族","かぞく","n"],"何人":["何人","なんにん","nc"],"兄弟":["兄弟","きょうだい","n"],"姉":["姉","あね","n"],"一人":["一人","ひとり","nc"],"結婚":["結婚","けっこん","vn"],"飼っ":["飼う","かう","v1"],"飼う":["飼う","かう","v1"],"犬":["犬","いぬ","n"],"一人暮らし":["一人暮らし","ひとりぐらし","n"],"両親":["両親","りょうしん","n"],"出身":["出身","しゅっしん","n"],"氷":["氷","こおり","n"],"少なめ":["少なめ","すくなめ","n"],"受け取り":["受け取り","うけとり","n"],"伺い":["伺う","うかがう","v1"],"伺う":["伺う","うかがう","v1"],"淹":["淹","淹","n"],"淹れ":["淹れる","いれる","v2"],"淹れる":["淹れる","いれる","v2"],"禁煙席":["禁煙席","きんえんせき","n"],"雰囲気":["雰囲気","ふんいき","n"],"使え":["使える","つかえる","v2"],"使える":["使える","つかえる","v2"],"座っ":["座る","すわる","v1"],"時間":["時間","じかん","n"],"制限":["制限","せいげん","n"],"時間制限":["時間制限","じかんせいげん","n"],"先":["先","さき","n"],"横":["横","よこ","n"],"待た":["待つ","まつ","v1"],"お客様":["お客様","おきゃくさま","n"],"待たせ":["待たせる","またせる","v2"],"待たせる":["待たせる","またせる","v2"],"返却":["返却","へんきゃく","n"],"返却口":["返却口","へんきゃくぐち","n"],"前":["前","まえ","n"],"追加":["追加","ついか","n"],"雑炊":["雑炊","ぞうすい","n"],"選び":["選ぶ","えらぶ","v1"],"飲み物":["飲み物","のみもの","n"],"お下げ":["お下げ","おさげ","n"],"下げ":["下げる","さげる","v2"],"下げる":["下げる","さげる","v2"],"食事":["食事","しょくじ","n"],"量":["量","りょう","n"],"足り":["足りる","たりる","v2"],"足りる":["足りる","たりる","v2"],"お決まり":["お決まり","おきまり","n"],"決まり":["決まる","きまる","v1"],"決まる":["決まる","きまる","v1"],"揃い":["揃う","そろう","v1"],"揃う":["揃う","そろう","v1"],"もう少し":["もう少し","もうすこし","adv"],"後で":["後で","あとで","adv"],"人前":["人前","にんまえ","ctr"],"一人前":["一人前","いちにんまえ","nc"],"全部":["全部","ぜんぶ","n"],"美味しかっ":["美味しい","おいしい","ai"],"お作り":["お作り","おつくり","n"],"作り":["作る","つくる","v1"],"作る":["作る","つくる","v1"],"溶き":["溶く","とく","v1"],"溶く":["溶く","とく","v1"],"一つ":["一つ","ひとつ","n"],"火":["火","ひ","n"],"通っ":["通る","とおる","v1"],"通る":["通る","とおる","v1"],"割下":["割下","わりした","n"],"足し":["足す","たす","v1"],"足す":["足す","たす","v1"],"弱め":["弱める","よわめる","v2"],"弱める":["弱める","よわめる","v2"],"自分":["自分","じぶん","n"],"作っ":["作る","つくる","v1"],"取り":["取る","とる","v1"],"取る":["取る","とる","v1"],"野菜":["野菜","やさい","n"],"ポン酢":["ポン酢","ぽんず","n"],"お鍋":["お鍋","おなべ","n"],"熱い":["熱い","あつい","ai"],"お気":["お気","おき","n"],"鍋":["鍋","なべ","n"],"甲殻":["甲殻","こうかく","n"],"甲殻類":["甲殻類","こうかくるい","n"],"生もの":["生もの","なまもの","n"],"先付け":["先付け","さきづけ","n"],"最後":["最後","さいご","n"],"食べれ":["食べる","たべる","v2"],"大将":["大将","たいしょう","n"],"最高":["最高","さいこう","n"],"状態":["状態","じょうたい","n"],"傷":["傷","きず","n"],"傷あり":["傷あり","きずあり","n"],"英語版":["英語版","えいごばん","n"],"確認":["確認","かくにん","vn"],"在庫":["在庫","ざいこ","n"],"在庫切れ":["在庫切れ","ざいこぎれ","n"],"取り置き":["取り置き","とりおき","n"],"取り置く":["取り置く","とりおく","v1"],"最新":["最新","さいしん","n"],"最新弾":["最新弾","さいしんだん","n"],"付き":["付き","つき","n"],"点":["点","てん","ctr"],"限り":["限り","かぎり","n"],"お一人様":["お一人様","おひとりさま","n"],"一点":["一点","いってん","nc"],"抽選":["抽選","ちゅうせん","n"],"販売":["販売","はんばい","n"],"申し込み":["申し込み","もうしこみ","n"],"入荷":["入荷","にゅうか","vn"],"完売":["完売","かんばい","vn"],"定価":["定価","ていか","n"],"当選":["当選","とうせん","vn"],"身分":["身分","みぶん","n"],"提示":["提示","ていじ","vn"],"方":["方","かた","n"],"身分証":["身分証","みぶんしょう","n"],"開封":["開封","かいふう","n"],"開封済み":["開封済み","かいふうずみ","n"],"出かけ":["出かける","でかける","v2"],"出かける":["出かける","でかける","v2"],"待ち合わせ":["待ち合わせ","まちあわせ","n"],"遅れ":["遅れる","おくれる","v2"],"遅れる":["遅れる","おくれる","v2"],"割り勘":["割り勘","わりかん","n"],"彼氏":["彼氏","かれし","n"],"付き合っ":["付き合う","つきあう","v1"],"付き合う":["付き合う","つきあう","v1"],"か月":["か月","かげつ","ctr"],"三か月":["三か月","さんかげつ","nc"],"服":["服","ふく","n"],"似合っ":["似合う","にあう","v1"],"似合う":["似合う","にあう","v1"],"送り":["送る","おくる","v1"],"送る":["送る","おくる","v1"],"着い":["着く","つく","v1"],"着く":["着く","つく","v1"],"知り合い":["知り合う","しりあう","v1"],"知り合う":["知り合う","しりあう","v1"],"合コン":["合コン","ごうこん","n"],"背":["背","せ","n"],"高い":["高い","たかい","ai"],"髪":["髪","かみ","n"],"短く":["短い","みじかい","ai"],"短い":["短い","みじかい","ai"],"十":["十","じゅう","num"],"代":["代","だい","ctr"],"後半":["後半","こうはん","n"],"二十代":["二十代","にじゅうだい","nc"],"お母さん":["お母さん","おかあさん","n"],"似":["似る","にる","v2"],"似る":["似る","にる","v2"],"赤い":["赤い","あかい","ai"],"人見知り":["人見知り","ひとみしり","n"],"明るい":["明るい","あかるい","ai"],"性格":["性格","せいかく","n"],"若く":["若い","わかい","ai"],"若い":["若い","わかい","ai"],"見え":["見える","みえる","v2"],"見える":["見える","みえる","v2"],"細く":["細い","ほそい","ai"],"細い":["細い","ほそい","ai"],"厳しい":["厳しい","きびしい","ai"],"来月":["来月","らいげつ","n"],"選挙":["選挙","せんきょ","n"],"投票":["投票","とうひょう","vn"],"政党":["政党","せいとう","n"],"支持":["支持","しじ","n"],"総理":["総理","そうり","n"],"大臣":["大臣","だいじん","n"],"誰":["誰","だれ","pron"],"政治":["政治","せいじ","n"],"税金":["税金","ぜいきん","n"],"上がる":["上がる","あがる","v1"],"内閣":["内閣","ないかく","n"],"下がっ":["下がる","さがる","v1"],"下がる":["下がる","さがる","v1"],"自民党":["自民党","じみんとう","n"],"長く":["長い","ながい","ai"],"長い":["長い","ながい","ai"],"政権":["政権","せいけん","n"],"担っ":["担う","になう","v1"],"担う":["担う","になう","v1"],"若者":["若者","わかもの","n"],"低い":["低い","ひくい","ai"],"八":["八","はち","num"],"歳":["歳","さい","ctr"],"十八歳":["十八歳","じゅうはっさい","nc"],"思い":["思う","おもう","v1"],"賛成":["賛成","さんせい","n"],"難しい":["難しい","むずかしい","ai"],"問題":["問題","もんだい","n"],"物価":["物価","ぶっか","n"],"対策":["対策","たいさく","n"],"必要":["必要","ひつよう","ana"],"国会":["国会","こっかい","n"],"議論":["議論","ぎろん","vn"],"知事":["知事","ちじ","n"],"勝ち":["勝つ","かつ","v1"],"勝つ":["勝つ","かつ","v1"],"駅前":["駅前","えきまえ","n"],"演説":["演説","えんぜつ","vn"],"区役所":["区役所","くやくしょ","n"],"転入":["転入","てんにゅう","n"],"出し":["出す","だす","v1"],"出す":["出す","だす","v1"],"住民":["住民","じゅうみん","n"],"通":["通","つう","ctr"],"一通":["一通","いっつう","nc"],"在留":["在留","ざいりゅう","n"],"書類":["書類","しょるい","n"],"書き方":["書き方","かきかた","n"],"番号":["番号","ばんごう","n"],"番":["番","ばん","ctr"],"窓口":["窓口","まどぐち","n"],"何番":["何番","なんばん","nc"],"呼ば":["呼ぶ","よぶ","v1"],"税":["税","ぜい","n"],"年金":["年金","ねんきん","n"],"聞き":["聞く","きく","v1"],"聞く":["聞く","きく","v1"],"国民":["国民","こくみん","n"],"健康":["健康","けんこう","ana"],"入り":["入る","はいる","v1"],"アメリカ大使館":["アメリカ大使館","あめりかたいしかん","n"],"更新":["更新","こうしん","vn"],"締め切り":["締め切り","しめきり","n"],"証明":["証明","しょうめい","n"],"手続き":["手続き","てつづき","n"],"予報":["予報","よほう","n"],"明日":["明日","あした","n"],"雨":["雨","あめ","n"],"傘":["傘","かさ","n"],"台風":["台風","たいふう","n"],"雪":["雪","ゆき","n"],"降っ":["降る","ふる","v1"],"晴れる":["晴れる","はれる","v2"],"花粉":["花粉","かふん","n"],"花粉症":["花粉症","かふんしょう","n"],"熱中":["熱中","ねっちゅう","n"],"熱中症":["熱中症","ねっちゅうしょう","n"],"気温":["気温","きおん","n"],"五":["五","ご","num"],"度":["度","ど","ctr"],"最高気温":["最高気温","さいこうきおん","n"],"三十五度":["三十五度","さんじゅうごど","nc"],"前髪":["前髪","まえがみ","n"],"眉毛":["眉毛","まゆげ","n"],"長":["長い","ながい","ai"],"減らし":["減らす","へらす","v1"],"減らす":["減らす","へらす","v1"],"結べる":["結べる","むすべる","v2"],"残し":["残す","のこす","v1"],"残す":["残す","のこす","v1"],"後ろ":["後ろ","うしろ","n"],"感じ":["感じ","かんじ","n"],"形":["形","かたち","n"],"整え":["整える","ととのえる","v2"],"整える":["整える","ととのえる","v2"],"本":["本","ほん","n"],"何本":["何本","なんぼん","nc"],"甘皮":["甘皮","あまかわ","n"],"乾く":["乾く","かわく","v1"],"欠け":["欠ける","かける","v2"],"欠ける":["欠ける","かける","v2"],"直し":["直す","なおす","v1"],"直す":["直す","なおす","v1"],"肌":["肌","はだ","n"],"湿疹":["湿疹","しっしん","n"],"乾燥":["乾燥","かんそう","vn"],"三日前":["三日前","みっかまえ","n"],"虫":["虫","むし","n"],"刺さ":["刺す","さす","v1"],"刺す":["刺す","さす","v1"],"日焼け":["日焼け","ひやけ","n"],"塗り薬":["塗り薬","ぬりぐすり","n"],"塗れ":["塗る","ぬる","v1"],"塗る":["塗る","ぬる","v1"],"広がっ":["広がる","ひろがる","v1"],"広がる":["広がる","ひろがる","v1"],"敏感":["敏感","びんかん","ana"],"初診":["初診","しょしん","n"],"石鹸":["石鹸","せっけん","n"],"跡":["跡","あと","n"],"残り":["残る","のこる","v1"],"残る":["残る","のこる","v1"],"診":["診る","みる","v2"],"診る":["診る","みる","v2"],"三十八度":["三十八度","さんじゅうはちど","nc"],"咳":["咳","せき","n"],"喉":["喉","のど","n"],"壊し":["壊す","こわす","v1"],"壊す":["壊す","こわす","v1"],"吐き気":["吐き気","はきけ","n"],"大きく":["大きい","おおきい","ai"],"息":["息","いき","n"],"吸っ":["吸う","すう","v1"],"吸う":["吸う","すう","v1"],"問診":["問診","もんしん","n"],"記入":["記入","きにゅう","n"],"今":["今","いま","n"],"処方箋":["処方箋","しょほうせん","n"],"休ん":["休む","やすむ","v1"],"休む":["休む","やすむ","v1"],"診断":["診断","しんだん","n"],"治り":["治る","なおる","v1"],"治る":["治る","なおる","v1"],"念":["念","ねん","n"],"検査":["検査","けんさ","vn"],"六十分":["六十分","ろくじゅっぷん","nc"],"凝っ":["凝る","こる","v1"],"凝る":["凝る","こる","v1"],"肩":["肩","かた","n"],"首":["首","くび","n"],"腰":["腰","こし","n"],"力":["力","ちから","n"],"加減":["加減","かげん","n"],"強め":["強める","つよめる","v2"],"強める":["強める","つよめる","v2"],"伏せ":["伏せ","ふせ","n"],"うつ伏せ":["うつ伏せ","うつぶせ","n"],"仰向け":["仰向け","あおむけ","n"],"着替え":["着替える","きがえる","v2"],"着替える":["着替える","きがえる","v2"],"足つぼ":["足つぼ","あしつぼ","n"],"延長":["延長","えんちょう","n"],"寝":["寝る","ねる","v2"],"寝る":["寝る","ねる","v2"],"軽く":["軽い","かるい","ai"],"軽い":["軽い","かるい","ai"],"利用":["利用","りよう","n"],"貼ら":["貼る","はる","v1"],"貼る":["貼る","はる","v1"],"支払い":["支払い","しはらい","n"],"機械":["機械","きかい","n"],"百":["百","ひゃく","num"],"百グラム":["百グラム","ひゃくぐらむ","nc"],"刺身":["刺身","さしみ","n"],"三人前":["三人前","さんにんまえ","nc"],"国産":["国産","こくさん","n"],"賞味":["賞味","しょうみ","n"],"期限":["期限","きげん","n"],"試食":["試食","ししょく","vn"],"保冷":["保冷","ほれい","n"],"豆腐":["豆腐","とうふ","n"],"売り場":["売り場","うりば","n"],"旬":["旬","しゅん","n"],"得":["得る","える","v2"],"地下":["地下","ちか","n"],"紳士":["紳士","しんし","n"],"階":["階","かい","ctr"],"何階":["何階","なんがい","nc"],"手提げ袋":["手提げ袋","てさげぶくろ","n"],"化粧":["化粧","けしょう","n"],"化粧品":["化粧品","けしょうひん","n"],"日持ち":["日持ち","ひもち","n"],"お菓子":["お菓子","おかし","n"],"配送":["配送","はいそう","n"],"届け":["届ける","とどける","v2"],"届ける":["届ける","とどける","v2"],"福袋":["福袋","ふくぶくろ","n"],"売り":["売る","うる","v1"],"開店":["開店","かいてん","n"],"海外":["海外","かいがい","n"],"箱":["箱","はこ","n"],"小分け":["小分け","こわけ","n"],"寒かっ":["寒い","さむい","ai"],"静か":["静か","しずか","ana"],"猫":["猫","ねこ","n"],"匹":["匹","ひき","ctr"],"二匹":["二匹","にひき","nc"],"着き":["着く","つく","v1"],"友達":["友達","ともだち","n"],"家":["家","いえ","n"],"飲み":["飲む","のむ","v1"],"乗り":["乗る","のる","v1"],"乗る":["乗る","のる","v1"],"温泉":["温泉","おんせん","n"],"寿司":["寿司","すし","n"],"もう一度":["もう一度","もういちど","adv"],"言っ":["言う","いう","v1"],"田中":["田中","たなか","n"],"高く":["高い","たかい","ai"],"鼻":["鼻","はな","n"],"彼女":["彼女","かのじょ","pron"],"目":["目","め","n"],"大好き":["大好き","だいすき","ana"],"撮ら":["撮る","とる","v1"],"少々":["少々","しょうしょう","adv"],"暇":["暇","ひま","n"],"行く行く":["行く行く","ゆくゆく","adv"],"速い":["速い","はやい","ai"],"富士山":["富士山","ふじさん","n"],"一番":["一番","いちばん","n"],"山":["山","やま","n"],"夏":["夏","なつ","n"],"冬":["冬","ふゆ","n"],"集合":["集合","しゅうごう","n"],"十時":["十時","じゅうじ","nc"],"日曜日":["日曜日","にちようび","n"],"土曜日":["土曜日","どようび","n"],"奈良":["奈良","なら","n"],"歯":["歯","は","n"],"磨き":["磨く","みがく","v1"],"磨く":["磨く","みがく","v1"],"終わっ":["終わる","おわる","v1"],"終わる":["終わる","おわる","v1"],"映画":["映画","えいが","n"],"買い物":["買い物","かいもの","vn"],"お寺":["お寺","おてら","n"],"抹茶":["抹茶","まっちゃ","n"],"電話":["電話","でんわ","vn"],"話せ":["話せる","はなせる","v2"],"母":["母","はは","n"],"手伝っ":["手伝う","てつだう","v1"],"手伝う":["手伝う","てつだう","v1"],"申し":["申す","もうす","v1"],"申す":["申す","もうす","v1"],"早く":["早い","はやい","ai"],"早い":["早い","はやい","ai"],"夜":["夜","よる","n"],"歩か":["歩く","あるく","v1"],"撮り":["撮る","とる","v1"],"お茶":["お茶","おちゃ","n"],"帰ら":["帰る","かえる","v1"],"帰る":["帰る","かえる","v1"],"起き":["起きる","おきる","v2"],"起きる":["起きる","おきる","v2"],"高":["高い","たかい","ai"],"着物":["着物","きもの","n"],"帰り":["帰る","かえる","v1"],"行こ":["行く","いく","v1"],"来年":["来年","らいねん","n"],"美味し":["美味しい","おいしい","ai"],"噂":["噂","うわさ","n"],"会社":["会社","かいしゃ","n"],"辞める":["辞める","やめる","v2"],"毎朝":["毎朝","まいあさ","n"],"飲ま":["飲む","のむ","v1"],"弟":["弟","おとうと","n"],"試験":["試験","しけん","n"],"遊ぶ":["遊ぶ","あそぶ","v1"],"先輩":["先輩","せんぱい","n"],"誘い":["誘い","さそい","n"],"冷め":["冷める","さめる","v2"],"冷める":["冷める","さめる","v2"],"登り":["登る","のぼる","v1"],"登る":["登る","のぼる","v1"],"泣か":["泣く","なく","v1"],"泣く":["泣く","なく","v1"],"彼":["彼","かれ","pron"],"話":["話","はなし","n"],"聞い":["聞く","きく","v1"],"笑わ":["笑う","わらう","v1"],"笑う":["笑う","わらう","v1"],"練習":["練習","れんしゅう","vn"],"負ける":["負ける","まける","v2"],"集まっ":["集まる","あつまる","v1"],"集まる":["集まる","あつまる","v1"],"遅刻":["遅刻","ちこく","vn"],"何度":["何度","なんど","nc"],"上司":["上司","じょうし","n"],"命令":["命令","めいれい","n"],"従わ":["従う","したがう","v1"],"従う":["従う","したがう","v1"],"得る":["得る","える","v2"],"中止":["中止","ちゅうし","vn"],"夢":["夢","ゆめ","n"],"実現":["実現","じつげん","vn"],"毎日":["毎日","まいにち","n"],"努力":["努力","どりょく","n"],"事故":["事故","じこ","n"],"原因":["原因","げんいん","n"],"調べる":["調べる","しらべる","v2"],"調査":["調査","ちょうさ","n"],"行わ":["行う","おこなう","v1"],"行う":["行う","おこなう","v1"],"窓":["窓","まど","n"],"子ども":["子ども","こども","n"],"母親":["母親","ははおや","n"],"顔":["顔","かお","n"],"泣き":["泣く","なく","v1"],"提案":["提案","ていあん","n"],"斬新":["斬新","ざんしん","ana"],"両国":["両国","りょうこく","n"],"依然として":["依然として","いぜんとして","adv"],"緊張":["緊張","きんちょう","vn"],"長年":["長年","ながねん","n"],"実":["実","み","n"],"結び":["結ぶ","むすぶ","v1"],"結ぶ":["結ぶ","むすぶ","v1"],"研究":["研究","けんきゅう","n"],"認め":["認める","みとめる","v2"],"認める":["認める","みとめる","v2"],"件":["件","けん","n"],"一応":["一応","いちおう","adv"],"頼ま":["頼む","たのむ","v1"],"頼む":["頼む","たのむ","v1"],"引き受け":["引き受ける","ひきうける","v2"],"引き受ける":["引き受ける","ひきうける","v2"],"製品":["製品","せいひん","n"],"開発":["開発","かいはつ","n"],"先立ち":["先立つ","さきだつ","v1"],"先立つ":["先立つ","さきだつ","v1"],"市場":["市場","しじょう","n"],"実際":["実際","じっさい","adv"],"離れ":["離れる","はなれる","v2"],"離れる":["離れる","はなれる","v2"],"言葉":["言葉","ことば","n"],"一部":["一部","いちぶ","n"],"姿":["姿","すがた","n"],"地域":["地域","ちいき","n"],"人口":["人口","じんこう","n"],"減少":["減少","げんしょう","vn"],"影響":["影響","えいきょう","n"],"新しい":["新しい","あたらしい","ai"],"制度":["制度","せいど","n"],"導入":["導入","どうにゅう","vn"],"大幅":["大幅","おおはば","ana"],"簡単":["簡単","かんたん","ana"],"説明":["説明","せつめい","n"],"味":["味","あじ","n"],"値段":["値段","ねだん","n"],"手ごろ":["手ごろ","てごろ","ana"],"人気":["人気","にんき","n"],"合格":["合格","ごうかく","n"],"引っ越し":["引っ越し","ひっこし","n"],"生活":["生活","せいかつ","n"],"区別":["区別","くべつ","n"],"会議":["会議","かいぎ","n"],"資料":["資料","しりょう","n"],"約束":["約束","やくそく","n"],"町":["町","まち","n"],"甘い":["甘い","あまい","ai"],"印刷":["印刷","いんさつ","vn"],"十分":["十分","じゅっぷん","n"],"午後":["午後","ごご","n"],"円":["円","えん","ctr"],"百円":["百円","ひゃくえん","nc"],"学校":["学校","がっこう","n"]};

/* ---------- word types + kanji stroke order ---------- */
const POS={n:["noun","名詞","n"],vn:["noun · する verb","名詞・する動詞","n"],v1:["verb · Group 1 (う-verb)","動詞・五段","v"],v2:["verb · Group 2 (る-verb)","動詞・一段","v"],vs:["verb · irregular (する)","動詞・サ変","v"],vk:["verb · irregular (来る)","動詞・カ変","v"],ai:["い-adjective","い形容詞","a"],ana:["な-adjective","な形容詞","a"],adv:["adverb","副詞","o"],pre:["pre-noun (this/that…)","連体詞","o"],conj:["conjunction","接続詞","o"],int:["expression","感動詞","o"],pron:["pronoun","代名詞","n"],num:["number","数詞","n"],nc:["number + counter","数詞＋助数詞","n"],ctr:["counter","助数詞","n"]};
const posHTML=c=>{const x=POS[c];return x?`<span class="pos ${x[2]}">${esc(x[0])} <span lang="ja">${esc(x[1])}</span></span>`:""};
const wRuby=(w,r)=>/[一-鿿]/.test(w)?`<ruby tabindex="0">${esc(w)}<rt>${esc(r)}</rt></ruby>`:esc(w);
function wbHTML(key){
 const ws=WB[key];if(!ws||!ws.length)return"";
 return `<div class="wb"><span class="wbl">Words</span>${ws.map(w=>{const [surf,base,rd,c]=w.length===4?w:[w[0],w[0],w[1],w[2]];return `<span class="wbw" lang="ja">${surf!==base?`<span class="as">${esc(surf)} →</span> `:""}<span class="w">${wRuby(base,rd)}</span> ${posHTML(c)}</span>`}).join("")}</div>`;
}
function lexOf(w){if(LEX[w])return[w,...LEX[w]];const k=Object.keys(LEX).filter(x=>x.includes(w)).sort((a,b)=>a.length-b.length)[0];return k?[k,...LEX[k]]:null}
function kanjiRow(...texts){
 const ks=[...new Set(texts.map(plain).join("").match(/[一-鿿]/g)||[])];if(!ks.length)return"";
 return `<div class="kwrap"><div class="krow"><span class="mute small">How to write:</span>${ks.map(c=>`<button class="kb" data-kw="${esc(c)}" aria-pressed="false" aria-label="Show how to write ${esc(c)}">${esc(c)}</button>`).join("")}</div><div class="kwbox"></div></div>`;
}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-kw]");if(!b)return;const w=b.closest(".kwrap");const open=b.getAttribute("aria-pressed")==="true";
 w.querySelectorAll("[data-kw]").forEach(x=>x.setAttribute("aria-pressed",String(!open&&x===b)));const box=w.querySelector(".kwbox");if(open){box.innerHTML="";return}writer(b.dataset.kw,box)});
const STK={};
async function strokes(ch){const sh=(ch.codePointAt(0)%16).toString(16);if(!STK[sh])STK[sh]=fetch("strokes/"+sh+".json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{delete STK[sh];return null});const d=await STK[sh];return d&&d[ch]}
const RMO=matchMedia("(prefers-reduced-motion: reduce)").matches;
async function writer(ch,box){
 box.innerHTML='<p class="mute small">Loading strokes…</p>';
 const d=await strokes(ch);
 if(!d){box.innerHTML=`<p class="mute small">No stroke data for ${esc(ch)} (or it couldn’t load). Try again in a moment.</p>`;return}
 const [P,N]=d;let timer=0;
 const grid='<line x1="54.5" y1="2" x2="54.5" y2="107" class="kg"/><line x1="2" y1="54.5" x2="107" y2="54.5" class="kg"/>';
 box.innerHTML=`<div class="kw"><div class="kwtop"><b class="kch" lang="ja">${esc(ch)}</b><span class="mute small">${P.length} stroke${P.length>1?"s":""}</span></div>
 <div class="kseg" role="group" aria-label="How to show it"><button data-m="anim">Animate</button><button data-m="num">Numbered</button><button data-m="trace">Trace</button></div>
 <svg class="ksvg" viewBox="0 0 109 109" role="img" aria-label="${esc(ch)}, stroke order"></svg><p class="kmsg small" aria-live="polite"></p><div class="row kact"></div>
 <p class="mute small">Stroke data: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> by Ulrich Apel, CC BY-SA 3.0.</p></div>`;
 const svg=box.querySelector("svg"),msg=box.querySelector(".kmsg"),act=box.querySelector(".kact");
 const paths=cls=>P.map(p=>`<path d="${p}" class="${cls}"/>`).join("");
 const nums=()=>N.map((n,i)=>`<text x="${n[0]}" y="${n[1]}" class="kn">${i+1}</text>`).join("");
 const setM=m=>{clearTimeout(timer);box.querySelectorAll("[data-m]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.m===m)));msg.textContent="";act.innerHTML="";svg.onpointerdown=svg.onpointermove=svg.onpointerup=svg.onpointercancel=svg.oncontextmenu=null;svg.classList.toggle("draw",m==="trace");({anim,num,trace})[m]()};
 box.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>setM(b.dataset.m));
 function anim(){
  svg.innerHTML=grid+paths("kg2")+paths("ks");const ps=[...svg.querySelectorAll(".ks")];let speed=1;
  act.innerHTML='<button class="kre">Replay</button><button class="kslow">Slower</button>';
  const run=()=>{clearTimeout(timer);ps.forEach(p=>{const L=p.getTotalLength();p.style.transition="none";p.style.strokeDasharray=L;p.style.strokeDashoffset=RMO?0:L});
   if(RMO){msg.textContent="Animation is off because your device asks for reduced motion. Use Numbered to see the order.";return}
   let i=0;const step=()=>{if(i>=ps.length){msg.textContent="Done. Now try Trace.";return}const p=ps[i],L=p.getTotalLength(),dur=Math.max(300,L*12)*speed;p.getBoundingClientRect();p.style.transition=`stroke-dashoffset ${dur}ms linear`;p.style.strokeDashoffset=0;msg.textContent=`Stroke ${i+1} of ${ps.length}`;i++;timer=setTimeout(step,dur+200*speed)};timer=setTimeout(step,300)};
  act.querySelector(".kre").onclick=()=>{speed=1;run()};act.querySelector(".kslow").onclick=()=>{speed=2.2;run()};run();
 }
 function num(){svg.innerHTML=grid+paths("ks")+nums();msg.textContent="Each number sits where that stroke starts.";}
 function trace(){
  let i=0,miss=0,guide=true;
  svg.innerHTML=grid+paths("kguide")+'<g class="kdone"></g><polyline class="ku" points=""/><circle class="khint" r="3.5" cx="-10" cy="-10"/>';
  const done=svg.querySelector(".kdone"),pl=svg.querySelector(".ku"),hint=svg.querySelector(".khint"),ref=[...svg.querySelectorAll(".kguide")];
  const ends=ref.map(p=>{const L=p.getTotalLength();return[p.getPointAtLength(0),p.getPointAtLength(L),L]});
  act.innerHTML='<button class="khb">Show next stroke</button><button class="kgd" aria-pressed="false">Hide guide</button><button class="kclr">Start over</button>';
  msg.textContent=`Draw stroke 1 of ${P.length} with your finger, mouse or trackpad.`;
  const showHint=()=>{if(i<ends.length){hint.setAttribute("cx",ends[i][0].x);hint.setAttribute("cy",ends[i][0].y)}};
  act.querySelector(".khb").onclick=()=>{if(i>=P.length)return;showHint();const g=ref[i].cloneNode();g.setAttribute("class","kpeek");done.appendChild(g);setTimeout(()=>g.remove(),1400)};
  act.querySelector(".kgd").onclick=e=>{guide=!guide;svg.classList.toggle("noguide",!guide);e.target.setAttribute("aria-pressed",String(!guide))};
  act.querySelector(".kclr").onclick=()=>{svg.classList.remove("noguide");trace()};
  kPen(svg,pl,()=>i<P.length,(a,b)=>{
   const [s0,t0,L]=ends[i],dd=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),tol=L<15?16:Math.min(24,Math.max(15,L*.3));
   if(dd(a,s0)<tol&&(dd(b,t0)<tol+4||L<15)){const g=ref[i].cloneNode();g.setAttribute("class","ks");done.appendChild(g);pl.setAttribute("points","");hint.setAttribute("cx",-10);i++;
    msg.textContent=i>=P.length?(miss?`Done, with ${miss} retr${miss>1?"ies":"y"}. Hide the guide and try it from memory.`:"Perfect: right order and direction. Hide the guide and try from memory."):`Good. Now stroke ${i+1} of ${P.length}.`;buzz(12)}
   else{miss++;buzz([30,40,30]);pl.classList.add("bad");msg.textContent=dd(a,t0)<tol&&dd(b,s0)<tol?"Right stroke, wrong direction. Strokes run top to bottom and left to right.":`That isn’t stroke ${i+1}. The red dot shows where it starts.`;showHint()}
  });
 }
 setM("anim");
}
function qHTML(q){return `<p class="jins">${esc(JINS[q.k][0])}<br><span class="mute small">${esc(JINS[q.k][1])}</span></p>${q.p?`<div class="passage">${esc(q.p)}</div>`:""}<p class="jq">${esc(q.s).replace(/\[\[(.+?)\]\]/g,"<u>$1</u>")}</p>`}
function mcReview(it){
 const q=J[it.mcq.lv][it.mcq.i],ord=shuffle(q.o.map((_,j)=>j));
 T.innerHTML=head("place","JLPT N"+it.mcq.lv+" · review")+qHTML(q)+`<div class="opts">${ord.map(j=>`<button data-o="${j}">${esc(q.o[j])}</button>`).join("")}</div><div id="rev"></div></div></div>`;
 T.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=+b.dataset.o===q.a;
  box.querySelectorAll("button").forEach(x=>{if(+x.dataset.o===q.a)x.classList.add("right")});if(!ok)b.classList.add("bad");
  $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b>${esc(q.ex)}${wbHTML("j:"+it.mcq.lv+":"+it.mcq.i)}</div>`+(ok?`<div class="grades" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-g="3">Good<small>${preview(it.id,3)}</small></button><button data-g="4">Easy<small>${preview(it.id,4)}</small></button></div>`:`<p class="small mute" style="margin-top:12px">It comes back later in this session until you get it right.</p><div class="grades" style="grid-template-columns:1fr"><button class="pri" data-g="1">Got it, show me again later</button></div>`);
  T.querySelectorAll("[data-g]").forEach(x=>x.onclick=()=>{const g=+x.dataset.g;grade(it.id,g);if(g<=2)Q.splice(Math.min(Q.length,3+Math.floor(Math.random()*3)),0,{id:it.id,kind:"rev"});next()});
 });
}
function runMock(lv){
 const L=$("#v-library"),qs=J[lv];let i=0,score=0;const missed=[];
 const shell=(right,body)=>{L.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Lessons</button></div><div class="card"><div class="ctop place"><span>JLPT N${lv} mini mock</span><span>${right}</span></div><div class="cbody">${body}</div></div>`;$("#back").onclick=renderLibrary;window.scrollTo(0,0)};
 const ask=()=>{
  if(i>=qs.length)return finish();
  const q=qs[i],ord=shuffle(q.o.map((_,j)=>j));
  shell(`Question ${i+1} of ${qs.length}`,qHTML(q)+`<div class="opts">${ord.map(j=>`<button data-o="${j}">${esc(q.o[j])}</button>`).join("")}</div><div id="rev"></div>`);
  L.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=+b.dataset.o===q.a;
   box.querySelectorAll("button").forEach(x=>{if(+x.dataset.o===q.a)x.classList.add("right")});if(!ok){b.classList.add("bad");missed.push(i);const id="j-"+lv+"-"+i;registerJ(id);grade(id,1)}else score++;
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not quite · added to your reviews"}</b>${esc(q.ex)}${wbHTML("j:"+lv+":"+i)}</div><div class="row"><button class="pri" id="nx">${i+1<qs.length?"Next":"See my score"}</button></div>`;
   $("#nx").onclick=()=>{i++;ask()};$("#nx").focus();
  });
 };
 const finish=()=>{
  const prev=S.jScores[lv];S.jScores[lv]={best:Math.max(score,prev?prev.best:0),last:score,date:ymd(),of:qs.length};save();
  shell(`${score} / ${qs.length}`,`<p class="prompt">N${lv} score: ${score} / ${qs.length}</p><p class="mute">${score===qs.length?"Perfect. Try the next level up, or a full mock test.":score>=6?"Good. You're around this level; review the misses below.":"This level is a stretch right now. Review the misses, and try the level below."}</p>
   ${missed.length?`<h3>To review</h3>${missed.map(k=>{const q=qs[k];return `<div class="drow"><span></span><div><div class="j">${esc(q.o[q.a])}</div><div class="m">${esc(q.s.replace(/\[\[|\]\]/g,""))} · ${esc(q.ex)}</div></div><span></span></div>`}).join("")}<p class="small mute">These are in your reviews now and stay until you get them right.</p>`:""}
   <div class="row"><button class="red" id="again">Retake</button><a class="btn" href="https://nihonez.com/jlpt-n${lv}-test" target="_blank" rel="noopener">Full N${lv} mock tests (Nihonez) <i class="ic i-external-link"></i></a><button id="al">Back</button></div>`);
  $("#again").onclick=()=>runMock(lv);$("#al").onclick=renderLibrary;
 };
 ask();
}
const NMLIST={5:["grammar","kanji","vocabulary"],4:["grammar","kanji","vocabulary"],3:["grammar","kanji","vocabulary"],2:["kanji","vocabulary"],1:["kanji","vocabulary"]};
function jlptHTML(){
 return `<h2>JLPT practice</h2><p class="mute small">Mini mocks use original questions in the real JLPT formats (kanji reading, kanji writing, word in context, paraphrase, grammar, ★ sentence order, reading). Real past papers are copyrighted, so for full-length tests and study lists use the linked free sites.</p>
 <div class="scroll"><table class="stack gl"><thead><tr><th>Level</th><th>Mini mock</th><th>Your score</th><th>Practice elsewhere</th></tr></thead><tbody>${[5,4,3,2,1].map(l=>{const sc=S.jScores[l];return `<tr><td><b>N${l}</b><div class="m">${LVNAME[l]}</div></td><td><button data-mock="${l}">Start · ${J[l].length} questions</button></td><td>${sc?`<b>Best ${sc.best}/${sc.of}</b><div class="m">Last ${sc.last}/${sc.of} · ${esc(sc.date)}</div>`:'<span class="mute">—</span>'}</td><td class="links"><a href="https://nihonez.com/jlpt-n${l}-test" target="_blank" rel="noopener">Full mock tests <i class="ic i-external-link"></i></a>${NMLIST[l].map(t=>` · <a href="https://www.nihongomaster.com/jlpt-n${l}-${t}-list" target="_blank" rel="noopener">${t} list <i class="ic i-external-link"></i></a>`).join("")}</td></tr>`}).join("")}</tbody></table></div>`;
}


/* ---------- grammar lesson pages ---------- */
function scoreText(id){const s=S.gScores[id];return s?"Best "+s.best+"/10 · Last "+s.last+"/10 · "+s.date:"No quiz yet"}
function markStudied(g){if(!S.gDone.includes(g.id))S.gDone.push(g.id);logLesson("g:"+g.id)}
function startGrammar(){const g=grammarToday();if(!g)return;show("library");openLesson(g)}
function tableHTML(g){
 const te=usesTe(g),cats=te?TECAT:GCAT,pick=te?TEPICK:GPICK,cols=COLS[g.id];
 return `<div class="scroll"><table class="vt"><thead><tr><th>Verb type</th><th>Dictionary form</th>${cols.map(c=>`<th>${ruby(c[0])}</th>`).join("")}</tr></thead><tbody>${Object.keys(cats).map(cat=>{const vs=pick[cat].map(id=>VB[id]);return vs.map((v,i)=>`<tr class="${i===0?"top":""}">${i===0?`<td rowspan="${vs.length}" class="vc"><b>${ruby(cats[cat][0])}</b><div class="m">${ruby(cats[cat][1])}</div></td>`:""}<td>${ruby(vform(v,"dict"))}<div class="m">${esc(v.en)}</div></td>${cols.map(c=>`<td>${ruby(answer(v,c))}</td>`).join("")}</tr>`).join("")}).join("")}</tbody></table></div>`;
}
function openLesson(g){
 const L=$("#v-library");
 L.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>All lessons</button></div><div class="card"><div class="ctop gram"><span>Grammar ${G.indexOf(g)+1} of ${G.length} · JLPT N${LV[g.id]}</span><span>${esc(scoreText(g.id))}</span></div><div class="cbody">
 <p class="prompt">${ruby(g.title)}</p><p class="pattern">${ruby(g.pattern)}</p>
 <h3>How to make it</h3><ul class="how">${g.how.map(h=>`<li>${ruby(h)}</li>`).join("")}</ul>
 ${COLS[g.id]?`<h3>By verb type</h3><p class="mute small">Tap any kanji to see its reading. Scroll sideways on a phone.</p>${tableHTML(g)}`:""}
 ${g.vs?`<h3>Compare</h3>${g.vs.map((e,i)=>`<div class="drow"><button data-vs="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(e[0])}</div><div class="m">${esc(e[1])} · <i>${ruby(e[2])}</i></div></div><span></span></div>`).join("")}`:""}
 <div class="note">${ruby(g.use)}</div>
 <h3>Examples</h3>${g.ex.map((e,i)=>`<div class="drow"><button data-ex="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(e[0])}</div><div class="m">${esc(e[1])}</div>${wbHTML("g:"+g.id+":"+i)}</div><span></span></div>`).join("")}
 <div class="row"><button class="pri" id="lp">Practice: hints and retries</button><button class="red" id="lq">Quiz: 10 scored questions</button></div></div></div>`;
 $("#back").onclick=renderLibrary;
 L.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>say(g.ex[+b.dataset.ex][0]));
 L.querySelectorAll("[data-vs]").forEach(b=>b.onclick=()=>say(g.vs[+b.dataset.vs][0]));
 $("#lp").onclick=()=>runItems(g,practiceItems(g),"practice");
 $("#lq").onclick=()=>runItems(g,quizItems(g),"quiz");
 seenK(...g.how,g.use,...g.ex.map(e=>e[0]),...(g.vs||[]).map(e=>e[0]),g.title,g.pattern);
 window.scrollTo(0,0);
}
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function catVerb(cat,te){return rnd(V.filter(v=>vcat(v,te)===cat))||rnd(V.filter(v=>vcat(v,!te)===cat))}
function anyQ(g,type){const cols=COLS[g.id],ci=Math.floor(Math.random()*cols.length);const v=rnd(V);return{type,v,ci}}
function practiceItems(g){
 if(!COLS[g.id]){const mc=shuffle((g.mc||[]).map((m,i)=>({type:"pmc",i}))).slice(0,3);return shuffle([...g.dr.slice(0,3).map((d,i)=>({type:"tr",id:"g-"+g.id+"-"+i})),...mc])}
 const cols=COLS[g.id],te=usesTe(g);
 const items=Object.keys(te?TECAT:GCAT).map(cat=>{const ci=Math.floor(Math.random()*cols.length);const tb=isTeBase(cols[ci]);const v=catVerb(cat,tb);return v?{type:"conj",v,ci}:null}).filter(Boolean);
 items.push(anyQ(g,"mc"),anyQ(g,"fix"));
 g.dr.forEach((d,i)=>{if(i<2)items.push({type:"tr",id:"g-"+g.id+"-"+i})});
 return items;
}
function quizItems(g){
 if(!COLS[g.id]){const tr=shuffle(g.dr.map((d,i)=>({type:"tr",id:"g-"+g.id+"-"+i}))).slice(0,4),mc=shuffle((g.mc||[]).map((m,i)=>({type:"pmc",i}))).slice(0,10-tr.length);return shuffle([...tr,...mc])}
 const cols=COLS[g.id],te=usesTe(g);
 const cats=shuffle(Object.keys(te?TECAT:GCAT));
 const items=[];
 for(let i=0;i<4;i++){const ci=Math.floor(Math.random()*cols.length);const v=catVerb(cats[i%cats.length],isTeBase(cols[ci]));items.push({type:"conj",v,ci})}
 items.push(anyQ(g,"mc"),anyQ(g,"mc"),anyQ(g,"fix"),anyQ(g,"fix"));
 shuffle([0,1,2]).slice(0,2).forEach(i=>items.push({type:"tr",id:"g-"+g.id+"-"+i}));
 return shuffle(items);
}
function addMiss(g,it){
 if(it.type==="pmc")return;
 if(it.type==="tr"){grade(it.id,1);return}
 const id="c-"+g.id+"-"+it.v.id+"-"+it.ci;registerConj(id);grade(id,1);
}
function runItems(g,items,mode){
 const quiz=mode==="quiz",total=items.length;let n=0,score=0;const missed=[];
 const L=$("#v-library");
 const shell=(right,body)=>{L.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Back to the lesson</button></div><div class="card"><div class="ctop ${quiz?"place":"gram"}"><span>${quiz?"Quiz":"Practice"} · ${esc(plain(g.title).split(":")[0])}</span><span>${right}</span></div><div class="cbody">${body}</div></div>`;$("#back").onclick=()=>openLesson(g)};
 const nextQ=()=>{
  if(!items.length)return quiz?quizDone():ownSentence(g);
  const it=items.shift();n++;const c=it.v?COLS[g.id][it.ci]:null;
  const right=quiz?`Question ${n} of ${total}`:`${items.length+1} left`;
  if(it.type==="pmc"){const m=g.mc[it.i];it.ans=m[0].replace("＿＿",m[2][m[3]]);it.why=m[4];const opts=shuffle(m[2].map((o,j)=>j));
   shell(right,`<p class="mute small">Fill the blank</p><p class="prompt">${ruby(m[0])}</p><p class="mute">${esc(m[1])}</p><div class="opts">${opts.map(j=>`<button data-m="${j}">${ruby(m[2][j])}</button>`).join("")}</div><div id="rev"></div>`);
   L.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const ok=+b.dataset.m===m[3];L.querySelectorAll("[data-m]").forEach(x=>{x.disabled=true;if(+x.dataset.m===m[3])x.classList.add("right")});if(!ok)b.classList.add("bad");done(it,ok?"correct":"wrong","")});
   return;}
  if(it.type==="tr"){const d=ITEM[it.id];it.ans=d.jp;
   shell(right,`<p class="mute small">Say it in Japanese with ${ruby(g.pattern)}</p><p class="prompt">${ruby(d.en)}</p>${ansBox()}${quiz?"":'<div class="row"><button id="hint">Hint</button></div>'}<div id="rev"></div>`);}
  else{it.ans=answer(it.v,c);it.full=it.v.o+it.ans;
   if(it.type==="conj")shell(right,`<p class="mute small">Conjugate</p><p class="prompt">${ruby(vform(it.v,"dict"))} <span class="mute">(${esc(it.v.en)})</span> → ${ruby(c[0])}</p>${ansBox()}${quiz?"":'<div class="row"><button id="hint">Hint</button></div>'}<div id="rev"></div>`);
   else if(it.type==="fix"){it.bad=wrongs(it.v,c)[0];shell(right,`<p class="mute small">Find and fix the mistake. Type the corrected sentence, or just the corrected verb.</p><div class="jp">${ruby(it.v.o+it.bad)}</div>${ansBox()}${quiz?"":'<div class="row"><button id="hint">Hint</button></div>'}<div id="rev"></div>`)}
   else{const opts=shuffle([it.ans,...wrongs(it.v,c)]);
    shell(right,`<p class="mute small">Multiple choice</p><p class="prompt">Which is correct: ${ruby(vform(it.v,"dict"))} <span class="mute">(${esc(it.v.en)})</span> → ${ruby(c[0])}?</p><div class="opts" id="mco">${opts.map((o,j)=>`<button data-m="${j}">${ruby(o)}</button>`).join("")}</div><div id="rev"></div>`);
    L.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const ok=norm(kana(opts[+b.dataset.m]))===norm(kana(it.ans));L.querySelectorAll("[data-m]").forEach((x,j)=>{x.disabled=true;if(norm(kana(opts[j]))===norm(kana(it.ans)))x.classList.add("right")});if(!ok)b.classList.add("bad");done(it,ok?"correct":"wrong","")});
    return;}
  }
  const h=$("#hint");if(h)h.onclick=()=>{h.outerHTML=`<span class="small">${ruby(it.type==="tr"?ITEM[it.id].note.replace(/^Hint: /,""):hintFor(it.v,c))}</span>`};
  const inp=$("#ai");inp.focus();romajiInput(inp);
  $("#idk").onclick=()=>done(it,"wrong","");
  $("#af").onsubmit=async e=>{e.preventDefault();if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!norm(inp.value))return;
   $("#af").querySelector("button.pri").disabled=true;$("#idk").disabled=true;
   const typed=inp.value;
   if(it.type!=="tr"){const t=norm(typed),ok=[it.ans,it.full].some(x=>norm(kana(x))===t||norm(plain(x))===t);return done(it,ok?"correct":"wrong",typed)}
   const r=await judge(ITEM[it.id],"speak",typed,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
   if(r)return done(it,r.v,typed,r);
   $("#rev").innerHTML=`<p class="mute">Claude couldn't check this one. Compare with the answer:</p><div class="jp">${ruby(it.ans)}</div><div class="row"><button id="sy">Mine was right</button><button id="sn">Mine was wrong</button></div>`;
   $("#sy").onclick=()=>done(it,"correct",typed);$("#sn").onclick=()=>done(it,"wrong",typed);
  };
 };
 const done=(it,v,typed,r)=>{
  const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();const h=$("#hint");if(h)h.remove();
  const ok=v==="correct",pts=ok?1:v==="close"?.5:0;
  if(quiz){score+=pts;if(!ok){missed.push(it);addMiss(g,it)}else if(it.type==="tr")grade(it.id,3)}
  else{if(!ok){addMiss(g,it);items.push(it)}else if(it.type==="tr")grade(it.id,3)}
  const c=it.v?COLS[g.id][it.ci]:null;
  const right=it.type==="fix"?it.full:it.ans;
  $("#rev").innerHTML=`<div class="verdict ${v}"><b>${ok?"Correct":v==="close"?"Close (½ point)":"Not quite"}</b>${typed?"You typed: "+esc(typed)+"<br>":""}${r&&r.fb?esc(r.fb)+"<br>":""}${r&&r.nat?"Natural: "+esc(r.nat)+"<br>":""}${c?ruby(hintFor(it.v,c)):""}${it.why?ruby(it.why):""}</div><div class="jp" style="margin-top:12px">${ruby(right)}</div><div class="row"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button class="pri" id="nx">${!ok&&!quiz?"Got it, I'll try again later":items.length?"Next":quiz?"See my score":"Finish practice"}</button></div>${!ok?`<p class="small mute">${it.type==="pmc"?(quiz?"":"It comes back in this practice."):quiz?"Added to your reviews.":"Added to your reviews, and it comes back in this practice."}</p>`:""}`;
  seenK(right);say(right);$("#rp").onclick=()=>say(right);$("#nx").onclick=nextQ;$("#nx").focus();
 };
 const quizDone=()=>{
  const prev=S.gScores[g.id];S.gScores[g.id]={best:Math.max(score,prev?prev.best:0),last:score,date:ymd()};markStudied(g);
  shell(`${score} / ${total}`,`<p class="prompt">Your score: ${score} / ${total}</p><p class="mute">${prev?"Previous best: "+prev.best+"/10. ":""}${score>=9?"Excellent.":score>=7?"Solid. Review the misses below.":"Worth another practice round, then retake."}</p>
   ${missed.length?`<h3>To review</h3>${missed.map(it=>`<div class="drow"><span></span><div><div class="j">${ruby(it.type==="fix"?it.full:it.ans)}</div><div class="m">${it.type==="tr"?esc(plain(ITEM[it.id].en)):it.type==="pmc"?ruby(it.why):ruby(hintFor(it.v,COLS[g.id][it.ci]))}</div></div><span></span></div>`).join("")}<p class="small mute">These are now in your reviews and stay there until you get them right.</p>`:"<p>No mistakes. 完璧！</p>"}
   <div class="row"><button class="red" id="again">Retake quiz</button><button id="tl">Back to the lesson</button><button id="al">All lessons</button></div>`);
  $("#again").onclick=()=>runItems(g,quizItems(g),"quiz");$("#tl").onclick=()=>openLesson(g);$("#al").onclick=renderLibrary;
 };
 nextQ();
}
function ownSentence(g){
 markStudied(g);
 const L=$("#v-library");
 L.innerHTML=`<div class="card"><div class="ctop gram"><span>Practice done · your own sentence</span><span>optional</span></div><div class="cbody"><p class="prompt">Write one true sentence about you using ${ruby(g.pattern)}</p><p class="mute small">Making your own sentence is what makes grammar stick.</p>${sample?ansBox():'<p class="mute">Claude checking isn\'t available here, so say one out loud instead.</p>'}<div id="rev"></div><div class="row"><button class="red" id="toq">Take the quiz</button><button id="fin">Back to the lesson</button></div></div></div>`;
 $("#fin").onclick=()=>openLesson(g);$("#toq").onclick=()=>runItems(g,quizItems(g),"quiz");
 if(!sample)return;
 const inp=$("#ai");inp.focus();romajiInput(inp);const idk=$("#idk");if(idk)idk.parentElement.remove();
 $("#af").onsubmit=async e=>{e.preventDefault();if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!norm(inp.value))return;
  $("#rev").innerHTML='<p class="mute">Checking with Claude…</p>';
  try{const r=await sample.json(`You are a friendly Japanese teacher. The learner (relearning Japanese, polite-first) just studied the grammar point "${plain(g.title)}" (${plain(g.pattern)}). They wrote their own sentence: "${inp.value}". Check that it uses the grammar point correctly and sounds natural. Reply with JSON only: {"verdict":"correct"|"close"|"wrong","feedback":"one or two short sentences in English: what's good, the main fix","natural":"the most natural Japanese version of what they meant"}`,{modelTier:"quick"});
   const v=["correct","close","wrong"].includes(r.verdict)?r.verdict:"close";
   $("#rev").innerHTML=`<div class="verdict ${v}"><b>${{correct:"Nice!",close:"Close",wrong:"Not yet"}[v]}</b>${esc(r.feedback||"")}${r.natural?"<br>Natural: "+esc(r.natural):""}</div><p class="small mute">Try another, or move on.</p>`;inp.value="";
  }catch(err){$("#rev").innerHTML='<p class="mute">Couldn\'t check that one. Try again or move on.</p>'}
 };
}

function cultureHTML(c){
 return `<span class="tag">${esc(c.topic)}</span><p class="prompt">${esc(c.title)}</p>${c.p.map(x=>`<p>${ruby(x)}</p>`).join("")}
 <h3>Words</h3>${c.w.map((w,i)=>`<div class="drow"><button data-cw="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(w[0])}</div><div class="m">${esc(w[1])}</div></div><span></span></div>`).join("")}`;
}
function startCulture(c,fromLib){
 phase=fromLib?"home":"culture";
 {const ord=shuffle(c.q[1].map((_,j)=>j));c={...c,q:[c.q[0],ord.map(j=>c.q[1][j]),ord.indexOf(c.q[2])]}}
 const inTab=fromLib==="cul",V=inTab?$("#v-culture"):fromLib?$("#v-library"):T;
 let L=inTab?cuList():[],at=L.findIndex(x=>x.id===c.id);if(inTab&&at<0){L=C;at=C.findIndex(x=>x.id===c.id)}
 V.innerHTML=(inTab?`<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Culture</button><span class="small mute">${at+1} of ${L.length}</span></div>`:fromLib?'<div class="row" style="margin:0 0 12px"><button id="back"><i class="ic i-arrow-left"></i>Lessons</button></div>':steps("culture"))+`<div class="card"><div class="ctop cult"><span>Culture mini lesson</span><span>2–3 min</span></div><div class="cbody">${cultureHTML(c)}<div class="q"><p>${esc(c.q[0])}</p><div class="opts">${c.q[1].map((o,j)=>`<button data-o="${j}">${esc(o)}</button>`).join("")}</div></div><div id="cdone"></div></div></div>`;
 V.querySelectorAll("[data-cw]").forEach(b=>b.onclick=()=>say(c.w[+b.dataset.cw][0]));
 if(fromLib)$("#back").onclick=inTab?renderCulture:renderLibrary;
 if(inTab){$("#cdone").innerHTML=`<div class="row">${at>0?'<button id="cprev"><i class="ic i-arrow-left"></i>Previous</button>':""}${at<L.length-1?'<button class="pri" id="cnext">Next →</button>':'<button class="pri" id="cnext">Back to the list</button>'}</div>`;
  const go=d=>{const n=L[at+d];if(n)startCulture(n,"cul");else renderCulture();window.scrollTo(0,0)};
  if($("#cprev"))$("#cprev").onclick=()=>go(-1);$("#cnext").onclick=()=>go(1)}
 seenK(...c.p,...c.w.map(w=>w[0]));
 V.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;
  box.querySelectorAll("button").forEach((x,j)=>{if(j===c.q[2])x.classList.add("right")});if(+b.dataset.o!==c.q[2])b.classList.add("bad");
  if(!S.cDone.includes(c.id))S.cDone.push(c.id);
  if(c.id===plan().c)S.cLast=ymd();logLesson("c:"+c.id);
  if(!fromLib){$("#cdone").innerHTML='<div class="row"><button class="pri" id="cb">Done</button></div>';$("#cb").onclick=home}});
}
/* ---------- Quiz tab: everything you already know, mixed ---------- */
let qzN=10,qzT={w:1,k:1,g:1,p:1,c:1};
const QZT={w:"Words",k:"Kanji",g:"Grammar",p:"Phrases",c:"Culture"};
function qzPools(){
 const ids=Object.keys(S.items).filter(id=>ITEM[id]);
 const isW=id=>ITEM[id].tag==="vocab"||id.startsWith("v:")||id.startsWith("r:");
 const words=[...new Set([...ids.filter(id=>isW(id)&&statusOf(id)==="known"),...Object.keys(S.vKnown).filter(id=>ITEM[id])])];
 const phrases=ids.filter(id=>!isW(id)&&statusOf(id)==="known"&&!ITEM[id].conj&&!ITEM[id].mcq&&D.some(d=>d[0]===id));
 const kanji=Object.keys(S.kanji).filter(k=>kApp(k).length);
 const gram=S.gDone.filter(id=>G.some(g=>g.id===id&&g.dr&&g.dr.length));
 const cult=S.cDone.filter(id=>C.some(c=>c.id===id));
 return {w:words,k:kanji,g:gram,p:phrases,c:cult};
}
function renderQuiz(){
 const V=$("#v-quiz"),P=qzPools(),tot=Object.keys(QZT).filter(t=>qzT[t]).reduce((a,t)=>a+P[t].length,0);
 const chip=(on,attr,label)=>`<button type="button" class="obc${on?" on":""}" ${attr} aria-pressed="${!!on}">${label}</button>`;
 V.innerHTML=`<h1 class="ltitle">Quiz</h1><p class="mute small">A mixed quiz on what you already know: words and phrases at 7+ day intervals (or marked known in Tango), kanji you've seen, grammar lessons you've learned and culture lessons you've read. Miss one and it goes back to reviews (grammar and culture lessons go back to "not done").</p>
 <h3>Include</h3><div class="obtabs" role="group" aria-label="Include">${Object.keys(QZT).map(t=>chip(qzT[t],`data-qzt="${t}"`,`${QZT[t]} <small>${P[t].length}</small>`)).join("")}</div>
 <h3>Length</h3><div class="obtabs" role="group" aria-label="Length">${[10,20,30].map(n=>chip(qzN===n,`data-qzn="${n}"`,n+" questions")).join("")}</div>
 <div class="row" style="margin-top:14px;align-items:center"><button class="pri" id="qzgo"${tot?"":" disabled"}>Start quiz</button><span class="small mute">${tot?tot+" known things to draw from":"Nothing known yet in these types. Keep reviewing, read culture lessons or learn grammar."}</span></div>
 ${S.kqz?`<p class="small mute">Last quiz ${esc(S.kqz.date)}: ${S.kqz.last}/${S.kqz.of} · best ${S.kqz.best}/${S.kqz.bof||S.kqz.of}</p>`:""}
 <p class="small mute">Words, kanji and culture are multiple choice. Phrases and grammar are typed${sample?" and checked by Claude":"; you check them yourself against the answer"}.</p>`;
 V.querySelectorAll("[data-qzt]").forEach(b=>b.onclick=()=>{qzT[b.dataset.qzt]=qzT[b.dataset.qzt]?0:1;renderQuiz()});
 V.querySelectorAll("[data-qzn]").forEach(b=>b.onclick=()=>{qzN=+b.dataset.qzn;renderQuiz()});
 $("#qzgo").onclick=()=>runQuiz(P);
}
function qzMake(P){
 const bag=[];Object.keys(QZT).forEach(t=>{if(qzT[t])P[t].forEach(x=>bag.push([t,x]))});
 const qs=shuffle(bag).slice(0,qzN);
 const allW=VOC.map(v=>({jp:v[2],en:v[3]}));
 const pick=(arr,n,not)=>shuffle(arr.filter(x=>!not(x))).filter((x,j,a)=>a.indexOf(x)===j).slice(0,n);
 return qs.map(([t,x])=>{
  if(t==="w"){const it=ITEM[x],m=Math.random()<.5?"mean":"read";
   if(m==="mean"||!KJW.test(plain(it.jp))){const o=pick(allW.map(w=>w.en),3,e=>e===it.en);return {t,id:x,kind:"mc",label:"What does it mean?",prompt:`<div class="jp huge" lang="ja">${ruby(it.jp)}</div>`,choices:shuffle([[1,it.en],...o.map(e=>[0,e])]),jp:it.jp,ex:`${plain(it.jp)} = ${it.en}`}}
   const R=kana(it.jp),o=pick(allW.map(w=>kana(w.jp)).filter(r=>Math.abs(r.length-R.length)<=2),3,r=>r===R);return {t,id:x,kind:"mc",label:"How do you read it?",prompt:`<div class="jp huge" lang="ja">${esc(plain(it.jp))}</div>`,choices:shuffle([[1,R],...o.map(r=>[0,r])]),jp:it.jp,ex:`${plain(it.jp)} = ${R} (${it.en})`}}
  if(t==="k"){const ws=kApp(x),w=ws[Math.floor(Math.random()*ws.length)],P0=plain(w.jp);
   if(Math.random()<.5&&P0.length>1){const o=pick(Object.keys(S.kanji).concat([...KLV[5]+KLV[4]]),3,c=>c===x||P0.includes(c));return {t,id:x,w,kind:"mc",label:"Which kanji is missing?",prompt:`<div class="jp huge" lang="ja">${esc(P0.replace(x,"＿"))}</div><p class="mute">${esc(kana(w.jp))} · ${esc(w.en)}</p>`,choices:shuffle([[1,x],...o.map(c=>[0,c])]),big:1,jp:w.jp,ex:`${P0} (${kana(w.jp)}) = ${w.en}`}}
   const R=kana(w.jp),o=pick(allW.map(v=>kana(v.jp)).filter(r=>Math.abs(r.length-R.length)<=2),3,r=>r===R);return {t,id:x,w,kind:"mc",label:"How do you read it?",prompt:`<div class="jp huge" lang="ja">${esc(P0)}</div><p class="mute">${esc(w.en)}</p>`,choices:shuffle([[1,R],...o.map(r=>[0,r])]),jp:w.jp,ex:`${P0} = ${R}`}}
  if(t==="c"){const c=C.find(y=>y.id===x),ord=shuffle(c.q[1].map((_,j)=>j));return {t,id:x,kind:"mc",label:c.title,prompt:`<p class="prompt">${esc(c.q[0])}</p>`,choices:ord.map(j=>[j===c.q[2]?1:0,c.q[1][j]]),ex:c.title+": "+c.q[1][c.q[2]]}}
  if(t==="g"){const g=G.find(y=>y.id===x),d=g.dr[Math.floor(Math.random()*g.dr.length)];return {t,id:x,kind:"type",label:plain(g.title),prompt:`<p class="prompt">${esc(d[0])}</p><p class="mute small">Use: ${esc(plain(g.pattern))}</p>`,it:{id:"_qz",jp:d[1],en:d[0],cas:"",tb:""},jp:d[1]}}
  const it=ITEM[x];return {t,id:x,kind:"type",label:"Say it in Japanese",prompt:`<p class="prompt">${ruby(it.en)}</p>`,it,jp:it.jp};
 });
}
function runQuiz(P){
 const V=$("#v-quiz"),qs=qzMake(P);let i=0,score=0;const missed=[];
 const ask=()=>{
  if(i>=qs.length)return end();const q=qs[i];
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="qzx"><i class="ic i-arrow-left"></i>Quit</button></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><div class="card"><div class="ctop place"><span>${esc(QZT[q.t])} · ${esc(q.label)}</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${q.prompt}${q.kind==="mc"?`<div class="opts">${q.choices.map((c,j)=>`<button data-qc="${j}"${q.big?' style="font-size:26px"':""}>${esc(c[1])}</button>`).join("")}</div>`:ansBox()}<div id="rev"></div></div></div>`;
  $("#qzx").onclick=renderQuiz;
  const after=(ok,html)=>{if(ok)score++;else missed.push(q);
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet · back to reviews"}</b>${html}</div><div class="row"><button class="pri" id="qzn">${i+1<qs.length?"Next":"See score"}</button>${q.jp?'<button id="qzp"><i class="ic i-volume-2"></i>Play</button>':""}</div>`;
   if(q.jp){seenK(q.jp);say(q.jp);$("#qzp").onclick=()=>say(q.jp)}
   $("#qzn").onclick=()=>{i++;ask()};$("#qzn").focus()};
  if(q.kind==="mc"){V.querySelectorAll("[data-qc]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=!!q.choices[+b.dataset.qc][0];
   box.querySelectorAll("button").forEach(x=>{if(q.choices[+x.dataset.qc][0])x.classList.add("right")});if(!ok)b.classList.add("bad");after(ok,esc(q.ex))});return}
  const inp=$("#ai");inp.focus();romajiInput(inp);
  const show=res=>{const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();
   if(res){after(res.v==="correct",`${res.you?"You typed: "+esc(res.you)+"<br>":""}${esc(res.fb||"")}${res.nat?"<br>Natural: "+esc(res.nat):""}<div class="jp" style="margin-top:8px">${ruby(q.jp)}</div>`);return}
   $("#rev").innerHTML=`<div class="verdict"><b>Check yourself</b>Answer:<div class="jp" style="margin-top:6px">${ruby(q.jp)}</div></div><div class="row"><button class="pri" id="qzy">I got it</button><button id="qzm">I missed it</button></div>`;
   $("#qzy").onclick=()=>after(true,"");$("#qzm").onclick=()=>after(false,"")};
  $("#idk").onclick=()=>show({v:"wrong",fb:"No problem."});
  $("#af").onsubmit=async e=>{e.preventDefault();if(justComposed(inp))return;if(S.romaji)inp.value=convert(inp.value,true);if(!inp.value.trim())return;
   const typed=inp.value;$("#rev").innerHTML='<p class="mute">Checking…</p>';const r=await judge(q.it,"say",typed);if(r)r.you=typed;show(r&&r.v==="close"?{...r,v:"wrong"}:r)};
 };
 const end=()=>{
  missed.forEach(q=>{
   if(q.t==="w"||q.t==="p"){const id=q.id;if(S.items[id]){S.items[id].due=Date.now();S.items[id].ivl=0;S.items[id].relearn=true}delete S.vKnown[id]}
   else if(q.t==="k"&&q.w){const id=kwId(q.w);if(ITEM[id]||q.w.v){if(S.items[id]){S.items[id].due=Date.now();S.items[id].ivl=0;S.items[id].relearn=true}else{vAdd(id);S.items[id].relearn=true}}}
   else if(q.t==="g")S.gDone=S.gDone.filter(x=>x!==q.id);
   else if(q.t==="c")S.cDone=S.cDone.filter(x=>x!==q.id)});
  const pv=S.kqz;S.kqz={last:score,of:qs.length,best:Math.max(score,pv?pv.best:0),bof:qs.length,date:ymd()};save();
  V.innerHTML=`<div class="card"><div class="ctop place"><span>Known quiz</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p>${missed.length?`<p><b>Back to review:</b></p>${missed.map(q=>`<div style="margin:4px 0"><span class="tag" style="margin:0">${esc(QZT[q.t])}</span> ${q.jp?`<span lang="ja">${ruby(q.jp)}</span>`:esc(q.ex||"")}</div>`).join("")}<p class="small mute">Words and phrases are due again now. Missed grammar and culture lessons show as not done in Lessons and Culture.</p>`:"<p>Perfect. All still known.</p>"}<div class="row"><button class="pri" id="qza">Another quiz</button><button id="qzd">Done</button></div></div></div>`;
  $("#qza").onclick=()=>runQuiz(qzPools());$("#qzd").onclick=renderQuiz;
 };
 ask();
}
/* ---------- culture tab: read as many as you like ---------- */
let cuTopic="all",cuShow="all";
const cuTopics=()=>[...new Set(C.map(c=>c.topic))];
const cuList=()=>C.filter(c=>(cuTopic==="all"||c.topic===cuTopic)&&(cuShow==="all"||(cuShow==="new")!==S.cDone.includes(c.id)));
function renderCulture(){
 const V=$("#v-culture"),L=cuList(),nx=C.find(c=>!S.cDone.includes(c.id)&&(cuTopic==="all"||c.topic===cuTopic));
 const chip=(on,attr,label)=>`<button type="button" class="obc${on?" on":""}" ${attr} aria-pressed="${!!on}">${label}</button>`;
 V.innerHTML=`<h1 class="ltitle">Culture</h1><p class="mute small">${C.length} short lessons on how Japan works: etiquette, food and seasons, pop culture, history. Read as many as you like; each ends with one question. ${S.cDone.length} of ${C.length} read. Read ones show up in the Quiz tab.</p>
 <div class="bar" aria-hidden="true" style="margin:8px 0 12px"><i style="width:${Math.round(S.cDone.length/C.length*100)}%"></i></div>
 <div class="row" style="margin:0 0 10px">${nx?`<button class="pri" id="cunext">Next unread: ${esc(nx.title)}</button>`:'<span class="mute">All read in this topic. <i class="ic i-party-popper"></i></span>'}<button id="curand"><i class="ic i-dices"></i>Random</button></div>
 <div class="obtabs" role="group" aria-label="Topic" style="margin:0 0 6px">${chip(cuTopic==="all",'data-cut="all"',"All topics")}${cuTopics().map(t=>chip(cuTopic===t,`data-cut="${esc(t)}"`,`${esc(t)} <small>${C.filter(c=>c.topic===t&&S.cDone.includes(c.id)).length}/${C.filter(c=>c.topic===t).length}</small>`)).join("")}</div>
 <div class="obtabs" role="group" aria-label="Show" style="margin:0 0 12px">${[["all","All"],["new","Unread"],["read","Read"]].map(([k,l])=>chip(cuShow===k,`data-cus="${k}"`,l)).join("")}</div>
 ${L.map(c=>`<button class="drow link" data-cuo="${c.id}" aria-label="Open ${esc(c.title)}"><span class="st ${S.cDone.includes(c.id)?"known":""}">${S.cDone.includes(c.id)?"read":"new"}</span><div><div class="j">${esc(c.title)}</div><div class="m">${esc(c.topic)}</div></div><span class="chev" aria-hidden="true">›</span></button>`).join("")||'<p class="mute">Nothing here. Try another filter.</p>'}`;
 V.querySelectorAll("[data-cut]").forEach(b=>b.onclick=()=>{cuTopic=b.dataset.cut;renderCulture()});
 V.querySelectorAll("[data-cus]").forEach(b=>b.onclick=()=>{cuShow=b.dataset.cus;renderCulture()});
 V.querySelectorAll("[data-cuo]").forEach(b=>b.onclick=()=>{startCulture(C.find(x=>x.id===b.dataset.cuo),"cul");window.scrollTo(0,0)});
 if($("#cunext"))$("#cunext").onclick=()=>{cuShow="all";startCulture(nx,"cul");window.scrollTo(0,0)};
 $("#curand").onclick=()=>{const pool=L.length?L:C;startCulture(pool[Math.floor(Math.random()*pool.length)],"cul");window.scrollTo(0,0)};
}
let gLv=0;
function phraseLessonsHTML(){
 const th=themeToday(),pi=th!=null?planP(th):-1;
 return `<h2>Phrase lessons</h2><p class="mute small">${PL_N} phrases per lesson. Do as many as you like; they join your reviews. ✓ = done, ◐ = started.</p><div class="plist">${TAGSORT.map(t=>`<div class="prow"><span class="pname">${esc(TAGS[t])}</span><span class="pchips">${pChunks(t).map((c,i)=>{const d=pDone(t,i),st=pStarted(t,i),isT=t===th&&i===pi&&!loggedToday("p:"+t+":"+i);return `<button class="pchip${d?" done":st?" part":""}${isT?" today":""}" data-pl="${t}:${i}" title="${esc(TAGS[t])} ${i+1}: ${c.length} phrases${isT?" · today":""}">${i+1}${d?" ✓":st?" ◐":""}${isT?" · today":""}</button>`}).join("")}</span></div>`).join("")}</div>`;
}
function renderLibrary(){
 const V=$("#v-library"),today=grammarToday();
 V.innerHTML=`<h1 class="ltitle">Lessons</h1><p class="mute small">Every lesson is open. Today's screen suggests one of each kind; if you already did it ahead, it shows as a review.</p>`+phraseLessonsHTML()+`<h2>Grammar</h2><p class="mute small">All ${G.length} lessons are open; click one to study it, practice or take its quiz. The Today screen suggests one a day. JLPT levels follow common study lists (there's no official list).</p>
 <div class="themes" style="margin-bottom:8px">${[0,5,4,3,2,1].map(l=>`<button data-lv="${l}" aria-pressed="${gLv===l}">${l?"N"+l:"All levels"}<small>${l?G.filter(g=>LV[g.id]===l).length+" lessons":G.length+" lessons"}</small></button>`).join("")}</div>
 <table class="stack gl"><thead><tr><th>#</th><th>Lesson</th><th>JLPT</th><th>Status</th><th>Quiz score</th></tr></thead><tbody>${G.map((g,i)=>{if(gLv&&LV[g.id]!==gLv)return"";const sc=S.gScores[g.id];return `<tr><td class="num">${i+1}</td><td><button class="lnk" data-gl="${g.id}">${esc(plain(g.title))}</button></td><td><span class="st">N${LV[g.id]}</span></td><td>${today&&today.id===g.id&&!grammarDoneToday()?(S.gDone.includes(g.id)?'<span class="st learning">Today · review</span>':'<span class="st learning">Today</span>'):S.gDone.includes(g.id)?'<span class="st known">Studied</span>':'<span class="mute">Not started</span>'}</td><td>${sc?`<b>Best ${sc.best}/10</b><div class="m">Last ${sc.last}/10 · ${esc(sc.date)}</div>`:'<span class="mute">—</span>'}</td></tr>`}).join("")}</tbody></table>
 <h2>Culture &amp; history</h2><p class="mute small">All ${C.length} open. Today suggests one every 3 days. ${S.cDone.length} of ${C.length} read.</p>${C.map(c=>{const tc=cultureToday(),isT=tc&&tc.id===c.id&&!loggedToday("c:"+c.id);return `<button class="drow link" data-cl="${c.id}" aria-label="Open ${esc(c.title)}"><span class="st ${S.cDone.includes(c.id)?"known":isT?"learning":""}">${isT?"today":S.cDone.includes(c.id)?"read":"new"}</span><div><div class="j">${esc(c.title)}</div><div class="m">${esc(c.topic)}</div></div><span class="chev" aria-hidden="true">›</span></button>`}).join("")}`;
 V.querySelectorAll("[data-gl]").forEach(b=>b.onclick=()=>openLesson(G.find(x=>x.id===b.dataset.gl)));
 V.querySelectorAll("[data-pl]").forEach(b=>b.onclick=()=>{const [t,i]=b.dataset.pl.split(":");startPhraseLesson(t,+i)});
 V.insertAdjacentHTML("beforeend",jlptHTML());V.querySelectorAll("[data-mock]").forEach(b=>b.onclick=()=>runMock(+b.dataset.mock));
 V.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{gLv=+b.dataset.lv;renderLibrary()});
 V.querySelectorAll("[data-cl]").forEach(b=>b.onclick=()=>startCulture(C.find(x=>x.id===b.dataset.cl),true));
}

/* ---------- placement (typed, scored) ---------- */
let P=[],pScore={1:0,2:0,3:0},pSeen={1:0,2:0,3:0};
const PTS={correct:1,close:.5,wrong:0};
function startPlacement(){
 P=[];[1,2,3].forEach(l=>P.push(...shuffle(ORDER.filter(id=>ITEM[id].lvl===l)).slice(0,8)));
 pScore={1:0,2:0,3:0};pSeen={1:0,2:0,3:0};qTotal=P.length;placeNext();
}
function placeNext(){
 if(!P.length)return finishPlacement();
 const it=ITEM[P.shift()];const done=qTotal-P.length;const read=it.tag==="sign";
 T.innerHTML=`<h2>Placement test</h2><p class="mute small">Type your answer. Correct = 1 point, close = ½, wrong or skipped = 0. Romaji is fine.</p><div class="bar"><i style="width:${Math.round((done-1)/qTotal*100)}%"></i></div><div class="card"><div class="ctop ${read?"read":"place"}"><span>${read?"Type the reading of this sign":"Say it in Japanese (polite)"}</span><span>${done} / ${qTotal}</span></div><div class="cbody">${read?`<div class="jp huge">${esc(plain(it.jp))}</div>`:`<span class="tag">${esc(TAGS[it.tag])}</span>${whoHTML(it)}<p class="prompt">${esc(it.en)}</p>`}${ansBox()}<div id="rev"></div></div></div>`;
 const inp=$("#ai");inp.focus();romajiInput(inp);
 const finish=res=>{
  pSeen[it.lvl]++;pScore[it.lvl]+=PTS[res.v];
  if(res.v==="correct")S.items[it.id]={ivl:7,ease:2.5,reps:2,lapses:0,due:Date.now()+(3+Math.floor(Math.random()*8))*DAY};
  else S.items[it.id]={ivl:0,ease:res.v==="close"?2.4:2.3,reps:0,lapses:0,due:Date.now(),relearn:true};
  seenK(it.jp,it.cas);
  const af=$("#af");if(af)af.remove();const idk=$("#idk");if(idk)idk.parentElement.remove();
  $("#rev").innerHTML=`<div class="verdict ${res.v}"><b>${{correct:"Correct · +1",close:"Close · +½",wrong:"Not yet · 0"}[res.v]}</b>${res.you?"You typed: "+esc(res.you)+"<br>":""}${esc(res.fb||"")}${res.nat?"<br>Natural: "+esc(res.nat):""}</div><div class="jp" id="rj" style="margin-top:12px">${ruby(it.jp)}</div><p class="en">${esc(it.en)}</p><div class="row"><button id="rp"><i class="ic i-volume-2"></i>Play</button><button class="pri" id="nx">${P.length?"Next":"See my score"}</button></div>`;
  $("#rp").onclick=()=>say(it.jp);$("#nx").onclick=placeNext;$("#nx").focus();
 };
 $("#idk").onclick=()=>finish({v:"wrong",fb:"Skipped. It goes into your review pile."});
 $("#af").onsubmit=async e=>{e.preventDefault();
  if(justComposed(inp))return;
  if(S.romaji)inp.value=convert(inp.value,true);
  if(!norm(inp.value))return;
  $("#af").querySelector("button").disabled=true;$("#idk").disabled=true;
  const r=await judge(it,read?"read":"speak",inp.value,()=>{$("#rev").innerHTML='<p class="mute">Checking with Claude…</p>'});
  if(r)return finish(r);
  /* Claude unavailable and not an exact match: learner judges against the model answer */
  const typed=inp.value;
  $("#rev").innerHTML=`<p class="mute">Claude couldn't check this one. Compare yours with the answer:</p><p>You typed: ${esc(typed)}</p><div class="jp">${ruby(it.jp)}</div><div class="row"><button id="sy">Mine means the same</button><button id="sp">Partly</button><button id="sn">Mine was wrong</button></div>`;
  $("#sy").onclick=()=>finish({v:"correct",fb:"Self-marked.",you:typed});$("#sp").onclick=()=>finish({v:"close",fb:"Self-marked.",you:typed});$("#sn").onclick=()=>finish({v:"wrong",fb:"Self-marked.",you:typed});
 };
}
function finishPlacement(){
 const tot=pScore[1]+pScore[2]+pScore[3],pct=Math.round(tot/qTotal*100);
 const names={1:"Basic",2:"Everyday",3:"Harder"};
 const strong=[1,2,3].filter(l=>pSeen[l]&&pScore[l]/pSeen[l]>=.875);
 S.placement={date:ymd(),score:tot,of:qTotal,levels:{...pScore}};
 T.innerHTML=`<h2>Your score: ${tot} / ${qTotal} (${pct}%)</h2>
 ${[1,2,3].map(l=>`<div class="set"><span>${names[l]} phrases</span><b>${pScore[l]} / ${pSeen[l]}</b></div>`).join("")}
 <p class="small mute">Correct answers come back for review in 3–10 days. Everything you missed or got close is in today’s review pile, and each one keeps coming back until you get it right.</p>
 ${strong.length?`<p>You scored 7/8 or more on ${strong.map(l=>names[l].toLowerCase()).join(" and ")} phrases. Mark the untested phrases at ${strong.length>1?"those levels":"that level"} as probably known? They'll come up for review within 3 days to confirm.</p><div class="row"><button class="pri" id="yes">Yes, mark them</button><button id="no">No, teach them as new</button></div>`:`<div class="row"><button class="pri" id="no">Go to today’s session</button></div>`}`;
 const done=()=>{S.placed=true;save();home()};
 if($("#yes"))$("#yes").onclick=()=>{ORDER.forEach(id=>{if(strong.includes(ITEM[id].lvl)&&!S.items[id])S.items[id]={ivl:3,ease:2.5,reps:1,lapses:0,due:Date.now()+(1+Math.floor(Math.random()*3))*DAY}});done()};
 $("#no").onclick=done;
 save();
}

/* ---------- listening ---------- */
async function startListen(){
 phase="listen";
 T.innerHTML=steps("listen")+`<div class="card"><div class="ctop listen"><span>Listening</span><span>listen first, read later</span></div><div class="cbody" id="lb"><p class="mute">${sample?"Claude is writing a dialogue at your level…":"Loading a dialogue…"}</p></div></div>`;
 let d=null;
 if(sample){
  const known=Object.keys(S.items).filter(id=>ITEM[id]&&S.items[id].reps>0).map(id=>plain(ITEM[id].jp));
  const pool=shuffle(known).slice(0,25);
  try{
   const r=await sample.json(`Write a short, natural Japanese dialogue for a learner who is relearning Japanese for travel and watching Japanese media. Use polite です/ます speech for speaker B (the traveler) and natural staff or local speech for A. Set it in a realistic situation in Japan: ${themeToday()&&!["basics","react","sign"].includes(themeToday())?"theme: "+TAGS[themeToday()]:"choose one: konbini, station, restaurant, café or izakaya, hotel, reservation by phone, shop, sightseeing, asking directions, chatting with a local"}. Use mainly these phrases the learner knows: ${pool.join(" / ")||"basic travel phrases"}. Add at most 3 new words. 6 to 8 lines, how real people talk, not textbook. Mark readings on every kanji word as {漢字|かな}, e.g. {駅|えき}. Return JSON only: {"title":"English scene title","lines":[{"s":"A" or "B","jp":"...","en":"English translation"}],"questions":[{"q":"English question about the content","o":["4 English options"],"a":index of correct option}]} with exactly 2 questions.`,{modelTier:"default"});
   if(r&&Array.isArray(r.lines)&&Array.isArray(r.questions))d={title:String(r.title||"Dialogue"),lines:r.lines.slice(0,10).map(l=>[l.s==="B"?"B":"A",String(l.jp||""),String(l.en||"")]),qs:r.questions.slice(0,3).map(q=>({q:String(q.q||""),o:(q.o||[]).map(String).slice(0,4),a:+q.a||0}))};
  }catch(e){}
 }
 if(!d)d=STATIC_DIALOGUES[Math.floor(Math.random()*STATIC_DIALOGUES.length)];
 renderDialogue(d);
}
function renderDialogue(d){
 const lb=$("#lb");let answered=0;
 lb.innerHTML=`<p class="prompt">${esc(d.title)}</p><div class="row"><button class="play" id="lp" aria-label="Play dialogue"><i class="ic i-play"></i></button><span class="mute small">Play it two or three times before reading. Answer the questions by ear.</span></div>
 ${d.qs.map((q,i)=>`<div class="q"><p>${esc(q.q)}</p><div class="opts">${q.o.map((o,j)=>`<button data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}</div></div>`).join("")}
 <div class="row"><button id="tr">Show transcript</button><button id="another">Another dialogue</button></div><div id="tx" class="hidden">${d.lines.map(l=>`<div class="line ${l[0]}"><span class="who">${l[0]}</span><div><div class="t">${ruby(l[1])}</div><div class="e">${esc(l[2]||"")}</div></div></div>`).join("")}</div>`;
 $("#lp").onclick=async()=>{
  const both=S.va.startsWith("claude:")&&S.vb.startsWith("claude:");
  if(both&&tts){try{await tts.speak(d.lines.map(l=>({text:kanaT(sayText(l[1])),voice:(l[0]==="A"?S.va:S.vb).slice(7),language:"ja"})),{rate:S.rate});return}catch(e){}}
  try{speechSynthesis.cancel()}catch(e){}
  for(const l of d.lines){const vid=l[0]==="A"?S.va:S.vb;if(vid.startsWith("claude:")&&tts){try{await tts.speak(kanaT(sayText(l[1])),{language:"ja",rate:S.rate,voice:vid.slice(7)});continue}catch(e){}}await sysSpeak(kanjiT(sayText(l[1])),vid.startsWith("sys:")?vid.slice(4):"",vid.startsWith("sys:")?0:(l[0]==="A"?1.2:.9))}
 };
 lb.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const q=d.qs[+b.dataset.q];const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;
  box.querySelectorAll("button").forEach((x,j)=>{if(j===q.a)x.classList.add("right")});if(+b.dataset.o!==q.a)b.classList.add("bad");
  if(++answered===d.qs.length){listenDone=true;$("#tx").classList.remove("hidden");logTx()}});
 const logTx=()=>{if(!d.logged){d.logged=1;seenK(...d.lines.map(l=>l[1]))}};
 $("#tr").onclick=()=>{$("#tx").classList.toggle("hidden");logTx()};$("#another").onclick=startListen;
}

/* ---------- deck ---------- */
function renderDeck(){
 const V=$("#v-deck");
 V.innerHTML=`<h2>All phrases</h2><div class="obbox" style="margin-bottom:12px"><button type="button" class="obopen" data-ob="coffee"><i class="ic i-blocks"></i>Order builder</button><div class="obwrap"></div></div><p class="mute small">${D.length} phrases chosen for travel and media. Tap <i class="ic i-volume-2"></i> to hear one, tap kanji for readings.</p><div class="filters"><input type="text" id="fq" placeholder="Search English or Japanese"><select id="ft"><option value="">All topics</option><option value="_heard">Things you’ll hear</option>${TAGSORT.map(k=>[k,TAGS[k]]).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select><select id="fs"><option value="">Any status</option><option>new</option><option>learning</option><option>known</option></select></div><div id="dl"></div>`;
 const draw=()=>{const q=$("#fq").value.trim().toLowerCase(),t=$("#ft").value,s=$("#fs").value;
  const rows=ORDER.map(id=>ITEM[id]).filter(it=>(!t||(t==="_heard"?!!it.who:it.tag===t))&&(!s||statusOf(it.id)===s)&&(!q||(it.en+plain(it.jp)+kana(it.jp)+plain(it.cas)).toLowerCase().includes(q)));
  $("#dl").innerHTML=rows.length?rows.map(it=>`<div class="drow"><button data-p="${it.id}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(it.jp)}</div><div class="m">${esc(it.en)}${it.cas?" · casual: "+esc(plain(it.cas)):""}${it.tb?" · textbook: "+esc(plain(it.tb)):""}</div>${whoHTML(it)?`<div style="margin-top:4px">${whoHTML(it)}</div>`:""}</div><span class="st ${statusOf(it.id)}">${statusOf(it.id)}</span></div>`).join(""):'<p class="mute">No phrases match.</p>';
  $("#dl").querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>say(ITEM[b.dataset.p].jp))};
 $("#fq").oninput=draw;$("#ft").onchange=draw;$("#fs").onchange=draw;draw();
}
function renderMedia(){
 const k=Object.keys(S.items).filter(id=>statusOf(id)==="known").length;
 $("#v-media").innerHTML=`${trackerHTML()}<h2>Where to find it</h2><p>Flashcards build the base; lots of real input you can mostly follow is what makes it stick. ${k<40?"Start with <b>Comprehensible Japanese</b> (beginner videos) and <b>NHK News Web Easy</b>.":"You're ready for <b>Nihongo con Teppei</b> and graded readers too."} When you hear a line you like, look it up and ask your tutor about it.</p><div class="media">${MEDIA.map(m=>`<div class="mcard"><span class="tag">${m[2]}</span><br><a href="${m[1]}" target="_blank" rel="noopener">${esc(m[0])}</a><p>${esc(m[3])}</p></div>`).join("")}</div>`;
 bindTracker();
}

/* ---------- real-Japanese input tracker: minutes per day by type ---------- */
const IK={a:["Active listening","var(--ind2)"],p:["Passive listening","var(--warn)"],r:["Reading","var(--ok)"]};
const inpDay=(d=ymd())=>S.inp.log[d]||{a:0,p:0,r:0};
const inpTot=(d=ymd())=>{const x=inpDay(d);return (x.a||0)+(x.p||0)+(x.r||0)};
const inpAll=()=>Object.keys(S.inp.log).reduce((a,d)=>a+inpTot(d),0);
const fmtH=m=>m<60?m+" min":(m/60).toFixed(m<600?1:0)+" h";
function inpAdd(k,m,title){m=Math.round(m);if(!(m>0))return;const d=ymd();const x=S.inp.log[d]=S.inp.log[d]||{a:0,p:0,r:0};x[k]=(x[k]||0)+m;S.inp.notes.unshift({d,k,m,t:String(title||"").slice(0,80),at:Date.now()});S.inp.notes=S.inp.notes.slice(0,200);save()}
function inpStreak(){let n=0;const d=new Date();if(inpTot(ymd(d))<S.inp.goal)d.setDate(d.getDate()-1);while(inpTot(ymd(d))>=S.inp.goal){n++;d.setDate(d.getDate()-1)}return n}
function inpBest(){const ds=Object.keys(S.inp.log).filter(d=>inpTot(d)>=S.inp.goal).sort();let best=0,run=0,prev=null;for(const d of ds){const t=new Date(d+"T12:00");run=prev&&(t-prev)<1.5*864e5?run+1:1;best=Math.max(best,run);prev=t}return best}
function inpSummary(){const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return ymd(d)});const wk=days.reduce((a,d)=>a+inpTot(d),0);
 return `goal ${S.inp.goal} min/day; today ${inpTot()} min; last 7 days ${wk} min; total ${fmtH(inpAll())}; streak ${inpStreak()} days. Recent: ${S.inp.notes.filter(n=>n.t).slice(0,5).map(n=>n.t+" ("+IK[n.k][0].toLowerCase()+", "+n.d+")").join("; ")||"no titles logged"}`}
function ringHTML(){const t=inpTot(),g=S.inp.goal,f=Math.min(1,t/g),r=26,c=2*Math.PI*r,st=inpStreak();
 return `<button class="ring" id="ring" aria-label="Real Japanese today: ${t} of ${g} minutes"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="rbg"/><circle cx="32" cy="32" r="${r}" class="rfg ${t>=g?"met":""}" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/></svg><span><b>${t} / ${g} min</b> of real Japanese today${S.inp.timer?' · <span class="live">timer running</span>':""}<br><span class="mute small">${t>=g?"Goal met. ":""}Streak ${st} day${st===1?"":"s"} · ${fmtH(inpAll())} total</span></span></button>`}
let inpK="a",iTick=0;
function trackerHTML(){
 const tm=S.inp.timer;
 const days=[...Array(30)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-29+i);return ymd(d)});
 const mx=Math.max(S.inp.goal*1.25,...days.map(inpTot));
 const wk=days.slice(-7).reduce((a,d)=>a+inpTot(d),0),all=inpAll(),nx=[600,1500,3000,6000,15000,30000,60000].find(m=>m>all);
 return `<h2>Real Japanese tracker</h2>
 <div class="card trk"><div class="cbody">${ringHTML()}
 <div class="kseg" role="group" aria-label="Type of input">${Object.entries(IK).map(([k,v])=>`<button data-ik="${k}" aria-pressed="${k===(tm?tm.k:inpK)}" ${tm?"disabled":""}>${v[0]}</button>`).join("")}</div>
 <p style="margin:12px 0 0"><label class="small" for="ititle">What is it? <span class="mute">(optional; your tutor can ask you about it)</span></label></p>
 <input type="text" id="ititle" placeholder="e.g. Nihongo con Teppei #120" maxlength="80" value="${esc(tm&&tm.t||"")}">
 <div class="row">${tm?`<button class="red" id="istop">Stop and log · <span id="iel">0:00</span></button><button id="icancel">Discard</button>`:`<button class="pri" id="istart">Start timer</button>`}</div>
 <div class="row"><span class="mute small">Or add time:</span>${[5,15,30].map(m=>`<button data-iadd="${m}">+${m} min</button>`).join("")}<input type="number" id="imin" min="1" max="600" inputmode="numeric" placeholder="min" aria-label="Minutes to add" style="width:88px"><button id="iaddc">Add</button></div>
 <p class="small" id="imsg" aria-live="polite"></p></div></div>
 <div class="istats"><div><b>${inpTot()}</b><span>min today</span></div><div><b>${wk}</b><span>min in the last 7 days</span></div><div><b>${fmtH(all)}</b><span>total${nx?` · next milestone ${nx/60} h`:""}</span></div><div><b>${inpStreak()}</b><span>day streak · best ${inpBest()}</span></div></div>
 <h3>Last 30 days</h3>
 <div class="ichart" role="img" aria-label="Minutes of real Japanese per day, last 30 days">${days.map(d=>{const x=inpDay(d),t=inpTot(d);return `<div class="ic" title="${d}: ${t} min"><div class="icb">${["a","p","r"].map(k=>x[k]?`<i style="height:${(x[k]/mx*100).toFixed(1)}%;background:${IK[k][1]}"></i>`:"").join("")}</div></div>`}).join("")}<div class="igoal" style="bottom:${(S.inp.goal/mx*100).toFixed(1)}%"><span>goal ${S.inp.goal} min</span></div></div>
 <div class="ilegend small">${Object.values(IK).map(v=>`<span><i style="background:${v[1]}"></i>${v[0]}</span>`).join("")}</div>
 ${S.inp.notes.length?`<h3>Recent</h3>${S.inp.notes.slice(0,8).map((n,i)=>`<div class="drow"><span></span><div><div>${esc(n.t||IK[n.k][0])}</div><div class="m">${esc(n.d)} · ${IK[n.k][0]} · ${n.m} min</div></div><button data-idel="${i}" aria-label="Delete this entry"><i class="ic i-x"></i></button></div>`).join("")}`:""}
 <div class="set"><label for="igoal">Daily goal (minutes)</label><select id="igoal">${[10,15,20,30,45,60].map(n=>`<option ${n===S.inp.goal?"selected":""}>${n}</option>`).join("")}</select></div>`;
}
function bindTracker(){
 const V=$("#v-media");clearInterval(iTick);
 V.querySelectorAll("[data-ik]").forEach(b=>b.onclick=()=>{inpK=b.dataset.ik;V.querySelectorAll("[data-ik]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
 const title=()=>$("#ititle").value.trim();
 const done=(m,k,extra)=>{renderMedia();$("#imsg").textContent=`Logged ${m} min of ${IK[k][0].toLowerCase()}.`+(inpTot()>=S.inp.goal?" Goal met for today.":"")+(extra||"")};
 if($("#istart"))$("#istart").onclick=()=>{S.inp.timer={start:Date.now(),k:inpK,t:title()};save();renderMedia()};
 if($("#istop")){const tm=S.inp.timer;const upd=()=>{const el=$("#iel");if(!el){clearInterval(iTick);return}const sec=Math.max(0,Math.floor((Date.now()-tm.start)/1000));el.textContent=(sec>=3600?Math.floor(sec/3600)+":"+String(Math.floor(sec/60)%60).padStart(2,"0"):Math.floor(sec/60))+":"+String(sec%60).padStart(2,"0")};upd();iTick=setInterval(upd,1000);
  $("#istop").onclick=()=>{let m=Math.round((Date.now()-tm.start)/60000);S.inp.timer=null;if(m<1){save();renderMedia();$("#imsg").textContent="Under a minute, so nothing was logged.";return}let cap="";if(m>240){m=240;cap=" The timer was capped at 4 hours; use Add if you did more."}inpAdd(tm.k,m,title()||tm.t);done(m,tm.k,cap)};
  $("#icancel").onclick=()=>{S.inp.timer=null;save();renderMedia()};
  $("#ititle").oninput=e=>{tm.t=e.target.value;save()}}
 V.querySelectorAll("[data-iadd]").forEach(b=>b.onclick=()=>{const m=+b.dataset.iadd;inpAdd(inpK,m,title());done(m,inpK)});
 $("#iaddc").onclick=()=>{const m=Math.round(+$("#imin").value);if(!(m>=1&&m<=600)){$("#imsg").textContent="Type a number of minutes from 1 to 600.";return}inpAdd(inpK,m,title());done(m,inpK)};
 V.querySelectorAll("[data-idel]").forEach(b=>b.onclick=()=>{const n=S.inp.notes[+b.dataset.idel];const x=S.inp.log[n.d];if(x)x[n.k]=Math.max(0,(x[n.k]||0)-n.m);S.inp.notes.splice(+b.dataset.idel,1);save();renderMedia()});
 $("#igoal").onchange=e=>{S.inp.goal=+e.target.value;save();renderMedia()};
 $("#ring").onclick=()=>$("#ititle").focus();
}

/* ---------- kanji tab ---------- */
let kSort="new",kSel=null,kView=null,kCat="menu",kcSel=null;
/* kanji by category: Tango lists (+ sign phrases) grouped by where you'd read them */
const KCATS=[["menu","Menus & food",["food","drinks","eatout"],["konbini"]],["med","Medicine & pharmacy",["body"],["help","doctor","derm"]],["train","Trains & getting around",["transport"],["train","air","dir"]],["sign","Signs & notices",[],["sign"]],["shop","Shops & money",["money"],["shop","tcg","grocery","depato"]],["hotel","Hotels & onsen",["onsen"],["hotel"]],["time","Numbers, time & dates",["num","time"],[]],["town","Town & sightseeing",["town","nature"],["sight","weather"]],["people","People & self-intro",["people"],["talk","date","desc"]],["life","Home, work, fashion & tech",["home","clothes","tech"],["hair","nail","massage","gov","pol"]],["media","Feelings, anime & hobbies",["emo","anime","hobby"],["react"]],["core","Core verbs & adjectives",["verbs","adj","adv"],[]]];
const KJW=/[\u4e00-\u9fff々]/;
/* JLPT kanji levels: Jonathan Waller's lists (tanos.co.uk, CC BY). Written by tools/kanjicombo.py */
const KLV={"5":"日一国人年大十二本中長出三時行見月後前生五間上東四今金九入学高円子外八六下来気小七山話女北午百書先名川千水半男西電校語土木聞食車何南万毎白天母火右読友左休父雨","4":"会同事自社発者地業方新場員立開手力問代明動京目通言理体田主題意不作用度強公持野以思家世多正安院心界教文元重近考画海売知道集別物使品計死特私始朝運終台広住真有口少町料工建空急止送切転研足究楽起着店病質待試族銀早映親験英医仕去味写字答夜音注帰古歌買悪図週室歩風紙黒花春赤青館屋色走秋夏習駅洋旅服夕借曜飲肉貸堂鳥飯勉冬昼茶弟牛魚兄犬妹姉漢","3":"政議民連対部合市内相定回選米実関決全表戦経最現調化当約首法性要制治務成期取都和機平加受続進数記初指権支産点報済活原共得解交資予向際勝面告反判認参利組信在件側任引求所次昨論官増係感情投示変打直両式確果容必演歳争談能位置流格疑過局放常状球職与供役構割費付由説難優夫収断石違消神番規術備宅害配警育席訪乗残想声念助労例然限追商葉伝働形景落好退頭負渡失差末守若種美命福望非観察段横深申様財港識呼達良候程満敗値突光路科積他処太客否師登易速存飛殺号単座破除完降責捕危給苦迎園具辞因馬愛富彼未舞亡冷適婦寄込顔類余王返妻背熱宿薬険頼覚船途許抜便留罪努精散静婚喜浮絶幸押倒等老曲払庭徒勤遅居雑招困欠更刻賛抱犯恐息遠戻願絵越欲痛笑互束似列探逃遊迷夢君閉緒折草暮酒悲晴掛到寝暗盗吸陽御歯忘雪吹娘誤洗慣礼窓昔貧怒泳祖杯疲皆鳴腹煙眠怖耳頂箱晩寒髪忙才靴恥偶偉猫幾","2":"党協総区領県設改府査委軍団各島革村勢減再税営比防補境導副算輸述線農州武象域額欧担準賞辺造被技低復移個門課脳極含蔵量型況針専谷史階管兵接細効丸湾録省旧橋岸周材戸央券編捜竹超並療採森競介根販歴将幅般貿講林装諸劇河航鉄児禁印逆換久短油暴輪占植清倍均億圧芸署伸停爆陸玉波帯延羽固則乱普測豊厚齢囲卒略承順岩練軽了庁城患層版令角絡損募裏仏績築貨混昇池血温季星永著誌庫刊像香坂底布寺宇巨震希触依籍汚枚複郵仲栄札板骨傾届巻燃跡包駐弱紹雇替預焼簡章臓律贈照薄群秒奥詰双刺純翌快片敬悩泉皮漁荒貯硬埋柱祭袋筆訓浴童宝封胸砂塩賢腕兆床毛緑尊祝柔殿濃液衣肩零幼荷泊黄甘臣浅掃雲掘捨軟沈凍乳恋紅郊腰炭踊冊勇械菜珍卵湖喫干虫刷湯溶鉱涙匹孫鋭枝塗軒毒叫拝氷乾棒祈拾粉糸綿汗銅湿瓶咲召缶隻脂蒸肌耕鈍泥隅灯辛磨麦姓筒鼻粒詞胃畳机膚濯塔沸灰菓帽枯涼舟貝符憎皿肯燥畜挟曇滴伺","1":"氏統保第結派案策基価提挙応企検藤沢裁証援施井護展態鮮視条幹独宮率衛張監環審義訴株姿閣衆評影松撃佐核整融製票渉響推請器士討攻崎督授催及憲離激摘系批郎健盟従修隊織拡故振弁就異献厳維浜遺塁邦素遣抗模雄益緊標宣昭廃伊江僚吉盛皇臨踏壊債興源儀創障継筋闘葬避司康善逮迫惑崩紀聴脱級博締救執房撤削密措志載陣我為抑幕染奈傷択秀徴弾償功拠秘拒刑塚致繰尾描鈴盤項喪伴養懸街契掲躍棄邸縮還属慮枠恵露沖緩節需射購揮充貢鹿却端賃獲郡併徹貴衝焦奪災浦析譲称納樹挑誘紛至宗促慎控智握宙俊銭渋銃操携診託撮誕侵括謝駆透津壁稲仮裂敏是排裕堅訳芝綱典賀扱顧弘看訟戒祉誉歓奏勧騒閥甲縄郷揺免既薦隣華範隠徳哲杉釈己妥威豪熊滞微隆症暫忠倉彦肝喚沿妙唱阿索誠襲懇俳柄驚麻李浩剤瀬趣陥斎貫仙慰序旬兼聖旨即柳舎偽較覇詳抵脅茂犠旗距雅飾網竜詩繁翼潟敵魅嫌斉敷擁圏酸罰滅礎腐脚潮梅尽僕桜滑孤炎賠句鋼頑鎖彩摩励縦輝蓄軸巡稼瞬砲噴誇祥牲秩帝宏唆阻泰賄撲堀菊絞縁唯膨矢耐塾漏慶猛芳懲剣彰棋丁恒揚冒之倫陳憶潜梨仁克岳概拘墓黙須偏雰遇諮狭卓亀糧簿炉牧殊殖艦輩穴奇慢鶴謀暖昌拍朗寛覆胞泣隔浄没暇肺貞靖鑑飼陰銘随烈尋稿丹啓也丘棟壌漫玄粘悟舗妊熟旭恩騰往豆遂狂岐陛緯培衰艇屈径淡抽披廷錦准暑磯奨浸剰胆繊駒虚霊帳悔諭惨虐翻墜沼据肥徐糖搭盾脈滝軌俵妨擦鯨荘諾雷漂懐勘栽拐駄添冠斜鏡聡浪亜覧詐壇勲魔酬紫曙紋卸奮欄逸涯拓眼獄尚彫穏顕巧矛垣欺釣萩粛栗愚嘉遭架鬼庶稚滋幻煮姫誓把践呈疎仰剛疾征砕謡嫁謙后嘆菌鎌巣頻琴班棚潔酷宰廊寂辰霞伏碁俗漠邪晶墨鎮洞履劣那殴娠奉憂朴亭淳怪鳩酔惜穫佳潤悼乏該赴桑桂髄虎盆晋穂壮堤飢傍疫累痴搬晃癒桐寸郭尿凶吐宴鷹賓虜陶鐘憾猪紘磁弥昆粗訂芽庄傘敦騎寧循忍怠如寮祐鵬鉛珠凝苗獣哀跳匠垂蛇澄縫僧眺亘呉凡憩媛溝恭刈睡錯伯笹穀陵霧魂弊妃舶餓窮掌麗綾臭悦刃縛暦宜盲粋辱毅轄猿弦稔窒炊洪摂飽冗桃狩朱渦紳枢碑鍛刀鼓裸猶塊旋弓幣膜扇腸槽慈楊伐駿漬糾亮墳坪紺娯椿舌羅峡俸厘峰圭醸蓮弔乙汁尼遍衡薫猟羊款閲偵喝敢胎酵憤豚遮扉硫赦窃泡瑞又慨紡恨肪扶戯伍忌濁奔斗蘭迅肖鉢朽殻享秦茅藩沙輔媒鶏禅嘱胴迭挿嵐椎絹陪剖譜郁悠淑帆暁傑楠笛玲奴錠拳翔遷拙侍尺峠篤肇渇叔雌亨堪叙酢吟逓嶺甚喬崇漆岬癖愉寅礁乃洲屯樺槙姻巌擬塀唇睦閑胡幽峻曹詠卑侮鋳抹尉槻隷禍蝶酪茎帥逝汽琢匿襟蛍蕉寡琉痢庸朋坑藍賊搾畔遼唄孔橘漱呂拷嬢苑巽杜渓翁廉謹瞳湧欣窯褒醜升殉煩巴禎劾堕租稜桟倭婿慕斐罷矯某囚魁虹鴻泌於赳漸蚊葵厄藻禄孟嫡尭嚇巳凸暢韻霜硝勅芹杏棺儒鳳馨慧愁楼彬匡眉欽薪褐賜嵯綜繕栓翠鮎榛凹艶惣蔦錬隼渚衷逐斥稀芙詔皐雛惟佑耀黛渥憧宵妄惇脩甫酌蚕嬉蒼暉頒只肢檀凱彗謄梓丑嗣叶汐絢朔伽畝抄爽黎惰蛮冴旺萌偲壱瑠允侯蒔鯉弧遥舜瑛附彪卯但綺芋茜凌皓洸毬婆緋鯛怜邑倣碧啄穣酉悌倹柚繭亦詢采紗賦眸玖弐錘諄倖痘笙侃裟洵爾耗昴銑莞伶碩宥滉晏伎朕迪綸且竣晨吏燦麿頌箇楓琳梧哉澪匁晟衿凪梢丙颯茄勺恕蕗瑚遵瞭燎虞柊侑謁斤嵩捺蓉茉袈燿誼冶栞墾勁菖旦椋叡紬胤凜亥爵脹麟莉汰瑶瑳耶椰絃丞璃奎塑昂柾熙菫諒鞠崚濫捷"};
const KLVL={};Object.entries(KLV).forEach(([n,s])=>{for(const c of s)KLVL[c]=+n});
let kLv="all";
const lvName=l=>l?"N"+l:"N1+";
/* a word's level: Tango's own, else the hardest of its kanji (0 = a kanji off the lists) */
const wLv=w=>{if(w.v&&+w.v[1])return +w.v[1];const ls=[...plain(w.jp)].filter(c=>KJW.test(c)&&c!=="々").map(c=>KLVL[c]||0);return !ls.length?5:ls.includes(0)?0:Math.min(...ls)};
/* with a level picked, words of that level or easier */
const lvWordOk=l=>kLv==="all"||(l&&l>=kLv);
const lvKanjiOk=c=>kLv==="all"||KLVL[c]===kLv;
function lvChips(counts,noAll){return `<div class="obtabs" role="group" aria-label="JLPT level" style="margin:6px 0 10px">${(noAll?[]:["all"]).concat([5,4,3,2,1]).map(l=>`<button type="button" class="obc${kLv===l?" on":""}" data-klv="${l}" aria-pressed="${kLv===l}">${l==="all"?"All":"N"+l}${counts?` <small>${counts[l]||0}</small>`:""}</button>`).join("")}</div>`}
function bindLv(V){V.querySelectorAll("[data-klv]").forEach(b=>b.onclick=()=>{const v=b.dataset.klv;kLv=v==="all"?"all":+v;kcSel=null;kSel=null;renderKanji()})}
/* common compound words for each kanji (JMdict, CC BY-SA 4.0), loaded the first time a kanji is opened */
let KCMB=null;
async function kcmbLoad(){if(KCMB)return KCMB;try{const r=await fetch("kanji/combos.json");if(!r.ok)throw 0;KCMB=await r.json()}catch(e){return null}return KCMB}
/* every app word with a kanji: Tango first, then short phrases */
let KAPP=null;
function kApp(ch){
 if(!KAPP){KAPP={};const add=w=>{const seen=new Set();for(const c of plain(w.jp))if(KJW.test(c)&&c!=="々"&&!seen.has(c)){seen.add(c);(KAPP[c]=KAPP[c]||[]).push(w)}};
  VOC.forEach(v=>add({jp:v[2],en:v[3],v}));D.forEach(d=>{if(plain(d[3]).length<=8)add({jp:d[3],en:d[4],d:d[0]})})}
 return KAPP[ch]||[];
}
const kwId=w=>w.v?VID(w.v):w.d?w.d:"r:"+plain(w.jp);
/* "More words with X": app words first, then common compounds; level-filtered; + adds to reviews */
function kCombos(ch,have){
 const box=$("#kcmb");if(!box)return;
 box.innerHTML='<p class="mute small">Loading common words…</p>';
 kcmbLoad().then(C=>{
  if(!document.body.contains(box))return;
  const H=new Set(have),list=[];
  kApp(ch).forEach(w=>{const p=plain(w.jp);if(!H.has(p)){H.add(p);list.push({...w,lv:wLv(w),app:1})}});
  ((C||{})[ch]||[]).forEach(x=>{if(!H.has(x[0])){H.add(x[0]);list.push({jp:`{${x[0]}|${x[1]}}`,en:x[2],lv:x[3]})}});
  const shown=list.filter(w=>lvWordOk(w.lv)).slice(0,24);
  box.innerHTML=`<h3>More words with ${esc(ch)}</h3>${!C?'<p class="mute small">Couldn’t load the dictionary. Check your connection and open the kanji again.</p>':""}${shown.length?shown.map((w,i)=>{const id=kwId(w),inR=!!S.items[id];return `<div class="drow"><button data-kws="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(w.jp)}</div><div class="small mute">${esc(w.en)} · <span class="tag" style="margin:0">${lvName(w.lv)}</span>${w.app?" · in the app":""}</div></div><button type="button" data-kwa="${i}" style="min-width:max-content"${inR?" disabled":""} aria-label="Add ${esc(plain(w.jp))} to reviews">${inR?"✓":"+ Add"}</button></div>`}).join("")+'<p class="small mute">Tap a word for its reading. <b>+ Add</b> puts it in your reviews.</p>':`<p class="mute small">${list.length?"No words at "+(kLv==="all"?"this level":"N"+kLv+" or easier")+". Pick All to see them.":"No common compounds found."}</p>`}`;
  box.querySelectorAll("[data-kws]").forEach(b=>b.onclick=()=>say(shown[+b.dataset.kws].jp));
  box.querySelectorAll("[data-kwa]").forEach(b=>b.onclick=()=>{const w=shown[+b.dataset.kwa],id=kwId(w);if(id.startsWith("r:")&&!w.v){S.rpw[id]={jp:w.jp,en:w.en,src:"kanji"};registerRP(id)}vAdd(id);seenK(w.jp);save();b.disabled=true;b.textContent="✓"});
 });
}
const kcCache={};
function kcData(id){
 if(kcCache[id])return kcCache[id];
 const c=KCATS.find(x=>x[0]===id),words=[];
 VOC.forEach(v=>{if(c[2].includes(v[0]))words.push({jp:v[2],en:v[3],v})});
 /* phrase themes add only short phrases (signs, labels), not whole sentences */
 D.forEach(d=>{if(c[3].includes(d[1])&&plain(d[3]).length<=8&&KJW.test(plain(d[3])))words.push({jp:d[3],en:d[4]})});
 const by={};
 words.forEach(w=>{const seen=new Set();for(const ch of plain(w.jp))if(KJW.test(ch)&&ch!=="々"&&!seen.has(ch)){seen.add(ch);(by[ch]=by[ch]||[]).push(w)}});
 const ks=Object.keys(by).sort((a,b)=>by[b].length-by[a].length);
 return kcCache[id]={ks,by};
}
function renderKanjiCats(V,tabs){
 const d0=kcData(kCat),cnt={all:d0.ks.length};d0.ks.forEach(k=>{const l=KLVL[k];if(l)cnt[l]=(cnt[l]||0)+1});
 const d={ks:d0.ks.filter(lvKanjiOk),by:d0.by},seenN=d.ks.filter(k=>S.kanji[k]).length;
 V.innerHTML=tabs+`<p class="mute small">Learn kanji where you'll read them. Most-used first in each group. Tap one for stroke order and the words it's in. ✓ = already seen in the app.</p><div class="obtabs" style="margin:10px 0">${KCATS.map(c=>`<button type="button" class="obc${c[0]===kCat?" on":""}" data-kc="${c[0]}" aria-pressed="${c[0]===kCat}">${esc(c[1])}</button>`).join("")}</div>
 ${lvChips(cnt)}<h2 style="margin-top:6px">${esc(KCATS.find(c=>c[0]===kCat)[1])}: ${d.ks.length} kanji${kLv==="all"?"":" at N"+kLv}</h2><div class="row" style="margin:0 0 10px;align-items:center"><button class="pri" id="kquiz">Quiz (10)</button><button id="kwrite"><i class="ic i-pencil"></i>Practice writing</button><span class="small mute">${seenN} of ${d.ks.length} seen${S.kq[kCat]?` · Quiz best ${S.kq[kCat].best}/${S.kq[kCat].of} · last ${S.kq[kCat].last}/${S.kq[kCat].of}`:""}</span></div><div id="kdet"></div>
 <div class="kgrid">${d.ks.map(c=>`<button data-kk="${esc(c)}" aria-pressed="${c===kcSel}" aria-label="${esc(c)}, ${lvName(KLVL[c]||0)}, in ${d.by[c].length} words${S.kanji[c]?", seen":""}">${esc(c)}<small>${S.kanji[c]?"✓ ":""}${lvName(KLVL[c]||0)} · ${d.by[c].length}</small></button>`).join("")}</div>${d.ks.length?"":'<p class="mute">No kanji at this level in this group. Pick another level or All.</p>'}`;
 bindLv(V);
 $("#kquiz").onclick=()=>kQuiz(kCat);$("#kquiz").disabled=!d0.ks.length;$("#kwrite").disabled=!d.ks.length;$("#kwrite").onclick=()=>{const c=kCat;kWrite(d.ks,KCATS.find(x=>x[0]===c)[1]+(kLv==="all"?"":" · N"+kLv),d.by,()=>{kView="cat";kCat=c;renderKanji()})};
 V.querySelectorAll("[data-kc]").forEach(b=>b.onclick=()=>{kCat=b.dataset.kc;kcSel=null;renderKanji()});
 V.querySelectorAll("[data-kk]").forEach(b=>b.onclick=()=>{kcSel=b.dataset.kk;renderKanji();$("#kdet").scrollIntoView({block:"nearest"})});
 if(kcSel&&d.by[kcSel]){const ws=d.by[kcSel];
  const wsF=ws.filter(w=>lvWordOk(wLv(w)));
  $("#kdet").innerHTML=`<div class="card" style="margin-bottom:14px"><div class="ctop read"><span style="font-size:22px">${esc(kcSel)}</span><span>${lvName(KLVL[kcSel]||0)} · ${ws.length} word${ws.length>1?"s":""} in this group</span></div><div class="cbody"><div class="kwrap" id="kwt"><div class="kwbox"></div></div><h3>Words with ${esc(kcSel)}</h3>${wsF.map((w,i)=>`<div class="drow"><button data-kcs="${i}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j">${ruby(w.jp)}</div><div class="small mute">${esc(w.en)} · <span class="tag" style="margin:0">${lvName(wLv(w))}</span></div></div></div>`).join("")||`<p class="mute small">None at N${kLv} or easier in this group.</p>`}<div id="kcmb"></div></div></div>`;
  writer(kcSel,$("#kwt .kwbox"));
  $("#kdet").querySelectorAll("[data-kcs]").forEach(b=>b.onclick=()=>say(wsF[+b.dataset.kcs].jp));
  seenK(...wsF.map(w=>w.jp));kCombos(kcSel,ws.map(w=>plain(w.jp)));
 }
}
/* kanji category quiz: 10 questions, mixing reading, meaning and "which kanji is missing" */
function kQuiz(cat){
 const V=$("#v-kanji"),d=kcData(cat),name=KCATS.find(c=>c[0]===cat)[1];
 const pool=[];const seenW=new Set();d.ks.forEach(k=>d.by[k].forEach(w=>{if(!seenW.has(w.jp)){seenW.add(w.jp);pool.push(w)}}));
 const qs=shuffle(pool.slice()).slice(0,10);let i=0,score=0;const missed=[];
 const pick=(arr,n,not)=>shuffle(arr.filter(x=>!not(x))).filter((x,j,a)=>a.indexOf(x)===j).slice(0,n);
 const back=()=>{kView="cat";kCat=cat;renderKanji()};
 const ask=()=>{
  if(i>=qs.length)return end();
  const w=qs[i],P=plain(w.jp),ks=[...P].filter(c=>KJW.test(c)&&c!=="々"),t=["read","mean","fill"][Math.floor(Math.random()*3)];
  let label,prompt,choices;
  if(t==="read"){label="How do you read it?";prompt=`<div class="jp huge" lang="ja">${esc(P)}</div>`;
   const R=kana(w.jp),near=pool.map(x=>kana(x.jp)).filter(r=>Math.abs(r.length-R.length)<=2),others=pick(near.length>=4?near:pool.map(x=>kana(x.jp)),3,r=>r===R);choices=shuffle([[true,kana(w.jp)],...others.map(r=>[false,r])])}
  else if(t==="mean"){label="What does it mean?";prompt=`<div class="jp huge" lang="ja">${esc(P)}</div>`;
   const others=pick(pool.map(x=>x.en),3,e=>e===w.en);choices=shuffle([[true,w.en],...others.map(e=>[false,e])])}
  else{label="Which kanji is missing?";const k=ks[Math.floor(Math.random()*ks.length)];
   prompt=`<div class="jp huge" lang="ja">${esc(P.replace(k,"＿"))}</div><p class="mute">${esc(kana(w.jp))} · ${esc(w.en)}</p>`;
   const others=pick(d.ks,3,c=>c===k||P.includes(c));choices=shuffle([[true,k],...others.map(c=>[false,c])])}
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="kback"><i class="ic i-arrow-left"></i>${esc(name)}</button></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><div class="card"><div class="ctop place"><span>${esc(name)} kanji · ${label}</span><span>${i+1} / ${qs.length}</span></div><div class="cbody">${prompt}<div class="opts">${choices.map((c,j)=>`<button data-c="${j}"${t==="fill"?' style="font-size:26px"':""}>${esc(c[1])}</button>`).join("")}</div><div id="rev"></div></div></div>`;
  $("#kback").onclick=back;
  V.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=choices[+b.dataset.c][0];
   box.querySelectorAll("button").forEach(x=>{if(choices[+x.dataset.c][0])x.classList.add("right")});if(!ok){b.classList.add("bad");missed.push(w)}else score++;
   $("#rev").innerHTML=`<div class="verdict ${ok?"correct":"wrong"}"><b>${ok?"Correct":"Not yet"}</b><span lang="ja">${esc(P)}</span> (${esc(kana(w.jp))}) = ${esc(w.en)}${!ok&&w.v?"<br>Added to your reviews until you get it right.":""}</div><div class="row"><button class="pri" id="knx">${i+1<qs.length?"Next":"See score"}</button><button id="krp"><i class="ic i-volume-2"></i>Play</button></div>`;
   seenK(w.jp);say(w.jp);$("#krp").onclick=()=>say(w.jp);$("#knx").onclick=()=>{i++;ask()};$("#knx").focus()});
 };
 const end=()=>{
  const prev=S.kq[cat];S.kq[cat]={best:Math.max(score,prev?prev.best:0),last:score,of:qs.length,date:ymd()};
  missed.forEach(w=>{if(!w.v)return;const id=VID(w.v);if(S.items[id]){S.items[id].due=Date.now();S.items[id].relearn=true}else{vAdd(id);S.items[id].relearn=true}delete S.vKnown[id]});
  save();
  V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="kback"><i class="ic i-arrow-left"></i>${esc(name)}</button></div><div class="card"><div class="ctop place"><span>${esc(name)} kanji quiz</span><span>${ymd()}</span></div><div class="cbody"><p class="jp">${score} / ${qs.length}</p><p class="mute">Best ${S.kq[cat].best}/${qs.length}</p>${missed.length?`<p><b>Missed:</b></p>${missed.map(w=>`<div lang="ja" style="margin:4px 0">${ruby(w.jp)} <span class="mute">${esc(w.en)}</span></div>`).join("")}<p class="small mute">Words from Tango are now in your reviews until you get them right.</p>`:"<p>Perfect.</p>"}<div class="row"><button class="pri" id="kagain">Another quiz</button><button id="kdone">Done</button></div></div></div>`;
  $("#kback").onclick=back;$("#kdone").onclick=back;$("#kagain").onclick=()=>kQuiz(cat);
 };
 ask();
}
/* ---------- kanji writing practice: watch → trace → from memory ---------- */
/* finger/pen/mouse input for a tracing svg: one pointer at a time (a palm or second finger is ignored),
   coalesced points for smooth lines on phones, drawn once per frame. A cancelled touch (the browser took
   the gesture) is dropped, not scored. ok() says whether a stroke may start; end(a,b) gets first and last point. */
function kPen(svg,pl,ok,end){
 let id=null,pts=[],raf=0;
 const pt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)*109/r.width,y:(e.clientY-r.top)*109/r.height}};
 const paint=()=>{raf=0;pl.setAttribute("points",pts.map(q=>q.x.toFixed(1)+","+q.y.toFixed(1)).join(" "))};
 const stop=()=>{id=null;pts=[];cancelAnimationFrame(raf);raf=0};
 svg.oncontextmenu=e=>e.preventDefault();
 svg.onpointerdown=e=>{if(id!==null||!ok()||(e.pointerType==="mouse"&&e.button!==0))return;e.preventDefault();id=e.pointerId;try{svg.setPointerCapture(id)}catch(_){}pts=[pt(e)];pl.classList.remove("bad");paint()};
 svg.onpointermove=e=>{if(e.pointerId!==id)return;e.preventDefault();const c=e.getCoalescedEvents?e.getCoalescedEvents():[];(c.length?c:[e]).forEach(x=>pts.push(pt(x)));if(!raf)raf=requestAnimationFrame(paint)};
 svg.onpointerup=e=>{if(e.pointerId!==id)return;cancelAnimationFrame(raf);paint();const a=pts[0],b=pts[pts.length-1];id=null;pts=[];end(a,b)};
 svg.onpointercancel=e=>{if(e.pointerId!==id)return;stop();paint()};
}
/* on a short screen, scroll so the pad and its buttons are both in view, without hiding the pad's top under the tabs */
function kFit(svg,act){requestAnimationFrame(()=>{const nav=$("#tabs"),h=nav&&getComputedStyle(nav).position!=="static"?nav.getBoundingClientRect().bottom:0,s=svg.getBoundingClientRect(),a=act.getBoundingClientRect(),over=a.bottom+8-innerHeight;if(over>0)window.scrollBy(0,Math.min(over,s.top-h-8))})}
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(_){}};
/* a stroke checker on an svg: same rules as Trace in writer(). opts {guide,msg,onDone(miss,hints)} */
function kTracer(svg,P,o){
 const grid='<line x1="54.5" y1="2" x2="54.5" y2="107" class="kg"/><line x1="2" y1="54.5" x2="107" y2="54.5" class="kg"/>';
 svg.innerHTML=grid+P.map(p=>`<path d="${p}" class="kguide"/>`).join("")+'<g class="kdone"></g><polyline class="ku" points=""/><circle class="khint" r="3.5" cx="-10" cy="-10"/>';
 svg.classList.add("draw");svg.classList.toggle("noguide",!o.guide);
 const done=svg.querySelector(".kdone"),pl=svg.querySelector(".ku"),hint=svg.querySelector(".khint"),ref=[...svg.querySelectorAll(".kguide")];
 const ends=ref.map(p=>{const L=p.getTotalLength();return[p.getPointAtLength(0),p.getPointAtLength(L),L]});
 let i=0,miss=0,hints=0;
 const say=t=>{o.msg.textContent=t};
 say(o.guide?`Trace stroke 1 of ${P.length}.`:`Write it from memory: stroke 1 of ${P.length}.`);
 const dot=()=>{if(i<ends.length){hint.setAttribute("cx",ends[i][0].x);hint.setAttribute("cy",ends[i][0].y)}};
 kPen(svg,pl,()=>i<P.length,(a,b)=>{
  const [s0,t0,L]=ends[i],dd=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),tol=L<15?16:Math.min(24,Math.max(15,L*.3));
  if(dd(a,s0)<tol&&(dd(b,t0)<tol+4||L<15)){const g=ref[i].cloneNode();g.setAttribute("class","ks");done.appendChild(g);pl.setAttribute("points","");hint.setAttribute("cx",-10);i++;
   buzz(12);if(i>=P.length)o.onDone(miss,hints);else say(`Good. Stroke ${i+1} of ${P.length}.`)}
  else{miss++;buzz([30,40,30]);pl.classList.add("bad");say(dd(a,t0)<tol&&dd(b,s0)<tol?"Right stroke, wrong direction. Strokes run top to bottom and left to right.":`That isn’t stroke ${i+1}. The red dot shows where it starts.`);dot()}
 });
 return{hint(){if(i>=P.length)return;hints++;dot();const g=ref[i].cloneNode();g.setAttribute("class","kpeek");done.appendChild(g);setTimeout(()=>g.remove(),1400)}};
}
/* a word to cue the kanji in the memory step: group words, then app words, then common compounds */
async function kCue(ch,words){
 const ok=w=>plain(w.jp).length>1&&plain(w.jp).length<=6;
 let ws=(words||[]).concat(kApp(ch)).filter(ok);
 if(!ws.length){const C=await kcmbLoad();ws=((C||{})[ch]||[]).map(x=>({jp:`{${x[0]}|${x[1]}}`,en:x[2]})).filter(ok)}
 return ws.length?ws.sort((a,b)=>plain(a.jp).length-plain(b.jp).length).slice(0,4)[Math.floor(Math.random()*Math.min(4,ws.length))]:null;
}
/* ks: kanji to draw from, name: group label, by: {kanji:[words]} or null, back: return to the tab */
/* one shared switch: tracing (watch + trace before writing from memory) is off unless turned on */
const kwTraceBtn=()=>`<button type="button" class="kwtog" aria-pressed="${!!S.kwTrace}">Tracing: ${S.kwTrace?"On":"Off"}</button>`;
/* o: {V: container, cue: {jp,en} word to cue every kanji, direct: skip the "how many" screen} */
function kWrite(ks,name,by,back,o={}){
 const V=o.V||$("#v-kanji");
 const top=(right,body)=>{V.innerHTML=`<div class="row" style="margin:0 0 12px"><button id="kback"><i class="ic i-arrow-left"></i>${esc(name)}</button></div>${body.bar||""}<div class="card"><div class="ctop read"><span>Writing practice · ${esc(name)}</span><span>${right}</span></div><div class="cbody">${body.html}</div></div>`;$("#kback").onclick=back;const nav=$("#tabs"),h=nav?nav.getBoundingClientRect().height:0;window.scrollTo(0,Math.max(0,V.getBoundingClientRect().top+scrollY-h-8))};
 const st=c=>S.kwp[c];
 /* never practiced first, then the ones you missed, then the oldest */
 const order=()=>shuffle(ks.slice()).sort((a,b)=>{const x=st(a),y=st(b);if(!x!==!y)return x?1:-1;if(!x)return 0;if(!x.ok!==!y.ok)return x.ok?1:-1;return x.d.localeCompare(y.d)});
 const doneN=ks.filter(st).length;
 if(o.direct){run(ks);return}
 top(`${ks.length} kanji`,{html:`<p class="prompt">Practice writing</p><p class="mute">${S.kwTrace?"For each kanji: <b>1</b> watch the strokes, <b>2</b> trace over the guide, <b>3</b> write it from memory with a word as the cue.":"Write each kanji from memory, with a word as the cue. Turn tracing on to watch and trace it first."} Kanji you haven’t practiced come first, then ones you missed.</p><div class="row" style="margin:0 0 6px">${kwTraceBtn()}</div><p class="small mute">${doneN} of ${ks.length} practiced in this group.</p><h3>How many?</h3><div class="row">${[5,10,20].map(n=>`<button class="${n===5?"pri":""}" data-kwn="${n}"${n>ks.length&&n!==5?" disabled":""}>${Math.min(n,ks.length)} kanji</button>`).join("")}</div>`});
 V.querySelectorAll("[data-kwn]").forEach(b=>b.onclick=()=>run(order().slice(0,+b.dataset.kwn)));
 V.querySelector(".kwtog").onclick=()=>{S.kwTrace=!S.kwTrace;save();kWrite(ks,name,by,back,o)};
 function run(list){
  let i=0;const res=[];
  const one=async()=>{
   if(i>=list.length)return end();
   const ch=list[i],d=await strokes(ch);
   if(!d){res.push({ch,skip:1});i++;return one()}
   const P=d[0],cue=o.cue||await kCue(ch,by&&by[ch]);
   const steps=s=>`<div class="row" style="justify-content:center;align-items:center;margin:0">${S.kwTrace?`<ol class="kstep" aria-label="Step ${s+1} of 3">${["Watch","Trace","From memory"].map((t,j)=>`<li class="${j===s?"on":j<s?"done":""}">${j<s?"✓":j+1} ${t}</li>`).join("")}</ol>`:'<ol class="kstep"><li class="on">From memory</li></ol>'}${kwTraceBtn()}</div>`;
   const bar=`<div class="bar" aria-hidden="true"><i style="width:${Math.round(i/list.length*100)}%"></i></div>`;
   const shell=(s,head)=>{top(`${i+1} / ${list.length}`,{bar,html:steps(s)+head+'<svg class="ksvg" viewBox="0 0 109 109" role="img"></svg><p class="kmsg small" aria-live="polite"></p><div class="row kact" style="justify-content:center"></div>'});V.querySelector(".kwtog").onclick=()=>{S.kwTrace=!S.kwTrace;save();start()};const sv=V.querySelector(".ksvg"),ac=V.querySelector(".kact");kFit(sv,ac);return[sv,V.querySelector(".kmsg"),ac]};
   const cueHTML=hide=>cue?`<p class="jp" lang="ja" style="text-align:center;margin:10px 0 0">${hide?esc(plain(cue.jp).split(ch).join("＿")):esc(plain(cue.jp))}</p><p class="mute small" style="text-align:center">${esc(kana(cue.jp))} · ${esc(cue.en)}</p>`:"";
   /* 1 watch */
   const watch=()=>{
    const [svg,msg,act]=shell(0,`<p class="jp huge" lang="ja" style="text-align:center;margin:8px 0 0">${esc(ch)}</p>${cueHTML(false)}`);
    svg.innerHTML=P.map(p=>`<path d="${p}" class="kg2"/>`).join("")+P.map(p=>`<path d="${p}" class="ks"/>`).join("");
    const ps=[...svg.querySelectorAll(".ks")];let t=0;
    act.innerHTML='<button id="kwr">Replay</button><button class="pri" id="kwn">Next: trace</button>';
    const anim=()=>{clearTimeout(t);ps.forEach(p=>{const L=p.getTotalLength();p.style.transition="none";p.style.strokeDasharray=L;p.style.strokeDashoffset=RMO?0:L});
     if(RMO){msg.textContent=`${P.length} strokes. Animation is off (reduced motion).`;return}
     let k=0;const step=()=>{if(k>=ps.length){msg.textContent=`${P.length} stroke${P.length>1?"s":""}. Ready to trace?`;return}const p=ps[k],L=p.getTotalLength(),dur=Math.max(300,L*12);p.getBoundingClientRect();p.style.transition=`stroke-dashoffset ${dur}ms linear`;p.style.strokeDashoffset=0;msg.textContent=`Stroke ${k+1} of ${ps.length}`;k++;t=setTimeout(step,dur+200)};t=setTimeout(step,300)};
    $("#kwr").onclick=anim;$("#kwn").onclick=()=>{clearTimeout(t);trace()};anim();if(cue)say(cue.jp);
   };
   /* 2 trace */
   const trace=()=>{
    const [svg,msg,act]=shell(1,`<p class="mute" style="text-align:center;margin:8px 0 0">Trace <b lang="ja">${esc(ch)}</b> over the gray guide.</p>`);
    act.innerHTML='<button id="kwh">Show next stroke</button><button id="kww">Watch again</button>';
    const T=kTracer(svg,P,{guide:true,msg,onDone:m=>{msg.textContent=m?`Traced, with ${m} retr${m>1?"ies":"y"}. Now from memory.`:"Traced perfectly. Now from memory.";act.innerHTML='<button id="kwt">Trace again</button><button class="pri" id="kwm">Next: from memory</button>';$("#kwt").onclick=trace;$("#kwm").onclick=mem;$("#kwm").focus()}});
    $("#kwh").onclick=()=>T.hint();$("#kww").onclick=watch;
   };
   /* 3 from memory */
   const mem=()=>{
    const [svg,msg,act]=shell(2,cue?`<p class="mute" style="text-align:center;margin:8px 0 0">Write the missing kanji.</p>${cueHTML(true)}`:`<p class="mute" style="text-align:center;margin:8px 0 0">${S.kwTrace?"Write the kanji you just traced":`Write <b lang="ja">${esc(ch)}</b>`} (${P.length} strokes).</p>`);
    act.innerHTML='<button id="kwh">Hint: next stroke</button>';
    const T=kTracer(svg,P,{guide:false,msg,onDone:(m,h)=>{
     const ok=!m&&!h;res.push({ch,ok,m,h,cue});
     const p=S.kwp[ch]||{n:0,good:0};S.kwp[ch]={n:p.n+1,good:p.good+(ok?1:0),ok,d:ymd()};seenK(ch);save();
     svg.classList.remove("noguide");
     msg.innerHTML=ok?"<b>Perfect from memory.</b>":`<b>Done</b> with ${m} mistake${m===1?"":"s"} and ${h} hint${h===1?"":"s"}. It’ll come first next time.`;
     act.innerHTML=`<button id="kwa">Try again</button><button class="pri" id="kwx">${i+1<list.length?"Next kanji":"See results"}</button>`;
     $("#kwa").onclick=()=>{res.pop();mem()};$("#kwx").onclick=()=>{i++;one()};$("#kwx").focus();if(cue)say(cue.jp);
    }});
    $("#kwh").onclick=()=>T.hint();
   };
   const start=()=>S.kwTrace?watch():mem();
   start();
  };
  const end=()=>{
   const r=res.filter(x=>!x.skip),good=r.filter(x=>x.ok).length,miss=r.filter(x=>!x.ok).map(x=>x.ch);
   top(`${good} / ${r.length} perfect`,{html:`<p class="prompt">${good} of ${r.length} written perfectly from memory</p>${r.map(x=>`<div class="drow"><span lang="ja" style="font-size:28px">${esc(x.ch)}</span><div><div class="j">${x.ok?"✓ Perfect":`${x.m} mistake${x.m===1?"":"s"} · ${x.h} hint${x.h===1?"":"s"}`}</div>${x.cue?`<div class="m" lang="ja">${ruby(x.cue.jp)} <span class="mute">${esc(x.cue.en)}</span></div>`:""}</div><span></span></div>`).join("")}${res.some(x=>x.skip)?'<p class="small mute">Some kanji were skipped because their stroke data couldn’t load.</p>':""}
   <div class="row">${miss.length?`<button class="pri" id="kwre">Redo the ${miss.length} missed</button>`:""}<button class="${miss.length?"":"pri"}" id="kwag">${o.direct?"Practice again":"New session"}</button><button id="kwd">Done</button></div>`});
   if(miss.length)$("#kwre").onclick=()=>run(miss);
   $("#kwag").onclick=()=>kWrite(ks,name,by,back,o);$("#kwd").onclick=back;
  };
  one();
 }
}
function renderKanji(){
 const V=$("#v-kanji");let ks=Object.keys(S.kanji);
 if(kView===null)kView=ks.length?"seen":"cat";
 const tabs=`<div class="row" role="group" aria-label="Kanji view" style="margin:0 0 6px"><button type="button" class="obc${kView==="seen"?" on":""}" data-kv="seen" aria-pressed="${kView==="seen"}">Seen (${ks.length})</button><button type="button" class="obc${kView==="cat"?" on":""}" data-kv="cat" aria-pressed="${kView==="cat"}">By category</button><button type="button" class="obc${kView==="jlpt"?" on":""}" data-kv="jlpt" aria-pressed="${kView==="jlpt"}">By JLPT level</button></div>`;
 const bindTabs=()=>V.querySelectorAll("[data-kv]").forEach(b=>b.onclick=()=>{kView=b.dataset.kv;renderKanji()});
 if(kView==="cat"){renderKanjiCats(V,tabs);bindTabs();return}
 if(kView==="jlpt"){renderKanjiLv(V,tabs);bindTabs();return}
 if(!ks.length){V.innerHTML=tabs+'<h2>Kanji you’ve seen</h2><p class="mute">Every kanji the app shows you in lessons, reviews, the placement test and dialogues collects here. None yet. Start a session, or learn by category.</p>';bindTabs();return}
 const kAll=ks.length,cnt={all:kAll};ks.forEach(k=>{const l=KLVL[k];if(l)cnt[l]=(cnt[l]||0)+1});
 ks=ks.filter(lvKanjiOk);
 ks.sort(kSort==="most"?(a,b)=>S.kanji[b].n-S.kanji[a].n:kSort==="old"?(a,b)=>S.kanji[a].f.localeCompare(S.kanji[b].f):(a,b)=>S.kanji[b].f.localeCompare(S.kanji[a].f));
 V.innerHTML=tabs+lvChips(cnt)+`<h2>Kanji you’ve seen: ${ks.length}${kLv==="all"?"":" at N"+kLv}</h2><p class="mute small">Everything shown in lessons, reviews, the placement test and dialogues (not the Phrases list). Tap one to see the words it appeared in.</p>
 <div class="filters"><button class="pri" id="kwrite"><i class="ic i-pencil"></i>Practice writing</button><select id="ksort" aria-label="Sort kanji"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="most">Most seen</option></select></div>
 <div id="kdet"></div><div class="kgrid">${ks.map(c=>`<button data-k="${esc(c)}" aria-pressed="${c===kSel}" aria-label="${esc(c)}, seen ${S.kanji[c].n} times">${esc(c)}<small>${lvName(KLVL[c]||0)} · ×${S.kanji[c].n}</small></button>`).join("")}</div>${ks.length?"":`<p class="mute">None seen at N${kLv} yet. Try By JLPT level to learn them.</p>`}`;
 bindTabs();bindLv(V);$("#kwrite").disabled=!ks.length;$("#kwrite").onclick=()=>kWrite(ks,"Seen kanji"+(kLv==="all"?"":" · N"+kLv),null,()=>{kView="seen";renderKanji()});$("#ksort").value=kSort;$("#ksort").onchange=e=>{kSort=e.target.value;renderKanji()};
 V.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{kSel=b.dataset.k;renderKanji();$("#kdet").scrollIntoView({block:"nearest"})});
 if(kSel&&S.kanji[kSel]){const e=S.kanji[kSel];
  $("#kdet").innerHTML=`<div class="card" style="margin-bottom:14px"><div class="ctop read"><span style="font-size:22px">${esc(kSel)}</span><span>first seen ${esc(e.f)} · seen ×${e.n}</span></div><div class="cbody"><div class="kwrap" id="kwt"><div class="kwbox"></div></div><h3>Words it appeared in</h3>${e.w.length?e.w.map(w=>{const x=S.kw[w]||{};return `<div class="drow"><button data-say="${esc(x.r||w)}" aria-label="Play"><i class="ic i-volume-2"></i></button><div><div class="j"><ruby class="on">${esc(w)}<rt>${esc(x.r||"")}</rt></ruby></div>${(()=>{const L=lexOf(w);return L?`<div class="wbw">${L[0]!==w?`<span class="as">in ${esc(L[0])}</span> `:""}${posHTML(L[3])}</div>`:""})()}<div class="m">in: ${esc(x.p||"")}</div></div><span></span></div>`}).join(""):'<p class="mute">Seen on its own; no word reading recorded yet.</p>'}<div id="kcmb"></div></div></div>`;
  writer(kSel,$("#kwt .kwbox"));$("#kdet").querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>say(b.dataset.say));kCombos(kSel,e.w)}
}
/* every kanji on one JLPT list, in the list's order (commonest first) */
function renderKanjiLv(V,tabs){
 if(kLv==="all")kLv=5;
 const ks=[...KLV[kLv]],seenN=ks.filter(k=>S.kanji[k]).length,cnt={};[5,4,3,2,1].forEach(l=>cnt[l]=KLV[l].length);
 V.innerHTML=tabs+lvChips(cnt,true)+`<h2>JLPT N${kLv}: ${ks.length} kanji</h2><p class="mute small">${seenN} of ${ks.length} seen. Commonest first. Tap one for stroke order and words. Words are N${kLv} or easier.</p><div class="row" style="margin:0 0 10px"><button class="pri" id="kwrite"><i class="ic i-pencil"></i>Practice writing</button><span class="small mute" style="align-self:center">${ks.filter(k=>S.kwp[k]).length} of ${ks.length} practiced</span></div><div id="kdet"></div>
 <div class="kgrid">${ks.map(c=>`<button data-kl="${esc(c)}" aria-pressed="${c===kSel}" aria-label="${esc(c)}${S.kanji[c]?", seen":""}">${esc(c)}<small>${S.kanji[c]?"✓":"&nbsp;"}</small></button>`).join("")}</div>
 <p class="small mute">JLPT levels from Jonathan Waller’s JLPT Resources (tanos.co.uk), CC BY. Words from JMdict (EDRDG), CC BY-SA 4.0.</p>`;
 bindLv(V);
 {const l=kLv;$("#kwrite").onclick=()=>kWrite(ks,"JLPT N"+l,null,()=>{kView="jlpt";kLv=l;renderKanji()})}
 V.querySelectorAll("[data-kl]").forEach(b=>b.onclick=()=>{kSel=b.dataset.kl;renderKanji();$("#kdet").scrollIntoView({block:"nearest"})});
 if(kSel&&ks.includes(kSel)){
  $("#kdet").innerHTML=`<div class="card" style="margin-bottom:14px"><div class="ctop read"><span style="font-size:22px">${esc(kSel)}</span><span>N${kLv}${S.kanji[kSel]?" · seen ×"+S.kanji[kSel].n:""}</span></div><div class="cbody"><div class="kwrap" id="kwt"><div class="kwbox"></div></div><div id="kcmb"></div></div></div>`;
  writer(kSel,$("#kwt .kwbox"));kCombos(kSel,[]);
 }
}

/* ---------- tutor + settings ---------- */
function summary(){
 const ids=Object.keys(S.items).filter(id=>ITEM[id]);
 const known=ids.filter(id=>statusOf(id)==="known"),learning=ids.filter(id=>statusOf(id)==="learning");
 const weak=ids.filter(id=>S.items[id].lapses>=2||S.items[id].last===1).sort((a,b)=>S.items[b].lapses-S.items[a].lapses).slice(0,15);
 const f=id=>plain(ITEM[id].jp)+" ("+ITEM[id].en+")";
 return `MAINICHI JAPANESE PROGRESS (${ymd()})
Goals: travel + Japanese media. Skills: listening, speaking, reading/kanji. Polite form first. Types answers.
Streak: ${streak()} days. Badges: ${(()=>{try{const r=achRank();return r.cur[2]+" rank, "+r.pts+"/"+r.max+" points"}catch(e){return"n/a"}})()}.${S.placement?` Placement test (${S.placement.date}): ${S.placement.score}/${S.placement.of} (basic ${S.placement.levels[1]}/8, everyday ${S.placement.levels[2]}/8, harder ${S.placement.levels[3]}/8).`:""} Known (7+ day interval): ${known.length}/${D.length}. Learning: ${learning.length}. Not started: ${D.length-ids.length}.
WEAK (drill these): ${weak.map(f).join("; ")||"none yet"}
LEARNING: ${learning.map(id=>plain(ITEM[id].jp)).join("、")||"none"}
KNOWN: ${known.map(id=>plain(ITEM[id].jp)).join("、")||"none"}
TODAY'S THEME: ${themeToday()?TAGS[themeToday()]:"not picked"}
TANGO (word lists): ${VOC.filter(v=>S.items[VID(v)]).length} words in reviews, ${Object.keys(S.vKnown).length} marked known. Quiz scores: ${Object.keys(S.vq).map(l=>VLIST[l].name+" "+S.vq[l].last+"/"+S.vq[l].of).join("; ")||"none yet"}
GRAMMAR LEARNED: ${S.gDone.map(id=>plain(G.find(g=>g.id===id).title)).join("; ")||"none yet"}${grammarDoneToday()?" (today: "+plain(grammarToday().title)+")":""}
GRAMMAR QUIZ SCORES: ${Object.keys(S.gScores).map(id=>id+" best "+S.gScores[id].best+"/10, last "+S.gScores[id].last+"/10").join("; ")||"none yet"}
REAL JAPANESE INPUT: ${inpSummary()}
JLPT MINI MOCK SCORES: ${Object.keys(S.jScores).map(l=>"N"+l+" best "+S.jScores[l].best+"/"+S.jScores[l].of+", last "+S.jScores[l].last).join("; ")||"none yet"}
CULTURE READ: ${S.cDone.map(id=>C.find(c=>c.id===id).title).join("; ")||"none yet"}
ROLEPLAYS: ${S.rpLog.slice(-8).map(l=>l.d+" "+((RP.find(r=>r.id===l.s)||{}).name||l.s)+(l.m==="mission"?" mission "+l.done+"/"+l.of:" freestyle")).join("; ")||"none yet"}
KNOWN QUIZ: ${S.kqz?S.kqz.last+"/"+S.kqz.of+" on "+S.kqz.date:"not taken"}
COUNTER QUIZ: ${S.cq?"best "+S.cq.best+"/"+S.cq.of+", last "+S.cq.last:"not taken"}
KANJI QUIZ SCORES: ${Object.keys(S.kq).map(c=>(KCATS.find(x=>x[0]===c)||[0,c])[1]+" best "+S.kq[c].best+"/"+S.kq[c].of+", last "+S.kq[c].last).join("; ")||"none yet"}
KANJI WRITING: ${(()=>{const w=Object.entries(S.kwp||{});if(!w.length)return"not practiced yet";const miss=w.filter(([k,v])=>!v.ok).map(([k])=>k);return w.length+" kanji practiced, "+(w.length-miss.length)+" perfect from memory last time"+(miss.length?"; needs work: "+miss.join(""):"")})()}
KANJI SEEN (${Object.keys(S.kanji).length}): ${Object.keys(S.kanji).join("")||"none"}`;
}
function renderTutor(){
 const V=$("#v-tutor");
 V.innerHTML=`<h2>Practice with your tutor</h2><p>Open a chat with the <b>japanese-tutor</b> Skill turned on and say <i>"Let's practice"</i>. If the tutor can't read your progress on its own, copy this and paste it in.</p><textarea id="sum" readonly>${esc(summary())}</textarea><div class="row"><button class="pri" id="cp">Copy progress</button><span id="cpm" class="mute small"></span></div>
 <h2>Settings</h2>
 
 <div class="set"><label for="kaf">Kanji choices while typing</label><select id="kaf"><option value="1" ${S.kaf!==false?"selected":""}>On</option><option value="0" ${S.kaf===false?"selected":""}>Off</option></select></div>
 <div class="set"><label for="rom">Turn typed romaji into kana</label><select id="rom"><option value="1" ${S.romaji?"selected":""}>On</option><option value="0" ${S.romaji?"":"selected"}>Off (I use a Japanese keyboard)</option></select></div>
 <div class="set"><label for="sch">Color scheme</label><select id="sch">${Object.entries(SCHEMES).map(([k,v])=>`<option value="${k}" ${k===(S.scheme||"matcha")?"selected":""}>${esc(v.n)}</option>`).join("")}</select></div>
 <div class="set"><label for="va">Voice A</label><span class="row" style="margin:0"><select id="va"></select><button data-test="va">Test</button></span></div>
 <div class="set"><label for="vb">Voice B <span class="mute small">(alternates with A; the second speaker in dialogues)</span></label><span class="row" style="margin:0"><select id="vb"></select><button data-test="vb">Test</button></span></div>
 <details class="note"><summary><b>Get better Mac voices (free)</b></summary><ol class="small">
 <li>Open <b>System Settings → Accessibility → Read &amp; Speak</b> (called <b>Spoken Content</b> on older macOS). Can't find it? Type <b>system voice</b> in the System Settings search box.</li>
 <li>Next to <b>System voice</b>, open the menu and choose <b>Manage Voices…</b></li>
 <li>Pick <b>Japanese</b>, then download <b>Kyoko (Enhanced)</b> (female) and <b>Otoya (Enhanced)</b> (male). Premium versions, if listed, sound even better.</li>
 <li>Quit and reopen Claude (or your browser), then choose them here as Voice A and B. Voices marked ★ are the higher-quality ones.</li></ol>
 <p class="small mute">Mac voices live on each device, so set them again on a new computer. If a chosen voice isn’t on a device, that device uses its default Japanese voice.</p></details>
 <div class="set"><label for="rt">Voice speed</label><select id="rt">${[[.75,"Slow"],[.9,"Relaxed"],[1,"Natural"],[1.15,"Fast"]].map(([v,l])=>`<option value="${v}" ${v===S.rate?"selected":""}>${l}</option>`).join("")}</select></div>
 <div class="set"><span>Redo placement test${S.placement?` <span class="mute small">(last: ${S.placement.score}/${S.placement.of} on ${S.placement.date})</span>`:""}</span><button id="rp2">Redo</button></div>
 <div class="set"><span>Erase all progress</span><button class="red" id="rs">Reset</button></div>
 <h2>Why this works</h2><ul class="small">
 <li><b>Spaced repetition</b>: each phrase returns just before you'd forget it, the strongest-evidence memory technique.</li>
 <li><b>Active recall</b>: you produce Japanese from English instead of picking tiles, which builds speaking far better than recognizing.</li>
 <li><b>Whole phrases, not lone words</b>: you learn what people actually say, with casual forms beside them.</li>
 <li><b>Lots of real input you can mostly follow</b>: dialogues at your level and real media.</li>
 <li><b>Feedback on your own sentences</b>: Claude checks what you type and the tutor corrects your speaking.</li></ul>`;
 $("#cp").onclick=async()=>{try{await navigator.clipboard.writeText(summary());$("#cpm").textContent="Copied."}catch(e){$("#sum").select();$("#cpm").textContent="Selected — press Ctrl/Cmd+C."}};

 $("#rom").onchange=e=>{S.romaji=e.target.value==="1";save()};$("#kaf").onchange=e=>{S.kaf=e.target.value==="1";save()};
 $("#rt").onchange=e=>{S.rate=+e.target.value;save()};
 $("#sch").onchange=e=>{S.scheme=e.target.value;applyScheme();save()};
 const fillV=()=>{const opts=(tts?CV.map(([k,l])=>`<option value="claude:${k}">${esc(l)}</option>`).join(""):"")+jaVoices().map(v=>`<option value="sys:${esc(v.voiceURI)}">${esc(vLabel(v))}</option>`).join("");
  ["va","vb"].forEach(k=>{const el=$("#"+k);if(!el)return;el.innerHTML=opts||'<option value="">No Japanese voice found</option>';if([...el.options].some(o=>o.value===S[k]))el.value=S[k];else{const o=document.createElement("option");o.value=S[k];o.textContent=S[k].startsWith("claude:")?"Claude voice (not available here)":"Saved voice (not on this device)";el.prepend(o);el.value=S[k]}})};
 fillV();refillV=fillV;try{speechSynthesis.onvoiceschanged=fillV}catch(e){}
 ["va","vb"].forEach(k=>$("#"+k).onchange=e=>{S[k]=e.target.value;save()});
 V.querySelectorAll("[data-test]").forEach(b=>b.onclick=()=>speakWith(S[b.dataset.test],"いらっしゃいませ。何名様ですか？"));
 $("#rp2").onclick=()=>{S.placed=false;save();show("today")};
 $("#rs").onclick=()=>{const d=document.createElement("div");d.className="dlg";d.innerHTML='<div role="dialog" aria-modal="true"><p><b>Erase all progress?</b> This can\'t be undone.</p><div class="row"><button class="red" id="yy">Erase</button><button id="nn">Cancel</button></div></div>';document.body.append(d);
  d.querySelector("#nn").onclick=()=>d.remove();d.querySelector("#yy").onclick=()=>{S.items={};S.log={};S.kanji={};S.gDone=[];S.gScores={};S.jScores={};S.inp={goal:15,log:{},notes:[],timer:null};S.gDate=null;S.cDone=[];S.cLast=null;S.kw={};S.theme=null;S.placed=false;S.ach={};S.ax={ob:0,owl:0,bird:0,pd:{}};S.achInit=false;save();d.remove();show("today")}};
}

/* ---------- achievements: tiered badges worked out from progress; S.ach records when each tier was earned ---------- */
const TIERN=["Bronze","Silver","Gold","Platinum","Diamond","Legend"];
const achDays=()=>Object.keys(S.log).filter(d=>S.log[d]&&S.log[d].r>0).sort();
function achBestStreak(){let best=0,run=0,prev=null;for(const d of achDays()){const t=new Date(d+"T12:00");run=prev&&(t-prev)<1.5*DAY?run+1:1;best=Math.max(best,run);prev=t}return Math.max(best,streak())}
function achComeback(){let n=0,prev=null;for(const d of achDays()){const t=new Date(d+"T12:00");if(prev&&(t-prev)>=7*DAY)n++;prev=t}return n}
const achKnown=pre=>Object.keys(S.items).filter(id=>(pre?id.startsWith(pre):isPhrase(id))&&S.items[id].ivl>=7).length;
function achPerfect(){const all=x=>x&&x.best>=(x.bof||x.of);let n=Object.values(S.gScores).filter(x=>x.best>=10).length;
 for(const o of [S.vq,S.kq,S.jScores])n+=Object.values(o||{}).filter(all).length;return n+(all(S.cq)?1:0)+(all(S.kqz)?1:0)}
const ACH=[
 {id:"streak",ic:"flame",n:"Daily habit",j:"毎日",u:"day streak (best)",v:achBestStreak,t:[3,7,14,30,100,365]},
 {id:"days",ic:"calendar-check",n:"Study days",j:"勉強日",u:"days studied",v:()=>achDays().length,t:[5,30,100,250,500]},
 {id:"rev",ic:"repeat",n:"Reviewer",j:"復習",u:"reviews",v:()=>Object.values(S.log).reduce((a,l)=>a+(l.r||0),0),t:[50,250,1000,3000,10000]},
 {id:"phr",ic:"message-square-quote",n:"Phrasebook",j:"フレーズ",u:"phrases known",v:()=>achKnown(),t:[10,50,150,300,D.length]},
 {id:"theme",ic:"map",n:"Theme master",j:"制覇",u:"themes fully known",v:()=>TAGSORT.filter(t=>ORDER.every(id=>ITEM[id].tag!==t||statusOf(id)==="known")).length,t:[1,4,8,TAGSORT.length]},
 {id:"word",ic:"book-a",n:"Word hoard",j:"単語",u:"words known",v:()=>new Set([...Object.keys(S.vKnown),...Object.keys(S.items).filter(id=>id.startsWith("v:")&&S.items[id].ivl>=7)]).size,t:[25,100,300,VOC.length]},
 {id:"kanji",ic:"brush",n:"Kanji collector",j:"漢字",u:"kanji met",v:()=>Object.keys(S.kanji).length,t:[25,100,300,800]},
 {id:"gram",ic:"book-open-text",n:"Grammar",j:"文法",u:"grammar lessons",v:()=>S.gDone.length,t:[1,10,25,G.length]},
 {id:"cult",ic:"landmark",n:"Culture buff",j:"文化",u:"culture lessons",v:()=>S.cDone.length,t:[1,10,30,C.length]},
 {id:"rp",ic:"drama",n:"Conversationalist",j:"会話",u:"roleplays",v:()=>S.rpLog.length,t:[1,10,30,100]},
 {id:"miss",ic:"target",n:"Mission accomplished",j:"任務完了",u:"perfect missions",v:()=>S.rpLog.filter(l=>l.m==="mission"&&l.of&&l.done>=l.of).length,t:[1,5,20]},
 {id:"media",ic:"tv",n:"Immersion",j:"多聴多読",u:"min of real Japanese",v:()=>inpAll(),t:[60,300,1200,3000,6000]},
 {id:"ace",ic:"award",n:"Ace",j:"満点",u:"perfect quiz scores",v:achPerfect,t:[1,5,15,40]},
 {id:"build",ic:"blocks",n:"Builder",j:"組み立て",u:"sentences built",v:()=>S.ax.ob,t:[5,25,100]},
 {id:"pday",ic:"sparkles",n:"Perfect day",j:"完璧",u:"days with every step done",v:()=>Object.keys(S.ax.pd).length,t:[1,7,30,100]},
 {id:"back",ic:"undo-2",n:"Welcome back",j:"お帰り",u:"comeback after a week away",v:achComeback,t:[1]},
 {id:"bird",ic:"sunrise",n:"Early bird",j:"早起き",u:"review between 5 and 7 am",v:()=>S.ax.bird,t:[1]},
 {id:"owl",ic:"moon",n:"Night owl",j:"夜更かし",u:"review after 11 pm",v:()=>S.ax.owl,t:[1]}
];
ACH.forEach(a=>a.t=[...new Set(a.t.filter(x=>x>0))].sort((x,y)=>x-y));
const RANKS=[[0,"入門","Newcomer"],[5,"初級","Beginner"],[15,"中級","Intermediate"],[28,"上級","Advanced"],[42,"達人","Expert"],[56,"名人","Master"]];
function achState(a){let v=0;try{v=a.v()||0}catch(e){}const tier=a.t.filter(x=>v>=x).length,nx=a.t[tier];
 const lo=tier?a.t[tier-1]:0;return{a,v,tier,nx,pct:nx?Math.max(0,Math.min(1,(v-lo)/(nx-lo))):1}}
const achAll=()=>ACH.map(achState);
function achRank(list){const pts=(list||achAll()).reduce((s,x)=>s+x.tier,0);let i=0;while(i+1<RANKS.length&&pts>=RANKS[i+1][0])i++;return{pts,cur:RANKS[i],nx:RANKS[i+1]||null,max:ACH.reduce((s,a)=>s+a.t.length,0)}}
const tcol=t=>t?`var(--t${Math.min(5,t-1)})`:"var(--mute)";
const medal=(x,sm,t)=>{const tt=t==null?x.tier:t;return `<span class="medal${sm?" sm":""}${tt?"":" lock"}" style="--tc:${tcol(tt)}" aria-hidden="true"><i class="ic i-${x.a.ic}"></i></span>`};
const fmtN=n=>Math.round(n).toLocaleString("en-US");
let achQ=[];
function achCheck(){
 const list=achAll(),fresh=[];
 for(const x of list)for(let i=0;i<x.tier;i++){const k=x.a.id+":"+i;if(!S.ach[k]){S.ach[k]=ymd();fresh.push([x,i+1])}}
 if(!fresh.length){if(!S.achInit){S.achInit=true;save()}return}
 const quiet=!S.achInit;S.achInit=true;
 if(!quiet){const best={};for(const f of fresh)if(!best[f[0].a.id]||best[f[0].a.id][1]<f[1])best[f[0].a.id]=f;achQ.push(...Object.values(best));achToast()}
 save();if(!$("#v-badges").classList.contains("hidden"))renderBadges();
}
let achShowing=false;
function achToast(){
 if(achShowing||!achQ.length)return;achShowing=true;
 const [x,t]=achQ.shift(),box=$("#toast"),b=document.createElement("button");b.type="button";
 b.innerHTML=`${medal(x,true,t)}<span><b>Badge unlocked: ${esc(x.a.n)}</b><span class="small mute">${x.a.t.length>1?TIERN[Math.min(5,t-1)]+" · ":""}${fmtN(x.a.t[t-1])} ${esc(x.a.u)}</span></span>`;
 b.onclick=()=>{b.remove();show("badges")};box.append(b);
 setTimeout(()=>{b.remove();achShowing=false;achToast()},4200);
}
function achNext(list,n){return list.filter(x=>x.nx).sort((p,q)=>q.pct-p.pct||p.nx-q.nx).slice(0,n)}
function achStrip(){
 let nx;try{nx=achNext(achAll(),3)}catch(e){return""}if(!nx.length)return"";
 return `<p class="small" style="margin:14px 0 6px"><b>Next badges</b> <span class="mute">· tap to see them all</span></p><div class="achstrip">${nx.map(x=>`<button type="button" class="achmini" data-badges style="--tc:${tcol(x.tier+1)}">${medal(x,true)}<span style="flex:1"><b>${esc(x.a.n)}</b><span class="small mute">${fmtN(x.v)} / ${fmtN(x.nx)} ${esc(x.a.u)}</span><span class="bar" aria-hidden="true"><i style="width:${Math.round(x.pct*100)}%"></i></span></span></button>`).join("")}</div>`;
}
function achCard(x){
 const top=x.tier===x.a.t.length,tc=tcol(x.tier||1);
 const lab=x.a.t.length>1?(x.tier?TIERN[Math.min(5,x.tier-1)]:"Not yet")+(top?" · complete":" · next: "+TIERN[Math.min(5,x.tier)]):(x.tier?"Earned":"Not yet");
 return `<div class="ach" style="--tc:${tc}">${medal(x)}<div style="flex:1"><b>${esc(x.a.n)}<span class="jn" lang="ja">${x.a.j}</span></b><div class="small mute">${lab}${x.tier&&S.ach[x.a.id+":"+(x.tier-1)]?` · <span style="white-space:nowrap">${new Date(S.ach[x.a.id+":"+(x.tier-1)]+"T12:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})}</span>`:""}</div>
 <div class="bar" aria-hidden="true"><i style="width:${Math.round(x.pct*100)}%;--tc:${tcol(top?x.tier:x.tier+1)}"></i></div>
 <div class="small">${top?fmtN(x.v):fmtN(x.v)+" / "+fmtN(x.nx)} ${esc(x.a.u)}</div>
 ${x.a.t.length>1?`<div class="pips" aria-label="${x.tier} of ${x.a.t.length} tiers">${x.a.t.map((n,i)=>`<i class="${i<x.tier?"on":""}" style="--tc:${tcol(i+1)}" title="${TIERN[Math.min(5,i)]}: ${fmtN(n)}"></i>`).join("")}</div>`:""}</div></div>`;
}
function renderBadges(){
 const V=$("#v-badges"),list=achAll(),r=achRank(list),got=list.filter(x=>x.tier).length;
 const pct=r.nx?Math.round((r.pts-r.cur[0])/(r.nx[0]-r.cur[0])*100):100;
 V.innerHTML=`<h2>${'<i class="ic i-trophy"></i>'} Badges</h2><p class="mute small">Earned from what you already do: reviews, lessons, roleplays, quizzes and real media. Each badge has tiers, from bronze up. Every tier is one point toward your rank.</p>
 <div class="rankc"><span class="medal" style="--tc:var(--t2)" aria-hidden="true"><i class="ic i-crown"></i></span><div style="flex:1"><div class="big" lang="ja">${r.cur[1]} <span style="font-size:18px;font-weight:500">${r.cur[2]}</span></div>
 <div class="small mute">${r.pts} of ${r.max} points · ${got} of ${ACH.length} badges started</div><div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
 <div class="small">${r.nx?`${r.nx[0]-r.pts} more point${r.nx[0]-r.pts>1?"s":""} to <b lang="ja">${r.nx[1]}</b> ${r.nx[2]}`:"Top rank. すごい！"}</div></div></div>
 ${achNext(list,3).length?`<h3>Almost there</h3><div class="achg">${achNext(list,3).map(achCard).join("")}</div>`:""}
 <h3>All badges</h3><div class="achg">${list.map(achCard).join("")}</div>`;
}
document.addEventListener("click",e=>{
 if(e.target.closest("[data-badges],#rankb"))show("badges");
 const b=e.target.closest('[data-oba="play"],[data-oba="rand"],[data-bla="play"],[data-bla="rand"]');if(b){S.ax.ob++;save()}
});

/* ---------- tabs ---------- */
function show(t){
 document.querySelectorAll("#tabs button").forEach(b=>{b.setAttribute("aria-current",b.dataset.t===t);if(b.dataset.t===t)b.scrollIntoView({block:"nearest",inline:"nearest"})});
 ["today","badges","deck","tango","media","library","culture","quiz","build","rp","kanji","tutor"].forEach(v=>$("#v-"+v).classList.toggle("hidden",v!==t));
 if(t==="today"&&!["session","listen","grammar","culture"].includes(phase))home();
 if(t==="deck")renderDeck();if(t==="tango")renderTango();if(t==="kanji")renderKanji();if(t==="library")renderLibrary();if(t==="build")renderBuild();if(t==="rp")renderRoleplay();if(t==="culture")renderCulture();if(t==="quiz")renderQuiz();if(t==="media")renderMedia();if(t==="tutor")renderTutor();if(t==="badges")renderBadges();
}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>show(b.dataset.t));
document.addEventListener("click",e=>{if(e.target.closest("[data-home]")){if(typeof stopSpeech==="function")stopSpeech();phase="home";show("today")}});
document.addEventListener("click",e=>{const r=e.target.closest("ruby");if(r&&!r.closest(".board"))r.classList.toggle("on")});
document.addEventListener("keydown",e=>{const r=e.target.closest&&e.target.closest("ruby");if(r&&(e.key==="Enter"||e.key===" ")){e.preventDefault();r.classList.toggle("on")}
 if(phase==="session"&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`[data-g="${e.key}"]`);if(b)b.click()}});

renderBoard();home();

/* ---------- capabilities ---------- */
if(window.claude&&claude.use){
 claude.use("sample").then(s=>{sample=s}).catch(()=>{});
 claude.use("tts").then(t=>{tts=t;if(t)refillV()}).catch(()=>{});
 claude.use("db").then(async d=>{
  if(!d)return;db=d;
  const timer=setTimeout(()=>{$("#sync").textContent="Couldn't reach your Claude account; progress is saved in this browser."},10000);
  try{
   const snap=await db.doc("progress/main").get();
   if(snap.metadata&&snap.metadata.fromCache){clearTimeout(timer);return}
   clearTimeout(timer);
   if(snap.exists){const r=snap.data();if(r.savedAt>S.savedAt){try{S=Object.assign(S,JSON.parse(r.state));applyScheme();S.gScores=S.gScores||{};S.gDone=S.gDone||[];S.cDone=S.cDone||[];S.kanji=S.kanji||{};S.kw=S.kw||{};S.jScores=S.jScores||{};S.inp=S.inp||{goal:15,log:{},notes:[],timer:null};S.vKnown=S.vKnown||{};S.vq=S.vq||{};S.kq=S.kq||{};S.kwp=S.kwp||{};S.kwTrace=!!S.kwTrace;S.cq=S.cq||null;S.kqz=S.kqz||null;S.rpw=S.rpw||{};S.rpLog=S.rpLog||[];S.ach=S.ach||{};S.ax=Object.assign({ob:0,owl:0,bird:0,pd:{}},S.ax||{});Object.keys(S.rpw).forEach(registerRP);Object.keys(S.items).forEach(registerConj);Object.keys(S.items).forEach(registerJ);localStorage.setItem(KEY,JSON.stringify(S));renderBoard();if(phase==="home")home()}catch(e){}}}
   remoteReady=true;$("#sync").textContent="Progress syncs to your Claude account · tutor can read it.";
   if(S.savedAt&&(!snap.exists||S.savedAt>snap.data().savedAt))pushRemote();
  }catch(e){clearTimeout(timer)}
 }).catch(()=>{});
}
}
