# 把物理第 2 课接进和语文视频同一个播放器的预览页（不改正式网页）
import re,os,sys,json,subprocess,hashlib
S=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,S+'src')
from script import SL,WR
B='/Users/yulan/协作/三下预习/'; SRC=B+'备份/2026-12-24_物理第2课换新视频前/新界面预览/index.html'; OUT=os.environ.get('OUT') or B+'新界面预览/物理第2课_课后预览.html'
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
NQ={'p2':('读温度计的时候，怎么看才准？','答对啦！眼睛和红线顶一样高，平平地看过去，读出来才准。','w51','w52'),'p5':('水结成冰，叫凝固。凝固的时候，是吸热，还是放热？','答对啦！水结成冰的时候，热往外跑，这就是放热。','w53','w54')}
NEW=bool(REC) and all(os.path.exists(f'{REC}/w{n}.mp3') for n in (51,52,53,54))
if NEW:
    for k in [x for x,n in aud.items() if re.search('_[qr][12]',n)]: dur.pop(aud.pop(k))
    for q,r_,a1,a2 in NQ.values():
        for x,id in ((q,a1),(r_,a2)): name=f'l2n_{id}.mp3'; open(VD+name,'wb').write(open(f'{REC}/{id}.mp3','rb').read()); aud[x]=name; dur[name]=ms(VD+name)
