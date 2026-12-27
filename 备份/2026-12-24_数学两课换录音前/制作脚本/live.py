# 数学 61 句录音 + 新画面，写进两个主文件
import json,re,os,sys,shutil,base64,subprocess,time
P='/Users/yulan/测试/三下预习/';I=P+'新界面预览/index.html';E=P+'三下预习课_双击有声音.html';Y=P+'新界面预览/voice/sx.json'
VP=P+'备份/2026-12-24_平移新画面（等录音）/制作脚本/apply_video.py';BK=P+'备份/2026-12-24_数学两课换录音前/'
sys.argv=['x'];ns={};exec(open(VP).read(),ns)
from hy import C
G=json.load(open('new.json'));N=json.load(open('real.json'));SI={}
f=lambda h:next(t for t in N if t.startswith(h))
def at(t,w):
    n=[v for c,v in zip(t,N[t][0]) if not C.match(c)];return max(0,n[C.sub('',t).index(C.sub('',w))]-120)
for h,ws in [('这节课我们一起来小结一下。平移',[('平移是',0),('横着',1),('平移后',2),('接下来',-1)]),('所以题目问的',[('问车身',0),('问车轮',1)]),('这一课讲完了',[]),('三种题都讲完了',[])]:
    t=f(h);SI[t]=[[at(t,w),i] for w,i in ws]
RD={t:{'t':[round(v/10) for c,v in zip(t,n[0]) if not C.match(c)],**({'i':SI[t]} if t in SI else {})} for t,n in N.items()}
def page(s):
    for a,b in ns['E']+[('<div class="vz-card %s"><i>传送带'%c,'<div class="vz-card %s" data-l="箱子在传送带"><i>传送带'%c) for c in [CC]]:
        n=s.count(a);assert n==1,(n,a[:70]);s=s.replace(a,b)
    m=re.search(r'(?m)^window\.YUXI_RDT = (\{.*\});$',s);R=json.loads(m[1]);assert not set(R)&set(RD);R.update(RD)
    return s[:m.start(1)]+json.dumps(R,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
CC=re.search(r'vz-card ([a-z])"><i>传送带',open(I).read())[1]
st={x:os.stat(x).st_mtime_ns for x in(I,E,Y)}
i=page(open(I,encoding='utf8',newline='').read());e=page(open(E,encoding='utf8',newline='').read())
y0=json.load(open(Y));y=json.loads(json.dumps(y0));b=len(y['files']);y['files']+=G['names']
for t,x in G['ix'].items():y['ix'][t]=[b+x[0],*x[1:]]
def meta(m):
    d=json.loads(m[2]);assert d['sx']==y0;d['sx']=y;return m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+m[3]
e,n=re.subn(r'(?m)^(window\.YUXI_VOICE_META = )(\{.*\})(;?)$',meta,e);assert n==1
a='"voice/sx/sx1-l2-zephyr.mp3":"';assert e.count(a)==1
nb=','.join('"%s":"%s"'%(nm,base64.b64encode(open(f'g/pack{k}.mp3','rb').read()).decode()) for k,nm in enumerate(G['names']))
e=e.replace(a,nb+','+a)
for fn,tx in(('i.html',i),('e.html',e)):
    open(fn,'w',encoding='utf8',newline='').write(tx);o=subprocess.run(['python3','chk.py',os.path.abspath(fn)],capture_output=True,text=True).stdout;print(fn,o.strip());assert 'bad 0' in o
json.dump(y,open('sx.json','w'),ensure_ascii=False,separators=(',',':'))
if os.environ.get('GO')!='1': sys.exit('只试跑')
assert all(os.stat(x).st_mtime_ns==v for x,v in st.items()),'文件刚被别人改过'
os.makedirs(BK+'制作脚本');[shutil.copy2(x,BK) for x in(I,E,Y)]
[shutil.copy(x,BK+'制作脚本/') for x in('live.py','mk.py','tm.py','keys.py','hy.py','align.py','lv.py','vol.py','new.json','real.json')]
for k,nm in enumerate(G['names']):shutil.copy(f'g/pack{k}.mp3',P+'新界面预览/'+nm)
def put(x,t):
    open(x+'.tmp-sx','w',encoding='utf8',newline='').write(t);os.chmod(x+'.tmp-sx',os.stat(x).st_mode&0o777);assert os.stat(x).st_mtime_ns==st[x];os.replace(x+'.tmp-sx',x)
put(Y,open('sx.json').read());put(I,i);put(E,e);print('ok',time.ctime(),[os.path.getsize(x) for x in(I,E,Y)])
