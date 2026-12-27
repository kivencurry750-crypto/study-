# -*- coding: utf-8 -*-
# 第 7 课课后的全部文字、答案和录音编号。小测从讲稿的表里读
import re
from script7 import SL,ASK,PRAISE,FX,_m
QS=[]
_t=_m[_m.index('### 生活小测'):_m.index('### 知识卡')]; _P=['qhigh','qbig','qruler','qfreq','qhit','qbaby','qdoor','qmos','qcups']
for r in re.findall(r'\| (\d) (.+?) \| (.+?) \| (.+?) \| (.+?) \| .+? \|',_t):
    o=re.findall(r'(\**)[ABC] (.+?)(?:\*\*)?(?=　|$)',r[2]); QS.append(dict(q=r[1],o=[x[1] for x in o],a=[i for i,x in enumerate(o) if x[0]][0],h=r[3],ex=r[4],ph=_P[int(r[0])-1]))
assert len(QS)==9 and sorted(q['a'] for q in QS)==[0,0,0,1,1,1,2,2,2],[q['a'] for q in QS]
CARDS=[
 dict(p='high',col='#c2410c',q='声音的高低，叫什么？',k='音调',s='小鸟的【音调高】，牛的【音调低】。'),
 dict(p='why',col='#b91c1c',q='音调为什么有高有低？',k='振动有快有慢',s='振动越快，【频率越高】，音调越高。'),
 dict(p='loud',col='#0369a1',q='声音的大小，叫什么？',k='响度',s='振动的【振幅越大】，响度越大。'),
 dict(p='far',col='#0f766e',q='一样用力敲鼓，站远了听会怎样？',k='响度变小',s='声音【向四面散开】，越远越小。'),
 dict(p='tone',col='#6d28d9',q='钢琴和笛子发出同一个音，为什么分得出来？',k='音色不一样',s='发声的东西不一样，【音色】就不一样。'),
 dict(p='cup',col='#0e7490',q='两个一样的杯子，一个水多、一个水少，敲起来哪个音调低？',k='水多的',s='水多，【振动慢】，音调低。'),
 dict(p='sum',col='#0f766e',q='这节课，记住 3 件事',k='',s='',rows=[
  ['high','音调','声音的高低','看振动快慢','#c2410c'],
  ['loud','响度','声音的大小','看振幅','#0369a1'],
  ['tone','音色','声音的特色','听出是谁','#6d28d9']],
  rd='这节课，记住三件事。音调，是声音的高低，看振动快慢。响度，是声音的大小，看振幅。音色，是声音的特色，能听出是谁。')]
SAYS=dict(
 r_hello='在家做，用塑料尺，轻轻拨，脸离远一点。', r_b0='点一点手指，拨一下长长的尺子。', r_long='伸出去长，晃得慢，声音低。', r_in='收好了，这回用一样大的劲儿。', r_short='伸出去短，晃得快，声音高！', p_no='别急，先跟着箭头，做这一步。',
 d_hello='在家做，请大人撕保鲜膜，蒙在摔不碎的碗上，用手指轻轻弹，耳朵别贴着。', d_b0='点一点鼓槌，先轻轻敲一下。', d_soft='轻轻敲，米粒只跳了一点点。', d_hard='用力敲，米粒跳得高，声音也大！', d_far='一样用力敲，走远了，听到的声音就小了。',
 v_hello='这个实验只在网页里做，把声音打开。', v_b0='先认一认，它们的声音有什么特色。', v_shut='帘子拉上了。听一听，是谁在唱？', v_yes='听出来了！', v_no='不是它，再听一遍。',
 q_hi='哪一次音调高？', q_hi_y='伸出去短，振动得快，音调就高。', q_hi_h='看看两条记录，哪一次波浪多、晃得快？',
 q_see='音调的高低，看什么？', q_see_y='振动得越快，音调越高。', q_see_h='两次变了的，是晃得快慢，还是颜色？',
 q_amp='用力敲，鼓面的振幅怎么样？', q_amp_y='用力敲，鼓面上下动得多，振幅大，响度就大。', q_amp_h='看看米粒，哪一次跳得高？',
 q_less='一样用力敲，怎样听起来会变小？', q_less_y='离得越远，声音散得越开，听到的响度越小。', q_less_h='看看最后一次，耳朵在哪里？',
 q_who='钢琴和笛子发出同一个音，一样响，靠什么分出来？', q_who_y='它们的音调和响度都一样，音色不一样。', q_who_h='一样高，也一样响，还剩哪一张脸？',
 q_gran='不看人，听声音就认出奶奶，靠什么？', q_gran_y='每个人的音色都不一样，所以听得出来。', q_gran_h='每个人的声音都有自己的特色，这叫什么？')
