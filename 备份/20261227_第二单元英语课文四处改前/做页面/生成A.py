# python3 -B 生成A.py ：生成 ../英语_PartA单词.html、_PartA课文.html、_PartA拼读.html。录音有了自动接上
import sys,os,re,io,contextlib; sys.dont_write_bytecode=True
O1='/Users/yulan/协作/三下预习/施工方案/第一单元/英语/'; ME=os.path.dirname(os.path.abspath(__file__)); H2=os.path.dirname(ME)+'/'
sys.path.insert(0,ME); import 画A as H; import 生成 as G, 音频 as au
G.H=H; G.HERE=H2; REC=G.REC=H2+'录音/'; os.makedirs(H2+'单音',exist_ok=True)
if not os.path.exists(H2+G.PIN): au.save(au.level(list(au.pcm(au.Q+'N-14.mp3')),0),H2+G.PIN)
_=os.getcwd(); os.chdir(H2); X={}
with contextlib.redirect_stdout(io.StringIO()): exec(open('做PartA讲稿.py',encoding='utf-8').read(),X)
L=X['L']; W=X['W']; SY={p:'s_'+x for x,p,_ in X['SY']}
import 加中文 as ZW; ZW.hook(G); SY.update(ZW.SY); G.PIN=G.PIN
if 'W' in X: W=ZW.uk(X['W'])
def sound(p):
    if p in SY: au.NEW[p]=SY[p]; return au.sound(p,H2,REC)
    if p=='ʌ' and 'ʌ' not in au.OLD and 'ʌ' not in au.NEW:
        for c in('S-uh_','S-u','S-uh'):
            if c in au.PICK: au.OLD['ʌ']=c; break
    return au.sound(p,H2,O1+'录音/')
def fx(st,i):   # 分块录音里不纯的那一块换过的，用 录音_换音/
    f='录音_换音/'+i+'.m4a'
    if os.path.exists(H2+f): st['d'],st['lip'],st['times']=au.info(H2+f,st['s']); st['file']=f+'?v=%d'%os.path.getmtime(H2+f)
step,wait,lack,who=G.step,G.wait,G.lack,G.who
VB=[0,0,1040,560]; PV=[0,0,300,380]; DOG=[400,290,400,260]
CN=dict(has='（它）有',long='长的',body='身体',short='短的；矮的',leg='腿',right='对的',fat='胖的',thin='瘦的',slow='慢的',love='爱',tail='尾巴')
PIC=dict(has=('d1',DOG),long=('d1',DOG),body=('d1b',DOG),short=('d1l',DOG),leg=('d1l',DOG),right=('d1ok',[690,120,300,230]),fat=('pf',PV),thin=('pt',PV),slow=('pu',PV),love=('girlH',[240,40,640,500]),tail=('pr',PV))
R=dict(has=[[440,340,300,190]],long=[[520,410,190,80]],body=[[520,410,190,80]],short=[[526,474,180,56]],leg=[[526,474,180,56]],right=[],fat=[],thin=[],slow=[],love=[],tail=[[2,260,62,66]])
IV=dict(has=[0,52,1040,508],long=[360,280,460,262],body=[360,280,460,262],short=[400,330,380,216],leg=[400,330,380,216],right=[440,110,600,312],fat=[-130,0,560,380],thin=[-130,0,560,380],slow=[-130,0,560,380],love=[0,40,1040,508],tail=[-130,0,560,380])
CAT='oldcat'; SENT=dict(has=('d1',VB,[]),long=(CAT,VB,[[720,60,220,320]]),body=('d1',VB,[]),short=(CAT,VB,[[330,430,460,80]]),leg=(CAT,VB,[[330,430,460,80]]),right=('d1ok',[280,110,760,428],[]),fat=(CAT,VB,[]),thin=('pair',[0,0,640,380],[]),slow=(CAT,VB,[]),love=('girlR',VB,[]),tail=('girlR',VB,[]))
H.SC['pair']=lambda: f'<svg x="0" y="0" width="300" height="380" viewBox="0 0 300 380">{H.pf()}</svg><svg x="340" y="0" width="300" height="380" viewBox="0 0 300 380">{H.pt()}</svg>'
_rg=lambda x,y,w,h:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="20" fill="none" stroke="#ef8a24" stroke-width="9"/>'
H.SC['d1b']=lambda: H.d1()+_rg(520,410,190,80)
H.SC['d1l']=lambda: H.d1()+_rg(526,474,180,56)
H.SC['d1ok']=lambda: H.d1()+H.E(960,190,44,44,'#1f9a4a')+H.P('M938 192L954 208L984 174','none','#fff',12)
KEY=dict(leg='legs',body='body')
WD=[]
for wd,mean,ph,ch,*_r in W:
    disp=[];ipa=[];ci=0;left=ch[0][0]
    for pi,(x,p) in enumerate(ph):
        while not left: ci+=1; left=ch[ci][0]
        assert left.startswith(x),(wd,x,left); disp.append([x,ci,pi]); left=left[len(x):]; ipa.append([p.replace('ɫ','l'),ci])
    assert ''.join(d[0] for d in disp)==wd; WD.append(dict(w=wd,cn=CN[wd],pic=PIC[wd],disp=disp,ipa=ipa,n=len(ch),chunks=[[c,p.replace('ɫ','l'),i] for i,(c,p) in enumerate(ch)],show=0,**({'str':1} if wd in('body','picture') else {})))
