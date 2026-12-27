# 把 kevin 2026-12-26 定稿的四科装进两个正式网页。先生成候选页（不动正式页）：python3 装进正式版.py ；检查过再 python3 装进正式版.py 上线
import re,os,sys,json,difflib,shutil,hashlib
R='/Users/yulan/协作/三下预习/'; F=['新界面预览/index.html','三下预习课_双击有声音.html']; C=['新界面预览/候选.html','候选_双击.html']
BK=R+'备份/2026-12-26_四科定稿上线前/'
rd=lambda p:open(R+p,encoding='utf-8',newline='').read()
SRC=[BK+f if os.path.exists(BK+f) else R+f for f in F]      # 上线以后再跑，从备份里的旧正式页重做
UPJS="(/\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '../' : '')"
log=[]
def hunks(a,b):
    a,b=a.split('\n'),b.split('\n')
    for t,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if t!='equal': yield a,b,i,j,k,l
def put(h,H,skip,name):                                       # 把“旧→新”的一处处改动搬到 h：前后各带一行对位置，每处必须正好找到一次
    for n,(a,b,i,j,k,l) in enumerate(H):
        new='\n'.join(b[k:l]); old='\n'.join(a[i:j])
        if skip(old,new): continue
        T=[('\n'.join(a[i-1:j+1]),'\n'.join([a[i-1]]+b[k:l]+[a[j]]))]
        if i<j: T.append((old,new))
        else: T+=[(a[i-1]+'\n',a[i-1]+'\n'+new+'\n'),('\n'+a[j],'\n'+new+'\n'+a[j])]
        for o,w in T:
            if len(o)>8 and h.count(o)==1: h=h.replace(o,w); break
        else: raise SystemExit(f'{name} 第 {n} 处对不上（旧文件第 {i+1} 行）：{old[:160]!r} 出现 {[h.count(o) for o,_ in T]} 次 → {new[:120]!r}')
    return h
def sub(h,a,b,c=1): assert h.count(a)==c,(h.count(a),a[:110]); return h.replace(a,b)
ISO=lambda o,n:"o=Storage.prototype" in n or '试看页' in n
I0=rd('备份/2026-12-26_四科定稿上线前/'+F[0]) if os.path.exists(BK+F[0]) else rd(F[0])
base_en,new_en=rd('shikan.html'),rd('shikan-yingyu-shipin.html')
EN=list(hunks(base_en,new_en)); P100=list(hunks(I0,rd('新界面预览/语文数学100分_预览.html'))); P2=list(hunks(I0,rd('新界面预览/物理第2课_新样式预览.html')))
YP=re.search(r'^window\.YUXI_YP=.*$',rd('shikan-shuxue-shipin.html'),re.M).group()
END="\n// ===== 物理第"
def block(page,mark):
    s=rd(page); i=s.index(mark); e=I0.index('  window.PH2 = { vh, mount, fx: buildSceneFX };'); e=I0.index('\n})();\n',e)+7; tail=I0[e:e+160]; j=s.index(tail,i); return s[i:j]
