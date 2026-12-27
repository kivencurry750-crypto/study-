# 拼读合成：每个词“一个音一个音，再连起来”
import wave,array,json,subprocess
SR=24000; R='/Users/yulan/测试/三下预习/'
W=json.load(open(R+'英语音库/单词拆法.json',encoding='utf-8'))['words']
F={'where':'e66','from':'e48','about':'e76','UK':'v44','USA':'v45'}
def rd(p):
    w=wave.open(p); assert w.getframerate()==SR; return list(array.array('h',w.readframes(w.getnframes())))
def trim(a):
    k=[i for i in range(0,len(a),240) if max(map(abs,a[i:i+240]))>250]; return a[max(0,k[0]-480):k[-1]+1200]
def save(x,n):
    w=wave.open(f'py/{n}.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(array.array('h',x).tobytes()); w.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',f'py/{n}.wav',f'm4a/{n}.m4a'],check=True)
W=dict(W); PR={'cake':['k','ei','k'],'cat':['k','ae','t'],'dad':['d','ae','d'],'date':['d','ei','t'],'hat':['h','ae','t'],'hate':['h','ei','t']}; IP={'ei':'eɪ','ae':'æ'}
F.update(cake='w-cake',cat='w-cat',hat='w-hat',dad='w-dad',date='d50',hate='d51')
for w,q in PR.items(): W[w]=[[x,IP.get(x,x),x] for x in q]
def lv(a):
    g=min(32768*10**(-.75)/(sum(v*v for v in a)/len(a))**.5,32768*.85/max(map(abs,a))); return [int(v*g) for v in a]
for w,f,q in (('cake_','k','eik'),('make_','m','eim'),('name_','n','eim'),('game_','g','eim'),('Jake_','j','eik')):
    q='eik' if w[:4] in('cake','make','Jake') else 'eim'; W[w]=[[f,{'j':'dʒ'}.get(f,f),f],[q,{'eik':'eɪk','eim':'eɪm'}[q],q]]; F[w]='w-'+w[:-1]; PR[w]=1
T={}
for w,b in W.items():
    x=[0]*1200; t=[]
    for i,q in enumerate(b): t.append(len(x)*1000//SR); x+=rd(f'py/yk_{q[2]}.wav')+[0]*int((.5 if i==len(b)-1 else .32)*SR)
    t.append(len(x)*1000//SR); x+=(lv if w in PR else list)(trim(rd(f'py/{F.get(w,w+"0")}.wav')))+[0]*2400
    save(x,'p-'+w); T[w]={'k':'，'.join(f'/{q[1]}/' for q in b)+f'，{w.strip("_")}.','t':t,'d':len(x)*1000//SR}
json.dump(T,open('m4a/P.json','w',encoding='utf-8'),ensure_ascii=False); print({k:v['d'] for k,v in T.items()})
