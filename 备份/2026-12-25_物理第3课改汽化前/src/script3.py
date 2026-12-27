# 台词从 第3课_定稿.md 里读，只读不改
import re,os
_h=os.path.dirname(os.path.abspath(__file__)); _m=open(re.sub(r'(物理第3课)/.*',r'\1/',_h)+'第3课_定稿.md',encoding='utf-8').read()
SL=[]
for x in _m.split('\n'):
    a=re.match(r'### 第 \d 段：(.+?)(?:（|$)',x); b=re.match(r'\| (e\d\d) \| (饺子|汤圆) \| (.+?) \|',x)
    if a: SL.append(dict(chap=a[1].strip(),L=[]))
    if b: SL[-1]['L'].append((b[1],'j' if b[2]=='饺子' else 't',b[3]))
assert len(SL)==7 and [l[0] for s in SL for l in s['L']]==['e%02d'%i for i in range(1,54)]
ASK={2:dict(q='想让湿衣服干得最快，哪种晾法最好？',o=['揉成一团，放在没风的角落','摊开晾，放在有太阳、有风的阳台','叠整齐，放在冰箱里'],a=1,w='别急，看看墙上的三条秘籍：晒一晒，摊一摊，吹一吹。哪一种晾法，三条都用上了？',r='摊开、晒太阳、再吹风，三招一起用，衣服干得最快！',hs=[[0,'e28']],rv=['e29']),
 4:dict(q='水沸腾以后，继续加热，水温会怎么样？',o=['一直升高，超过 100℃','停在 100℃，不再升高','慢慢变凉'],a=1,w='别急，看看刚才画的温度线。水沸腾以后，它是往上走，还是走平了？',r='沸腾时吸进来的热，都用来把水变成水蒸气，所以水温一直停在 100℃。',hs=[[0,'h43']],rv=['e45'])}
PRAISE='答对啦！'
