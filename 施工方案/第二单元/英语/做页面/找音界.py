# -*- coding: utf-8 -*-
# 一个单词连着读的录音，按声音的变化切成 n 段（n＝音的个数），给字母跟着亮用。cut(pcm, n) → 每个音开始的秒数和结尾
import math
def bands(v,sr=24000,hop=240,N=600):
    F=[150,250,350,450,600,750,950,1200,1500,1850,2300,2800,3500,4500,6000,8000]; W=[.5-.5*math.cos(2*math.pi*i/N) for i in range(N)]; T=[([math.cos(2*math.pi*f*i/sr)*W[i] for i in range(N)],[math.sin(2*math.pi*f*i/sr)*W[i] for i in range(N)]) for f in F]
    k=32768. if max(map(abs,v))>1.5 else 1.; R=[]
    for a in range(0,len(v)-N,hop):
        x=v[a:a+N]; R.append([10*math.log10(((sum(map(lambda p,q:p*q,x,c)))**2+(sum(map(lambda p,q:p*q,x,s)))**2)/k/k+1e-3) for c,s in T])
    return R
def cut(v,n,a=0,b=None,mn=6):
    R=bands(v)[int(a*100):int(b*100) if b else None]; L=len(R); B=len(R[0]); P=[[0]*B]; Q=[0]
    for r in R: P.append([p+q for p,q in zip(P[-1],r)]); Q.append(Q[-1]+sum(q*q for q in r))
    c=lambda i,j:Q[j]-Q[i]-sum((p-q)**2 for p,q in zip(P[j],P[i]))/(j-i)
    D=[c(0,j) if j>=mn else 1e18 for j in range(L+1)]; K=[]
    for _ in range(n-1):
        E=[1e18]*(L+1); X=[0]*(L+1)
        for j in range(L+1):
            for i in range(mn,j-mn+1):
                if D[i]<1e17:
                    q=D[i]+c(i,j)
                    if q<E[j]: E[j]=q; X[j]=i
        D=E; K.append(X)
    o=[L]
    for X in reversed(K): o.append(X[o[-1]])
    return [round(a+x/100,2) for x in [0]+o[::-1]]
