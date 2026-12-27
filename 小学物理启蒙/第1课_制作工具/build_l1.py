# 把物理第 1 课《水分子的变身》接进和语文/物理第 2 课同一个播放器的预览页
# 只生成预览文件 /Users/yulan/协作/三下预习/新界面预览/物理第1课_视频预览.html
# 不改正式网页、不改第 2 课工具、声音来自独立目录 物理第1课新录/（p01..p48.mp3）
import re, os, sys, json, subprocess, hashlib

S = os.path.dirname(os.path.abspath(__file__)) + '/'
sys.path.insert(0, S + 'src')
from script_l1 import SL

B = '/Users/yulan/协作/三下预习/'
SRC = B + '备份/2026-12-24_物理第2课换新视频前/新界面预览/index.html'
REC_DIR = B + '物理第1课新录/'
OUT = os.environ.get('OUT') or B + '新界面预览/物理第1课_视频预览.html'

h = open(SRC, encoding='utf-8').read()

def sub(a, b, n=1):
    global h
    c = h.count(a)
    assert c == n, (c, a[:90])
    h = h.replace(a, b)

def ms(p):
    o = subprocess.run(['afinfo', p], capture_output=True, text=True).stdout
    m = re.search(r'estimated duration: ([\d.]+)', o)
    return int(float(m.group(1)) * 1000) if m else 5000

# ---- 声音映射：p01..p48.mp3（直接指向 ../物理第1课新录/）----
lines = [(sp, x) for s in SL for sp, _, x in s['L']]
assert len(lines) == 41, len(lines)
aud = {}
dur = {}
for i, (sp, x) in enumerate(lines, 1):
    name = f'p{i:02d}.mp3'
    p = REC_DIR + name
    assert os.path.exists(p), f'缺少录音 {p}'
    aud[x] = name
    dur[name] = ms(p)

# 2 道互动题 + 表扬 + 提示
extras = [
    ('p42.mp3', '冰块本来硬邦邦的，化成水后为什么就能流动了？'),
    ('p43.mp3', '水分子松开了手，挤在一起自由滑动，所以水就能流动啦。'),
    ('p44.mp3', '没关系，再看一眼放大镜里的水分子：它们没有飞走，只是松开手，可以滑来滑去啦。'),
    ('p45.mp3', '烧开水时，壶嘴上方冒出的“白气”是什么？'),
    ('p46.mp3', '“白气”不是气体，而是水蒸气遇冷变成的小水滴。'),
    ('p47.mp3', '没关系，还记得刚才的秘密吗？真正的水蒸气是看不见的，能看见的白气一定是液体小水滴哦。'),
    ('p48.mp3', '答对啦！'),
]
for name, x in extras:
    p = REC_DIR + name
    assert os.path.exists(p), f'缺少录音 {p}'
    aud[x] = name
    dur[name] = ms(p)

ver = hashlib.md5(json.dumps(dur, sort_keys=True).encode()).hexdigest()[:6]
msmap = {f'{n}?v={ver}': d for n, d in dur.items()}
print('已接入录音:', len(dur), '段, 总时长:', round(sum(dur.values()) / 1000, 1), '秒')

# ---- 剧本：一句一个画面 ----
FACE = {
    'spoutq': 'wow', 'three': 'think', 'cute': 'happy', 'ice_tilt': 'wow',
    'level_drop': 'wow', 'invisible': 'think', 'fog_q': 'think', 'ahha': 'happy',
    'clothes': 'think', 'cola': 'wow', 'three_ex': 'happy', 'ready': 'happy',
}
sh = []
for s in SL:
    for sp, sc, x in s['L']:
        o = dict(c=s['chap'], f=FACE.get(sc, 'smile'), v=dict(t='ph1', sc=sc))
        T = ('饺子：' if sp == 'j' else '') + x
        o['sp'] = T
        o['s'] = ('饺子：' if sp == 'j' else '汤圆：') + x
        if sp == 'j':
            o['jz'] = 1
        sh.append(o)
    if 'ask' in s:
        q = s['ask']
        pr = '答对啦！'
        r = q['fb'].replace(pr, '')
        hs = {'p1': [[0, 'mol_slide']], 'p2': [[0, 'invisible']]}[q['clip']]
        rv = {'p1': ['mol_slide'], 'p2': ['fog_drops']}[q['clip']]
        sh.append(dict(
            c=s['chap'],
            q=q['q'],
            o=[re.sub(r'^[A-C]\.\s*', '', x) for x in q['opts']],
            a=q['a'],
            r=r,
            w=q['wrongFb'],
            nw=1,
            pr=pr,
            hs=hs,
            rv=rv,
        ))