def build(h):
    e0=h.index('  window.PH2 = { vh, mount, fx: buildSceneFX };'); e0=h.index('\n})();\n',e0)+7; tail0=h[e0:e0+160]; assert h.count(tail0)==1
    add='\n'.join(new_en.split('\n')[10:12]); assert add.startswith('<style>.v-ph') and '<script>window.PV_PG=' in add and '<title>' not in add
    m=re.search(r'^<title>',h,re.M); assert m; h=h[:m.start()]+add+'\n'+h[m.start():]
    # 两边都改过的一行：英语第 1 单元按新规则（饺子说话前后才出现），别的课照旧
    h=sub(h,"    const duoV = shots.some(s => s.jz || s.say?.some(x => PRE.test(x))), said","    const jzAt = u.id === 'en1' ? shots.map((s, i) => s.say?.some(isJ) ? i : -1).filter(i => i >= 0) : [], duoV = jzAt.length > 0 || shots.some(s => s.jz || s.say?.some(x => PRE.test(x))), duoAt = i => !jzAt.length ? duoV : jzAt.includes(i) || jzAt.some((x, n) => x < i && jzAt[n + 1] > i && jzAt[n + 1] - x <= 3), said")
    h=put(h,EN,lambda o,n:'const jzAt =' in n or '<title>' in o or ISO(o,n) or "n of ['localStorage'" in n or 'eyeRun(u,' in o or '内置小窗口' in n,'英语视频')
    h=put(h,P100,ISO,'100 分'); h=put(h,P2,lambda o,n:ISO(o,n) or '内置小窗口' in n,'物理第 2 课')
    h,c=re.subn(r'^window\.YUXI_YP=.*$',lambda m:YP,h,flags=re.M); assert c==1
    return h,tail0

# ---------- 物理三课 ----------
KX='小学物理启蒙/'; COPY={}                                    # COPY：正式素材路径 → 从哪里拷
def media(b,src,dst):
    for f in set(re.findall(r'"((?:[^"/?]+/)?[\w\-]+\.(?:mp3|wav))\?v=',b)):
        if os.path.exists(R+src+f): COPY[dst+f]=src+f
    return b.replace(src,dst)
def own(b,n):                                                   # 三课各管各的：别的课的缩放和后退键不碰
    b=sub(b,'const fsFit = () => { const m =',f"const fsFit = () => {{ if (/^#kx1-l\\d-/.test(location.hash) && !/^#kx1-l{n}-/.test(location.hash)) return; const m =")
    return sub(b,'const f = e.state?.kx && reopen[e.state.kx]; if (f) {',f"const f = e.state?.kx && reopen[e.state.kx]; if (f && /^#kx1-l{n}-/.test(location.hash)) {{")
def physics(h,tail):
    b1=block('新界面预览/物理第1课_Claude.html','// ===== 物理第 1 课'); b3=block('新界面预览/物理第3课_Claude.html','// ===== 物理第 3 课')
    for f in set(re.findall(r'"\.\./Claude/声音/([\w\-]+\.wav)\?v=',b1)): COPY[KX+'第1课_正式素材/voice/'+f]='施工方案/物理第1课/Claude/声音/'+f
    b1=b1.replace('"../Claude/声音/','"')
    b1=media(b1,'施工方案/物理第1课/录音/',KX+'第1课_正式素材/voice/'); b1=media(b1,'施工方案/物理第2课补题/',KX+'第2课_正式素材/补录/')
    b3=re.sub(r'\bPH1\b','PH3',b3); b3=media(b3,'施工方案/物理第3课/录音/',KX+'第3课_正式素材/voice/')
    old=h
    h=media(h,'施工方案/物理第2课补题/',KX+'第2课_正式素材/补录/'); assert h!=old
    b1,b3=[x.replace(KX+'第2课_新配图预览/img_l2/',KX+'第2课_正式素材/img_l2/').replace('（预览） =====',' =====') for x in (b1,b3)]
    i=h.index(tail); j=h.rindex('\n(() => {',0,i)
    h=h[:j]+own(h[j:i],2)+h[i:]; i=h.index(tail)
    tag="\n// 三课的小测各用各的画\n(() => { const L = UNITS.find(u => u.id === 'kx1').lessons; [['l1', 'PH1'], ['l2', 'PH2'], ['l3', 'PH3']].forEach(([id, k]) => L.find(l => l.id === id).steps.forEach(s => (s.qs || []).forEach(q => { if (q.ph) q.pk = k; }))); })();\n"
    h=h[:i]+'\n'+own(b1,1)+own(b3,3).rstrip('\n')+'\n'+tag+h[i:]
    h=h.replace("st.src === 'kx1-l2' ? 'yw ph2'","/^kx1-l[123]$/.test(st.src) ? 'yw ph2'")
    h=sub(h,'if (st.qs[0]?.ph) return window.PH2.quiz2(box, st);',"if (st.qs[0]?.ph) return window[st.qs[0].pk || 'PH2'].quiz2(box, st);")
    h=sub(h,'window.PH2.qpic(q.ph)',"window[q.pk || 'PH2'].qpic(q.ph)")
    for f,g in (('kxlab','labPage'),('kxsum','cards2')):
        h=sub(h,f"  {f}(box) {{\n",f"  {f}(box) {{\n    if (cur.u?.id === 'kx1' && /^l[13]$/.test(cur.l?.id)) return window['PH' + cur.l.id[1]].{g}(box);\n")
    h=sub(h,"  if (u.id === 'kx1' && l.id === 'l2') return `<span","  if (u.id === 'kx1' && l.id === 'l3' && window.PH3?.fx) return `<span class=\"ps\"><svg viewBox=\"330 20 760 430\" preserveAspectRatio=\"xMidYMid slice\" style=\"width:100%;height:100%\" aria-hidden=\"true\">${window.PH3.fx({ lines: [{ sc: 'e29', spk: 't', mood: 'smile' }] }, 0, 5000, 0, .2).props}</svg></span>`;\n  if (u.id === 'kx1' && l.id === 'l2') return `<span")
    return h.replace('已上线 2 / 32 课','已上线 3 / 32 课')
