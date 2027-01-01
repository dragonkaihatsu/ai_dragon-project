"""図解動画を組み立てる。 使い方: python3 build.py [出力.mp4]
voice/ に台本と同じ数の wav があればそれを使い(名前の番号順)、なければ仮の音声(Open JTalk)で作る。"""
import json,re,subprocess,sys,tempfile,pathlib,numpy as np,soundfile as sf
H=pathlib.Path(__file__).parent;SR=48000;FPS=30;ANIM=18;GAP=.45
L=json.loads((H/'script.json').read_text())['lines'];out=sys.argv[1] if len(sys.argv)>1 else str(H/'why-order.mp4')
wav=sorted((H/'voice').glob('*.wav'),key=lambda p:[int(x) if x.isdigit() else x for x in re.split(r'(\d+)',p.name)])
def load(p):
    x,s=sf.read(p,always_2d=True);x=x.mean(1);return np.interp(np.arange(int(len(x)*SR/s))*s/SR,np.arange(len(x)),x)
if wav:
    if len(wav)!=len(L): sys.exit(f'voice/ の wav は {len(wav)}個ですが、台本は {len(L)}行です。数をそろえてください。')
    V=[load(p) for p in wav];credit=(H/'voice/credit.txt').read_text().strip() if (H/'voice/credit.txt').exists() else ''
else:
    import pyopenjtalk
    V=[]
    for l in L:
        x,s=pyopenjtalk.tts(l['say'],speed=1.0 if l['who']=='先生' else 1.05,half_tone=-4 if l['who']=='先生' else 1);assert s==SR;V.append(x/32768)
    credit='仮の音声: Open JTalk / HTS Voice "Mei" (c) 2009-2013 Nagoya Institute of Technology, MMDAgent Project Team, CC BY 3.0'
pk=max(np.abs(v).max() for v in V);A=[];N=[]
for l,v in zip(L,V):
    n=int(np.ceil((len(v)/SR+GAP+l.get('wait',0))*FPS));n=max(n,ANIM+1);N.append(n);b=np.zeros(n*SR//FPS);b[:len(v)]=v/pk*.85;A.append(b)
T=pathlib.Path(tempfile.mkdtemp());sf.write(T/'a.wav',np.concatenate(A),SR)
(T/'r.js').write_text("""const{chromium}=require('playwright');const[,,html,dir,data]=process.argv;const d=JSON.parse(require('fs').readFileSync(data));
(async()=>{const b=await chromium.launch();const jobs=d.lines.map((_,i)=>i);await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});await p.goto('file://'+html);await p.evaluate(async d=>{LINES=d.lines;CREDIT=d.credit;show(0,1);document.querySelector('#txt').textContent=d.lines.map(l=>l.sub).join('');await document.fonts.ready},d);if(await p.evaluate(()=>count)!==d.lines.length){console.error('台本と図の数が違います');process.exit(1)}
for(let i;(i=jobs.shift())!==undefined;)for(let f=1;f<=d.anim;f++){await p.evaluate(([i,t])=>show(i,t),[i,f/d.anim]);if(f===1)await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${dir}/${i}-${f}.jpg`,type:'jpeg',quality:93})}}));await b.close()})()""")
(T/'d.json').write_text(json.dumps({'lines':L,'credit':credit,'anim':ANIM}))
subprocess.run(['node',T/'r.js',(H/'scene.html').resolve(),T,T/'d.json'],check=True)
c=[]
for i,n in enumerate(N):
    c+=[f"file '{T}/{i}-{f}.jpg'\nduration {1/FPS:.6f}" for f in range(1,ANIM)]+[f"file '{T}/{i}-{ANIM}.jpg'\nduration {(n-ANIM+1)/FPS:.6f}"]
(T/'l.txt').write_text('\n'.join(c)+f"\nfile '{T}/{len(L)-1}-{ANIM}.jpg'\n")
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',T/'l.txt','-i',T/'a.wav','-vf',f'fps={FPS},format=yuv420p','-c:v','libx264','-crf','20','-preset','fast','-c:a','aac','-b:a','160k','-t',str(sum(N)/FPS),'-movflags','+faststart',out],check=True)
print(out,f'{sum(N)/FPS:.1f}秒','台本の音声' if wav else '仮の音声')
