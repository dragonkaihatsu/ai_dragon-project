{
const $=i=>document.getElementById(i),KEY='eiken2-tango-v1',GAP=[0,1,3,7,14,30],SIZE=20;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const W=Object.entries(VOCAB).flatMap(([c,s])=>s.split('\n').map(l=>{const[w,m,p,e,j]=l.split('|');return{c,w,m,p,e,j,d:EASY.includes(w)?1:HARD.includes(w)?3:2}}));
const today=()=>{const d=new Date;return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
// p[語]=[段階0〜5, 次に出す日]
// r[語]=[正解数, 解答数]、h=今のレベルでの正誤(直近10問)、lv=レベル1〜5、fix=手動で固定したレベル(0は自動)
// g[文法項目]=直近の正誤、seen[語]=最後に解いた日、ret=7日以上あけて解いた語の[正解,回数]、days=学習した日、minis=3分の回数、tests=実力チェックの結果、run=途中の学習
let S={g:{},seen:{},ret:[0,0],days:[],minis:0,tests:[],run:null,p:{},tab:'mini',cat:'',r:{},h:[],lv:2,fix:0};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o?.p)S={...S,...o,tab:o.tests?o.tab:'mini'}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=()=>W.filter(x=>!S.cat||x.c===S.cat),lv=x=>S.p[x.w]?.[0]??0;
// レベルごとの出題形式。n=選択肢の数(0はつづりを入力)、d=出す語の難しさの目標
const LEVEL=[,{n:3,d:1,t:'やさしい語・3択'},{n:4,d:1.5,t:'標準の語・4択'},{n:6,d:2,t:'標準〜難しい語・6択'},{n:0,d:2.2,t:'つづりを入力・頭文字と字数のヒント'},{n:0,d:2.7,t:'難しい語のつづりを入力・頭文字だけ'}];
const level=()=>S.fix||S.lv;
// 語の難しさ。間違えるほど3に、正解するほど1に近づく
const hard=x=>{const[o,n]=S.r[x.w]||[0,0];return(x.d*2+o+(n-o)*3)/(2+n)};
const fit=a=>mix(a).sort((x,y)=>Math.abs(hard(x)-LEVEL[level()].d)-Math.abs(hard(y)-LEVEL[level()].d));
// 正解率60〜85%を保つ。5問以上たまり、高すぎれば上げ、低すぎれば下げる
let note='';
const record=(x,ok)=>{const r=S.r[x.w]||[0,0];S.r[x.w]=[r[0]+(ok?1:0),r[1]+1];S.h=[...S.h,ok?1:0].slice(-10);note='';if(S.fix)return;
  const a=S.h.reduce((s,v)=>s+v,0)/S.h.length;if(S.h.length<5)return;
  const to=a>=.85?Math.min(5,S.lv+1):a<=.55?Math.max(1,S.lv-1):S.lv;if(to===S.lv)return;
  note=to>S.lv?`正解率${Math.round(a*100)}%。レベル${to}に上げます`:`正解率${Math.round(a*100)}%。レベル${to}に下げます`;S.lv=to;S.h=[];refit()};
// 残りの新しい語を、変わったレベルに合う語へ入れかえる(今の問題と復習はそのまま)
const refit=()=>{const[x,...rest]=deck;if(!x)return;const keep=rest.filter(y=>S.p[y.w]),n=rest.length-keep.length,f=fit(pool().filter(y=>!S.p[y.w]&&y!==x)).slice(0,n);deck=[x,...keep,...f]};
let res=null,deck=[],total=0,open=false,pick=null,ops=[],missed=new Set;
// 復習日の来た語を先に、残りを新しい語で埋める
const deal=extra=>{const d=today(),p=pool(),due=p.filter(x=>S.p[x.w]&&S.p[x.w][1]<=d),fresh=p.filter(x=>!S.p[x.w]);
  deck=[...mix(due),...fit(fresh)];if(extra||S.tab==='quiz'&&!deck.length)deck=mix(p);deck=deck.slice(0,SIZE);total=deck.length;missed.clear();ready()};
const ready=()=>{open=false;pick=null;res=null;if(deck[0]&&S.tab==='quiz'){const x=deck[0],k=LEVEL[level()].n;asked=level();same=k?mix(W.filter(y=>y.c===x.c&&y!==x)).slice(0,k-1):[];ops=mix([x,...same])}draw()};
let asked=2,same=[];
const keep=(w,ok)=>{const d=today(),s=S.seen[w];if(s!==undefined&&d-s>=7){S.ret[0]+=ok?1:0;S.ret[1]++}S.seen[w]=d;if(!S.days.includes(d))S.days.push(d)};
// ---- 3分学習と実力チェック ----
const GT=Object.entries(GR).map(([t,[why,s]])=>({t,why,q:s.split('\n').map(l=>{const[j,e,o]=l.split('|');return{j,e,o:o.split('/')}})}));
const pct=a=>a&&a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
const gq=(g,i)=>({k:'g',t:g.t,why:g.why,j:g.q[i].j,e:g.q[i].e,a:g.q[i].o[0],o:mix(g.q[i].o)});
const wq=(x,test)=>{const ot=mix(W.filter(y=>y.c===x.c&&y!==x)).slice(0,test?3:2);return test?{k:'w',w:x.w,e:x.w,a:x.m,o:mix([x,...ot]).map(y=>y.m),t:'単語'}:{k:'w',w:x.w,j:x.j,e:x.e.replace(/\*(.+?)\*/,'_'),a:x.w,o:mix([x,...ot]).map(y=>y.w),why:x.m,t:'単語'}};
// 単語3問(復習日の来た語が先)+文法3問(正解率の低い項目と、まだ解いていない項目が先)
const newMini=()=>{const d=today(),due=mix(W.filter(x=>S.p[x.w]&&S.p[x.w][1]<=d)),fr=fit(W.filter(x=>!S.p[x.w])),rest=mix(W),ws=[...new Set([...due,...fr,...rest])].slice(0,3);
  const gs=mix(GT).sort((a,b)=>(pct(S.g[a.t])??.5)-(pct(S.g[b.t])??.5)).slice(0,3);const g=gs.map(x=>gq(x,3+Math.floor(Math.random()*(x.q.length-3))));
  S.run={m:'mini',i:0,ok:[],pick:null,q:[0,1,2].flatMap(i=>[wq(ws[i]),g[i]])};save()};
// 実力チェック: 単語10+文法10。回ごとに別の問題で、練習には出ない文法問題を使う
const newTest=()=>{const f=S.tests.length;S.run={m:'test',f,i:0,ok:[],pick:null,q:mix([...Array.from({length:10},(_,i)=>wq(W[i*15+f*5],true)),...GT.map(g=>gq(g,f))])};save()};
const due=()=>S.tests.length===0?0:S.tests.length>=3?Infinity:S.tests[0].d+14*S.tests.length-today();
const pickMini=o=>{const r=S.run,q=r.q[r.i],ok=o===q.a;if(r.pick!==null)return;r.ok.push(ok?1:0);
  if(r.m==='test'){r.i++;if(r.i>=r.q.length){const by=k=>r.ok.reduce((s,v,i)=>s+(r.q[i].k===k?v:0),0);S.tests.push({d:today(),n:r.ok.reduce((a,b)=>a+b,0),w:by('w'),g:by('g'),miss:r.q.filter((_,i)=>!r.ok[i]&&r.q[i].k==='g').map(q=>q.t)});if(!S.days.includes(today()))S.days.push(today());S.run=null;S.just=1}}
  else{r.pick=o;if(q.k==='w'){const x=W.find(x=>x.w===q.w),n=ok?Math.min(5,lv(x)+1):0;keep(q.w,ok);const c=S.r[x.w]||[0,0];S.r[x.w]=[c[0]+(ok?1:0),c[1]+1];S.p[x.w]=[n,today()+GAP[n]]}else{S.g[q.t]=[...(S.g[q.t]||[]),ok?1:0].slice(-6);if(!S.days.includes(today()))S.days.push(today())}}
  save();draw();if(r.pick!==null)$('mnext')?.focus({preventScroll:true})};
const fill=(q,a)=>esc(q.e).replace('_',a?`<b>${esc(a)}</b>`:'<b>(　　　)</b>');
const mini=()=>{const r=S.run,M=$('mini');
  if(!r){const d=due(),j=S.just;S.just=0;const T=S.tests,l=T[T.length-1];
    M.innerHTML=(j&&l?`<div class="pn"><h2>実力チェック: 20問中 ${l.n}問</h2><p>単語 ${l.w}/10、文法 ${l.g}/10。${T.length===1?'これが出発点です。点数は低くても大丈夫。ここからの変化を見ます。':`1回目は ${T[0].n}問でした。`}</p></div>`:'')
    +(S.last?`<div class="pn"><h2>${S.last[1]}問中 ${S.last[0]}問 正解</h2><p>今日はここで終わっても大丈夫です。</p></div>`:'')
    +(d<=0?[(d<=0?`<div class="pn"><h2>実力チェック ${T.length+1}回目</h2><p>20問、5分ほど。${T.length?'前回と別の問題で、変化を確かめます。':'学習を始める前に1回解くと、後で効果を比べられます。'}</p><button class="full" data-go="test">実力チェックを始める</button></div>`:d<Infinity?`<p>次の実力チェックまで あと${d}日</p>`:''),`<div class="pn"><h2>スキマ3分</h2><p>単語3問と文法3問。苦手なものから出ます。途中で閉じても、続きから始められます。</p><button class="full" data-go="mini">${S.last?'もう1回':'始める'}</button></div>`]:[`<div class="pn"><h2>スキマ3分</h2><p>単語3問と文法3問。苦手なものから出ます。途中で閉じても、続きから始められます。</p><button class="full" data-go="mini">${S.last?'もう1回':'始める'}</button></div>`,(d<=0?`<div class="pn"><h2>実力チェック ${T.length+1}回目</h2><p>20問、5分ほど。${T.length?'前回と別の問題で、変化を確かめます。':'学習を始める前に1回解くと、後で効果を比べられます。'}</p><button class="full" data-go="test">実力チェックを始める</button></div>`:d<Infinity?`<p>次の実力チェックまで あと${d}日</p>`:'')]).join('');S.last=null;return}
  const q=r.q[r.i],p=r.pick,N=r.q.length;
  M.innerHTML=`<div class="mt"><span>${r.m==='test'?'実力チェック':q.t}</span><span>${r.i+1} / ${N}</span></div><div class="prog"><i style="width:${r.i/N*100}%"></i></div><div class="pn" style="margin-top:10px">${q.j?`<p class="qj">${esc(q.j)}</p>`:'<p class="qj">意味はどれ?</p>'}${q.e==='_'?(p?`<p class="qs en"><b>${esc(q.a)}</b></p>`:''):`<p class="qs en">${r.m==='test'&&q.k==='w'?esc(q.e):fill(q,p&&(q.k==='g'?q.a:form(W.find(x=>x.w===q.w))))}</p>`}${p?`<p style="margin:12px 0 0">${q.k==='w'?`<b class="en">${esc(q.w)}</b>　`:''}${esc(q.why)}</p>`:''}</div>
  <div class="ol ${/[a-z]/i.test(q.a)?'en':''}">${q.o.map((o,i)=>`<button data-mo="${i}" ${p?'disabled':''} class="${p?(o===q.a?'ok':o===p?'ng':''):''}">${esc(o)}</button>`).join('')}${r.m==='test'&&!p?'<button data-mo="-1">分からない</button>':''}</div>${p?`<div class="act"><button id="msay">聞く</button><button id="mnext" class="fill">${p===q.a?'正解。次へ':'次へ'}</button></div>`:''}`};
const nextMini=()=>{const r=S.run;r.i++;r.pick=null;if(r.i>=r.q.length){S.minis++;S.last=[r.ok.reduce((a,b)=>a+b,0),r.ok.length];S.run=null}save();draw()};
const bar=(l,v,t)=>`<div class="br"><span>${l}</span><i><u style="width:${(v||0)*100}%"></u></i><em>${t}</em></div>`;
const date=d=>{const x=new Date(d*864e5);return `${x.getUTCMonth()+1}/${x.getUTCDate()}`};
const logView=()=>{const T=S.tests,d=due(),G=GT.filter(g=>S.g[g.t]).sort((a,b)=>pct(S.g[a.t])-pct(S.g[b.t])),D=T.length>1?T[T.length-1].n-T[0].n:null;
  $('log').innerHTML=`<div class="pn"><h2>${D===null?'効果は、2回目の実力チェックで分かります':D>0?`1回目より ${D}問 増えました`:D===0?'1回目と同じ点でした':`1回目より ${-D}問 減りました`}</h2>${[0,1,2].map(i=>T[i]?bar(`${i+1}回目 ${date(T[i].d)}`,T[i].n/20,`${T[i].n}/20`):bar(`${i+1}回目`,0,'—')).join('')}<small>${T.length===0?'「3分」の画面から1回目を始められます。':d===Infinity?'3回すべて終わりました。':d<=0?'次のチェックを「3分」の画面から始められます。':`次のチェックまで あと${d}日。`}回ごとに問題が違うので、1〜2問の差は偶然のこともあります。</small></div>
  <div class="pn"><h2>続けた記録</h2><p>学習した日 <b>${S.days.length}日</b>　/　3分学習 <b>${S.minis}回</b></p><p>7日以上たっても覚えていた語: <b>${S.ret[1]?`${Math.round(S.ret[0]/S.ret[1]*100)}%`:'まだ記録なし'}</b>${S.ret[1]?`(${S.ret[1]}回中 ${S.ret[0]}回)`:''}</p></div>
  <div class="pn"><h2>文法の苦手地図</h2>${G.length?G.map(g=>bar(g.t,pct(S.g[g.t]),`${S.g[g.t].reduce((a,b)=>a+b,0)}/${S.g[g.t].length}`)).join('')+'<small>直近6回までの正解数。上にあるものほど苦手です。</small>':'<p>「3分」を解くと、ここに出ます。</p>'}</div><div class="pn"><button id="lcopy" class="full">記録をコピー</button><p id="lmsg" role="status" style="margin:10px 0 0">Claudeのチャットに貼ると、次に何をするか相談できます。</p><textarea id="ltext" hidden readonly style="width:100%;min-height:160px;font-size:16px"></textarea></div>`};
const logText=()=>['英検2級アプリの学習記録です。効果が出ているか、次に何をするとよいか教えてください。',...S.tests.map((t,i)=>`実力チェック${i+1}回目(${date(t.d)}): ${t.n}/20 単語${t.w}/10 文法${t.g}/10 まちがえた文法: ${t.miss.join('、')||'なし'}`),`学習した日: ${S.days.length}日 / 3分学習: ${S.minis}回`,`7日以上あけた語の正解: ${S.ret[0]}/${S.ret[1]}`,...GT.filter(g=>S.g[g.t]).map(g=>`${g.t}: ${S.g[g.t].reduce((a,b)=>a+b,0)}/${S.g[g.t].length}`)].join('\n');
const grade=ok=>{const x=deck.shift();if(!missed.has(x.w))keep(x.w,ok);if(ok&&!missed.has(x.w)){const n=Math.min(5,lv(x)+1);S.p[x.w]=[n,today()+GAP[n]]}else if(!ok){S.p[x.w]=[0,today()];missed.add(x.w);deck.push(x)}else S.p[x.w]=[1,today()+1];save();ready()};
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}catch{}};
const form=x=>/\*(.+?)\*/.exec(x.e)[1],norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const hint=x=>asked===4?form(x).split(' ').map(w=>w[0]+' _'.repeat(w.length-1)).join('　'):form(x)[0]+' …';
const answer=(ok,p)=>{const x=deck[0];pick=p;res=ok;if(!missed.has(x.w))record(x,ok);save();draw();$('next')?.focus()};
const sent=(x,blank)=>esc(x.e).replace(/\*(.+?)\*/,(_,a)=>blank?'<b>(　　　)</b>':`<b>${a}</b>`),plain=x=>x.e.replace(/\*/g,'');
const back=x=>`<p class="mean">${esc(x.m)}</p><p class="ex en">${sent(x)}</p><p class="ja">${esc(x.j)}</p>`;
const btn=(id,t,c='')=>`<button id="${id}" class="${c}">${t}</button>`;
const draw=()=>{
  for(const t of['mini','card','quiz','list','log'])$('t-'+t).setAttribute('aria-selected',S.tab===t);
  $('play').className=S.tab;$('play').hidden=!['card','quiz'].includes(S.tab);$('mini').hidden=S.tab!=='mini';$('log').hidden=S.tab!=='log';$('rowc').hidden=$('pgw').hidden=['mini','log'].includes(S.tab);$('all').hidden=S.tab!=='list';
  const p=pool();$('stat').textContent=S.tab==='list'||!deck.length?`定着 ${p.filter(x=>lv(x)>=3).length} / ${p.length}`:`残り ${deck.length}枚`;
  $('pg').style.width=(S.tab==='list'?p.filter(x=>lv(x)>=3).length/p.length:total?(total-deck.length)/total:1)*100+'%';
  $('lvl').hidden=S.tab!=='quiz';$('fix').value=S.fix;const hs=S.h.length;$('lt').textContent=LEVEL[level()].t;$('lr').textContent=pick!==null&&note?note:hs?`直近${hs}問の正解率 ${Math.round(S.h.reduce((s,v)=>s+v,0)/hs*100)}%`:'解くと正解率が出ます';$('fix').options[0].text=`自動(レベル${S.lv})`;
  if(S.tab==='mini')return mini();if(S.tab==='log')return logView();
  if(S.tab==='list')return list();
  const x=deck[0],C=$('card');$('opts').innerHTML='';
  if(!x){C.innerHTML=`<p class="mean">今日の分は終わりです</p><p class="ja">${total?`${total}枚を学習しました。`:''}覚えた語は、1日・3日・7日と間をあけて復習に出ます。</p>`;$('act').innerHTML=btn('more','新しい20枚へ')+btn('again','全体から復習','fill');return}
  if(S.tab==='card'){C.innerHTML=`<p class="word en">${esc(x.w)}</p>`+(open?back(x):`<p class="col en">${esc(x.p)}</p><p class="tip">カードを押すと意味と例文</p>`);
    $('act').innerHTML=open?btn('no','まだ')+btn('yes','覚えた','fill'):btn('say','発音を聞く')+btn('flip','めくる','fill')}
  else{C.innerHTML=`<p class="ex en">${sent(x,pick===null)}</p><p class="ja">${esc(x.j)}</p>`+(pick!==null?`<p class="mean" style="margin-bottom:0"><span class="en">${esc(x.w)}</span>　${esc(x.m)}</p>`:'');
    if(!LEVEL[asked].n){$('opts').innerHTML=pick===null?`<form id="tf"><label for="ty">ヒント <b class="en">${esc(hint(x))}</b></label><div><input id="ty" class="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en"><button class="fill">答える</button></div></form>`:`<p class="typed">${res?'正解です':`あなたの答え: <span class="en">${esc(pick||'(空欄)')}</span>`}</p>`;if(pick===null)$('act').innerHTML=btn('skip','わからない')}
    else $('opts').innerHTML=ops.map((o,i)=>`<button data-o="${i}" class="en ${pick?(o===x?'ok':o===pick?'ng':''):''}" ${pick?'disabled':''}>${esc(o.w)}${pick?`　${esc(o.m)}`:''}</button>`).join('');
    if(pick!==null)$('act').innerHTML=btn('say','例文を聞く')+btn('next',res?'正解。次へ':'次へ','fill');else if(LEVEL[asked].n)$('act').innerHTML=''}
};
const list=()=>{const q=$('q').value.trim().toLowerCase();const r=pool().filter(x=>!q||(x.w+x.m+plain(x)+x.j).toLowerCase().includes(q));
  $('list').innerHTML=r.map(x=>`<div class="it"><div class="t"><b class="en">${esc(x.w)}</b><span class="lv">${S.p[x.w]?`段階 ${lv(x)}/5`:'未学習'}</span></div><p>${esc(x.m)}</p><p class="ex en">${sent(x)}</p><p class="ja">${esc(x.j)}</p></div>`).join('')||'<p>見つかりませんでした。別の言葉で検索してください。</p>'};
