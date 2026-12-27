# -*- coding: utf-8 -*-
# python3 -B 生成C.py ：生成 ../英语_PartC导图.html、_PartC短文.html。公共部分取自 生成A.py，录音有了自动接上
P0='/Users/yulan/协作/三下预习/施工方案/第二单元/英语/做页面/'
src=open(P0+'生成A.py',encoding='utf-8').read()
def cut(a,b): return src[src.index(a):src.index(b)]
def rep(s,*M):
    for a,b in M: assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
    return s
__file__=P0+'生成C.py'
exec(rep(src[:src.index('VB=[0,0')],('import 画A as H','import 画C as H'),('做PartA讲稿.py','做PartC讲稿.py'),("W=X['W']; SY={p:'s_'+x for x,p,_ in X['SY']}","SY={}")))
H.SC['a_dog']=lambda: H.bg('#e6eef4','#fbfaf4')+H.sausage(500,330,1.3)
JS=[open(O1+'做页面/画面.js',encoding='utf-8').read(),open('做页面/画面A.js',encoding='utf-8').read()+open('做页面/画面C.js',encoding='utf-8').read()]
exec(cut('class _F','BIG=['))
sp=next(i for i,r in enumerate(L) if r[0]=='#' and r[1].startswith('视频二'))
def build(R,F,heads,gaps):
    R=[r for r in R if r[0]!='#']; assert len(R)==len(F),(len(R),len(F)); S=[None]; ch=[]
    for i,(r,f) in enumerate(zip(R,F)):
        if i in heads: ch.append([len(S),heads[i]])
        if r[1]=='等': n=f.pop('n_',2); S.append(wait(f,max(3.4,1.35*sum(x['d'] for x in S[-n:])+1.2))); continue
        b=(r[4] or '').split('<br>')
        if f.get('s')==1: f['s'],f['z']=r[2],b[1]
        S.append(step(f,r[2],r[0],j=who[r[1]],gap=gaps.get(i,.45)))
    return S,ch
ro=lambda *x,**k:dict(k='rowsA',rows=[list(a) for a in x],**k); cha=lambda who=-1,**k:dict(k='ch',who=who,**k)
D=dict(pic='longdog'); WB=['John is my friend.','We share. We often draw','pictures together.']; MK_=["I have a dog. It's thin.",'It has a long body.','We often play together.']
F=[dict(k='p22'),dict(k='p22',two=1),dict(k='da',p='pets',s=1),cha(pic='pets'),cha(0,s=1,pic='pets'),cha(1,s=1,**D),cha(1,s=1,key='thin',**D),cha(1,s=1,key='long body',rings=[[420,220,410,210]],**D),cha(1,s=1,heart=1,**D),
 dict(k='op3'),dict(k='w9'),dict(k='w9',me=1),dict(k='tw'),dict(k='tw',you=1,n_=1),
 dict(k='da',p='good'),dict(k='da',p='good',s=1),cha(0,b=['Do you listen to','your friend with care?'],s=1),cha(1,s=1),cha(0,b=['Do you often play','together?'],s=1),dict(k='wc'),ro(['Yes, I do.','会的，是的。',''],["No, I don't.",'不，不常。',''],you=1),
 dict(k='six')]+[dict(k='six',hot=i,you=1) for i in range(6)]+[dict(k='mm'),dict(k='m1',st=1),dict(k='m1',st=2),dict(k='m2'),dict(k='m2',w=1),
 dict(k='sh',who=0,hide=1),dict(k='sh',who=0,l=WB,z='John 是我的朋友。我们会分享。我们常常一起画画。'),ro(['______ is my friend.','写上朋友的名字',''],['We share.','我们会分享。','share','share']),ro(['______ is my friend. We share.','说说你的朋友','share'],['We often draw pictures together.','我们常常一起画画。',''],you=1),
 dict(k='sh',who=1,hide=1),dict(k='sh',who=1,l=MK_,z='我有一只狗。它瘦瘦的，有长长的身体。我们常常一起玩。'),ro(['I have a ______.','我有一只……',''],["It's … It has …",'它是……它有……','…']),ro(['I have a ______.','没有宠物，就说喜欢的小动物',''],["It's … It has …",'它是……它有……',''],you=1),dict(k='self'),dict(k='endC')]
