# 单词视频：读两遍单词，说“轮到你了”，自动录、出星星。中文只显示不读。python3 -B 做页面/单词教读打卡.py A B   写 ../英语_PartA单词.html、_PartB单词.html
# 24 个词照课本第 80～81 页单词表。底稿 做页面/单词底稿_PartX.html（旧的拼读版）；画面、话筒、星星在 单词打卡.js
import sys,os,re,json,array,math,base64,hashlib,subprocess,tempfile,wave
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';P=H+'../../人物形象/';sys.path[:0]=[P,H+'../../第一单元/英语/做页面']
import 口型,音频 as au
from concurrent.futures import ThreadPoolExecutor
PART=sys.argv[1]; OUT='整词_打卡/'; os.makedirs(H+OUT,exist_ok=True)
if len(sys.argv)>2:
    for q in sys.argv[1:]: subprocess.run([sys.executable,'-B',__file__,q],check=True)
    sys.exit()
s=open(H+'做页面/单词底稿_Part'+PART+'.html',encoding='utf-8').read(); JS=json.JSONDecoder()
def grab(k): i=s.index(k)+len(k); o,n=JS.raw_decode(s[i:]); return i,n,o
_,_,D0=grab('const D='); _,_,W=grab('const WORDS=')
def rms(a): return math.sqrt(sum(v*v for v in a)/max(1,len(a)))
def load(f):
    t=tempfile.mktemp('.wav'); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f,t],check=True); w=wave.open(t); a=array.array('h',w.readframes(w.getnframes())); os.remove(t); return a
def word(w,src):   # 剪掉前后空白，调到一样响；不拉长、不变声
    a=load(src); n=240; e=[rms(a[i:i+n]) for i in range(0,len(a)-n,n)]; m=max(e); on=[i for i,v in enumerate(e) if v>m*.004]; a=a[max(0,on[0]-12)*n:(on[-1]+10)*n]
    e=[v for v in (rms(a[i:i+n]) for i in range(0,len(a)-n,n)) if v>m*.1]; g=min(32768*10**(-16/20)/math.sqrt(sum(v*v for v in e)/len(e)),30000/max(abs(v) for v in a)); a=array.array('h',(int(v*g) for v in a))
    z=array.array('h',[0]*1920); o=wave.open(H+OUT+w+'.wav','w'); o.setparams((1,2,24000,0,'NONE','')); o.writeframes((z+a+z).tobytes()); o.close(); return [.08,round(.08+len(a)/24000,2)],round(.16+len(a)/24000,2)
ver=lambda f:f+'?v=%d'%os.path.getmtime(H+f)
def new(f,t,file,gap=.4,**k):
    r=dict(s=t,j=0,f=f,gap=gap,id='',board=t,**k)
    if os.path.exists(H+file): r['d'],r['lip'],r['times']=au.info(H+file,t); r['file']=ver(file)
    else: r.update(d=round(1+len(t)*.23,2),lip='',times=[round(.2+i*.23,2) for i in range(len(t))],file=None,wait_rec=1); print('缺录音',file)
    return r
T=dict(re.findall(r'^(\w+)：(.+)$',''.join(open(H+f'录音清单_{x}.txt',encoding='utf-8').read() for x in ('单词打卡','单词中文')),re.M)); DIR=lambda i:'录音_单词打卡' if i in ('w01','w02','w03','w04','w05') else '录音_单词中文'
N=lambda i,f,**k:new(f,T[i],f'{DIR(i)}/{i}.mp3',**k)
S=[None,N('w01' if PART=='A' else 'w06',dict(k='cards'),pop=1)]; ch=[[1,'开始']]; mic={}
for i,w in enumerate(W):
    k=w['w']; w['cn']=T[k].rstrip('。'); ch.append([len(S),k])
    src=next((f for f in (f'录音_单词打卡/{k}.mp3',f'录音_单词中文/{k}_en.mp3') if os.path.exists(H+f)),None) or next(r for r in D0[1:] if r['f'].get('w')==i and r['f']['k']=='word' and r['s']==k+'.')['file'].split('?')[0]
    on,d=word(k,H+src); f=OUT+k+'.wav'; w['snd']=ver(f)
    for g in (.8,.6): S.append(dict(s=k,j=0,f=dict(k='rd',w=i),gap=g,id='',board=k,d=d,lip='0'+'5'*int((on[1]-on[0])/.08)+'0',times=[on[0]]*len(k),file=ver(f),on=on))
    mic[len(S)]=i; S.append(new(dict(k='mic',w=i),'轮到你了！','录音_单词打卡/turn.wav',gap=.05))
last=len(S)-1; ch.append([len(S),'全部打卡']); S.append(N('w05' if PART=='A' else 'w07',dict(k='fin'),gap=1.6))
# 口型
CF=H+'做页面/口型_草莓.json'; C=json.load(open(CF,encoding='utf-8')) if os.path.exists(CF) else {}
def one(r):
    if not r.get('file') or r.get('j') or r['file'].startswith(OUT): return
    p=H+r['file'].split('?')[0]; g=hashlib.md5(open(p,'rb').read()+r['s'].encode()).hexdigest()[:10]
    if g not in C:
        try: C[g]=口型.mouth(p,r['s'])
        except Exception as x: return r['s'][:16]+repr(x)[:60]
    r['m']=C[g]
with ThreadPoolExecutor(4) as X: bad=[x for x in X.map(one,S[1:]) if x]
json.dump(C,open(CF,'w',encoding='utf-8'),ensure_ascii=False); print('口型没算出',bad)
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
def rep(x,y,c=1):
    global s
    assert s.count(x)==c,(s.count(x),x[:80]); s=s.replace(x,y)
