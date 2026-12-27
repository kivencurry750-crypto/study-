import json,hy,align,re
from hy import real,C
G=json.load(open('new.json'));P='/Users/yulan/测试/三下预习/新界面预览/';y=json.load(open(P+'voice/sx.json'))
W=hy.W
yy={'files':[W+'g/pack0.mp3',W+'g/pack1.mp3'],'ix':G['ix']};N={}
def run(Y,t,k,show):
    hy.y=Y;n,cov=real(t,G['T'][k][1]);o,_,_=align.times(Y,t);N[t]=[n,o]
    ps=[i for i in range(len(t)) if (i==0 or C.match(t[i-1])) and not C.match(t[i])]
    d=[(t[i:i+5],round(o[i]/1000,1),round(n[i]/1000,1)) for i in ps if abs(o[i]-n[i])>500]
    if cov<.85 or d: print(k,'%.2f'%cov,d[:8])
for k,t in G['L'].items(): run(yy,t,k,1)
for i,t in enumerate(G['old']): run(y,t,f'o{i:02}',1)
json.dump(N,open('real.json','w'),ensure_ascii=False)
