# -*- coding: utf-8 -*-
# 生成七页时用：每句英文后接中文、去掉“轮到你读”、换英式读音。hook(G) 在 生成A.py 里接上
import json,os,io,re,copy
o0=open
ME=os.path.dirname(os.path.abspath(__file__))+'/'; H2=os.path.dirname(ME[:-1])+'/'
Y=json.load(open(H2+'新讲法对照.json',encoding='utf-8')); T={y['id']:y['s'] for y in Y}
PG={'英语_PartA单词.html':1,'英语_PartA课文.html':2,'英语_PartA拼读.html':3,'英语_PartB单词.html':4,'英语_PartB课文.html':5,'英语_PartC导图.html':6,'英语_PartC短文.html':7}
EN={}
for y in Y:
    k=y['after'].replace('歌谣 ','')
    if re.match(r"[A-Za-z]",k): EN.setdefault(k,{}).setdefault(y['page'],y['id'])
SKIP={'long, short, fat, thin, slow','big, fast, fat, long, short, slow, small, tall, thin','It is thin. It has a long body. We often play together.',"It's white. It has long ears and a short tail."}
def cn(s,p):
    d=EN.get({'Make a card.':'make a card','draw a picture':'Draw a picture.'}.get(s,s)) if s not in SKIP else None
    return d and (d.get(p) or d[min(d)])
# ---- 英式读音
UK={'long':('ɔː','ɒ'),'song':('ɔː','ɒ'),'body':('ɑː','ɒ'),'short':('ɔːr','ɔː'),'or':('ɔːr','ɔː'),'slow':('oʊ','əʊ'),'so':('oʊ','əʊ'),'her':('ɜːr','ɜː'),'picture':('tʃər','tʃə'),'card':('ɑːr','ɑː'),'dance':('æ','ɑː')}
def uk(W):
    def f(v,a,b): return v.replace(a,b) if isinstance(v,str) else type(v)(f(x,a,b) for x in v) if isinstance(v,(list,tuple)) else v
    return [f(w,*UK[w[0]]) if w[0] in UK else w for w in W]
SY={'ɒ':'s_o3','əʊ':'s_oe3','ɔː':'s_or3','ɑː':'s_ar3','ɜː':'s_er3','tʃə':'s_ture3'}
# ---- 换掉、加上的句子：旧编号 → [(新编号, 画面改动)]
SWAP={1:{'a20':[('y009',{})]},4:{'b03':[('y045',{})]},
 2:{'t15':[('y016',{})],'t33':[('y028',{})],'t07':[]},3:{'p08':[]},
 5:{'d30':[('y058',{})],'d36':[('y062',{})],'d37':[('y063',{})],'d38':[('y064',{})],'d39':[('y065',{})],'d40':[('y066',{}),('y067',{})],'d44':[('y071',{})],'d45':[('y072',{})]},
 6:{'c20':[('y085',{})],'c28':[('y090',{})]},
 7:{'r02':[('y094',{})],'r20':[('y112',{})],'r33':[('y114',{})]}}
MORE={2:{'t26':[('y024',{})],'a50':[('y115',{'k':'petAll'})]},3:{'p14':[('y033',{'k':'mean5'})]},
 5:{'d41':[('y069',{})],'d43':[('y070',{})]},6:{'c11':[('y079',{})],'c29':[('y091',{})],'c31':[('y116',{'k':'m2a','w':0,'st':1}),('y117',{'k':'m2a','w':0,'st':2}),('y118',{'k':'m2a','w':0,'st':3}),('y119',{'k':'m2a','w':0,'st':4})]}}
# 导图答案四句：每个标点后面那一小段真正开口的时刻（从录音停顿量出来的）。重录后要重新量
PIN={'y116':[1.3,3.26,4.28,6.45,7.81,10.05,11.75],'y117':[.88,2.66,5.38,6.18,8.13,10.82,11.75,13.25,15.06,15.91,17.79,20.13,20.94,22.72],
 'y118':[2.97,4.03,5.58,6.66,8.11,9.18,10.88],'y119':[3.01,5.63,8.83,11.12,13.07,15.61,18.06,19.49]}
def pin(s,t,P):
    K=[m.end() for m in re.finditer(r'[，。？.] ?',s) if m.end()<len(s)]; assert len(K)==len(P),(len(K),len(P))
    A=[(0,t[0])]+list(zip(K,P))+[(len(s)-1,max(t[-1],P[-1]+.3))]; o=list(t)
    for (i,a),(j,b) in zip(A,A[1:]):
        e=b-.45 if j in K else b   # 停顿大约半秒，字要在停顿前念完
        for k in range(i,j): o[k]=round(a+(e-a)*(t[k]-t[i])/max(.01,t[j]-t[i]),2)
    o[-1]=A[-1][1]; return o
