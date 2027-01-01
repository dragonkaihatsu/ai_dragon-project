{
const $=i=>document.getElementById(i),KEY='eiken2-v1',sy=speechSynthesisSafe();
function speechSynthesisSafe(){try{return window.speechSynthesis}catch{return null}}
let S={a:{},c:{},w:{},v:{}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const words=t=>(t.match(/[A-Za-z0-9$£%][A-Za-z0-9'’.,%-]*/g)||[]).length;
const READ=['p1','p2a','p2b','p3a','p3b'];
$('time').innerHTML=TIME.map(([n,m])=>`<div style="width:${m/85*100}%">${n}<small>${m}分</small></div>`).join('');
$('plan').innerHTML=PLAN.map((p,i)=>`<li><b>第${i+1}週</b>　${p}</li>`).join('');
$('glist').innerHTML=GRAMMAR.map(([t,r,e,j],i)=>`<div class="g"><h3>${i+1}. ${t}</h3><p>${r}</p><p class="en">${e}</p><p style="color:var(--soft);font-size:15px">${j}</p><details><summary>ヘルプ: やさしい説明</summary><p>${EASYG[i]}</p></details></div>`).join('');
// 設問
const qHTML=(sec,q)=>{const n=q.length===5&&/^L/.test(q[0]);return `<div class="q" id="q-${q[0]}"><p class="en"><b>${typeof q[0]==='number'?`(${q[0]})`:q[0].replace(/^g/,'')}</b>${n?'':q[1]}</p>${n?`<button data-play="${q[0]}">音声を聞く</button>`:''}<div class="op en" role="radiogroup" aria-label="問題 ${q[0]}">${q[2].map((o,i)=>`<label class="${i+1===q[3]?'ans':''}"><input type="radio" name="n-${q[0]}" id="a-${q[0]}-${i+1}" value="${i+1}"><span>${i+1}　${o}</span></label>`).join('')}</div><div class="help"><button data-help="${q[0]}" aria-expanded="false">ヘルプ</button><div id="h-${q[0]}" class="ht" role="status"></div></div><div class="ex"><b>正解 ${q[3]}</b>　${q[4]}${n?`<div class="en" style="margin-top:8px">${q[1].split('|').map(l=>l.replace(/^(\w):/,(m,c)=>c==='Q'?'<b>Question:</b>':`<b>${c}:</b>`)).join('<br>')}</div>`:''}</div></div>`};
const block=(sec,qs)=>`<div id="b-${sec}">${qs.map(q=>qHTML(sec,q)).join('')}<div class="bar"><button class="main" data-check="${sec}">答え合わせ</button><button data-redo="${sec}">解き直す</button><b data-res="${sec}" role="status"></b></div></div>`;
const sents=t=>t.split(/(?<=[.?!])\s+/),colBtn='<button data-col aria-pressed="false">色分け: 文の役割を見る</button>';
const paint=(t,c)=>sents(t).map((x,i)=>`<span class="s ${c[i]}" data-r="${ROLE[c[i]]}">${x}</span>`).join(' '),gist=g=>`<p class="gist" lang="ja"><b>この段落を一言で:</b> ${g}</p>`;
const oneBtn=k=>`<button class="main" data-one="${k}">1文ずつ読む: だれが・何を</button>`;
const para=j=>`<div class="pj"><button data-para aria-expanded="false">この段落の訳</button><p lang="ja" hidden>${j}</p></div>`,allBtn='<button data-all aria-pressed="false">ヘルプ: 全部の訳を出す</button>';
const passage=k=>{let i=0;return `<article class="pass en"><h4>${TEXT[k][0]}</h4><div class="pb">${oneBtn(k)}${allBtn}${colBtn}</div>${TEXT[k][1].split('\n').map(p=>p[0]==='#'?`<p class="h">${p.slice(1)}</p>`:(c=>`<p>${paint(p,c[0]).replace(/\( (\d+) \)/g,'<b>( $1 )</b>')}</p>`+gist(c[1])+para(JP[k][i++]))(COL[k][i])).join('')}</article>`};
$('g').innerHTML=block('g',Q.g);$('p1').innerHTML=block('p1',Q.p1);
for(const p of['p2','p3'])$(p).innerHTML=['a','b'].map(x=>passage(p+x)+block(p+x,Q[p+x])).join('');
for(const k of['l1','l2'])$(k).innerHTML=block(k,L[k]);
const ALL={...Q,...L},RQ=READ.flatMap(k=>Q[k].map(q=>[k,q]));
$('marks').innerHTML=RQ.map(([,q])=>`<a href="#q-${q[0]}" id="m-${q[0]}"><span>${q[0]}</span>${[1,2,3,4].map(i=>`<i>${i}</i>`).join('')}</a>`).join('');
// 見直し
const NAME={g:'文法',p1:'大問1',p2a:'大問2A',p2b:'大問2B',p3a:'大問3A(メール)',p3b:'大問3B',l1:'リスニング第1部',l2:'リスニング第2部'};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),flat=s=>s.replace(/<br>/g,' / ').replace(/(&emsp;)+/g,'   ');
const missList=()=>Object.entries(ALL).filter(([k])=>S.c[k]).flatMap(([k,qs])=>qs.filter(q=>S.a[q[0]]!==q[3]).map(q=>[k,q]));
const stem=q=>/^L/.test(q[0])?'質問: '+q[1].split('|').pop().slice(3):q[1]?q[1]:`本文の空所( ${q[0]} )`;
// 作文の簡単な自動チェック。確実に言えることだけを出す
const checks=(t,lo,hi)=>{const o=[],n=words(t),ss=t.trim().split(/(?<=[.?!])\s+|\n+/).filter(Boolean);
  if(n<lo)o.push(`${n}語です。あと${lo-n}語足しましょう。`);if(n>hi)o.push(`${n}語です。${n-hi}語減らしましょう。`);
  if(ss.some(x=>/^[a-z]/.test(x)))o.push('文の始めが小文字の所があります。大文字にします。');
  if(ss.some(x=>!/[.?!]["”’']?$/.test(x)))o.push('ピリオドがない文があります。');
  const long=ss.find(x=>words(x)>25);if(long)o.push(`長い文があります。2つに切れませんか: 「${long.split(/\s+/).slice(0,6).join(' ')} …」`);
  const m=t.match(/\b(can|cannot|will|should|may|must)\s+(\w+ing|lost|went|made|got|was|were|is|are)\b/i);if(m&&!/\b(bring|sing)$/i.test(m[2]))o.push(`「${m[0]}」: ${m[1]} の後の動詞は元の形にします。`);
  const s=t.match(/\b(many|some|most) (student|parent|child|person|restaurant|robot|book)\b/i);if(s)o.push(`「${s[0]}」: ${s[1]} の後は2人・2つ以上の形にします(students など)。`);
  return o};
const wrote=()=>[...WS,...WO].filter(w=>(S.w[w[0]]||'').trim());
let more=false;
const review=()=>{const m=missList(),wait=Object.entries(ALL).filter(([k,qs])=>!S.c[k]&&qs.some(q=>S.a[q[0]])),w=wrote();
  $('rsum').innerHTML=(m.length?`<p><b>直すところ: ${m.length}問</b></p>`:Object.keys(S.c).length?'<p><b>答え合わせした問題は全部正解です。</b></p>':'<p>まだ答え合わせをした問題がありません。問題を解いて「答え合わせ」を押すと、ここに出ます。</p>')
    +wait.map(([k,qs])=>`<p>${NAME[k]}は ${qs.filter(q=>S.a[q[0]]).length}問 解答済みで、答え合わせがまだです。 <button data-check="${k}">答え合わせする</button></p>`).join('');
  $('rlist').innerHTML=m.slice(0,more?m.length:3).map(([k,q])=>{const a=S.a[q[0]];return `<div class="rv"><p><b>${NAME[k]} ${q[0]}</b></p><p class="en">${stem(q)}</p><p>あなた: ${a?`<span class="en me">${q[2][a-1]}</span>(${JQ[q[0]][1][a-1]})`:'未解答'}</p><p>正解: <b class="en">${q[2][q[3]-1]}</b>(${JQ[q[0]][1][q[3]-1]})</p><p>${q[4]}</p><a class="go" href="#q-${q[0]}">問題を見る</a></div>`}).join('')+(m.length>3?`<div class="bar"><button data-more>${more?'3問だけにする':`残り${m.length-3}問も見る`}</button></div>`:'');
  $('rw').innerHTML=w.length?w.map(([id,h,,lo,hi,md])=>{const c=checks(S.w[id],lo,hi);return `<div class="rv"><p><b>${h}</b>(${words(S.w[id])}語)</p><p class="en own">${esc(S.w[id].trim())}</p><p><b>自動チェック</b></p>${c.length?`<ul class="chk">${c.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p>形の面で気になる所は見つかりませんでした。意味や自然さは、下のボタンで添削を頼んでください。</p>'}<details><summary>解答例と比べる</summary><p class="en">${md}</p></details></div>`}).join(''):'<p>まだ作文がありません。「要約」か「意見論述」の解答欄に書くと、ここに出ます。</p>'};
const report=()=>{const m=missList(),w=wrote();return['英検2級テキストの解答です。直すところを、やさしい日本語で1つずつ教えてください。','',`【間違えた問題】${m.length}問`,...m.map(([k,q])=>{const a=S.a[q[0]];return `・${NAME[k]} ${q[0]}: ${flat(stem(q))}\n  私の答え: ${a?q[2][a-1]:'未解答'} / 正解: ${q[2][q[3]-1]}`}),'',...w.flatMap(([id,h,t])=>[`【${h}】`,...(t.startsWith('TOPIC')?[t.split('\n')[0]]:[]),S.w[id].trim(),''])].join('\n').trim()};
const draw=()=>{
  for(const[k,qs]of Object.entries(ALL)){let ok=0;for(const q of qs){const a=S.a[q[0]];for(let i=1;i<5;i++)$(`a-${q[0]}-${i}`).checked=a===i;if(a===q[3])ok++}
    $('b-'+k).classList.toggle('done',!!S.c[k]);document.querySelector(`[data-res="${k}"]`).textContent=S.c[k]?`${qs.length}問中 ${ok}問正解`:''}
  let n=0,ok=0,ch=0;for(const[k,q]of RQ){const a=S.a[q[0]],e=$('m-'+q[0]),r=a===q[3];if(a)n++;if(S.c[k]){ch++;if(r)ok++}
    e.className=S.c[k]?(r?'ok':'ng'):'';e.querySelectorAll('i').forEach((x,i)=>x.className=a===i+1?'on':'');e.setAttribute('aria-label',`問題${q[0]} ${a?a+'を選択':'未解答'}`)}
  review();
  $('score').textContent=ch?`採点済み ${ch}問中 ${ok}問正解`:`31問中 ${n}問 解答済み`;
};
// 単語
const V=Object.entries(VOCAB).flatMap(([t,s])=>s.split('\n').map(l=>[t,...l.split('|')]));
$('vsel').innerHTML=`<option value="">すべて(${V.length})</option>`+Object.keys(VOCAB).map(t=>`<option value="${t}">${t}(${V.filter(v=>v[0]===t).length})</option>`).join('');
const vocab=()=>{const t=$('vsel').value,left=$('vleft').getAttribute('aria-pressed')==='true';
  $('vlist').innerHTML=V.map((v,i)=>[v,i]).filter(([v])=>(!t||v[0]===t)&&!(left&&S.v[v[1]])).map(([v,i])=>`<div class="v"><div><b class="en">${v[1]}</b><span class="m">${v[2]}</span><span class="c en">${v[3]}</span><span class="c en">${v[4].replace(/\*(.+?)\*/,"<b style=\"font-size:inherit\">$1</b>")}</span><span class="j">${v[5]}</span></div><label><input type="checkbox" id="v-${i}" aria-label="${v[1]}を覚えた" ${S.v[v[1]]?'checked':''}></label></div>`).join('')||'<p>この分野はすべて覚えました。</p>';vc()};
const vc=()=>$('vcount').textContent=`覚えた語 ${V.filter(v=>S.v[v[1]]).length} / ${V.length}`;
$('vsel').onchange=vocab;
const press=b=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
$('vhide').onclick=e=>{press(e.target);$('vlist').classList.toggle('hide')};$('vleft').onclick=e=>{press(e.target);vocab()};
$('vlist').onclick=e=>e.target.classList.contains('m')&&e.target.classList.toggle('s');
$('vlist').onchange=e=>{const w=V[+e.target.id.slice(2)][1];if(e.target.checked)S.v[w]=1;else delete S.v[w];save();vc()};
// 作文
const write=([id,h,t,lo,hi,m,p],sum)=>`<h3>${h}</h3><div class="pass en ${sum?'':'sm'}"><div class="pb">${sum?oneBtn(id):''}${allBtn}${sum?colBtn:''}</div>${t.split('\n').map((x,i)=>`<p>${sum?paint(x,COL[id][i][0]):x}</p>${sum?gist(COL[id][i][1]):''}${para(JP[id][i])}`).join('')}</div><details class="as"><summary>ヘルプ: 1文ずつ書く(書けないときはここから)</summary><p>日本語を読み、自分の英語で1文書いてみます。書けなければヒント、それでも難しければ英文を見て写しましょう。写すのも練習です。</p>${STEP[id].map(([a,j,k],i)=>`<div class="st"><p><b>${i+1}. ${a}</b><br>${j}</p><button data-step="${id}-${i}">ヒントを見る</button><div id="st-${id}-${i}" role="status"></div></div>`).join('')}</details><label for="${id}">あなたの解答(${lo}〜${hi}語)</label><textarea id="${id}" lang="en" spellcheck="false"></textarea><p id="${id}-n" role="status"></p><details><summary>解答例とポイントを見る</summary><div class="pass sm en"><div class="pb">${oneBtn('m_'+id)}${colBtn}</div><p>${paint(m,COLM[id])}</p></div><p>${words(m)}語。${p}</p></details>`;
$('ws').innerHTML=WS.map(w=>write(w,1)).join('');$('wo').innerHTML=WO.map(w=>write(w,0)).join('');
const count=([id,,,lo,hi])=>{const n=words($(id).value);$(id+'-n').textContent=!n?'0語':n<lo?`${n}語。あと${lo-n}語`:n>hi?`${n}語。${n-hi}語多い`:`${n}語。語数は範囲内です`};
for(const w of[...WS,...WO])$(w[0]).oninput=e=>{S.w[w[0]]=e.target.value;save();count(w);review()};
// 面接
const man=(x,y,c='#5b6b8c')=>`<g transform="translate(${x} ${y})"><path d="M-22 92V42q0-16 22-16t22 16v50z" fill="${c}"/><circle r="19" cy="6" fill="#f7d3bd"/><path d="M-20 4q0-20 20-20t20 20q-8-10-20-10t-20 10z" fill="#3a2f2d"/><path d="M-6 7v2M7 7v2M-5 15q5 4 10 0" stroke="#26242a" stroke-width="2" fill="none"/></g>`;
const woman=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-21 34Q-27-17 0-17t21 51z" fill="#6b3f2c"/><path d="M-24 92l6-50q2-14 18-14t18 14l6 50z" fill="#c42745"/><circle r="17" cy="7" fill="#f7d3bd"/><path d="M-17 4q6-14 17-14t17 14q-10-6-17-6t-17 6z" fill="#6b3f2c"/><path d="M-6 8v2M6 8v2M-5 15q5 4 10 0" stroke="#26242a" stroke-width="2" fill="none"/></g>`;
const mach=x=>`<g transform="translate(${x} 78)"><rect width="76" height="122" fill="#e9eef3" stroke="#26242a" stroke-width="2"/><rect x="8" y="8" width="60" height="22" fill="#c42745"/><text x="38" y="24" fill="#fff" font-size="13" text-anchor="middle" font-family="sans-serif">REFILL</text><rect x="14" y="48" width="48" height="52" fill="#fff" stroke="#26242a"/><path d="M34 48h8v10h-8z" fill="#26242a"/></g>`;
const bottle=(x,y)=>`<path transform="translate(${x} ${y})" d="M4 0h8v6l4 4v24h-16v-24l4-4z" fill="#8fd0e0" stroke="#26242a" stroke-width="1.5"/>`;
const svg=(l,s)=>`<svg viewBox="0 0 300 210" role="img" aria-label="${l}"><path d="M0 200h300v10H0z" fill="#d9ccd0"/>${s}</svg>`,cap=t=>`<text x="10" y="22" font-size="16" font-weight="700" font-family="sans-serif" fill="#26242a">${t}</text>`;
$('panels').innerHTML=svg('1コマ目。スーパーの詰め替え機の前で、夫が妻に Let’s bring our own bottles. と言っている',mach(212)+man(60,108)+woman(140,108)+`<path d="M12 10h210v48H84l-14 18-4-18H12z" fill="#fff" stroke="#26242a" stroke-width="2"/><text x="117" y="40" font-size="15" text-anchor="middle" font-family="serif" fill="#26242a">Let’s bring our own bottles.</text>`)
+svg('2コマ目。翌日スーパーで、妻がボトルにシャンプーを詰め、夫はかばんを持っている',cap('The next day at the supermarket')+mach(206)+bottle(236,140)+woman(162,108)+'<path d="M178 158L238 158" stroke="#f7d3bd" stroke-width="9" stroke-linecap="round"/>'+man(66,108)+'<path d="M84 150l14 16" stroke="#5b6b8c" stroke-width="10"/><path d="M86 168h32l4 30H82z" fill="#e8b7c1" stroke="#26242a" stroke-width="1.5"/><path d="M92 168q10-16 20 0" fill="none" stroke="#26242a" stroke-width="2"/>')
+svg('3コマ目。1週間後、家で夫がボトルを棚に置き、妻はごみが減ったことを喜んでいる',cap('A week later at home')+'<path d="M8 100h84v6H8z" fill="#a8745a"/>'+bottle(18,66)+bottle(58,66)+man(118,108)+'<path d="M102 148L74 92" stroke="#5b6b8c" stroke-width="10" stroke-linecap="round"/>'+woman(190,112)+'<ellipse cx="247" cy="74" rx="46" ry="34" fill="#fff" stroke="#26242a" stroke-width="2"/><circle cx="216" cy="108" r="5" fill="#fff" stroke="#26242a" stroke-width="2"/><path d="M216 62h22l-3 32h-16z" fill="#b9c3cc" stroke="#26242a" stroke-width="1.5"/><path d="M244 78h16m-6-6l6 6-6 6" fill="none" stroke="#26242a" stroke-width="2"/><path d="M267 76h14l-2 18h-10z" fill="#b9c3cc" stroke="#26242a" stroke-width="1.5"/>');
$('iv').innerHTML=IV.map(([h,q,a,p],i)=>`<h3>${h}</h3><p class="en">${q}</p>${para(JI[i][0]).replace('この段落の訳','ヘルプ: 質問の訳')}<details><summary>解答例を見る</summary><div class="pass sm en"><p>${a}</p>${para(JI[i][1]).replace('この段落の訳','ヘルプ: 解答例の訳')}</div><p>${p}</p></details>`).join('');
// 音声
const clean=t=>t.replace(/’/g,"'");
let run=0;
const stop=()=>{run++;sy?.cancel()};
const speak=lines=>{stop();const my=run;$('smsg').textContent='';if(!sy){$('smsg').textContent='この端末では読み上げを使えません。答え合わせ後に原稿を確認してください。';return}
  const en=sy.getVoices().filter(v=>/^en/i.test(v.lang)),f=en.find(v=>/female|samantha|zira|jenny|aria|karen/i.test(v.name))||en[0],m=en.find(v=>v!==f&&/\bmale|daniel|david|guy|alex|fred/i.test(v.name))||en.find(v=>v!==f)||en[0];
  let i=0;const next=()=>{if(my!==run||i>=lines.length)return;const[w,t]=lines[i++],u=new SpeechSynthesisUtterance(clean(t));u.lang='en-US';const v=w==='M'?m:f;if(v)u.voice=v;u.pitch=w==='M'?.8:1.15;u.rate=+$('rate').value;u.onend=()=>setTimeout(next,w==='Q'?0:350);u.onerror=e=>{if(my===run&&!/cancel|interrupt/.test(e.error))$('smsg').textContent='音声を再生できませんでした。答え合わせ後に原稿を確認してください。'};sy.speak(u)};next()};
$('stop').onclick=stop;$('read').onclick=()=>speak([['W',$('card').textContent]]);
// 1文ずつモード。F=読んでいる文章、at=何文目、part=文の中の何組目、seen=開いた箱の数。続きの位置は S.f に残す
let F=null;
const LAB=[['だれが','(何が)'],['どうする',''],['何を','(どんな・どこへ)']];
const textOf=k=>k.startsWith('m_')?MODEL[k.slice(2)]:k in TEXT?TEXT[k][1].split('\n').filter(x=>x[0]!=='#').join(' '):WS.find(w=>w[0]===k)[2].split('\n').join(' ');
// 英文の中で語句の位置を探す(単語の途中には合わせない)
const spot=(t,w,from)=>{for(let i=t.indexOf(w,from);i>=0;i=t.indexOf(w,i+1))if(!/[A-Za-z]/.test(t[i-1]||' ')&&!/[A-Za-z]/.test(t[i+w.length]||' '))return i;return -1};
const openOne=k=>{const at=S.f?.[k]||0;F={k,en:sents(textOf(k)),d:SVO[k].split('\n').map(l=>l.split(' & ').map(c=>c.split('|'))),at,part:0,seen:0};if(F.at>=F.en.length)F.at=0;oneDraw();$('one').showModal()};
const oneDraw=()=>{const{en,d,at,part,seen}=F,N=en.length;$('onp').style.width=at/N*100+'%';$('onn').textContent=at<N?`${at+1}文目 / ${N}文`:'';
  if(at>=N){$('onb').innerHTML='<p class="ont">全部読めました</p><p>最後に、どんな話だったかを日本語で一言にしてみましょう。</p>';$('ona').innerHTML='<button data-o1="again">最初から</button><button class="main" data-o1="close">閉じる</button>';return}
  const c=d[at][part],t=en[at];let pos=0,h='',from=0;const hit=[];for(let i=0;i<3;i++){const w=c[i];if(!w)continue;let p=spot(t,w,from);if(p<0)p=spot(t,w,0);if(p<0)continue;hit.push([p,i,w]);from=p+w.length}
  for(const[p,i,w]of hit.sort((a,b)=>a[0]-b[0])){h+=t.slice(pos,p)+(i<seen?`<mark class="k${i}">${w}</mark>`:w);pos=p+w.length}h+=t.slice(pos);
  $('onb').innerHTML=`<p class="ont en">${h}</p>${d[at].length>1?`<p class="onm">この文には「だれが」が${d[at].length}回出ます。今は${part+1}回目。</p>`:''}<div class="onx">${LAB.map(([a,s],i)=>i<seen?`<div class="k${i}"><span>${a}</span><b>${c[3+i]||'なし'}</b></div>`:i===seen?`<button data-o1="see" class="k${i}"><span>${a}${s}</span>考えてから押す</button>`:`<div class="wait"><span>${a}</span></div>`).join('')}</div>`;
  const last=part===d[at].length-1;$('ona').innerHTML=`<button data-o1="back" ${at||part?'':'disabled'}>もどる</button>`+(seen<3?'<button data-o1="all">まとめて見る</button>':`<button class="main" data-o1="next">${last?'次の文へ':'2回目の「だれが」へ'}</button>`)};
const oneDo=a=>{if(a==='see')F.seen++;else if(a==='all')F.seen=3;else if(a==='close')return $('one').close();else if(a==='again'){F.at=F.part=F.seen=0}
  else if(a==='next'){if(F.part<F.d[F.at].length-1)F.part++;else{F.at++;F.part=0}F.seen=0}
  else if(a==='back'){if(F.part)F.part--;else if(F.at){F.at--;F.part=F.d[F.at].length-1}F.seen=3}
  S.f={...S.f,[F.k]:F.at};save();oneDraw();$('onb').scrollTop=0;($('onb').querySelector('button')||$('ona').querySelector('.main'))?.focus({preventScroll:true})};
$('onc').onclick=()=>$('one').close();$('ons').onclick=()=>F.at<F.en.length&&speak([['W',F.en[F.at].replace(/\( \d+ \)/,', blank, ')]]);$('one').addEventListener('close',()=>stop());
$('one').onclick=e=>{const b=e.target.closest('[data-o1]');if(b)oneDo(b.dataset.o1)};
// ヘルプ
$('cardj').innerHTML=para(JCARD).replace('この段落の訳','ヘルプ: カードの訳');
const findQ=id=>Object.values(ALL).flat().find(q=>String(q[0])===id),MODEL=Object.fromEntries([...WS,...WO].map(w=>[w[0],w[5]]));
const tr=s=>s.split('|').map(l=>l.replace(/^Q:/,'質問:')).join('<br>');
// 1回目=問題文の訳(リスニングは選択肢の訳)、2回目=残り、3回目=閉じる
const help=(b,id)=>{const q=findQ(id),[t,o,k]=JQ[id],L0=/^L/.test(id),H=$('h-'+id),n=(+b.dataset.n||0)+1;
  const op=`<p><b>選択肢の訳</b><br>${o.map((x,i)=>`${i+1}　${x}`).join('<br>')}</p>`,te=`<p><b>${L0?'原稿の訳':'問題文の訳'}</b><br>${tr(t)}</p>`,th=k?`<p><b>考え方</b><br>${k}</p>`:'';
  if(n===3){H.innerHTML='';b.dataset.n=0;b.textContent='ヘルプ';b.setAttribute('aria-expanded',false);return}
  b.dataset.n=n;b.setAttribute('aria-expanded',true);H.innerHTML=(L0?op:te)+(n===2?(L0?te:op+th):'');b.textContent=n===2?'ヘルプを閉じる':L0?'さらにヘルプ: 原稿の訳':k?'さらにヘルプ: 選択肢の訳と考え方':'さらにヘルプ: 選択肢の訳'};
const showP=(b,on)=>{b.setAttribute('aria-expanded',on);b.nextElementSibling.hidden=!on};
const step=(b,key)=>{const[id,i]=key.split('-'),s=STEP[id][i],en=sents(MODEL[id])[i],n=(+b.dataset.n||0)+1,H=$('st-'+key),hint=`<p>${s[2].split(' / ').join('<br>')}</p>`;
  if(n===1){H.innerHTML=hint;b.textContent='英文を見る'}else if(n===2){H.innerHTML=hint+`<p class="en"><b>${en}</b></p>`;b.textContent='解答欄に入れる'}
  else{const t=$(id);t.value=(t.value.trim()+' '+en).trim();t.dispatchEvent(new Event('input'));b.textContent='入れました';b.disabled=true}b.dataset.n=n};
document.addEventListener('click',e=>{const d=e.target.dataset||{},B=e.target;
  if('help'in d)help(B,d.help);
  if('para'in d)showP(B,B.nextElementSibling.hidden);
  if('all'in d){const on=B.getAttribute('aria-pressed')!=='true';B.setAttribute('aria-pressed',on);B.textContent=on?'全部の訳を隠す':'ヘルプ: 全部の訳を出す';B.closest('.pass').querySelectorAll('[data-para]').forEach(x=>showP(x,on))}
  if('more'in d){more=!more;review()}
  if(B.id==='rcopy'){if(!missList().length&&!wrote().length){$('rmsg').textContent='まだ送る内容がありません。問題の答え合わせか作文をしてから押してください。';return}
    const t=report(),T=$('rtext'),fail=()=>{T.hidden=false;T.value=t;T.focus();T.select();$('rmsg').textContent='自動でコピーできませんでした。下の文を選んでコピーしてください。'};
    try{navigator.clipboard.writeText(t).then(()=>{$('rmsg').textContent='コピーしました。チャットに貼ってください。'},fail)}catch{fail()}}
  if('one'in d)openOne(d.one);
  if('col'in d){const on=B.closest('.pass').classList.toggle('col');B.setAttribute('aria-pressed',on);B.textContent=on?'色分けを消す':'色分け: 文の役割を見る'}
  if('step'in d)step(B,d.step);
  if(d.play){const q=[...L.l1,...L.l2].find(x=>x[0]===d.play);speak(q[1].split('|').map(l=>[l[0],l[0]==='Q'?'Question. '+l.slice(3):l.slice(3)]))}
  if(d.check){S.c[d.check]=1;save();draw()}
  if(d.redo){delete S.c[d.redo];for(const q of ALL[d.redo])delete S.a[q[0]];save();draw()}});
document.addEventListener('change',e=>{const m=/^n-(.+)$/.exec(e.target.name||'');if(m){S.a[m[1]]=+e.target.value;save();draw()}});
let arm=0;$('reset').onclick=e=>{if(!arm){arm=1;e.target.textContent='もう一度押すと、すべて消えます';setTimeout(()=>{arm=0;e.target.textContent='学習記録を消す'},4000);return}S={a:{},c:{},w:{},v:{}};save();boot()};
const boot=()=>{for(const w of[...WS,...WO]){$(w[0]).value=S.w[w[0]]||'';count(w)}vocab();draw()};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)S={...S,...o}}catch{}
boot();
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?.(d=>{if(d?.a){S={...S,...d};boot()}});
if(window.claude||self!==top)$('tango').href='https://claude.ai/artifact/P7SFZNoDuCEcGtAL2huFnd';
}