# ---------- 单独做成一页的课（《荷花》《口算除法》，以后语文、数学的新课都这样装） ----------
ZS='正式课程/'
PG=[dict(src='yw1-l3',f='语文_荷花',fr='施工方案/样课_Codex/语文/语文荷花_Codex.html',min=18),dict(src='sx2-l1',f='数学_口算除法',fr='施工方案/样课_Codex/数学/数学口算除法第1课_Codex.html',min=0)]
def pages():
    out={}
    for p in PG:
        s=rd(p['fr']); d=os.path.dirname(p['fr'])+'/'; vo=f"录音/{p['f']}/"
        if 'path=n=>files[n]' in s:
            m=re.search(r'files=(\{.*?\})',s,re.S); fs=json.loads(m.group(1))
        else:
            D=json.JSONDecoder().raw_decode(s,s.index('const D=[null')+8)[0]; fs={}
            for n in range(1,len(D)):
                if D[n]: fs[str(n)]=('../../样课_配音/第二次补录/A' if D[n].get('retake')==2 and D[n]['retake'] is not True else '../../样课_配音/数学补录/A' if D[n].get('retake') else '../../数学下一课/录音/A')+str(n).zfill(2)+'.mp3'
        new={}
        for n,x in fs.items():
            a=os.path.normpath(d+x); assert os.path.exists(R+a),a; new[n]=vo+os.path.basename(a); assert COPY.get(ZS+new[n],a)==a; COPY[ZS+new[n]]=a
        if 'path=n=>files[n]' in s: s=s[:m.start(1)]+json.dumps(new,ensure_ascii=False)+s[m.end(1):]
        else: s,c=re.subn(r"path=n=>\(D\[n\].*?'\.mp3'",lambda _:'files='+json.dumps(new,ensure_ascii=False)+',path=n=>files[n]',s,flags=re.S); assert c==1
        s,c=re.subn(r"const keys='[^']+';",lambda _:f"const keys='yuxi-pg-{p['src']}';\n// 放在预习课里时：把看到哪里、看完了告诉外面；按“返回”由外面收起来\nconst host=parent!==window&&parent,tell=(t,x)=>host&&host.postMessage({{yx:1,t,...x}},'*');let goName='返回目录';\nif(host)history.pushState=()=>{{}};\naddEventListener('message',e=>{{if(host&&e.source===host&&e.data?.yx&&e.data.go){{goName=e.data.go;const b=document.querySelector('.goout');if(b)b.textContent=goName}}}});\n['pointerdown','keydown'].forEach(k=>addEventListener(k,()=>tell('act'),true));",s); assert c==1
        s=sub(s,'function home(finished=false,push=true){\n stop();quiz=null;retry=null;if(full())fs(true);',"const pct=()=>Math.round(at[memo.last]/total*100);\nfunction home(finished=false,push=true){\n stop();quiz=null;retry=null;if(full())fs(true);"+("\n if(host&&!finished)return tell('exit',{p:pct()});" if p['src'].startswith('yw') else ''))
        s=sub(s,"memo.done=true;save();home(true)","memo.done=true;save();home(true);tell('done')")
        s=sub(s," enter('video');shot=n;memo.last=n;save();quiz=null;"," enter('video');shot=n;memo.last=n;save();tell('act');quiz=null;")
        a=" area.append(btn('重新播放',()=>start(1,true)));"
        s=sub(s,a,a+"\n if(host)area.append(btn(finished?goName:'返回目录',()=>tell('exit',{p:memo.done?0:pct(),fin:finished}),(finished?'pri ':'')+'goout'));")
        t=re.search(r'"d": ',s) and sum(float(x) for x in re.findall(r'"d": ([\d.]+)',s))/60
        out[ZS+p['f']+'.html']=s; print(p['f'],'句子总长约',round(t,1),'分',len(new),'段录音')
    return out
