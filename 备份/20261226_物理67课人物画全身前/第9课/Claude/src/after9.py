# -*- coding: utf-8 -*-
# 第 9 课课后的全部文字、答案和录音编号。小测从讲稿的表里读
import re
from script9 import SL,ASK,PRAISE,FX,_m
QS=[]
_t=_m[_m.index('### 生活小测'):_m.index('### 知识卡')]; _P=['qline','qdrill','qpiano','qsign','qsleep','qmoto','qwall','qmuff','qphone']
for r in re.findall(r'\| (\d) (.+?) \| (.+?) \| (.+?) \| (.+?) \| .+? \|',_t):
    o=re.findall(r'(\**)[ABC] (.+?)(?:\*\*)?(?=　|$)',r[2]); QS.append(dict(q=r[1],o=[x[1] for x in o],a=[i for i,x in enumerate(o) if x[0]][0],h=r[3],ex=r[4],ph=_P[int(r[0])-1]))
assert len(QS)==9 and sorted(q['a'] for q in QS)==[0,0,0,1,1,1,2,2,2],[q['a'] for q in QS]
CARDS=[
 dict(p='tone',col='#0f766e',q='什么是乐音？',k='振动有规律',s='振动【有规律】，听起来悦耳。'),
 dict(p='noise',col='#b91c1c',q='什么是噪声？',k='振动没有规律',s='振动【没有规律】，听起来刺耳。'),
 dict(p='night',col='#6d28d9',q='好听的音乐，什么时候也算噪声？',k='打扰别人的时候',s='只要【打扰别人】休息、学习和工作，就算噪声。'),
 dict(p='ruler',col='#0369a1',q='声音的强弱用什么量？',k='分贝',s='睡觉不超过【50】，学习不超过【70】，护耳朵不超过【90】。'),
 dict(p='three',col='#c2410c',q='让噪声变小，有哪三站？',k='发出的地方、路上、耳朵',s='【少出声】，【路上拦】，【守住耳朵】。'),
 dict(p='way',col='#be185d',q='关窗户、立隔声屏障，是哪一站？',k='路上',s='声音已经发出来，在【路上】拦住它。'),
 dict(p='sum',col='#0f766e',q='这节课，记住 3 件事',k='',s='',rows=[
  ['noise','噪声','没有规律、刺耳','或者打扰别人','#b91c1c'],
  ['ruler','分贝','量声音的强弱','睡觉不超过 50','#0369a1'],
  ['three','三站','少出声，路上拦','守住耳朵','#c2410c']],
  rd='这节课，记住三件事。噪声，没有规律，听着刺耳，或者打扰别人。分贝，用来量声音的强弱。三站，少出声，路上拦，守住耳朵。')]
SAYS=dict(
 e_hello='在家也能做。手机放音乐，声音要轻轻的。', e_b0='点一点纸盒，盖住手机。', e_box='盖上纸盒，声音小了一点。', e_b1='再点一点厚毛巾。', e_tow='再包上厚毛巾，声音更小了！', p_no='别急，先跟着箭头，做这一步。',
 w_hello='在家做，请大人帮忙翻椅子、绑软布。轻轻推，椅子会变滑，不要坐上去，做完把布取下来。', w_b0='点一点椅子，推着它走一小段。', w_hard='硬硬的椅子脚磨着地，吱吱响。', w_shoe='给椅子穿上软鞋子。', w_b2='再推一推椅子，走同样的一段。', w_soft='轻多了！',
 c_hello='这个实验只在网页里做。外面好吵，帮帮小宝宝。', c_b0='点一点电钻，请叔叔晚点再钻。', c_drill='电钻停了，还有汽车声。', c_win='关上窗，不到五十分贝了。', c_cur='再拉上厚窗帘，四十分贝，宝宝睡着啦！',
 q_less='哪一次声音最小？', q_less_y='多拦一层，又是软软的厚毛巾，传出来的声音就更小。', q_less_h='看看两条记录，哪一条短？',
 q_box='盖盒子、包毛巾，是在哪一站拦声音？', q_box_y='手机照样在响，声音是在路上被拦住的。', q_box_h='手机还在放音乐，声音是在去耳朵的哪一段变小的？',
 q_shoe='穿上软鞋子以后，声音怎么样了？', q_shoe_y='软布垫在中间，椅子脚磨地时振动得轻，声音就小。', q_shoe_h='看看两条记录，后一条长还是短？',
 q_src='这是在哪一站想办法？', q_src_y='软布套在椅子脚上，让它少出声，这是第一站。', q_src_h='软布套在哪里？那里正是声音开始的地方。',
 q_fifty='想睡得好，声音不要超过多少分贝？', q_fifty_y='睡觉时，声音不要超过五十分贝。', q_fifty_h='想想视频里那支声音尺，小床放在哪个数旁边？',
 q_win='关窗户，是在哪一站拦声音？', q_win_y='汽车还在响，窗户在路上把声音挡住了。', q_win_h='汽车还在响吗？声音是在哪里被挡住的？')
