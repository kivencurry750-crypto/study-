# 生成物理第 5 课预览页。底稿就是正式网页（只读不改）。用法：python3 build5.py Claude
import re,os,sys,json,subprocess,hashlib,wave
S=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,S+'src'); sys.dont_write_bytecode=True
import after5 as A
from script5 import SL,ASK,PRAISE
NAME=sys.argv[1] if len(sys.argv)>1 else 'Claude'; assert re.fullmatch(r'\w{1,20}',NAME)
B='/Users/yulan/协作/三下预习/'; OUT=B+f'新界面预览/物理第5课_{NAME}.html'; VO='施工方案/物理第5课/录音/'
rd=lambda f:open(S+'src/'+f,encoding='utf-8').read(); J=lambda o:json.dumps(o,ensure_ascii=False)
h=open(B+'新界面预览/index.html',encoding='utf-8',newline='').read()
def sub(a,b,c=1):
    global h
    assert h.count(a)==c,(h.count(a),a[:90]); h=h.replace(a,b)
def ms(p): return int(float(re.search(r'estimated duration: ([\d.]+)',subprocess.run(['afinfo',p],capture_output=True,text=True).stdout).group(1))*1000)
aud={};dur={};lack=[]
def quiet(x):                                   # 还没录的句子，先用没有声音的录音代替
    k=max(2,min(20,round(len(x)*.21+.6))); d=B+'施工方案/物理第5课/静音/'; os.makedirs(d,exist_ok=True)
    if not os.path.exists(d+f'{k}.wav'):
        with wave.open(d+f'{k}.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000); w.writeframes(b'\0\0'*8000*k)
    return k
KEEP=set(re.findall(r'"([^"\\]+)": "[\w./]+\.(?:mp3|wav)\?v=',h[h.index('window.PH3 = '):h.index('// 三课的小测各用各的画')]))
for id,_,_,x,_ in A.REC:
    f=B+VO+id+'.mp3'
    if not os.path.exists(f):
        if x in KEEP: continue                  # 前三课录过的同一句（如“答对啦！”），接着用
        k=quiet(x); aud[x]=f'../静音/{k}.wav'; dur[f'{k}.wav']=k*1000; lack.append(id); continue
    m=hashlib.md5(open(f,'rb').read()).hexdigest(); n=id+'.mp3?v='+m[:6]; aud[x]=n; dur[n]=ms(f)
WOW={'h01','h05','h10','h20','h32','h44','h55','h57','h58'}; THINK={'h02','h03','h08','h11','h15','h26','h29','h30','h31','h40','h54','z20','z01','z04','z07','z12'}
sh=[]
for i,s in enumerate(SL):
    for id,w,x in [y for l in s['L'] for y in ([] if l[0] in A.DROP else [l])+[z[:3] for z in A.NEW if z[3]==l[0]]]:
        o=dict(c=s['chap'],f='wow' if id in WOW else 'think' if id in THINK else 'smile',v=dict(t='ph2',sc=A.SCENE.get(id,id)),sp=('包子：' if w=='j' else '')+x,s=('包子：' if w=='j' else '汤圆：')+x)
        if w=='j': o['jz']=1
        sh.append(o)
    if i in ASK: q=ASK[i]; sh.append(dict(c=s['chap'],q=q['q'],o=q['o'],a=q['a'],r=q['r'],w=q['w'],nw=1,pr=PRAISE,hs=q['hs'],rv=q['rv']))
sys.path.insert(0,B+'施工方案/检查工具'); import 对字
CU={i:对字.at(B+VO+i+'.mp3',x) for i,_,x,_ in A.NEW if i>='z20'}      # 每个字念到的位置，画面照这个亮
v3=open(S+'v3.html',encoding='utf-8').read(); i=v3.index('function buildSceneFX('); j=v3.index('  // =====================================================================\n  // 第 1 幕',i)
s3=open(B+'施工方案/物理第3课/Claude/src/场景3.js',encoding='utf-8').read(); s3=s3[:s3.index('  // 实验和配图也要用的画具')]   # 第 3 课的公用画具
s4=open(B+'施工方案/物理第4课/Claude/src/场景4.js',encoding='utf-8').read(); s4=s4[:s4.index('  const SC = {')].replace('const SHARE = { ZJ, ','const SHARE = { ')   # 第 4 课的公用画具
fx=v3[i:j]+rd('画具_第2课.js')+rd('画具_第1课.js')+s3+s4+rd('总结画.js')+rd('对字.js').replace('@@CU@@',J(CU))+'  const SC = {};\n'+rd('场景5.js')+rd('画面结尾.js')
P=open(B+'小学物理启蒙/第2课_新配图预览/index.html',encoding='utf-8').read(); q=P.index('<svg id="stageSvg"'); stage=P[q:P.index('</svg>',q)+6].replace('img_l2/','@@IMG@@')
helpers=''.join(re.search(p,v3,re.S|re.M).group(0)+'\n' for p in [r'^const clamp = .*?;$',r'^function escXml\(.*?^}',r'^function svgPill\(.*?^}'])
a=h.index("  const SEQ = ['H', 'A', 'M'"); b=h.index('  window.PH2 = { vh, mount, fx: buildSceneFX };',a); layer=h[a:b]
p3=h[h.index('  window.PH3 = { mount, fx: buildSceneFX };'):]; tools=p3[:p3.index('  const m2 = window.PH2.mount;')].replace('PH3','PH5')      # 看图用的 sheet
c3=p3[p3.index('  window.PH3.check = '):]; check=c3[:c3.index('\n})();\n')].replace('PH3','PH5').replace('kx1-l3','kx1-l5'); check=re.sub(r'缺声音: \[.*?\]',lambda _:'缺声音: '+J(lack),check)
lab=rd('外壳_实验.js').replace('kx1-l1','kx1-l5').replace('@@SAYS@@',J(A.SAYS)).replace('@@LABQ@@',J(A.LABQ)).replace('@@LABS@@',rd('实验5.js'))
qz=rd('外壳_小测和知识卡.js').replace('kx1-l1','kx1-l5').replace("picSvg('three')",'picSvg(Object.keys(QP)[0])').replace('QP.three','QP[Object.keys(QP)[0]]').replace('CP.ice','CP[Object.keys(CP)[0]]').replace('@@PICS@@',rd('配图5.js')).replace('@@CARDS@@',J(A.CARDS))
kx='''
// ===== 物理第 5 课 =====
(() => {
'''+helpers+fx+'''
  const UP = /\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '../' : '';
  const STAGE = '''+J(stage).replace('</','<\\/')+'''.replaceAll('@@IMG@@', UP + '小学物理启蒙/第2课_正式素材/img_l2/');
'''+layer+tools+'''
  // 第 5 课用自己的画。出课中小题时换成不露答案的画
  const m2 = window.PH2.mount, ASKP = { h19: 'k1', z18: 'k2' };
  window.PH2.mount = (vs, c) => { if (!/^[hz]\\d\\d$/.test(c.sc)) return m2(vs, c); const d = Object.getOwnPropertyDescriptor(c, 'sc'); if (!d.get && c.ans === 1 && ASKP[c.sc]) c.sc = ASKP[c.sc]; mount(vs, c); };
'''+(lab+qz).replace('PH1','PH5')+'''
  for (const [k, n] of Object.entries('''+J(aud)+''')) window.KX_AUD[k] = UP + '''+J(VO)+''' + n;
  Object.assign(window.KX_AUD_MS, '''+J(dur)+''');
  window.VIDEOS['kx1-l5'] = '''+J(sh)+''';
  const LS = UNITS.find(u => u.id === 'kx1').lessons, L5 = JSON.parse(JSON.stringify(LS.find(l => l.id === 'l3'))); Object.assign(L5, { id: 'l5', title: '5 热是怎么跑的', brief: '香味怎么跑过来，勺柄为什么烫手，太阳的热怎么来到地球。' }); LS.push(L5); const st = L5.steps; st[0].name = '热是怎么跑的'; st[0].src = 'kx1-l5';
  st[2].qs = '''+J(A.QS)+''';
'''+check+'''
})();
'''
kx=kx.replace('饺子','包子')
FS='const fsFit = () => { const m ='; assert kx.count(FS)==1; kx=kx.replace(FS,"const fsFit = () => { if (/^#kx1-l\\d-/.test(location.hash) && !/^#kx1-l5-/.test(location.hash)) return; const m =")
RE='const f = e.state?.kx && reopen[e.state.kx]; if (f) {'; assert kx.count(RE)==1; kx=kx.replace(RE,"const f = e.state?.kx && reopen[e.state.kx]; if (f && /^#kx1-l5-/.test(location.hash)) {")
k="['l3', 'PH3']].forEach("; e=h.index('\n',h.index(k))+1; h=h[:e]+kx+h[e:]
h=h.replace('/^kx1-l[123]$/','/^kx1-l[1235]$/'); sub('/^l[13]$/.test(cur.l?.id)','/^l[135]$/.test(cur.l?.id)',2)
sub("  if (u.id === 'kx1' && l.id === 'l3' && window.PH3?.fx) return `","  if (u.id === 'kx1' && l.id === 'l5' && window.PH5?.fx) return `<span class=\"ps\"><svg viewBox=\"330 160 760 430\" preserveAspectRatio=\"xMidYMid slice\" style=\"width:100%;height:100%\" aria-hidden=\"true\">${window.PH5.fx({ lines: [{ sc: 'h01', spk: 't', mood: 'smile' }] }, 0, 5000, 0, .2).props.replace(/(id=\"|url\\(#)/g, '$1cv5')}</svg></span>`;\n  if (u.id === 'kx1' && l.id === 'l3' && window.PH3?.fx) return `")
sub('已上线 3 / 32 课','已上线 4 / 32 课')
pv='ph5-'+hashlib.md5(NAME.encode()).hexdigest()[:5]+'-'      # 预览的学习记录单独存
iso="<script>(()=>{const P='"+pv+"',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>\n"
q=re.search(r'<head[^>]*>',h[:200000]).end(); h=h[:q]+iso+h[q:]
h=h.replace('</head>','<style>.v-q .o button:not(.right):not(.gone){border-color:#cdb996!important}</style></head>',1)   # 没点的选项不用红框
open(OUT,'w',encoding='utf-8',newline='').write(h)
print('做好了 新界面预览/物理第5课_'+NAME+'.html','画面和题',len(sh),'录音',len(aud)-len(lack),'/',len(aud),'缺',len(lack))
