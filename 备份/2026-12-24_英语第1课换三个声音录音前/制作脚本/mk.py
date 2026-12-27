import vol,json,re,hashlib,os
P='/Users/yulan/测试/三下预习/'
L={m[1]:(m[2],m[3]) for m in re.finditer(r'^(e\d\d)［(.*?)］(?:（改词）)?：(.*)$',open(P+'英语新录/录音清单.txt').read(),re.M)}; assert len(L)==88
def strip(b):
    if b[:3]==b'ID3': b=b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):]
    return b
A={}
for g in L:
    b=strip(open(P+f'英语新录/{g}.mp3','rb').read()); assert b[2]==0x84,(g,b[:4].hex()); b=b[192:]; assert len(b)%144==0
    l,pk,_=vol.lev(b); k=round((-15-l)/1.5); 
    while k>0 and pk+k*1.5>-.8: k-=1
    if k: b=vol.gain(b,k)
    A[g]=b; l2,p2,_=vol.lev(b); open(f'g/{g}.mp3','wb').write(b)
    if k or abs(l2+15)>1.5: print(g,L[g][0],l,'→',l2,'峰',p2)
Z='\u200b'; W='\u200c'
def key(g,mark):
    r,t=L[g]
    if t=='A new friend is here.' and r=='汤圆': return t+Z+Z
    if g=='e38': return t+mark   # 正确答案是“…”。…
    return ('张鹏：' if r=='张鹏' else '')+t+mark
packs=[b'']*3; ix={}
for g in L:
    n=int(g[1:]); j=0 if n<=40 else 1 if n<=64 else 2
    k=key(g,W if j==2 else Z); assert k not in ix or L[g]==('x',),(g,k); ix[k]=[j,len(packs[j]),len(A[g]),len(A[g])//144*24]; packs[j]+=A[g]
ix['from.'+W]=[2,len(packs[2]),len(A['e48']),len(A['e48'])//144*24]; packs[2]+=A['e48']
nm=['voice/en/en1-%s-%s-gemini.mp3'%(a,hashlib.md5(p).hexdigest()[:6]) for a,p in zip(('p4-1','p4-2','w1'),packs)]
for i,p in enumerate(packs): open(f'g/pack{i}.mp3','wb').write(p)
json.dump({'names':nm,'ix':ix},open('new.json','w'),ensure_ascii=False); print(nm,[len(p) for p in packs],len(ix))