# ---- 画面 ----
v3 = open(S + 'v3.html', encoding='utf-8').read()
i = v3.index('function buildSceneFX(')
j = v3.index('  // =====================================================================\n  // 第 1 幕', i)
sc1 = open(S + 'src/scenes1.js', encoding='utf-8').read()
fx = v3[i:j] + sc1

P = open(B + '小学物理启蒙/第2课_新配图预览/index.html', encoding='utf-8').read()
q = P.index('<svg id="stageSvg"')
stage = P[q:P.index('</svg>', q) + 6].replace('img_l2/', '@@IMG@@')
helpers = ''.join(re.search(p, v3, re.S | re.M).group(0) + '\n' for p in [
    r'^const clamp = .*?;$',
    r'^function escXml\(.*?^}',
    r'^function svgPill\(.*?^}',
])

kx = '''<script>
// 物理第 1 课《水分子的变身》画面：一句一景，跟着真实配音进度同步（汤圆 Zephyr / 饺子 Leda）
(() => {
%s
%s
  const vh = () => '<div class="v-ph1"></div>';
  const BASE = (/\\/(?:新界面预览|%%E6%%96%%B0%%E7%%95%%8C%%E9%%9D%%A2%%E9%%A2%%84%%E8%%A7%%88)\\//.test(location.pathname) ? '../' : '') + '小学物理启蒙/第2课_新配图预览/';
  const STAGE = %s.replaceAll('@@IMG@@', BASE + 'img_l2/');
  const SEQ = ['H', 'A', 'M', 'H', 'O', 'A', 'H', 'rest'];
  const layer = (vs, c0) => {
    vs.insertAdjacentHTML('afterbegin', `<div class="ph1-lay">${STAGE}</div>`);
    const el = vs.querySelector('.ph1-lay'); el.cur = c0;
    const put2 = (id, html, x, y, flip) => {
      const w = document.createElement('div'); w.innerHTML = html;
      const [feet, ty] = w.firstElementChild.children, G = el.querySelector(id);
      feet.setAttribute('x', 0); feet.setAttribute('y', 174); feet.setAttribute('width', 200); feet.setAttribute('height', 40);
      ty.setAttribute('x', 0); ty.setAttribute('y', 0); ty.setAttribute('width', 200); ty.setAttribute('height', 200); ty.style.overflow = 'visible';
      ty.querySelector(':scope > ellipse')?.remove();
      G.innerHTML = `<g transform="translate(${x},${y}) scale(${flip ? -3.75 : 3.75},3.75) translate(-100,-214)"></g>`; G.firstChild.append(feet, ty);
    };
    put2('#jzPuppet', jiaoHTML(), 0, 372); put2('#tyPuppet', heroHTML('ph1' + Date.now()), -14, 398, 1);
    const g = s => el.querySelector(s), put = (e, h) => { if (e._h !== h) { e._h = h; e.innerHTML = h; } };
    const mouth = (w, m) => { const e = g(w); if (e && e.dataset.m !== m) e.dataset.m = m; };
    const mv = (s, y, a) => { const e = g(s); if (e) e.setAttribute('transform', `translate(0, ${y.toFixed(1)}) rotate(${a.toFixed(1)} 0 380)`); }, sin = Math.sin;
    (function loop() {
      if (!el.isConnected) return; requestAnimationFrame(loop);
      const t = performance.now(), c = el.cur, sub = vs.querySelector('.vsub'), n = sub && sub.firstChild;
      if (n?.nodeType === 3) {
        const m = /^(汤圆|饺子)：/.exec(n.data);
        if (m) sub.innerHTML = `<span><b class="${m[1] === '汤圆' ? 'spk-t' : 'spk-j'}">${m[0]}</b>${n.data.slice(3)}</span>`;
      }
      const talk = c.talk(), who = talk ? (c.ans ? 't' : c.spk) : '', m = SEQ[Math.floor(t / 120) %% SEQ.length];
      const fx = buildSceneFX({ lines: [{ sc: c.sc, spk: c.spk, mood: 'smile' }] }, 0, t, 0, c.lp());
      put(g('#propLayer'), fx.props);
      put(g('#topPill'), c.ti?.length ? fx.top.replace(c.ti[0], c.ti[1]) : fx.top);
      mouth('#jzPuppet .ty', who === 'j' ? m : 'rest');
      mouth('#tyPuppet .ty', who === 't' ? m : 'rest');
      if (who === 'j') mv('#jzPuppet', sin(t / 190) * 6, sin(t / 220) * 2.4); else mv('#jzPuppet', sin(t / 650) * 5, 0);
      if (who === 't') mv('#tyPuppet', sin(t / 190) * 6, sin(t / 240) * 2.2); else mv('#tyPuppet', sin(t / 700 + 1) * 5, 0);
    })();
    return el;
  };
  const mount = (vs, c) => { const old = vs.querySelector('.ph1-lay'); if (old) old.cur = c; else layer(vs, c); };
  window.PH1 = { vh, mount, fx: buildSceneFX };
  const A = n => (/\\/(?:新界面预览|%%E6%%96%%B0%%E7%%95%%8C%%E9%%9D%%A2%%E9%%A2%%84%%E8%%A7%%88)\\//.test(location.pathname) ? '../' : '') + '物理第1课新录/' + n + '?v=%s';
  const aud = %s;
  for (const [k, n] of Object.entries(aud)) window.KX_AUD[k] = A(n);
  Object.assign(window.KX_AUD_MS, %s);
  window.VIDEOS['kx1-l1'] = %s;
  const st = UNITS.find(u => u.id === 'kx1').lessons.find(l => l.id === 'l1').steps[0];
  st.name = '水分子的变身';
  if (!location.hash) location.hash = '#kx1-l1';
})();
</script>
'''