G.WORDS=WD
V=[i for i,r in enumerate(L) if r[0]=='#' and r[1].startswith('视频')]
def words():
    it=iter([r for r in L[:V[1]] if r[0]!='#']); S=[None]; chs=[[1,'开始']]; nx=lambda:next(it)
    r=nx(); S.append(step(dict(k='cards'),r[2],r[0],pop=1)); r=nx(); S.append(step(dict(k='pageA',n=16),r[2],r[0]))
    def snd(p,f,t,g):
        a=sound(p)
        if a: S.append(step(f,t,file=a[0],gap=g))
        else: S.append(step(f,t,d=.8,gap=g)); lack.append('单音 '+p)
    for i,(wd,mean,ph,ch,tip,lead,q,s,z,pic) in enumerate(W):
        p=PIC[wd][0]; chs.append([len(S),wd]); r=nx(); S.append(step(dict(k='intro',w=i,p=p,vb=IV[wd],rings=R[wd]),r[2],r[0],**({'cue':'legs' if 0 else wd})))
        r=nx(); w1=step(dict(k='word',w=i),r[2],r[0],gap=.5); S.append(w1); nx(); S.append(step(dict(k='word',w=i,spell=1),'来，拼一拼。',file=G.PIN,gap=.25)); nx()
        for k,(x,pp) in enumerate(ph): snd(pp,dict(k='word',w=i,hot=[k],spell=1),f"{x} /{pp.replace('ɫ','l')}/",.32 if k<len(ph)-1 else .5)
        r=nx(); n=len(ch)+1; st=step(dict(k='word',w=i,chunk=1,spell=1),' ＋ '.join(f"{c} /{p.replace('ɫ','l')}/" for c,p in ch)+f' ＝ {wd}',r[0],gap=.4); st['cuts']=[round(st['d']*k/n,2) for k in range(n)]
        if st['file']:
            fx(st,r[0])
            st['cuts'],ok=au.parts(H2+st['file'].split('?')[0],n)
            if not ok: print('分块停顿没找全',r[0],st['cuts'])
        S.append(st); nx(); S.append(wait(dict(k='word',w=i,you=1),max(2,w1['d']*1.3+.6)))
        if tip:
            r=nx(); _,pp,b=(tip.split('|')+['',''])[:3]; b=b.split('<br>'); hot=[k for k,(x,q2) in enumerate(ph) if q2==pp][-1:]
            S.append(step(dict(k='word',w=i,hot=hot,tip=b),r[2],r[0],gap=.12 if pp else .4))
            if pp: snd(pp,dict(k='word',w=i,hot=hot,tip=b),f"/{pp.replace('ɫ','l')}/",.6)
        sp,vb,rg=SENT[wd]; f=dict(k='sent',w=i,p=sp,vb=vb); r=nx(); S.append(step(dict(f,show=0),r[2],r[0])); r=nx(); f.update(rings=rg,s=s,z=z,key=KEY.get(wd,wd))
        x=step(dict(f,s='His ______ are short.') if wd=='leg' else f,r[2],r[0],j=who[r[1]],gap=.5); S.append(x)
        if wd=='leg': x['s']='听一听，是 leg，还是 legs？'; x['times']=[0]*len(x['s']); r=nx(); S.append(step(f,r[2],r[0]))
        nx(); S.append(wait(dict(f,you=1),x['d']*1.35+1))
    chs.append([len(S),'连读一遍']); r=nx(); S.append(step(dict(k='cards'),r[2],r[0])); nx()
    for i,x in enumerate(W): S.append(step(dict(k='cards',hot=i),x[0]+'.',next(q['id'] for q in S[1:] if q['s']==x[0]+'.' and q['f'].get('w')==i),gap=1.1))
    r=nx(); S.append(step(dict(k='bye'),r[2],r[0])); assert next(it,None) is None
    return S,chs
