import json,re,os,subprocess,difflib,sys
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; B='/Users/yulan/测试/三下预习/新界面预览/'
y=json.load(open(B+'voice/yw.json')); s=open(B+'index.html').read(); C=re.compile(r'''[\s“”"'‘’（）()《》、，。！？；：—…·→]''')
R=json.loads(re.search(r'(?m)^window\.YUXI_RDT = (\{.*\});$',s)[1])
def g(k): a=s.index("\n'%s': [\n"%k); return s[a:s.index("\n],",a)]
L=[]
for t in R: L.append(('l2',t,None))
b=g('yw1-l1')
for l in b.split('\n'):
    l=l.strip().rstrip(',')
    if '"cue"' in l:
        d=json.loads(re.sub(r'([{,] ?)(\w+): ',r'\1"\2": ',l) if not l.startswith('{"') and not l.startswith('{ "') else l); L.append(('l1',d.get('sp') or d['s'],d))
fs=[]
for i,(k,t,d) in enumerate(L):
    f,a,n,ms=y['ix'][t]; p=f'{W}nr/all/{i:03}.mp3'; r=open(B+y['files'][f],'rb').read(); r=r[10+(r[6]<<21|r[7]<<14|r[8]<<7|r[9]):] if r[:3]==b'ID3' else r; open(p,'wb').write(r[a:a+n]); fs.append(p)
out=subprocess.run([W+'nr/tr']+fs,capture_output=True,text=True).stdout
A={}
for bl in out.split('## ')[1:]:
    h=bl.split('\n'); A[int(h[0][:3])]=[(x.rsplit('@',1)[0],float(x.rsplit('@',1)[1])) for x in h[2].split(' ') if '@' in x] if len(h)>2 else []
json.dump([[k,t,d,A.get(i,[])] for i,(k,t,d) in enumerate(L)],open(W+'nr/all.json','w'),ensure_ascii=False)
print(len(L),sum(1 for v in A.values() if v))
