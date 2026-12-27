# 台词从 第6课_讲稿.md 里读，只读不改
import re,os
_h=os.path.dirname(os.path.abspath(__file__)); _m=open(os.path.normpath(_h+'/../../第6课_讲稿.md'),encoding='utf-8').read()
SL=[]
for x in _m.split('\n'):
    a=re.match(r'### 第 \d 段：(.+?)(?:（|$)',x); b=re.match(r'\| (j\d\d) \| (包子|汤圆) \| (.+?) \|',x)
    if a: SL.append(dict(chap=a[1].strip(),L=[]))
    if b: SL[-1]['L'].append((b[1],'j' if b[2]=='包子' else 't',b[3]))
assert len(SL)==7 and [l[0] for s in SL for l in s['L']]==['j%02d'%i for i in range(1,53)]
ASK={2:dict(q='小铃铛叮叮响。用手一握，它马上不响了。为什么？',o=['手把声音吸走了','铃铛停止了振动','铃铛变冷了'],a=1,w='别急，看看小鼓。手按住鼓面以后，鼓面怎么样了？',r='手握住铃铛，铃铛不振动了，就不再发出声音。',hs=[[0,'j11']],rv=['j12']),
 5:dict(q='太空里几乎什么也没有。两块大石头在远处撞到一起，我们能听见撞击声吗？',o=['能听见，撞得很重','听不见，没有东西传声音','听不见，石头撞了不会振动'],a=1,w='别急，看看玻璃罩里的闹钟。空气抽走以后，它还在振动吗？声音传得出来吗？',r='石头撞到一起会振动，可是太空里没有空气，声音传不过来。',hs=[[0,'j41']],rv=['j42'])}
PRAISE='答对啦！'
