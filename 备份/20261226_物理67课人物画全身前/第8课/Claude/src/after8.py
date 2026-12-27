# -*- coding: utf-8 -*-
# 第 8 课课后的全部文字、答案和录音编号。小测从讲稿的表里读
import re
from script8 import SL,ASK,PRAISE,FX,_m
QS=[]
_t=_m[_m.index('### 生活小测'):_m.index('### 知识卡')]; _P=['qcliff','qroom','qhouse','qtime','qnight','qear','qele','qthree','qsea']
for r in re.findall(r'\| (\d) (.+?) \| (.+?) \| (.+?) \| (.+?) \| .+? \|',_t):
    o=re.findall(r'(\**)[ABC] (.+?)(?:\*\*)?(?=　|$)',r[2]); QS.append(dict(q=r[1],o=[x[1] for x in o],a=[i for i,x in enumerate(o) if x[0]][0],h=r[3],ex=r[4],ph=_P[int(r[0])-1]))
assert len(QS)==9 and sorted(q['a'] for q in QS)==[0,0,0,1,1,1,2,2,2],[q['a'] for q in QS]
CARDS=[
 dict(p='echo',col='#c2410c',q='什么是回声？',k='弹回来的声音',s='声音【碰到东西】弹回来，又被我们听见。'),
 dict(p='near',col='#b91c1c',q='教室里为什么分不出回声？',k='墙太近',s='两声【混在一起】，分不出来。'),
 dict(p='soft',col='#be185d',q='什么东西弹回来的声音少？',k='又软又多孔的',s='窗帘、地毯，声音【钻进去】，弹回来的少。'),
 dict(p='far',col='#0f766e',q='回声怎样帮我们量远近？',k='看多久回来',s='回来得【越晚】，离得越远。别忘了是一个【来回】。'),
 dict(p='ultra',col='#6d28d9',q='什么是超声波？',k='太高，人听不见',s='一秒振动【超过两万次】，蝙蝠用它认路。'),
 dict(p='infra',col='#0369a1',q='什么是次声波？',k='太低，人听不见',s='一秒振动【不到二十次】，大象用它聊天。'),
 dict(p='sum',col='#0f766e',q='这节课，记住 3 件事',k='',s='',rows=[
  ['echo','回声','弹回来的声音','能量远近','#c2410c'],
  ['ultra','超声波','太高，听不见','蝙蝠用它认路','#6d28d9'],
  ['infra','次声波','太低，听不见','大象用它聊天','#0369a1']],
  rd='这节课，记住三件事。回声，是弹回来的声音。超声波，太高，听不见。次声波，太低，听不见。')]
SAYS=dict(
 e_hello='这个实验只在网页里做，把声音打开。', e_b0='点一点小朋友，朝山崖喊一声。', e_near='山崖近，一秒就回来了。', e_go='山崖退远了，再喊一声试试。', e_far='山崖远，三秒才回来！', p_no='别急，先跟着箭头，做这一步。',
 w_hello='在家做，屋里要安静，表的声音要小。', w_b0='点一点硬皮书，把它立好。', w_book='对着硬皮书，嘀嗒声听得清楚。', w_tow='换成软软的毛巾，再听一听。', w_low='对着毛巾，声音变小了！',
 c_hello='这个实验只在网页里做。洞里好黑，帮帮小蝙蝠。', c_b0='点一点蝙蝠，让它喊一声。', c_up='听到回声了！石头在上边。', c_ok='从下边飞，没撞上！', c_no='那里有石头，换一边。', c_dn='这回石头在下边，往哪边飞？', c_out='飞出来啦！',
 q_late='哪一次回声回来得晚？', q_late_y='山崖远，声音要跑更长的路，回来得就晚。', q_late_h='看看两条记录，哪一次秒表走得久？',
 q_how='回声是怎么来的？', q_how_y='声音碰到山崖弹回来，就是回声。', q_how_h='想想刚才的弧线，碰到山崖以后往哪边跑了？',
 q_more='哪一样把声音弹回来得多？', q_more_y='硬皮书又硬又平，弹回来的声音多。', q_more_h='看看两条声音条，哪一条长？',
 q_soft='毛巾为什么弹回来得少？', q_soft_y='毛巾软，小孔多，声音钻进去，弹回来的就少。', q_soft_h='想想窗帘和地毯，声音碰到它们会怎样？',
 q_know='蝙蝠怎么知道石头在上边？', q_know_y='石头把超声波弹回来，蝙蝠听到，就知道石头在哪儿。', q_know_h='想想刚才的弧线，碰到石头以后跑回了哪里？',
 q_why='蝙蝠在喊，我们为什么听不见？', q_why_y='超声波一秒振动超过两万次，人的耳朵听不见。', q_why_h='想想那把声音长尺，蝙蝠在哪一段？')
