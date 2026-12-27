# python3 -B 生成.py ：生成 ../英语_PartB单词.html 和 ../英语_PartB课文.html。录音有了自动接上，没有的先显示字幕
import re,os,json,sys,base; sys.dont_write_bytecode=True
import 音频 as au, 画人C as H
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; REC=HERE+'录音/'
src=open(HERE+'做PartB讲稿.py',encoding='utf-8').read(); X={}; exec(src[:src.index("R={'汤':")],X); L,W=X['L'],X['W']
who={'汤':0,'包':1,'男':2}; lack=[]
os.makedirs(HERE+'单音',exist_ok=True)
PIN='单音/拼一拼.m4a'
if not os.path.exists(HERE+PIN): au.save(au.level(list(au.pcm(au.Q+'N-14.mp3')),0),HERE+PIN)
def step(f,s='',id=None,j=0,gap=.35,d=None,file=None,**k):
    o=dict(s=s,j=j,f=f,gap=gap,id=id or '',board=re.sub('["<>&]','',s) or '画面',**k)
    p=file and HERE+file or id and REC+id+'.mp3'
    if p and os.path.exists(p): o['d'],o['lip'],o['times']=au.info(p,s); o['file']=file or '录音/'+id+'.mp3?v=%d'%os.path.getmtime(p)
    else:
        o['d']=d or round(1+len(re.findall('[\u4e00-\u9fff]',s))*.23+len(re.findall('[A-Za-z]+',s))*.38,2); o['lip']=''; o['times']=[round(.2+(o['d']-.6)*i/max(1,len(s)),2) for i in range(len(s))]; o['file']=None
        if id: lack.append(id); o['s']=s; o['wait_rec']=1
    return o
def wait(f,d): return step(f,f['you'] if isinstance(f.get('you'),str) else '轮到你读',d=round(d,1),gap=.2)
say=lambda s:s
# ---------------- 单词视频
CN=dict(after='在……后面',neighbour='邻居',girl='女孩',who='谁',boy='男孩',man='男人',woman='女人',Mr='先生',classmate='同班同学',he='他',English='英语',she='她',very='非常')
A71,A72,NEI=[270,290,620,480],[260,820,860,560],[0,0,760,430]; FAM=[110,60,960,800]
PIC=dict(after=('s71',[300,300,560,470]),neighbour=('nei',NEI),girl=('amy',[60,20,290,410]),who=('who',[0,0,430,430]),boy=('s8',[110,310,250,300]),man=('s8',[700,60,390,430]),woman=('s8',[530,130,250,330]),Mr=('lin',[70,20,440,400]),classmate=('cls',NEI),he=('mike',[60,20,290,410]),English=('book',[60,20,330,400]),she=('ms',[30,0,350,430]),very=('very',[20,50,640,270]))
INTRO=dict(after=('s71',[-60,20,1360,760],[[360,420,180,350]]),neighbour=('nei',NEI,[]),girl=('s71',[-60,20,1360,760],[[360,420,180,350]]),who=('who',[-300,0,1030,430],[]),boy=('s8',FAM,[[136,320,220,520]]),man=('s8',FAM,[[716,70,350,780]]),woman=('s8',FAM,[[524,136,236,700]]),Mr=('lin',[-120,0,800,430],[]),classmate=('cls',NEI,[]),he=('mike',[-140,0,680,440],[]),English=('book',[-150,10,740,400],[]),she=('ms',[-200,0,800,430],[]),very=('very',[-40,40,760,290],[]))
SENT=dict(after=('s71',[250,290,640,480],[]),neighbour=('s72',[160,820,960,550],[]),girl=('s71',[60,290,840,480],[[360,420,180,350]]),who=('s71',[60,290,840,480],[[360,420,180,350]]),boy=INTRO['boy'],man=INTRO['man'],woman=INTRO['woman'],Mr=INTRO['man'],classmate=('cls',NEI,[]),he=('mike',[-140,0,680,440],[]),English=('ms',[-200,0,800,430],[]),she=('ms',[-200,0,800,430],[]),very=('ms',[-200,0,800,430],[]))
WORDS=[]
for wd,mean,ph,ch,tip,lead,q,s,z,pic in W:
    disp=[];ipa=[]
    if ph:
        ci=0;left=ch[0][0];pend=[]
        for pi,(x,p) in enumerate(ph):
            base_=x.split('_')
            while not left: ci+=1; left=ch[ci][0]
            disp.append([base_[0],ci,pi]); left=left[len(base_[0]):]; ipa.append([p.replace('ɫ','l'),ci])
            if len(base_)>1: pend=[base_[1],ci,pi]
        if pend: disp.append(pend)
        assert ''.join(d[0] for d in disp)==wd,(wd,disp)
    WORDS.append(dict(w=wd,cn=CN[wd],pic=PIC[wd],disp=disp,ipa=ipa,n=len(ch),chunks=[[c,p,i] for i,(c,p) in enumerate(ch)],show=0 if ph else 1))
