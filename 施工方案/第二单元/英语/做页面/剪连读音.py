# 把“单音＋整词一口气读”的录音剪成一格一个音，放进 录音_连读定稿/剪开/词_0.wav、词_1.wav…，词.wav 是整词。只剪开、收尾，不变速不变调。python3 -B 做页面/剪连读音.py
import array,math,wave,subprocess,tempfile,os
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';O=H+'录音_连读定稿/剪开/';os.makedirs(O,exist_ok=True);SR=24000
# 词：用第几遍，单音写法（英式）。has fat body 用家长选定的“新的 1”
P={'has':(2,'h æ z'),'fat':(2,'f æ t'),'body':(2,'b ɒ d i'),'long':(2,'l ɒ ŋ'),'short':(1,'ʃ ɔː t'),'leg':(2,'l e g'),'right':(1,'r aɪ t'),'thin':(2,'θ ɪ n'),'slow':(1,'s l əʊ'),'love':(2,'l ʌ v'),'tail':(2,'t eɪ l'),'her':(1,'h ɜː'),'gift':(2,'g ɪ f t'),'picture':(2,'p ɪ k tʃə'),'card':(1,'k ɑː d'),'sing':(1,'s ɪ ŋ'),'dance':(1,'d ɑː n s'),'face':(1,'f eɪ s'),'all':(1,'ɔː l'),'so':(1,'s əʊ'),'talk':(2,'t ɔː k'),'song':(1,'s ɒ ŋ'),'or':(2,'ɔː'),'much':(1,'m ʌ tʃ')}
AIR='f s ʃ θ'.split();LOW={'h':.45,'f':.35,'θ':.35,'s':.5,'ʃ':.6,'t':.6,'k':.6,'p':.6,'tʃ':.75}   # 吹气的音不能比元音还响
def load(p):
    t=tempfile.mktemp('.wav');subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',p,t],check=True);b=open(t,'rb').read();os.remove(t);b=b[b.index(b'data')+8:];return array.array('h',b[:len(b)//2*2])
def segs(a,gap=.2,rel=.02):
    n=240;E=[math.sqrt(sum(v*v for v in a[i:i+n])/n) for i in range(0,len(a)-n,n)];th=max(sorted(E)[len(E)//8]*2.2,max(E)*rel);on=[e>th for e in E];R=[];k=0
    while k<len(on):
        if not on[k]: k+=1;continue
        j=k+1;last=k
        while j<len(on) and j-last<=gap*100:
            if on[j]: last=j
            j+=1
        if last-k>=2:R.append((k/100,(last+1)/100))
        k=j
    return R
def save(p,x,pk,tail=.03):
    m=max(abs(v) for v in x);x=[v*pk/m for v in x];n=int(.008*SR);q=min(int(tail*SR),len(x)//2)
    for i in range(n): x[i]*=i/n
    for i in range(q): x[-1-i]*=i/q
    w=wave.open(p,'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes(array.array('h',[0]*int(.05*SR)+[int(v) for v in x]+[0]*int(.06*SR)).tobytes());w.close()
for w,(k,I) in P.items():
    I=I.split();a=load(H+('录音_连读口音样音/' if w in('has','fat','body') else '录音_连读定稿/')+f'{w}_{k}.mp3');S=segs(a);assert len(S)==len(I)+1,(w,S)
    for i,(s,e) in enumerate(S):
        x=a[int(max(0,s-.02)*SR):int((e+.06)*SR)];ph=I[i] if i<len(I) else ''
        if ph in AIR: x=x[:int(.34*SR)]
        save(O+(f'{w}_{i}.wav' if ph else f'{w}.wav'),x,int(24000*LOW.get(ph,.9 if ph else 1)),.12 if ph in AIR else .03)
print(len(P),'个词剪好')
