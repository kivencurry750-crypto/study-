# 听写时间 + 停顿：每个字在录音里实际念到的时间
import json,re,difflib,sys,os
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; sys.path.insert(0,W); os.chdir(W)
from align import sil,times,B
C=re.compile(r'''[\s“”"'‘’（）()《》、，。！？；：—…·→?]''')
y=json.load(open(B+'voice/yw.json'))
def real(t,a):
    TT,g=sil(y,t); ids=[i for i,c in enumerate(t) if not C.match(c)]; ct=''.join(t[i] for i in ids)
    aa=[(c,x*1000) for w,x in a for c in w if not C.match(c)]
    m=difflib.SequenceMatcher(None,ct,''.join(c for c,_ in aa),autojunk=False); M={}; ops=m.get_opcodes()
    for op,i1,i2,j1,j2 in ops:
        if op=='equal' or (op=='replace' and i2-i1==j2-j1):
            for q in range(i2-i1): M[i1+q]=(aa[j1+q][1],aa[j1+q+1][1] if j1+q+1<len(aa) else TT)
    Z={}
    for i,(x,nx) in M.items():
        v=x
        for p,q in g:
            if p<=x+260 and q>x+60 and q<=nx+60: v=q   # 字前面的停顿算在上一个字后面
        Z[i]=v
    ks=sorted(Z); 
    for i,j in zip(ks,ks[1:]):
        if Z[j]<Z[i]: Z[j]=Z[i]
    o=[]
    for i in range(len(ct)):
        if i in Z: o.append(Z[i]); continue
        l=max((k for k in ks if k<i),default=None); h=min((k for k in ks if k>i),default=None)
        a0=(l,Z[l]) if l is not None else (-1,0); b0=(h,Z[h]) if h is not None else (len(ct),TT); o.append(a0[1]+(b0[1]-a0[1])*(i-a0[0])/(b0[0]-a0[0]))
    full=[];k=0
    for i in range(len(t)): full.append(o[min(k,len(o)-1)]); k+=not C.match(t[i])
    return [round(v) for v in full],len(M)/len(ct)
if __name__=='__main__':
    X=json.load(open('nr/all.json')); O={};wc=0
    for k,t,d,a in X:
        n,cov=real(t,a); o,_,_=times(y,t); O[t]=n
        P=[i for i in range(len(t)) if i==0 or C.match(t[i-1])]; P=[i for i in P if not C.match(t[i])]
        df=[(t[i:i+4],round(o[i]/1000,1),round(n[i]/1000,1)) for i in P if abs(o[i]-n[i])>400]
        if cov<.85 or df: print(k,t[:10],'听出%.0f%%'%(cov*100),df[:9])
        if k=='l1':
            for ms,g in d['cue']:
                i=min(range(len(t)),key=lambda q:abs(o[q]-ms)); 
                if abs(o[i]-ms)>200: print('   ? cue',ms,g,round(o[i]))
    json.dump(O,open('nr/real.json','w'),ensure_ascii=False)
