# python3 -B 生成C.py ：生成 ../英语_PartC海报.html；故事页见 生成C故事.py
import io,contextlib,os
import 生成 as G; from 生成 import *
d=os.getcwd(); os.chdir(HERE); X={}
with contextlib.redirect_stdout(io.StringIO()): exec(open('做PartC讲稿.py',encoding='utf-8').read(),X)
os.chdir(d); L=X['L']; sp=next(i for i,r in enumerate(L) if r[1].startswith('视频二')); G.lack.clear()
SWAP=[('现在轮到你。在纸上','n19'),('换成女孩 Mary','n18')]
# 英文念完，汤圆跟着说中文
TR=dict(p04=34,p05=35,p08=36,p09=37,p12=30,p14=33,p16=40,p17=41,p18=42,p19=43,p20=44,p24=45,p26=46,p27=47,p28=48,p30=49,p31=50,p32=51,p33=52)
def build(R,F,heads,gaps):
    R=[r for r in R if r[0]!='#']; assert len(R)==len(F),(len(R),len(F)); S=[None]; ch=[]
    for i,(r,f) in enumerate(zip(R,F)):
        if i in heads: ch.append([len(S),heads[i]])
        if r[1]=='等': continue            # 讲解视频不放“轮到你读”，都在打卡里读
        z=next((k for a,k in SWAP if r[2].startswith(a)),None)
        if z: r=(z,'汤',G.NEW[z],r[3],r[4])
        b=(r[4] or '').split('<br>')
        if f['k']=='sc' and f.get('a',-1)>=0 and 's' not in f and len(b)>1: f['s'],f['z']=r[2],b[1]
        S.append(step(f,r[2],r[0],j=who[r[1]],gap=.35 if r[0] in TR else gaps.get(i,.45)))
        if r[0] in TR: z='z%02d'%TR[r[0]]; S.append(step(f,G.NEW[z],z,gap=gaps.get(i,.6)))
    return S,ch
sc=lambda p,a=-1,**k:dict(k='sc',p=p,a=a,**k); po=lambda i,s,z,**k:dict(k='poster',i=i,s=s,z=z,**k); qa=lambda w,n,a=-1,**k:dict(k='qa',w=w,n=n,a=a,**k)
F=[dict(k='proj'),dict(k='proj',note=1),sc('c1',n=0,rings=[[938,200,94,220]]),sc('c1',0,n=1),sc('c1',1),dict(k='nest'),sc('c1',1,you=1,n_=2),sc('c2',n=0,note=['Thailand　泰国']),sc('c2',0,n=1),sc('c2',1),dict(k='pic',s='pineapple rice',z='菠萝饭'),
 sc('c3',n=0,blank=1,note=['吴斌斌请 John 先拿，说哪一句？']),sc('c3',0,n=1,blank=1),sc('c3',n=1,blank=1,note=['John 怎么回答？']),sc('c3',1,blank=1),dict(k='three',you=1),
 dict(k='poster'),po(0,"Hi! I'm Mary.|I'm from|the USA.",'你好！我是 Mary。|我来自美国。'),po(2,"Nihao!|I'm Linlin.|Welcome|to China!",'你好！我是林林。|欢迎来中国！'),po(1,"Sawat di kha!|I'm Malee.|I'm from|Thailand.",'你好！我是 Malee。|我来自泰国。'),po(3,"Hello! I'm Amy.|I'm from|the UK.",'你好！我是 Amy。|我来自英国。'),po(4,"Hi! I'm Mike.|I'm from|Canada.",'你好！我是 Mike。|我来自加拿大。'),
 po(2,'Welcome to China!','欢迎来中国！',zoom=1),po(2,'Welcome to China!','欢迎来中国！',zoom=1,you=1),dict(k='make'),
 qa('boy',0),qa('boy',1,0),dict(k='pos'),qa('boy',2,1),qa('boy',3,2),qa('boy',4,3),qa('girl',0,blank=1),qa('girl',1,0),qa('girl',2,1),qa('girl',3,2),qa('girl',4,3),dict(k='self'),dict(k='bye',end=1)]
S,c=build(L[:sp],F,{0:'美食节',2:'看图演一演',16:'做一张海报',25:'问一问，答一答',36:'这一单元学得怎么样'},{11:.9,13:.9,31:.8,2:.6})
wt={i:'选好了' for i,x in enumerate(S) if x and x['s'].startswith('这一单元快学完')}; assert len(wt)==1
page('英语_PartC海报.html','Part C · Food festival','第一单元 · 第 10～11 页','en1c-p',S,c,['c1','c2','c3','poster','monsters','pine'],'第 10～11 页 · 美食节海报',wt)
# 故事页由 生成C故事.py 生成
u=list(dict.fromkeys(G.lack)); print('缺录音',len(u),u[:12])
