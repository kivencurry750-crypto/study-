# -*- coding: utf-8 -*-
# 合成第 9 课的音效，放进 ../录音/。都调得很轻，不刺耳。python3 -B 音效.py
B='/Users/yulan/协作/三下预习/施工方案/'
s=open(B+'物理第7课/Claude/音效.py',encoding='utf-8').read(); __file__=B+'物理第9课/Claude/音效.py'
exec(s[:s.index('A=.24; dr=drum()')]); A=.22; random.seed(9)
def low(x,a):
    q=0.;o=[]
    for v in x: q+=a*(v-q); o.append(q)
    return o
def edge(x,a=.05,b=.08):
    n=len(x); return [v*min(1,i/(SR*a),(n-i)/(SR*b)) for i,v in enumerate(x)]
def violin(f,d): return edge(low(tone(d,f,[(k,1/k**.9,0) for k in range(1,12)],0,.09,.006),.45),.12,.25)
def drill(d):                               # 一下一下地打，带着沙沙的杂音
    o=[];q=0.;T1=0;k=0.
    for i in N(d):
        t=i/SR
        if t>=T1: k=random.uniform(.6,1); T0=T1; T1=t+random.uniform(.03,.05)
        u=t-T0; q+=.35*(random.uniform(-1,1)-q); o.append(k*(q*1.5+.6*math.sin(P*95*u))*math.exp(-u*45))
    return edge(o,.03,.05)
def car(d,mid=.5,wid=.35):                  # 由远到近再到远
    o=low(low([random.uniform(-1,1) for _ in N(d)],.12),.2); m=0.; r=[]
    for i,v in enumerate(o): t=i/SR; g=math.exp(-((t/d-mid)/wid)**2); r.append((v*3+.10*math.sin(P*82*t)+.05*math.sin(P*123*t))*g)
    return edge(r)
def click(): return [v*math.exp(-i/SR*70) for i,v in enumerate(low([random.uniform(-1,1) for _ in N(.12)],.5))]
def rub(d,a=.25): return [v*(.6+.4*math.sin(P*7*i/SR)) for i,v in enumerate(edge(low([random.uniform(-1,1) for _ in N(d)],a),.08,.12))]
def put(d,*L):
    o=sil(d)
    for t,x in L:
        i=int(t*SR)
        for j,v in enumerate(x):
            if i+j<len(o): o[i+j]+=v
    return o
D=4.0; save('u02',put(D,(0,lev(drill(.40*D),A)),(.56*D,lev(drill(.42*D),A))))
save('u07',lev(violin(440,2.6),A)); save('u11',lev(drill(2.2),A))
D=7.0; c=lev(car(D,.4,.9),.17); a,b=.44*D,.72*D; c=low(c[:0]+c,.9)
m=low(low(c,.12),.12); c=[(v if i/SR<a else m[i]*(.55 if i/SR<b else .3)) for i,v in enumerate(c)]
save('u50',put(D,(0,c),(a-.02,lev(click(),.2)),(.6*D,lev(rub(.13*D),.05))))
def song(g,a=1): return edge(low(lev(sum(([*v] for v in (tone(.45,f,[(1,1,1),(2,.4,1.5),(3,.2,2)],3,.01) for f in(523,659,784,659,587))),[]),g),a),.01,.2)
save('x_m2',song(.12,.35)); save('x_m3',song(.045,.12))
def squeak(d):
    o=[];ph=0.
    for i in N(d): t=i/SR; ph+=P*(620+90*math.sin(P*3.1*t)+40*math.sin(P*11*t))/SR; o.append((math.sin(ph)+.4*math.sin(2*ph)+.25*math.sin(3*ph))*(.35+.65*(math.sin(P*13*t)>-.2)))
    return edge(low(o,.5))
save('x_c1',lev(squeak(2.3),.15)); save('x_c2',lev(rub(2.3,.12),.03))
save('x_stop',edge(lev(drill(.5),.16),.01,.3)); save('x_shut',lev(click(),.22)); save('x_pull',lev(rub(1.2),.06))
