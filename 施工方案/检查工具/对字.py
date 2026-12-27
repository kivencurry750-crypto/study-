# 每个字大概在录音的几成处念到：先按停顿找准每个小句的开头，小句里面平均分。没录音时按字数平均分
import sys,re,os; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/第一单元/英语/做页面'); sys.dont_write_bytecode=True
import 音频 as Y
W=lambda c:0 if re.match(r'[\s，。！？、：“”]',c) else 1
def at(f,x):          # 返回 dict(x=台词, f=[每个字的位置 0~1], d=毫秒)
    if not os.path.exists(f): n=len(x); return dict(x=x,f=[round(i/n,3) for i in range(n)],d=int((n*.21+.6)*1000))
    a=Y.pcm(f); d=len(a)/Y.SR; e=Y.env(a); top=sorted(e)[int(len(e)*.95)] or 1; on=[i*.01 for i,v in enumerate(e) if v>top*.05]; end=on[-1]
    C=[m for m in re.finditer(r'[^，。！？、：]+[，。！？、：]*',x)]; st=on[0]; tot=sum(map(W,x)); acc=0; est=[]
    gaps=[(p,q) for p,q in zip(on,on[1:]) if q-p>.12]; quiet=sum(q-p for p,q in gaps); rate=(end-st-quiet)/tot
    # 停顿和小句一一对应：动态规划，让每小句的长短最接近它的字数
    L=[sum(map(W,m[0])) for m in C]; n=len(C); G=[(st,st)]+gaps; INF=1e9
    best=[[INF]*len(G) for _ in range(n)]; fr=[[0]*len(G) for _ in range(n)]; best[0][0]=0
    def cost(j,k,i):   # 第 i 小句从停顿 j 之后说到停顿 k 之前
        s=G[j][1]; t=(G[k][0] if k<len(G) else end); inner=sum(q-p for p,q in G[j+1:k]); return abs((t-s-inner)-L[i]*rate)+inner*1.5
    for i in range(1,n):
        for k in range(1,len(G)):
            for j in range(k):
                v=best[i-1][j]+cost(j,k,i-1)
                if v<best[i][k]: best[i][k]=v; fr[i][k]=j
    fin=[(best[n-1][k]+cost(k,len(G),n-1),k) for k in range(len(G))]; v,k=min(fin); t=[0.0]*len(x)
    if v<INF:
        S=[0]*n
        for i in range(n-1,-1,-1): S[i]=k; k=fr[i][k]
        for i,m in enumerate(C):
            s=G[S[i]][1]; z=G[S[i+1]][0] if i+1<n else end; q=0
            for j in range(m.start(),m.end()): t[j]=s+(z-s)*min(1,q/max(1,L[i])); q+=W(x[j])
    else:
        q=0
        for j,c in enumerate(x): t[j]=st+(end-st)*q/tot; q+=W(c)
    return dict(x=x,f=[round(v/d,3) for v in t],d=int(d*1000))
if __name__=='__main__':
    r=at(sys.argv[1],sys.argv[2]); print([(c,round(p*r['d']/1000,2)) for c,p in zip(r['x'],r['f'])])
