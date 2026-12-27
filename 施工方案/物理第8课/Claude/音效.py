# -*- coding: utf-8 -*-
# 合成第 8 课的音效，放进 ../录音/。要先有 ../录音/x_wei.mp3（包子喊“喂——”）。python3 -B 音效.py
import os,subprocess,array,wave,math,random
B='/Users/yulan/协作/三下预习/施工方案/'
s=open(B+'物理第7课/Claude/音效.py',encoding='utf-8').read(); __file__=B+'物理第8课/Claude/音效.py'
exec(s[:s.index('A=.24; dr=drum()')]); A=.24
def load(f):
    subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f,T],check=True); w=wave.open(T); x=[v/32768 for v in array.array('h',w.readframes(w.getnframes()))]; w.close()
    m=max(map(abs,x)); k=[i for i,v in enumerate(x) if abs(v)>m*.04]; x=x[max(0,k[0]-240):k[-1]+1200]; n=len(x); return [v*min(1,(n-i)/1200) for i,v in enumerate(x)]
def far(x,g):                      # 回声：轻一些、闷一些
    q=0.;o=[]
    for v in x: q+=.3*(v-q); o.append(q)
    return lev(o,g)
def put(d,*L):
    o=sil(d)
    for t,x in L:
        i=int(t*SR); assert i+len(x)<=len(o),(t,len(x)/SR,d)
        for j,v in enumerate(x): o[i+j]+=v
    return o
beep=lambda d=.09:[v*A*1.2 for v in tone(d,1900,[(1,1,0),(2,.2,0)],0,.004)]
def tick(g): return [v*g for v in tone(.05,2600,[(1,1,1),(1.7,.5,1.3)],90,.0005)]
W=load(O+'x_wei.mp3'); w=lev(W,A); e=far(W,.08); L=len(W)/SR; print('喂',round(L,2),'秒')
save('n06',put(L*2+.9,(.05,w),(L+.6,e)))
D=7.0; save('n49',put(D,(.02*D,w),(max(.15*D,.02*D+L+.02),e),(.46*D,w),(.82*D,e)))
D=5.0; save('n36',put(D,*[(t*D,beep()) for t in(0,.24,.43,.57,.67,.74,.795,.84,.88,.92)]))
b=lev(bird(),A); D=max(len(b)/SR/.36,len(b)/SR+3); save('n53',b+sil(D-len(b)/SR))
save('x_wei1',put(1+L+.2,(0,w),(1,e))); save('x_wei3',put(3+L+.2,(0,w),(3,e)))
for n,g in(('x_tick1',.5),('x_tick2',.07)): save(n,put(2.2,*[(i*.5,tick(g*(1 if i%2 else .8))) for i in range(4)]))
