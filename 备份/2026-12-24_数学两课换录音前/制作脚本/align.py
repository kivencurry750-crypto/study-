import json,subprocess,wave,struct,math,re,os
B='/Users/yulan/测试/三下预习/新界面预览/'; W='/private/tmp/claude-501/s/389004761624/scratchpad/m/'
_c={}
def sil(m,t):
    f,at,ln,ms=m['ix'][t]; p=m['files'][f]; p=p if p[0]=='/' else B+p
    b=open(p,'rb').read()
    if b[:3]==b'ID3': h=b[:10]; b=b[10+(h[6]<<21|h[7]<<14|h[8]<<7|h[9]):]
    open(W+'c.mp3','wb').write(b[at:at+ln]); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@16000','-c','1',W+'c.mp3',W+'c.wav'],check=True)
    w=wave.open(W+'c.wav'); n=w.getnframes(); s=struct.unpack('<%dh'%n,w.readframes(n)); H=160
    e=[math.sqrt(sum(x*x for x in s[i:i+H])/H) for i in range(0,n-H,H)]; th=sorted(e)[int(len(e)*.95)]*0.06; g=[];st=None
    for i,x in enumerate(e+[1e9]):
        if x<th: st=i if st is None else st
        else:
            if st is not None and i-st>=12: g.append((st*10,i*10))
            st=None
    return n/16,g
P=re.compile('[，。！？；：、]'); Q=re.compile('[“”‘’《》（）\\s]')
def times(m,t):
    """每个字符开始的毫秒"""
    T,g=sil(m,t); lead=g[0][1] if g and g[0][0]==0 else 0; tail=g[-1][0] if g and g[-1][1]>=T-40 else T
    S=[x for x in g if x[0]>lead and x[1]<tail]
    n=0; idx=[]; pun=[]
    for i,c in enumerate(t):
        idx.append(n)
        if P.match(c): pun.append((n,c,i))
        elif not Q.match(c): n+=1
    pun=[p for p in pun if p[0]<n]; sp=(tail-lead)-sum(b-a for a,b in S)
    el=[];acc=0
    for a,b in S: el.append((a-lead-acc)/sp); acc+=b-a
    R=n/sp; I,J=len(pun),len(S)
    skP=lambda p:.9 if p[1] in '。！？' else .35
    skS=lambda x:min(1.5,(x[1]-x[0])/400)
    A=[(-1,-1)]+[(i,j) for i in range(I) for j in range(J)]+[(I,J)]
    pos=lambda x:(0,lead,lead) if x[0]<0 else (n,tail,tail) if x[0]==I else (pun[x[0]][0],S[x[1]][0],S[x[1]][1])
    best={A[0]:(0,None)}
    for y in A[1:]:
        c0,s0,_=pos(y); o=[]
        for x,(cst,_) in best.items():
            if not(x[0]<y[0] and x[1]<y[1]): continue
            c1,_,e1=pos(x); k=c0-c1
            if k<=0 and y!=(I,J): continue
            inner=S[x[1]+1:y[1]]; dt=s0-e1-sum(q[1]-q[0] for q in inner)
            if dt<=0: continue
            o.append((cst+(k**.5)*abs(math.log(max(k,.3)/dt/R))*1.6+sum(map(skP,pun[x[0]+1:y[0]]))+sum(map(skS,inner)),x))
        if o: best[y]=min(o)
    M=[];y=(I,J)
    while y: M.append(pos(y)); y=best[y][1]
    an=M[::-1]
    def at(k):
        for (a,_,b),(c,d,_) in zip(an,an[1:]):
            if a<=k<c or (c==n and k>=a): return b+(d-b)*(k-a)/max(1,c-a)
        return tail
    rates=[(c-a)/max(.05,(d-b)/1000) for (a,_,b),(c,d,_) in zip(an,an[1:])]
    return [at(k) for k in idx],[round(r,1) for r in rates],T
if __name__=='__main__':
    m=json.load(open(B+'voice/yw.json'));V=json.load(open(W+'d_a.json'))['V']['yw1-l1']
    bad=0
    for i,s in enumerate(V):
        if s.get('q'): continue
        t=s.get('sp') or s['s']; _,r,_=times(m,t)
        if max(r)>7.5 or min(r)<1.8: print(i,r,t[:50]); bad+=1
    print(bad)
