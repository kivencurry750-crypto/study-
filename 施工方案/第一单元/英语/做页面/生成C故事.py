# python3 -B 生成C故事.py ：生成 ../英语_PartC故事.html。每句英文后面汤圆用中文讲（kevin 2026-12-26 同意）
import 生成 as G; from 生成 import *
import json
E={'r03':(2,"Zoom, look! This book is so cool!"),'r04':(2,'Wow!'),'r05':(0,'Welcome to Russia! Where are you from?'),'r06':(2,"We're from China."),'r07':(2,"Hello! I'm Zip. What's your name?"),'r08':(0,"Hi! I'm Ra. Nice to meet you."),'r09':(2,'Nice to meet you too.'),'r10':(2,"Bear, who's that?"),'r11':(0,"That's my neighbour, Beaver."),'r12':(2,"Look! Pandas! We're back in China!"),'r13':(2,'East or west, home is best!'),'r14':(2,'What a trip!'),'r15':(2,'What fun!')}
Q={a:b for a,b in re.findall(r'^(q\d\d)（汤圆）：(.*)$',open(HERE+'录音清单_故事新讲法.txt',encoding='utf-8').read(),re.M)}
S=[None]; ch=[]
def st(p,m,**k): return dict(k='st',p=p,m=m,**k)
def q(i,f,gap=.6): S.append(step(f,Q[i],i,gap=gap))
def r(i,f,gap=.5): S.append(step(f,E[i][1],i,j=E[i][0],gap=gap))
def h(n): ch.append([len(S),n])
h('神奇的书')
q('q01',st('r0',0,n=0,names=1)); r('r03',st('r0',0,n=1,a=0)); r('r04',st('r0',0,n=2,a=1))
q('q02',st('r0',0,n=2,act=[[0,'Zip',[1]],[1,'Zoom']],tag=[['so cool　太酷了','太酷'],['Wow!　哇！','哇']]))
q('q03',st('r1',1,frm='r0',at='飞进',n=0),.8)
h('第一页　俄罗斯')
q('q04',st('r1',1,n=0,rings=[[110,215,265,335,'大白熊']],tag=[['Russia　俄罗斯','俄罗斯']]))
r('r05',st('r1',1,n=1,a=0)); q('q05',st('r1',1,n=1,act=[[0,'欢迎',[0]],[0,'就问',[1]]]))
r('r06',st('r1',1,n=2,a=1)); q('q06',st('r1',1,n=2,act=[[1,'我们来自中国']],rings=[[555,170,330,300,'两个人']],tag=[["We're　我们是","We're"]]),.8)
h('第二页　埃及')
q('q07',st('r2',2,frm='r1',at='翻到',n=0,rings=[[620,160,400,390,'骆驼']],tag=[['Egypt　埃及','埃及']]))
r('r07',st('r2',2,n=1,a=0)); q('q08',st('r2',2,n=1,act=[[0,'介绍自己',[0]],[0,'再问',[1]]]))
r('r08',st('r2',2,n=2,a=1)); q('q09',st('r2',2,n=2,act=[[1,'它叫',[0]],[1,'见到',[1]]]))
r('r09',st('r2',2,n=3,a=2)); q('q10',st('r2',2,n=3,act=[[2,'Zoom']],tag=[['too　也','too']]),.8)
h('第三页　加拿大')
q('q11',st('r3',3,frm='r2',at='第三页',n=0,rings=[[730,150,290,400,'大棕熊'],[505,310,150,190,'小动物']],tag=[['Canada　加拿大','加拿大']]))
r('r10',st('r3',3,n=1,a=0,rings=[[505,310,150,190]])); q('q12',st('r3',3,n=1,act=[[0,'所以']],rings=[[505,310,150,190,'那是谁']],tag=[["who's that　那是谁",'那是谁']]))
r('r11',st('r3',3,n=2,a=1)); q('q13',st('r3',3,n=2,act=[[1,'大熊说']],rings=[[505,310,150,190,'河狸']],tag=[['neighbour　邻居','邻居']]),.8)
h('第四页　中国')
q('q14',st('r4',4,frm='r3',at='最后',n=0,hide=1,rings=[[675,300,310,190,'大熊猫']]),1.6)
r('r12',st('r4',4,n=1,a=0)); q('q15',st('r4',4,n=1,act=[[0,'看见大熊猫',[0]],[0,'就知道',[1]]],rings=[[675,300,310,190,'看见大熊猫']],tag=[['back　回来','back']]))
r('r13',st('r4',4,n=2,a=1)); q('q16',st('r4',4,n=2,act=[[1,'东边',[0]],[1,'还是自己',[1]],[1,'East',[0]]],tag=[['East　东','East'],['west　西','west 是']]),.8)
h('走出书本')
q('q17',st('r5',5,frm='r4',at='他们',n=0)); r('r14',st('r5',5,n=1,a=0)); q('q18',st('r5',5,n=1,act=[[0,'Zip']],tag=[['trip　旅行','trip']]))
r('r15',st('r5',5,n=2,a=1)); q('q19',st('r5',5,n=2,act=[[1,'Zoom']],tag=[['fun　好玩','真好玩']]),.8)
h('把故事连起来'); q('q20',dict(k='four',cue=1,zh=1),1)
h('再听一遍'); q('q21',st('r0',0,n=0))
for p,m,ids in (('r0',0,('r03','r04')),('r1',1,('r05','r06')),('r2',2,('r07','r08','r09')),('r3',3,('r10','r11')),('r4',4,('r12','r13')),('r5',5,('r14','r15'))):
    for a,i in enumerate(ids): r(i,st(p,m,n=a+1,a=a),.6)
q('q22',dict(k='four',end=1))
if __name__=='__main__':
    for x in S[1:]:                       # 画面里的触发词都要在台词里
        f=x['f']; cs=[c[1] for c in f.get('act',[])]+[c[4] for c in f.get('rings',[]) if len(c)>4]+[c[1] for c in f.get('tag',[])]+([f['at']] if 'at' in f else [])
        for c in cs: assert c in x['s'],(c,x['s'])
    page('英语_PartC故事.html','Part C · Reading time','第一单元 · 第 12～13 页','en1c-r',S,ch,['r0','r1','r2','r3','r4','r5'],'第 12～13 页 · Zip 和 Zoom 的书')
    print('缺录音',sorted(set(G.lack)))
