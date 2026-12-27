# 把物理第 2 课接进和语文视频同一个播放器的预览页（不改正式网页）
import re,os,sys,json,subprocess,hashlib
S='/private/tmp/claude-501/s/723213812361/scratchpad/'; sys.path.insert(0,S+'src')
from script import SL,WR
B='/Users/yulan/测试/三下预习/'; SRC=B+'新界面预览/index.html'; OUT=B+'新界面预览/物理第2课预览.html'
VD=B+'小学物理启蒙/第2课_新配图预览/voice/'; os.makedirs(VD,exist_ok=True); REC=os.environ.get('REC','')
h=open(SRC,encoding='utf-8').read()
def sub(a,b,n=1):
    global h
    c=h.count(a); assert c==n,(c,a[:90]); h=h.replace(a,b)
# ---- 声音：一句一个文件 ----
def ms(p):
    o=subprocess.run(['afinfo',p],capture_output=True,text=True).stdout
    return int(float(re.search(r'estimated duration: ([\d.]+)',o).group(1))*1000)
lines=[(sp,x) for s in SL for sp,_,x in s['L']]+[('t',x) for _,x in WR]
aud={}; dur={}
for i,(sp,x) in enumerate(lines,1):
    id='w%02d'%i; src=f'{REC}/{id}.mp3' if REC else ''
    if REC:
        name=f'l2n_{id}.mp3'; open(VD+name,'wb').write(open(src,'rb').read())
    else:
        name=f'l2n_{id}.m4a'; a=S+'tts/'+hashlib.md5((sp+x).encode()).hexdigest()+'.aiff'
        subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',a,VD+name],check=True)
    aud[x]=name; dur[name]=ms(VD+name)
# 两道题的题目和“答对啦”用原来的老师录音，只把音量调到和新录音一样
import array,math
if REC:
    for key,x in [('q1','读温度计刻度时，哪种看法的读数才是准确的？'),('q2','水结成冰的“凝固”过程，是在吸热还是放热？'),('r1','答对啦！眼睛平齐红线顶端，读数才不会偏高或偏低。'),('r2','答对啦！液态变回固态，水分子要放出热量，乖乖抱团排整齐。')]:
        w=S+'rec/g_'+key+'.wav'; subprocess.run(['afconvert','-f','WAVE','-d','LEI16','-c','1',B+'小学物理启蒙/audio/l2_'+key+'.m4a',w],check=True)
        d=open(w,'rb').read(); i=d.index(b'data')+8; n=(len(d)-i)//2*2; s=array.array('h',d[i:i+n]); g=min(1.36,32000/max(map(abs,s)))
        for t in range(len(s)): s[t]=int(s[t]*g)
        open(w,'wb').write(d[:i]+s.tobytes()); name='l2n_'+key+'.m4a'
        subprocess.run(['afconvert','-f','m4af','-d','aac','-b','48000',w,VD+name],check=True); aud[x]=name; dur[name]=ms(VD+name); print(key,'x%.2f'%g)
# ---- 剧本：一句一个画面 ----
FACE={'gone':'wow','look':'think','clue':'wow','howhot':'think','why':'think','clock':'think','snowthink':'think','snowq':'think','ice0q':'think','count':'happy','flat':'happy','sum4':'happy','safe':'happy','both':'happy'}
GAP={'clue':1200,'thaw':3000}
sh=[]
for s in SL:
    for sp,sc,x in s['L']:
        o=dict(c=s['chap'],f=FACE.get(sc,'smile'),v=dict(t='ph2',sc=sc)); T=('饺子：' if sp=='j' else '')+x
        o['s']=T; o['sp']=T
        if sp=='j': o['jz']=1
        if sc in GAP: o['gap']=GAP[sc]
        sh.append(o)
    if 'ask' in s:
        q=s['ask']; r={'p2':'答对啦！眼睛平齐红线顶端，读数才不会偏高或偏低。','p5':'答对啦！液态变回固态，水分子要放出热量，乖乖抱团排整齐。'}[q['clip']]
        old={'p2':['从高处往下看','眼睛和液柱顶端平齐看','蹲低了往上看'],'p5':['不断放热','不断吸热','不吸也不放']}[q['clip']]
        sh.append(dict(c=s['chap'],q=q['q'],o=old,a=q['a'],r=r,w=q['wrongFb'],nw=1))
