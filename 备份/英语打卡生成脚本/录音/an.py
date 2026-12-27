import json,wave,array,subprocess,math,sys,vol
P='/Users/yulan/测试/三下预习/'
def dec(p,o):
    subprocess.run(['afconvert','-f','WAVE','-d','LEI16@12000','-c','1',p,o],check=True); w=wave.open(o); return array.array('h',w.readframes(w.getnframes()))
def f0(a,R=12000):
    out=[];n=480
    for i in range(0,len(a)-n-200,360):
        s=a[i:i+n+200]
        e=sum(x*x for x in s[:n])/n
        if e<500**2: continue
        best=(0,0)
        for lag in range(24,170):
            c=sum(s[j]*s[j+lag] for j in range(0,n,2)); e2=sum(s[j+lag]**2 for j in range(0,n,2)); e1=sum(s[j]**2 for j in range(0,n,2))
            r=c/math.sqrt(e1*e2+1)
            if r>best[0]+.02: best=(r,lag)
        if best[0]>.75: out.append(R/best[1])
    out.sort(); return (round(out[len(out)//10]),round(out[len(out)//2]),round(out[len(out)*9//10])) if out else None
y=json.load(open(P+'新界面预览/voice/en.json')); 
def old(k,name):
    j,a,n=y['ix'][k][:3]; b=open(P+'新界面预览/'+y['files'][j],'rb').read()[a:a+n]; open(f'old/{name}.mp3','wb').write(b); return f'old/{name}.mp3'
Z='\u200d'
L=[('旧 d01',old("张鹏：Hi! I'm Zhang Peng."+Z,'o1')),('旧 d02',old('张鹏：How old are you?'+Z,'o2')),('旧 e13',old("张鹏：What's your name?"+Z,'o4')),('旧 e03',old("张鹏：Hi! I'm Zhang Peng. What's your name?"+Z,'o3')),('旧 答对了',old('答对了！\u200c','ok')),('旧 Amy',old("I'm from the UK."+Z+Z,'am'))]
D=P+'英语打卡新录/'
L+=[(f'd{i:02}',D+f'd{i:02}.mp3') for i in [1,2,25,26]+list(range(27,69))+[167,168]]+[(e,P+f'英语新录/{e}.mp3') for e in 'e03 e05 e06 e08 e10 e13 e27'.split()]
for n,p in L:
    b=open(p,'rb').read()
    if b[:3]==b'ID3': b=b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):]
    print(n,'头',b[:4].hex(),'响度/峰/ms',vol.lev(b),'音高',f0(dec(p,'w/x.wav')))
