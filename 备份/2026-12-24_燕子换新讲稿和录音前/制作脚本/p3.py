import re,json,io,contextlib,os,sys
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; sys.path.insert(0,W); os.chdir(W)
P='/Users/yulan/测试/三下预习/'; B=P+'新界面预览/'
from yz_patch import CL
with contextlib.redirect_stdout(io.StringIO()): import mkmd
N=json.load(open('nr/new.json')); T=json.load(open('nr/t.json')); K=N['K']; A,Bq,C,D=(mkmd.N[k] for k in 'ABCD')
def steps(t,L):
    o=[];p=0
    for w,i in L: p=t.index(w,p); o.append([max(0,T[t][p]-120),i]); p+=1
    return o
js=lambda x:json.dumps(x,ensure_ascii=False)
cueA=steps(A,[('把什么比作',['s0']),('哪里像',['s1']),('写出了什么',['s2']),('连起来说',['s3'])])
cueB=steps(Bq,[('轻风吹着',['s0']),('连起来说',['s1']),('背诵',['s0'])])
cueD=steps(D,[('“飞倦”',['s0']),('“闲散”',['s1']),('“纤细”',['s2']),('“休憩”',['s3'])])
NEW={
'A':"  { f: 'happy', v: TX('y1', { tq: '遇到比喻句，问自己三个问题', m: ['剪刀似的尾巴#r'], side: ['把什么比作什么：把燕子的尾巴比作剪刀', '哪里像：都分成两叉，尖尖的', '写出了什么：尾巴的样子又好看又灵巧', '连起来说：作者把燕子的尾巴比作剪刀，因为它们都分成两叉，尖尖的，写出了尾巴好看又灵巧的样子'] }), s: '%s', cue: %s },"%(A,js(cueA)),
'B':"  { f: 'happy', v: TX('y2', { tq: '这一段描绘了怎样的景象？', m: ['轻风', '细雨', '柔柳', '花', '草', '叶', '由南方飞来#b'], side: ['按顺序想：轻风、细雨、柳条、花、草、叶、小燕子', '景象：春天来了，花红柳绿，燕子飞来，到处鲜艳美丽，又热闹，又有生气'] }), s: '%s', cue: %s },"%(Bq,js(cueB)),
'C':"  { v: { t: 'cards', h: '形近字', items: [['沾', '三点水', '沾的是水'], ['粘', '米字旁', '米煮熟了会粘手'], ['站', '立字旁', '人站着就是“立”']] }, s: '%s' },"%C,
'D':"  { v: TX('y5', { on: [0], pic: 'wire_wide', wd: 1, m: ['飞倦', '闲散#b', '纤细#g', '休憩#r'], side: ['飞倦（juàn）：飞累了', '闲散：轻松自在，不着急', '纤细：很细很细', '休憩：休息'] }), s: '%s', cue: %s },"%(D,js(cueD)),
}
SQ={C:steps(C,[('“沾”',0),('米煮熟',1),('人站着',2),('想想',-1)]),
K['k2-2']:[],K['k2-3']:steps(K['k2-3'],[('第一个',0),('露珠',1)]),K['k2-4']:steps(K['k2-4'],[('小狗',0),('气球',1),('“无比”',2)]),
K['k2-5']:steps(K['k2-5'],[('前面和后面',0),('香甜无比的西瓜',1),('香甜无比的天空',2),('你写的',0)]),
K['k3-2']:steps(K['k3-2'],[('有比喻',0),('颜色多',1),('还有动作',2)]),K['k3-5']:steps(K['k3-5'],[('一个字都',1),('再在旁边',2),('快看看',-1)])}
def patch(s):
    def r(a,b,n=1):
        nonlocal s; assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
    a=s.index("\n'yw1-l2': [\n"); e=s.index("\n],",a); body=s[a:e]; L=[l for l in body.split('\n') if l.startswith('  { ')]; assert len(L)==68
    def ed(i,x,y): assert L[i].count(x)==1,(i,x); L[i]=L[i].replace(x,y)
    ed(3,"{ f: 'wink'","{ c: '字词 · 易错拼音', f: 'wink'")
    ed(30,"nt: '伶俐：聪明、灵活'","nt: '伶俐（líng lì）：聪明、灵活'")
    ed(42,"'翼尖：翅膀的尖'","'翼尖：翅膀的尖，读 yì jiān'")
    ed(66,"{ f: 'happy'","{ c: '全文 · 感情', f: 'happy'")
    ed(66,"'① 找夸奖词：可爱、活泼、伶俐、有趣'","'① 找夸奖词：第 1 段“可爱、活泼”，第 2 段“伶俐可爱”，第 5 段“多么有趣”'")
    ed(67,"v: SUM(","v: { t: 'sum', tp: '五个画面：样子、春天飞来、飞过天空、掠过湖面、停在电线上', items: ["); ed(67,"喜爱燕子，喜爱春天')","喜爱燕子，喜爱春天'] }")
    G=[('积累、感情和小结',0)]; o=["\n'yw1-l2': ["]
    for h,l in mkmd.seq:
        for x in l: o.append(NEW[x] if isinstance(x,str) else L[x])
        o.append('')
    while o[-1]=='': o.pop()
    o[-1]=o[-1].rstrip(',')
    s=s[:a]+'\n'.join(o)+s[e:]
    r("sum: v => `<div class=\"v-sum\"><h4>知识小结</h4><ul>","sum: v => `<div class=\"v-sum\"><h4>知识小结</h4>${v.tp ? `<p class=\"sum-tp\">${esc(v.tp)}</p>` : ''}<ul>")
    r("s: '要说类似的，先看看它们","s: '先看看它们")
    r('/* 会写字配图 */','.v-sum .sum-tp{margin:0 0 .8cqw;font-size:max(11px,2.05cqw);color:#6b4a1f}\n@media(max-width:600px),(max-height:500px){.v-sum{padding:1.2cqw 3cqw}.v-sum .sum-tp{margin:0;font-size:10px}.v-sum:has(.sum-tp) li{margin:0;padding-top:0}.tx-b.wd .st-side:has(li:nth-child(4)){grid-template-columns:1fr 1fr!important}}\n/* 会写字配图 */')
    # 长句的字幕放不下时，讲到哪一段显示哪一段
    r("  let state = null;\n  const clean =","  let state = null, subs = null;\n  const subCut = (text, R, est) => {\n    subs = null; const el = document.querySelector('#vsub'); if (!R || !el || el.scrollHeight <= el.clientHeight + 2) return;\n    const full = el.textContent, max = el.clientWidth < 420 ? 44 : 50, bits = full.split(/(?<=[。！？；：])/).flatMap(x => x.length > max ? x.split(/(?<=[，、])/) : [x]), out = [];\n    bits.forEach(x => { if (out.length && (out[out.length - 1] + x).length <= max) out[out.length - 1] += x; else out.push(x); });\n    if (out.length < 2) return; const n = clean(full).length; let c = 0;\n    subs = { el, at: -1, parts: out.map(x => { const p = Math.round(c / n * R.t.length); c += clean(x).length; return [p ? R.t[Math.min(p, R.t.length - 1)] * 10 - 150 : 0, x]; }) };\n  };\n  const clean =")
    r("at = p => R ? p >= R.t.length ? est : R.t[p] * 10 : (p / totalLen) * est;","at = p => R ? p >= R.t.length ? est : R.t[p] * 10 : (p / totalLen) * est;\n    subCut(text, R, est);")
    r("  function pos(ms) {\n    if (!state) return;","  function pos(ms) {\n    if (subs) { let k = 0; subs.parts.forEach((x, i) => { if (ms >= x[0]) k = i; }); if (k !== subs.at) { subs.at = k; subs.el.textContent = subs.parts[k][1]; } }\n    if (!state) return;")
    r("  function clear() {\n    if (!state) return;","  function clear() {\n    subs = null;\n    if (!state) return;")
    m=re.search(r'(?m)^window\.YUXI_RDT = (\{.*\});$',s); R=json.loads(m[1]); old=len(R)
    live=[mkmd.S[x]['sp'] or mkmd.S[x]['s'] for x in mkmd.used if not isinstance(x,str)]
    a=s.index("\n'yw1-l2c': [\n"); keep=[t for t in R if t in live]
    R2={t:R[t] for t in keep}
    for t,ms in T.items():
        R2[t]={'t':[round(q/10) for c,q in zip(t,ms) if not CL.match(c)]}
        if t in SQ: R2[t]['i']=SQ[t]
    print('时间表',old,len(R2)); s=s[:m.start(1)]+json.dumps(R2,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
    return s
def voice(d):
    j=[i for i,f in enumerate(d['files']) if 'yw1-l2-ex-747298' in f]; assert len(j)==1; j=j[0]; d['files'][j]=N['name']
    gone=[t for t,v in d['ix'].items() if v[0]==j]; assert len(gone)==10
    for t in gone: del d['ix'][t]
    for t,x in N['ix'].items(): d['ix'][t]=[j,*x]
    return d