SX2="""window.UNITS.push({
  id: 'sx2', subj: 'sx', name: '数学', title: '第二单元', theme: '除数是一位数的除法', fig: 'mill',
  intro: ['这个单元学除数是一位数的除法：先口算，再估算，最后学笔算。', '课本第 10–37 页。现在先放第 1 课，后面的课做好了会接着放进来。'],
  lessons: [{ id: 'l1', title: '1 口算除法', kind: '第 10–11 页', fig: 'mill', brief: '整十、整百数除以一位数，把整十数看成几个十来分；两位数除以一位数，把十位和个位分开除再相加；120÷3 可以看成 12 个十除以 3。',
    steps: [{ id: 'talk', type: 'video', title: '汤圆老师讲', src: 'sx2-l1' }] }]
});
"""
def lessons(h):
    m=re.search(r"\n  test: \{ title: '第一单元小测', words: 0, qs: 15 \}\n\}\);\n",h); assert m and h.count(m.group())==1
    h=h[:m.end()]+SX2+h[m.end():]
    mins={'yw1-l3':18,'sx2-l1':5}
    h=sub(h,'const vidMin = src => Math.max(',"// 单独做成一页的课：看完、看到哪里由那一页告诉这里\nconst PGS = "+json.dumps({p['src']:{'f':ZS+p['f']+'.html','min':mins[p['src']]} for p in PG},ensure_ascii=False)+""";
function pageIn(box, st) {
  const c = cur, f = document.createElement('iframe'); f.title = '汤圆老师讲'; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;background:#fff;z-index:9000';
  f.src = """+UPJS+""" + PGS[st.src].f;
  const on = e => {
    if (e.source !== f.contentWindow || !e.data?.yx || cur !== c) return; const { t, p, fin } = e.data; lastAct = Date.now();
    if (t === 'done') { delete VPOS[st.src]; saveAt(); markDone(); f.contentWindow.postMessage({ yx: 1, go: c.goText?.() || '返回目录' }, '*'); }
    if (t === 'exit') { if (p > 0) { VPOS[st.src] = { k: 0, p: Math.min(99, p) }; saveAt(); } fin && c.back ? c.back() : c.shut ? c.shut() : history.back(); }
  };
  addEventListener('message', on); c.cleanup = () => { removeEventListener('message', on); f.remove(); }; f.onload = () => f.contentWindow?.focus(); box.replaceChildren(f);
}
const vidMin = src => PGS[src] ? PGS[src].min : Math.max(""")
    h=sub(h,"  video(box, st, u, l) {\n","  video(box, st, u, l) {\n    if (PGS[st.src]) return pageIn(box, st);\n")
    h=sub(h,"  fullOn(vp); $('#v0', el).click();\n","  if (vp) { fullOn(vp); $('#v0', el).click(); }\n")
    h=sub(h,"""unitNames(s).map(([n, th], i) => `<button type="button" class="${i ? '' : 'on'}" ${i ? 'disabled' : 'aria-current="true"'}><b>${n}</b><span>${i ? '待开放' : esc(th)}</span></button>`).join('')""","""unitNames(s).map(([n, th], i) => { const w = !ext && UNITS.find(x => x.id === s + (i + 1)), on = ext ? !i : w === u; return `<button type="button" class="${on ? 'on' : ''}" ${on ? 'aria-current="true"' : w ? `data-go="${w.id}"` : 'disabled'}><b>${n}</b><span>${on || w ? esc(th) : '待开放'}</span></button>`; }).join('')""")
    h=sub(h,"""(s === 'en' ? '' : `<button type="button" class="tl b ${goOn(u, l, p) ? 'nxt' : ''}" data-go""","""(s === 'en' || !p.post.length ? '' : `<button type="button" class="tl b ${goOn(u, l, p) ? 'nxt' : ''}" data-go""")
    h=sub(h,"  if (u.id === 'yw1' && l.id === 'l1') return `<span class=\"ps\">${quad(","  if (u.id === 'sx2' && l.id === 'l1') return `<span class=\"ps\"><svg viewBox=\"0 0 320 180\" style=\"width:100%;height:100%\" aria-hidden=\"true\"><rect width=\"320\" height=\"180\" fill=\"#eaf4ff\"/>${[0, 1, 2].map(i => `<g transform=\"translate(${34 + i * 90} 26)\">${[0, 1].map(j => `<g transform=\"translate(${j * 36} 0)\">${[0, 1, 2, 3].map(k => `<rect x=\"${k * 7}\" width=\"6\" height=\"72\" rx=\"3\" fill=\"${['#f2a65a', '#5aa9e6', '#7bc47f'][i]}\" stroke=\"#5a3d28\" stroke-width=\"1\"/>`).join('')}<rect x=\"-2\" y=\"30\" width=\"32\" height=\"9\" rx=\"4\" fill=\"#d9483b\"/></g>`).join('')}</g>`).join('')}<text x=\"160\" y=\"150\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"800\" fill=\"#1d1b19\">60 ÷ 3</text></svg></span>`;\n  if (u.id === 'yw1' && l.id === 'l1') return `<span class=\"ps\">${quad(")
    # 新《荷花》视频里已经讲了小练笔，旧的单独一段不再放
    h=sub(h," { id: 'lb', type: 'video', title: '小练笔讲解', name: '小练笔 · 写一种植物', src: 'yw1-l3d', how: '先看怎么写，再动笔。' },","")
    # 换过的视频，旧的“看到哪里”清掉一次；学完的记录不动
    k="const saveAt = () => {"; h=sub(h,k,"try { if (!localStorage.getItem('yuxi-dg1226')) { ['yw1-l3', 'kx1-l1', 'kx1-l2', 'kx1-l3', ...UNITS.find(x => x.id === 'en1').lessons[0].steps.filter(x => x.type === 'video').map(x => x.src)].forEach(x => delete VPOS[x]); localStorage.setItem('yuxi-at', JSON.stringify(VPOS)); localStorage.setItem('yuxi-dg1226', '1'); } } catch (e) {}\n"+k)
    return h