LABQ=dict(ruler=[['q_hi',['伸出去长','伸出去短'],1,'q_hi_y','q_hi_h'],['q_see',['振动得快不快','尺子的颜色'],0,'q_see_y','q_see_h']],
 drum=[['q_amp',['变大了','变小了'],0,'q_amp_y','q_amp_h'],['q_less',['走近一点','走远一点'],1,'q_less_y','q_less_h']],
 guess=[['q_who',['响度','音色'],1,'q_who_y','q_who_h'],['q_gran',['音色','音调'],0,'q_gran_y','q_gran_h']])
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
    q['k']='choice'; q['pk']='PH7'; q['rd']='第'+num(i+1)+'题。'+sp(q['q'])+''.join('ABC'[j]+'，'+sp(o)+'。' for j,o in enumerate(q['o']))
    add('小测读题','t',q['rd'],q['rd'])
for q in QS: add('小测提示','t',q['h']); add('小测讲解','t',q['ex'])
for c in CARDS: c.setdefault('rd',sp(c['k']+'。'+c['s'])); add('知识卡','t',c['rd'],c['rd'])
for k,v in SAYS.items(): add({'r':'实验一','d':'实验二','v':'实验三','p':'实验一','q':'实验后的小问题'}[k[0]],'t',v)
REC=[('m%02d'%(i+1) if i<99 else 'm%d'%(i+1),)+r for i,r in enumerate(REC)]
assert [r[0] for r in REC[:56]]==[l[0] for c in SL for l in c['L']]
if __name__=='__main__':      # 出录音清单
    import os; H=os.path.dirname(os.path.abspath(__file__))+'/../../'; B='/Users/yulan/协作/三下预习/'
    h=open(B+'新界面预览/index.html',encoding='utf-8').read(); K=set(re.findall(r'"([^"\\]+)": "[\w./]+\.(?:mp3|wav)\?v=',h[h.index('window.PH3 = '):h.index('// 三课的小测各用各的画')]))
    D=B+'施工方案/物理第7课/录音/'; N={'j':'包子','t':'汤圆'}; Z=[r for r in REC if r[2]!='x' and r[3] not in K]
    top=f'物理第 7 课录音清单，{len(Z)} 句。汤圆用 Zephyr，包子用 Leda，声音、音量、格式和 {B}施工方案/物理第6课/录音/ 里的 j01.mp3（包子）、j03.mp3（汤圆）一样。没列出的编号不用录。\n每句一个 mp3，文件名就是编号，放进 {D} 。已有的文件不动。\n只念冒号后面的字，不改、不加、不漏。稍慢，像给三年级孩子讲课，包子好奇、活泼。读小测题时，题目念完停一下，A、B、C 每个选项之间也停一下。A、B、C 念英文字母。\n读音：音调 yīn diào，响度 xiǎng dù，音色 yīn sè，频率 pín lǜ，振幅 zhèn fú，振动 zhèn dòng，粗粗低低的 cū cū dī dī de，尖尖的 jiān jiān de，拨一下 bō，塑料尺 sù liào chǐ，桌沿 zhuō yán，绷 bēng，咚 dōng，撒了米粒 sǎ，散开 sàn kāi，蚊子嗡嗡 wēng wēng，哞哞 mōu mōu，乐器 yuè qì，琴弦 qín xián，声带 shēng dài，跳得、晃得、听得的得 de，还是的还 hái，重 zhòng。\n\n'
    open(H+'录音清单.txt','w',encoding='utf-8').write(top+'\n'.join(f'{r[0]}（{N[r[2]]}）：{r[4]}' for r in Z)+'\n'); print(len(REC),len(Z))
