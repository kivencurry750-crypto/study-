# -*- coding: utf-8 -*-
# python3 -B 生成B.py ：生成 ../英语_PartB单词.html、_PartB课文.html。公共部分取自 生成A.py，录音有了自动接上
src=open('/Users/yulan/协作/三下预习/施工方案/第二单元/英语/做页面/生成A.py',encoding='utf-8').read()
def cut(a,b): return src[src.index(a):src.index(b)]
def rep(s,*L):
    for a,b in L: assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
    return s
__file__='/Users/yulan/协作/三下预习/施工方案/第二单元/英语/做页面/生成B.py'
exec(rep(src[:src.index('VB=[0,0')],('import 画A as H','import 画B as H'),('做PartA讲稿.py','做PartB讲稿.py'),("SY={p:'s_'+x for x,p,_ in X['SY']}","SY={p:'s_'+x for x,p,_ in X['SY']}; SY.update({'z':'s_z','ɔː':'s_aw','ɑː':'s_ah','ɔːr':'s_or','e':'s_e','aɪ':'s_igh','θ':'s_th','oʊ':'s_ow'})")))
VB=[0,0,1040,560]; S3=[0,0,300,300]; CH=[0,0,400,300]
CN=dict(her='她；她的',gift='礼物',picture='图画',card='贺卡',sing='唱歌',dance='跳舞',face='脸',all='全部，都',so='这么',talk='说话',song='歌',much='许多'); CN['or']='或者'
PIC=dict(her=('mumc',VB),gift=('gifts',VB),picture=('l1',[300,60,440,500]),card=('l2',[230,372,560,188]),sing=('l3',[560,0,420,330]),dance=('l3',[410,200,210,360]),face=('wface',[250,0,540,480]),all=('body',[340,40,360,500]),so=('hearts',[90,70,860,430]),talk=('talk',VB),song=('choir',CH),much=('much',[340,80,360,440])); PIC['or']=('orr',[0,60,1040,440])
R=dict(her=[],gift=[[176,204,412,250],[600,64,330,270]],picture=[[370,360,310,196]],card=[[244,374,524,180]],sing=[],dance=[[424,210,180,346]],face=[[340,20,360,420]],all=[[446,60,140,150],[380,214,300,320]],so=[],talk=[],song=[],much=[]); R['or']=[]
IV={k:VB for k in CN}; IV['song']=[-120,0,640,300]
SENT=dict(her=('b3',VB,[]),gift=('b3',VB,[[226,8,536,258]]),picture=('l1',VB,[]),card=('l4',[0,100,1040,460],[]),sing=('l4',[0,100,1040,460],[]),dance=('kids',VB,[]),face=('body',VB,[]),all=('kids',VB,[]),so=('ph2',S3,[]),talk=('talk',VB,[]),song=('choir',CH,[]),much=('ph2',S3,[])); SENT['or']=('orr',VB,[])
KEY=dict(gift='gifts',dance='Dance')
z_=H.zip_
H.SC['sqr']=lambda: z_(200,210,1)
body=rep(cut('WD=[]','da=lambda'),("dict(k='pageA',n=16)","dict(k='pageB',n=19)"),
 ("nx(); S.append(step(dict(k='word',w=i,spell=1),'来，拼一拼。',file=G.PIN,gap=.25)); nx()\n","one=len(ph)==1\n        if one: r=nx(); S.append(step(dict(k='word',w=i,hot=[0],spell=1),r[2],r[0],gap=.12))\n        else: nx(); S.append(step(dict(k='word',w=i,spell=1),'来，拼一拼。',file=G.PIN,gap=.25)); nx()\n"),
 ("        r=nx(); n=len(ch)+1; st=step(","        if not one: r=nx(); n=len(ch)+1; st=step("),
 ("st['cuts']=[round(st['d']*k/n,2) for k in range(n)]\n        if st['file']:","st['cuts']=[round(st['d']*k/n,2) for k in range(n)]\n        if not one and st['file']:"),
 ("        S.append(st); nx(); S.append(wait(","        if not one: S.append(st)\n        nx(); S.append(wait("))