# ---- 画面 ----
v3=open(S+'v3.html',encoding='utf-8').read()
i=v3.index('function buildSceneFX('); j=v3.index('  // =====================================================================\n  // 第 1 幕',i)
sc2=open(S+'src/scenes2.js',encoding='utf-8').read()
a=sc2.index('  const room ='); b=sc2.index('  const freezer =')
sc2=sc2[:a]+'''  const room = (deskY = 500) => `
    <rect x="-400" y="-200" width="2080" height="1120" fill="#fffefb"/>
    <rect x="-400" y="${deskY}" width="2080" height="420" fill="#f8ead2"/><rect x="-400" y="${deskY}" width="2080" height="9" fill="#e6cba0"/>`;
'''+sc2[b:]
def s2(a,b):
    global sc2
    assert sc2.count(a)==1,(sc2.count(a),a[:80]); sc2=sc2.replace(a,b)
s2("const title = (s, col = INK) => tag(0, 0, s, col, '#fffaf0', 30);","const title = s => { let w = 56; for (const ch of s) w += /[\\x00-\\xff]/.test(ch) ? 19 : 33; return `<g transform=\"translate(640,58)\"><rect x=\"${-w / 2}\" y=\"-27\" width=\"${w}\" height=\"54\" rx=\"15\" fill=\"#ffc83d\"/><text y=\"1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"32\" font-weight=\"700\" fill=\"#1d1b19\">${s}</text></g>`; };")
s2("heat(130, 250 +","heat(168, 250 +"); s2("heat(1150, 250 +","heat(1112, 250 +")
fx=v3[i:j]+sc2
helpers=''.join(re.search(p,v3,re.S|re.M).group(0)+'\n' for p in [r'^const clamp = .*?;$',r'^function escXml\(.*?^}',r'^function svgPill\(.*?^}'])
kx='''<script>
// 物理第 2 课的画面（2026-12-25 重画）：一句话一个画面，画面跟着这一句的声音走
(() => {
%s
%s
  const vh = v => `<div class="v-ph2"><svg viewBox="132 22 1016 590" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg></div>`;
  const draw = (sc, lp, t) => { const r = buildSceneFX({ lines: [{ sc, spk: 't' }] }, 0, t, 0, lp); return r.props + r.top; };
  const mount = (el, sc, getLp) => { const svg = el.querySelector('svg'); (function loop() { if (!svg.isConnected) return; svg.innerHTML = draw(sc, getLp(), performance.now()); requestAnimationFrame(loop); })(); };
  window.PH2 = { vh, draw, mount };
  const A = n => (/\\/(?:新界面预览|%%E6%%96%%B0%%E7%%95%%8C%%E9%%9D%%A2%%E9%%A2%%84%%E8%%A7%%88)\\//.test(location.pathname) ? '../' : '') + '小学物理启蒙/第2课_新配图预览/voice/' + n + '?v=%s';
  const aud = %s;
  for (const [k, n] of Object.entries(aud)) window.KX_AUD[k] = A(n);
  Object.assign(window.KX_AUD_MS, %s);
  window.VIDEOS['kx1-l2'] = %s;
  const st = UNITS.find(u => u.id === 'kx1').lessons.find(l => l.id === 'l2').steps[0]; st.name = '温度计与熔化凝固';
})();
</script>
'''
ver=hashlib.md5(json.dumps(dur).encode()).hexdigest()[:6]
msmap={f'{n}?v={ver}':d for n,d in dur.items()}
J=lambda o:json.dumps(o,ensure_ascii=False)
kx=kx%(helpers,fx,ver,J(aud),J(msmap),J(sh))
# 放在主程序之前、UNITS 建好之后
k=h.index('const UNITS = window.UNITS || [];'); kx=kx.replace('<script>\n','').replace('</script>\n',''); k+=len('const UNITS = window.UNITS || [];\n'); h=h[:k]+kx+h[k:]
# ---- 播放器里只加这一课要用的几处 ----
sub("    const VH = {\n","    const VH = {\n      ph2: v => window.PH2.vh(v),\n")
sub("      if (v.t === 'kx' && v.mode)","      if (v.t === 'ph2') { const T = shots[j].s, i0 = j; window.PH2.mount(board.querySelector('.v-ph2'), v.sc, () => { if (k !== i0) return k > i0 ? 1 : 0; const a = window.PH2.at, L = REC.ms(T) || 5000; return Math.min(1, a && a.t === T ? (a.done ? L : a.n ? REC.now() : 0) / (L - 60) : lessonSource?.mode === 'captions' ? pos * 1000 / Math.max(2500, T.length * 225) : 0); }); }\n      if (v.t === 'kx' && v.mode)")
sub("pause: () => a.pause(), resume:","now: () => a.currentTime * 1000, pause: () => a.pause(), resume:")
sub("if (my !== tok) break; if (!ok) return { ok: false, code: 'stopped', reason: 'stopped' };","if (my !== tok) break; if (!ok) return { ok: false, code: 'stopped', reason: 'stopped' }; window.PH2.at = { t: x.text, done: 1 };")
sub("last = ms; EN1F.pos(ms);","last = ms; window.PH2.at = { t: x.text, ms, n: performance.now() }; EN1F.pos(ms);")
sub("o.onLine?.(x.id); EN1F.begin(x.id);","window.PH2.at = { t: x.text, ms: 0, n: 0 }; o.onLine?.(x.id); EN1F.begin(x.id);")
sub("wrongOf = s => s.pick ? s.w","wrongOf = s => s.pick || s.nw ? s.w")
sub("text: pre ?? lineOf(i), gap: 350 }]","text: pre ?? lineOf(i), gap: pre == null && shots[i].gap || 350 }]")
sub("const duoV = shots.some(s => s.say?.some(x => PRE.test(x))),","const duoV = shots.some(s => s.jz || s.say?.some(x => PRE.test(x))),")
sub('''<div class="vp ${u.subj}" id="vp"><div class="vstage ${u.subj}" id="vs">''','''<div class="vp ${st.src === 'kx1-l2' ? 'yw ph2' : u.subj}" id="vp"><div class="vstage ${st.src === 'kx1-l2' ? 'yw ph2' : u.subj}" id="vs">''')
css='''<style id="ph2-css">
/* 物理第 2 课：版面和语文视频一样，轮到饺子说话时，饺子站到汤圆的位置 */
.vstage.ph2.duo .vboard{left:21%!important;right:2.5%!important}
.vstage.ph2.duo .vty{width:21%;opacity:1!important}.vstage.ph2 .vjz{bottom:15.5%;left:1%;right:auto;width:18.5%;display:none!important;opacity:1!important}
.vstage.ph2.jzt .vjz{display:block!important}.vstage.ph2.jzt .vty{display:none}
.v-ph2{position:absolute;inset:0}.v-ph2 svg{width:100%;height:100%;display:block;font-family:inherit}.vin:has(.v-ph2){padding:0;animation:none}
</style>
'''
sub('</head>',css+'</head>') if h.count('</head>')==1 else None
if 'ph2-css' not in h: q=h.index('</head>'); h=h[:q]+css+h[q:]
# 预览的学习记录单独存，不混进正式记录
iso="<script>(()=>{const P='ph2pv-',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>\n"
q=re.search(r'<head[^>]*>',h[:200000]); q=q.end() if q else h.index('<meta'); h=h[:q]+iso+h[q:]
open(OUT,'w',encoding='utf-8').write(h); print(len(sh),'个画面和题',sum(dur.values())/1000)
