# 英语第 1 课 88 句录音（课文讲解、单词讲解），写进两个主文件
import json,re,os,sys,shutil,base64,subprocess,time
P='/Users/yulan/测试/三下预习/';I=P+'新界面预览/index.html';E=P+'三下预习课_双击有声音.html';Y=P+'新界面预览/voice/en.json'
BK=P+'备份/2026-12-24_英语第1课换三个声音录音前/'
G=json.load(open('new.json'))
FL=[ # (旧 fl, 新 fl)
("[[[0, [0]], [2100, [1]]]]","[[[0, [0]], [2230, [1]]]]"),
("[[[0, [0]], [1950, [1]]]]","[[[0, [0]], [1740, [1]]]]"),
("[[[0, [0]], [1620, [1]]]]","[[[0, [0]], [1530, [1]]]]"),
("[[[0, [0]], [1950, [1]], [3480, [0, 1]]]]","[[[0, [0]], [1460, [1]], [3610, [0, 1]]]]"),
("[[[0, [0]]], [[0, [0]], [620, [0, 1]]]]","[[[0, [0]]], [[0, [0]], [710, [0, 1]]]]"),
("[[[0, []], [2050, [0]], [3400, [1]], [4950, [0]], [5700, [1]], [6850, [0, 1]]]]","[[[0, []], [2430, [0]], [3940, [1]], [5640, []], [6360, [0]], [7390, [1]], [8480, [0, 1]]]]"),
("[[[0, []], [2330, [0]], [2880, [1]]]]","[[[0, []], [3950, [0]], [4200, [1]]]]"),
("[[[0, [0]]], [[0, [0]], [700, [0, 1]]]]","[[[0, [0]]], [[0, [0]], [500, [0, 1]]]]"),
("[[[0, [0]], [1930, [1]]], [[0, []], [1130, [0]], [2680, [1]], [4380, [2]], [6050, [0, 1, 2]]]]","[[[0, [0]], [3670, [1]]], [[0, []], [1060, [0]], [3210, [1]], [5120, [2]], [7130, [0, 1, 2]]]]"),
("[[[0, [0]], [980, [1]], [1780, [0, 1]]], [[0, [0]]], [[0, [1]]]]","[[[0, [0]], [2000, [1]], [3040, [0, 1]]], [[0, [0]]], [[0, [1]]]]"),
("[[], [[0, [0]], [1330, [1]], [2720, [2]]]]","[[], [[0, [0]], [1710, [1]], [3580, [2]]]]"),
("[[], [[0, [0, 1, 2]], [2050, [0]], [4400, [1]], [5780, [2]]], [[0, [3, 4]], [1880, [3]], [4450, [4]]], [[0, [5, 6, 7]], [2150, [5]], [2720, [6]], [3330, [7]]], [[0, [8, 9]], [1000, [8]], [3980, [9]]], []]",
 "[[], [[0, [0, 1, 2]], [2130, [0]], [4260, [1]], [6000, [2]]], [[0, [3, 4]], [2480, [3]], [5550, [4]]], [[0, [5, 6, 7]], [2850, [5]], [3940, [6]], [5030, [7]]], [[0, [8, 9]], [930, [8]], [4710, [9]]]]"),
]
R=[("fl: "+a,"fl: "+b) for a,b in FL]+[
("'我来读男孩，饺子来读女孩。先完整地听一遍","'男孩是张鹏，饺子来读女孩 Amy。先完整地听一遍"),
("英国要说 the UK。', '学完单词，就去对话练习里试试吧！']","英国要说 the UK。']"),
("EN1Y({ t: 'dlg', l: 'c', on: i }, [(i % 2 ? '饺子：' : '') + x], { f: 'happy' }))\n],",
 "EN1Y({ t: 'dlg', l: 'c', on: i }, [(i % 2 ? '饺子：' : '') + x + (i === 4 ? '\\u200b' : '')], { f: 'happy', s: (i % 2 ? '饺子：' : '') + x })),\n  EN1Y({ t: 'dlg', l: 'c', on: -1 }, ['学完了，就去对话练习里试试吧！'], { f: 'happy' })\n],"),
("const EN1K = t => t + '\\u200b', EN1Y = (v, say, more) => ({ ...X(v, say, more), say: say.map(EN1K) });",
 "const EN1K = t => t + '\\u200b', EN1Y = (v, say, more) => ({ ...X(v, say, more), say: say.map(EN1K) });\n// 单词讲解也用自己的录音（全部汤圆读），记号换一个，不动打卡和练习的录音\nconst EN1C = t => t + '\\u200c', EN1W = (v, say, more) => ({ ...X(v, say, more), say: say.map(EN1C) });"),
("if (isJ(x.text)) { LIP.idle(); window.YUXI_RD?.clear(); }","const still = isJ(x.text) || x.text.startsWith(BOY); /* 饺子和张鹏的话，汤圆不张嘴 */ if (still) { LIP.idle(); window.YUXI_RD?.clear(); }"),
("if (!isJ(x.text)) { LIP.pos(ms / rate);","if (!still) { LIP.pos(ms / rate);"),
("if (!isJ(x.text)) LIP.finish(last / rate);","if (!still) LIP.finish(last / rate);"),
]
def page(s):
    # 单词讲解整段：去掉饺子，加记号
    a=s.index("\n'en1-w1': [")+1; b=s.index("\n],",a); w=w0=s[a:b]
    w=w.replace("饺子：","").replace("都藏在刚才的对话里。我和饺子各读一遍，你也跟着读。","都藏在今天的对话里。我来读，你也跟着读。").replace("单词学完了，去练习里试试吧！","单词学完了，接着去看课文讲解吧！")
    w,n=re.subn(r"(?<!\w)X\(\{","EN1W({",w); assert n==10,n
    w,n=re.subn(r"\{ q: ('[^']*'), o: (\[.*?\]), a: 1, r: ('[^']*'), w: ('[^']*') \}",r"{ q: EN1C(\1), o: \2, a: 1, r: EN1C(\3), w: EN1C(\4) }",w); assert n==2
    s=s[:a]+w+s[b:]
    for x,y in R:
        n=s.count(x); assert n==1,(n,x[:80]); s=s.replace(x,y)
    return s