body=rep(body,("if q2==pp][-1:]","if q2==pp][-1:] if pp else {'gift':[2,3],'song':[1]}.get(wd,[])"))
exec(body.replace("re.match(r'[ap]","re.match(r'[bd]"))
da=lambda p,a=-1,**k:dict(k='da',p=p,a=a,**k); T=[r for r in L[V[1]:] if r[0]!='#']; ro=lambda *x,**k:dict(k='rowsA',rows=[list(a) for a in x],**k)
def text():
    F=[dict(k='pageB',n=19,big=['How do we show our feelings?','怎样表达自己的感情？']),da('b1',0,s=1),da('b1',1,s=1),da('b2',0,s=1),da('b2',1,s=1),da('b3',0,s=1,rings=[[226,8,536,258]]),da('b3',1,s=1)]
    F+=[da('b1',n=0,rings=[[60,140,290,400]]),da('b1',0,s=1),ro(['Love you!','爱你！','Love you!'],heart=1),ro(['Bye, Mum. Love you!','再见，妈妈。爱你！','Love you!'],you=1),da('b1',1,s=1),da('b2',0,s=1),ro(['often','常常','often'],['that → Love you!','就是 John 刚才那句','that','吴斌斌说的'])]
    F+=[da('b2',1,s=1),ro(['Yes, I do.','是的。','Yes'],['What about you?','你呢？','you','再问问']),ro(['Do you often say that to your mum?','你常常对妈妈说这句话吗？','often'],['Yes, I do. What about you?','是的，我常说。你呢？','Yes, I do.'],you=1,n_=3)]
    F+=[da('b3',0,s=1,rings=[[226,8,536,258]]),ro(["No, I don't.",'不。',"No, I don't."],['I often …','我常常……','often','他常常'],gifts=1),ro(["No, I don't. I often make her gifts.",'不，我不常说。我常常给她做礼物。','often'],you=1,n_=2),da('b3',1,s=1),dict(k='both')]
    F+=[dict(k='tab'),dict(k='tab',s=1),dict(k='tab',prog=1),da('surv',n=0,rings=[[404,394,192,152]]),da('surv',0,s=1),da('surv',1,s=1),dict(k='tab',marks=1),dict(k='tab',hug=1)]
    F+=[dict(k='pageB',n=20,big=['Mum, we love you!','妈妈，我们爱你！'])]+[dict(k='fam',i=i) for i in range(3)]+[dict(k='fam',you=1,n_=3),da('l4',0,s=1),da('l4',1,s=1),ro(["Let's ______.",'我们来……吧。',"Let's"]),ro(["Let's draw a picture.",'我们来画一幅画吧。','draw a picture'])]
    F+=[dict(k='song0')]+[dict(k='song',c=4,i=i) for i in range(6)]+[dict(k='song',c=4)]
    F+=[dict(k='rd')]+[dict(k='rd',i=i) for i in range(7)]+[ro(['express','表达：把心里想的，让别人知道','express'],['Expressing yourself','表达自己（单元的名字）','Express','单元名字']),dict(k='num',q=0),dict(k='num',q=1,cue='第二张'),dict(k='num',q=2,pre=[1],cue='第三张'),dict(k='num',q=3,pre=[1,4],cue='最后一张')]
    F+=[dict(k='wr'),dict(k='wr',ans=1),dict(k='sq'),dict(k='sq',s=1),dict(k='sq',blank=1),dict(k='sq',blank=1,ex=1),dict(k='endB')]
    for f in F:
        if f['k']=='sq': f.update(txt=f.pop('s',0))
    return run(T,F,{0:"Let's talk",7:'一句一句看',22:'做个小调查',30:"Let's learn",39:'歌谣',47:'读短文',56:'给照片标号',60:'写一写'},{37:4,28:3,56:4,57:4,58:3,60:6,64:6},{46:(4,[r[0] for r in T[40:46]])})
JS=[open(O1+'做页面/画面.js',encoding='utf-8').read(),'const cards0=K.cards;'+open('做页面/画面A.js',encoding='utf-8').read()+'K.cards=cards0;'+open('做页面/画面B.js',encoding='utf-8').read().replace(' sq({s,blank',' sq({txt:s,blank')]
exec(cut('class _F','BIG=['))
used=lambda S,x=():list(dict.fromkeys([f['p'] for q in S if q for f in[q['f']] if 'p' in f]+[w['pic'][0] for w in WD]*bool(x==1)+list(x if x!=1 else [])))
S,c=words(); G.page('英语_PartB单词.html','Part B · New words','第二单元 · 第 19～21 页','en2b-w',S,c,used(S,1)+[k for k in('b1','b2','b3') if k not in used(S,1)],'第 19～21 页 · 13 个单词')
S,c=text(); wt={i:'写好了' for i,x in enumerate(S) if x and x['f']['k'] in('wr','sq') and (x['f'].get('blank') or x['f']['k']=='wr') and not x['f'].get('ans') and not x['f'].get('ex')}
G.page('英语_PartB课文.html',"Part B · Let's talk & Let's learn",'第二单元 · 第 19～21 页','en2b-t',S,c,['b1','b2','b3','gifts','surv','ic0','ic1','ic2','ic3','l1','l2','l3','l4','kids','ph1','ph2','ph3','ph4','corgi','sqr','talk'],"Let's talk, Let's learn, Read and write",wt)
u=list(dict.fromkeys(lack)); print('缺录音',len(u),u[:6])