const flip=()=>{if(S.tab==='card'&&deck[0]){open=!open;draw()}};
$('cat').innerHTML=`<option value="">すべて(${W.length})</option>`+Object.keys(VOCAB).map(c=>`<option>${c}</option>`).join('');$('cat').value=S.cat;
$('cat').onchange=e=>{S.cat=e.target.value;save();deal()};$('q').oninput=list;$('card').onclick=flip;
$('card').onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=b.id,x=deck[0];
  if(i.startsWith('t-')){S.tab=i.slice(2);save();deal()}
  else if(b.dataset.go){b.dataset.go==='test'?newTest():newMini();draw();scrollTo(0,0)}
  else if(b.dataset.mo)pickMini(S.run.q[S.run.i].o[+b.dataset.mo]??'分からない');
  else if(i==='mnext')nextMini();
  else if(i==='msay'){const q=S.run.q[S.run.i];say(q.k==='w'?plain(W.find(x=>x.w===q.w)):q.e.replace('_',q.a))}
  else if(i==='lcopy'){const t=logText(),F=()=>{const e=$('ltext');e.hidden=false;e.value=t;e.select();$('lmsg').textContent='下の文を選んでコピーしてください。'};try{navigator.clipboard.writeText(t).then(()=>$('lmsg').textContent='コピーしました。チャットに貼ってください。',F)}catch{F()}}
  else if(b.dataset.o)answer(ops[+b.dataset.o]===x,ops[+b.dataset.o]);
  else if(i==='flip')flip();else if(i==='yes')grade(true);else if(i==='no')grade(false);else if(i==='next')grade(res);else if(i==='skip')answer(false,'');
  else if(i==='say')say(S.tab==='card'?x.w.replace(' -ing',' doing'):plain(x));else if(i==='more')deal();else if(i==='again')deal(true)});
