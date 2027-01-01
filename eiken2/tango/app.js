{
const $=i=>document.getElementById(i),KEY='eiken2-tango-v1',GAP=[0,1,3,7,14,30],SIZE=20;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const W=Object.entries(VOCAB).flatMap(([c,s])=>s.split('\n').map(l=>{const[w,m,p,e,j]=l.split('|');return{c,w,m,p,e,j}}));
const today=()=>{const d=new Date;return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
// p[語]=[段階0〜5, 次に出す日]
let S={p:{},tab:'card',cat:''};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o?.p)S={...S,...o}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=()=>W.filter(x=>!S.cat||x.c===S.cat),lv=x=>S.p[x.w]?.[0]??0;
let deck=[],total=0,open=false,pick=null,ops=[],missed=new Set;
// 復習日の来た語を先に、残りを新しい語で埋める
const deal=extra=>{const d=today(),p=pool(),due=p.filter(x=>S.p[x.w]&&S.p[x.w][1]<=d),fresh=p.filter(x=>!S.p[x.w]);
  deck=[...mix(due),...(S.tab==='quiz'?mix(fresh):fresh)];if(extra||S.tab==='quiz'&&!deck.length)deck=mix(p);deck=deck.slice(0,SIZE);total=deck.length;missed.clear();ready()};
const ready=()=>{open=false;pick=null;if(deck[0]&&S.tab==='quiz'){const x=deck[0],same=mix(W.filter(y=>y.c===x.c&&y!==x)).slice(0,3);ops=mix([x,...same])}draw()};
const grade=ok=>{const x=deck.shift();if(ok&&!missed.has(x.w)){const n=Math.min(5,lv(x)+1);S.p[x.w]=[n,today()+GAP[n]]}else if(!ok){S.p[x.w]=[0,today()];missed.add(x.w);deck.push(x)}else S.p[x.w]=[1,today()+1];save();ready()};
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}catch{}};
const sent=(x,blank)=>esc(x.e).replace(/\*(.+?)\*/,(_,a)=>blank?'<b>(　　　)</b>':`<b>${a}</b>`),plain=x=>x.e.replace(/\*/g,'');
const back=x=>`<p class="mean">${esc(x.m)}</p><p class="ex en">${sent(x)}</p><p class="ja">${esc(x.j)}</p>`;
const btn=(id,t,c='')=>`<button id="${id}" class="${c}">${t}</button>`;
const draw=()=>{
  for(const t of['card','quiz','list'])$('t-'+t).setAttribute('aria-selected',S.tab===t);
  $('play').className=S.tab;$('play').hidden=S.tab==='list';$('all').hidden=S.tab!=='list';
  const p=pool();$('stat').textContent=S.tab==='list'||!deck.length?`定着 ${p.filter(x=>lv(x)>=3).length} / ${p.length}`:`残り ${deck.length}枚`;
  $('pg').style.width=(S.tab==='list'?p.filter(x=>lv(x)>=3).length/p.length:total?(total-deck.length)/total:1)*100+'%';
  if(S.tab==='list')return list();
  const x=deck[0],C=$('card');$('opts').innerHTML='';
  if(!x){C.innerHTML=`<p class="mean">今日の分は終わりです</p><p class="ja">${total?`${total}枚を学習しました。`:''}覚えた語は、1日・3日・7日と間をあけて復習に出ます。</p>`;$('act').innerHTML=btn('more','新しい20枚へ')+btn('again','全体から復習','fill');return}
  if(S.tab==='card'){C.innerHTML=`<p class="word en">${esc(x.w)}</p>`+(open?back(x):`<p class="col en">${esc(x.p)}</p><p class="tip">カードを押すと意味と例文</p>`);
    $('act').innerHTML=open?btn('no','まだ')+btn('yes','覚えた','fill'):btn('say','発音を聞く')+btn('flip','めくる','fill')}
  else{C.innerHTML=`<p class="ex en">${sent(x,!pick)}</p><p class="ja">${esc(x.j)}</p>`+(pick?`<p class="mean" style="margin-bottom:0"><span class="en">${esc(x.w)}</span>　${esc(x.m)}</p>`:'');
    $('opts').innerHTML=ops.map((o,i)=>`<button data-o="${i}" class="en ${pick?(o===x?'ok':o===pick?'ng':''):''}" ${pick?'disabled':''}>${esc(o.w)}${pick?`　${esc(o.m)}`:''}</button>`).join('');
    $('act').innerHTML=pick?btn('say','例文を聞く')+btn('next',pick===x?'正解。次へ':'次へ','fill'):''}
};
const list=()=>{const q=$('q').value.trim().toLowerCase();const r=pool().filter(x=>!q||(x.w+x.m+plain(x)+x.j).toLowerCase().includes(q));
  $('list').innerHTML=r.map(x=>`<div class="it"><div class="t"><b class="en">${esc(x.w)}</b><span class="lv">${S.p[x.w]?`段階 ${lv(x)}/5`:'未学習'}</span></div><p>${esc(x.m)}</p><p class="ex en">${sent(x)}</p><p class="ja">${esc(x.j)}</p></div>`).join('')||'<p>見つかりませんでした。別の言葉で検索してください。</p>'};
const flip=()=>{if(S.tab==='card'&&deck[0]){open=!open;draw()}};
$('cat').innerHTML=`<option value="">すべて(${W.length})</option>`+Object.keys(VOCAB).map(c=>`<option>${c}</option>`).join('');$('cat').value=S.cat;
$('cat').onchange=e=>{S.cat=e.target.value;save();deal()};$('q').oninput=list;$('card').onclick=flip;
$('card').onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=b.id,x=deck[0];
  if(i.startsWith('t-')){S.tab=i.slice(2);save();deal()}
  else if(b.dataset.o)(pick=ops[+b.dataset.o],draw());
  else if(i==='flip')flip();else if(i==='yes')grade(true);else if(i==='no')grade(false);else if(i==='next')grade(pick===x);
  else if(i==='say')say(S.tab==='card'?x.w.replace(' -ing',' doing'):plain(x));else if(i==='more')deal();else if(i==='again')deal(true)});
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