# ---------- 英语第 1 天新打卡“环球旅行” ----------
def travel(h):
    ck=rd('新界面预览/英语打卡新样.html'); js=json.dumps(ck,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--')
    k='<script id="yuxi-ck1">'; h=sub(h,k,'<script id="yuxi-ck-d1">window.YUXI_CKD1='+js+';</script>\n'+k)
    h=sub(h,"1: { s: { a1w: ['wd'], a1i: ['ear'], a1t: ['jump', 'whl'], a1f: ['ask', 'sen', 'chn'] }, n: { wd: 10, ear: 10, jump: 6, whl: 6, ask: 3, sen: 2, chn: 6 } }","1: { s: { a1w: ['wd'], a1i: ['ear', 'er'], a1t: ['jump', 'whl'], a1f: ['ask', 'sen', 'chn', 'bk', 'sy'] }, n: { wd: 10, ear: 10, er: 10, jump: 6, whl: 6, ask: 3, sen: 2, chn: 6, bk: 8, sy: 1 } }")
    h=sub(h,'ckPick = k => /^(ear|ship)/.test(k)','ckPick = k => /^(ear|er|ship)/.test(k)')
    h=sub(h,"pages(s).forEach(k => { q[k] ||=","pages(s).filter(k => !/^(bk|sy)/.test(k)).forEach(k => { q[k] ||=")      # 绘本是新加的，没读过就不写成读过
    h=sub(h,'  window.YUXI_CK = {\n    day, q, eye,',"  let sealed = !PV && !!(D[KEY1]?.stamp || day === 1 && isDone(u, l, step('a1f')) && !q.bk0 && !q.sy0);\n  window.YUXI_CK = {\n    day, q, eye, stamp: sealed, seal() { sealed = true; put(KEY1, { q, stamp: true }); },")
    h=sub(h,"t }; put(KEY1, { q }); end(","t }; put(KEY1, sealed ? { q, stamp: true } : { q }); end(")
    h=sub(h,'f.srcdoc = window.YUXI_CK1;','f.srcdoc = day === 1 ? window.YUXI_CKD1 : window.YUXI_CK1;')
    return h
# ---------- 人物：汤圆甲＋包子一，饺子改名包子（kevin 2026-12-26 同意换正式版） ----------
sys.path.insert(0,R+'施工方案/人物新样'); import 换人物 as RW
BZ=ZS+'录音/改名包子/'
for x in ('bz1','bz2','bz3','bz4'): COPY[BZ+x+'.mp3']='施工方案/人物新样/录音/'+x+'.mp3'
if __name__=='__main__':
    go=sys.argv[1:]==['上线']; P={f:RW.change(s) for f,s in pages().items()}; H=[]
    for s in SRC:
        h,t=build(open(s,encoding='utf-8',newline='').read()); h=RW.voice(RW.change(travel(lessons(physics(h,t)))),BZ); H.append(h)
        for bad in ('施工方案/','shikan','第2课_新配图预览','ph1-892ea-','ph2pv-','ph3-892ea-','s100-'):
            for m in re.finditer(re.escape(bad),h): print('  还有',bad,h[max(0,m.start()-60):m.start()+60].replace('\n','⏎'))
    miss=[a for a in COPY.values() if not os.path.exists(R+a)]; assert not miss,miss[:5]
    for d,a in COPY.items():
        os.makedirs(os.path.dirname(R+d),exist_ok=True)
        if not os.path.exists(R+d) or open(R+d,'rb').read()!=open(R+a,'rb').read(): shutil.copy2(R+a,R+d)
    os.makedirs(R+ZS,exist_ok=True)
    for f,s in P.items(): open(R+f,'w',encoding='utf-8',newline='').write(s)
    if go:
        for f in F:
            if not os.path.exists(BK+f): os.makedirs(os.path.dirname(BK+f),exist_ok=True); shutil.copy2(R+f,BK+f)
    for f,h in zip(F if go else C,H): open(R+f+'.new','w',encoding='utf-8',newline='').write(h); os.replace(R+f+'.new',R+f); print('写好',f,len(h))
    print('素材',len(COPY),'个')
