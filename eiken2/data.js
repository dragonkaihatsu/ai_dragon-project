// 教材データ。設問は [番号, 問題文, [選択肢4つ], 正解(1〜4), 解説]
const TIME=[['大問1',12],['大問2',10],['大問3',18],['要約',18],['意見論述',20],['見直し',7]];
const PLAN=['単語「環境・科学」、文法1〜5','単語「社会・仕事」、文法6〜10と確認問題','単語「学校・生活・健康」、大問1','単語「気持ち・性質」、大問2','熟語の前半、大問3','熟語の後半、要約2題','意見論述2題、リスニング','公式の過去問を85分で通し、弱点に戻る。一次後に面接'];
const VOCAB={'環境・科学':`environment|環境|protect the environment
pollution|汚染|air pollution
waste|廃棄物、浪費する|reduce food waste
resource|資源|natural resources
climate|気候|climate change
species|(生物の)種|endangered species
habitat|生息地|lose their habitat
extinct|絶滅した|become extinct
disaster|災害|a natural disaster
survive|生き残る|survive the winter
produce|生産する|produce electricity
release|放出する|release gas into the air
absorb|吸収する|absorb water
decrease|減る、減少|decrease by 10 percent
recycle|再利用する|recycle plastic bottles
artificial|人工の|artificial light
evidence|証拠|find evidence of water
experiment|実験|carry out an experiment
discover|発見する|discover a new planet
method|方法|a new method of farming
analyze|分析する|analyze the data
invention|発明|a useful invention
material|材料、素材|building materials
surface|表面|the surface of the moon
temperature|温度、気温|a sudden drop in temperature`,
'社会・仕事':`economy|経済|the local economy
industry|産業|the tourism industry
government|政府|the Japanese government
population|人口|an aging population
citizen|市民|citizens of the city
community|地域社会|the local community
employee|従業員|hire new employees
employer|雇い主|a letter from her employer
labor|労働|a labor shortage
shortage|不足|a water shortage
profit|利益|make a profit
customer|客|attract more customers
demand|需要、要求する|meet the demand
supply|供給する|supply food to the island
expand|拡大する|expand a business
establish|設立する|establish a company
invest|投資する|invest money in education
afford|〜する余裕がある|cannot afford a car
improve|改善する|improve working conditions
require|必要とする|require special training
provide|提供する|provide people with food
replace|取りかえる|replace workers with robots
increase|増える、増加|an increase in prices
regulation|規則、規制|safety regulations
transportation|交通機関|public transportation
traditional|伝統的な|traditional crafts
opportunity|機会|an opportunity to work abroad`,
'学校・生活・健康':`education|教育|receive a good education
knowledge|知識|knowledge of history
ability|能力|the ability to speak English
experience|経験(する)|gain experience
assignment|課題|hand in an assignment
graduate|卒業する|graduate from university
encourage|励ます、促す|encourage children to read
concentrate|集中する|concentrate on studying
participate|参加する|participate in a contest
apply|申し込む|apply for a job
attend|出席する|attend a meeting
allow|許す|allow students to use phones
prevent|防ぐ|prevent accidents
avoid|避ける|avoid eating late at night
medicine|薬|take medicine
disease|病気|a serious disease
treatment|治療|receive treatment
surgery|手術|have surgery
symptom|症状|symptoms of a cold
exercise|運動(する)|get regular exercise
diet|食事、食生活|a balanced diet
ingredient|材料|fresh ingredients
appointment|予約、面会の約束|make an appointment
delay|遅れ、遅らせる|a long delay
repair|修理する|repair a bicycle
reserve|予約する|reserve a table
purchase|購入する|purchase a ticket
deliver|配達する|deliver a package`,
'気持ち・性質':`confident|自信がある|feel confident
anxious|心配して|be anxious about the exam
reluctant|気が進まない|be reluctant to speak
curious|好奇心がある|be curious about science
generous|気前のよい|a generous gift
responsible|責任がある|be responsible for safety
efficient|効率的な|an efficient way to learn
convenient|便利な|a convenient location
necessary|必要な|it is necessary to sleep
available|利用できる|available online
similar|似ている|similar to my idea
various|さまざまな|for various reasons
valuable|貴重な|valuable experience
vague|あいまいな|a vague answer
precise|正確な|precise instructions
temporary|一時的な|a temporary job
harmful|有害な|harmful to health
familiar|よく知られた|be familiar with the area
gradually|徐々に|gradually get better
recently|最近|a recently opened store
immediately|すぐに|leave immediately
eventually|最終的に|eventually succeed
unfortunately|残念ながら|unfortunately, it rained
especially|特に|especially in summer
approximately|およそ|approximately 50 people
regret|後悔する|regret saying that
admire|尊敬する|admire her courage
deserve|〜に値する|deserve to win
apologize|謝る|apologize for being late
complain|不平を言う|complain about the noise`,
'熟語':`put off|延期する|put off the meeting
call off|中止する|call off the game
carry out|実行する|carry out a plan
turn down|断る|turn down an offer
take after|〜に似ている|take after her father
get rid of|〜を処分する|get rid of old clothes
run out of|〜を使い果たす|run out of money
come up with|〜を思いつく|come up with an idea
keep up with|〜についていく|keep up with the class
look forward to|〜を楽しみにする|look forward to seeing you
make up for|〜を埋め合わせる|make up for lost time
take part in|〜に参加する|take part in an event
take over|引き継ぐ|take over the family business
bring about|引き起こす|bring about change
deal with|〜に対処する|deal with a problem
depend on|〜に頼る、〜次第だ|depend on the weather
result in|〜という結果になる|result in failure
stand for|〜を表す|what the letters stand for
figure out|理解する、解決する|figure out the answer
point out|指摘する|point out a mistake
look up to|〜を尊敬する|look up to his coach
get along with|〜と仲良くやる|get along with classmates
in spite of|〜にもかかわらず|in spite of the rain
on behalf of|〜を代表して|on behalf of the team
in charge of|〜を担当して|be in charge of sales
in terms of|〜の点で|in terms of cost
in advance|前もって|book in advance
in detail|詳しく|explain in detail
on purpose|わざと|break it on purpose
by accident|偶然に|find it by accident
at random|無作為に|choose at random
for good|永久に|leave town for good
in the long run|長い目で見れば|save money in the long run
as far as I'm concerned|私に関する限り|as far as I'm concerned, it's fine
be likely to|〜しそうである|be likely to rain
be used to -ing|〜に慣れている|be used to getting up early
be supposed to|〜することになっている|be supposed to meet at six
end up|結局〜になる|end up staying home
no longer|もはや〜ない|no longer available
sooner or later|遅かれ早かれ|find out sooner or later`};
const GRAMMAR=[['現在完了','過去から今へのつながり。継続・経験・完了を表す。','The number of tourists has increased since 2022.','2022年以来、観光客の数は増えている。'],
['関係代名詞','名詞を後ろから説明する。主語の代わりなら who / which / that。','People who live in cities often use trains.','都市に住む人々はよく電車を使う。'],
['関係副詞','後ろに完全な文が続くときは where / when / why。','This is a place where children can play safely.','ここは子どもが安全に遊べる場所だ。'],
['分詞の後置修飾','「〜している」は -ing、「〜された」は過去分詞。','Food produced locally is often fresh.','地元で作られた食べ物は新鮮なことが多い。'],
['分詞構文','接続詞と主語を省いて状況を加える。','Feeling tired, she went to bed early.','疲れを感じて、彼女は早く寝た。'],
['仮定法','今の事実と違う想像は If + 過去形, would + 原形。','If I had more time, I would learn Spanish.','もっと時間があれば、スペイン語を学ぶのに。'],
['不定詞と動名詞','enjoy, avoid, finish は -ing、decide, hope, plan は to。','They decided to avoid using plastic bags.','彼らはビニール袋を使わないことに決めた。'],
['使役と知覚','make / let / have + 人 + 原形。have + 物 + 過去分詞は「してもらう」。','I had my computer repaired.','パソコンを修理してもらった。'],
['比較','The + 比較級 …, the + 比較級 ~ は「…ほど~」。','The more you read, the easier it becomes.','読めば読むほど簡単になる。'],
['譲歩','although + 文、despite + 名詞。意味は同じでも形が違う。','Although it was raining, they went out.','雨が降っていたが、彼らは出かけた。']];
const Q={
g:[['g1','I know a girl (&emsp;&emsp;) father is a famous pianist.',['who','whose','which','whom'],2,'「その女の子の父親」なので所有を表す whose。'],
['g2','(&emsp;&emsp;) the bad weather, many people came to the festival.',['Although','Because','Despite','While'],3,'後ろが名詞 the bad weather だけなので、前置詞の Despite。Although の後には文が来る。'],
['g3','If I (&emsp;&emsp;) a car, I would drive you to the airport.',['had','have','will have','have had'],1,'would があるので仮定法過去。If の中は過去形。'],
['g4','My sister had her hair (&emsp;&emsp;) yesterday.',['cut','cutting','to cut','cuts'],1,'have + 物 + 過去分詞で「〜してもらう」。cut の過去分詞は cut。'],
['g5','The language (&emsp;&emsp;) in that country is Portuguese.',['speaking','speaks','to speak','spoken'],4,'言語は「話される」側なので過去分詞 spoken。'],
['g6','You should avoid (&emsp;&emsp;) coffee late at night.',['to drink','drink','drinking','drank'],3,'avoid の後は動名詞。'],
['g7','The (&emsp;&emsp;) you practice, the better you will play.',['much','more','most','many'],2,'The + 比較級, the + 比較級。'],
['g8','This is the town (&emsp;&emsp;) my grandparents met.',['which','what','that it','where'],4,'my grandparents met は欠けた要素のない文なので、関係副詞 where。']],
p1:[[1,'The old bridge was no longer safe, so the city decided to (&emsp;&emsp;) it and build a new one.',['imitate','greet','demolish','supply'],3,'「安全でない」「新しいのを建てる」から demolish「取り壊す」。imitate まねる、greet あいさつする、supply 供給する。'],
[2,'Kenta was (&emsp;&emsp;) to ask the professor for help at first, but his friends encouraged him, and he finally went to her office.',['reluctant','artificial','fluent','identical'],1,'励まされてやっと行ったので reluctant「気が進まない」。artificial 人工の、fluent 流ちょうな、identical 同一の。'],
[3,'A: Did you finish the report?<br>B: Not yet. I still need to (&emsp;&emsp;) the data we collected last month to find out what it means.',['scold','bury','decorate','analyze'],4,'データの意味を知るために行うのは analyze「分析する」。scold しかる、bury 埋める、decorate 飾る。'],
[4,'Because of the heavy snow, there was a long (&emsp;&emsp;) before the train finally left the station.',['harvest','delay','reward','profit'],2,'大雪とやっと出発したことから delay「遅れ」。harvest 収穫、reward 報酬、profit 利益。'],
[5,'The museum has a large (&emsp;&emsp;) of paintings from the 19th century, including several by famous French artists.',['permission','collection','reaction','destination'],2,'a collection of 〜で「〜の収集品」。permission 許可、reaction 反応、destination 目的地。'],
[6,'Ms. Ito’s instructions were so (&emsp;&emsp;) that nobody in the class was sure what they were supposed to do.',['punctual','generous','precise','vague'],4,'誰も何をすべきか分からないので vague「あいまいな」。precise「正確な」は逆の意味。punctual 時間を守る、generous 気前のよい。'],
[7,'The company plans to (&emsp;&emsp;) its business to Southeast Asia by opening stores in Vietnam and Thailand next year.',['expand','forgive','resist','melt'],1,'新しい国に店を出すので expand「拡大する」。forgive 許す、resist 抵抗する、melt 溶ける。'],
[8,'A: I heard Lisa won the speech contest.<br>B: Yes, she really (&emsp;&emsp;) it. She practiced every day for three months.',['regretted','borrowed','deserved','avoided'],3,'毎日練習したので「受賞に値した」deserved。regret 後悔する、borrow 借りる、avoid 避ける。'],
[9,'Many wild animals lost their (&emsp;&emsp;) when the forest was cut down to make room for farms.',['currency','ingredient','habitat','surgery'],3,'森が切られて失うのは habitat「生息地」。currency 通貨、ingredient 材料、surgery 手術。'],
[10,'The weather changed (&emsp;&emsp;). It was sunny in the morning, but by noon it was snowing hard.',['dramatically','politely','financially','honestly'],1,'晴れから大雪への変化なので dramatically「劇的に」。politely 礼儀正しく、financially 金銭的に、honestly 正直に。'],
[11,'Yuki had planned to study abroad this year, but she had to (&emsp;&emsp;) the trip until next spring because her mother became ill.',['give off','put off','take after','break into'],2,'until next spring があるので put off「延期する」。give off (においなどを)発する、take after 似ている、break into 押し入る。'],
[12,'A: This hotel is too expensive for us.<br>B: You’re right. Let’s (&emsp;&emsp;) a cheaper one near the station.',['run out of','look down on','get rid of','search for'],4,'もっと安いホテルを「探す」ので search for。look down on は「見下す」。'],
[13,'The soccer game was held (&emsp;&emsp;) the heavy rain, and both teams played until the end.',['in spite of','on behalf of','in charge of','by means of'],1,'大雨と試合の実施は逆の関係なので in spite of「〜にもかかわらず」。by means of は「〜によって(手段)」。'],
[14,'Everyone says that Emma (&emsp;&emsp;) her grandmother. They have the same eyes and the same smile.',['carries out','turns down','takes after','makes up for'],3,'目と笑顔が同じなので take after「〜に似ている」。'],
[15,'The new employee did not know how to use the machine, so she asked her boss to explain it (&emsp;&emsp;).',['at random','in detail','on purpose','for good'],2,'使い方を知らないので in detail「詳しく」。at random 無作為に、on purpose わざと、for good 永久に。'],
[16,'The restaurant (&emsp;&emsp;) of fresh fish by seven o’clock, so some customers had to order meat dishes instead.',['let go','made fun','took care','ran out'],4,'肉料理を頼むしかなかったので run out of「〜を切らす」。make fun of からかう、take care of 世話をする。'],
[17,'A: Do I have to wear a suit to your party?<br>B: No. As far as I’m (&emsp;&emsp;), you can wear anything you like.',['concerned','pretended','delivered','invented'],1,'as far as I’m concerned で「私に関する限り」。']],
p2a:[[18,'',['become cheaper every year','are sold to other countries','end up as garbage','are made by hand'],3,'前に「捨てて新品を買う」「直せる人が少ない」とあり、As a result が続く。結果は「ごみになる」。'],
[19,'',['Instead','For example','Otherwise','Similarly'],1,'「渡して帰るだけではない」の後で「隣に座って修理に加わる」と述べる。not A. Instead, B の形。'],
[20,'',['need to earn money','enjoy talking with people','want to buy new tools','have broken items at home'],2,'直前の「新しい友人を作れる」、直後の「地域とつながる手段」と合うのは「人と話すのが楽しい」。']],
p2b:[[21,'',['be heard clearly','be learned from humans','continue all night','sound like traffic'],1,'次の文に「車の低い音が自然の音を消すので簡単ではない」とある。歌は「はっきり聞こえる」必要がある。'],
[22,'',['In short','For instance','Even so','In the same way'],3,'「小さな声で歌った」のに「より遠くまで聞こえた」ので逆接。Even so は「それでも」。'],
[23,'',['find their way home easily','live longer in the countryside','recognize human voices','adapt quickly to their environment'],4,'次の文の「短い期間で歌い方を変えた」を言いかえたのが adapt quickly。']],
p3a:[[24,'Last Saturday, Saki',['taught a science lesson at her school.','visited the center to talk about volunteering.','took some children to a park.','bought tools for an experiment.'],2,'第1段落 Thank you for coming to the … Center last Saturday to talk with us about volunteering と一致。'],
[25,'What will be different about the camp this year?',['More children than last year will take part.','The staff will not teach lessons in the mornings.','Volunteers will not have to go to the park.','The outdoor activities will finish by 2:30.'],4,'第2段落の最後。昨年、暑さで体調を崩した人がいたので、今年は屋外活動を2時半までに終える。'],
[26,'What is one thing that Daniel asks Saki to do?',['Tell him what she will need for her activity.','Attend both of the safety training sessions.','Buy some lemons before the camp begins.','Choose the children who will join the camp.'],1,'第3段落 Could you send me a list of the things you will need の言いかえ。講習は同じ内容が2回あり、参加は1回でよい。買うのはセンター側。']],
p3b:[[27,'Why is the loss of traditional crop varieties a concern?',['They produce larger harvests than modern varieties.','They are the only crops that farmers know how to grow.','They may have features that could help create better crops.','They cost less to store than other kinds of seeds.'],3,'第1段落後半。病気や乾燥に耐える性質を使い、より強い作物を開発できるかもしれない。'],
[28,'What is one problem that seed banks have?',['They can lose their seeds because of accidents or wars.','They do not have enough kinds of seeds to store.','Farmers are not willing to share seeds with them.','Most of them were built too far from farms.'],1,'第2段落。洪水、火災、戦争、冷凍庫の故障などで収集物が失われることがある。'],
[29,'The location of the vault in Svalbard was chosen partly because',['many scientists were already living there.','it was close to countries with large farms.','the electricity there was very cheap.','the cold ground helps to protect the seeds.'],4,'第3段落。地面が一年中凍っているため、停電しても長く低温を保てる。'],
[30,'What did the research organization do in 2015?',['It built a second vault in Lebanon.','It took out seeds that it had stored in the vault.','It stopped sending seeds because of a war.','It bought new seeds from Norwegian farmers.'],2,'第4段落。アレッポ近くでの活動が難しくなり、預けていた種子の一部を取り出した。'],
[31,'Which of the following statements is true?',['The vault was built near Aleppo to protect seeds from war.','Countries have to pay a fee to keep seeds in the vault.','Only those who stored seeds can take them out of the vault.','Farmers today grow more varieties of crops than in the past.'],3,'第3段落の最後 nobody else is allowed to take them out と一致。1は場所、2は料金、4は第1段落と矛盾する。']]};
const TEXT={p2a:['A　Repair Cafés',`When a toaster or a lamp stops working, many people simply throw it away and buy a new one. Repairing an old item often costs more than replacing it, and few people today know how to fix things themselves. As a result, large amounts of household goods ( 18 ). In 2009, a Dutch woman named Martine Postma decided to do something about this problem. She organized an event in Amsterdam where people could bring broken items and have them repaired for free.
The event was called a Repair Café, and the idea soon spread to other countries. At a typical Repair Café, volunteers who are good at fixing electrical goods, clothes, or bicycles sit at tables with their tools. However, visitors do not just hand over their items and leave. ( 19 ), they sit next to a volunteer and take part in the repair. In this way, they learn skills that they can use at home.
Repair Cafés also have another benefit. Many towns have elderly people who have useful skills but few chances to meet others. By volunteering, they can share their knowledge with younger visitors and make new friends. Some volunteers say that they come not because they like machines but because they ( 20 ). For these people, fixing a radio is also a way of connecting with their community.`],
p2b:['B　City Birds',`Birds sing for important reasons. Male birds use songs to attract females and to warn other males to stay away. For this to work, however, the songs must ( 21 ). In cities, this is not easy because the low sounds of cars and trucks cover up many natural sounds. Researchers have found that some birds in noisy areas have changed their songs by singing louder or at a higher pitch.
In the spring of 2020, scientists in the San Francisco area had a rare chance to study this. Because of COVID-19, many people stayed home, and traffic noise fell greatly. The scientists recorded the songs of birds called white-crowned sparrows and compared them with recordings from earlier years. They found that the birds were singing more softly than before. ( 22 ), their songs could be heard from farther away because the city was so quiet.
The study suggests that birds can ( 23 ). When the noise decreased, the birds changed the way they sang within a short time. This is good news because it means that efforts to make cities quieter, such as building roads that produce less noise, could help wildlife sooner than many people expect.`],
p3a:['A　Eメール',`#From: Daniel Moore
#To: Saki Tanaka
#Date: June 3
#Subject: Summer Science Camp
#Dear Saki,
Thank you for coming to the Greenhill Community Center last Saturday to talk with us about volunteering at our Summer Science Camp. We enjoyed hearing about the experiments you do in your high school science club. We would be very happy to have you as one of our volunteers this August.
The camp will run for five days, from August 3 to August 7. About 40 elementary school children will take part. In the mornings, our staff members will teach lessons, and volunteers will help the children with their experiments. In the afternoons, everyone will go to the park next to the center to look for plants and insects. Last year, some volunteers became sick because of the heat, so this year we will finish the outdoor activities by 2:30.
All volunteers must attend a safety training session before the camp. We will hold the same session twice, on July 11 and July 18, so please let me know which day is better for you. Also, you said that you would like to show the children how to make a simple battery from lemons. I think it’s a wonderful idea. Could you send me a list of the things you will need by June 20? We will buy everything for you.
#Sincerely,
#Daniel Moore, Camp Manager`],
p3b:['B　A Safe Place for Seeds',`There are more than 1,700 seed banks around the world. These are places where the seeds of many kinds of plants, especially food crops, are stored. Farmers today tend to grow only a small number of crop varieties that produce large harvests. As a result, many traditional varieties have disappeared from fields. This is a serious concern because old varieties may have useful characteristics, such as the ability to survive diseases or dry weather. If scientists can use the seeds of these plants, they may be able to develop stronger crops in the future.
However, seed banks themselves are not always safe. Some have been damaged by floods and fires, while others have been destroyed in wars. Even a simple problem, such as a broken freezer or a lack of money, can cause a collection to be lost. For this reason, experts decided that copies of the seeds should be kept in an extremely safe place. In 2008, the Svalbard Global Seed Vault was opened on a Norwegian island far north of the Arctic Circle.
The vault was built deep inside a mountain. The seeds are kept at minus 18 degrees Celsius, and the location was chosen partly because the ground there is frozen all year round. Even if the electricity stopped, the seeds would stay cold for a long time. Countries and organizations can store their seeds in the vault without paying a storage fee. The seeds continue to belong to those who sent them, and nobody else is allowed to take them out.
In 2015, the vault proved its value. A research organization had kept an important seed bank near the city of Aleppo in Syria, but the war there made it impossible for its scientists to continue their work as usual. Fortunately, they had sent copies of many of their seeds to Svalbard. They took some of these seeds out, planted them in Lebanon and Morocco, and collected new seeds. Later, they returned seeds to the vault. This was the first time that seeds had been taken out of the vault, and it showed how important such a backup can be.`]};
// ライティング [id, 見出し, 問題文, 最少語数, 最多語数, 解答例, ポイント]
const WS=[['s1','要約 練習1',`When people want to read books, many of them go to a library or a bookstore. However, these days there is another choice. Some people use services that let them read as many e-books as they like for a monthly fee.
There are some good points about these services. Users can carry hundreds of books on one smartphone, so they can read anywhere without a heavy bag. Also, because the price does not change however many books they read, they often try books on subjects that they have never been interested in before.
On the other hand, some popular new books are not available on such services, so users may still have to buy them separately. In addition, people who look at a screen for many hours often say that their eyes become tired.`,45,55,'Some people pay a monthly fee to read as many e-books as they want. These services allow users to read anywhere easily and encourage them to explore unfamiliar subjects. However, users may need to buy some popular new books separately, and reading on screens for a long time can make their eyes tired.','try books on subjects that they have never been interested in を explore unfamiliar subjects と短く言いかえています。図書館や書店の話は導入なので省きます。'],
['s2','要約 練習2',`In the past, people who traveled short distances in cities usually walked or took a bus or a taxi. Recently, some cities have introduced electric scooters. People can find one with a smartphone app and rent it for a short time.
These scooters have become popular for some reasons. They can be picked up and returned at many places, so people do not need to wait for a bus. They also do not produce gases while they are being used, so they help to keep the air in cities clean.
However, some users ride too fast or do not follow traffic rules, and people walking on the street have been hurt. Moreover, scooters that are left on sidewalks block the way for people with wheelchairs or baby strollers.`,45,55,'Some cities now offer electric scooters that people can rent for short trips. They are convenient because people do not have to wait for buses, and they help keep city air clean. However, careless riders sometimes injure pedestrians, and scooters left on sidewalks can prevent other people from passing safely.','「速すぎる」「規則を守らない」を careless riders、「歩いている人」を pedestrians とまとめています。']];
const WO=[['o1','意見論述 練習1','TOPIC: Some people say that schools should teach students how to manage money. Do you agree with this opinion?\nPOINTS: Future life / Class time / Parents',80,100,'I agree that schools should teach students how to manage money. First, this knowledge is useful for their future lives. Many young people start living alone after high school, and they need to plan how much to spend on rent and food. If they learn this at school, they can avoid serious money problems. Second, not all parents can teach their children about money. Some parents are too busy or do not have enough knowledge themselves. By learning at school, every student can have the same chance. Therefore, I think schools should teach money management.','理由ごとに「誰が、どう困り、どう良くなるか」まで説明しています。POINTSは使っても使わなくてもかまいません。反対なら、授業時間の不足や家庭で教えるべきことを理由にできます。'],
['o2','意見論述 練習2','TOPIC: These days, some restaurants use robots to serve food. Do you think more restaurants will use robots in the future?\nPOINTS: Cost / Labor shortage / Communication',80,100,'I think more restaurants will use robots in the future. To begin with, many restaurants cannot find enough workers, especially on weekends and at night. Robots can carry dishes for many hours without getting tired, so they can help restaurants stay open. In addition, robots can reduce costs in the long run. Although they are expensive at first, owners do not have to pay them every month as they do with staff. With the money they save, they can offer better food at lower prices. For these reasons, I believe robots will become more common in restaurants.','問いは「良いか」ではなく「増えるか」です。問いの形に合わせて will で答えます。']];
// リスニング [番号, 原稿, 選択肢, 正解, 解説]  M/W=話者 Q=質問
const L={l1:[['L1','W: Excuse me. I bought this jacket here yesterday, but the zipper is broken.|M: I’m so sorry, ma’am. Would you like your money back, or shall we give you a new one?|W: I really like the jacket, so I’d like a new one, please.|M: Certainly. I’ll check if we have the same size.|Q: What does the woman want to do?',['Get her money back.','Exchange the jacket.','Have the zipper repaired.','Try on a larger size.'],2,'I’d like a new one が根拠。返金の提案は断っている。'],
['L2','M: Hi, Kate. Are you still coming to the movie with us tonight?|W: I wanted to, but my manager asked me to work because another waiter is sick.|M: That’s too bad. How about going on Sunday instead?|W: Sunday is perfect. I have the whole day off.|Q: Why can’t the woman go to the movie tonight?',['She is feeling sick.','She has seen it before.','She has to study for a test.','She has to work.'],4,'but の後の my manager asked me to work が答え。病気なのは別の店員。'],
['L3','W: Honey, have you seen my glasses? I’ve looked everywhere in the living room.|M: Did you check the car? You were wearing them when you drove home last night.|W: Oh, you’re right. I took them off before I got out.|M: I’ll go and look. I need to get my umbrella from there anyway.|Q: What will the man do next?',['Go to the car.','Buy an umbrella.','Clean the living room.','Drive to work.'],1,'I’ll go and look の行き先は車。next を問う問題は最後の発言に注意。'],
['L4','M: City Library, how can I help you?|W: Hello. I borrowed a book two weeks ago, and it’s due today. Can I keep it for another week?|M: Let me check. I’m afraid someone else is waiting for that book.|W: I see. Then I’ll bring it back this afternoon.|Q: Why does the woman call the library?',['To ask about its opening hours.','To say that she lost a book.','To ask if she can keep a book longer.','To reserve a new book.'],3,'Can I keep it for another week? を keep a book longer と言いかえている。'],
['L5','W: Ben, how was your first week at the new school?|M: It was good, Mom. The teachers are kind, and I’ve already joined the tennis club.|W: Great. Is there anything you’re worried about?|M: Well, the math class is harder than at my old school. I may need some help.|Q: What is the boy worried about?',['Making new friends.','His math class.','Joining a club.','Getting to school on time.'],2,'Well, の後で the math class is harder と言っている。'],
['L6','M: Welcome to Rosa’s Kitchen. Do you have a reservation?|W: No, we don’t. Is there a table for four?|M: There’s one free outside on the terrace right now, but you’d have to wait about 40 minutes for one inside.|W: Hmm, it’s a little cold, but the children are hungry. We’ll take the one outside.|Q: What does the woman decide to do?',['Wait for a table inside.','Go to another restaurant.','Make a reservation for later.','Sit at an outside table.'],4,'最後の We’ll take the one outside が決定。']],
l2:[['L7','M: Yumi started learning the guitar last year. At first, she practiced alone by watching videos on the Internet, but she did not improve very much. Last month, she began taking lessons from her neighbor, who used to be a music teacher. Now she can play three songs, and she plans to play one at her brother’s wedding.|Q: How did Yumi become better at playing the guitar?',['By taking lessons from her neighbor.','By watching videos every day.','By joining a band with her brother.','By studying music at college.'],1,'動画では上達せず、but の後で近所の人のレッスンが出てくる。'],
['L8','W: Attention, shoppers. Thank you for visiting Parkside Department Store. Our summer sale on the third floor ends today. All swimsuits and sandals are 50 percent off. Also, customers who spend over 50 dollars today will receive a free tote bag at the service counter on the first floor.|Q: How can customers get a free tote bag?',['By visiting the third floor.','By buying a swimsuit.','By spending more than 50 dollars.','By becoming a member of the store.'],3,'customers who spend over 50 dollars が条件。50 percent と混同しない。'],
['L9','M: Octopuses are known for being intelligent, but their bodies are also surprising. An octopus has three hearts. Two of them send blood through the parts of the body used for breathing, and the other one sends blood to the rest of the body. Also, the blood of an octopus is blue, not red.|Q: What is one thing we learn about octopuses?',['They have two brains.','They have three hearts.','Their blood is red.','They breathe through their arms.'],2,'An octopus has three hearts がそのまま根拠。two や blue の情報と混ぜない。'],
['L10','W: Last weekend, Mark went camping with his friends. They had planned to cook curry, but when they arrived, Mark realized he had left the rice at home. Luckily, a family camping nearby gave them some bread, and they ate the curry with that. Mark thanked them by helping them put up their tent.|Q: What was Mark’s problem?',['He could not find the campsite.','He broke a family’s tent.','He did not like the curry.','He forgot to bring some food.'],4,'left the rice at home を forgot to bring some food と言いかえている。'],
['L11','M: Good morning, everyone, and welcome aboard. We will arrive at Whale Island in about 45 minutes. Because the sea is rough today, please stay in your seats while the boat is moving. Hot drinks will not be sold this morning, but cold drinks are available from the machine at the back.|Q: What are passengers asked to do?',['Remain in their seats.','Move to the back of the boat.','Buy drinks before leaving.','Show their tickets.'],1,'please の後が指示。stay を remain と言いかえている。'],
['L12','W: Emi works for a computer company. She used to take the train to work, but it was always crowded, and she felt tired before the day began. Three months ago, she started cycling to the office. It takes ten minutes longer, but she feels healthier and can concentrate better in the morning.|Q: Why did Emi stop taking the train?',['It was too expensive.','The station was far away.','It was always crowded.','It took longer than cycling.'],3,'it was always crowded が理由。時間は自転車のほうが長いので4は逆。']]};
const IV=[['No. 1　カードの内容','According to the passage, how do some stores help customers reduce plastic waste?','By offering machines for refilling bottles.','how で聞かれたら By -ing で答えます。本文の by doing so の前にある動詞を探し、offer を offering に変えるだけです。'],
['No. 2　3コマの説明(準備20秒)','Now, please look at the picture and describe the situation. You have 20 seconds to prepare. Your story should begin with the sentence on the card.','One day, Mr. and Mrs. Mori were talking at a supermarket. Mr. Mori said to his wife, “Let’s bring our own bottles.” The next day at the supermarket, Mrs. Mori was filling a bottle with shampoo. Mr. Mori was holding a bag. A week later at home, Mr. Mori was putting a bottle on a shelf. Mrs. Mori was happy that they had less garbage.','各コマ2文が目安です。矢印の時間表現を最初に言い、動作は過去進行形で話します。せりふは said to 〜 の後にそのまま続けます。'],
['No. 3　話題に関する意見','Some people say that stores should stop giving customers plastic bags. What do you think about that?','I agree. Plastic bags are often thrown away after being used only once. If stores stop giving them, more people will bring their own bags.','I agree / I disagree の後に2文。理由と、その結果や例を1文ずつ。反対なら I disagree. Some people decide to go shopping suddenly. They need bags to carry their things.'],
['No. 4　身近な話題の意見','Today, many people buy things on the Internet. Do you think people will stop going to stores in the future?','No. — Why not? — Many people want to see and touch products before buying them. Also, going shopping with friends or family is fun.','Yes / No を先に言うと、Why? または Why not? と聞かれます。2文で答えましょう。']];
