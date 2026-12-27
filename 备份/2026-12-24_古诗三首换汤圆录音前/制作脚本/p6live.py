from p6 import *
t34=G['L']['g34']; i=t34.index('芦芽短'); NEW[t34][i:i+3]=[max(16800,x) for x in NEW[t34][i:i+3]]; print(NEW[t34][i:i+6])
I=P+'新界面预览/index.html';E=P+'三下预习课_双击有声音.html';Y=P+'新界面预览/voice/yw.json';BK=P+'备份/2026-12-24_古诗三首换汤圆录音前/'
st={f:os.stat(f).st_mtime_ns for f in(I,E,Y)}
i=patch(open(I,newline='').read()); e=patch(open(E,newline='').read()); y0=json.load(open(Y)); y=voice(y0); print(len(y0['ix']),len(y['ix']),len(y['files']))
def meta(m):
    d=json.loads(m[2]); assert d['yw']==y0; d['yw']=y; return m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+m[3]
e,n=re.subn(r'(?m)^(window\.YUXI_VOICE_META = )(\{.*\})(;?)$',meta,e); assert n==1
nb=['"%s":"%s"'%(nm,base64.b64encode(open(f'gs/pack{k}.mp3','rb').read()).decode()) for k,nm in enumerate(G['names'])]
c=[0]
def rp(m): c[0]+=1; return ','.join(nb)+',' if c[0]==1 else ''
e=re.sub(r'"voice/yw/l1-[^"]*\.mp3": ?"[^"]*",?',rp,e); print('内嵌替换',c[0]); assert c[0]==10
e=re.sub(r',(\s*\};?\s*(?:</script>|$))',r'\1',e,count=0) if re.search(r'",\s*\}',e) else e
for f,tx in(('i.html',i),('e.html',e)):
    open(W+f,'w',newline='').write(tx); o=subprocess.run(['python3',W+'chk.py',W+f],capture_output=True,text=True).stdout; print(f,o.strip()); assert 'bad 0' in o
assert not re.search(r'voice/yw/l1-\d',i) and not re.search(r'voice/yw/l1-\d',e),'还有旧文件名'
assert all(os.stat(f).st_mtime_ns==v for f,v in st.items()),'文件刚被别人改过'
os.makedirs(BK+'制作脚本'); [shutil.copy2(f,BK) for f in(I,E,Y)]
[shutil.copy(W+f,BK+'制作脚本/') for f in('p6.py','p6live.py','p4.py','nr/hy.py','nr/real.json','gs/mk.py','gs/new.json','gs/tr2.json')]
for k,nm in enumerate(G['names']): shutil.copy(f'gs/pack{k}.mp3',P+'新界面预览/'+nm)
def put(f,t): open(f+'.tmp','w',newline='').write(t); os.replace(f+'.tmp',f)
put(Y,json.dumps(y,ensure_ascii=False,separators=(',',':'))); put(I,i); put(E,e); print('ok',time.ctime(),[os.path.getsize(f) for f in(I,E,Y)])
