# 台词从 第4课_定稿.md 里读，只读不改
import re,os
_h=os.path.dirname(os.path.abspath(__file__)); _m=open(os.path.normpath(_h+'/../../第4课_定稿.md'),encoding='utf-8').read()
SL=[]
for x in _m.split('\n'):
    a=re.match(r'### 第 \d 段：(.+?)(?:（|$)',x); b=re.match(r'\| (f\d\d) \| (包子|汤圆) \| (.+?) \|',x)
    if a: SL.append(dict(chap=a[1].strip(),L=[]))
    if b: SL[-1]['L'].append((b[1],'j' if b[2]=='包子' else 't',b[3]))
assert len(SL)==7 and [l[0] for s in SL for l in s['L']]==['f%02d'%i for i in range(1,54)]
ASK={2:dict(q='冰瓶子和不冰的瓶子，都擦干放在桌上。过一会儿，哪个外面会有很多小水珠？',o=['不冰的瓶子','冰瓶子','两个一样多'],a=1,w='别急，看看刚才的瓶子。水蒸气要碰到什么样的东西，才会变成小水滴？',r='冰瓶子很冷，空气里的水蒸气碰到它，就液化成小水珠。',hs=[[0,'f09']],rv=['f10']),
 5:dict(q='早上，草叶上有一层白霜。霜是怎么来的？',o=['水蒸气直接变成了小冰晶','露水冻成了冰','天上落下了盐'],a=0,w='别急，看看窗上的冰花。水分子飞到冷玻璃上，中间有没有先变成水？',r='草叶比零度还冷，水蒸气直接变成小冰晶，这就是凝华。',hs=[[0,'f36']],rv=['f42'])}
PRAISE='答对啦！'
