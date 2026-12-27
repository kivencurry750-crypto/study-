# 音库：从已有单词录音里剪单个的音（同一个声音 Zephyr）
import wave,array,math,subprocess,os,json
SR=24000; OUT='/Users/yulan/测试/三下预习/英语音库/'; os.makedirs(OUT,exist_ok=True)
def rd(p):
    w=wave.open(p); return list(array.array('h',w.readframes(w.getnframes())))
def rms(x): return math.sqrt(sum(v*v for v in x)/len(x)) or 1
def stretch(a,ms,win):
    N=int(ms*SR/1000); W=int(win*SR); H=W//2; S=int(.005*SR); M=len(a)-W-2*S-H
    assert M>0,(len(a),W); out=[0.0]*(N+W+H); w=[.5-.5*math.cos(2*math.pi*i/W) for i in range(W)]; p=None; k=0
    while k*H<N:
        c0=int(S+M*(k*H/N))
        if p is None: q=c0
        else:
            r=a[p+H:p+2*H]; b=None
            for c in range(max(0,c0-S),c0+S+1):
                n=math.sqrt(sum(a[c+j]**2 for j in range(0,H,3)) or 1); v=sum(r[j]*a[c+j] for j in range(0,H,3))/n
                if b is None or v>b[0]: b=(v,c)
            q=b[1]
        for j in range(W): out[k*H+j]+=a[q+j]*w[j]
        p=q; k+=1
    return out[H:N]
def mk(id,src,s,e,ms,db,win=.03,fi=.015,fo=.06):
    a=rd(src)[int(s*SR):int(e*SR)]; x=stretch(a,ms,win) if ms else [float(v) for v in a]
    g=min(32768*10**(db/20)/rms(x),32768*.8/max(map(abs,x))); x=[v*g for v in x]
    A=int(fi*SR);B=int(fo*SR)
    for i in range(min(A,len(x))): x[i]*=i/A
    for i in range(min(B,len(x))): x[-1-i]*=i/B
    x=[0]*int(.03*SR)+x+[0]*int(.08*SR); f=f'py/yk_{id}.wav'
    w=wave.open(f,'wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(array.array('h',[int(v) for v in x]).tobytes()); w.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',f,OUT+id+'.m4a'],check=True); print(id,len(x)*1000//SR,'ms')
# 2026-12-25：全部换成单独录的 v114–v143（kevin 听出从单词里剪的不准）
H=lambda n:f'nw/h{n}.wav'
for id,n,a,b,db,fi,fo in [('t',114,2.235,2.36,-18,.002,.03),('k',115,.115,.29,-18,.002,.03),('ch',116,.03,.205,-18,.004,.03),('f',117,.03,.6,-20,.03,.1),('s',118,2.47,3.05,-19,.03,.1),('h',119,1.55,1.815,-20,.01,.05),
 ('b',120,.05,.23,-15,.01,.05),('d',121,2.15,2.4,-15,.01,.05),('g',122,2.08,2.275,-14,.01,.05),('j',123,3.1,3.27,-15,.004,.04),
 ('m',124,2.61,3.1,-16,.02,.08),('n',125,2.87,3.37,-16,.02,.08),('r',126,2.84,3.35,-16,.02,.08),('w',127,2.515,2.76,-15,.02,.05),
 ('ee',128,2.895,3.45,-15,.01,.08),('er',129,2.23,2.75,-15,.01,.08),('u',130,2.39,2.75,-15,.01,.05),('uh',131,.02,.33,-16,.01,.05),('ae',132,2.92,3.47,-15,.01,.08),('ei',133,2.79,3.5,-15,.01,.1),('ai',134,2.895,3.55,-15,.01,.08),('ow',135,2.435,3.15,-15,.01,.08),('oo',136,2.905,3.45,-15,.01,.08),('air',137,2.42,2.95,-15,.01,.08),
 ('eik',138,2.43,3.31,-15,.01,.02),('eim',139,2.61,3.5,-15,.01,.12),('zm-U',140,.02,.67,-15,.01,.05),('zm-K',141,.01,.745,-15,.004,.05),('zm-S',142,.015,.645,-15,.01,.05),('zm-A',143,.02,.5,-15,.01,.05)]: mk(id,H(n),a,b,0,db,fi=fi,fo=fo)
