import json,hashlib
from spec import L
R=json.load(open('rec/list.json')); new=[s['s'] for s in L if '_new' in s]
bn={v:k for k,v in R['文本'].items()}; out=b'';ix={}
for t in new:
    f,a,n,ms=R['ix'][bn[t]]; b=open('rec/'+f,'rb').read()[a:a+n]; assert len(b)==n and b[:2]==b'\xff\xf3' and n%144==0,(t,len(b),n%144)
    ix[t]=[len(out),n,ms]; out+=b
name='l1-10-%s.mp3'%hashlib.md5(out).hexdigest()[:6]
open('rec/'+name,'wb').write(out); json.dump({'name':'voice/yw/'+name,'ix':ix},open('rec/new.json','w'),ensure_ascii=False)
print(name,len(out),len(ix))
