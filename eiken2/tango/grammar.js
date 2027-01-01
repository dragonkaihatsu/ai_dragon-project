// 文法の短い問題。1行=日本語|英文(_が空所)|正解/まちがい。各項目の最初の3行は実力チェック用(1回目・2回目・3回目)で、練習には出さない
const GR={
'is と are':['1人・1つなら is、2つ以上なら are。',`この本は新しい。|This book _ new.|is/are
これらの車は高い。|These cars _ expensive.|are/is
私の友人たちは親切だ。|My friends _ kind.|are/is
このかばんは重い。|This bag _ heavy.|is/are
ロボットは便利だ。|Robots _ useful.|are/is
彼の部屋はきれいだ。|His room _ clean.|is/are
その店は安い(複数の店)。|The shops _ cheap.|are/is`],
'動詞の s':['する側が he / she / it(1人・1つ)のとき、動詞に s をつける。',`彼女は英語を教える。|She _ English.|teaches/teach
父は電車を使う。|My father _ the train.|uses/use
彼らは公園で遊ぶ。|They _ in the park.|play/plays
彼は毎朝走る。|He _ every morning.|runs/run
私たちは音楽が好きだ。|We _ music.|like/likes
この店は花を売っている。|This shop _ flowers.|sells/sell
生徒たちは朝8時に来る。|The students _ at eight.|come/comes`],
'する側・される側':['する側は I, he, they。される側は me, him, them。',`彼女は彼を知っている。|She knows _.|him/he/his
私たちは彼女に会った。|We met _.|her/she/hers
彼らは私を呼んだ。|They called _.|me/I/my
先生は彼らを助ける。|The teacher helps _.|them/they/their
彼は私たちを待っている。|He is waiting for _.|us/we/our
彼らは彼を尊敬している。|They respect _.|him/he/his
私は彼女を駅で見た。|I saw _ at the station.|her/she/hers`],
'いらない for':['help, use, discuss などは、すぐ後ろに相手を置く。for はいらない。',`私は母を手伝う。|I _ my mother.|help/help for
このペンを使ってください。|Please _ this pen.|use/use for
その問題を話し合おう。|Let’s _ the problem.|discuss/discuss about
私たちはお金を節約する。|We _ money.|save/save for
バスを待とう。|Let’s _ the bus.|wait for/wait
私は彼らを助けられる。|I can _ them.|help/help for
彼女は毎日スマホを使う。|She _ her smartphone every day.|uses/uses for`],
'つなぐ言葉は1つ':['although と but、because と so は、どちらか1つだけ。',`寒かったけれど、泳いだ。|Although it was cold, _ swam.|we/but we
忙しいので、行けない。|Because I am busy, _ cannot go.|I/so I
遅かったので、家に帰った。|It was late, _ went home.|so we/we
高かったけれど、買った。|Although it was expensive, _ bought it.|I/but I
雨なので、家にいる。|Because it is raining, _ stay home.|we/so we
疲れていたけれど、勉強した。|I was tired, _ studied.|but I/I
若いけれど、彼は賢い。|Although he is young, _ is wise.|he/but he`],
'can の後の形':['can, will, may, should の後は、動詞の元の形。',`彼はピアノが弾ける。|He can _ the piano.|play/plays/played
彼らはお金を失うかもしれない。|They may _ money.|lose/lost/loses
あなたは休むべきだ。|You should _ a rest.|take/took/taking
彼女は速く走れる。|She can _ fast.|run/runs/ran
明日は雨が降るだろう。|It will _ tomorrow.|rain/rains/rained
私たちは計画を立てるべきだ。|We should _ a plan.|make/made/making
彼は遅れるかもしれない。|He may _ late.|be/is/was`],
'〜される':['される側から始めるときは、is / are + 変化した形。',`この部屋は毎日使われる。|This room _ every day.|is used/uses/is using
英語は多くの国で話される。|English _ in many countries.|is spoken/speaks/is speaking
これらの車は日本で作られる。|These cars _ in Japan.|are made/make/are making
この部屋は毎日掃除される。|This room _ every day.|is cleaned/cleans/is cleaning
スマホは世界中で使われる。|Smartphones _ around the world.|are used/use/are using
その歌は多くの人に愛されている。|The song _ by many people.|is loved/loves/is loving
種は低い温度で保管される。|The seeds _ at a low temperature.|are kept/keep/are keeping`],
'It is 〜 for 人 to':['「人が〜するのは…だ」は It is … for 人 to + 動詞の元の形。',`子どもが外で遊ぶのは良い。|It is good for children _ outside.|to play/play/playing
私が早起きするのは難しい。|It is hard for me _ up early.|to get/get/getting
生徒が質問するのは大切だ。|It is important _ to ask questions.|for students/students/to students
生徒がお金について学ぶのは良い。|It is good for students _ about money.|to learn/learn/learning
彼がその本を読むのは簡単だ。|It is easy for him _ the book.|to read/read/reading
私たちが助け合うのは大切だ。|It is important _ to help each other.|for us/us/for we
彼女が一人で行くのは危ない。|It is dangerous for her _ alone.|to go/go/going`],
'easy to':['「〜しやすい」は easy to + 動詞。最初に言った物は、くり返さない。',`このかばんは使いやすい。|This bag is easy _.|to use/to use it/using
彼の字は読みにくい。|His handwriting is hard _.|to read/to read it/read
この歌は覚えやすい。|This song is easy _.|to remember/to remember it/remember
この本は読みやすい。|This book is easy _.|to read/to read book/reading
スマホは使いやすい。|Smartphones are easy _.|to use/to use them/use
その質問は答えにくい。|The question is hard _.|to answer/to answer it/answer
この料理は作りやすい。|This dish is easy _.|to make/to make it/make`],
'英語の順番':['英語は「だれが → どうする → 何を」の順。',`犬が猫を追いかける。|_|The dog chases the cat./The cat chases the dog./The dog the cat chases.
ケンがユミを助けた。|_|Ken helped Yumi./Yumi helped Ken./Ken Yumi helped.
母は昼食を作る。|_|My mother makes lunch./My mother lunch makes./Lunch makes my mother.
トムがアンを呼んだ。|_|Tom called Ann./Ann called Tom./Tom Ann called.
生徒たちは本を読む。|_|Students read books./Students books read./Books read students.
彼はお金を節約する。|_|He saves money./He money saves./Money saves he.
祖父は私に手紙をくれた。|_|My grandfather gave me a letter./I gave my grandfather a letter./My grandfather me a letter gave.`]};