def words():
    it=iter([r for r in L[:next(i for i,r in enumerate(L) if r[0]=='#' and r[1].startswith('视频二'))] if r[0]!='#']); S=[None]; chs=[[1,'开始']]
    r=next(it); S.append(step(dict(k='cards'),r[2],r[0],pop=1)); r=next(it); S.append(step(dict(k='page',n=7),r[2],r[0]))
    for i,(wd,mean,ph,ch,tip,lead,q,s,z,pic) in enumerate(W):
        p,vb,rg=INTRO[wd]; chs.append([len(S),wd]); r=next(it); S.append(step(dict(k='intro',w=i,p=p,vb=vb,rings=rg),r[2],r[0]))
        r=next(it); w1=step(dict(k='word',w=i),r[2],r[0],gap=.5); S.append(w1); dw=w1['d']
        next(it); S.append(step(dict(k='word',w=i,spell=1),'来，拼一拼。',file=PIN,gap=.25))
        if ph:
            next(it)
            for k,(x,pp) in enumerate(ph):
                a=au.sound(pp,HERE,REC); t=f"{x.replace('_','…')} /{pp.replace('ɫ','l')}/"
                if a: S.append(step(dict(k='word',w=i,hot=[k],spell=1),t,file=a[0],gap=.32 if k<len(ph)-1 else .5))
                else: S.append(step(dict(k='word',w=i,hot=[k],spell=1),t,d=.8,gap=.2)); lack.append('单音 '+pp)
        r=next(it); n=len(ch)+(1); st=step(dict(k='word',w=i,chunk=1,spell=1),' ＋ '.join(f'{c} /{p}/' for c,p in ch)+f' ＝ {wd}',r[0],gap=.4); st['cuts']=[round(st['d']*k/n,2) for k in range(n)]
        if st['file']:
            st['cuts'],ok=au.parts(REC+r[0]+'.mp3',n)
            if not ok: print('分块停顿没找全',r[0],st['cuts'])
        S.append(st); next(it); S.append(wait(dict(k='word',w=i,you=1),max(2,dw*1.3+.6)))
        if tip:
            r=next(it); _,pp,b=(tip.split('|')+['',''])[:3]; b=b.split('<br>'); hot=[k for k,(x,q2) in enumerate(ph or []) if q2==pp or (q2 or '').replace('ɫ','l')==pp][:1]
            if wd=='woman': hot=[2,3,4]
            if wd=='English': hot=[0]
            S.append(step(dict(k='word',w=i,hot=hot,tip=b),r[2],r[0],gap=.12 if pp else .4))
            if pp:
                a=au.sound(pp,HERE,REC); f=dict(k='word',w=i,hot=hot,tip=b)
                if a: S.append(step(f,f'/{pp}/',file=a[0],gap=.6))
                else: S.append(step(f,f'/{pp}/',d=.8)); lack.append('单音 '+pp)
        p,vb,rg=SENT[wd]; key='After' if wd=='after' else 'Who' if wd=='who' else 'She' if wd=='she' else 'He' if wd=='he' else wd
        r=next(it); S.append(step(dict(k='sent',w=i,p=p,vb=vb,rings=rg,show=0),r[2],r[0])); r=next(it)
        x=step(dict(k='sent',w=i,p=p,vb=vb,rings=rg,s=s,z=z,key=key),r[2],r[0],j=who[r[1]],gap=.5); S.append(x); next(it); S.append(wait(dict(k='sent',w=i,p=p,vb=vb,rings=rg,s=s,z=z,key=key,you=1),x['d']*1.35+1))
    chs.append([len(S),'连读一遍']); r=next(it); S.append(step(dict(k='cards'),r[2],r[0])); next(it); k=0
    for i,x in enumerate(W):
        k=next(m for m in range(k,len(S)) if S[m] and S[m]['s']==x[0]+'.' and S[m]['f'].get('w')==i); id=S[k]['id']; S.append(step(dict(k='cards',hot=i),x[0]+'.',id,gap=1.1))
    r=next(it); S.append(step(dict(k='bye'),r[2],r[0])); assert next(it,None) is None
    return S,chs