J = lambda o: json.dumps(o, ensure_ascii=False)
kx = kx % (helpers, fx, json.dumps(stage, ensure_ascii=False).replace('</', '<\\/'), ver, J(aud), J(msmap), J(sh))
kx = kx.replace('<script>\n', '').replace('</script>\n', '')
k = h.index('const UNITS = window.UNITS || [];') + len('const UNITS = window.UNITS || [];\n')
h = h[:k] + kx + h[k:]

# ---- 播放器补丁 ----
sub("    const VH = {\n", "    const VH = {\n      ph1: v => window.PH1.vh(v),\n")
sub("      if (v.t === 'kx' && v.mode)", """      if (v.t === 'ph1') { const T = shots[j].sp, i0 = j; window.PH1.mount(stage, { sc: v.sc, spk: shots[j].jz ? 'j' : 't', get ans() { return k !== i0; }, talk: () => { const a = window.PH1.at; return playing && !held && !!a && !a.done && a.n > 0; }, lp: () => { if (k !== i0) return k > i0 ? 1 : 0; const a = window.PH1.at, L = REC.ms(T) || 5000; return Math.min(1, a && a.t === T ? (a.done ? L : a.n ? REC.now() : 0) / Math.max(1, L - 60) : lessonSource?.mode === 'captions' ? pos * 1000 / Math.max(2500, T.length * 225) : 0); } }); }
      if (v.t === 'kx' && v.mode)""")
sub("sub.textContent = s.q; face('think');\n        board.querySelector('.o')",
    "if (vis[i - 1]?.t === 'ph1') { const P0 = shots[i - 1]; window.PH1.mount(stage, { sc: P0.v.sc, spk: 't', ans: 1, lp: () => 1, talk: () => { const a = window.PH1.at; return playing && !held && !!a && !a.done && a.n > 0; } }); } sub.textContent = s.q; face('think');\n        board.querySelector('.o')")
sub("pause: () => a.pause(), resume:", "now: () => a.currentTime * 1000, pause: () => a.pause(), resume:")
sub("if (my !== tok) break; if (!ok) return { ok: false, code: 'stopped', reason: 'stopped' };",
    "if (my !== tok) break; if (!ok) return { ok: false, code: 'stopped', reason: 'stopped' }; window.PH1.at = { t: x.text, done: 1 };")
sub("last = ms; EN1F.pos(ms);", "last = ms; window.PH1.at = { t: x.text, ms, n: performance.now() }; EN1F.pos(ms);")
sub("o.onLine?.(x.id); EN1F.begin(x.id);", "window.PH1.at = { t: x.text, ms: 0, n: 0 }; o.onLine?.(x.id); EN1F.begin(x.id);")
sub("wrongOf = s => s.pick ? s.w", "wrongOf = s => s.pick || s.nw ? s.w")
sub("const duoV = shots.some(s => s.say?.some(x => PRE.test(x))),", "const duoV = shots.some(s => s.jz || s.say?.some(x => PRE.test(x))),")
sub('''<div class="vp ${u.subj}" id="vp"><div class="vstage ${u.subj}" id="vs">''',
    '''<div class="vp ${st.src === 'kx1-l1' ? 'yw ph1' : u.subj}" id="vp"><div class="vstage ${st.src === 'kx1-l1' ? 'yw ph1' : u.subj}" id="vs">''')
