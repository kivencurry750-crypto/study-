# 单词视频：读两遍单词，画面不变，话筒亮起来自动听，出星星。中文只显示不读。python3 -B 做页面/单词教读打卡.py A B   写 ../英语_PartA单词.html、_PartB单词.html
# 24 个词照课本第 80～81 页单词表。底稿 做页面/单词底稿_PartX.html（旧的拼读版）；画面、话筒、星星在 单词打卡.js
# Let's spell（课本第 18 页五个例词）：同一个脚本，参数写 拼读，写 ../英语_PartA拼读.html；图取自 做页面/拼读底稿_旧.html
import sys,os,re,json,array,math,base64,hashlib,subprocess,tempfile,wave
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';P=H+'../../人物形象/';sys.path[:0]=[P,H+'../../第一单元/英语/做页面']
import 口型,音频 as au
from concurrent.futures import ThreadPoolExecutor
PART=sys.argv[1]; SP=PART=='拼读'; OUT='整词_打卡/'; os.makedirs(H+OUT,exist_ok=True)
if len(sys.argv)>2:
    for q in sys.argv[1:]: subprocess.run([sys.executable,'-B',__file__,q],check=True)
    sys.exit()
s=open(H+('做页面/拼读底稿_旧.html' if SP else f'做页面/单词底稿_Part{PART}.html'),encoding='utf-8').read(); JS=json.JSONDecoder()
if SP: import 拼读图,拼读五步; s=拼读图.put(s,H)
def grab(k): i=s.index(k)+len(k); o,n=JS.raw_decode(s[i:]); return i,n,o
_,_,D0=grab('const D='); _,_,W=grab('const WORDS=')
if SP: W=拼读图.WORDS
def rms(a): return math.sqrt(sum(v*v for v in a)/max(1,len(a)))
def load(f):
    t=tempfile.mktemp('.wav'); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f,t],check=True); w=wave.open(t); a=array.array('h',w.readframes(w.getnframes())); os.remove(t); return a
def word(w,src,out=None):   # 剪掉前后空白，调到一样响；不拉长、不变声
    a=load(src); n=240; e=[rms(a[i:i+n]) for i in range(0,len(a)-n,n)]; m=max(e); on=[i for i,v in enumerate(e) if v>m*.004]; a=a[max(0,on[0]-12)*n:(on[-1]+10)*n]
    e=[v for v in (rms(a[i:i+n]) for i in range(0,len(a)-n,n)) if v>m*.1]; g=min(32768*10**(-16/20)/math.sqrt(sum(v*v for v in e)/len(e)),30000/max(abs(v) for v in a)); a=array.array('h',(int(v*g) for v in a))
    z=array.array('h',[0]*1920); o=wave.open(H+OUT+(out or w)+'.wav','w'); o.setparams((1,2,24000,0,'NONE','')); o.writeframes((z+a+z).tobytes()); o.close(); return [.08,round(.08+len(a)/24000,2)],round(.16+len(a)/24000,2)
ver=lambda f:f+'?v=%d'%os.path.getmtime(H+f)
def new(f,t,file,gap=.4,**k):
    r=dict(s=t,j=0,f=f,gap=gap,id='',board=t,**k)
    if os.path.exists(H+file): r['d'],r['lip'],r['times']=au.info(H+file,t); r['file']=ver(file)
    else: r.update(d=round(1+len(t)*.23,2),lip='',times=[round(.2+i*.23,2) for i in range(len(t))],file=None,wait_rec=1); print('缺录音',file)
    return r
T=dict(re.findall(r'^(\w+)：(.+)$',''.join(open(H+f'录音清单_{x}.txt',encoding='utf-8').read() for x in ('单词打卡','单词中文')),re.M)); DIR=lambda i:'录音_单词打卡' if i in ('w01','w02','w03','w04','w05') else '录音_单词中文'
N=lambda i,f,**k:new(f,T[i],f'{DIR(i)}/{i}.mp3',**k)
# 拼读标注：只显示不读。整词音标照课本第 80～81 页单词表
FIX={'gift':([['g','g'],['ift','ɪft']],'gɪft'),'body':(None,'ˈbɒdi'),'picture':([['pic','pɪk'],['ture','tʃə(r)']],'ˈpɪktʃə(r)'),'her':([['h','h'],['er','ɜː(r)']],'hɜː(r)'),'or':([['or','ɔː(r)']],'ɔː(r)')}
US=dict(re.findall(r'^(\w+)：\w+   /(.+)/$',open(H+'录音清单_美式单词.txt',encoding='utf-8').read(),re.M)); USOK=os.path.exists(H+'录音_美式单词/完成.txt'); USPICK={'he':2,'long':2}   # 美式：默认用第 1 遍，USPICK 里写 词:2 就用第 2 遍
for w in W:
    c,i=FIX.get(w['w'],(None,None)); w['sp']=c or [x[:2] for x in w['chunks']]; w['py']=i or ''.join(x[1] for x in w['sp']); w['pyus']=US.get(w['w']); assert ''.join(x[0] for x in w['sp'])==w['w']
