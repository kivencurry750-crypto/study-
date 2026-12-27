import json,re
from align import times,B
m=json.load(open(B+'voice/yw.json')); s=open(B+'index.html').read()
def g(k): a=s.index("\n'%s': [\n"%k); return s[a:s.index("\n],",a)]
O={}
for k in('yw1-l2','yw1-l2b','yw1-l2c'):
    for ln in g(k).split('\n'):
        x=re.search(r"\bs: '([^']*)'(?:, sp: '([^']*)')?",ln)
        if not x: continue
        t=x[2] or x[1]; tt,r,T=times(m,t); O[t]=[round(v) for v in tt]
        P=[i for i,c in enumerate(t) if i==0 or t[i-1] in '。！？；：，、']
        if re.search(r"t: 'cards'|LX\(|SUM\(",ln) or max(r)>8 or min(r)<1.6:
            print(k,round(T),r); print('   ',' '.join('%s@%.1f'%(t[i:i+4],tt[i]/1000) for i in P))
json.dump(O,open('yz_t.json','w'),ensure_ascii=False)
