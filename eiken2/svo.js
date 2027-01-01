// 1文ずつモード。1行=1文。だれが|どうする|何を(英文の一部)|日本語3つ。文の中に2組あるときは & で区切る
const SVO={p2a:`many people|throw|it away and buy a new one|多くの人は|捨てて、買う|壊れた物を捨てて、新しい物を
Repairing an old item|costs|more than replacing it|古い物を直すことは|お金がかかる|買いかえるよりも多く & few people today|know|how to fix things themselves|今の人のほとんどは|知らない|自分で物を直す方法を
large amounts of household goods|( 18 )||大量の家庭用品が|空所。どうなるかを選ぶ|
a Dutch woman named Martine Postma|decided|to do something about this problem|マルティーネ・ポストマというオランダ人女性が|決めた|この問題に取り組むことを
She|organized|an event in Amsterdam|彼女(ポストマさん)は|開いた|アムステルダムで催しを
The event|was called|a Repair Café|その催しは|呼ばれた|リペアカフェと & the idea|spread|to other countries|その考えは|広まった|ほかの国へ
volunteers who are good at fixing electrical goods, clothes, or bicycles|sit|at tables with their tools|修理が得意なボランティアが|座っている|道具を持って机に
visitors|do not just hand over|their items|訪れた人は|渡すだけではない|自分の物を
they|sit|next to a volunteer|彼ら(訪れた人)は|座る|ボランティアの隣に
they|learn|skills that they can use at home|彼ら(訪れた人)は|学ぶ|家で使える技術を
Repair Cafés|have|another benefit|リペアカフェには|ある|もう一つの良い点が
Many towns|have|elderly people who have useful skills|多くの町には|いる|役立つ技術を持つ高齢者が
they|can share|their knowledge with younger visitors|彼ら(高齢者)は|伝えられる|自分の知識を若い人に
Some volunteers|say|that they come not because they like machines|ボランティアの中には|言う人がいる|機械が好きだから来るのではない、と
fixing a radio|is|a way of connecting with their community|ラジオを直すことは|〜である|地域とつながる方法`,
p2b:`Birds|sing|for important reasons|鳥は|歌う|大切な理由のために
Male birds|use|songs|オスの鳥は|使う|歌を(メスを呼び、ほかのオスを遠ざけるため)
the songs|must|( 21 )|その歌は|〜なければならない|空所。どうでなければならないかを選ぶ
this|is not|easy|これ(歌が届くこと)は|〜ではない|簡単 & the low sounds of cars and trucks|cover up|many natural sounds|車の低い音が|消してしまう|多くの自然の音を
Researchers|have found|that some birds in noisy areas have changed their songs|研究者たちは|発見した|騒がしい場所の鳥が歌を変えたことを
scientists in the San Francisco area|had|a rare chance to study this|サンフランシスコ周辺の科学者たちは|得た|これを調べるめったにない機会を
many people|stayed|home|多くの人が|とどまった|家に & traffic noise|fell|greatly|交通の騒音が|減った|大きく
The scientists|recorded|the songs of birds|科学者たちは|録音した|鳥の歌を
They|found|that the birds were singing more softly than before|彼ら(科学者たち)は|気づいた|鳥が前より小さな声で歌っていることに
their songs|could be heard|from farther away|鳥の歌は|聞こえた|もっと遠くから
The study|suggests|that birds can|この研究は|示している|鳥が( 23 )できることを
the birds|changed|the way they sang|鳥たちは|変えた|歌い方を
This|is|good news|これ(鳥がすぐ変わったこと)は|〜である|良い知らせ`,
p3a:`|Thank|you for coming to the Greenhill Community Center|私(ダニエル)は|感謝している|あなたがセンターに来てくれたことを
We|enjoyed|hearing about the experiments|私たち(センター)は|楽しんだ|実験の話を聞くことを
We|would be|very happy to have you|私たち(センター)は|〜だろう|あなたが来てくれたら、とてもうれしい
The camp|will run|for five days|キャンプは|続く|5日間
About 40 elementary school children|will take part||小学生約40人が|参加する|
our staff members|will teach|lessons|職員が|教える|授業を & volunteers|will help|the children|ボランティアが|手伝う|子どもたちを
everyone|will go|to the park|全員が|行く|公園へ
some volunteers|became|sick|何人かのボランティアが|〜になった|具合が悪く & we|will finish|the outdoor activities|私たち(センター)は|終える|屋外活動を(2時半までに)
All volunteers|must attend|a safety training session|ボランティア全員が|出なければならない|安全講習に
We|will hold|the same session twice|私たち(センター)は|行う|同じ講習を2回 & |tell|me the day you prefer|あなた(サキ)は|教えてください|希望の日を私に
you|said|that you would like to show the children|あなた(サキ)は|言った|子どもたちに見せたいと
I|think|it’s a wonderful idea|私(ダニエル)は|思う|すばらしい考えだと
you|send|me a list|あなた(サキ)は|送ってもらえますか|一覧を私に
We|will buy|everything|私たち(センター)が|買う|全部を`,
p3b:`more than 1,700 seed banks|are||1,700を超える種子銀行が|ある|(世界中に)
These|are|places|これら(種子銀行)は|〜である|種を保管する場所
Farmers today|tend to grow|only a small number of crop varieties|今の農家は|育てることが多い|少数の品種だけを
many traditional varieties|have disappeared|from fields|昔からの品種の多くが|消えた|畑から
This|is|a serious concern|これ(品種が消えたこと)は|〜である|深刻な心配ごと & old varieties|may have|useful characteristics|古い品種は|持つかもしれない|役立つ特徴を
they|may be able to develop|stronger crops|彼ら(科学者)は|開発できるかもしれない|もっと強い作物を
seed banks themselves|are not|always safe|種子銀行自体は|〜とは限らない|いつも安全
Some|have been damaged|by floods and fires|いくつか(の種子銀行)は|被害を受けた|洪水や火災で & others|have been destroyed|in wars|ほか(の種子銀行)は|破壊された|戦争で
a simple problem|can cause|a collection to be lost|単純な問題が|引き起こすことがある|集めた種が失われることを
experts|decided|that copies of the seeds should be kept|専門家たちは|決めた|種の予備を安全な場所に置くことを
the Svalbard Global Seed Vault|was opened|on a Norwegian island|スバールバル世界種子貯蔵庫が|開設された|ノルウェーの島に
The vault|was built|deep inside a mountain|貯蔵庫は|造られた|山の奥深くに
The seeds|are kept|at minus 18 degrees Celsius|種は|保管される|マイナス18度で & the location|was chosen||その場所は|選ばれた|(地面が一年中凍っているから)
the seeds|would stay|cold|種は|〜のままだろう|冷たい(電気が止まっても)
Countries and organizations|can store|their seeds|国や団体は|預けられる|自分たちの種を(無料で)
The seeds|continue to belong|to those who sent them|種は|ずっと属する|送った人に & nobody else|is allowed|to take them out|ほかの誰も|許されない|種を取り出すことを
the vault|proved|its value|貯蔵庫は|証明した|自分の価値を
A research organization|had kept|an important seed bank|ある研究機関が|持っていた|大切な種子銀行を & the war there|made|it impossible|そこでの戦争が|〜にした|仕事を続けるのを不可能に
they|had sent|copies of many of their seeds|彼ら(研究機関)は|送っていた|多くの種の予備を
They|took|some of these seeds out|彼ら(研究機関)は|取り出した|その種の一部を
they|returned|seeds to the vault|彼ら(研究機関)は|返した|種を貯蔵庫に
This|was|the first time|これ(2015年のこと)は|〜だった|種が取り出された初めての時 & it|showed|how important such a backup can be|それは|示した|予備がどれほど大切かを`,
s1:`many of them|go|to a library or a bookstore|多くの人は|行く|図書館か書店に
another choice|is||別の選択肢が|ある|
Some people|use|services|一部の人は|使う|電子書籍の読み放題サービスを
some good points|are||良い点が|ある|(これらのサービスに)
Users|can carry|hundreds of books|利用者は|持ち運べる|何百冊もの本を & they|can read|anywhere|彼ら(利用者)は|読める|どこでも
they|try|books on subjects|彼ら(利用者)は|試す|興味のなかった分野の本を
some popular new books|are not|available|人気の新刊の一部は|〜ではない|利用できる
people who look at a screen for many hours|say|that their eyes become tired|長時間画面を見る人は|言う|目が疲れると`,
s2:`people who traveled short distances in cities|walked|or took a bus or a taxi|街で短い距離を移動する人は|歩いた|(または、バスやタクシーに乗った)
some cities|have introduced|electric scooters|いくつかの都市が|導入した|電動キックボードを
People|can find|one|人々は|見つけられる|キックボードを1台(アプリで)
These scooters|have become|popular|これらのキックボードは|〜になった|人気
They|can be picked up|and returned at many places|それら(キックボード)は|借りられる|(多くの場所で返すこともできる) & people|do not need|to wait for a bus|人々は|必要がない|バスを待つ
They|do not produce|gases|それら(キックボード)は|出さない|ガスを & they|help|to keep the air in cities clean|それらは|役立つ|街の空気をきれいに保つのに
some users|ride|too fast|一部の利用者は|乗る|速すぎる速さで & people walking on the street|have been hurt||歩行者が|けがをした|
scooters that are left on sidewalks|block|the way|歩道に放置されたキックボードが|ふさぐ|通り道を`,
m_s1:`Some people|pay|a monthly fee|一部の人は|払う|月額料金を
These services|allow|users to read anywhere easily|これらのサービスは|できるようにする|利用者がどこでも手軽に読むことを
users|may need to buy|some popular new books|利用者は|買う必要があるかもしれない|人気の新刊を & reading on screens for a long time|can make|their eyes tired|長時間画面で読むことは|〜にすることがある|目を疲れた状態に`,
m_s2:`Some cities|offer|electric scooters|いくつかの都市は|提供する|電動キックボードを
They|are|convenient|それら(キックボード)は|〜である|便利 & they|help|keep city air clean|それらは|役立つ|街の空気をきれいに保つのに
careless riders|injure|pedestrians|不注意な利用者は|けがをさせる|歩行者に & scooters left on sidewalks|can prevent|other people|歩道に放置されたキックボードは|妨げることがある|ほかの人が通るのを`,
m_o1:`schools|should teach|students how to manage money|学校は|教えるべきだ|生徒に、お金の管理のしかたを
this knowledge|is|useful|この知識は|〜である|役に立つ
Many young people|start|living alone|多くの若者は|始める|一人暮らしを & they|need|to plan|彼ら(若者)は|必要がある|家賃や食費の計画を立てる
they|learn|this|彼ら(生徒)が|学べば|これを & they|can avoid|serious money problems|彼ら(生徒)は|避けられる|深刻なお金の問題を
not all parents|can teach|their children|すべての親が|教えられるわけではない|子どもに
Some parents|are|too busy|一部の親は|〜である|忙しすぎる
every student|can have|the same chance|どの生徒も|持てる|同じ機会を
schools|should teach|money management|学校は|教えるべきだ|お金の管理を`,
m_o2:`more restaurants|will use|robots|より多くのレストランが|使うだろう|ロボットを
many restaurants|cannot find|enough workers|多くのレストランは|見つけられない|十分な働き手を
Robots|can carry|dishes|ロボットは|運べる|料理を & they|can help|restaurants stay open|それら(ロボット)は|助けられる|レストランが営業を続けるのを
robots|can reduce|costs|ロボットは|減らせる|費用を
owners|do not have to pay|them|店主は|払わなくてよい|ロボットに(毎月のお金を)
they|can offer|better food|彼ら(店主)は|出せる|より良い料理を
robots|will become|more common|ロボットは|〜になるだろう|もっと普通`,
m_o3:`it|is|a good idea|それ(現金なしだけにすること)は|〜である|良い考え
it|saves|time|それは|節約する|時間を
Customers|can pay|quickly with a card or a smartphone|客は|払える|カードやスマホですぐに & they|do not have to wait|in long lines|彼ら(客)は|待たなくてよい|長い列で
Workers|do not need|to count money|働く人は|必要がない|お金を数える
it|is|safer for stores|それは|〜である|店にとってより安全
thieves|have|less reason to break in|泥棒たちは|持つ|押し入る理由を、より少なく
Some elderly people|may have|trouble at first|一部の高齢者は|〜かもしれない|最初は困る & store workers|can show|them how to pay|店員は|見せられる|彼ら(高齢者)に払い方を
cashless stores|are|a good idea|現金を使わない店は|〜である|良い考え`};