WID={r[2]:r[0] for r in L if re.match(r'[ap]\d',r[0]) and re.fullmatch(r'\w+\.',r[2])}
def run(R_,F,heads,gaps,chant):
    S=[None]; ch=[]; assert len(R_)==len(F),(len(R_),len(F))
    for i,(r,f) in enumerate(zip(R_,F)):
        if i in heads: ch.append([len(S),heads[i]])
        if r[1]=='等': S.append(wait(f,max(2.4 if f['k']=='bl' else 3.2,1.35*sum(x['d'] for x in S[-f.pop('n_',1):])+1.2))); continue
        if r[1]=='拼':
            for k,p in enumerate(r[2].split('，')):
                p=p.strip('/'); a=sound(p); g=dict(f,hot=k)
                if a: S.append(step(g,'/'+p+'/',file=a[0],gap=.35))
                else: S.append(step(g,'/'+p+'/',d=.8)); lack.append('单音 '+p)
            continue
        id=r[0] if r[0]!='重用' else WID[r[2]]; b=(r[4] or '').split('<br>')
        if f.get('s')==1: f['s'],f['z']=r[2],b[1]
        n=f.pop('twice',0)
        for q in range(n+1): S.append(step(f,r[2] if not n else '听一听，写数字',id,j=who[r[1]],gap=1 if q<n else gaps.get(i,.45)))
        if n:
            for x in S[-n-1:]: x['s']='听一听，写数字'; x['times']=[0]*len(x['s'])
        if 'snd' in f and f['k'] in('three','ee'):
            p=f['snd']; a=sound(p); S[-1]['gap']=.12; g=dict(f)
            if a: S.append(step(g,'/'+p+'/',file=a[0],gap=.6))
            else: S.append(step(g,'/'+p+'/',d=.8)); lack.append('单音 '+p)
        if i in chant:
            c,ids=chant[i]
            for k,(d_) in enumerate(ids):
                t=next(q[2] for q in L if q[0]==d_); x=step(dict(k='song',c=c,i=k),t,d_,gap=.25); S.append(x); S.append(wait(dict(k='song',c=c,i=k,you=1),x['d']*1.35+.9))
    return S,ch
da=lambda p,a=-1,**k:dict(k='da',p=p,a=a,**k); T=[r for r in L[V[1]:V[2]] if r[0]!='#']; P=[r for r in L[V[2]:] if r[0]!='#']
def text():
    so=lambda c,n:[dict(k='song',c=c,i=i) for i in range(n)]; A,B='d1','d2'; dog=[[440,330,310,206]]; pol=[[590,20,430,300]]
    two=[["That's right.",'说得对。','right']]; like=[['Do you like dogs?','你喜欢狗吗？',''],['Yes, I do.','是的，我喜欢。','Yes']]
    F=[dict(k='pageA',n=15,big=['Expressing yourself','表达自己'])]+so(1,6)+[dict(k='song',c=1),dict(k='pageA',n=16,big=['How do we describe things?','怎样说出一样东西的样子？'])]
    F+=[da(A,0,s=1),da(A,0,s=1,rings=dog),da(A,1,s=1),da(B,0,s=1),da(B,1,s=1),da(B,1,s=1),da(B,1,s=1,rings=pol),da(A)]
    F+=[da(A,0,s=1),da(A,0,s=1,rings=dog),dict(k='parts'),dict(k='rowsA',rows=[['I have a dog.','我有一只狗。','have','说自己'],['It has short legs.','它有短短的腿。','has','说它有什么']]),da(A,0,s='It has a long body and short legs.',z='它有长长的身体和短短的腿。',n_=1,you=0)]
    F[-1]=dict(k='rowsA',rows=[['It has a long body and short legs.','它有长长的身体和短短的腿。','has']],you=1)
    F+=[da(A,1,s=1),dict(k='rowsA',rows=two),dict(k='rowsA',rows=two,you=1),da(B,0,s=1),da(B,1,s=1),dict(k='rowsA',rows=[['Do you like …?','你喜欢……吗？','like'],['Yes, I do.','喜欢','Yes','就回答'],["No, I don't.",'不喜欢','No','不喜欢，就说']]),dict(k='rowsA',rows=like,you=1,n_=3)]
    F+=[da(B,1,s=1),da(B,1,s=1,rings=pol),da(B,zoom=1),dict(k='rowsA',rows=[['Dogs are friendly.','狗很友好。','friendly'],['They can help us too.','它们还能帮助我们。','help us']],you=1,n_=3)]
    F[-2].update(s='friendly 友好的　　help us 帮助我们',z='')
    five=lambda **k:dict(k='five',**k)
    F+=[five(),five(s="It's orange.",z='它是橙色的。',who=0),five(lit=[1,3]),five(s='It has a long tail and big ears.',z='它有长长的尾巴和大大的耳朵。',who=0),five(s="It's the fox.",z='是狐狸。',who=1,lit=[3],rings=1),five(only=1,blank=1),five(only=1,ans=1)]
    F+=[dict(k='pageA',n=17,big=['Pet Show','宠物展'])]+[dict(k='petA',i=i,lab=w,z=CN[w]) for i,w in((0,'long'),(0,'short'),(1,'fat'),(2,'thin'),(3,'slow'))]
    ear=[['long ears','两只耳朵，后面加 s','ears'],['a short tail','一条尾巴，前面加 a','a']]
    F+=[dict(k='rab'),dict(k='rab',s=1),dict(k='rab',s=1),dict(k='rowsA',rows=ear),dict(k='rowsA',rows=[['I love my rabbit.','我爱我的兔子。','love'],['It has long ears and a short tail.','它有长长的耳朵和短短的尾巴。','has']],you=1,n_=3)]
    F+=[dict(k='cat0')]+so(2,6)+[dict(k='song',c=2),dict(k='endA')]
    ids=lambda a,b:[r[0] for r in T[a:b]]
    return run(T,F,{0:'歌谣',8:"Let's talk",16:'一句一句看',33:'说一说，选一选',40:"Let's learn",51:'老猫的歌谣'},{36:3,38:4,33:.8},{7:(1,ids(1,7)),58:(2,ids(52,58))})
