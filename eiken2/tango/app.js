{
const $=i=>document.getElementById(i),KEY='eiken2-tango-v1',GAP=[0,1,3,7,14,30],SIZE=20;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const W=Object.entries(VOCAB).flatMap(([c,s])=>s.split('\n').map(l=>{const[w,m,p,e,j]=l.split('|');return{c,w,m,p,e,j,d:EASY.includes(w)?1:HARD.includes(w)?3:2}}));
const today=()=>{const d=new Date;return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
// p[語]=[段階0〜5, 次に出す日]
// r[語]=[正解数, 解答数]、h=今のレベルでの正誤(直近10問)、lv=レベル1〜5、fix=手動で固定したレベル(0は自動)
let S={p:{},tab:'card',cat:'',r:{},h:[],lv:2,fix:0};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o?.p)S={...S,...o}}catch{}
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
const grade=ok=>{const x=deck.shift();if(ok&&!missed.has(x.w)){const n=Math.min(5,lv(x)+1);S.p[x.w]=[n,today()+GAP[n]]}else if(!ok){S.p[x.w]=[0,today()];missed.add(x.w);deck.push(x)}else S.p[x.w]=[1,today()+1];save();ready()};
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}catch{}};
const form=x=>/\*(.+?)\*/.exec(x.e)[1],norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const hint=x=>asked===4?form(x).split(' ').map(w=>w[0]+' _'.repeat(w.length-1)).join('　'):form(x)[0]+' …';
const answer=(ok,p)=>{const x=deck[0];pick=p;res=ok;if(!missed.has(x.w))record(x,ok);save();draw();$('next')?.focus()};
const sent=(x,blank)=>esc(x.e).replace(/\*(.+?)\*/,(_,a)=>blank?'<b>(　　　)</b>':`<b>${a}</b>`),plain=x=>x.e.replace(/\*/g,'');
const back=x=>`<p class="mean">${esc(x.m)}</p><p class="ex en">${sent(x)}</p><p class="ja">${esc(x.j)}</p>`;
const btn=(id,t,c='')=>`<button id="${id}" class="${c}">${t}</button>`;
const draw=()=>{
  for(const t of['card','quiz','list'])$('t-'+t).setAttribute('aria-selected',S.tab===t);
  $('play').className=S.tab;$('play').hidden=S.tab==='list';$('all').hidden=S.tab!=='list';
  const p=pool();$('stat').textContent=S.tab==='list'||!deck.length?`定着 ${p.filter(x=>lv(x)>=3).length} / ${p.length}`:`残り ${deck.length}枚`;
  $('pg').style.width=(S.tab==='list'?p.filter(x=>lv(x)>=3).length/p.length:total?(total-deck.length)/total:1)*100+'%';
  $('lvl').hidden=S.tab!=='quiz';$('fix').value=S.fix;const hs=S.h.length;$('lt').textContent=LEVEL[level()].t;$('lr').textContent=pick!==null&&note?note:hs?`直近${hs}問の正解率 ${Math.round(S.h.reduce((s,v)=>s+v,0)/hs*100)}%`:'解くと正解率が出ます';$('fix').options[0].text=`自動(レベル${S.lv})`;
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