wait={}
if SP: x,ch,wait=拼读五步.steps(new,D0,H); S=[None]+x; ch.append([len(S),'跟读'])
else: S=[None,N('w01' if PART=='A' else 'w06',dict(k='cards'),pop=1)]; ch=[[1,'开始']]
mic={}
for i,w in enumerate(W):
    k=w['w']; w['cn']=w['cn'] if SP else T[k].rstrip('。'); SP or ch.append([len(S),k])
    src=f'录音_标准单词/{k}_{2 if k in ("fat","sing","he","song","all","leg","me") else 1}.mp3'   # 29 个词统一重录的标准英音
    if not os.path.exists(H+src): src=w.get('src') or next((f for f in (f'录音_单词打卡/{k}.mp3',f'录音_单词中文/{k}_en.mp3') if os.path.exists(H+f)),None) or next(r for r in D0[1:] if r['f'].get('w')==i and r['f']['k']=='word' and r['s']==k+'.')['file'].split('?')[0]
    on,d=word(k,H+src); f=OUT+k+'.wav'; w['snd']=ver(f)
    rec=lambda f,on,d:dict(d=d,lip='0'+'5'*int((on[1]-on[0])/.08)+'0',times=[on[0]]*len(k),file=ver(f),on=on); us=None
    if USOK:
        o2,d2=word(k,H+f'录音_美式单词/{k}_{USPICK.get(k,1)}.mp3',k+'_us'); us=rec(OUT+k+'_us.wav',o2,d2); w['sndus']=us['file']
    for g in (.8,.15): S.append(dict(s=k,j=0,f=dict(k='rd',w=i),gap=g,id='',board=k,d=d,lip='0'+'5'*int((on[1]-on[0])/.08)+'0',times=[on[0]]*len(k),file=ver(f),on=on,**(dict(us=us) if us else {})))
    mic[len(S)-1]=i
last=len(S)-1; ch.append([len(S),'全部打卡']); S.append(new(dict(k='fin'),'真棒！','录音_单词打卡/w05_短.wav',gap=2.5) if SP else N('w05' if PART=='A' else 'w07',dict(k='fin'),gap=1.6))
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
L=grab('const lesson=')[2]; L.update(key='en2a-p3' if SP else 'en2'+PART.lower()+'-w3',end=len(S)-1,ch=ch,gaps={n:x['gap'] for n,x in enumerate(S) if x},wait=wait,mic=mic,last=last)
put('const D=',S); put('const lesson=',L); put('const WORDS=',W)
SC=open(H+'../../../备份/英语打卡生成脚本/环球旅行/点词和打分.js',encoding='utf-8').read(); SC=SC[SC.index('const expand ='):]
js=open(H+'做页面/单词打卡.js',encoding='utf-8').read(); import base64; js=js.replace('@PADSND@',base64.b64encode(open(H+OUT+'_垫.wav','rb').read()).decode()); a,b=js.split('// 话筒：只识别，不录成文件'); a+=拼读五步.JS if SP else ''; i=s.index('const lesson='); s=s[:i]+a+s[i:]
i=s.index('function start(n=1,reset=false){'); s=s[:i]+'const scoreEn=(()=>{'+SC+'\nreturn scoreEn})();\n// 话筒：只识别，不录成文件'+b+s[i:]
rep("   if(lesson.q[n])ask(n);","   if(lesson.mic[n]!==undefined)micAsk(n);\n   else if(lesson.q[n])ask(n);")
rep("enter('video');shot=n;","enter('video');shot=n;showPrev(n);")
rep(" resetHold();++token;"," resetHold();MK.kill();++token;")
rep("if(reset){memo.marks={};","if(reset){memo.marks={};memo.mic={};")
rep('return svg(K[r.f.k](r.f,r,t,scene(n,t)),n)}',"return svg(K[r.f.k](r.f,r,t,scene(n,t)),n)}")
# 换草莓
pic=lambda n:'data:image/png;base64,'+base64.b64encode(open(P+f'Q版零件/{n}.png','rb').read()).decode()
svg=lambda box:f'<svg viewBox="{box}" class="cm" aria-label="草莓老师"><g transform="translate(876 0) scale(-1 1)"><image href="{pic("身体")}" width="876" height="710"/>'+''.join(f'<image class="tm{n}" href="{pic("嘴%d"%n)}" x="377" y="339" width="130" height="95" opacity="0"/>' for n in (1,2,3))+f'<image class="tb" href="{pic("眨眼")}" x="330" y="255" width="230" height="90" opacity="0"/></g></svg>'
for k,box in (('vty','245 60 480 645'),('vcty','238 60 372 415')):
    a=s.index(f'<div class="{k}"><svg'); a=s.index('<svg',a); b=s.index('</svg>',a)+6; assert s[a:b].count('<svg')==1; s=s[:a]+svg(box)+s[b:]