def put(k,o): 
    global s
    i,n,_=grab(k); s=s[:i]+J(o)+s[i+n:]
L=grab('const lesson=')[2]; L.update(key='en2'+PART.lower()+'-w3',end=len(S)-1,ch=ch,gaps={n:x['gap'] for n,x in enumerate(S) if x},wait={},mic=mic,last=last)
put('const D=',S); put('const lesson=',L); put('const WORDS=',W)
SC=open(H+'../../../备份/英语打卡生成脚本/环球旅行/点词和打分.js',encoding='utf-8').read(); SC=SC[SC.index('const expand ='):]
js=open(H+'做页面/单词打卡.js',encoding='utf-8').read(); a,b=js.split('// 话筒：只识别，不录成文件'); i=s.index('const lesson='); s=s[:i]+a+s[i:]
i=s.index('function start(n=1,reset=false){'); s=s[:i]+'const scoreEn=(()=>{'+SC+'\nreturn scoreEn})();\n// 话筒：只识别，不录成文件'+b+s[i:]
rep("   if(lesson.q[n])ask(n);","   if(lesson.mic[n]!==undefined)micAsk(n);\n   else if(lesson.q[n])ask(n);")
rep(" resetHold();++token;"," resetHold();MK.kill();++token;")
rep("if(reset){memo.marks={};","if(reset){memo.marks={};memo.mic={};")
rep('return svg(K[r.f.k](r.f,r,t,scene(n,t)),n)}',"return svg(K[r.f.k](r.f,r,t,scene(n,t)),n)}")
# 换草莓
pic=lambda n:'data:image/png;base64,'+base64.b64encode(open(P+f'Q版零件/{n}.png','rb').read()).decode()
svg=lambda box:f'<svg viewBox="{box}" class="cm" aria-label="草莓老师"><g transform="translate(876 0) scale(-1 1)"><image href="{pic("身体")}" width="876" height="710"/>'+''.join(f'<image class="tm{n}" href="{pic("嘴%d"%n)}" x="377" y="339" width="130" height="95" opacity="0"/>' for n in (1,2,3))+f'<image class="tb" href="{pic("眨眼")}" x="330" y="255" width="230" height="90" opacity="0"/></g></svg>'
for k,box in (('vty','245 60 480 645'),('vcty','238 60 372 415')):
    a=s.index(f'<div class="{k}"><svg'); a=s.index('<svg',a); b=s.index('</svg>',a)+6; assert s[a:b].count('<svg')==1; s=s[:a]+svg(box)+s[b:]
rep("teacher=$('.vty .ty')","teacher=$('.vty .cm')")
a=s.index(" teacher.setAttribute('data-m',j||!amp"); b=s.index("\n",s.index("teacher.querySelector('.wave').style.transform=",a))
s=s[:a]+""" const mm=!speaking||j?0:D[n].m?+D[n].m[Math.floor((t+.03)*25)]||0:amp?[1,2,1,3][Math.floor(t*7)%4]:0,now=performance.now()/1000;
 for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',k===mm?1:0);
 teacher.querySelector('.tb').setAttribute('opacity',now%3.9<.14?1:0);
 teacher.style.transform='translateY('+(Math.sin(now*1.6)*.6)+'%) rotate('+(speaking?Math.sin(now*2)*.7:0)+'deg)';"""+s[b:]
s=s.replace("teacher.setAttribute('data-m','rest');","for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',0);")
css="""
.vty{width:21%;left:0;bottom:13.6%}.vty .cm{transform-origin:50% 100%}
@media(max-width:600px) and (orientation:portrait){.vty{width:17%;left:1%}}
#home .cm{width:min(21vh,174px);display:block;margin:0 auto 12px}
.micbox{position:absolute;left:3%;right:3%;bottom:2%;top:47%;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:.5cqw}
.micbox p{margin:0;font-size:clamp(12px,2.1cqw,28px);font-weight:600;color:#4a3a68;text-align:center;line-height:1.25}
.micbox.ok p{color:#1f7a3d}
.micbox .mb{--v:0;width:clamp(48px,10cqw,130px);height:clamp(48px,10cqw,130px);padding:0;border:0;border-radius:50%;background:none;min-height:0;display:block;box-shadow:0 0 0 calc(4px + var(--v)*26px) #e2574c40;transition:box-shadow .08s}
.micbox .mb svg{width:100%;height:100%;display:block}
.micbox:not(.on):not(.ok) .mb{animation:mbp 1.3s ease-in-out infinite}@keyframes mbp{50%{transform:scale(1.09)}}
.micbox .mt{display:flex;flex-direction:column;align-items:center;gap:.4cqw}.micbox .ms{width:clamp(90px,19cqw,250px);display:block}.micbox .ms[hidden]{display:none}.micbox:has(.ms:not([hidden])) .mb{width:clamp(34px,6.4cqw,84px);height:clamp(34px,6.4cqw,84px)}.micbox .mr{display:flex;gap:1.2cqw;justify-content:center;min-height:clamp(28px,4.4cqw,56px)}
.micbox .mr button{font-size:clamp(12px,1.9cqw,25px);padding:.35em .9em;min-height:0;border-radius:1em}
.micbox .mr button.pri{background:#1f8a45;color:#fff;border-color:#1f8a45}
"""
k=s.index('</style>'); s=s[:k]+css+s[k:]
s=s.replace('汤圆老师讲','草莓老师讲')
open(H+f'英语_Part{PART}单词.html','w',encoding='utf-8').write(s); print(PART,len(S)-1,'步',round(sum(r['d']+r['gap'] for r in S[1:])/60,1),'分（不算打卡）','剩旧名',s.count('汤圆'))
