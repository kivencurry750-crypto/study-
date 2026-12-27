# 放回《燕子》“会认字·易错拼音带读”，六张卡按录音对准
import re,json,os,shutil,subprocess,time
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; P='/Users/yulan/测试/三下预习/'; I=P+'新界面预览/index.html'; E=P+'三下预习课_双击有声音.html'; BK=P+'备份/2026-12-24_燕子放回易错拼音前/'
o=open(P+'备份/2026-12-24_燕子换新讲稿和录音前/index.html').read(); i0=o.index("  { c: '字词 · 易错拼音', f: 'happy'"); LINE=o[i0:o.index('\n',i0)]
t='在正式看课文之前，我们先来过一遍容易读错的生字拼音，跟我一起读：伶俐、翼尖、荡漾、纤细、飞倦、几痕。'; assert t in LINE
import sys; sys.path[:0]=[W+'nr',W]; os.chdir(W)
from hy import real,C
r0=subprocess.run(['nr/tr','gs/yc.mp3'],capture_output=True,text=True).stdout.split('\n')[2]; z,_=real(t,[(x.rsplit('@',1)[0],float(x.rsplit('@',1)[1])) for x in r0.split(' ') if '@' in x])
D={'t':[round(q/10) for c,q in zip(t,z) if not C.match(c)],'i':[[z[t.index(w)]-120,k] for k,w in enumerate(['伶俐','翼尖','荡漾','纤细','飞倦','几痕'])]}; print(D['i'])
def patch(s):
    a="  { c: '字词 · 易错拼音', f: 'wink'"; assert s.count(a)==1; s=s.replace(a,LINE+"\n  { f: 'wink'")
    m=re.search(r'(?m)^window\.YUXI_RDT = (\{.*\});$',s); R=json.loads(m[1]); R[t]=D
    return s[:m.start(1)]+json.dumps(R,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
st={f:os.stat(f).st_mtime_ns for f in(I,E)}; out={}
for f,n in((I,'i.html'),(E,'e.html')):
    out[f]=patch(open(f,newline='').read()); open(W+n,'w',newline='').write(out[f]); q=subprocess.run(['python3',W+'chk.py',W+n],capture_output=True,text=True).stdout; print(q.strip()); assert 'bad 0' in q
assert all(os.stat(f).st_mtime_ns==v for f,v in st.items()); os.makedirs(BK); [shutil.copy2(f,BK) for f in(I,E)]; shutil.copy(W+'p5live.py',BK)
for f in out: open(f+'.tmp','w',newline='').write(out[f]); os.replace(f+'.tmp',f)
print('ok',time.ctime())
