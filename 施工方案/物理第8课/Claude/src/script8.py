# -*- coding: utf-8 -*-
# 台词从 第8课_讲稿.md 里读，只读不改。w：t 汤圆，j 包子，x 音效
import re,os
_h=os.path.dirname(os.path.abspath(__file__)); _m=open(os.path.normpath(_h+'/../../第8课_讲稿.md'),encoding='utf-8').read()
SL=[]
for x in _m.split('\n'):
    a=re.match(r'### 第 \d 段：(.+?)(?:（|$)',x); b=re.match(r'\| (n\d\d) \| (包子|汤圆|音效) \| (.+?) \|',x)
    if a: SL.append(dict(chap=a[1].strip(),L=[]))
    if b: SL[-1]['L'].append((b[1],{'包子':'j','汤圆':'t','音效':'x'}[b[2]],b[3] if b[2]!='音效' else '♪'+b[1]))
assert len(SL)==8 and [l[0] for s in SL for l in s['L']]==['n%02d'%i for i in range(1,58)]
FX=[l[0] for s in SL for l in s['L'] if l[1]=='x']; assert FX==['n06','n36','n49','n53']
def grab(k):
    s=_m[_m.index('**小题 %d'%k):]; s=s[:s.index('\n\n')]; g=lambda n:re.search('- '+n+'：(.+)',s)[1]
    o=re.findall(r'[ABC] (.+?)(?=　[ABC] |$)',g('选项')); return dict(q=g('题'),o=o,a='ABC'.index(g('答案')[0]),w=re.sub('（.*）','',g('第一次答错')),r=g('讲解'))
ASK={2:dict(grab(1),hs=[[0,'h1'],[.5,'h2']],rv=['n08']),4:dict(grab(2),hs=[[0,'h3']],rv=['n30'])}
PRAISE='答对啦！'
