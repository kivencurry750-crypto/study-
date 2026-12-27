# 台词从 第5课_讲稿.md 里读，只读不改
import re,os
_h=os.path.dirname(os.path.abspath(__file__)); _m=open(os.path.normpath(_h+'/../../第5课_讲稿.md'),encoding='utf-8').read()
SL=[]
for x in _m.split('\n'):
    a=re.match(r'### 第 \d 段：(.+?)(?:（|$)',x); b=re.match(r'\| (h\d\d) \| (包子|汤圆) \| (.+?) \|',x)
    if a: SL.append(dict(chap=a[1].strip(),L=[]))
    if b: SL[-1]['L'].append((b[1],'j' if b[2]=='包子' else 't',b[3]))
assert len(SL)==8 and [l[0] for s in SL for l in s['L']]==['h%02d'%i for i in range(1,59)]
ASK={1:dict(q='铁勺子和木勺子，一起放在热汤里。过一会儿，铁勺子的勺柄先烫手。为什么？',o=['铁勺子更重','铁勺子会自己发热','铁传热比木头快'],a=2,w='别急，比一比汤里的铁勺子和木勺子。它们泡得一样久，传热一样快吗？',r='热从热汤传进勺子。铁传热快，勺柄很快就热了。木头传热慢。',hs=[[0,'h17']],rv=['h18']),
 4:dict(q='暖气片在窗户下面，过一会儿，天花板附近的空气也热了。热主要是怎么跑上去的？',o=['对流','热传导','热辐射'],a=0,w='别急，看看暖气片旁边的空气。它热了以后，往哪里去？',r='空气热了往上升，带着热一起跑，这就是对流。',hs=[[0,'h27']],rv=['h27'])}
PRAISE='答对啦！'
