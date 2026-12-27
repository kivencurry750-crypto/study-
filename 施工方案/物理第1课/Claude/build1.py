# 生成物理第 1 课预览页。不改正式网页，不改第 2 课。用法：python3 build1.py 名字    （名字用 Antigravity 或 Gemini）
import re,os,sys,json,subprocess,hashlib
S=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,S+'src'); sys.dont_write_bytecode=True
import after1 as A
from script1 import ASK as ASK0,PRAISE
from script2 import SL,NEW
ASK={2:ASK0[3],4:ASK0[5]}
NAME=sys.argv[1] if len(sys.argv)>1 else '样板'; assert re.fullmatch(r'\w{1,20}',NAME),'名字只能用字母、数字、汉字'
B='/Users/yulan/协作/三下预习/'; SRC=S+'底稿.html'; OUT=B+f'新界面预览/物理第1课_{NAME}.html'; VO='施工方案/物理第1课/录音/'
rd=lambda f:open(S+'src/'+f,encoding='utf-8').read(); J=lambda o:json.dumps(o,ensure_ascii=False)
h=open(SRC,encoding='utf-8').read()          # 正式网页的一份复印件，只读
def sub(a,b):
    global h
    c=h.count(a); assert c==1,(f'这处原文应该正好出现 1 次，实际 {c} 次，停下来告诉 kevin',a[:90]); h=h.replace(a,b)