# ---------------- 课文视频
T7=[('Let me help. After you!','我来帮忙。您先请！'),('Thank you.','谢谢你。'),("You're welcome.",'不客气。'),("Who's that girl?",'那个女孩是谁？'),("That's our new neighbour, Amy.",'那是我们的新邻居，Amy。')]
T8=[('Hi, Zhang Peng!','你好，张鹏！'),('Hi!','你好！'),("Who's that man?",'那个男人是谁？'),("That's my new neighbour, Mr Lin.",'那是我的新邻居，林先生。')]
LD=['The man is my neighbour.','The woman is my neighbour.','Nice to see you.','How are you today?','The boy is my neighbour.','The girl is my neighbour.','Nice to see you too.',"Let's go out and play!"]
def talk(a,**k): return dict(k='talk',a=a,s=T7[a][0],z=T7[a][1],**k)
def text():
    R=[r for r in L[next(i for i,r in enumerate(L) if r[0]=='#' and r[1].startswith('视频二')):] if r[0]!='#']
    help2=[['Let me help.','我来帮忙。','Let me help'],['After you!','您先请！','After you']]; thx=[['Thank you.','谢谢你。','Thank you'],["You're welcome.",'不客气。',"You're welcome"]]; ask=[["Who's that girl?",'那个女孩是谁？',"Who's that"],["That's our new neighbour, Amy.",'那是我们的新邻居，Amy。',"That's"]]
    st=lambda rows:[[a,b] for a,b,_ in rows]
    e,b=B=(dict(k='book'),None); bk=lambda **k:dict(k='book',**k); ln1=[[0]]; ln2=[[0],[2]]
    F=[dict(k='page',n=7),dict(k='talk',both=1,ask='Amy 帮了谁？')]+[talk(i) for i in range(5)]+[dict(k='talk',show=0,rings=[[360,420,180,350],[550,365,225,400]]),talk(0),dict(k='lines',rows=help2),dict(k='lines',rows=st(help2),you=1),talk(1),talk(2),dict(k='lines',rows=thx,arrow=1),dict(k='lines',rows=st(thx),arrow=1,you=1),talk(3),talk(4),dict(k='lines',rows=ask),dict(k='lines',rows=st(ask),you=1)]
    C=lambda p,f=[],h=-1,**k:dict(k='choose',p=p,fill=f,hot=h,**k)
    F+=[C(1),C(1,['Let me help.'],0),C(1,['Let me help.'],1),C(2,flash=1),C(2,['After you.'],0),C(2,['After you.','Thank you.'],1),C(2,['After you.','Thank you.',"You're welcome."],2)]
    P=lambda a,**k:dict(k='p8',a=a,s=T8[a][0],z=T8[a][1],**k); sw=[["Who's that man?",'man','man'],["Who's that boy?",'boy','boy'],["Who's that _____?",'','问女士']]; sw2=[x[:2]+[''] for x in sw]
    F+=[dict(k='p8'),P(0),P(1),P(2),P(3),dict(k='p8',swap=sw),dict(k='p8',swap=sw2,you='轮到你说'),dict(k='p8',swap=sw2[:2]+[["Who's that woman?",'woman','']])]
    F+=[dict(k='hand',every=1)]+[dict(k='hand',**x) for x in (dict(a=0),dict(a=0,nod=1),dict(a=2),dict(a=2,nod=1),dict(a=1),dict(a=1,nod=1),dict(a=3),dict(all=1))]+[dict(k='list',rows=LD)]
    F+=[bk(),bk(p=0),bk(p=1),bk(p=1,ask='哪幅画里也说了 Canada？'),bk(p=1,q=1,links=[[0,1]]),bk(p=2,links=ln1),bk(p=3,links=ln1),bk(p=3,links=ln1,ask='等一会儿再连张鹏'),bk(p=4,links=ln1),bk(p=5,links=ln1),bk(links=ln1,ask='哪一位是大人？'),bk(p=4,q=2,links=[[0],[2,1]]),bk(p=2,links=ln2+[[1,1]]),bk(p=2,q=0,links=ln2+[[1]]),bk(links=ln2+[[1]]),bk(links=ln2+[[1]],mum=1)]
    F+=[dict(k='write'),dict(k='write',a='Canada'),dict(k='write',a='Canada',b='teacher'),dict(k='bear'),dict(k='bear',lab=1),dict(k='bear',city='Beijing',ctry='China',cue=1),dict(k='end',rows=[['Let me help.','我来帮忙。','Let me help'],['After you!','您先请！','After you'],["Who's that …?",'那个人是谁？',"Who's that"]],done='去打卡')]
    assert len(F)==len(R),(len(F),len(R))
    heads={0:"Let's talk",19:'Choose and say',26:"Let's learn",34:'Listen and do',44:'Read and write',63:'写一写：你来自哪里'}; EX={19:3.6,22:5,29:.8,34:3,47:3,51:2.6,54:3,44:.8}
    S=[None]; chs=[]; W8={}
    for i,(r,f) in enumerate(zip(R,F)):
        if i in heads: chs.append([len(S),heads[i]])
        br=(r[4] or '').split('<br>')
        if f['k']=='hand' and r[2] and '一只手' not in r[3]: f['s'],f['z']=br[0],br[1]
        if f['k']=='book' and len(br)>1 and not f.get('ask'): f['z']=br[1]
        if r[1]=='等': S.append(wait(f,max(3.2,1.5*sum(x['d'] for x in S[-3:-1])*.45+1.5)) if i!=32 else wait(f,3)); continue
        x=step(f,r[2],r[0],j=who[r[1]],gap=EX.get(i,.45)); S.append(x)
        if r[2] in LD: W8[r[2]]=(r[0],x['d'])
        if i==43:
            for a in (0,2,4,6,1,3,5,7):
                m=a; s=LD[m]; id,d=W8[s]
                S.append(step(dict(k='list',rows=LD,i=m),s,id,gap=.3)); S.append(wait(dict(k='list',rows=LD,i=m,you=1),d*1.3+.8))
    return S,chs
