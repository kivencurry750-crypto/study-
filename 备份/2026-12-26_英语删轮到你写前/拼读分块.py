# 2026-12-25 按 kevin 意见：单音重录、分块拼读、边念边写。直接在 shikan-yingyu-shipin.html 上打补丁（mkpv.py 缺临时录音，不能整页重做）
# 2026-12-26 精简（kevin 同意的方案）：写字只留 teacher；其余词“来，拼一拼”直接拼；提示里读出音；from 分成 fr＋om；例句重录
# 用法（在本脚本所在文件夹里运行，输入用 备份/2026-12-25_英语改拼读前/ 那份）：python3 -B 拼读分块.py 改前的html 输出html 临时目录
import wave,array,json,subprocess,base64,re,os,sys,math
SRC,OUT,TMP=sys.argv[1:4]; os.makedirs(TMP,exist_ok=True)
R='/Users/yulan/协作/三下预习/'; Q=R+'施工方案/样课_配音/英语拼读补录/'; LIB=R+'英语音库/'; SR=24000
PICK=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'拼读取段.json'),encoding='utf-8'))  # 每个单音、分块取第几遍：{编号:[起,止]}
s=open(SRC,encoding='utf-8').read(); i=s.index('window.PV_AUD=')+14; AUD,n=json.JSONDecoder().raw_decode(s[i:]); AE=i+n
def pcm(o):  # 直接找 data 段，系统转出来的扩展格式 wave 读不了
    b=open(o,'rb').read(); i=12
    while b[i:i+4]!=b'data': n=int.from_bytes(b[i+4:i+8],'little'); i+=8+n+n%2
    n=int.from_bytes(b[i+4:i+8],'little')//2*2; return list(array.array('h',b[i+8:i+8+n]))
def wav(src,name):
    o=f'{TMP}/{name}.wav'; subprocess.run(['afconvert','-f','WAVE','-d',f'LEI16@{SR}','-c','1',src,o],check=True); return pcm(o)
def rms(x): return math.sqrt(sum(v*v for v in x)/max(1,len(x))) or 1
def trim(a,th=250):
    k=[i for i in range(0,len(a),240) if max(map(abs,a[i:i+240]))>th]; return a[max(0,k[0]-360):k[-1]+1200]
def piece(id):
    b,e,*o=PICK[id]; a=wav(R+o[0] if o else Q+id+'.mp3',id); x=a[max(0,int((b-.02)*SR)):int((e+.05)*SR)]
    quiet=id in('S-t','S-k','S-f','S-s','S-h','S-ch'); g=min(32768*10**((-20 if quiet else -16)/20)/rms(x),32768*.8/max(map(abs,x))); x=[v*g for v in x]
    for q in range(min(120,len(x))): x[q]*=q/120
    for q in range(min(720,len(x))): x[-1-q]*=q/720
    return [int(v) for v in x]
P={id:piece(id) for id in PICK}
def old(key,name):
    f=f'{TMP}/{name}.src'; open(f,'wb').write(base64.b64decode(AUD[key][0].split(',',1)[1])); return f
