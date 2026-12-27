# 把一课物理预览页里的汤圆换成 Q 版老师，另存一份，原来那份不动。用法：python3 换老师.py 4 物理第4课_Claude.html 物理第4课_新老师.html [老师的名字]
# 口型按录音算好，存在 口型_第N课.json，录音没变就不重算
import sys,re,json,os,time,hashlib,urllib.parse; sys.dont_write_bytecode=True
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path[:0]=[H,H+'../检查工具']; import 口型; from chrome import Page
N,SRC,DST=sys.argv[1:4]; NAME=sys.argv[4] if len(sys.argv)>4 else '老师'; assert SRC!=DST; R='/Users/yulan/协作/三下预习/'
h=open(R+'新界面预览/'+SRC,encoding='utf-8',newline='').read()
i=h.index(f'// ===== 物理第 {N} 课 ====='); e=h.index('\n})();\n',i); L=h[i:e]
# 1 这一课里要念的句子和录音（课里、小题、课后都算；包子的句子不用）
p=Page('http://localhost:18765/'+urllib.parse.quote('新界面预览/'+SRC)+'#kx1',1200,700)
for _ in range(60):
    if p.js("!!(window.VIDEOS&&window.VIDEOS['kx1-l%s'])"%N): break
    time.sleep(.3)
A=json.loads(p.js("JSON.stringify(window.KX_AUD)")); V=json.loads(p.js("JSON.stringify(window.VIDEOS['kx1-l%s'])"%N)); p.close()
J={s['sp'].replace('包子：','') for s in V if s.get('jz')}; need=set()
def walk(o):
    if isinstance(o,str): need.add(o)
    elif isinstance(o,dict): [walk(x) for x in o.values()]
    elif isinstance(o,list): [walk(x) for x in o]
walk(V); T={t:u for t,u in A.items() if t not in J and (t in need or f'物理第{N}课/录音/' in u)}
cf=H+f'口型_第{N}课.json'; old=json.load(open(cf,encoding='utf-8')) if os.path.exists(cf) else {}
def one(z):
    t,u=z; f=os.path.normpath(R+'新界面预览/'+urllib.parse.unquote(u.split('?')[0])); k=u.split('/')[-2]+'/'+u.split('/')[-1]; g=hashlib.md5(open(f,'rb').read()+t.encode()).hexdigest()[:8]
    if old.get(k,{}).get('g')==g: return k,old[k]
    try: return k,dict(g=g,m=口型.mouth(f,t))
    except Exception as x: print('没算出',t[:20],repr(x)[:120]); return k,None
with ThreadPoolExecutor(4) as X: M={k:v for k,v in X.map(one,T.items()) if v}
json.dump(M,open(cf,'w',encoding='utf-8'),ensure_ascii=False); print('口型',len(M),'/',len(T))
# 2 换画面。图直接放进网页里，不用另外下载，不会缺图
import base64; PIC={n:'data:image/png;base64,'+base64.b64encode(open(H+f'Q版零件/{n}.png','rb').read()).decode() for n in ('身体','嘴1','嘴2','嘴3','眨眼')}
def sub(a,b,c=1):
    global L
    assert L.count(a)==c,(L.count(a),a[:80]); L=L.replace(a,b)
sub("  const SEQ = ['H', 'A', 'M'",'''  // ---------- Q 版老师：半身站在右边，嘴型按录音对 ----------
  const TT = '''+json.dumps(PIC,ensure_ascii=False)+''', TM = '''+json.dumps({k:v['m'] for k,v in M.items()},ensure_ascii=False)+''';
  if (!window.__sayHook) { window.__sayHook = 1; const P = HTMLMediaElement.prototype, f = P.play; P.play = function () { if (!/^data:/.test(this.src)) window.__say = this; return f.call(this); }; }
  const tMouth = t => { const a = window.__say; if (!a || a.paused || a.ended) return 0; const m = TM[decodeURIComponent(a.src).split('/').slice(-2).join('/')]; return m ? +(m[Math.floor((a.currentTime + .03) * 25)] || 0) : [1, 2, 0, 1, 3, 2, 1, 0][Math.floor(t / 120) % 8]; };
  // 图是 876×710：头顶 75，腰 700
  const tSvg = () => `<image href="${TT.身体}" width="876" height="710"/>` + [1, 2, 3].map(n => `<image class="tm${n}" href="${TT['嘴' + n]}" x="377" y="339" width="130" height="95" opacity="0"/>`).join('') + `<image class="tb" href="${TT.眨眼}" x="330" y="255" width="230" height="90" opacity="0"/>`;
  const tAct = (box, m, t) => { if (box._m !== m) { box._m = m; for (const n of [1, 2, 3]) box.querySelector('.tm' + n).setAttribute('opacity', n === m ? 1 : 0); } const b = t % 3900 < 140 ? 1 : 0; if (box._b !== b) { box._b = b; box.querySelector('.tb').setAttribute('opacity', b); } };
  const tFace = () => `<svg class="tface" viewBox="250 60 390 435" style="width:100%;height:100%;display:block">${tSvg()}</svg>`;
  (function f() { const t = performance.now(); document.querySelectorAll('.tface').forEach(b => tAct(b, tMouth(t), t)); requestAnimationFrame(f); })();
  const SEQ = ['H', 'A', 'M'''+"'")
sub("put2('#tyPuppet', heroHTML('ph2' + Date.now()), -14, 398, 1);","{ const G = el.querySelector('#tangyuan'); G.setAttribute('transform', 'translate(@@X@@ 624) scale(.45)'); G.innerHTML = `<g id=\"tyPuppet\"><g transform=\"translate(-408 -704)\">${tSvg()}</g></g>`; }")
sub("mouth('#tyPuppet .ty', who === 't' ? m : 'rest');","tAct(g('#tyPuppet'), who === 't' ? tMouth(t) : 0, t);")
sub("if (who === 't') mv('#tyPuppet', sin(t / 190) * 6, sin(t / 240) * 2.2); else mv('#tyPuppet', sin(t / 700 + 1) * 5, 0);","g('#tyPuppet').setAttribute('transform', `translate(0 ${(3 + sin(t / 700 + 1) * 3).toFixed(1)}) rotate(${(who === 't' ? sin(t / 520) * .8 : 0).toFixed(2)})`);")
L=L.replace('@@X@@','1171')
sub("${m[0]}</b>${n.data.slice(3)}","${m[1] === '汤圆' ? '"+NAME+"：' : m[0]}</b>${n.data.slice(3)}")
sub("${heroHTML('lb' + Date.now())}","${tFace()}"); sub("${heroHTML('sc' + Date.now())}","${tFace()}")
# 3 老师比汤圆高，贴着她的东西往左挪一点
MV={'4':[('thermo(1000, 500, c, 230)','thermo(962, 490, c, 230)'),("thermo(990, 500, -5, 250) + op(R(.1, .22), tag(985, 200,","thermo(950, 500, -5, 250) + op(R(.1, .22), tag(945, 200,")]}
for x,y in MV.get(N,[]): sub(x,y)
h=h[:i]+L+h[e:]
m=re.search(r"const P='(ph%s-\w+-)'"%N,h); assert m; h=h.replace(m[0],m[0][:-1]+"t-'",1)      # 学习记录另外存
open(R+'新界面预览/'+DST,'w',encoding='utf-8',newline='').write(h); print('做好了',DST)
print('包子喊“汤圆”的句子（名字定了要重录）：',[t for t in J if '汤圆' in t]); print('老师的句子里有“汤圆”：',[t for t in T if '汤圆' in t])
