import wave,array,subprocess,math,json
D='/Users/yulan/测试/三下预习/英语视频新录/'; SR=24000
def rd(p):
    w=wave.open(p); return list(array.array('h',w.readframes(w.getnframes())))
def dec(p,o): subprocess.run(['afconvert','-f','WAVE','-d',f'LEI16@{SR}','-c','1',p,o],check=True); return rd(o)
def fade(x,a=.004,b=.015):
    x=x[:]; A=int(a*SR);B=int(b*SR)
    for i in range(min(A,len(x))): x[i]*=i/A
    for i in range(min(B,len(x))): x[-1-i]*=i/B
    return x
def save(x,n):
    w=wave.open(f'n/{n}.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(array.array('h',[max(-32768,min(32767,int(v))) for v in x]).tobytes()); w.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',f'n/{n}.wav',f'n/{n}.m4a'],check=True); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@16000','-c','1',f'n/{n}.wav',f'n/{n}k.wav'],check=True)
sil=lambda s:[0]*int(s*SR)
G={63:[(.02,.115),(1.64,2.29),(3.16,3.84)],64:[(.02,.62),(1.58,2.25),(2.87,3.62)],65:[(.02,.275),(1.05,1.65),(2.2,3.05)],66:[(.02,.195),(1.26,1.86),(2.5,3.39)],70:[(.02,.235),(1.3,1.87),(2.53,3.45)]}
T={}
for i,g in G.items():
    a=dec(D+f'v{i}.mp3',f'n/h{i}.wav'); x=sil(.06); t=[]
    for k,(s,e) in enumerate(g):
        t.append(round(len(x)/SR*1000)); x+=fade(a[int(s*SR):int(e*SR)],.004,.02)+sil((.55,.5,.12)[k])
    save(x,f'e{i}'); T[i]=t+[round(len(x)/SR*1000)]
# /æ/：从单词 dad 里剪元音，拉长（同一个声音）
a=dec('/Users/yulan/测试/三下预习/英语打卡新录/d49.mp3','n/dad.wav')[int(.165*SR):int(.43*SR)]
W=int(.03*SR); H=W//2; R=2.3; out=[0.0]*(int(len(a)*R)+W*2); win=[.5-.5*math.cos(2*math.pi*i/W) for i in range(W)]
S=int(.007*SR); prev=0; k=0
while True:
    o=k*H; ideal=int(o/R)
    if ideal+S+W>=len(a) or o+W>=len(out): break
    if k==0: p=0
    else:
        ref=a[prev+H:prev+H+H]; best=None
        for c in range(max(0,ideal-S),ideal+S,2):
            v=sum(ref[j]*a[c+j] for j in range(0,H,3)); n=math.sqrt(sum(a[c+j]**2 for j in range(0,H,3)) or 1); v/=n
            if best is None or v>best[0]: best=(v,c)
        p=best[1]
    for j in range(W): out[o+j]+=a[p+j]*win[j]
    prev=p; k+=1; end=o+W
x=out[:end]; rms=math.sqrt(sum(v*v for v in x)/len(x)); g=min(32768*10**(-15/20)/rms, 32768*.85/max(map(abs,x))); 
# 音量放平
save(sil(.05)+fade([v*g for v in x],.02,.08)+sil(.15),'e59'); T[59]=[0,round((len(x)/SR+.2)*1000)]
json.dump(T,open('n/T.json','w')); print(T)
