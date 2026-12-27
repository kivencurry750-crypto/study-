import json,re,sys
from align import times,Q,P,B
from spec import L
PH='ph' in sys.argv   # 占位录音，只给测试副本用
m=json.load(open(B+'voice/yw.json')); extra={}
key=lambda s:s.get('sp') or s['s']
N=json.load(open('rec/new.json')); import os
m['files'].append(os.path.abspath('rec/'+os.path.basename(N['name']))); m['ix'].update({t:[len(m['files'])-1,*v] for t,v in N['ix'].items()})
if PH:
    pool=[(x[3],k,x) for k,x in m['ix'].items() if m['files'][x[0]].startswith('voice/yw/l1-')]
    for s in L:
        if '_new' in s and key(s) not in m['ix']:
            want=len(re.sub('[^\u4e00-\u9fff]','',key(s)))/3.36*1000; b=min(pool,key=lambda a:abs(a[0]-want)); extra[key(s)]=b[2]
def est(t,ms):
    w=0;o=[]
    for c in t: o.append(w); w+=1.2 if P.match(c) else 0 if Q.match(c) else 1
    return [x/w*(ms-300)+150 for x in o]
out=[];miss=[]
for s in L:
    s=dict(s);cu=s.pop('_cues');s.pop('_o',None);nw=s.pop('_new',None)
    if s.get('q'): out.append(s); continue
    t=key(s)
    if t in m['ix']: tm=times(m,t)[0]
    elif t in extra: tm=est(t,extra[t][3]); miss.append(nw)
    else: tm=est(t,len(t)*260); miss.append(nw)
    c=[];at=0
    for w,g in cu:
        i=t.find(w,at); assert i>=0,(t,w); at=i+1; c.append([max(0,int(round(tm[i]-120,-1))),g.split()])
    if c: s['cue']=c
    out.append(s)
js="'yw1-l1': [\n"+',\n'.join('  '+json.dumps(s,ensure_ascii=False) for s in out)+'\n],'
open('shots.js','w').write(js); json.dump(extra,open('extra.json','w'),ensure_ascii=False)
print(len(out),'句; 未录',miss)