S,c=build(L[:sp],F,{0:'说说宠物',14:'说说朋友',21:'一起做的六件事',28:'画思维导图',33:'说给同学听',41:'这一单元学得怎么样'},{11:4,**{i:1.8 for i in range(22,28)}})
wt={i:'写好了' if x['f']['k']=='m2' else '选好了' for i,x in enumerate(S) if x and (x['f']['k']=='self' or x['f']['k']=='m2' and x['f'].get('w'))}; assert len(wt)==2
G.page('英语_PartC导图.html','Part C · Mind maps','第二单元 · 第 22～23 页','en2c-p',S,c,['pets','good','a_dog','chat','longdog','turt','a1','a2','a3','a4','a5','a6','monsters'],'第 22～23 页 · 画思维导图，说说友谊',wt)
st=lambda n,**k:dict(k='st',n=n,**k)
def para(n,big=0):   # 一段里的句子
    if n==1: return [st(1,s=1,key=q) for q in('fruit','fun','animals')]+[st(1,s=1,key=q,**(dict(big=b) if big else dict(ring=i))) for i,(q,b) in enumerate((('long body','snk'),('big mouth','shk'),('short legs','wtt')))]
    if n==2: return [st(2,s=1,key=q) for q in('friends','fruit friends')]+[st(2,s=1,key=q,**(dict(big=b) if big else dict(ring=i))) for i,(q,b) in enumerate((('dance','ban'),('sing','ora'),('talk','che')))]
    if n==3: return [st(3,s=1,key='act as'),st(3,s=1,key='tall',rings=[[200,30,180,490],[50,170,130,340]]),st(3,s=1,key='fat',rings=[[560,120,280,390],[395,40,150,470]])]
    if n==4: return [st(4,s=1,key='write')]
    return [st(5,s=1,key='express'),st(5,s=1,key='fun')]
F=[dict(k='cov'),dict(k='five5')]+[f for n in range(1,6) for f in para(n)]+[dict(k='four4'),dict(k='four4',a=1)]; i0=len(F); H_={}
ASK=['长长的蛇，是用什么做的？','它们在做什么？','水果和蔬菜的衣服','你能拼出是什么词吗？','大家高兴得跳了起来']
_r=[r for r in L[sp:] if r[0]!='#'][2:21]; SEN={}; _k=0
for n,m in((1,6),(2,5),(3,3),(4,1),(5,2)): SEN[n]=_r[_k:_k+m]; _k+=m
NT={1:['with fruit　用水果','animal　动物'],2:['dance　跳舞','sing　唱歌','talk　说话'],3:['act as　扮成','tall 高　short 矮','fat 胖　thin 瘦'],4:['express　表达'],5:['ideas　想法','different ways　不同的办法']}
g_={1:.9,i0-2:4}
for n in range(1,6):
    H_[len(F)]=f'读第 {n} 段'; g_[len(F)]=3 if n in(1,2,4) else .5; p=para(n,1); F+=[st(n,ask=ASK[n-1])]+p+[st(n,note=NT[n])]+[st(n,you=1,n_=len(p)+1,lines=[r[2] for r in SEN[n]])]
H_[len(F)]='想一想'; g_[len(F)]=4; F+=[dict(k='pick3'),dict(k='pick3',ok=1),dict(k='endC',pic=1)]
S,c=build(L[sp:],F,{0:'水果真好玩',2:'整篇听一遍',i0-2:'水果可以做什么',**H_},g_)
G.page('英语_PartC短文.html','Part C · Reading time','第二单元 · 第 24～25 页','en2c-r',S,c,['f1','f2','f3','f4','f5','snk','shk','wtt','ban','ora','che','fdog'],'第 24～25 页 · Be creative! Have fun!')
u=list(dict.fromkeys(G.lack+lack)); print('缺录音',len(u),u[:6])
