# 张鹏 7 句换成新男声：重拼 en1-p4-1，改 e03 高亮
import json,re,os,sys,shutil,base64,subprocess,time,hashlib
import vol
P='/Users/yulan/测试/三下预习/';I=P+'新界面预览/index.html';E=P+'三下预习课_双击有声音.html';Y=P+'新界面预览/voice/en.json'
BK=P+'备份/2026-12-24_英语第1课课文讲解张鹏换新男声前/'
OLD='voice/en/en1-p4-1-1bb5c1-gemini.mp3'; Z='\u200b'
T={'e03':"张鹏：Hi! I'm Zhang Peng. What's your name?",'e05':'张鹏：Me too!','e06':'张鹏：Where are you from?','e08':"张鹏：I'm from Shandong, China.",'e10':"张鹏：Hi! I'm Zhang Peng.",'e13':"张鹏：What's your name?",'e27':'张鹏：Where?'}
def strip(b):
    if b[:3]==b'ID3': b=b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):]
    return b
N={}
for g,t in T.items():
    b=strip(open(f'v2/{g}.mp3','rb').read()); assert b[2]==0x84; b=b[192:]; assert len(b)%144==0
    l,pk,_=vol.lev(b);k=round((-15-l)/1.5)
    while k>0 and pk+k*1.5>-.5: k-=1
    if k: b=vol.gain(b,k)
    N[t+Z]=b; print(g,l,'→',vol.lev(b)[:2])
st={x:os.stat(x).st_mtime_ns for x in(I,E,Y)}
y0=json.load(open(Y));y=json.loads(json.dumps(y0));fi=y['files'].index(OLD);src=open(P+'新界面预览/'+OLD,'rb').read()
pack=b'';ks=sorted((t for t,v in y['ix'].items() if v[0]==fi),key=lambda t:y['ix'][t][1]);assert len(ks)==40 and all(t in ks for t in N)
for t in ks:
    _,a,n,ms=y0['ix'][t];b=N.get(t) or src[a:a+n];y['ix'][t]=[fi,len(pack),len(b),len(b)//144*24];pack+=b
nm='voice/en/en1-p4-1-%s-gemini.mp3'%hashlib.md5(pack).hexdigest()[:6];y['files'][fi]=nm
def page(s):
    a='fl: [[[0, [0]], [2230, [1]]]]';assert s.count(a)==1;return s.replace(a,'fl: [[[0, [0]], [2080, [1]]]]')
i=page(open(I,encoding='utf8',newline='').read());e=page(open(E,encoding='utf8',newline='').read())
def meta(m):
    d=json.loads(m[2]);assert d['en']==y0;d['en']=y;return m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+m[3]
e,n=re.subn(r'(?m)^(window\.YUXI_VOICE_META = )(\{.*\})(;?)$',meta,e);assert n==1
e,n=re.subn('"%s": ?"[^"]*"'%re.escape(OLD),lambda m:'"%s":"%s"'%(nm,base64.b64encode(pack).decode()),e);assert n==1 and OLD not in e and OLD not in i
for fn,tx in(('i.html',i),('e.html',e)):
    open(fn,'w',encoding='utf8',newline='').write(tx);o=subprocess.run(['python3','chk.py',os.path.abspath(fn)],capture_output=True,text=True).stdout;print(fn,o.strip());assert 'bad 0' in o
if os.environ.get('GO')!='1': sys.exit('只试跑')
assert all(os.stat(x).st_mtime_ns==v for x,v in st.items()),'文件刚被别人改过'
os.makedirs(BK);[shutil.copy2(x,BK) for x in(I,E,Y,P+'新界面预览/'+OLD,'live2.py')]
open(P+'新界面预览/'+nm,'wb').write(pack)
def put(x,t):
    open(x+'.tmp-en','w',encoding='utf8',newline='').write(t);os.chmod(x+'.tmp-en',os.stat(x).st_mode&0o777);assert os.stat(x).st_mtime_ns==st[x];os.replace(x+'.tmp-en',x)
put(Y,json.dumps(y,ensure_ascii=False,separators=(',',':')));put(I,i);put(E,e);print('ok',time.ctime(),nm)
