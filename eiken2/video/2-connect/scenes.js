{
const H=(t,y=130)=>lab('h',160,y,1600,t,58),red='#c42745';
const hf=[wb('v',380,330,360,'help',B,84),wb('f',800,330,280,'for',G,84),wb('o',1140,330,360,'her',Y,84)];
const long=(n,y,v,o,j)=>[wb('v'+n,260,y,400,v,B,76),arm('a'+n,650,y+52,210),wb('o'+n,850,y,560,o,Y,76),lab('j'+n,1420,y+25,340,j,44)];
const short=(n,y,v,c,o,j)=>[wb('v'+n,260,y,360,v,B,76),arm('a'+n,610,y+52,70),wb('c'+n,680,y,200,c,R,76),wb('o'+n,880,y,500,o,Y,76),lab('j'+n,1400,y+25,360,j,44)];
const pair=(y,n,a,A,b,Bt,x1,x2)=>[a&&wb('c1'+n,110,y,350,a,R,62),wb('s1'+n,480,y,530,A,G,58),b&&wb('c2'+n,1030,y,200,b,R,62),wb('s2'+n,1250,y,540,Bt,G,58),x1&&bad('x1'+n,110,y,350),x2&&bad('x2'+n,1030,y,200)].filter(Boolean);
const rain=(y,n,a,b,x)=>pair(y,n,a&&'Although',a?'it was raining,':'It was raining,',b&&'but','we went out.',0,x);
const q=(x)=>[H('いらない言葉はどれ?'),...pair(330,'q','Because','he was busy,','so','he didn’t come.',0,x)];
setScenes([[H('彼女を助ける'),...hf],[H('彼女を助ける'),...hf,bad('x',800,330,280)],[H('彼女を助ける'),...hf,bad('x',800,330,280),lab('w',160,540,1600,'なぜ for はいらない?',64,red)],
[H('手が長い → 直接つかむ'),wb('v',380,330,360,'help',B,84),arm('av',730,382,420),wb('o',1140,330,360,'her',Y,84),lab('w',160,540,1600,'help her',80,red)],
[H('手が長い → 直接つかむ'),...long(1,240,'help','her','彼女を助ける'),...long(2,400,'use','money','お金を使う'),...long(3,560,'discuss','the plan','計画を話し合う')],
[H('手が短い → つなぐ言葉がいる'),...short(1,290,'listen','to','music','音楽を聞く'),...short(2,490,'wait','for','the bus','バスを待つ')],
[box('k1',260,260,620,'手が長い',B),box('k2',1040,260,620,'手が短い',B),lab('l1',260,450,620,'help her\nuse money',64),lab('l2',1040,450,620,'listen to music\nwait for the bus',64),lab('m1',260,620,620,'そのまま',54,red),lab('m2',1040,620,620,'1つ入れる',54,red)],
[H('文と文をつなぐ'),box('s1n',250,320,520,'文',G),box('c1n',830,320,260,'1つ',R),box('s2n',1150,320,520,'文',G),lab('w',160,560,1600,'つなぐ言葉は1つだけ',76,red)],
[H('雨だったけれど、出かけた'),...rain(330,'n',1,1)],
[H('雨だったけれど、出かけた'),...rain(330,'n',1,1),lab('t1',110,480,350,'けれど',50,red),lab('t2',1030,480,200,'でも',50,red),lab('w',160,600,1600,'2つある!',80,red)],
[H('どちらか1つ'),...rain(270,'n',1,0),...rain(500,'m',0,1)],
[H('どちらか1つ'),...pair(270,'n','Because','I was tired,',0,'I slept.'),...pair(500,'m',0,'I was tired,','so','I slept.')],
[H('疲れていたので、だから寝た?'),...pair(330,'n','Because','I was tired,','so','I slept.',0,1),lab('t1',110,480,350,'ので',50,red),lab('t2',1030,480,200,'だから',50,red)],
[H('後ろを見て決める'),wb('b1',200,270,480,'because',R,76),wb('b2',740,270,620,'it rained',G,76),lab('b3',1380,295,420,'文(だれが+どうする)',40),wb('b4',200,500,480,'because of',R,76),wb('b5',740,500,620,'the rain',G,76),lab('b6',1380,525,420,'物の名前だけ',40)],
q(0),[...q(1),lab('w',160,560,1600,'Because he was busy, he didn’t come.',64,red)],
[lab('big',160,230,1600,'つなぐ言葉は1つだけ',104),wb('e1',330,440,560,'help her',G,70),wb('e2',1030,440,560,'Although 〜, …',G,70),lab('cr',160,722,1600,'CREDIT',26,'#6a5d62')]]);
}
