import sys,os,json,re,importlib.util,subprocess
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; sys.path.insert(0,W); os.chdir(W)
sp=importlib.util.spec_from_file_location('v2',W+'l2/vol.py'); v=importlib.util.module_from_spec(sp); sp.loader.exec_module(v)
P='/Users/yulan/测试/三下预习/'; D=P+'燕子新录/'
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()): import mkmd; from sc import S
s=open(P+'新界面预览/index.html').read(); K={}
for k,p in(('yw1-l2b','k2'),('yw1-l2c','k3')):
    a=s.index("\n'%s': [\n"%k); j=0
    for l in s[a:s.index("\n],",a)].split('\n'):
        x=re.search(r"\bs: '([^']*)'(?:, sp: '([^']*)')?",l)
        if x: j+=1; K[f'{p}-{j}']=x[2] or x[1]
K['k2-2']=K['k2-2'].replace('要说类似的，','')
for n,k in(('v11','A'),('v30','B'),('v45','C'),('v50','D')): K[n]=mkmd.N[k]
G={'v45':-2,'v30':-1,'k2-1':-1,'k3-2':-1,'k3-3':-1}
out=b'';ix={}
for n in ['v11','v30','v45','v50']+[f'k2-{i}' for i in range(1,6)]+[f'k3-{i}' for i in range(1,6)]:
    b=open(D+n+'.mp3','rb').read()
    if b[:3]==b'ID3': b=b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):]
    assert b[2]==0x84; b=b[192:]; assert len(b)%144==0 and b[:3]==b'\xff\xf3\x64',(n,b[:4].hex())
    if n=='k2-2':
        mdb=[b[i+4] for i in range(0,len(b),144)]; print('停顿处',[(round(i*.024,2),mdb[i]) for i in range(42,72)]); 
        import wave,array; open('nr/z.mp3','wb').write(b); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@8000','-c','1','nr/z.mp3','nr/z.wav'],check=True); w=wave.open('nr/z.wav'); a=array.array('h',w.readframes(w.getnframes()))
        L=[int((sum(x*x for x in a[i*192:i*192+192])/192)**.5) for i in range(42,76)]; print(L)
        q=[i for i in range(42,72) if L[i-42]<120]; c=next((i for i in q[1:] if b[i*144+4]==0),q[len(q)//2]); print('切在',c*.024,mdb[c]); b=b[c*144:]
    if n in G: b=v.gain(b,G[n])
    ix[K[n]]=[len(out),len(b),len(b)//144*24]; print(n,v.lev(b)); open(f'nr/c-{n}.mp3','wb').write(b); out+=b
import hashlib; nm='voice/yw/yw1-l2-add3-%s-zephyr.mp3'%hashlib.md5(out).hexdigest()[:6]
open('nr/new.mp3','wb').write(out); json.dump({'name':nm,'ix':ix,'K':K},open('nr/new.json','w'),ensure_ascii=False); print(nm,len(out))