PRAISE='答对啦！'
if NEW:
    import wave
    def cut(id,a,b,name):
        w=S+'rec/cut.wav'; subprocess.run(['afconvert','-f','WAVE','-d','LEI16','-c','1',f'{REC}/{id}.mp3',w],check=True)
        f=wave.open(w); R=f.getframerate(); f.setpos(int(a*R)); d=f.readframes(int(b*R)-int(a*R) if b else f.getnframes()); o=wave.open(VD+name,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(R); o.writeframes(d); o.close(); return int(len(d)/2/R*1000)
    assert '"'+PRAISE+'"' not in h
    aud[PRAISE]='l2n_w52a.wav'; dur['l2n_w52a.wav']=cut('w52',0,.95,'l2n_w52a.wav')
    for (q,r_,a1,a2),t0 in zip(NQ.values(),(1.2,1.1)):
        x=r_.replace(PRAISE,''); name=f'l2n_{a2}b.wav'; aud[x]=name; dur[name]=cut(a2,t0,None,name)
import after
have=0; FIX=json.load(open(REC+'/音量调好/来源.json')) if os.path.exists(REC+'/音量调好/来源.json') else {}
for id,_,x,_2 in after.REC:
    f=f'{REC}/{id}.mp3'
    if REC and os.path.exists(f):
        # 音量太小或要剪的句子用“音量调好”里的；原录音重录过（对不上来源.json）就用新的原录音
        g=f'{REC}/音量调好/{id}.wav'; b=open(f,'rb').read()
        if FIX.get(id)==hashlib.md5(b).hexdigest() and os.path.exists(g): name=f'l2n_{id}.wav'; b=open(g,'rb').read()
        else: name=f'l2n_{id}.mp3'
        open(VD+name,'wb').write(b); aud[x]=name; dur[name]=ms(VD+name); have+=1
print('课后录音',have,'/',len(after.REC))
print('补录已换上' if NEW else '补录还没到，小题先用旧录音')
# ---- 剧本：一句一个画面 ----
FACE={'gone':'wow','look':'think','clue':'wow','howhot':'think','why':'think','clock':'think','snowthink':'think','snowq':'think','ice0q':'think','count':'happy','flat':'happy','sum4':'happy','safe':'happy','both':'happy'}
GAP={'clue':1200,'thaw':3000}
sh=[]
for s in SL:
    for sp,sc,x in s['L']:
        o=dict(c=s['chap'],f=FACE.get(sc,'smile'),v=dict(t='ph2',sc=sc)); T=('饺子：' if sp=='j' else '')+x
        o['sp']=T; o['s']=('饺子：' if sp=='j' else '汤圆：')+x
        if sp=='j': o['jz']=1
        if sc in GAP: o['gap']=GAP[sc]
        sh.append(o)
    if 'ask' in s:
        q=s['ask']; r={'p2':'答对啦！眼睛平齐红线顶端，读数才不会偏高或偏低。','p5':'答对啦！液态变回固态，水分子要放出热量，乖乖抱团排整齐。'}[q['clip']]
        old={'p2':['从高处往下看','眼睛和红线顶一样高，平着看','蹲低了往上看'],'p5':['不断放热','不断吸热','不吸也不放']}[q['clip']]
        qt=q['q']
        if NEW: qt,r=NQ[q['clip']][:2]; r=r.replace(PRAISE,'')
        sh.append(dict(c=s['chap'],q=qt,o=old,a=q['a'],r=r,w=q['wrongFb'],nw=1,pr=PRAISE,hs={'p2':[[0,'hi2'],[.61,'lo'],[.86,'flat']],'p5':[[0,'out']]}[q['clip']],rv={'p2':['flat'],'p5':['ice0','水结冰的时候，是几度？','水结冰：热往外跑，叫放热']}[q['clip']]))
# ---- 画面 ----
v3=open(S+'v3.html',encoding='utf-8').read()
i=v3.index('function buildSceneFX('); j=v3.index('  // =====================================================================\n  // 第 1 幕',i)
sc2=open(S+'src/scenes2.js',encoding='utf-8').read()
fx=v3[i:j]+sc2
P=open(B+'小学物理启蒙/第2课_新配图预览/index.html',encoding='utf-8').read()
q=P.index('<svg id="stageSvg"'); stage=P[q:P.index('</svg>',q)+6].replace('img_l2/','@@IMG@@')
helpers=''.join(re.search(p,v3,re.S|re.M).group(0)+'\n' for p in [r'^const clamp = .*?;$',r'^function escXml\(.*?^}',r'^function svgPill\(.*?^}'])
kx='''<script>
// 物理第 2 课的画面（2026-12-25 重画）：一句话一个画面，画面跟着这一句的声音走
(() => {
%s
%s
  const vh = () => '<div class="v-ph2"></div>';
  const BASE = (/\\/(?:新界面预览|%%E6%%96%%B0%%E7%%95%%8C%%E9%%9D%%A2%%E9%%A2%%84%%E8%%A7%%88)\\//.test(location.pathname) ? '../' : '') + '小学物理启蒙/第2课_新配图预览/';
  const STAGE = %s.replaceAll('@@IMG@@', BASE + 'img_l2/');
  const SEQ = ['H', 'A', 'M', 'H', 'O', 'A', 'H', 'rest'];
  // 整幅画面放在播放器底下的一层，和第一版预览同一套画：1280×720，左饺子右汤圆
  const layer = (vs, c0) => {
    let el;
    vs.insertAdjacentHTML('afterbegin', `<div class="ph2-lay">${STAGE}</div>`); el = vs.querySelector('.ph2-lay'); el.cur = c0;
    // 人物用英语、语文里固定的那套（heroHTML 汤圆、jiaoHTML 饺子），站的位置和大小不变；汤圆站右边，教鞭朝画面，所以左右翻一下
    const put2 = (id, html, x, y, flip) => {
      const w = document.createElement('div'); w.innerHTML = html; const [feet, ty] = w.firstElementChild.children, G = el.querySelector(id);
      feet.setAttribute('x', 0); feet.setAttribute('y', 174); feet.setAttribute('width', 200); feet.setAttribute('height', 40);
      ty.setAttribute('x', 0); ty.setAttribute('y', 0); ty.setAttribute('width', 200); ty.setAttribute('height', 200); ty.style.overflow = 'visible';
      ty.querySelector(':scope > ellipse')?.remove();
      G.innerHTML = `<g transform="translate(${x},${y}) scale(${flip ? -3.75 : 3.75},3.75) translate(-100,-214)"></g>`; G.firstChild.append(feet, ty);
    };
    put2('#jzPuppet', jiaoHTML(), 0, 372); put2('#tyPuppet', heroHTML('ph2' + Date.now()), -14, 398, 1);
    const g = s => el.querySelector(s), put = (e, h) => { if (e._h !== h) { e._h = h; e.innerHTML = h; } };
    const mouth = (w, m) => { const e = g(w); if (e.dataset.m !== m) e.dataset.m = m; };
    const mv = (s, y, a) => g(s).setAttribute('transform', `translate(0, ${y.toFixed(1)}) rotate(${a.toFixed(1)} 0 380)`), sin = Math.sin;
    (function loop() {
      if (!el.isConnected) return; requestAnimationFrame(loop); const t = performance.now(), c = el.cur, sub = vs.querySelector('.vsub'), n = sub.firstChild;
      if (n?.nodeType === 3) { const m = /^(汤圆|饺子)：/.exec(n.data); if (m) sub.innerHTML = `<span><b class="${m[1] === '汤圆' ? 'spk-t' : 'spk-j'}">${m[0]}</b>${n.data.slice(3)}</span>`; }
      const talk = c.talk(), who = talk ? (c.ans ? 't' : c.spk) : '', m = SEQ[Math.floor(t / 120) %% SEQ.length];
      const fx = buildSceneFX({ lines: [{ sc: c.sc, spk: c.spk, mood: 'smile' }] }, 0, t, 0, c.lp());
      put(g('#propLayer'), fx.props); put(g('#topPill'), c.ti?.length ? fx.top.replace(c.ti[0], c.ti[1]) : fx.top);
      mouth('#jzPuppet .ty', who === 'j' ? m : 'rest'); mouth('#tyPuppet .ty', who === 't' ? m : 'rest');
      if (who === 'j') mv('#jzPuppet', sin(t / 190) * 6, sin(t / 220) * 2.4); else mv('#jzPuppet', sin(t / 650) * 5, 0);
      if (who === 't') mv('#tyPuppet', sin(t / 190) * 6, sin(t / 240) * 2.2); else mv('#tyPuppet', sin(t / 700 + 1) * 5, 0);
    })();
    return el;
  };
  const mount = (vs, c) => { const old = vs.querySelector('.ph2-lay'); if (old) old.cur = c; else layer(vs, c); };
  window.PH2 = { vh, mount, fx: buildSceneFX };
@@LAB@@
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
kx=kx%(helpers,fx,json.dumps(stage,ensure_ascii=False).replace('</','<\\/'),ver,J(aud),J(msmap),J(sh))
kx=kx.replace('@@LAB@@',open(S+'src/lab.js',encoding='utf-8').read().replace('@@SAYS@@',J(after.SAYS))+open(S+'src/quiz.js',encoding='utf-8').read().replace('@@CARDS@@',J(after.CARDS)))
# 放在主程序之前、UNITS 建好之后
k=h.index('const UNITS = window.UNITS || [];'); kx=kx.replace('<script>\n','').replace('</script>\n',''); k+=len('const UNITS = window.UNITS || [];\n'); h=h[:k]+kx+h[k:]
# ---- 播放器里只加这一课要用的几处 ----
sub("    const VH = {\n","    const VH = {\n      ph2: v => window.PH2.vh(v),\n")
sub("      if (v.t === 'kx' && v.mode)","""      if (v.t === 'ph2') { const T = shots[j].sp, i0 = j; window.PH2.mount(stage, { sc: v.sc, spk: shots[j].jz ? 'j' : 't', get ans() { return k !== i0; }, talk: () => { const a = window.PH2.at; return playing && !held && !!a && !a.done && a.n > 0; }, lp: () => { if (k !== i0) return k > i0 ? 1 : 0; const a = window.PH2.at, L = REC.ms(T) || 5000; return Math.min(1, a && a.t === T ? (a.done ? L : a.n ? REC.now() : 0) / (L - 60) : lessonSource?.mode === 'captions' ? pos * 1000 / Math.max(2500, T.length * 225) : 0); } }); }
      if (v.t === 'kx' && v.mode)""")
sub("sub.textContent = s.q; face('think');\n        board.querySelector('.o')","if (vis[i - 1]?.t === 'ph2') { const P0 = shots[i - 1]; window.PH2.mount(stage, { sc: P0.v.sc, spk: 't', ans: 1, lp: () => 1, talk: () => { const a = window.PH2.at; return playing && !held && !!a && !a.done && a.n > 0; } }); } sub.textContent = s.q; face('think');\n        board.querySelector('.o')")
sub("pause: () => a.pause(), resume:","now: () => a.currentTime * 1000, pause: () => a.pause(), resume:")
sub("if (my !== tok) break; if (!ok) return { ok: false, code: 'stopped', reason: 'stopped' };","if (my !== tok) break; if (!ok) return { ok: false, code: 'stopped', reason: 'stopped' }; window.PH2.at = { t: x.text, done: 1 };")
sub("last = ms; EN1F.pos(ms);","last = ms; window.PH2.at = { t: x.text, ms, n: performance.now() }; EN1F.pos(ms);")
sub("o.onLine?.(x.id); EN1F.begin(x.id);","window.PH2.at = { t: x.text, ms: 0, n: 0 }; o.onLine?.(x.id); EN1F.begin(x.id);")
sub("wrongOf = s => s.pick ? s.w","wrongOf = s => s.pick || s.nw ? s.w")
sub("text: pre ?? lineOf(i), gap: 350 }]","text: pre ?? lineOf(i), gap: pre == null && shots[i].gap || 350 }]")
sub("const duoV = shots.some(s => s.say?.some(x => PRE.test(x))),","const duoV = shots.some(s => s.jz || s.say?.some(x => PRE.test(x))),")
sub('''<div class="vp ${u.subj}" id="vp"><div class="vstage ${u.subj}" id="vs">''','''<div class="vp ${st.src === 'kx1-l2' ? 'yw ph2' : u.subj}" id="vp"><div class="vstage ${st.src === 'kx1-l2' ? 'yw ph2' : u.subj}" id="vs">''')
sub("      const s = shots[qi], ok = s.pick ? a === 1 : a === s.a;\n","""      const s = shots[qi], ok = s.pick ? a === 1 : a === s.a;
      if (s.hs) {   // 物理第 2 课：答完马上回到画面。答对：打勾、念“答对啦”就回去；第一次答错：看图听提示再选；第二次答错：告诉答案，接着往下播
        const S = s, src = lessonSource, bt = () => [...board.querySelectorAll('.o button')];
        const pic = (scOf, lp, ti, text) => { board.innerHTML = ''; sub.textContent = '汤圆：' + text; window.PH2.mount(stage, { get sc() { return scOf(); }, spk: 't', ans: 1, ti, lp, talk: () => { const a = window.PH2.at; return playing && !held && !!a && !a.done && a.n > 0; } }); };
        let mx = 0; const at = T => { const a = window.PH2.at; return mx = Math.max(mx, a && a.t === T ? a.done ? 1 : a.n ? Math.min(1, REC.now() / ((REC.ms(T) || 5000) - 60)) : 0 : 0); };
        const say = async t => { ans = null; const r = await NAR.read(linesOf(0, t), { rate, source: src }); if (g !== gen) return false; if (!r.ok) { halt(r); return false; } return true; };
        const back = () => pic(() => S.rv[0], () => 1, S.rv.slice(1), S.r);
        let okk = ok, tries = 1, pick = a;
        while (!okk && tries < 2) {
          bt()[pick]?.classList.add('gone'); bt().forEach(b => { b.disabled = true; }); face('think');
          const wait = new Promise(res => setTimeout(res, 700)); await wait; if (g !== gen) return;
          pic(() => { const f = at(S.w); let x = S.hs[0][1]; S.hs.forEach(([t0, c]) => { if (f >= t0) x = c; }); return x; }, () => S.hs.length > 1 ? 1 : .5 + .32 * at(S.w), null, S.w);
          if (!await say(S.w)) return;
          const bad = pick, P = new Promise(res => { ans = { i: qi, res }; }); showShot(qi); const x = bt()[bad]; if (x) { x.classList.add('gone'); x.disabled = true; }
          pick = await P; if (g !== gen) return; tries++; okk = pick === S.a;
          if (!okk) { bt()[bad]?.classList.add('gone'); bt()[pick]?.classList.add('gone'); }
        }
        ans = null; bt().forEach((b, x) => { b.disabled = true; if (x === S.a) b.classList.add('right'); });
        if (okk) { sub.textContent = '汤圆：' + S.pr; if (!await say(S.pr)) return; back(); return play(qi + 1, S.r); }
        const p = play(qi + 1, S.r), g2 = gen; sub.textContent = '汤圆：' + S.r; setTimeout(() => { if (g2 === gen && painted === qi) back(); }, 1800); return p;
      }
""")
sub("      let temp = 20, eye = 'mid';\n","      return window.PH2.labPage(box);\n      let temp = 20, eye = 'mid';\n")
i=h.index("{ k: 'choice', q: '普通玻璃温度计里的红线"); j=h.index("          ]},\n          { id: 'sum', type: 'kxsum', kind: 'l2'",i); h=h[:i]+',\n            '.join(J(q) for q in after.QS)+'\n'+h[j:]
sub("  quiz(box, st) {\n","  quiz(box, st) {\n    if (st.qs[0]?.ph) return window.PH2.quiz2(box, st);\n")
sub("  kxsum(box) {\n    if (cur.st?.kind === 'l2') {\n","  kxsum(box) {\n    if (cur.st?.kind === 'l2') {\n      return window.PH2.cards2(box);\n")
sub("${['yw', 'sx', 'en'].map(s => { const list = open","${['yw', 'sx', 'en', ...(open.some(m => m.qid.startsWith('kx')) ? ['kx'] : [])].map(s => { const list = open")
sub('<p class="qq">${esc(q.q)}</p>${q.say ?','${q.ph ? window.PH2.qpic(q.ph) : ""}<p class="qq">${esc(q.q)}</p>${q.say ?')
sub("  if (st.type === 'quiz' && !isDone(u, l, st)) $('#go', box)?.click();","  if (st.type === 'quiz' && !st.qs[0]?.ph && !isDone(u, l, st)) $('#go', box)?.click();")   # 物理小测先停在开始页
sub("title: '温度计互动实验室'","title: '动手实验室'")
css='''<style id="ph2-css">
/* 物理第 2 课：画面用原来那一幅（左饺子、右汤圆），只有播放按钮和语文一样 */
.vstage.ph2{background:radial-gradient(ellipse at 50% 42%,#fffdf6 0%,#fbf1dc 68%,#f2e2c4 100%)!important}
.ph2-lay{position:absolute;inset:0;font-family:-apple-system,system-ui,"PingFang SC","Microsoft YaHei",sans-serif;font-weight:400}
.ph2-lay::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 4px #5a3d28,inset 0 0 0 9px #fdf6e3;opacity:.92}
.ph2-lay>svg{position:relative;width:100%;height:100%;display:block}
.ph2-lay .tyb{animation:none!important}
.ph2-lay .jz-m{transform-origin:100px 148px}.ph2-lay .ty[data-m]:not([data-m=rest]) .jz-m{animation:jzTalk .22s ease-in-out infinite alternate}
.ph2-lay .char-body{transform-box:fill-box;transform-origin:center bottom}
.vstage.ph2 .vty,.vstage.ph2 .vjz{display:none!important}
.vstage.ph2 .vboard,.vstage.ph2.duo .vboard{left:0!important;right:0!important;top:0!important;bottom:15%!important;background:none!important;border:0!important;border-radius:0!important}
.vstage.ph2 .vsub{font-size:2.12cqw;line-height:1.3;font-weight:600}.vstage.ph2 .vsub .spk-t{color:#7dd3fc}.vstage.ph2 .vsub .spk-j{color:#fbcfe8}
.vp.ctl .vsub b{color:transparent!important}
.vstage.ph2 .vboard:has(.v-q){background:rgba(21,36,58,.46)!important}
.vstage.ph2 .v-q .right{background:#dcfce7;border-color:#16a34a}.vstage.ph2 .v-q .right::before{content:'✓ ';color:#16a34a;font-weight:800}.vstage.ph2 .v-q .gone{background:#ececec!important;border-color:#c9c9c9!important;color:#a3a3a3!important}
.vstage.ph2 .vin:has(.v-q){padding:0;display:grid;place-items:center}
.vstage.ph2 .v-q{width:52cqw;height:auto;background:#fff;border-radius:2cqw;padding:1.8cqw 3cqw;gap:1.2cqw}.vstage.ph2 .v-q p{font-size:2.6cqw!important;line-height:1.35;margin:0}.vstage.ph2 .v-q .o button{font-size:2.1cqw!important;padding:.7cqw 1.6cqw!important}
</style>
'''
sub('</head>',css+'</head>') if h.count('</head>')==1 else None
if 'ph2-css' not in h: q=h.index('</head>'); h=h[:q]+css+h[q:]
# 预览的学习记录单独存，不混进正式记录
iso="<script>(()=>{const P='ph2pv-',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>\n"
q=re.search(r'<head[^>]*>',h[:200000]); q=q.end() if q else h.index('<meta'); h=h[:q]+iso+h[q:]
open(OUT,'w',encoding='utf-8').write(h); print(len(sh),'个画面和题',sum(dur.values())/1000)
