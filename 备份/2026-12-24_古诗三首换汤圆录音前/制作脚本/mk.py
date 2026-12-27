import sys,os,json,re,importlib.util,subprocess,hashlib,wave,array,glob
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; sys.path[:0]=[W+'nr',W]; os.chdir(W)
sp=importlib.util.spec_from_file_location('v2','l2/vol.py'); v=importlib.util.module_from_spec(sp); sp.loader.exec_module(v)
P='/Users/yulan/测试/三下预习/'; D=P+'古诗新录/'; L=dict(re.findall(r'(?m)^(g\d\d)：(.*)$',open(D+'录音清单.txt').read()))
def strip(g):
    b=open(D+g+'.mp3','rb').read(); b=b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):]; assert b[2]==0x84; b=b[192:]; assert len(b)%144==0 and b[:3]==b'\xff\xf3\x64'; return b
def env(b):
    open('gs/x.mp3','wb').write(b); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1','gs/x.mp3','gs/x.wav'],check=True); w=wave.open('gs/x.wav'); a=array.array('h',w.readframes(w.getnframes())); return [int((sum(q*q for q in a[i:i+576])/576)**.5) for i in range(0,len(a)-575,576)]
A={g:strip(g) for g in L}
e=env(A['g34']); f=env(A['g38'])
on=lambda e,lo,hi:[i for i in range(lo,hi) if e[i]<150]
# g34 里“蒌蒿满地”前后的停顿；g38 开头到“芦”之前
i1=max(i for i in on(e,int(13.7/.024),int(15.2/.024))); i2=max(i for i in on(e,int(16.5/.024),int(17.1/.024))); r=[i for i in range(int(1.4/.024),int(1.95/.024)) if f[i]<100]; print(i1*.024,i2*.024,[x*.024 for x in (r[0],r[-1])])
seg=v.gain(A['g38'][:(r[0]+4)*144],-1); q=r[-1]
i0=i1-1; j=i2-14
A['g34']=A['g34'][:i0*144]+seg+A['g34'][j*144:]; print('g34',len(A['g34'])//144*24)
packs=[];ix={};cur=b'';lim=720000;V={}
for g,t in L.items():
    b=A[g]; l,pk,_=v.lev(b); k=-1 if l>-14.4 else 1 if l<-16.9 and pk<=-1.5 else 0
    if k: b=v.gain(b,k)
    V[g]=(l,v.lev(b)[0]); open(f'gs/o-{g}.mp3','wb').write(b)
    if len(cur)+len(b)>lim and len(packs)<8: packs.append(cur); cur=b''
    ix[t]=[len(packs),len(cur),len(b),len(b)//144*24]; cur+=b
packs.append(cur); nm=['voice/yw/yw1-l1-p%d-%s-zephyr.mp3'%(i+1,hashlib.md5(p).hexdigest()[:6]) for i,p in enumerate(packs)]
for i,p in enumerate(packs): open(f'gs/pack{i}.mp3','wb').write(p)
json.dump({'names':nm,'ix':ix,'L':L},open('gs/new.json','w'),ensure_ascii=False)
print(nm,[len(p) for p in packs]); z=[b for a,b in V.values()]; print(min(z),max(z),sum(x[3] for x in ix.values())/60000)
o=subprocess.run(['nr/tr']+[f'gs/o-{g}.mp3' for g in L],capture_output=True,text=True).stdout; T={}
for b in o.split('## ')[1:]:
    h=b.split('\n'); T[h[0][2:5]]=[h[1],[(x.rsplit('@',1)[0],float(x.rsplit('@',1)[1])) for x in h[2].split(' ') if '@' in x]]
json.dump(T,open('gs/tr2.json','w'),ensure_ascii=False); print(len(T),T['g34'][0])
