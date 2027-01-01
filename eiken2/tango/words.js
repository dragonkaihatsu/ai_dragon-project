// 単語データ(テキストと単語帳アプリで共用)。語|意味|組み合わせ|例文(*が見出し語)|訳
const VOCAB={'環境・科学':`environment|環境|protect the environment|Our club picks up trash on the beach to protect the *environment*.|私たちの部は環境を守るために浜辺でごみを拾う。
pollution|汚染|air pollution|Since the factory closed, air *pollution* in the valley has fallen.|工場が閉鎖されてから、谷の大気汚染は減った。
waste|廃棄物、浪費する|reduce food waste|My aunt makes soup from old vegetables to reduce food *waste*.|おばは食品ロスを減らすため、古い野菜でスープを作る。
resource|資源|natural resources|Water is the most important *resource* on this dry island.|この乾いた島では、水が最も大切な資源だ。
climate|気候|climate change|Grapes grow well here because the *climate* is warm and dry.|気候が暖かく乾燥しているので、ここではブドウがよく育つ。
species|(生物の)種|endangered species|Three *species* of frogs live in the pond behind our school.|学校の裏の池には3種のカエルがいる。
habitat|生息地|lose their habitat|The new road cut the foxes' *habitat* in two.|新しい道路がキツネの生息地を二つに分けた。
extinct|絶滅した|become extinct|Visitors can touch a model of an *extinct* bird at the museum.|博物館では絶滅した鳥の模型に触れられる。
disaster|災害|a natural disaster|Our family keeps water under the stairs in case of a *disaster*.|わが家は災害に備えて階段の下に水を置いている。
survive|生き残る|survive the winter|This flower can *survive* for months without rain.|この花は雨がなくても何か月も生き延びられる。
produce|生産する|produce electricity|The wind turbines on the hill *produce* power for 800 homes.|丘の風車は800世帯分の電力を生み出す。
release|放出する|release gas into the air|The children *released* the young fish into the river.|子どもたちは稚魚を川に放した。
absorb|吸収する|absorb water|This towel *absorbs* water faster than my old one.|このタオルは前のものより早く水を吸う。
decrease|減る、減少|decrease by 10 percent|The number of stray cats *decreased* after the town made new rules.|町が新しい規則を作ってから、野良猫の数が減った。
recycle|再利用する|recycle plastic bottles|The café *recycles* its milk cartons into notebooks.|そのカフェは牛乳パックをノートに再利用している。
artificial|人工の|artificial light|The stadium replaced its grass with *artificial* turf.|競技場は芝を人工芝に取りかえた。
evidence|証拠|find evidence of water|The muddy shoes were *evidence* that Tom had been in the garden.|泥だらけの靴は、トムが庭にいた証拠だった。
experiment|実験|carry out an experiment|Our *experiment* showed that salt makes ice melt faster.|私たちの実験で、塩が氷を早く溶かすことが分かった。
discover|発見する|discover a new planet|A farmer *discovered* an old coin while digging potatoes.|農家の人がジャガイモを掘っていて古い硬貨を見つけた。
method|方法|a new method of farming|Grandma taught me a simple *method* for drying herbs.|祖母がハーブを乾かす簡単な方法を教えてくれた。
analyze|分析する|analyze the data|The coach *analyzed* videos of our last three games.|コーチは直近3試合の映像を分析した。
invention|発明|a useful invention|His *invention* lets people open jars with one hand.|彼の発明を使うと、片手で瓶を開けられる。
material|材料、素材|building materials|This tent is made of a light but strong *material*.|このテントは軽いが丈夫な素材でできている。
surface|表面|the surface of the moon|Leaves were floating on the *surface* of the pool.|プールの水面に葉が浮かんでいた。
temperature|温度、気温|a sudden drop in temperature|The *temperature* in the cave stays the same all year.|洞窟の中の温度は一年中変わらない。`,
'社会・仕事':`economy|経済|the local economy|The hot spring is important to the village *economy*.|その温泉は村の経済にとって重要だ。
industry|産業|the tourism industry|Many people here work in the fishing *industry*.|ここでは多くの人が漁業で働いている。
government|政府|the Japanese government|The *government* will help farmers who lost their crops.|政府は作物を失った農家を支援する。
population|人口|an aging population|The town's *population* doubled after the train line opened.|鉄道が開通して町の人口は2倍になった。
citizen|市民|citizens of the city|Any *citizen* can use the rooftop garden at city hall.|市民なら誰でも市役所の屋上庭園を使える。
community|地域社会|the local community|The summer festival brings our *community* together.|夏祭りは私たちの地域を一つにする。
employee|従業員|hire new employees|Each *employee* gets a day off on their birthday.|従業員は誕生日に休みをもらえる。
employer|雇い主|a letter from her employer|My *employer* paid for my computer course.|雇い主が私のパソコン講座の費用を払ってくれた。
labor|労働|a labor shortage|Picking tea leaves by hand takes a lot of *labor*.|茶葉を手で摘むには多くの労働がいる。
shortage|不足|a water shortage|The bakery closed for a week because of an egg *shortage*.|卵不足でそのパン屋は1週間休んだ。
profit|利益|make a profit|The students gave the *profit* from their café to an animal shelter.|生徒たちは模擬カフェの利益を動物保護施設に寄付した。
customer|客|attract more customers|The shop gives tea to every *customer* on rainy days.|その店は雨の日に来た客全員にお茶を出す。
demand|需要、要求する|meet the demand|The *demand* for electric fans rises in June.|6月には扇風機の需要が高まる。
supply|供給する|supply food to the island|This lake *supplies* drinking water to two cities.|この湖は2つの市に飲み水を供給している。
expand|拡大する|expand a business|The library will *expand* its children's corner next spring.|図書館は来春、児童コーナーを広げる。
establish|設立する|establish a company|My grandfather *established* this bookstore in 1972.|祖父は1972年にこの書店を設立した。
invest|投資する|invest money in education|She *invested* her savings in a small farm.|彼女は貯金を小さな農場に投資した。
afford|〜する余裕がある|cannot afford a car|We cannot *afford* to fix the roof this year.|今年は屋根を直す余裕がない。
improve|改善する|improve working conditions|Singing in English *improved* my pronunciation.|英語で歌うことで発音が良くなった。
require|必要とする|require special training|This puzzle *requires* patience more than speed.|このパズルは速さより忍耐を必要とする。
provide|提供する|provide people with food|The hotel *provides* guests with free bicycles.|そのホテルは宿泊客に無料の自転車を提供している。
replace|取りかえる|replace workers with robots|Dad *replaced* the broken window by himself.|父は割れた窓を自分で取りかえた。
increase|増える、増加|an increase in prices|Ticket sales *increased* after the band appeared on TV.|バンドがテレビに出てからチケットの売り上げが増えた。
regulation|規則、規制|safety regulations|A new *regulation* bans fireworks in the park.|新しい規則で公園での花火が禁止された。
transportation|交通機関|public transportation|In this snowy town, skis were once a form of *transportation*.|この雪の多い町では、かつてスキーが交通手段だった。
traditional|伝統的な|traditional crafts|She wore her mother's *traditional* dress at the ceremony.|彼女は式で母の伝統的な衣装を着た。
opportunity|機会|an opportunity to work abroad|The exchange program was a great *opportunity* to make friends.|交換留学は友達を作るすばらしい機会だった。`,
'学校・生活・健康':`education|教育|receive a good education|He believes that travel is part of a good *education*.|彼は旅も良い教育の一部だと信じている。
knowledge|知識|knowledge of history|Her *knowledge* of mushrooms surprised the guide.|彼女のキノコの知識はガイドを驚かせた。
ability|能力|the ability to speak English|Bats have the *ability* to find insects in the dark.|コウモリには暗闇で虫を見つける能力がある。
experience|経験(する)|gain experience|Working at the zoo was an unforgettable *experience*.|動物園で働いたのは忘れられない経験だった。
assignment|課題|hand in an assignment|I left my history *assignment* on the bus.|歴史の課題をバスに置き忘れた。
graduate|卒業する|graduate from university|My brother will *graduate* from cooking school in March.|兄は3月に料理学校を卒業する。
encourage|励ます、促す|encourage children to read|Our teacher *encouraged* us to ask strange questions.|先生は変わった質問をするよう私たちを励ました。
concentrate|集中する|concentrate on studying|I can *concentrate* better when my desk is clean.|机がきれいだともっと集中できる。
participate|参加する|participate in a contest|Forty dogs *participated* in the running race.|40匹の犬がその競走に参加した。
apply|申し込む|apply for a job|Mina *applied* for a summer job at a castle.|ミナは城での夏の仕事に応募した。
attend|出席する|attend a meeting|All new members must *attend* Monday's meeting.|新しい部員は全員、月曜の会合に出なければならない。
allow|許す|allow students to use phones|The museum does not *allow* visitors to bring umbrellas inside.|その博物館は傘の持ち込みを許可していない。
prevent|防ぐ|prevent accidents|The tall fence *prevents* deer from eating the flowers.|高い柵がシカに花を食べられるのを防いでいる。
avoid|避ける|avoid eating late at night|I take the side street to *avoid* the morning crowds.|朝の混雑を避けるために脇道を通る。
medicine|薬|take medicine|The vet mixed the *medicine* into the cat's food.|獣医は薬を猫のえさに混ぜた。
disease|病気|a serious disease|Scientists found the cause of the banana *disease*.|科学者たちはバナナの病気の原因を突き止めた。
treatment|治療|receive treatment|After a month of *treatment*, the horse could run again.|1か月の治療の後、その馬はまた走れるようになった。
surgery|手術|have surgery|Grandpa was walking two days after his knee *surgery*.|祖父はひざの手術の2日後には歩いていた。
symptom|症状|symptoms of a cold|A sore throat was the first *symptom* of my cold.|のどの痛みが私の風邪の最初の症状だった。
exercise|運動(する)|get regular exercise|Climbing these stairs every day is good *exercise*.|この階段を毎日上るのは良い運動だ。
diet|食事、食生活|a balanced diet|The doctor told him to add more fish to his *diet*.|医者は彼に食事で魚を増やすように言った。
ingredient|材料|fresh ingredients|The secret *ingredient* in this curry is coffee.|このカレーの隠し味(秘密の材料)はコーヒーだ。
appointment|予約、面会の約束|make an appointment|I have an *appointment* with the dentist at four.|4時に歯医者の予約がある。
delay|遅れ、遅らせる|a long delay|The storm caused a three-hour *delay* at the airport.|嵐のため空港で3時間の遅れが出た。
repair|修理する|repair a bicycle|An old man on my street *repairs* violins.|近所のおじいさんはバイオリンを修理している。
reserve|予約する|reserve a table|We *reserved* seats near the window.|私たちは窓の近くの席を予約した。
purchase|購入する|purchase a ticket|You can *purchase* honey at the farm gate for three dollars.|農場の門のところで、はちみつを3ドルで購入できる。
deliver|配達する|deliver a package|A robot *delivers* lunch to offices in this building.|このビルではロボットが各オフィスに昼食を配達する。`,
'気持ち・性質':`confident|自信がある|feel confident|After weeks of practice, I felt *confident* on stage.|何週間も練習したので、舞台で自信を持てた。
anxious|心配して|be anxious about the exam|Leo was *anxious* about his first day at work.|レオは仕事の初日を心配していた。
reluctant|気が進まない|be reluctant to speak|The puppy was *reluctant* to go out in the snow.|その子犬は雪の中に出るのを嫌がった。
curious|好奇心がある|be curious about science|Everyone was *curious* about the box under the tree.|みんな木の下の箱に興味津々だった。
generous|気前のよい|a generous gift|Our *generous* neighbor gave us a whole basket of pears.|気前のよい隣人がナシを一かごまるごとくれた。
responsible|責任がある|be responsible for safety|Yui is *responsible* for feeding the class fish.|ユイはクラスの魚のえさやりを担当している。
efficient|効率的な|an efficient way to learn|Sharing a taxi was the most *efficient* way to get there.|タクシーの相乗りが一番効率的な行き方だった。
convenient|便利な|a convenient location|It is *convenient* to have a post office next door.|郵便局が隣にあるのは便利だ。
necessary|必要な|it is necessary to sleep|A warm jacket is *necessary* even in summer up there.|その高さでは夏でも暖かい上着が必要だ。
available|利用できる|available online|Rooms with an ocean view are not *available* this weekend.|海の見える部屋は今週末は空いていない。
similar|似ている|similar to my idea|My handwriting is *similar* to my father's.|私の字は父の字に似ている。
various|さまざまな|for various reasons|The market sells honey from *various* countries.|その市場ではさまざまな国のはちみつを売っている。
valuable|貴重な|valuable experience|The painting was old but not very *valuable*.|その絵は古いが、あまり価値はなかった。
vague|あいまいな|a vague answer|I have only a *vague* memory of that house.|その家のことはぼんやりとしか覚えていない。
precise|正確な|precise instructions|Baking bread requires *precise* amounts of water and salt.|パン作りには正確な量の水と塩が必要だ。
temporary|一時的な|a temporary job|The school used tents as *temporary* classrooms.|学校はテントを仮の教室として使った。
harmful|有害な|harmful to health|Chocolate is *harmful* to dogs.|チョコレートは犬に有害だ。
familiar|よく知られた|be familiar with the area|A *familiar* voice called me from across the street.|聞き慣れた声が通りの向こうから私を呼んだ。
gradually|徐々に|gradually get better|The sky *gradually* turned orange.|空は徐々にオレンジ色になった。
recently|最近|a recently opened store|My sister has *recently* become interested in chess.|妹は最近チェスに興味を持つようになった。
immediately|すぐに|leave immediately|When the bell rang, the cat *immediately* hid under the sofa.|ベルが鳴ると、猫はすぐにソファの下に隠れた。
eventually|最終的に|eventually succeed|We got lost twice but *eventually* found the waterfall.|2度道に迷ったが、最終的に滝を見つけた。
unfortunately|残念ながら|unfortunately, it rained|*Unfortunately*, the last piece of cake was already gone.|残念ながら、ケーキの最後の一切れはもうなかった。
especially|特に|especially in summer|I love this park, *especially* in the early morning.|この公園が大好きだ。特に早朝が。
approximately|およそ|approximately 50 people|The walk to the lighthouse takes *approximately* 25 minutes.|灯台までは歩いておよそ25分かかる。
regret|後悔する|regret saying that|I *regret* selling my old guitar.|古いギターを売ったことを後悔している。
admire|尊敬する|admire her courage|The whole team *admires* her calm way of leading.|チーム全員が彼女の落ち着いた率い方を尊敬している。
deserve|〜に値する|deserve to win|After that long hike, you *deserve* a big dinner.|あれだけ長く歩いたのだから、ごちそうを食べて当然だ。
apologize|謝る|apologize for being late|He *apologized* for stepping on my foot.|彼は私の足を踏んだことを謝った。
complain|不平を言う|complain about the noise|The guests *complained* about the cold soup.|客たちは冷めたスープに文句を言った。`,
'熟語':`put off|延期する|put off the meeting|We *put off* the picnic until the following Sunday.|ピクニックを次の日曜まで延期した。
call off|中止する|call off the game|They had to *call off* the concert because the singer lost her voice.|歌手の声が出なくなり、コンサートを中止しなければならなかった。
carry out|実行する|carry out a plan|The students *carried out* a survey about school lunches.|生徒たちは給食についての調査を行った。
turn down|断る|turn down an offer|Rin *turned down* the invitation because she had a piano lesson.|リンはピアノのレッスンがあったので招待を断った。
take after|〜に似ている|take after her father|The baby *takes after* his uncle, especially when he laughs.|その赤ちゃんは、特に笑うとおじさんに似ている。
get rid of|〜を処分する|get rid of old clothes|It took all day to *get rid of* the ants in the kitchen.|台所のアリを追い払うのに丸一日かかった。
run out of|〜を使い果たす|run out of money|The printer *ran out of* ink on the last page.|プリンターは最後のページでインクが切れた。
come up with|〜を思いつく|come up with an idea|Aki *came up with* a funny name for our robot.|アキは私たちのロボットにおもしろい名前を思いついた。
keep up with|〜についていく|keep up with the class|Her dog is too old to *keep up with* her bicycle.|彼女の犬は年を取り、自転車についていけない。
look forward to|〜を楽しみにする|look forward to seeing you|The children *look forward to* the first snow every year.|子どもたちは毎年初雪を楽しみにしている。
make up for|〜を埋め合わせる|make up for lost time|He washed the dishes to *make up for* being late.|彼は遅刻の埋め合わせに皿を洗った。
take part in|〜に参加する|take part in an event|Over 200 people *took part in* the sandcastle contest.|200人以上が砂の城コンテストに参加した。
take over|引き継ぐ|take over the family business|Who will *take over* the farm when Mr. Ono retires?|オノさんが引退したら誰が農場を継ぐのだろう。
bring about|引き起こす|bring about change|The new bridge *brought about* big changes on the island.|新しい橋は島に大きな変化をもたらした。
deal with|〜に対処する|deal with a problem|Nurses must *deal with* many kinds of problems every night.|看護師は毎晩さまざまな問題に対処しなければならない。
depend on|〜に頼る、〜次第だ|depend on the weather|Whether we go sailing *depends on* the wind.|ヨットに乗れるかどうかは風次第だ。
result in|〜という結果になる|result in failure|One small mistake *resulted in* a salty birthday cake.|一つの小さなミスで、しょっぱい誕生日ケーキになった。
stand for|〜を表す|what the letters stand for|The letters on the gate *stand for* the owner's name.|門の文字は持ち主の名前を表している。
figure out|理解する、解決する|figure out the answer|It took us an hour to *figure out* how to open the tent.|テントの開き方が分かるまで1時間かかった。
point out|指摘する|point out a mistake|My friend *pointed out* that my socks did not match.|友達が、私の靴下が左右違うと指摘した。
look up to|〜を尊敬する|look up to his coach|Many young swimmers *look up to* Coach Hara.|多くの若い水泳選手がハラコーチを尊敬している。
get along with|〜と仲良くやる|get along with classmates|My parrot does not *get along with* my cat.|うちのオウムは猫と仲が良くない。
in spite of|〜にもかかわらず|in spite of the rain|*In spite of* his fear of heights, he climbed the tower.|高所が怖いにもかかわらず、彼は塔に登った。
on behalf of|〜を代表して|on behalf of the team|The captain accepted the cup *on behalf of* the team.|主将がチームを代表して優勝カップを受け取った。
in charge of|〜を担当して|be in charge of sales|Emi is *in charge of* the lights for the school play.|エミは学校の劇で照明を担当している。
in terms of|〜の点で|in terms of cost|*In terms of* taste, the cheaper tea was better.|味の点では、安いほうのお茶が良かった。
in advance|前もって|book in advance|Please tell us *in advance* if you cannot eat nuts.|ナッツが食べられない場合は前もって教えてください。
in detail|詳しく|explain in detail|She described the thief's hat *in detail*.|彼女は泥棒の帽子を詳しく説明した。
on purpose|わざと|break it on purpose|I left the door open *on purpose* so the cat could come in.|猫が入れるように、わざとドアを開けておいた。
by accident|偶然に|find it by accident|He found the hidden room *by accident* while cleaning.|彼は掃除中に偶然その隠し部屋を見つけた。
at random|無作為に|choose at random|The teacher chose three names *at random*.|先生は無作為に3人の名前を選んだ。
for good|永久に|leave town for good|The old cinema closed *for good* last winter.|その古い映画館は昨冬、永久に閉館した。
in the long run|長い目で見れば|save money in the long run|Good shoes save you money *in the long run*.|良い靴は長い目で見ればお金の節約になる。
as far as I'm concerned|私に関する限り|as far as I'm concerned, it's fine|*As far as I'm concerned*, breakfast is the best meal of the day.|私に関する限り、朝食が一日で最高の食事だ。
be likely to|〜しそうである|be likely to rain|The trains *are likely to* stop if the snow gets heavier.|雪がひどくなれば電車は止まりそうだ。
be used to -ing|〜に慣れている|be used to getting up early|Sailors *are used to sleeping* on moving ships.|船乗りは揺れる船で眠ることに慣れている。
be supposed to|〜することになっている|be supposed to meet at six|You *are supposed to* take off your shoes here.|ここでは靴を脱ぐことになっている。
end up|結局〜になる|end up staying home|We missed the bus and *ended up* walking home.|バスに乗り遅れ、結局歩いて帰ることになった。
no longer|もはや〜ない|no longer available|The clock tower *no longer* rings at noon.|その時計塔はもう正午に鳴らない。
sooner or later|遅かれ早かれ|find out sooner or later|*Sooner or later*, she will notice the broken vase.|遅かれ早かれ、彼女は割れた花瓶に気づくだろう。`};
// 語の難しさ(1=やさしい 3=難しい)。どちらにもない語は2。学習者の正解率が出ると、アプリ側で補正する
const EASY='environment,waste,discover,produce,increase,decrease,recycle,temperature,material,customer,community,improve,provide,replace,traditional,government,education,experience,knowledge,ability,avoid,allow,medicine,exercise,repair,deliver,attend,experiment,necessary,convenient,similar,recently,especially,disaster,surface,put off,take part in,look forward to,depend on,no longer,get along with,in spite of,by accident'.split(',');
const HARD='extinct,habitat,absorb,evidence,artificial,analyze,labor,profit,establish,invest,regulation,supply,employer,surgery,symptom,ingredient,treatment,purchase,reluctant,vague,precise,temporary,approximately,eventually,deserve,admire,anxious,turn down,take after,make up for,bring about,result in,call off,on behalf of,in terms of,at random,for good,in the long run,as far as I\'m concerned,point out'.split(',');
