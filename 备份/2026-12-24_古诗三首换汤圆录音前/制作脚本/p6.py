# 《古诗三首》换成 kevin 录的 zephyr 94 句，亮的时间按新录音
import io,contextlib,re,json,base64,os,sys,shutil,subprocess,time
with contextlib.redirect_stdout(io.StringIO()): from p4 import N as OLDN
import hy
from hy import real,C
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; P='/Users/yulan/测试/三下预习/'; os.chdir(W)
G=json.load(open('gs/new.json')); T=json.load(open('gs/tr2.json')); L=G['L']; K={t:g for g,t in L.items()}
import align; Y2={'files':[W+f'gs/pack{i}.mp3' for i in range(len(G['names']))],'ix':G['ix']}; hy.y=Y2
NEW={}
for t,g in K.items():
    NEW[t],cov=real(t,T[g][1])
    o,_,_=align.times(Y2,t); ps=[i for i in range(len(t)) if (i==0 or C.match(t[i-1])) and not C.match(t[i])]
    d=[(t[i:i+5],round(o[i]/1000,1),round(NEW[t][i]/1000,1)) for i in ps if abs(o[i]-NEW[t][i])>500]
    if cov<.85: print('覆盖低',g,cov)
    if __name__=='__main__' and d: print(g,d[:8])
LOG=[]
def patch(s):
    LOG.clear(); a=s.index("\n'yw1-l1': [\n"); e=s.index("\n],",a); ls=s[a:e].split('\n'); n=0
    for i,l in enumerate(ls):
        m=re.search(r'"cue": (\[\[.*\]\])\}',l)
        if not m: continue
        t=(re.search(r'"sp": "((?:[^"])*)"',l) or re.search(r'"s": "((?:[^"])*)"',l))[1]; cu=json.loads(m[1]); o=OLDN[t]; z=NEW[t]
        for x in cu:
            q,off=min(((q,f) for q in range(len(t)) if not C.match(t[q]) for f in(0,120)),key=lambda k:(abs(max(0,o[k[0]]-k[1])-x[0]),k[1],k[0])); er=abs(max(0,o[q]-off)-x[0]); assert er<130,(t[:9],x,er)
            LOG.append((t,x[1],t[q:q+6],max(0,z[q]-100))); x[0]=max(0,z[q]-100)
        for u,w in zip(cu,cu[1:]): assert u[0]<=w[0],(t[:9],cu)
        ls[i]=l[:m.start(1)]+json.dumps(cu,ensure_ascii=False)+l[m.end(1):]; n+=1
    print('改了',n,'页'); return s[:a]+'\n'.join(ls)+s[e:]
def voice(d):
    n=len(G['names']); keep=[f for f in d['files'] if '/l1-' not in f]; F=G['names']+keep; ix={}
    for t,x in d['ix'].items():
        f=d['files'][x[0]]
        if f in keep: ix[t]=[F.index(f),*x[1:]]
    for t,x in G['ix'].items(): ix[t]=x
    return {**d,'files':F,'ix':ix}
if __name__=='__main__':
    s=patch(open(P+'新界面预览/index.html',newline='').read())
    import wave
    os.makedirs('gs/f',exist_ok=True); [os.remove('gs/f/'+f) for f in os.listdir('gs/f')]; last=None
    for j,(t,g,w,ms) in enumerate(LOG):
        if t!=last: subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f'gs/o-{K[t]}.mp3','gs/v.wav'],check=True); last=t
        w0=wave.open('gs/v.wav'); w0.setpos(min(w0.getnframes()-1,int(ms*24))); b=w0.readframes(int(1.7*24000)); z=wave.open(f'gs/f/{j:03}.wav','wb'); z.setnchannels(1);z.setsampwidth(2);z.setframerate(24000);z.writeframes(b'\0'*24000+b+b'\0'*24000);z.close()
    o=subprocess.run(['nr/tr']+sorted('gs/f/'+f for f in os.listdir('gs/f')),capture_output=True,text=True).stdout; R={int(b[:3]):b.split('\n')[1] for b in o.split('## ')[1:]}; last=None
    for j,(t,g,w,ms) in enumerate(LOG):
        if t!=last: print('#',K[t]); last=t
        print('  %.1f'%(ms/1000),' '.join(g),w,'|',R.get(j,'')[:10])
