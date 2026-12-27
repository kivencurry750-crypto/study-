# 最后核对：每个会亮的时间点切 1.5 秒听写，看念的是不是亮的那个
import json,re,sys,os,subprocess,wave
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; os.chdir(W); s=open('sb3/index.html').read(); X=json.load(open('nr/all.json')); idx={t:i for i,(k,t,d,a) in enumerate(X)}
R=json.loads(re.search(r'(?m)^window\.YUXI_RDT = (\{.*\});$',s)[1]); J=[]
for t,v in R.items():
    for ms,g in v.get('i',[]): J.append((t,ms,g))
for k in('yw1-l1','yw1-l2'):
    a=s.index("\n'%s': [\n"%k)
    for l in s[a:s.index("\n],",a)].split('\n'):
        m=re.search(r'cue"?: (\[\[.*\]\])',l)
        if m:
            t=next((t for t in sorted(idx,key=len,reverse=True) if t in l),None)
            for ms,g in json.loads(m[1]): J.append((t,ms,' '.join(g)))
os.makedirs('nr/f',exist_ok=True); [os.remove('nr/f/'+f) for f in os.listdir('nr/f')]
last=None
for j,(t,ms,g) in enumerate(J):
    if t!=last: subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f'nr/all/{idx[t]:03}.mp3','nr/v.wav'],check=True); last=t
    w=wave.open('nr/v.wav'); w.setpos(min(w.getnframes()-1,int(ms*24))); b=w.readframes(int(1.7*24000)); z=wave.open(f'nr/f/{j:03}.wav','wb'); z.setnchannels(1);z.setsampwidth(2);z.setframerate(24000);z.writeframes(b'\0'*24000+b+b'\0'*24000);z.close()
out=subprocess.run(['nr/tr']+sorted('nr/f/'+f for f in os.listdir('nr/f')),capture_output=True,text=True).stdout; T={int(b[:3]):b.split('\n')[1] for b in out.split('## ')[1:]}
last=None
for j,(t,ms,g) in enumerate(J):
    if t!=last: print('#',t[:12]); last=t
    print('  %.1f'%(ms/1000),g,'|',T.get(j,'')[:12])