strip=lambda s:re.sub('[“”，。！？、]','',s)
def make(G,name,S,ch,wt):
    p=PG[name]; words=p in(1,4); N=[None]; at={}
    def ystep(y,f,gap,**k):
        q=H2+'录音_新讲法/'+y+'.mp3'; x=G.step(f,T[y],y,file='录音_新讲法/'+y+'.mp3',gap=gap,**k)
        if x['file']: x['file']+='?v=%d'%os.path.getmtime(q)
        if x['file'] and y in PIN: x['times']=pin(T[y],x['times'],PIN[y])
        return x
    def put(i,q):
        f=q['f']
        if f.get('you') and f['k']!='word' and '轮到你读' in q['s']: return
        if not words: f.pop('you',None)
        at.setdefault(i,len(N)); id=q['id']
        if id in SWAP[p] if p in SWAP else False:
            for y,d in SWAP[p][id]: N.append(ystep(y,{**f,**d},q['gap'] if y==SWAP[p][id][-1][0] else .5))
            return
        N.append(q); y=None if f['k'] in('word','intro','cards','petA','bl','tags') else cn(q['s'],p)
        if f['k']=='sent' and id=='a30': y=None
        if f['k']=='sent' and id=='a31': y='y003'
        if y:
            t=T[y]; z=f.get('z')
            if f['k'] in('song','rd','fam') or not z or strip(z) not in strip(t): f['z']=t
            if f['k']=='sh': f['s']=q['s']
            if y=='y093': f['em']=[[0],[1,2],[3]]
            N.append(ystep(y,copy.deepcopy(f),max(.6,q['gap']),cn=1)); q['gap']=.3
        for m,d in MORE.get(p,{}).get(id,[]): 
            if id=='a50' and f['k']!='petA' or id=='p14' and f['k']!='bl': continue
            N.append(ystep(m,{**f,**d},max(.6,q['gap']),**({} if d else {'cn':1}))); q['gap']=.35
    seen=set(); drop=set()
    if p in(2,5):    # 2026-12-27 kevin：对话开头整段读一遍去掉，直接一句一句看。四句串场话剪掉“先完整地听一遍”“听完了”
        b=next(i for i,q in enumerate(S) if q and q['s'].startswith('听完了')); a=b
        while S[a-1]['f']['k']=='da': a-=1; drop.add(a)
        for q in S[1:b+1]:
            f='录音_换音/'+q['id']+'.m4a'
            if q['id'] in('t08','t14','d01','d07'):
                q['s']=q['s'].replace('先完整地听一遍。','').replace('听完了，',''); q['d'],q['lip'],q['times']=G.au.info(H2+f,q['s']); q['file']=f+'?v=%d'%os.path.getmtime(H2+f)
    if p in(2,3,5):    # 歌谣第二遍跟读去掉
        cut={'t07':6,'p08':4,'t33':6,'d30':6}
        for i,q in enumerate(S):
            if q and q['id'] in cut:
                k=i+1
                while S[k]['f']['k']=='song' : drop.add(k); k+=1
    order=[i for i in range(1,len(S)) if i not in drop]; full=[]
    if p==7: full=list(range(3,20)); order=[1,2]+list(range(22,54))+[20,21]+full+list(range(54,len(S)))
    for q in S:
        if q and '，舌头往后卷。' in q['s']:
            n=q['s'].index('，舌头往后卷。'); q['s']=q['s'][:n]+'。'; q['times']=q['times'][:n]+q['times'][n:n+1]
    for i in order:
        if p==7 and i==3: at['listen']=len(N); N.append(ystep('y113',{'k':'five5','end':1},.6))
        if i in full: at[i]=len(N); q=copy.deepcopy(S[i]); q['f'].pop('you',None); N.append(q); continue
        put(i,S[i])
    if p in(2,5): ch=[c for c in ch if c[1]!='一句一句看']
    first=lambda i:next(at[k] for k in range(i,len(S)+1) if k in at)
    C=[[first(a),b] for a,b in ch]
    if p==7:
        C=[[at[1],'水果真好玩']]+[[at[a],b] for a,b in ch if b.startswith('读第')]+[[at[20],'水果可以做什么'],[at['listen'],'完整听一遍'],[at[54],'想一想']]
        for a,b in ch: assert a in(1,3,20,54) or b.startswith('读第'),(a,b)
    w={(at[i]+(1 if S[i]['id']=='d40' else 0)):v for i,v in (wt or {}).items()}
    if p==6: next(x for x in N if x and x['id']=='c19')['gap']=4
    print(name,len(S)-1,'→',len(N)-1); return N,C,w
def hook(G):
    page=G.page
    def new(name,title,sub,key,S,chs,keys,pages,wt=None):
        S,chs,wt=make(G,name,S,chs,wt); o=G.open
        if not getattr(o,'lit',0):
            def op(f,*a,**k): return io.StringIO(o(f).read()+open(ME+'画面亮.js',encoding='utf-8').read()) if f=='画面C.js' else o(f,*a,**k)
            op.lit=1; G.open=op
        page(name,title,sub,key,S,chs,keys,pages,wt)
        # 男声念时没有包子出来，画面别缩小让位（原来一句英文一句中文，图一小一大）
        h=open(H2+name,encoding='utf-8').read(); q="classList.toggle('hasGuest',!!j)"; assert h.count(q)==1; o0(H2+name,'w',encoding='utf-8').write(h.replace(q,"classList.toggle('hasGuest',j===1)"))
    G.page=new
