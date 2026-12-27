import re,json
P='/Users/yulan/测试/三下预习/'
s=open(P+'新界面预览/index.html').read(); y=json.load(open(P+'新界面预览/voice/yw.json'))['ix']
a=s.index("\n'yw1-l2': [\n"); L=[l for l in s[a:s.index("\n],",a)].split('\n') if l.startswith('  { ')]
S=[]
for l in L:
    g=lambda k:(re.findall(r"[{,] %s: '([^']*)'"%k,l) or [None])[-1]
    d=dict(c=(re.findall(r"^  \{ c: '([^']*)'",l) or [None])[0],s=g('s'),sp=g('sp'),q=g('q'),r=g('r'),w=g('w'))
    t=d['q'] or d['sp'] or d['s']; d['ms']=y[t][3]; S.append(d)
if __name__=='__main__':
    for i,d in enumerate(S): print(i,round(d['ms']/1000,1),d['c'] or '',(d['q'] or d['s'])[:16])
    print(sum(d['ms'] for d in S)/6e4)
