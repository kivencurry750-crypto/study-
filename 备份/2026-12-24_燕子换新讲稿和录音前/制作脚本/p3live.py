# kevin 01:20Z/01:25Z 按新讲稿自己录好 14 句，换进《燕子》视频和课后第 2、3 题；先备份，可退回
from p3 import *
import shutil,subprocess,base64,time
I=B+'index.html';E=P+'三下预习课_双击有声音.html';Y=B+'voice/yw.json';BK=P+'备份/2026-12-24_燕子换新讲稿和录音前/'
st={f:os.stat(f).st_mtime_ns for f in(I,E,Y)}
i=patch(open(I,newline='').read()); e=patch(open(E,newline='').read()); y0=json.load(open(Y)); y=voice(json.loads(json.dumps(y0)))
def meta(m):
    d=json.loads(m[2]); assert d['yw']==y0; d['yw']=y; return m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+m[3]
e,n=re.subn(r'(?m)^(window\.YUXI_VOICE_META = )(\{.*\})(;?)$',meta,e); assert n==1
nb='"%s":"%s"'%(N['name'],base64.b64encode(open('nr/new.mp3','rb').read()).decode())
e,n=re.subn(r'"voice/yw/yw1-l2-ex-747298\.mp3": ?"[^"]*"',lambda m:nb,e); assert n==1,n
for f,t in(('i.html',i),('e.html',e)):
    open(W+f,'w',newline='').write(t); o=subprocess.run(['python3',W+'chk.py',W+f],capture_output=True,text=True).stdout; print(f,o.strip()); assert 'bad 0' in o
assert all(os.stat(f).st_mtime_ns==v for f,v in st.items()),'文件刚被别人改过'
os.makedirs(BK+'制作脚本'); [shutil.copy2(f,BK) for f in(I,E,Y,P+'燕子-视频新讲稿.md')]
[shutil.copy(W+f,BK+'制作脚本/') for f in('p3.py','p3live.py','nr/mk.py','nr/al.py','nr/tr.swift','nr/new.json','nr/t.json')]
shutil.copy('nr/new.mp3',B+N['name'])
def put(f,t): open(f+'.tmp','w',newline='').write(t); os.replace(f+'.tmp',f)
put(Y,json.dumps(y,ensure_ascii=False,separators=(',',':'))); put(I,i); put(E,e); print('ok',time.ctime(),[os.path.getsize(f) for f in(I,E,Y)])