sub("      const s = shots[qi], ok = s.pick ? a === 1 : a === s.a;\n", """      const s = shots[qi], ok = s.pick ? a === 1 : a === s.a;
      if (s.hs) {   // 物理第 1 课：答对打勾回去讲；第 1 次错回画面提示再选；第 2 次错亮出正确答案
        const S = s, src = lessonSource, bt = () => [...board.querySelectorAll('.o button')];
        const pic = (scOf, lp, ti, text) => { board.innerHTML = ''; sub.textContent = '汤圆：' + text; window.PH1.mount(stage, { get sc() { return scOf(); }, spk: 't', ans: 1, ti, lp, talk: () => { const a = window.PH1.at; return playing && !held && !!a && !a.done && a.n > 0; } }); };
        const say = async t => { ans = null; const r = await NAR.read(linesOf(0, t), { rate, source: src }); if (g !== gen) return false; if (!r.ok) { halt(r); return false; } return true; };
        const back = () => pic(() => S.rv[0], () => 1, S.rv.slice(1), S.r);
        let okk = ok, tries = 1, pick = a;
        while (!okk && tries < 2) {
          bt()[pick]?.classList.add('gone'); bt().forEach(b => { b.disabled = true; }); face('think');
          await new Promise(res => setTimeout(res, 700)); if (g !== gen) return;
          pic(() => S.hs[0][1], () => .75, null, S.w);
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

css = '''<style id="ph1-css">
.vstage.ph1{background:radial-gradient(ellipse at 50% 42%,#fffdf6 0%,#fbf1dc 68%,#f2e2c4 100%)!important}
.ph1-lay{position:absolute;inset:0;font-family:-apple-system,system-ui,"PingFang SC","Microsoft YaHei",sans-serif;font-weight:400}
.ph1-lay::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 4px #5a3d28,inset 0 0 0 9px #fdf6e3;opacity:.92}
.ph1-lay>svg{position:relative;width:100%;height:100%;display:block}
.ph1-lay .tyb{animation:none!important}
.ph1-lay .jz-m{transform-origin:100px 148px}.ph1-lay .ty[data-m]:not([data-m=rest]) .jz-m{animation:jzTalk .22s ease-in-out infinite alternate}
.ph1-lay .char-body{transform-box:fill-box;transform-origin:center bottom}
.vstage.ph1 .vty,.vstage.ph1 .vjz{display:none!important}
.vstage.ph1 .vboard,.vstage.ph1.duo .vboard{left:0!important;right:0!important;top:0!important;bottom:15%!important;background:none!important;border:0!important;border-radius:0!important}
.vstage.ph1 .vsub{font-size:2.12cqw;line-height:1.3;font-weight:600}.vstage.ph1 .vsub .spk-t{color:#7dd3fc}.vstage.ph1 .vsub .spk-j{color:#fbcfe8}
.vp.ctl .vsub b{color:transparent!important}
.vstage.ph1 .vboard:has(.v-q){background:rgba(21,36,58,.46)!important}
.vstage.ph1 .v-q .right{background:#dcfce7;border-color:#16a34a}.vstage.ph1 .v-q .right::before{content:'✓ ';color:#16a34a;font-weight:800}.vstage.ph1 .v-q .gone{background:#ececec!important;border-color:#c9c9c9!important;color:#a3a3a3!important}
.vstage.ph1 .vin:has(.v-q){padding:0;display:grid;place-items:center}
.vstage.ph1 .v-q{width:52cqw;height:auto;background:#fff;border-radius:2cqw;padding:1.8cqw 3cqw;gap:1.2cqw}.vstage.ph1 .v-q p{font-size:2.6cqw!important;line-height:1.35;margin:0}.vstage.ph1 .v-q .o button{font-size:2.1cqw!important;padding:.7cqw 1.6cqw!important}
</style>
'''
if 'ph1-css' not in h:
    q = h.index('</head>')
    h = h[:q] + css + h[q:]

# 预览学习记录独立前缀 ph1pv-
iso = "<script>(()=>{const P='ph1pv-',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>\n"
q = re.search(r'<head[^>]*>', h[:200000])
q = q.end() if q else h.index('<meta')
h = h[:q] + iso + h[q:]

open(OUT, 'w', encoding='utf-8').write(h)
print('生成完成:', OUT, len(sh), '个画面和题,', round(len(h) / 1024 / 1024, 2), 'MB')
