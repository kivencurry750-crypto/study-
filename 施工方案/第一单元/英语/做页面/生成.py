# python3 -B 生成.py ：生成 ../英语_PartB单词.html 和 ../英语_PartB课文.html。录音有了自动接上，没有的先显示字幕
import re,os,json,sys,base; sys.dont_write_bytecode=True
import 音频 as au, 画人C as H
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; REC=HERE+'录音/'
src=open(HERE+'做PartB讲稿.py',encoding='utf-8').read(); X={}; exec(src[:src.index("R={'汤':")],X); L,W=X['L'],X['W']
# 英语里包子不出来，谁说话谁的气泡亮
who={'汤':0,'包':2,'男':2}; lack=[]
os.makedirs(HERE+'单音',exist_ok=True)
PIN='单音/拼一拼.m4a'
if not os.path.exists(HERE+PIN): au.save(au.level(list(au.pcm(au.Q+'N-14.mp3')),0),HERE+PIN)
def step(f,s='',id=None,j=0,gap=.35,d=None,file=None,**k):
    o=dict(s=s,j=j,f=f,gap=gap,id=id or '',board=re.sub('["<>&]','',s) or '画面',**k)
    up='录音_英式/' if id and os.path.exists(HERE+'录音_英式/'+id+'.mp3') else '录音/'
    p=file and HERE+file or id and HERE+up+id+'.mp3'
    if p and os.path.exists(p): o['d'],o['lip'],o['times']=au.info(p,s); o['file']=file or up+id+'.mp3?v=%d'%os.path.getmtime(p)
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
    WORDS.append(dict(w=wd,cn=CN[wd],pic=PIC[wd],disp=disp,ipa=ipa,n=len(ch),str=int(wd in ('after','neighbour','woman','classmate','English','very')),chunks=[[c,p,i] for i,(c,p) in enumerate(ch)],show=0 if ph else 1))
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
            st['cuts'],ok=au.parts(HERE+st['file'].split('?')[0],n)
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
        x=step(dict(k='sent',w=i,p=p,vb=vb,rings=rg,s=s,z=z,key=key),r[2],r[0],j=who[r[1]],gap=.5); x['gap']=.8; S.append(x); next(it)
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
NEW={a:b for a,b in re.findall(r'^(n\d+)：(.*)$',open(HERE+'录音清单_改.txt',encoding='utf-8').read(),re.M)}
NEW.update(re.findall(r'^(z\d+)：(.*)$',open(HERE+'录音清单_加中文.txt',encoding='utf-8').read(),re.M))   # 读完英文，跟着说中文
def text():
    T={r[0]:(r[2],who.get(r[1],0)) for r in L if re.match(r't\d+$',r[0])}; T.update({k:(v,0) for k,v in NEW.items()}); BY={v[0]:k for k,v in T.items() if k[0]=='t'}
    BB={r[2]:(r[0],who.get(r[1],0)) for r in L if re.match(r'b\d+$',r[0])}
    S=[None]; chs=[]
    def put(i,f,gap=.45):
        if i in T: s,j=T[i]
        else: s,(i,j)=i,BB[i]
        S.append(step(f,s,i,j=j,gap=gap))
    ch=lambda n:chs.append([len(S),n])
    for r in L:                      # 句子可能用的是单词视频里的录音
        if re.match(r'[bt]\d+$',r[0]): T.setdefault(r[0],(r[2],who.get(r[1],0)))
    ID={}
    for r in L:
        if re.match(r'[bt]\d+$',r[0]): ID.setdefault(r[2],[]).append(r[0])
    V=L[next(i for i,r in enumerate(L) if r[0]=='#' and r[1].startswith('视频二')):]; VI={}
    for r in V:
        if r[0]!='#' and r[0]!='—': VI.setdefault(r[2],r[0])
    def line(s,f,gap=.45): put(VI[s],f,gap)
    help2=[['Let me help.','我来帮忙。','Let me help'],['After you!','您先请！','After you']]; thx=[['Thank you.','谢谢你。','Thank you'],["You're welcome.",'不客气。',"You're welcome"]]; ask=[["Who's that girl?",'那个女孩是谁？',"Who's that","Who's that"],["That's our new neighbour, Amy.",'那是我们的新邻居，Amy。',"That's","That's"]]
    ch("Let's talk"); put('t01',dict(k='page',n=7)); put('n01',dict(k='talk',both=1,ask='Amy 帮了谁？'),.6)
    for i in range(5): line(T7[i][0],talk(i))
    put('t08',dict(k='talk',show=0,rings=[[360,420,180,350],[550,365,225,400]]))
    line(T7[0][0],talk(0)); put('t09',dict(k='lines',rows=help2,pic=['s71',[250,290,640,480]]),.7); line(T7[1][0],talk(1)); line(T7[2][0],talk(2)); put('t10',dict(k='lines',rows=thx,arrow=1,pic=['s71',[250,290,640,480]]),.7); line(T7[3][0],talk(3)); line(T7[4][0],talk(4)); put('z01',dict(k='lines',rows=ask,pic=['s72',[160,820,960,550]]),.7)
    ch('Choose and say'); C=lambda p=0,f=[],h=-1,**k:dict(k='choose',p=p,fill=f,hot=h,**k)
    put('n02',C()); put('t15',C(h=0),.35); put('z30',C(h=0),.6); put('t16',C(h=1),.35); put('z31',C(h=1),.6); put('t13',C(h=2),.35); put('z32',C(h=2),.6); line('Thank you.',C(h=3),.35); put('z33',C(h=3),.8)
    put('n03',C(1,why=['抱着大箱子，要帮忙','3. Let me help.','选第三句'],pick=2,cue='选第三句')); put('t13',C(1,['Let me help.'],0),.6)
    put('n04',C(1,['Let me help.'],why=['别人帮了自己，说谢谢','4. Thank you.','说谢谢'],pick=3,cue='说谢谢')); line('Thank you.',C(1,['Let me help.','Thank you.'],1),.8)
    put('n05',C(2,why=['拉开门，请她先走','1. After you.','选第一句'],pick=0,cue='选第一句')); put('t15',C(2,['After you.'],0),.6)
    put('n06',C(2,['After you.'],why=['他开了门，说谢谢','4. Thank you.','选第四句'],pick=3,cue='选第四句')); line('Thank you.',C(2,['After you.','Thank you.'],1),.6)
    put('n07',C(2,['After you.','Thank you.'],why=['听到谢谢，说不客气',"2. You're welcome.",'选第二句'],pick=1,cue='选第二句')); put('t16',C(2,['After you.','Thank you.',"You're welcome."],2),.8)
    ch("Let's learn"); P=lambda a,**k:dict(k='p8',a=a,s=T8[a][0],z=T8[a][1],**k)
    put('t17',dict(k='p8')); line(T8[0][0],P(0)); line(T8[1][0],P(1)); put('z02',P(0,nx=[1,'张鹏也说']),.6); line(T8[2][0],P(2)); put('z03',P(2),.6); line(T8[3][0],P(3)); put('z04',P(3),.6)
    sw=lambda on,*c:[[s,w,c[i] if i<len(c) else '',z,on==i] for i,(s,w,z) in enumerate([["Who's that man?",'man','那个男人是谁？'],["Who's that boy?",'boy','那个男孩是谁？'],["Who's that woman?",'woman','那位女士是谁？']])]
    put('n08',dict(k='p8',swap=sw(-1,'','换成 boy','换成 woman')),.6); put('t21',dict(k='p8',swap=sw(2)),.35); put('z05',dict(k='p8',swap=sw(2)),.8)
    ch('Listen and do'); put('t22',dict(k='hand',every=1))
    zz={'The man is my neighbour.':'那位先生是我的邻居。','Nice to see you.':'见到你真高兴。','The boy is my neighbour.':'那个男孩是我的邻居。','Nice to see you too.':'见到你我也很高兴。','The woman is my neighbour.':'那位女士是我的邻居。','How are you today?':'你今天好吗？','The girl is my neighbour.':'那个女孩是我的邻居。',"Let's go out and play!":'我们出去玩吧！'}
    for h_,((s,z),f) in enumerate(zip(zz.items(),(dict(a=0),dict(a=0,nod=1),dict(a=2),dict(a=2,nod=1),dict(a=1),dict(a=1,nod=1),dict(a=3),dict(all=1)))): g_=dict(k='hand',s=s,z=z,**f); line(s,g_,.35); put('z%02d'%(6+h_),g_,.8)
    ch('Read and write'); bk=lambda **k:dict(k='book',**k); l1=[[0]]; l2=[[0],[2]]
    def rd(s,z,zoom,p,links,card=None,key=''): g_=bk(zoom=zoom,p=p,links=links,s=s,z=z,card=card,key=key); line(s,g_,.35); put('z%02d'%(14+p),g_,.7)
    put('n09',bk(half=['左边写了','右边有','我们读']),.6); rd('Mike is my classmate.','Mike 是我的同班同学。',0,0,[],('classmate','同班同学'),'classmate'); rd('He is from Canada.','他来自加拿大。',0,1,[],('Canada','加拿大'),'Canada')
    put('n10',bk(p=1,q=1,qc='右边')); put('t31',bk(p=1,q=1,links=[[0,1]]),.8)
    rd('Zhang Peng is my classmate.','张鹏是我的同班同学。',1,2,[],('classmate','同班同学'),'classmate'); rd('He is my neighbour too.','他也是我的邻居。',1,3,[],('neighbour','邻居'),'neighbour'); put('t34',bk(p=2,links=l1))
    rd('Miss White is my English teacher.','怀特老师是我的英语老师。',2,4,[],('teacher','老师'),'teacher'); rd('She is very nice.','她人非常好。',2,5,[],('very nice','非常好'),'very nice')
    put('n11',bk(p=4,q=2,qc='右边',links=l1)); put('t36',bk(p=4,q=2,links=[[0],[2,1]]),.35); put('z20',bk(p=4,q=2,links=[[0],[2]]),.8)
    put('n12',bk(p=2,q=0,qc='最上面',links=l2)); put('t38',bk(p=2,q=0,links=l2+[[1,1]]),.8)
    put('t39',bk(links=l2+[[1]])); put('t40',bk(mum=1),.35); put('z21',bk(mum=1),.8)
    ch('写一写'); W=lambda **k:dict(k='write',**k)
    put('n13',W()); put('z22',W(step=1)); put('z23',W(step=1,clue='from',cand=['Canada','China'],cue='Canada')); put('z24',W(step=1,clue='from',cand=['Canada'],cue='所以选',nb=1,nc='回到'),.4); put('t42',W(a='Canada',step=1),.35); put('z25',W(a='Canada',step=1),.8)
    put('z26',W(a='Canada',step=2)); put('z27',W(a='Canada',step=2,clue='English',cand=['teacher'],cue='所以选',nb=2,nc='还是看'),.4); put('t43',W(a='Canada',b='teacher',step=2),.35); put('z28',W(a='Canada',b='teacher',step=2),.8)
    ch('你来自哪里'); put('t44',dict(k='bear')); put('t45',dict(k='bear',lab=1),.8); put('t46',dict(k='bear',city='Beijing',ctry='China',cue=1),.35); put('z29',dict(k='bear',city='Beijing',ctry='China'),.8)
    put('t47',dict(k='end',rows=[['Let me help.','我来帮忙。','Let me help'],['After you!','您先请！','After you'],["Who's that …?",'那个人是谁？',"Who's that"]],done='去打卡'))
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
    S,c=text(); wt={}
    page('英语_PartB课文.html',"Part B · Let's talk",'第一单元 · 第 7～9 页','en1b-t',S,c,['s71','s72','s8','s9','cs1','cs2','hand','h_man','h_woman','h_boy','h_girl','mm','bear'],"Let's talk, Let's learn, Read and write",wt)
    u=list(dict.fromkeys(lack)); print('缺录音',len(u),u[:12])
