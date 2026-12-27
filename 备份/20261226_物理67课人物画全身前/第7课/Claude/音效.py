# -*- coding: utf-8 -*-
# 用电脑合成第 7 课的音效，放进 ../录音/。python3 -B 音效.py
import math,random,array,wave,subprocess,os
SR=24000; O=os.path.dirname(os.path.abspath(__file__))+'/../录音/'; T='/private/tmp/claude-501/s/795398056732/scratchpad/fx.wav'; random.seed(7)
P=2*math.pi; N=lambda d:range(int(SR*d))
def tone(d,f,part,dec,a=.006,vib=0):      # part：[(倍数,大小,衰减快慢)]
    o=[0.]*int(SR*d); 
    for k,g,q in part:
        ph=0.
        for i in N(d):
            t=i/SR; ph+=P*f*k*(1+vib*math.sin(P*5.2*t)*min(1,t/.3))/SR; o[i]+=g*math.sin(ph)*math.exp(-t*dec*q)
    return [v*min(1,i/SR/a)*min(1,(len(o)-i)/(SR*.03)) for i,v in enumerate(o)]
sil=lambda d:[0.]*int(SR*d)
def rms(x): 
    k=int(SR*.05); return max(math.sqrt(sum(v*v for v in x[i:i+k])/k) for i in range(0,len(x)-k,k//2))
def lev(x,r):                              # 最响的一小段调到 r（1 是满格）
    g=r/rms(x); m=max(map(abs,x))*g; g*=min(1,.92/m); return [v*g for v in x]
def save(n,x):
    x=sil(.12)+x+sil(.2); w=wave.open(T,'wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(array.array('h',[int(max(-1,min(1,v))*32000) for v in x]).tobytes()); w.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',T,O+n+'.m4a'],check=True); print(n,round(len(x)/SR,2),'秒')
def bird():
    o=[]
    for f0,f1,d in[(3300,4300,.09),(4300,3500,.1),(3300,4300,.09),(4300,3500,.1),(3500,4600,.16)]:
        ph=0.;s=[]
        for i in N(d): u=i/(SR*d); ph+=P*(f0+(f1-f0)*u)/SR; s.append((math.sin(ph)+.15*math.sin(2*ph))*math.sin(math.pi*u)**.7)
        o+=s+sil(.07)
    return o
def cow():
    d=1.7;o=[];ph=0.
    for i in N(d):
        u=i/(SR*d); f=118+38*math.sin(math.pi*min(1,u*1.25))-14*u; ph+=P*f/SR; s=0
        for k in range(1,15):
            h=k*f; s+=math.sin(k*ph)*(math.exp(-((h-330)/170)**2)+.55*math.exp(-((h-720-250*u)/200)**2)*min(1,u*3)+.12/k)
        o.append(s*min(1,u/.12)*min(1,(1-u)/.25))
    return o
def ruler(f,d,dec): return [v*(1+.35*math.sin(P*f/8*i/SR)) for i,v in enumerate(tone(d,f,[(1,1,.8),(2,.7,1),(3,.5,1.2),(4,.32,1.5),(5,.2,1.8),(6.3,.12,2.5)],dec,.003))]
def drum():
    o=[];ph=0.;d=.9
    for i in N(d): t=i/SR; ph+=P*(150+70*math.exp(-t*30))/SR; o.append((math.sin(ph)+.4*math.sin(1.59*ph)*math.exp(-t*9)+.25*math.sin(2.14*ph)*math.exp(-t*12))*math.exp(-t*6)+random.uniform(-1,1)*.22*math.exp(-t*60))
    return [v*min(1,i/40) for i,v in enumerate(o)]
piano=lambda f,d=1.5: tone(d,f,[(1,1,1),(2.001,.55,1.4),(3.004,.32,1.9),(4.01,.2,2.5),(5.02,.1,3.2),(6.03,.06,4)],2.2,.004)
def flute(f,d=1.5):
    x=tone(d,f,[(1,1,0),(2,.16,0),(3,.05,0)],0,.09,.005); b=0.
    for i in range(len(x)): b=.75*b+.25*random.uniform(-1,1); x[i]+=b*.07*min(1,i/SR/.05)*min(1,(len(x)-i)/(SR*.1))
    k=int(SR*.14); return [v*min(1,(len(x)-i)/k) for i,v in enumerate(x)]
cup=lambda f: tone(1.0,f,[(1,1,1),(2.32,.5,1.8),(4.25,.25,3)],4.2,.002)
A=.24; dr=drum(); soft,loud=lev(dr,.055),lev(dr,.42); F=523.25; pn,fl=lev(piano(F),A),lev(flute(F),A*.8)
save('m06',lev(bird(),A)); save('m08',lev(cow(),A)); save('m13',lev(ruler(98,1.7,2.2),A)); save('m16',lev(ruler(294,1.1,4),A*.85))
save('m21',soft); save('m23',loud); save('m35',pn+sil(.6)+fl); save('m43',lev(cup(1760),A)+lev(cup(1397),A)+lev(cup(1047),A))
save('m48',lev(piano(330,1.2),A)+sil(.45)+lev(piano(659,1.2),A)); save('m51',loud+sil(.5)+soft)
save('x_piano',pn); save('x_flute',fl); save('x_drum',lev(dr,.32)); far=sil(0); q=0.
for v in lev(dr,.075): q+=.35*(v-q); far.append(q)
save('x_far',lev(far,.05))