# ---------------- 拼成网页
tpl=open(HERE+'../数学/数学_旋转.html',encoding='utf-8').read()
def rep(h,a,b,c=1):
    assert h.count(a)==c,(h.count(a),a[:80]); return h.replace(a,b)
def symbols(keys):
    out=[]; 
    for k in keys:
        c=(H.SC[k]() if k in H.SC else {'h_man':H.manH(1,H.BK,'#2a2326'),'h_woman':H.wavH(),'h_boy':H.boyH(),'h_girl':H.bunH()}[k]); out.append(f'<g id="art-{k}">{c}</g>')
    s=base.page(''.join(out),bg=0); s=re.sub(r'(id="|url\(#|href="#)(?!art-)(\w+)',r'\1z\2',s)
    return re.sub(r'^<svg[^>]*>','<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">',s)
def page(name,title,sub,key,S,chs,keys,pages,wt={}):
    h=tpl; i=h.index("const navy='#284465'"); j=h.index('function scene(n,t){'); k=h.index("const $=q=>document.querySelector(q)")
    scene=h[j:h.index('function title(',j)]; arrowf=h[h.index('const pathD='):h.index('function digits(')]
    v0=h.index('function svg(s,n){'); vsvg=h[v0:h.index('\n}\n',v0)+3]
    lesson=dict(title=title,key=key,end=len(S)-1,pages=pages,topic='',ex=[],ch=chs,q={},wait=wt,gaps={n:x['gap'] for n,x in enumerate(S) if x})
    J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
    js="const navy='#284465',sun='#efa525',pi=Math.PI;\n"+arrowf+scene+vsvg+'const WORDS='+J(WORDS)+';\n'+open('画面.js',encoding='utf-8').read()+open('画面C.js',encoding='utf-8').read()+'const lesson='+J(lesson)+';\nconst D='+J(S)+';\n'
    h=h[:i]+js+h[k:]
    m=h.index('const RATES'); e=h.index('\n',m); print('  外壳那一行', h[m:e][-120:]) if 0 else None; h=h[:m]+re.sub(r'(const RATES ?= ?\[[^\]]*\];?).*',r'\1',h[m:e])+h[e:]
    h=h.replace('#1766d6','#7440c4').replace('#f3f8ff,#dce9ff','#faf6ff,#e8dcfb').replace('#e3eefd','#efe7fb')
    h=rep(h,'class="vp sx"','class="vp en"'); h=rep(h,'vstage sx"','vstage en"'); h=rep(h,'<body class="sx">','<body class="en">'+symbols(keys))
    h=re.sub(r'<title>.*?</title>',f'<title>{title}</title>',h); h=h.replace('<h1>旋转</h1>',f'<h1>{title}</h1>').replace('第一单元 · 第 3 课',sub).replace('<b>旋转</b>',f'<b>{title}</b>'); h=h.replace('认识旋转 · 辨别方向 · 生活中的数学',pages); assert '旋转' not in h[:h.index('<script>')],re.findall('.{30}旋转.{20}',h[:h.index('<script>')])
    h=rep(h,'aud.src=path(n);aud.defaultPlaybackRate',"const mute=!D[n].file;if(!mute)aud.src=path(n);aud.defaultPlaybackRate")
    h=rep(h,'aud.play().catch(()=>{if(id===token&&run)fail()});loop();',"if(mute){phase='gap';rest=Math.max(0,D[n].d+delay-offset);tick=performance.now()}else aud.play().catch(()=>{if(id===token&&run)fail()});loop();")
    a=h.index('function caption(n,t){'); b=h.index('function paint(n,t',a); h=h[:a]+"function caption(n,t){const L=D[n].s.length>74;return (L?'<span style=\"font-size:.84em;line-height:1.25\">':'')+esc(D[n].s)+(L?'</span>':'')+(D[n].wait_rec?'　<small style=\"color:#ffcf6b;font-size:.7em\">（这一句待录音）</small>':'')}\n"+h[b:]
    h=rep(h,"girl.classList.toggle('speak',j&&amp>1)","girl.classList.toggle('speak',j===1&&amp>1)"); h=rep(h,'const show=j?','const show=j===1?'); h=rep(h,"j?'wow':'smile'","D[n].s.startsWith('轮到你')?'happy':'smile'")
    h=rep(h," area.append(btn(lesson.end?'课本上的题 · '+lesson.topic:'选题',()=>work(0,true),'pri'));\n",'')
    h=h.replace('.vp .vsub{font-weight:500;','.vp .vsub{font-weight:500;')
    open(HERE+name,'w',encoding='utf-8').write(h); print(name,len(h)//1024,'KB',len(S)-1,'步',round(sum(x['d']+x['gap'] for x in S[1:])/60,1),'分')
if __name__=='__main__':
    S,c=words(); page('英语_PartB单词.html','Part B · New words','第一单元 · 第 7～9 页','en1b-w',S,c,['s71','s72','s8','nei','who','lin','cls','book','ms','very','mike','amy'],'第 7～9 页 · 13 个单词')
    S,c=text(); wt={next(i for i,x in enumerate(S) if x and x['s'].startswith('下面请你拿出笔')):'我写好了'}
    page('英语_PartB课文.html',"Part B · Let's talk",'第一单元 · 第 7～9 页','en1b-t',S,c,['s71','s72','s8','s9','cs1','cs2','hand','h_man','h_woman','h_boy','h_girl','mm','bear'],"Let's talk, Let's learn, Read and write",wt)
    u=list(dict.fromkeys(lack)); print('缺录音',len(u),u[:12])