def spell():
    F=[dict(k='sp0'),dict(k='three',snd='iː'),dict(k='who3')]+[dict(k='song',c=3,i=i) for i in range(4)]+[dict(k='song',c=3),dict(k='tags')]
    for c in('be','he','me','she','we'): F+=[dict(k='bl',c=c),dict(k='bl',c=c,all=1),dict(k='bl',c=c,all=1,you=1)]
    F+=[dict(k='tags',cue='听一听，写数字')]+[dict(k='tags',cue='听一听，写数字',twice=1) for _ in range(5)]+[dict(k='tags',num=1),dict(k='tags',cue='上课时，听老师的录音')]
    F+=[dict(k='ee',n=1,snd='e'),dict(k='ee',n=2,snd='iː')]
    for q in range(4): F+=[dict(k='pick',q=q),dict(k='pick',q=q,ans=1)]
    F+=[dict(k='sum')]
    return run(P,F,{0:'-e 读什么',2:'歌谣',8:'拼一拼',24:'听一听，写数字',32:'圈一圈，写一写'},{**{25+i:3 for i in range(5)},**{34+2*i:4 for i in range(4)}},{7:(3,[r[0] for r in P[3:7]])})
# 三个画面 js 拼在一起
JS=[open(O1+'做页面/画面.js',encoding='utf-8').read(),open('做页面/画面A.js',encoding='utf-8').read()]
class _F(io.StringIO): pass
_o=open
def fake(f,*a,**k):
    if f=='画面.js': return io.StringIO(JS[0])
    if f=='画面C.js': return io.StringIO(JS[1])
    return _o(f,*a,**k)
G.open=fake
BIG=['d1','d2']
S,c=words(); G.page('英语_PartA单词.html','Part A · New words','第二单元 · 第 16～17 页','en2a-w',S,c,['d1','d1b','d1l','d1ok','d2','girlH','girlR','oldcat','pair','pr','pf','pt','pu'],'第 16～17 页 · 11 个单词')
S,c=text(); G.page('英语_PartA课文.html',"Part A · Let's talk & Let's learn",'第二单元 · 第 15～17 页','en2a-t',S,c,['kids','d1','d2','guess','an0','an1','an2','an3','an4','pet','girlR','oldcat'],"Let's talk, Let's learn, Listen and chant")
S,c=spell(); wt={next(i for i,x in enumerate(S) if x and x['s'].startswith('拿出笔')):'准备好了'}
G.page('英语_PartA拼读.html',"Part A · Let's spell",'第二单元 · 第 18 页','en2a-p',S,c,['happy','sing','point','bed','flam'],"第 18 页 · 末尾的 e",wt)
u=list(dict.fromkeys(lack)); print('缺录音',len(u),u[:12])