st={x:os.stat(x).st_mtime_ns for x in(I,E,Y)}
i=page(open(I,encoding='utf8',newline='').read());e=page(open(E,encoding='utf8',newline='').read())
y0=json.load(open(Y));y=json.loads(json.dumps(y0)); F=y['files']; old=[k for k,f in enumerate(F) if 'en1-p4-serena' in f]; assert old==[9,10]
gone=[t for t,v in y['ix'].items() if v[0] in old]; assert all(t.endswith('\u200b') for t in gone),[t for t in gone if t[-1]!='\u200b']
oldn=[F[k] for k in old]
for t in gone: del y['ix'][t]
F[9],F[10]=G['names'][:2]; F.append(G['names'][2]); sl=[9,10,len(F)-1]
for t,x in G['ix'].items(): assert t not in y['ix'],t; y['ix'][t]=[sl[x[0]],*x[1:]]
for t,v in y0['ix'].items(): assert t in gone or y['ix'][t]==v
def meta(m):
    d=json.loads(m[2]);assert d['en']==y0;d['en']=y;return m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+m[3]
e,n=re.subn(r'(?m)^(window\.YUXI_VOICE_META = )(\{.*\})(;?)$',meta,e);assert n==1
nb=','.join('"%s":"%s"'%(nm,base64.b64encode(open(f'g/pack{k}.mp3','rb').read()).decode()) for k,nm in enumerate(G['names']))
for k,o in enumerate(oldn):
    e,n=re.subn('"%s": ?"[^"]*"'%re.escape(o),lambda m:nb if k==0 else '@@DEL@@',e); assert n==1,(n,o)
assert e.count('@@DEL@@')==1; e=e.replace(',@@DEL@@','') if ',@@DEL@@' in e else e.replace('@@DEL@@,',''); assert '@@DEL@@' not in e and 'en1-p4-serena' not in e
for fn,tx in(('i.html',i),('e.html',e)):
    open(fn,'w',encoding='utf8',newline='').write(tx);o=subprocess.run(['python3','chk.py',os.path.abspath(fn)],capture_output=True,text=True).stdout;print(fn,o.strip());assert 'bad 0' in o
json.dump(y,open('en.json','w'),ensure_ascii=False,separators=(',',':'))
if os.environ.get('GO')!='1': print('只试跑'); sys.exit()
assert all(os.stat(x).st_mtime_ns==v for x,v in st.items()),'文件刚被别人改过'
os.makedirs(BK+'制作脚本');[shutil.copy2(x,BK) for x in(I,E,Y)]
for o in oldn: shutil.copy2(P+'新界面预览/'+o,BK)
[shutil.copy(x,BK+'制作脚本/') for x in('live.py','mk.py','vol.py','sil.py','chk.py','trd.swift','tr.swift','new.json')]
for k,nm in enumerate(G['names']):shutil.copy(f'g/pack{k}.mp3',P+'新界面预览/'+nm)
def put(x,t):
    open(x+'.tmp-en','w',encoding='utf8',newline='').write(t);os.chmod(x+'.tmp-en',os.stat(x).st_mode&0o777);assert os.stat(x).st_mtime_ns==st[x];os.replace(x+'.tmp-en',x)
put(Y,open('en.json').read());put(I,i);put(E,e);print('ok',time.ctime(),[os.path.getsize(x) for x in(I,E,Y)])
