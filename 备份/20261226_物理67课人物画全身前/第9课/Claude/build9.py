# 生成物理第 9 课预览页。底稿就是正式网页（只读不改）。用法：python3 build9.py Claude
import re,os,sys,json,subprocess,hashlib,wave
S=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,S+'src'); sys.dont_write_bytecode=True
import after9 as A
from script9 import SL,ASK,PRAISE
NAME=sys.argv[1] if len(sys.argv)>1 else 'Claude'; assert re.fullmatch(r'\w{1,20}',NAME)
B='/Users/yulan/协作/三下预习/'; OUT=B+f'新界面预览/物理第9课_{NAME}.html'; VO='施工方案/物理第9课/录音/'
rd=lambda f:open(S+'src/'+f,encoding='utf-8').read(); J=lambda o:json.dumps(o,ensure_ascii=False)
h=open(B+'新界面预览/index.html',encoding='utf-8',newline='').read()
def sub(a,b,c=1):
    global h
    assert h.count(a)==c,(h.count(a),a[:90]); h=h.replace(a,b)
def ms(p): return int(float(re.search(r'estimated duration: ([\d.]+)',subprocess.run(['afinfo',p],capture_output=True,text=True).stdout).group(1))*1000)
aud={};dur={};lack=[]
def quiet(x):                                   # 还没录的句子，先用没有声音的录音代替
    k=max(2,min(20,round(len(x)*.21+.6))); d=B+'施工方案/物理第9课/静音/'; os.makedirs(d,exist_ok=True)
    if not os.path.exists(d+f'{k}.wav'):
        with wave.open(d+f'{k}.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000); w.writeframes(b'\0\0'*8000*k)
    return k
KEEP=set(re.findall(r'"([^"\\]+)": "[\w./]+\.(?:mp3|wav)\?v=',h[h.index('window.PH3 = '):h.index('// 三课的小测各用各的画')]))
for id,_,w,x,_ in A.REC:
    f=B+VO+id+('.m4a' if w=='x' else '.mp3')
    if not os.path.exists(f):
        if x in KEEP: continue                  # 前三课录过的同一句（如“答对啦！”），接着用
        k=quiet(x); aud[x]=f'../静音/{k}.wav'; dur[f'{k}.wav']=k*1000; lack.append(id); continue
    m=hashlib.md5(open(f,'rb').read()).hexdigest(); n=os.path.basename(f)+'?v='+m[:6]; aud[x]=n; dur[n]=ms(f)
WOW={'u01','u03','u16','u25','u28','u33','u36','u39','u51','u54','u57','u58'}; THINK={'u04','u05','u14','u15','u18','u27','u42','u44','u48','u52'}
sh=[]
for i,s in enumerate(SL):
    for id,w,x in s['L']:
        o=dict(c=s['chap'],f='wow' if id in WOW else 'think' if id in THINK else 'smile',v=dict(t='ph2',sc=id),sp=('包子：' if w=='j' else '')+x,s='听一听' if w=='x' else ('包子：' if w=='j' else '汤圆：')+x)
        if w=='j': o['jz']=1
        sh.append(o)
    if i in ASK: q=ASK[i]; sh.append(dict(c=s['chap'],q=q['q'],o=q['o'],a=q['a'],r=q['r'],w=q['w'],nw=1,pr=PRAISE,hs=q['hs'],rv=q['rv']))
v3=open(S+'v3.html',encoding='utf-8').read(); i=v3.index('function buildSceneFX('); j=v3.index('  // =====================================================================\n  // 第 1 幕',i)
s3=open(B+'施工方案/物理第3课/Claude/src/场景3.js',encoding='utf-8').read(); s3=s3[:s3.index('  // 实验和配图也要用的画具')]   # 第 3 课的公用画具
s4=open(B+'施工方案/物理第4课/Claude/src/场景4.js',encoding='utf-8').read(); s4=s4[:s4.index('  const SC = {')]   # 第 4 课的公用画具
S5=open(B+'施工方案/物理第5课/Claude/src/场景5.js',encoding='utf-8').read(); S5=S5[:S5.index('  const SC5 = {')]   # 第 5 课的公用画具
S6=open(B+'施工方案/物理第6课/Claude/src/场景6.js',encoding='utf-8').read(); S6=S6[:S6.index('  const SC6 = {')]   # 第 7 课的公用画具
S7=open(B+'施工方案/物理第7课/Claude/src/场景7.js',encoding='utf-8').read(); S7=S7[:S7.index('  const SC7 = {')]   # 第 7 课的公用画具
S8=open(B+'施工方案/物理第8课/Claude/src/场景8.js',encoding='utf-8').read(); S8=S8[:S8.index('  const SC8 = {')]   # 第 8 课的公用画具
fx=v3[i:j]+rd('画具_第2课.js')+rd('画具_第1课.js')+s3+s4+''+S5+S6+S7+'  const SC = {};\n'+S8+rd('场景9.js')+rd('画面结尾.js')
P=open(B+'小学物理启蒙/第2课_新配图预览/index.html',encoding='utf-8').read(); q=P.index('<svg id="stageSvg"'); stage=P[q:P.index('</svg>',q)+6].replace('img_l2/','@@IMG@@')
helpers=''.join(re.search(p,v3,re.S|re.M).group(0)+'\n' for p in [r'^const clamp = .*?;$',r'^function escXml\(.*?^}',r'^function svgPill\(.*?^}'])
a=h.index("  const SEQ = ['H', 'A', 'M'"); b=h.index('  window.PH2 = { vh, mount, fx: buildSceneFX };',a); layer=h[a:b]
p3=h[h.index('  window.PH3 = { mount, fx: buildSceneFX };'):]; tools=p3[:p3.index('  const m2 = window.PH2.mount;')].replace('PH3','PH9')      # 看图用的 sheet
c3=p3[p3.index('  window.PH3.check = '):]; check=c3[:c3.index('\n})();\n')].replace('PH3','PH9').replace('kx1-l3','kx1-l9'); check=re.sub(r'缺声音: \[.*?\]',lambda _:'缺声音: '+J(lack),check)
lab=rd('外壳_实验.js').replace('kx1-l1','kx1-l9').replace('@@SAYS@@',J(A.SAYS)).replace('@@LABQ@@',J(A.LABQ)).replace('@@LABS@@',rd('实验9.js'))
qz=rd('外壳_小测和知识卡.js').replace('kx1-l1','kx1-l9').replace("picSvg('three')",'picSvg(Object.keys(QP)[0])').replace('QP.three','QP[Object.keys(QP)[0]]').replace('CP.ice','CP[Object.keys(CP)[0]]').replace('@@PICS@@',rd('配图9.js')).replace('@@CARDS@@',J(A.CARDS))
kx='''
// ===== 物理第 9 课 =====
(() => {
'''+helpers+fx+'''
  const VO9 = '''+J(VO)+''';
  const UP = /\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '../' : '';
  const STAGE = '''+J(stage).replace('</','<\\/')+'''.replaceAll('@@IMG@@', UP + '小学物理启蒙/第2课_正式素材/img_l2/');
'''+layer+tools+'''
  // 第 7 课用自己的画。出课中小题时换成不露答案的画
  const m2 = window.PH2.mount, ASKP = { u17: 'k1', u46: 'k2' };
  window.PH2.mount = (vs, c) => { if (!/^(u\d\d|h\d)$/.test(c.sc)) return m2(vs, c); const d = Object.getOwnPropertyDescriptor(c, 'sc'); if (!d.get && c.ans === 1 && ASKP[c.sc]) c.sc = ASKP[c.sc]; mount(vs, c); };
'''+(lab+qz).replace('PH1','PH9')+'''
  for (const [k, n] of Object.entries('''+J(aud)+''')) window.KX_AUD[k] = UP + '''+J(VO)+''' + n;
  Object.assign(window.KX_AUD_MS, '''+J(dur)+''');
  window.VIDEOS['kx1-l9'] = '''+J(sh)+''';
  const LS = UNITS.find(u => u.id === 'kx1').lessons, L9 = JSON.parse(JSON.stringify(LS.find(l => l.id === 'l3'))); Object.assign(L9, { id: 'l9', title: '9 给噪声装上“消音器”', brief: '外面太吵了，用三个办法让屋里安静下来。' }); LS.push(L9); const st = L9.steps; st[0].name = '给噪声装上“消音器”'; st[0].src = 'kx1-l9';
  st[2].qs = '''+J(A.QS)+''';
'''+check+'''
})();
'''
kx=kx.replace('饺子','包子')
FS='const fsFit = () => { const m ='; assert kx.count(FS)==1; kx=kx.replace(FS,"const fsFit = () => { if (/^#kx1-l\\d-/.test(location.hash) && !/^#kx1-l9-/.test(location.hash)) return; const m =")
RE='const f = e.state?.kx && reopen[e.state.kx]; if (f) {'; assert kx.count(RE)==1; kx=kx.replace(RE,"const f = e.state?.kx && reopen[e.state.kx]; if (f && /^#kx1-l9-/.test(location.hash)) {")
k="['l3', 'PH3']].forEach("; e=h.index('\n',h.index(k))+1; h=h[:e]+kx+h[e:]
h=h.replace('/^kx1-l[123]$/','/^kx1-l[1239]$/'); sub('/^l[13]$/.test(cur.l?.id)','/^l[139]$/.test(cur.l?.id)',2)
sub("  if (u.id === 'kx1' && l.id === 'l3' && window.PH3?.fx) return `","  if (u.id === 'kx1' && l.id === 'l9' && window.PH9?.fx) return `<span class=\"ps\"><svg viewBox=\"330 160 760 430\" preserveAspectRatio=\"xMidYMid slice\" style=\"width:100%;height:100%\" aria-hidden=\"true\">${window.PH9.fx({ lines: [{ sc: 'u43', spk: 't', mood: 'smile' }] }, 0, 5000, 0, .6).props.replace(/(id=\"|url\\(#)/g, '$1cv9')}</svg></span>`;\n  if (u.id === 'kx1' && l.id === 'l3' && window.PH3?.fx) return `")
sub('已上线 3 / 32 课','已上线 4 / 32 课')
pv='ph9-'+hashlib.md5(NAME.encode()).hexdigest()[:5]+'-'      # 预览的学习记录单独存
iso="<script>(()=>{const P='"+pv+"',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>\n"
q=re.search(r'<head[^>]*>',h[:200000]).end(); h=h[:q]+iso+h[q:]
open(OUT,'w',encoding='utf-8',newline='').write(h)
print('做好了 新界面预览/物理第9课_'+NAME+'.html','画面和题',len(sh),'录音',len(aud)-len(lack),'/',len(aud),'缺',len(lack))
