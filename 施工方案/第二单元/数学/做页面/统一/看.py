import re,json,sys
for k in sys.argv[1:]:
    raw=open('../../../备份/20261227_其余数学页统一要求前/数学_%s.html'%k,encoding='utf-8').read()
    i=raw.index('[',re.search(r'\bD=\[',raw).start());D,_=json.JSONDecoder().raw_decode(raw[i:])
    print('=====',k)
    if k!='整理和复习':
        for n,d in enumerate(D):
            if d: print(n,d['s'],'｜板',d.get('board','') )
    t=re.sub(r'[A-Za-z0-9+/=]{300,}','<B>',raw)
    m=re.search(r'const lesson=|function drawLesson',t);a=m.start()
    b=t.index('function frame(n,t,state)');b=t.index('\n}\n',b) if '9be6' and 'drawLesson({' not in t else b
    c=t.find('function drawLesson(')
    if c>=0:
        e=t.index('\n}\n',c);print(t[a:min(a+2500,c)] if a<c else '');print(t[c:e])
    else: print(t[a:b])
