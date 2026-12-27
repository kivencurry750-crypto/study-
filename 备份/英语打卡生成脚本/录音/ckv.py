# 英语第 1 课每日打卡录音：把 d 系列和 英语新录 里能沿用的句子拼成一个包，写进预览版和离线版。GO=1 才真写
import json,re,os,sys,shutil,base64,subprocess,time,hashlib,vol
P='/Users/yulan/测试/三下预习/';I=P+'新界面预览/index.html';E=P+'三下预习课_双击有声音.html';Y=P+'新界面预览/voice/en.json'
BK=P+'备份/%s/'%(sys.argv[1] if len(sys.argv)>1 else '2026-12-23_打卡换新录音前')
Z='\u200d'
def rd(d,p,f='录音清单.txt'): return {m[1]:(m[2],m[3]) for m in re.finditer(r'^(%s\d{2,3})［(.*?)］(?:（改词）)?：(.*)$'%p,open(P+d+'/'+f,encoding='utf8').read(),re.M)}
D=rd('英语打卡新录','d');D.update(rd('英语打卡新录','d','录音清单-第2批.txt'));G=rd('英语新录','e')
use=[('英语新录',g,*G[g]) for g in 'e03 e05 e06 e08 e13 e04 e07 e16 e20 e24 e29 e31 e40 e47 e48 e66 e76 e80'.split()]+[('英语打卡新录',g,*D[g]) for g in D if os.path.exists(P+f'英语打卡新录/{g}.mp3')]
def strip(b): return b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):] if b[:3]==b'ID3' else b
def audio(p):
    b=strip(open(p,'rb').read()); assert b[2]==0x84; b=b[192:]; n=vol.fs(b); b=b[:len(b)//n*n]; l,pk,_=vol.lev(b); k=round((-15-l)/1.5)
    while k>0 and pk+k*1.5>-.8: k-=1
    if k: b=vol.gain(b,k)
    return b,(l,*vol.lev(b)[:2])
def key(r,t):
    if re.search('[一-鿿]',t): return t+'\u200c'  # 中文提示句，如 d167
    if r=='汤圆': return (t.lower() if re.fullmatch(r"(the )?[A-Za-z']+\.",t,re.I) else t)+Z
    return ('张鹏：' if r=='张鹏' else '')+t+(Z if r=='张鹏' else Z+Z)
pack=b'';ix={}
for d,g,r,t in use:
    b,lv=audio(P+f'{d}/{g}.mp3');k=key(r,t);assert k not in ix,(g,k);ix[k]=[len(pack),len(b),len(b)//vol.fs(b)*24];pack+=b;print(g,r,t,lv)
nm='voice/en/en1-ck-%s-gemini.mp3'%hashlib.md5(pack).hexdigest()[:6];open('g/ck.mp3','wb').write(pack);print(nm,len(pack),len(ix))
st={x:os.stat(x).st_mtime_ns for x in(I,E,Y)}
e=open((os.environ['OUT']+'/三下预习课_双击有声音.html') if os.environ.get('OUT') else E,encoding='utf8',newline='').read();y0=json.load(open(Y));y=json.loads(json.dumps(y0));F=y['files'];old=[k for k,f in enumerate(F) if '/en1-ck-' in f]
for t in [t for t in y['ix'] if t.endswith(Z) or t in ix]: del y['ix'][t]
if old: j=old[0];on=F[j];F[j]=nm
else: j=len(F);on=None;F.append(nm)
for t,x in ix.items(): y['ix'][t]=[j,*x]
for t,v in y0['ix'].items(): assert t.endswith(Z) or t in ix or y['ix'][t]==v
def meta(m):
    d=json.loads(m[2]);assert d['en']==y0,'离线版清单和预览版不同';d['en']=y;return m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+m[3]
e,n=re.subn(r'(?m)^(window\.YUXI_VOICE_META = )(\{.*\})(;?)$',meta,e);assert n==1
b64='"%s":"%s"'%(nm,base64.b64encode(pack).decode())
if on: e,n=re.subn('"%s": ?"[^"]*"'%re.escape(on),lambda m:b64,e)
else: last=y0['files'][-1];e,n=re.subn('"%s": ?"[^"]*"'%re.escape(last),lambda m:m[0]+','+b64,e)
assert n==1,n
if os.environ.get('OUT'):  # 只写到副本
    o=os.environ['OUT'];open(o+'/三下预习课_双击有声音.html','w',encoding='utf8',newline='').write(e);os.makedirs(o+'/voice',exist_ok=True);json.dump(y,open(o+'/en.json','w'),ensure_ascii=False,separators=(',',':'))
if os.environ.get('GO')!='1': print('只试跑');sys.exit()
assert all(os.stat(x).st_mtime_ns==v for x,v in st.items()),'文件刚被别人改过'
os.makedirs(BK+'制作脚本');[shutil.copy2(x,BK) for x in(I,E,Y)];[shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)),x),BK+'制作脚本/') for x in('ckv.py','vol.py')]
if on: shutil.copy2(P+'新界面预览/'+on,BK)
open(P+'新界面预览/'+nm,'wb').write(pack)
def put(x,t):
    open(x+'.tmp-ck','w',encoding='utf8',newline='').write(t);os.chmod(x+'.tmp-ck',os.stat(x).st_mode&0o777);assert os.stat(x).st_mtime_ns==st[x];os.replace(x+'.tmp-ck',x)
put(Y,json.dumps(y,ensure_ascii=False,separators=(',',':')));put(E,e);print('ok',time.ctime())