LABQ=dict(echo=[['q_late',['山崖近','山崖远'],1,'q_late_y','q_late_h'],['q_how',['声音碰到山崖弹回来','山崖自己会说话'],0,'q_how_y','q_how_h']],
 wall=[['q_more',['硬皮书','毛巾'],0,'q_more_y','q_more_h'],['q_soft',['毛巾颜色浅','毛巾软，有很多小孔'],1,'q_soft_y','q_soft_h']],
 cave=[['q_know',['听到石头弹回来的超声波','看见石头在发光'],0,'q_know_y','q_know_h'],['q_why',['它喊得太慢','它的声音太高'],1,'q_why_y','q_why_h']])
def num(x):
    x=int(x); d='零一二三四五六七八九'
    return d[x] if x<10 else ('' if x//10==1 else d[x//10])+'十'+(d[x%10] if x%10 else '')
def sp(s): # 念出来的写法
    s=re.sub(r' ?(\d+)℃ ?',lambda m:num(m[1])+'度',s); s=re.sub(r' ?(\d+) ?',lambda m:num(m[1]),s)
    return re.sub('[【】 ]','',s).replace('；','。')
REC=[]
def add(k,who,x,s=None):
    if x not in {r[2] for r in REC}: REC.append((k,who,x,s or sp(x)))
for c in SL:
    for id,w,l in c['L']: add('音效' if w=='x' else '视频',w,l)
for i in sorted(ASK): q=ASK[i]; [add('视频里的小题','t',x) for x in (q['q'],q['w'],q['r'])]
add('视频里的小题','t',PRAISE)
for i,q in enumerate(QS):
    q['k']='choice'; q['pk']='PH8'; q['rd']='第'+num(i+1)+'题。'+sp(q['q'])+''.join('ABC'[j]+'，'+sp(o)+'。' for j,o in enumerate(q['o']))
    add('小测读题','t',q['rd'],q['rd'])
for q in QS: add('小测提示','t',q['h']); add('小测讲解','t',q['ex'])
for c in CARDS: c.setdefault('rd',sp(c['k']+'。'+c['s'])); add('知识卡','t',c['rd'],c['rd'])
for k,v in SAYS.items(): add({'e':'实验一','w':'实验二','c':'实验三','p':'实验一','q':'实验后的小问题'}[k[0]],'t',v)
REC=[('n%02d'%(i+1) if i<99 else 'n%d'%(i+1),)+r for i,r in enumerate(REC)]
assert [r[0] for r in REC[:57]]==[l[0] for c in SL for l in c['L']]
if __name__=='__main__':      # 出录音清单
    import os; H=os.path.dirname(os.path.abspath(__file__))+'/../../'; B='/Users/yulan/协作/三下预习/'
    h=open(B+'新界面预览/index.html',encoding='utf-8').read(); K=set(re.findall(r'"([^"\\]+)": "[\w./]+\.(?:mp3|wav)\?v=',h[h.index('window.PH3 = '):h.index('// 三课的小测各用各的画')]))
    D=B+'施工方案/物理第8课/录音/'; N={'j':'包子','t':'汤圆'}; Z=[r for r in REC if r[2]!='x' and r[3] not in K]
    top=f'物理第 8 课录音清单，{len(Z)} 句。汤圆用 Zephyr，包子用 Leda，声音、音量、格式和 {B}施工方案/物理第6课/录音/ 里的 j01.mp3（包子）、j03.mp3（汤圆）一样。没列出的编号不用录。\n每句一个 mp3，文件名就是编号，放进 {D} 。已有的文件不动。\n只念冒号后面的字，不改、不加、不漏。稍慢，像给三年级孩子讲课，包子好奇、活泼。读小测题时，题目念完停一下，A、B、C 每个选项之间也停一下。A、B、C 念英文字母。\n读音：嗡嗡 wēng wēng，蝙蝠 biān fú，山崖 shān yá，弹回来的弹 tán，混在一起的混 hùn，分得清、听得见的得 de，超声波 chāo shēng bō，次声波 cì shēng bō，频率 pín lǜ，振动 zhèn dòng，长尺 cháng chǐ，嘀嘀 dī dī，嘀嗒 dī dā，几公里 jǐ gōng lǐ，悄悄话 qiāo qiao huà，还是的还 hái，一嗓子 yì sǎng zi。最后一句 x_wei：包子高高兴兴地朝远处喊一声“喂——”，约 0.8 秒，喊得亮，不要回声，前后不留空。\n\n'
    open(H+'录音清单.txt','w',encoding='utf-8').write(top+'\n'.join(f'{r[0]}（{N[r[2]]}）：{r[4]}' for r in Z)+'\nx_wei（包子）：喂——\n'); print(len(REC),len(Z))
