import json,os,re,sys,shutil,base64,time,subprocess
from apply import patch,W
P='/Users/yulan/测试/三下预习/'; I=P+'新界面预览/index.html'; E=P+'三下预习课_双击有声音.html'; Y=P+'新界面预览/voice/yw.json'; BK=P+'备份/2026-12-23_古诗三首视频精简前/'
N=json.load(open(W+'rec/new.json')); mp=W+'rec/'+os.path.basename(N['name'])
st={f:os.stat(f).st_mtime_ns for f in(I,E,Y)}
i=open(I,newline='').read(); e=open(E,newline='').read(); ytxt=open(Y).read(); y=json.loads(ytxt)
assert N['name'] not in y['files'] and 'yw-follow-js' not in i+e
def add(m): m['files'].append(N['name']); m['ix'].update({t:[len(m['files'])-1,*x] for t,x in N['ix'].items()}); return m
i2=patch(i); e2=patch(e); y2=add(y)
def meta(m0):
    d=json.loads(m0[2]); assert d['yw']['files']==json.loads(ytxt)['files']; add(d['yw']); return m0[1]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+m0[3]
e2,n=re.subn(r'(?m)^(window\.YUXI_VOICE_META = )(\{.*\})(;?)$',meta,e2); assert n==1
k='window.YUXI_VOICE_FILES = {'; assert e2.count(k)==1
e2=e2.replace(k,k+json.dumps(N['name'])+':"'+base64.b64encode(open(mp,'rb').read()).decode()+'",')
for n_,t in(('i.html',i2),('e.html',e2)):
    open(W+n_,'w',newline='').write(t); o=subprocess.run(['python3',W+'chk.py',W+n_],capture_output=True,text=True).stdout; print(n_,o.strip()); assert 'bad 0' in o
if 'go' not in sys.argv: sys.exit('仅试跑')
assert all(os.stat(f).st_mtime_ns==v for f,v in st.items()),'文件刚被别人改过，重来'
os.makedirs(BK); [shutil.copy2(f,BK) for f in(I,E,Y)]
shutil.copy(mp,P+'新界面预览/'+N['name'])
def put(f,t): open(f+'.tmp','w',newline='').write(t); os.replace(f+'.tmp',f)
put(Y,json.dumps(y2,ensure_ascii=False,separators=(',',':'))); put(I,i2); put(E,e2); print('已写入',time.ctime())