document.addEventListener('submit',e=>{e.preventDefault();const x=deck[0],v=$('ty').value;if(!v.trim())return $('ty').focus();answer([form(x),x.w].some(a=>norm(a)===norm(v)),v.trim())});
$('fix').innerHTML='<option value="0">自動</option>'+[1,2,3,4,5].map(n=>`<option value="${n}">レベル${n}に固定</option>`).join('');
$('fix').onchange=e=>{S.fix=+e.target.value;S.h=[];note='';save();deal()};
// インストール
let ask=null,desk=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>$('inst').hidden=true);
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('inst').hidden=true;
let framed=true;try{framed=self!==top}catch{}
(async()=>{try{desk=await window.claude?.use?.('desktop');if(desk?.fs)$('inst').hidden=true}catch{}})();
$('inst').onclick=async()=>{
  try{if(ask){ask.prompt();await ask.userChoice;ask=null;return}
    const st=await desk?.install?.state?.();if(st==='available'){await desk.install.request();return}if(st==='installed'&&desk.install.open){await desk.install.open();return}}catch{}
  $('dt').innerHTML=window.claude||framed?'<p>パソコンでは、Claudeのデスクトップアプリでこのページを開き、もう一度このボタンを押すと入れられます。</p><p>スマホのホーム画面には、自分のサイトに置いた単語帳を開いて追加します。</p>':'<ul><li><b>iPhone・iPad:</b> Safariの共有ボタンから「ホーム画面に追加」</li><li><b>Android:</b> Chromeのメニューから「ホーム画面に追加」または「アプリをインストール」</li><li><b>パソコン:</b> Chrome・Edgeのアドレス欄にあるインストールの印</li></ul><p>一度開けば、電波がなくても使えます。</p>';
  $('dlg').showModal()};
$('dx').onclick=()=>$('dlg').close();
if(!framed&&!window.claude&&location.protocol.startsWith('http')&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
deal();
}