sil=lambda t:[0]*int(t*SR)
c_=[0]
def clip(parts):  # [(采样, 后面停几秒)] → [地址, 毫秒], 每段开始毫秒
    x=sil(.05); t=[]
    for a,g in parts: t.append(len(x)*1000//SR); x+=a+sil(g)
    c_[0]+=1; f=f'{TMP}/c{c_[0]}'; w=wave.open(f+'.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(array.array('h',x).tobytes()); w.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',f+'.wav',f+'.m4a'],check=True)
    return ['data:audio/mp4;base64,'+base64.b64encode(open(f+'.m4a','rb').read()).decode(),len(x)*1000//SR],t
# 单词整读，沿用原来的录音
def whole(w):
    k=w+'.'
    if k not in AUD: a=wav(R+'英语新录/'+{'where':'e66','from':'e48','about':'e76'}[w]+'.mp3','w-'+w)
    else: a=wav(old(k,'w-'+w),'w-'+w)
    a=trim(a); g=min(32768*10**(-15.5/20)/rms(a),32768*.85/max(map(abs,a))); return [int(v*g) for v in a]
# 每个词分几块：[块, 音标, 块的录音, [(字母, 音标, 单音录音)…]]
W={'teacher':[('tea','tiː','K-tea',[('t','t','S-t'),('ea','iː','S-ee')]),('cher','tʃər','K-cher',[('ch','tʃ','S-ch'),('er','ər','S-er')])],
'student':[('stu','stuː','K-stu',[('s','s','S-s'),('t','t','S-t'),('u','uː','S-oo')]),('dent','dənt','K-dent',[('d','d','S-d'),('e','ə','S-uh'),('n','n','S-n'),('t','t','S-t')])],
'today':[('to','tə','K-to',[('t','t','S-t'),('o','ə','S-uh')]),('day','deɪ','K-day',[('d','d','S-d'),('ay','eɪ','S-ei')])],
'about':[('a','ə','S-uh',[('a','ə','S-uh')]),('bout','baʊt','K-bout',[('b','b','S-b'),('ou','aʊ','S-ow'),('t','t','S-t')])],
'China':[('Chi','tʃaɪ','K-chi',[('Ch','tʃ','S-ch'),('i','aɪ','S-ai')]),('na','nə','K-na',[('n','n','S-n'),('a','ə','S-uh')])],
'Canada':[('Ca','kæ','K-ca',[('C','k','S-k'),('a','æ','S-ae')]),('na','nə','K-na',[('n','n','S-n'),('a','ə','S-uh')]),('da','də','K-da',[('d','d','S-d'),('a','ə','S-uh')])],
'from':[('fr','fr','K-fr',[('f','f','S-f'),('r','r','S-r')]),('om','ʌm','K-om',[('o','ʌ','S-u'),('m','m','S-m')])],
'where':[('wh','w','S-w',[('wh','w','S-w')]),('ere','er','S-air',[('ere','er','S-air')])]}
NN=[x.split('：',1)[1] for q in ('英语拼读补录清单.txt','英语拼读补录3清单.txt') for x in open(R+'施工方案/样课_配音/'+q,encoding='utf-8').read().splitlines() if re.match(r'N-\d+：',x)]
N=lambda k:NN[k-1]
for k,x in enumerate(NN,1):
    if k>=16: continue  # 16 起是“……读”，后面接单音，见 PT
    f=Q+f'N-{k:02d}.mp3'; AUD[x]=['data:audio/mpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode(),round(len(wav(f,f'N{k}'))/SR*1000)]
J=lambda x:json.dumps(x,ensure_ascii=False)
def idx(w):  # 每块在整词里的位置
    o=[];p=0
    for b in W[w]: o.append(list(range(p,p+len(b[3])))); p+=len(b[3])
    return o,p
def both(ix,n): return ix+[n+i for i in ix]
MEM={}
def block(w,k,slow=0):  # 一块：一个音一个音，再合起来
    b=W[w][k]; ix,n=idx(w); one=len(b[3])==1; key=('写 ' if slow else '拼 ')+'，'.join(f'/{q[1]}/' for q in b[3])+('' if one else f'，{b[0]}')
    if key not in MEM:
        ps=[(P[q[2]],(.75 if slow else .3)) for q in b[3]]
        if not one: ps[-1]=(ps[-1][0],.75 if slow else .45); ps.append((P[b[2]],.15))
        MEM[key]=clip(ps); AUD[key]=MEM[key][0]
    t=MEM[key][1]; fl=[[t[a],both([ix[k][a]],n)] for a in range(len(b[3]))]
    if not one: fl.append([t[-1],both(ix[k],n)])
    cap=' ＋ '.join(f'{q[0]} /{q[1]}/' for q in b[3])+('' if one else f' ＝ {b[0]} /{b[1]}/')
    return key,fl,cap
def join(w):
    ix,n=idx(w); key='，'.join(b[0] for b in W[w])+f'，{w}.'; ps=[(P[b[2]],.4) for b in W[w]]+[(whole(w),.1)]; AUD[key],t=clip(ps)
    return key,[[t[k],both(ix[k],n)] for k in range(len(ix))]+[[t[-1],list(range(2*n))]],' ＋ '.join(b[0] for b in W[w])+f' ＝ {w}'
def twice(w,k):
    b=W[w][k]; key=f'听写 {b[0]}'; AUD[key],_=clip([(P[b[2]],.7),(P[b[2]],.1)]); return key
def slide(v,rows,more=None):  # rows: (台词, 亮哪里, 字幕)
    return f"  EN1N({J({**v,'fl':[r[1] for r in rows],'cp':[r[2] for r in rows]})}, {J([r[0] for r in rows])}, {J({'s':rows[0][2],**(more or {})})}),"
def sayw(w): return w+'.'+('\u200c' if w in('where','from','about') else '')
def read(w,first=None,tip='',pt=None,on=()):  # first：teacher 详细讲；别的词只说“来，拼一拼”
    ix,n=idx(w); a=list(range(2*n)); r=[(first or N(14),[],first or N(14))]
    for k in range(len(ix)):
        x=N((4,5,6)[k]); r+=([(x,[[0,both(ix[k],n)]],x)] if first else [])+[block(w,k)]
    x=N(7 if len(ix)==2 else 8); r+=([(x,[[0,a]],x)] if first else [])+[join(w),('（你来读）',[[0,[2*n]]],'轮到你读'),(sayw(w),[[0,a]],w)]
    if pt: r.append((pt,[[t,both(list(i),n)] for t,i in on],pt))
    return slide({'t':'py','w':w,'tip':tip},r)
def demo(w,first,last=(),more=None):
    r=[(first,[],first)]+[block(w,k,1) for k in range(len(W[w]))]+[(N(10),[],N(10)),(sayw(w),[[0,list(range(2*idx(w)[1]))]],w)]+[(x,[],x) for x in last]
    return slide({'t':'py','w':w,'dm':1},r,more)
def yours(w):
    ix,n=idx(w); r=[(N(11),[],N(11))]
    for k,b in enumerate(W[w]): r+=[(twice(w,k),[],f'听：/{b[1]}/，写出来'),('（你来写）词',[[0,[2*n]]],f'写 /{b[1]}/'),block(w,k,1)]
    r+=[(sayw(w),[[0,list(range(2*n))]],w),(N(15),[],N(15))]
    return slide({'t':'py','w':w,'dm':1,'say2':'听一块，写一块'},r,{'f':'happy'})
def test(w,first,more=None):
    ix,n=idx(w); r=[(x,[],x) for x in first]+[(sayw(w),[],'仔细听'),(N(12),[],N(12)),(sayw(w),[],'仔细听'),('（你来写）长',[[0,[2*n]]],'在纸上写一写')]
    return slide({'t':'py','w':w,'dm':1,'say2':'在纸上写一写'},r,more)
new={}
new['r3']=[f"  EN1N({J({'t':'r3','fl':[[[0,[]],[2000,[0]]],[[0,[1]]],[[0,[2]]]]})}, {J([N(1),'第二步，会记，听到一个音，就想到它的字母。',N(2)])}, {J({'c':'三步记单词','s':'记单词三步：① 会读　② 会记　③ 会默写','f':'happy'})}),"]
L=s[AE:].split('\n'); out=[]; done=set(); cnt=0
def say(k,id,ph):  # “……读”后面接这个音
    key=f'{N(k)} /{ph}/。'; AUD[key],_=clip([(trim(wav(Q+f'N-{k}.mp3',f'N{k}')),.12),(P[id],.45),(P[id],.1)]); return key
PT={'where':('ere 读 /er/',say(16,'S-air','er'),[(0,[1])]),'from':('o 读 /ʌ/',say(17,'S-u','ʌ'),[(0,[2])]),'about':('ou 读 /aʊ/',say(18,'S-ow','aʊ'),[(0,[2])]),
'China':('C 要大写','国家的名字，第一个字母要大写。',[(0,[0])]),'Canada':('三个 a，C 要大写','里面有三个 a，一个也别漏。',[(0,[1,3,5])]),'today':('o 读 /ə/，很轻',say(19,'S-uh','ə'),[(0,[1])]),'student':('中间 u，末尾 nt','中间是一个 u，末尾是 n 和 t，别漏掉。',[(0,[2]),(1900,[5,6])])}
for l in L:
    m=re.match(r'  EN1N\(\{"t": "(py|r3)"(?:, "w": "(\w+)")?',l)
    if not m or m[2] in('UK','USA'): out.append(l); continue
    cnt+=1; w=m[2]
    if m[1]=='r3': continue   # 2026-12-26 kevin：不要“三步记单词”的介绍
    if w=='teacher':
        if '再记。' in l: out.append(l.replace('第二步，记：','再记：'))
        elif w not in done: done.add(w); out.append(read(w,N(3)))
        elif 'td' not in done: done.add('td'); out.append(yours(w))   # 2026-12-26 kevin：不要“看我写”
        continue
    if '"wr"' in l or w in done: done.add(w); continue   # 其余词不默写、不示范
    out.append(read(w,None,*PT[w]))
print('换了',cnt,'屏'); assert cnt==20,cnt
t='\n'.join(out)
# 单独亮的音、第 6 页视频里的拼读，也换成新单音
IP={'/t/':'S-t','/iː/':'S-ee','/tʃ/':'S-ch','/ər/':'S-er','/f/':'S-f','/r/':'S-r','/eɪ/':'S-ei','/æ/':'S-ae'}
for k,v in IP.items(): AUD[k],_=clip([(P[v],.1)])
IA={'k':'S-k','m':'S-m','n':'S-n','g':'S-g','dʒ':'S-j','h':'S-h','d':'S-d','t':'S-t','æ':'S-ae','eɪ':'S-ei'}
def libs(id): return trim(wav(LIB+id+'.m4a','lib-'+id),120)
TT={}; T0=json.load(open('m4a/P.json',encoding='utf-8'))
for k in [k for k in AUD if re.match(r'^(/[^/]+/，)+[A-Za-z]+\.$',k)]:
    ps=re.findall(r'/([^/]+)/',k); w=k.split('，')[-1][:-1]
    if w in('UK','USA') : continue
    if w in W: AUD.pop(k); continue
    parts=[(P[IA[p]] if p in IA else libs({'eɪk':'eik','eɪm':'eim'}[p]),.32) for p in ps]; parts[-1]=(parts[-1][0],.5)
    if w+'.' in AUD: ww=whole(w)
    else: ww=trim(wav(old(k,'wo-'+w),'wo-'+w)[int((T0[w+'_']['t'][-1]-20)/1000*SR):])  # 没有单独录音的词，从原来的拼读里取最后那一遍
    AUD[k],tt=clip(parts+[(ww,.1)])
    TT[k]=tt
FL=re.compile(r'\[\[50, \[[\d, ]*\]\](?:, \[\d+, \[[\d, ]*\]\])+\]')
def sync(l):  # 亮字时间跟着新录音走
    ks=sorted((l.index(k),k) for k in TT if k in l)
    if not ks or not l.startswith('  EN1N('): return l
    ks=[k for _,k in ks]; ms=FL.findall(l); assert len(ms)==len(ks),(ks,l[:300])
    it=iter(ks)
    def f(m):
        k=next(it); tt=iter(TT[k]); assert len(re.findall(r'\[\d+, \[',m[0]))==len(TT[k]),(k,m[0]); return re.sub(r'\[\d+, \[',lambda _:f'[{next(tt)}, [',m[0])
    sync.n+=1; return FL.sub(f,l)
def cut(a,b):  # 单词视频里的重复朗读
    global t; i=t.index("'en1-w1': ["); j=t.index('\n],',i); v=t[i:j]; assert v.count(a)==1,(v.count(a),a); t=t[:i]+v.replace(a,b)+t[j:]
for w in ('China','Canada','USA'): cut(f"'{w}.', '{w}.'], {{ c:",f"'{w}.'], {{ c:")
cut("'UK.', 'UK.', '两个字母都要大写，一个一个读。', 'UK.']","'UK.', '两个字母都要大写，一个一个读。']")
cut("'today.', 'today.']","'today.']")
cut("fl: [[[0, [1]]], [[0, [1]]], [[0, [0]]], [[0, [0]]]] }, ['先打开","fl: [[[0, [1]]], [[0, [1]]], [[0, [0]]]] }, ['先打开"); cut("'teacher.', 'teacher.'], { c:","'teacher.'], { c:")
cut("fl: [[[0, [1]]], [[0, [0]]], [[0, [0]]]] }, ['他们两个","fl: [[[0, [1]]], [[0, [0]]]] }, ['他们两个"); cut("'student.', 'student.'], { c:","'student.'], { c:")
cut("'I\\'m from the UK.\\u200c', 'I\\'m from the UK.\\u200c']","'I\\'m from the UK.\\u200c', '（你来读）句']"); cut("'I\\'m from the USA.', 'I\\'m from the USA.']","'I\\'m from the USA.', '（你来读）句']")
EX=[x.split('：',1)[1] for x in open(R+'施工方案/样课_配音/英语拼读补录3清单.txt',encoding='utf-8').read().splitlines() if re.match(r'E-\d：',x)]
for k,x in enumerate(EX,1):  # 例句重录
    a=trim(wav(Q+f'E-{k}.mp3',f'E{k}')); assert x not in AUD; AUD[x],_=clip([(a,.1)]); e=x.replace("'","\\'")
    i0=t.index("'en1-w1': ["); j=t.index(f"'{e}', '{e}'])",i0); b=t.rindex('EN1W(',i0,j); q=t[b:j]; m=re.search(r"\['([^']*)', $",q)
    t=t[:b]+q[:m.start()].replace('EN1W(','EN1N(',1)+f"['{m[1]}\\u200c', '{e}', '（你来读）句'])"+t[j+len(f"'{e}', '{e}'])"):]
sync.n=0; t='\n'.join(sync(l) for l in t.split('\n')); print('第6页亮字同步',sync.n,'行')
def r1(a,b):
    global t; assert t.count(a)==1,(t.count(a),a[:70]); t=t.replace(a,b)
r1("bx.forEach((e, i) => { const y = on.includes(i); e.classList.toggle('f-on', y);","if (r.matches('.dm')) { const sh = new Set(); x.fl.forEach((q, k) => q.forEach(([t0, b]) => { if (k < EN1F.j || k === EN1F.j && ms >= t0) b.forEach(i => sh.add(i)); })); bx.forEach((e, i) => e.classList.toggle('ysh', sh.has(i))); } if (r.dataset.cp) { const cp = (r.cp ||= JSON.parse(decodeURIComponent(r.dataset.cp)))[EN1F.j], sb = document.querySelector('#vsub'); if (cp && sb && sb.textContent !== cp) sb.textContent = cp; }\n    bx.forEach((e, i) => { const y = on.includes(i); e.classList.toggle('f-on', y);")
r1("c = i => (B[i][3] ? 'yk ' : '') + (h && i >= v.wr ? 'yhid' : '');","PG = (window.PV_PG[v.w] || []), gk = i => Math.max(0, PG.findIndex(q => q.includes(i))), gc = i => PG.length ? ` yg${gk(i)}${i && PG[gk(i)][0] === i ? ' ygs' : ''}` : '', c = i => (B[i][3] && !v.dm ? 'yk ' : '') + (h && i >= v.wr ? 'yhid' : '') + gc(i);")
r1('return `<div class="v-py"><div class="p">${wordPic(w)}','return `<div class="v-py${v.dm ? \' dm\' : \'\'}"${v.cp ? ` data-cp="${encodeURIComponent(JSON.stringify(v.cp))}"` : \'\'}><div class="p">${wordPic(w)}')
r1('<em>/</em>${B.map(x => `<b data-f>${x[1]}</b>`).join(\'\')}<em>/</em></div><div class="yz">','<em>/</em>${B.map((x, i) => `<b data-f class="${gc(i)}">${x[1]}</b>`).join(\'\')}<em>/</em></div><div class="yz">')
r1("['1', '会读', '一个音一个音拼起来']","['1', '会读', '分成几块，一块一块拼']"); r1("['3', '会默写', '遮住单词，边读边写']","['3', '会默写', '先看我写，再自己写']")
r1("/自己拼|口诀/.test(t) ? 4000","/）句/.test(t) ? 3500 : /自己拼|口诀/.test(t) ? 4000")
css=".v-py .pw b.ygs{margin-left:.3em}.v-py .pi b.ygs{margin-left:1.6cqw}.v-py .pw b.yg1{color:#0b7285}.v-py .pw b.yg2{color:#b3420b}.v-py .pw b.yg1.f-on,.v-py .pw b.yg2.f-on{color:#2b1a55}.v-py.dm .pw b{border-bottom:.6cqh solid #37414a;border-radius:0;margin-right:.06em}.v-py.dm .pw b:not(.ysh) u,.v-py.dm .pi b:not(.ysh){color:transparent!important}"
head=s[:i]+J(AUD); k=head.index('.v-py{position:absolute'); head=head[:k]+css+head[k:]
head=head.replace('<script>window.PV_PY=','<script>window.PV_PG='+J({w:idx(w)[0] for w in W})+';window.PV_PY=',1)
old="w: EN1M('两个字母都大写。')"; new="w: EN1C('这两个字母都大写。')"   # 字幕要和录音一字不差
assert (head+t).count(old)+(head+t).count(new)==1; head=head.replace(old,new); t=t.replace(old,new)
TIP=open('/Users/yulan/协作/三下预习/施工方案/全屏提示.html',encoding='utf-8').read()
if 'fsTip' not in head+t: i=t.rindex('</body>'); t=t[:i]+TIP+t[i:]
open(OUT,'w',encoding='utf-8').write(head+t); print('写好',OUT,len(head+t)//1024,'KB')
for id,x in P.items():  # 切好的每个音另存一份，核对用
    w=wave.open(f'{TMP}/ok-{id}.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(array.array('h',x).tobytes()); w.close()
