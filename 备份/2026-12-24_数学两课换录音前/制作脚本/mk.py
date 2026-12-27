import vol,json,re,hashlib,subprocess
P='/Users/yulan/测试/三下预习/';B=P+'新界面预览/'
from lv import strip
L=dict(re.findall(r'(?m)^(s\d\d)：(.*)$',open(P+'数学新录/录音清单.txt').read()));assert len(L)==61
y=json.load(open(B+'voice/sx.json'));ix={};packs=[b'',b''];fs=[]
for g,t in L.items():
    n=int(g[1:]);b=strip(open(P+f'数学新录/{g}.mp3','rb').read());b=b[192:];assert len(b)%144==0
    tgt=-16.4 if n<=12 else -14.6; l,pk,_=vol.lev(b);k=min(0,round((tgt-l)/1.5)) 
    if k: b=vol.gain(b,k)
    j=0 if 13<=n<=38 else 1; ix[t]=[j,len(packs[j]),len(b),len(b)//144*24]; packs[j]+=b; open(f'g/{g}.mp3','wb').write(b); fs.append(f'g/{g}.mp3'); print(g,l,k,vol.lev(b)[0],end=' | ')
nm=['voice/sx/sx1-l%d-add-%s-zephyr.mp3'%(i+1,hashlib.md5(p).hexdigest()[:6]) for i,p in enumerate(packs)]
for i,p in enumerate(packs):open(f'g/pack{i}.mp3','wb').write(p)
# 现有两课 zephyr 句
old=[]
for t,(f,a,n,ms) in y['ix'].items():
    if y['files'][f].endswith(('sx1-l1-zephyr.mp3','sx1-l2-zephyr.mp3')):
        r=strip(open(B+y['files'][f],'rb').read());p=f'g/o{len(old):02}.mp3';open(p,'wb').write(r[a:a+n]);old.append(t);fs.append(p)
o=subprocess.run(['./tr']+fs,capture_output=True,text=True).stdout;T={}
for b in o.split('## ')[1:]:
    h=b.split('\n');T[h[0][:-4]]=[h[1],[(x.rsplit('@',1)[0],float(x.rsplit('@',1)[1])) for x in h[2].split(' ') if '@' in x]]
json.dump({'names':nm,'ix':ix,'L':L,'old':old,'T':T},open('new.json','w'),ensure_ascii=False);print(nm,[len(p) for p in packs],len(old),len(T))