LABQ=dict(box=[['q_less',['只盖纸盒','纸盒外面再包厚毛巾'],1,'q_less_y','q_less_h'],['q_box',['发出的地方','路上'],1,'q_box_y','q_box_h']],
 chair=[['q_shoe',['变小了','变大了'],0,'q_shoe_y','q_shoe_h'],['q_src',['发出的地方','耳朵'],0,'q_src_y','q_src_h']],
 baby=[['q_fifty',['五十','九十'],0,'q_fifty_y','q_fifty_h'],['q_win',['发出的地方','路上'],1,'q_win_y','q_win_h']])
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
    q['k']='choice'; q['pk']='PH9'; q['rd']='第'+num(i+1)+'题。'+sp(q['q'])+''.join('ABC'[j]+'，'+sp(o)+'。' for j,o in enumerate(q['o']))
    add('小测读题','t',q['rd'],q['rd'])
for q in QS: add('小测提示','t',q['h']); add('小测讲解','t',q['ex'])
for c in CARDS: c.setdefault('rd',sp(c['k']+'。'+c['s'])); add('知识卡','t',c['rd'],c['rd'])
for k,v in SAYS.items(): add({'e':'实验一','w':'实验二','c':'实验三','p':'实验一','q':'实验后的小问题'}[k[0]],'t',v)
REC=[('u%02d'%(i+1) if i<99 else 'u%d'%(i+1),)+r for i,r in enumerate(REC)]
assert [r[0] for r in REC[:58]]==[l[0] for c in SL for l in c['L']]
if __name__=='__main__':      # 出录音清单
    import os; H=os.path.dirname(os.path.abspath(__file__))+'/../../'; B='/Users/yulan/协作/三下预习/'
    h=open(B+'新界面预览/index.html',encoding='utf-8').read(); K=set(re.findall(r'"([^"\\]+)": "[\w./]+\.(?:mp3|wav)\?v=',h[h.index('window.PH3 = '):h.index('// 三课的小测各用各的画')]))
    D=B+'施工方案/物理第9课/录音/'; N={'j':'包子','t':'汤圆'}; Z=[r for r in REC if r[2]!='x' and r[3] not in K]
    top=f'物理第 9 课录音清单，{len(Z)} 句。汤圆用 Zephyr，包子用 Leda，声音、音量、格式和 {B}施工方案/物理第6课/录音/ 里的 j01.mp3（包子）、j03.mp3（汤圆）一样。没列出的编号不用录。\n每句一个 mp3，文件名就是编号，放进 {D} 。已有的文件不动。\n只念冒号后面的字，不改、不加、不漏。稍慢，像给三年级孩子讲课，包子好奇、活泼。读小测题时，题目念完停一下，A、B、C 每个选项之间也停一下。A、B、C 念英文字母。\n读音：乐音 yuè yīn，悦耳 yuè ěr，电钻 diàn zuàn，再钻、钻进去的钻 zuān，分贝 fēn bèi，强弱 qiáng ruò，消声器 xiāo shēng qì，隔声屏障 gé shēng píng zhàng，吱吱 zhī zhī，空隙 kòng xì，磨着地的磨 mó，数字的数 shù，量一量、量声音的量 liáng，音量的量 liàng，一直待在的待 dāi，少出声的少 shǎo，嘘 xū，盖住的盖 gài，重复 chóng fù。\n\n'
    open(H+'录音清单.txt','w',encoding='utf-8').write(top+'\n'.join(f'{r[0]}（{N[r[2]]}）：{r[4]}' for r in Z)+'\n'); print(len(REC),len(Z))