def straw():
    global s
    rep("teacher=$('.vty .ty')","teacher=$('.vty .cm')")
    a=s.index(" teacher.setAttribute('data-m',j||!amp"); b=s.index("\n",s.index("teacher.querySelector('.wave').style.transform=",a))
    s=s[:a]+""" const mm=!speaking||j?0:D[n].m?+D[n].m[Math.floor((t+.03)*25)]||0:amp?[1,2,1,3][Math.floor(t*7)%4]:0,now=performance.now()/1000;
 for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',k===mm?1:0);
 teacher.querySelector('.tb').setAttribute('opacity',now%3.9<.14?1:0);
 teacher.style.transform='translateY('+(Math.sin(now*1.6)*.6)+'%) rotate('+(speaking?Math.sin(now*2)*.7:0)+'deg)';"""+s[b:]
    s=s.replace("teacher.setAttribute('data-m','rest');","for(const k of [1,2,3])teacher.querySelector('.tm'+k).setAttribute('opacity',0);")
if "teacher=$('.vty .ty')" in s: straw()
css="""
.vty{width:21%;left:0;bottom:13.6%}.vty .cm{transform-origin:50% 100%}
@media(max-width:600px) and (orientation:portrait){.vty{width:17%;left:1%}}
#home .cm{width:min(21vh,174px);display:block;margin:0 auto 12px}
.wprev{position:absolute;left:22.6%;top:39%;width:5.4%;aspect-ratio:1;min-width:40px;padding:0;border:0;border-radius:50%;background:#efe7fb;color:#7440c4;display:grid;place-items:center;cursor:pointer;z-index:4}.wprev[hidden]{display:none}.wprev svg{width:58%}
.wauto{position:absolute;right:2.5%;top:3%;z-index:5;display:flex;align-items:center;gap:8px;padding:7px 14px 7px 8px;border:0;border-radius:99px;background:#e9e5ef;color:#6b645c;font-size:clamp(13px,1.7vw,20px);cursor:pointer}.wauto[hidden]{display:none}.wauto i{width:2.3em;height:1.3em;border-radius:99px;background:#b9b2c4;position:relative}.wauto i:after{content:'';position:absolute;left:.13em;top:.13em;width:1.04em;height:1.04em;border-radius:50%;background:#fff;transition:left .2s}.wauto[aria-checked=true]{background:#dff3e6;color:#1f6b3d}.wauto[aria-checked=true] i{background:#1f8a45}.wauto[aria-checked=true] i:after{left:1.13em}
.wacc{position:absolute;right:2.5%;top:12.5%;z-index:5;display:flex;border-radius:99px;background:#e9e5ef;padding:3px;font-size:clamp(13px,1.7vw,20px)}.wacc[hidden]{display:none}.wacc button{border:0;border-radius:99px;background:none;color:#6b645c;padding:5px 12px;font:inherit;font-weight:700;cursor:pointer}.wacc button[aria-pressed=true]{background:#7440c4;color:#fff}
.mk .on{cursor:pointer}.mk .live{animation:mbp 1s ease-in-out infinite}@keyframes mbp{50%{opacity:.75}}
"""
k=s.index('</style>'); s=s[:k]+css+s[k:]
s=s.replace('汤圆老师讲','草莓老师讲')
if SP: rep("$('#vmin').textContent='约 '+Math.round(total/60)+' 分钟'","$('#vmin').textContent='约 '+Math.max(1,Math.round(total/60))+' 分钟'",2)
open(H+('英语_PartA拼读.html' if SP else f'英语_Part{PART}单词.html'),'w',encoding='utf-8').write(s); print(PART,len(S)-1,'步',round(sum(r['d']+r['gap'] for r in S[1:])/60,1),'分（不算打卡）','剩旧名',s.count('汤圆'))