def ms(p): return int(float(re.search(r'estimated duration: ([\d.]+)',subprocess.run(['afinfo',p],capture_output=True,text=True).stdout).group(1))*1000)
# ---- 声音：有录音才接，没录的网页会自己按字幕走 ----
FIX=json.load(open(B+VO+'调好/来源.json')) if os.path.exists(B+VO+'调好/来源.json') else {}
aud={};dur={};lack=[]
def quiet(x):                                   # 还没录的句子，先用一段没有声音的录音代替，画面照样会动
    import wave
    k=max(2,min(20,round(len(x)*.21+.6))); d=B+'施工方案/物理第1课/静音/'; os.makedirs(d,exist_ok=True)
    if not os.path.exists(d+f'{k}.wav'):
        with wave.open(d+f'{k}.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000); w.writeframes(b'\0\0'*8000*k)
    return k
for id,_,_,x,_ in A.REC+[(n,0,0,x,0) for n,x in NEW]:
    f=B+VO+id+'.mp3'
    if not os.path.exists(f) and os.path.exists(S+'声音/'+id+'.wav'): f=S+'声音/'+id+'.wav'
    if not os.path.exists(f): k=quiet(x); aud[x]=f'../静音/{k}.wav'; dur[f'{k}.wav']=k*1000; lack.append(id); continue
    m=hashlib.md5(open(f,'rb').read()).hexdigest(); g=B+VO+'调好/'+id+'.wav'; n=id+'.mp3'
    if FIX.get(id)==m and os.path.exists(g): n='调好/'+id+'.wav'
    if os.path.exists(S+'声音/'+id+'.wav'): n='../Claude/声音/'+id+'.wav'; m=hashlib.md5(open(S+'声音/'+id+'.wav','rb').read()).hexdigest()      # 只加长了停顿的句子，用本文件夹里的
    aud[x]=n+'?v='+m[:6]; dur[os.path.basename(n)+'?v='+m[:6]]=ms(B+VO+n)
# ---- 剧本 ----
HS={2:dict(hs=[[0,'n08']],rv=['n08']),4:dict(hs=[[0,'a30'],[.5,'a32']],rv=['a32'])}; WOW={'n25','n30','n17','n19','a08','n04','n06','a20','a27','a33'}; THINK={'a03','n02','n03','a13','a15','n09','a23','n11','a28','n13','a38'}
sh=[]
for i,s in enumerate(SL):
    for id,w,x,_ in s['L']:
        o=dict(c=s['chap'],f='wow' if id in WOW else 'think' if id in THINK else 'smile',v=dict(t='ph2',sc=id),sp=('饺子：' if w=='j' else '')+x,s=('饺子：' if w=='j' else '汤圆：')+x)
        if w=='j': o['jz']=1
        sh.append(o)
    if i in ASK: q=ASK[i]; sh.append(dict(c=s['chap'],q=q['q'],o=q['o'],a=q['a'],r=q['r'],w=q['w'],nw=1,pr=PRAISE,**HS[i]))
# ---- 画面 ----
WALKJS=''' { const W = fx.walk || [0, 0], st = (id, x, y, d) => { const go = Math.abs((el[id] ?? d) - d) > .3; el[id] = d; if (go) el[id + 'm'] = t; const w = t - (el[id + 'm'] || -999) < 120; g(id).setAttribute('transform', `translate(${(x + d).toFixed(1)}, ${(y - (w ? Math.abs(Math.sin(t / 110)) * 11 : 0)).toFixed(1)}) rotate(${w ? (Math.sin(t / 110) * 4).toFixed(1) : 0}) scale(0.24)`); }; st('#jiaozi', 114, 520, W[0]); st('#tangyuan', 1166, 514, W[1]); }'''      # 走路：一步一步颠着走
v3=open(S+'v3.html',encoding='utf-8').read(); i=v3.index('function buildSceneFX('); j=v3.index('  // =====================================================================\n  // 第 1 幕',i)
fx=v3[i:j]+rd('画具_第2课.js')+rd('画具_第1课.js')+rd('场景.js')+rd('场景2.js')+rd('画面结尾.js')
P=open(B+'小学物理启蒙/第2课_新配图预览/index.html',encoding='utf-8').read(); q=P.index('<svg id="stageSvg"'); stage=P[q:P.index('</svg>',q)+6].replace('img_l2/','@@IMG@@')
helpers=''.join(re.search(p,v3,re.S|re.M).group(0)+'\n' for p in [r'^const clamp = .*?;$',r'^function escXml\(.*?^}',r'^function svgPill\(.*?^}'])
# 播放画面的那一层：和第 2 课同一段代码，从正式网页里取
a=h.index("  const SEQ = ['H', 'A', 'M'"); b=h.index('  window.PH2 = { vh, mount, fx: buildSceneFX };',a); layer=h[a:b]; k="put(g('#propLayer'), fx.props);"; assert layer.count(k)==1; layer=layer.replace(k,k+WALKJS); e=h.index('\n})();\n',b)+len('\n})();\n')
kx='''// ===== 物理第 1 课（预览） =====
(() => {
'''+helpers+fx+'''
  const UP = /\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '../' : '';
  const STAGE = '''+J(stage).replace('</','<\\/')+'''.replaceAll('@@IMG@@', UP + '小学物理启蒙/第2课_新配图预览/img_l2/');
'''+layer+'''
  window.PH1 = { mount, fx: buildSceneFX };
  window.PH1.sheet = (...L) => {        // 看图：PH1.sheet('a02','a03') 每幅画排开头、中间、结尾三张；灰条是字幕的位置；PH1.sheet() 关掉
    document.getElementById('SH')?.remove(); if (!L.length) return; const d = document.createElement('div'); d.id = 'SH';
    d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#fff;overflow:auto;display:grid;grid-template-columns:repeat('+(L[0].includes('@')?4:3)+',1fr);gap:4px;grid-auto-rows:max-content'; let q = 0;
    d.innerHTML = L.flatMap(kk => { const [k, ...at] = kk.split('@'); return (at.length ? at.map(Number) : [.1, .55, 1]).map(lp => { q++; const pic = QP[k] || CP[k], o = pic ? { props: labFx(5000, H => pic(Object.assign(H, { t: 5000 }), lp === 1)), top: '' } : buildSceneFX({ lines: [{ sc: k, spk: 't', mood: 'smile' }] }, 0, 5000, 0, lp);
      return '<svg viewBox="0 0 1280 720" style="width:100%;border:1px solid #999;font-family:system-ui">' + o.props.replace(/(id="|url\\(#)/g, '$1z' + q) + '<g transform="translate(640,50)">' + o.top + '</g><rect y="612" width="1280" height="108" opacity=".25"/><text x="14" y="40" font-size="30">' + k + ' ' + lp + '</text></svg>'; }); }).join(''); document.body.append(d); };
  const m2 = window.PH2.mount; window.PH2.mount = (vs, c) => /^[an]\\d\\d$/.test(c.sc) ? mount(vs, c) : m2(vs, c);      // 第 1 课用自己的画，第 2 课不受影响
'''+rd('外壳_实验.js').replace('@@SAYS@@',J(A.SAYS)).replace('@@LABQ@@',J(A.LABQ)).replace('@@LABS@@',rd('实验.js'))+rd('外壳_小测和知识卡.js').replace('@@PICS@@',rd('配图.js')).replace('@@CARDS@@',J(A.CARDS))+'''
  for (const [k, n] of Object.entries('''+J(aud)+''')) window.KX_AUD[k] = UP + '''+J(VO)+''' + n;
  Object.assign(window.KX_AUD_MS, '''+J(dur)+''');
  window.VIDEOS['kx1-l1'] = '''+J(sh)+''';
  const st = UNITS.find(u => u.id === 'kx1').lessons.find(l => l.id === 'l1').steps; st[0].title = '汤圆和饺子讲'; st[0].name = '水分子的变身'; st[1].title = '动手实验室';
  st[2].qs = '''+J(A.QS)+''';
  window.PH1.check = () => { const sh = window.VIDEOS['kx1-l1'].filter(s => s.v), bad = [], N = 12;       // 自动检查：每幅画 13 个时间点
    for (const s of sh) for (let i = 0; i <= N; i++) { try { const r = buildSceneFX({ lines: [{ sc: s.v.sc, spk: 't', mood: 'smile' }] }, 0, 4000 + i * 700, 0, i / N); if (/NaN|undefined/.test(r.props + r.top)) bad.push([s.v.sc, i, '算错了']); if (/还没画/.test(r.top)) { bad.push([s.v.sc, '还没画']); break; } } catch (e) { bad.push([s.v.sc, i, e.message]); break; } }
    for (const [n, M] of [['小测图', QP], ['卡片图', CP]]) for (const k in M) for (const o of [0, 1]) { try { const r = labFx(5000, H => M[k](Object.assign(H, { t: 5000 }), o)); if (/NaN|undefined/.test(r)) bad.push([n, k, '算错了']); if (/还没画/.test(r)) { bad.push([n, k, '还没画']); break; } } catch (e) { bad.push([n, k, e.message]); } }
    for (const k in LABS) if (/labTodo/.test(String(LABS[k].make))) bad.push(['实验', LABS[k].name, '还没做']);
    return { 画面: sh.length, 有问题: bad, 缺声音: '''+J(lack)+''' }; };
})();
'''
h=h[:e]+kx+h[e:]
h=h.replace("${st.src === 'kx1-l2' ? 'yw ph2' : u.subj}","${/^kx1-l[12]$/.test(st.src) ? 'yw ph2' : u.subj}"); assert h.count("/^kx1-l[12]$/.test(st.src)")==2
L1="cur.u?.id === 'kx1' && cur.l?.id === 'l1'"
sub("  kxlab(box) {\n","  kxlab(box) {\n    if ("+L1+") return window.PH1.labPage(box);\n")
sub("  quiz(box, st) {\n","  quiz(box, st) {\n    if (st.qs[0]?.ph) return window.PH1.quiz2(box, st);\n")
sub("  kxsum(box) {\n","  kxsum(box) {\n    if ("+L1+") return window.PH1.cards2(box);\n")
sub("  if (st.type === 'quiz' && !isDone(u, l, st)) $('#go', box)?.click();","  if (st.type === 'quiz' && !st.qs[0]?.ph && !isDone(u, l, st)) $('#go', box)?.click();")
sub('<p class="qq">${esc(q.q)}</p>${q.say ?','${q.ph ? window.PH1.qpic(q.ph) : ""}<p class="qq">${esc(q.q)}</p>${q.say ?')
# 预览的学习记录单独存，不混进正式记录
pv='ph1-'+hashlib.md5(NAME.encode()).hexdigest()[:5]+'-'
iso="<script>(()=>{const P='"+pv+"',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>\n"
q=re.search(r'<head[^>]*>',h[:200000]).end(); h=h[:q]+iso+h[q:]
open(OUT,'w',encoding='utf-8').write(h)
print('做好了：http://localhost:18765/新界面预览/物理第1课_'+NAME+'.html#kx1'); print('画面和题',len(sh),'　录音',len(aud)-len(lack),'/',len(aud),'　没录的先用静音代替')
