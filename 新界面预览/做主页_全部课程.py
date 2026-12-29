# 主页预览版：把 kevin 定好的课都放进原来的主页。正式版和 index.html 不动。
# python3 -B 新界面预览/做主页_全部课程.py   写 新界面预览/主页_全部课程.html
# 新课做好：在 P 里加一行（封面放 新界面预览/封面/编号.jpg），再在下面的单元里挂上。还没定的课名字后面写“（还在改）”或“（等您看）”
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__))+'/';s=open(H+'index.html',encoding='utf-8').read()
def rep(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
J=lambda o:json.dumps(o,ensure_ascii=False)
U='施工方案/第%s单元/%s/%s_%s.html'
P={}   # 编号: 网页、分钟（0 = 课本练习，不写分钟）
def add(k,u,s,n,m): P[k]=dict(f=U%(u,s,s,n),min=m,im=k+'.jpg')
for k,n,m in(('l4','昆虫备忘录',13),('k','口语交际',3),('x','习作',8),('l6','语文园地一',12)): add('yw1-'+k,'一','语文',n,m)
for k,n,m in(('l5','守株待兔',10),('l6','会摇尾巴的狼',13),('l7','鹿角和鹿腿',13),('l8','池子与河流',11),('k','口语交际',4),('x','习作',7),('yd','语文园地二',13),('ds','快乐读书吧',10)): add('yw2-'+k,'二','语文',n,m)
for k,n,m in(('l3','旋转',6),('l4','剪纸',6),('lx','练习一',0)): add('sx1-'+k,'一','数学',n,m)
for k,n,m in(('ks2','口算除法2',5),('lx2','练习二',0),('bs1','笔算除法1',7),('lx3','练习三',0),('bs2','笔算除法2',6),('lx4','练习四',0),('bs3','笔算除法3',10),('lx5','练习五',0),('jj1','解决问题1',6),('lx6','练习六',0),('jj2','解决问题2',5),('lx7','练习七',0),('zl','整理和复习',6)): add('sx2-'+k,'二','数学',n,m)
for k,n,m in(('bw','PartB单词',7),('bt','PartB课文',8),('ch','PartC海报',5),('cg','PartC故事',4)): add('en1-'+k,'一','英语',n,m)
for k,n,m in(('aw','PartA单词',2),('at','PartA课文',6),('as','PartA拼读',5),('bw','PartB单词',2),('bt','PartB课文',8),('cm','PartC导图',7),('cr','PartC短文',6)): add('en2-'+k,'二','英语',n,m)
add('en2-dw','二','英语','单词',0); P['en2-dw']['tag']='单词表、单词卡、听力和拼写测试'
P['en2-dk']=dict(f='施工方案/第二单元/英语/打卡_全部日子.html',min=0,im='en2-dk.jpg',tag='点哪一天，就打哪一天的卡')
for k,v in P.items(): assert os.path.exists(H+'../'+v['f']) and os.path.exists(H+'封面/'+v['im']),k
V=lambda k,n:dict(id=k.split('-')[1],type='video',title=n,name=n,src=k)
L=lambda i,t,kind,b,*v:dict(id=i,title=t,kind=kind,fig='book',brief=b,steps=[V(*x) for x in v])
w='（还在改）';e='（等您看）'
YW2=dict(id='yw2',subj='yw',name='语文',title='第二单元',theme='寓言故事',fig='book',intro=['这个单元读寓言：小故事，大道理。'],lessons=[
 L('l5','5 守株待兔','第 16～17 页','',('yw2-l5','守株待兔')),L('l6','6 会摇尾巴的狼','第 18～20 页','',('yw2-l6','会摇尾巴的狼')),L('l7','7 鹿角和鹿腿','第 21～22 页','',('yw2-l7','鹿角和鹿腿')),L('l8','8 池子与河流','第 23～26 页','',('yw2-l8','池子与河流')),
 L('k','口语交际 · 习作','','',('yw2-k','口语交际'),('yw2-x','习作')),L('yd','语文园地二','','',('yw2-yd','语文园地二')),L('ds','快乐读书吧','','',('yw2-ds','快乐读书吧'))])
SX2=[L('l1','1 口算除法','第 10～14 页','',('sx2-l1','口算除法 1'),('sx2-ks2','口算除法 2'),('sx2-lx2','练习二')),
 L('l2','2 笔算除法','第 15～30 页','',('sx2-bs1','笔算除法 1'),('sx2-lx3','练习三'),('sx2-bs2','笔算除法 2'),('sx2-lx4','练习四'),('sx2-bs3','笔算除法 3'+e),('sx2-lx5','练习五')),
 L('l3','3 解决问题','第 31～38 页','',('sx2-jj1','解决问题 1'),('sx2-lx6','练习六'),('sx2-jj2','解决问题 2'),('sx2-lx7','练习七')),L('zl','整理和复习'+e,'','',('sx2-zl','整理和复习'))]
SX2[0]['steps'][0]['id']='talk'   # 口算除法 1 原来的学习记录接着用
EN2=dict(id='en2',subj='en',name='英语',title='Unit 2',theme='Expressing yourself',fig='book',intro=[''],lessons=[
 L('l1','Part A','第 14～18 页','',('en2-dw','单词'),('en2-at',"Let's talk & Let's learn"),('en2-as',"Let's spell")),L('l2','Part B','第 19～21 页','',('en2-dw','单词'),('en2-bt',"Let's talk & Let's learn")),L('l3','Part C','第 22～25 页','',('en2-cm','思维导图'),('en2-cr','Reading time')),
 L('dk','每日打卡','第一、二单元','',('en2-dk','每日打卡'))])
# ---- 物理 4～9：各课预览页比 index.html 多出来的那一整块，原样拿来 ----
B=s.split('\n');kx=''
anchor=next(l for l in B if l.startswith("(() => { const L = UNITS.find(u => u.id === 'kx1').lessons; [['l1', 'PH1']")); tail=B[B.index(anchor)+1:][:4]   # 紧接着的几行，用来认出这一块到哪里结束
for n,f in((4,'4课_草莓年糕'),*((i,f'{i}课_Claude') for i in range(5,10))):
    x=open(H+f'物理第{f}.html',encoding='utf-8').read().split('\n')
    i=x.index(anchor); j=i+1
    while x[j:j+4]!=tail: j+=1
    blk='\n'.join(x[i+1:j]); assert f"window.PH{n}" in blk and len(blk)>1e5,(n,len(blk)); kx+=blk+'\n'
new="""
(() => { // 主页预览：挂上定好的课
  const U = id => UNITS.find(u => u.id === id), les = (u, l) => U(u).lessons.find(x => x.id === l), vid = l => l.steps.find(x => x.type === 'video' && x.id === 'talk');
  UNITS.push(%s); Object.assign(U('sx2'), { lessons: %s, intro: ['这个单元学除数是一位数的除法：先口算，再笔算，最后解决问题。'] }); UNITS.push(%s);
  const put = (l, V) => { const i = Math.max(0, l.steps.indexOf(vid(l))); l.steps.splice(i, vid(l) ? 1 : 0, ...V.map(([src, name], k) => ({ id: k || !vid(l) ? src.split('-')[1] : 'talk', type: 'video', title: name, name, src }))); };
  put(les('yw1', 'l4'), [['yw1-l4', '昆虫备忘录']]); put(les('yw1', 'l5'), [['yw1-k', '口语交际'], ['yw1-x', '习作']]); les('yw1', 'l5').steps = les('yw1', 'l5').steps.filter(x => x.id !== 'zw'); /* 旧的习作视频，已由新课代替 */ put(les('yw1', 'l6'), [['yw1-l6', '语文园地一']]);
  put(les('sx1', 'l3'), [['sx1-l3', '旋转']]); put(les('sx1', 'l4'), [['sx1-l4', '剪纸']]); put(les('sx1', 'l5'), [['sx1-lx', '课本第 8～9 页']]);
  U('kx1').lessons.sort((a, b) => a.id.slice(1) - b.id.slice(1));
})();
"""%(J(YW2),J(SX2),J(EN2))
rep(anchor,anchor+'\n'+kx+new)
# 英语第一单元 Part B、C 换成单独的课页
i=s.index("    ['l4', 'v', 'Let\\'s talk', [7,");j=s.index('];\nlet ptOn = 0;',i)
s=s[:i]+"""    ['l4', 'v', 'New words', [7, .32, .268, .38, .132], [['13 个单词', 'Page 7–9']]],
    ['l5', 'v', 'Let\\'s talk, Let\\'s learn, Read and write', [8, .08, .128, .82, .3], [['Let\\'s talk', 'Page 7'], ['Let\\'s learn', 'Page 8'], ['Read and write', 'Page 9']]]]],
  ['Part C', '', 'Page 10–13', [
    ['l6', 'v', 'Make a poster', [11, .19, .11, .66, .375], [['Make a poster for the food festival', 'Page 10–11']]],
    ['l7', 'v', 'Reading time', [11, .19, .11, .66, .375], [['Zip and Zoom', 'Page 12–13']]]]]
"""+s[j:]
ANY="const anyStep = (l, id) => l.steps.find(s => s.id === id) || flat(l).find(s => s.id === id);"
rep(ANY,ANY+"\n[['l4', 'en1-bw', 'New words'], ['l5', 'en1-bt', 'Let\\'s talk & Let\\'s learn'], ['l6', 'en1-ch', 'Make a poster'], ['l7', 'en1-cg', 'Reading time']].forEach(([l, src, t]) => Object.assign(anyStep(UNITS.find(u => u.id === 'en1').lessons.find(x => x.id === l), 'v'), { src, name: t }));")
rep('<span class="im">${ptIm(im)}</span>','<span class="im">${PGS[st.src]?.im ? pgIm(st.src) : ptIm(im)}</span>')
rep("约 ${vidMin(src)} 分钟${(a => a.filter","约 ${vidMin(src)} 分钟${PGS[src] ? '' : (a => a.filter")
# 单独的课页：封面、分钟、返回目录
m=re.search(r'const PGS = (\{.*?\});\n',s);old=json.loads(m.group(1));old.update(P)
s=s.replace(m.group(0),'const PGS = '+J(old)+""";
const pgIm = src => `<img src="${/\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '' : '新界面预览/'}封面/${PGS[src].im}" alt="" style="width:100%;height:100%;object-fit:cover">`;
// 语文各课页自己不会说“看完了”和“返回目录”，在这里替它补上
function pgHelp(f, on) {
  const w = f.contentWindow, d = w?.document, h = d?.querySelector('#home'); if (!h || !d.querySelector('#actions') || /yx:1/.test(d.documentElement.innerHTML.slice(-400000))) return;
  try { w.history.pushState = () => {}; } catch (e) {}
  const send = (t, x) => on({ source: w, data: { yx: 1, t, ...x } }); let fin = false;
  const look = () => { if (h.hidden) { fin = false; return; } const a = d.querySelector('#actions'), z = /看完啦/.test(d.querySelector('#score')?.textContent || ''); if (z && !fin) { fin = true; send('done'); }
    if (a.children.length && !a.querySelector('.goout')) { const b = d.createElement('button'); b.type = 'button'; b.className = 'goout'; b.textContent = '返回目录'; b.onclick = () => send('exit', { p: 0, fin }); a.append(b); } };
  new w.MutationObserver(look).observe(h, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); look();
}
""",1)
rep("f.title = '汤圆老师讲'; f.allow = 'autoplay; fullscreen'","f.title = '视频课'; f.allow = 'autoplay; fullscreen; microphone'")
rep("f.onload = () => f.contentWindow?.focus(); box.replaceChildren(f);","f.onload = () => { try { if (/主页_全部课程/.test(decodeURIComponent(f.contentWindow.location.pathname))) { f.style.visibility = 'hidden'; on({ source: f.contentWindow, data: { yx: 1, t: 'exit', p: 0 } }); return; } } catch (e) {} f.contentWindow?.focus(); pgHelp(f, on); }; box.replaceChildren(f);")
rep("function poster(u, l, st) {\n","function poster(u, l, st) {\n  if (PGS[st?.src]?.im) return `<span class=\"ps\">${pgIm(st.src)}</span>`;\n")
for n,f in((4,'4课_草莓年糕'),*((i,f'{i}课_Claude') for i in range(5,10))):   # 物理封面，照各课预览页原样
    x=next(l for l in open(H+f'物理第{f}.html',encoding='utf-8').read().split('\n') if f"l.id === 'l{n}' && window.PH{n}?.fx" in l)
    k=s.index("  if (u.id === 'kx1' && l.id === 'l3' && window.PH3?.fx)"); s=s[:k]+x+'\n'+s[k:]
# 一课有几段：每段一张卡片
rep("(p.pre.length ? vidTile(u, l, p.pre.find(x => !isDone(u, l, x)) || p.pre[0], '课前', p.pre) : '')","(p.pre.length > 1 && p.pre.some(x => PGS[x.src]) ? p.pre.map(x => vidTile(u, l, x, x.name || x.title, [x])).join('') : p.pre.length ? vidTile(u, l, p.pre.find(x => !isDone(u, l, x)) || p.pre[0], '课前', p.pre) : '')")
rep("`视频　约 ${all.reduce((a, y) => a + vidMin(y.src), 0)} 分钟`","PGS[x.src]?.tag ? PGS[x.src].tag : PGS[x.src]?.min === 0 ? '课本上的题' : `视频　约 ${all.reduce((a, y) => a + vidMin(y.src), 0)} 分钟`")
rep("${u.id === 'en1' ? 'Unit 1　' : ''}${esc(u.theme)}","${u.id === 'en1' ? 'Unit 1　' : u.id === 'en2' ? 'Unit 2　' : ''}${esc(u.theme)}")
rep('/^kx1-l[123]$/','/^kx1-l[1-9]$/',2); rep('/^l[13]$/','/^l[13-9]$/',2)
rep("'My words and actions'","'Expressing yourself'")
rep("已上线 3 / 32 课","已上线 9 / 32 课"); rep('style="--p:6%"','style="--p:28%"')
rep('</head>','<style>.v-q .o button:not(.right):not(.gone){border-color:#cdb996!important}'
 '/* 英语：每个 Part 里按 1、2、3 排好，打卡不编号 */.toc.en .ls{counter-reset:k}.toc.en .ptl .pt,.toc.en .ls:not([data-les=dk]) .tls .tl{counter-increment:k}.toc.en .ptl .pt b::before,.toc.en .ls:not([data-les=dk]) .tls .tl b::before{content:counter(k)"　"}'
 '.toc.en [data-les] .lt b::after{font-size:.68em;font-weight:500;color:#6b5f55;margin-left:12px}.toc.en [data-les=l1] .lt b::after{content:"Page 14–18"}.toc.en [data-les=l2] .lt b::after{content:"Page 19–21"}.toc.en [data-les=l3] .lt b::after{content:"Page 22–25"}.toc.en [data-les=dk] .lt b::after{content:"第一、二单元一起打"}'
 '/* 目录页跟着窗口放大，全屏时字和图都变大 */main#app:has(>.toc){max-width:calc(1240px*var(--pz,1))}.toc{zoom:var(--pz,1)}@media(max-width:900px){.toc .tls{grid-template-columns:minmax(0,1fr)!important}}#fsno{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:99;background:#2b2622;color:#fff;font:600 18px/1.5 system-ui;padding:12px 20px;border-radius:14px;width:max-content;max-width:86vw}</style>'
 '<script>(()=>{const f=()=>document.documentElement.style.setProperty("--pz",Math.max(1,Math.min(innerWidth/1280,1.8)).toFixed(3));f();addEventListener("resize",f);addEventListener("click",e=>{if(!e.target.closest?.("#topFs")||document.fullscreenElement||document.webkitFullscreenElement)return;setTimeout(()=>{if(document.fullscreenElement||document.webkitFullscreenElement||document.getElementById("fsno"))return;const d=document.createElement("div");d.id="fsno";d.textContent="这个窗口不能全屏，请用 Chrome 打开，再点全屏";document.body.append(d);setTimeout(()=>d.remove(),4000)},1000)},true)})()</script></head>')
# 学习记录和正式版分开
s=s.replace('<head>',"<head><script>(()=>{const P='zy-',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>",1)
open(H+'主页_全部课程.html','w',encoding='utf-8').write(s);print('写好',len(s)//1000000,'M',len(P),'页')
