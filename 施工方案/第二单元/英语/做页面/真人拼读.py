# 把《PartA单词》里拼读的声音换成真人。python3 -B 做页面/真人拼读.py body …  生成A.py 重跑后要再跑一次
# 单音：参考发音_单音/（老师原声）；整词：整词_维基/（Back ache，CC BY-SA 4.0）。只剪、只调音量，不拉长。生成的声音只留本机（参考发音_拼读/ 不上传）
import json,math,array,wave,subprocess,sys,os,tempfile
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=H+'/参考发音_拼读/';SR=24000
# 整词里每一块从第几秒到第几秒
CUT={'body':[('bo',.14,.315),('dy',.315,.62)]}
def load(f):
    t=tempfile.mktemp('.wav');subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f,t],check=True);w=wave.open(t);a=array.array('h',w.readframes(w.getnframes()));os.remove(t);return a
def trim(a,db=-46):
    n=240;L=[i for i in range(0,len(a)-n,n) if 20*math.log10(max(1,math.sqrt(sum(v*v for v in a[i:i+n])/n))/32768)>db];return a[max(0,L[0]-n):L[-1]+2*n]
def norm(a,db=-16):
    n=240;P=[sum(v*v for v in a[i:i+n])/n for i in range(0,len(a)-n,n)];P=[p for p in P if p>(.1*max(P))];g=32768*10**(db/20)/math.sqrt(sum(P)/len(P));g=min(g,30000/max(abs(v) for v in a));b=array.array('h',(int(v*g) for v in a));m=144
    for i in range(min(m,len(b)//2)): b[i]=b[i]*i//m;b[-1-i]=b[-1-i]*i//m
    return b
def save(name,a):
    a=array.array('h',[0]*1200)+a+array.array('h',[0]*1200);w=wave.open(O+name+'.wav','w');w.setparams((1,2,SR,0,'NONE',''));w.writeframes(a.tobytes());w.close();return round(len(a)/SR,2)
gap=lambda s:array.array('h',[0]*int(SR*s))
f=H+'/英语_PartA单词.html';s=open(f,encoding='utf-8').read();i=s.index('const D=')+8;D,e=json.JSONDecoder().raw_decode(s[i:])
import time;V='?v=%d'%time.time()
def put(r,name,d,times): r.update(file='参考发音_拼读/'+name+'.wav'+V,d=d,lip='0'*(int(d*12.5)+1),times=times,real=1)
for wd in sys.argv[1:]:
    w=next(r['f']['w'] for r in D if r and r['f'].get('k')=='word' and r['s']==wd+'.')
    full=norm(trim(load(f'{H}/整词_维基/{wd}.wav')));dw=save('整词_'+wd,full);raw=load(f'{H}/整词_维基/{wd}.wav')
    for n,r in enumerate(D):
        if not r: continue
        q=r['f']
        if r['s']==wd+'.': put(r,'整词_'+wd,dw,[round(.05+dw*.6*k/len(r['s']),2) for k in range(len(r['s']))])
        elif q.get('k')=='word' and q.get('w')==w and '/' in r['s'] and '＝' not in r['s']:
            c=wd[q['hot'][0]] if len(q['hot'])==1 else r['s'].split()[0]
            d=save('单音_'+c,norm(trim(load(f'{H}/参考发音_单音/{c}.wav'))));put(r,'单音_'+c,d,[round(.05+d*.5*k/len(r['s']),2) for k in range(len(r['s']))]);r['gap']=max(r['gap'],.55)
        elif q.get('k')=='word' and q.get('w')==w and '＝' in r['s']:
            a=array.array('h');cuts=[]
            for c,x,y in CUT[wd]:
                cuts.append(round(.05+len(a)/SR,2));a+=norm(raw[int(x*SR):int(y*SR)])+gap(.6)
            cuts.append(round(.05+len(a)/SR,2));a+=full;d=save('合拼_'+wd,a);put(r,'合拼_'+wd,d,[0]*len(r['s']))
            P=r['s'].replace('＝','＋').split('＋');k=0;T=[]
            for j,p in enumerate(P): T+=[round(cuts[j]+.02*m,2) for m in range(len(p)+(j<len(P)-1))]
            r['times']=T[:len(r['s'])];r['cuts']=cuts
    print(wd,[(n,r['s'],r['d']) for n,r in enumerate(D) if r and r.get('real')])
s=s[:i]+json.dumps(D,ensure_ascii=False,separators=(',',':'))+s[i+e:]
old='return svg(K[r.f.k](r.f,r,t,scene(n,t)),n)}'
if old in s: s=s.replace(old,"return svg(K[r.f.k](r.f,r,t,scene(n,t))+(r.real?pill(780,44,'听真人发音',26):''),n)}")
assert 'r.real?pill' in s
open(f,'w',encoding='utf-8').write(s)
