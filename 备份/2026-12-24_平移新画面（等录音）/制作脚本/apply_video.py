# 《平移》新画面、《轴对称》等边三角形一句、《平移》拓展第一句。录音 s01–s61 接好以后才能写进主文件（缺一句，整节就没有声音）
# 用法：python3 apply_video.py 文件…   画面里 data-k＝念到这个词才出现，data-l＝念到时亮，data-m＝念到时移动
import os,sys
A='stroke-linecap="round" stroke-linejoin="round"'
OK=lambda x,y,k='':f'<path d="M{x-13} {y}l9 11 18-23" fill="none" stroke="#0e9f6e" stroke-width="7" {A}{k}/>'
NO=lambda x,y,k='':f'<path d="M{x-11} {y-11}l22 22m0-22l-22 22" fill="none" stroke="#e0452b" stroke-width="7" {A}{k}/>'
K=lambda s:f' data-k="{s}"'
swing=f'''<div class="vz-wide"><svg viewBox="0 0 460 230" role="img" aria-label="秋千来回荡，走的是一条弯弯的路">
<path d="M120 215L175 16H285L340 215" fill="none" stroke="#a46a34" stroke-width="8" {A}/>
<path d="M135 141A150 150 0 0 0 325 141" fill="none" stroke="#e0452b" stroke-width="5" stroke-dasharray="4 10" {A}{K("弯弯的路")}/>
<g><animateTransform attributeName="transform" type="rotate" values="38 230 18;-38 230 18;38 230 18" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="3.2s" repeatCount="indefinite"/>
<path d="M214 18V160M246 18V160" stroke="#64748b" stroke-width="4"/><rect x="204" y="158" width="52" height="9" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
<path d="M230 118V156M230 156l20 2 4 22" fill="none" stroke="#1d6fe0" stroke-width="13" {A}/><path d="M230 126L215 112M230 126L245 112" stroke="#1d6fe0" stroke-width="7" {A}/><circle cx="230" cy="98" r="15" fill="#fcd9b6" stroke="#92400e" stroke-width="2.5"/><path d="M215 96a15 15 0 0 1 30 0q-15-9-30 0Z" fill="#1d1b19"/></g>
<g{K("所以荡秋千")}>{NO(385,60)}<text x="385" y="102" text-anchor="middle" font-size="21" font-weight="800" fill="#e0452b">不是平移</text></g></svg></div>'''
wheel=lambda cx,cy,r,dur,deg:f'<g><animateTransform attributeName="transform" type="rotate" values="0 {cx} {cy};{deg} {cx} {cy}" dur="{dur}" repeatCount="indefinite"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="#475569" stroke="#1d1b19" stroke-width="3"/><path d="M{cx-r*.6} {cy}H{cx+r*.6}M{cx} {cy-r*.6}V{cy+r*.6}" stroke="#e2e8f0" stroke-width="{r/7:.1f}"/><circle cx="{cx}" cy="{cy-r*.72}" r="{r*.2:.1f}" fill="#ff5a3c"/></g>'
car=f'''<div class="vz-wide"><svg viewBox="0 0 460 230" role="img" aria-label="汽车往前开，车身是平移，车轮在转圈">
<path d="M14 150H300" stroke="#94a3b8" stroke-width="4" {A}/>
<g><animateTransform attributeName="transform" type="translate" values="0 0;150 0" dur="3.2s" repeatCount="indefinite"/>
<g data-l="车身是平移"><path d="M24 128V104q0-8 9-9l14-2 16-24q3-5 10-5h30q6 0 10 5l16 24 10 3q8 2 8 10v22Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3" {A}/><path d="M60 92l12-18h15v18ZM94 92V74h13l12 18Z" fill="#fff" stroke="#1d4ed8" stroke-width="2"/></g>
{wheel(52,130,18,'3.2s',478)}{wheel(120,130,18,'3.2s',478)}</g>
<g{K("车身是平移")}><path d="M40 34H190M174 22l18 12-18 12" fill="none" stroke="#0e9f6e" stroke-width="6" {A}/>{OK(222,34)}<text x="60" y="198" font-size="21" font-weight="800" fill="#047857">车身：平移</text></g>
<g{K("车轮呢")}><g data-l="车轮呢"><circle cx="385" cy="92" r="66" fill="#fff" stroke="#f59e0b" stroke-width="4"/>{wheel(385,92,50,'2.6s',360)}</g></g>
<g{K("所以车轮")}><text x="318" y="194" font-size="20" font-weight="800" fill="#e0452b">车轮转动：</text><text x="318" y="219" font-size="20" font-weight="800" fill="#e0452b">不是平移</text>{NO(436,206)}</g></svg></div>'''
ask='''<div class="vz-pts"><h3>问自己两个问题</h3><div class="vz-pt one" data-l="第一"><b>1. 它是沿着一个方向走吗？</b></div><div class="vz-pt one" data-l="第二"><b>2. 移动前和移动后，朝向一样吗？</b></div><div class="vz-yes" data-k="两个都答">两个都答“是”　→　平移 √</div></div>'''
ship=lambda f,s,x='':f'<path d="M-40 8H54L20 32H-34Z" fill="{f}" stroke="{s}" stroke-width="3" {A}{x}/><path d="M-4 6V-36L30 2H-4" fill="{f}" stroke="{s}" stroke-width="3" {A}{x}/><circle cx="24" cy="17" r="4.5" fill="#e0452b"/>'
T=[(240,62,''),(402,66,' rotate(-90)'),(318,184,' scale(-1 1)')]
AR=['M300 56h32m-11-9l12 9-12 9','M444 78V44m-9 11l9-12 9 12','M268 158h-32m11-9l-12 9 12 9']
LB=[(192,40),(352,40),(384,176)]
def ships(n):
    ph=['船头朝右','船头朝上','船头朝左']; vd=['完全重合了','对不上','也对不上']
    g=''
    for i,(x,y,t) in enumerate(T):
        on=n==i+1; dim='' if n in(0,i+1) else ' opacity=".45"'
        g+=f'<g{dim}><g transform="translate({x} {y}){t}">{ship("#fff","#475569")}</g><circle cx="{LB[i][0]}" cy="{LB[i][1]-14}" r="12" fill="#f59e0b"/><text x="{LB[i][0]}" y="{LB[i][1]-8}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">{i+1}</text></g>'
        if on: g+=f'<path d="{AR[i]}" fill="none" stroke="#e0452b" stroke-width="5" {A}{K(ph[i])}/>'
        if n>i: 
            m=(OK if i==0 else NO)(LB[i][0],LB[i][1]+22,K(vd[i]) if on else ''); g+=m
    tx,ty=(T[n-1][0]-76,T[n-1][1]-124) if n else (0,0)
    lit=' data-l="蓝色的小船"' if n==0 else ''
    g+=(f'<g transform="translate(76 124)" opacity=".28">{ship("#fff","#1d4ed8"," stroke-dasharray=%s"%chr(34)+"5 5"+chr(34))}</g>' if n else '')
    g+=f'<g transform="translate(76 124)"><g class="vz-go"{lit} style="--tx:{tx}px;--ty:{ty}px"{" data-m=%s蓝船移过去%s"%(chr(34),chr(34)) if n else ""}><g fill-opacity=".72">{ship("#3b82f6","#1d4ed8")}</g></g></g>'
    return f'<div class="vz-wide"><svg viewBox="0 0 470 236" role="img" aria-label="蓝船平移，看能不能和另外三条小船重合">{g}</svg></div>'
mini=lambda t,s:f'<svg viewBox="-104 -52 208 104">{s}</svg><b>{t}</b>'
sh1=ship("#93c5fd","#1d4ed8")
same=f'''<div class="vz-tri"><div class="vz-card b" data-l="形状">{mini("形状一样",f'<g transform="translate(-52 0)">{sh1}</g><g transform="translate(52 0)">{sh1}</g>')}</div><div class="vz-card g" data-l="大小">{mini("大小一样",f'<g transform="translate(-52 0)">{sh1}</g><g transform="translate(52 0)">{sh1}</g><path d="M-94 44H-4M10 44H100" stroke="#0e9f6e" stroke-width="5"/>')}</div><div class="vz-card y" data-l="朝向都">{mini("朝向一样",f'<g transform="translate(-52 0)">{sh1}</g><g transform="translate(52 0)">{sh1}</g><path d="M-74 -42h34m-10-8l11 8-11 8M30 -42h34m-10-8l11 8-11 8" fill="none" stroke="#e0452b" stroke-width="5" {A}/>')}</div><div class="vz-yes" data-k="才能通过">三样都一样，才能通过平移重合</div></div>'''
eq=f'''<div class="vz-wide"><svg viewBox="0 0 460 230" role="img" aria-label="等边三角形，三条边都相等，有三条对称轴">
<g data-l="三条边都相等"><path d="M150 24L250 197H50Z" fill="#ffe8a3" stroke="#1d1b19" stroke-width="5" {A}/><path d="M94 104l14 8M192 112l14-8M150 190v14" stroke="#e0452b" stroke-width="5" {A}/></g>
<path d="M150 8V218M33 207L217 101M267 207L83 101" stroke="#1d6fe0" stroke-width="4" stroke-dasharray="9 7" {A}{K("三条对称轴")}/>
<g{K("叫等边三角形")}><text x="362" y="92" text-anchor="middle" font-size="29" font-weight="800" fill="#b45309">等边三角形</text></g><text x="362" y="130" text-anchor="middle" font-size="20" fill="#4a453f"{K("就是边都相等")}>三条边都相等</text><text x="362" y="166" text-anchor="middle" font-size="22" font-weight="800" fill="#1d6fe0"{K("三条对称轴")}>3 条对称轴</text></svg></div>'''
fish=lambda x,s:f'<g transform="translate({x} 40) scale({s} 1)"><path d="M-34 0Q0-32 38 0Q0 32-34 0L-58-20V20Z" fill="#fdba74" stroke="#c2410c" stroke-width="3" {A}/><circle cx="20" cy="-5" r="4" fill="#1d1b19"/></g>'
fq=f'<svg viewBox="0 0 300 80" role="img" aria-label="两条小鱼，一条头朝左，一条头朝右">{fish(75,-1)}{fish(225,1)}</svg>'
M=''.join(f"'{k}': `{v}`,\n          " for k,v in [('no-swing',swing),('no-car',car),('tr-ask',ask),*[(f'ship{i}',ships(i)) for i in range(4)],('tr-same',same),('eq-name',eq)])
NEW="""  { c: '这些不是平移', f: 'think', v: VIZ('no-swing'), s: '是不是会动的，都是平移呢？看秋千。它荡过去，荡过来，走的是一条弯弯的路，方向一直在变。所以荡秋千不是平移。' },
  { v: VIZ('no-car'), s: '再看汽车。汽车笔直往前开，车身是平移。可是车轮呢？它一直在转圈，朝向不停地变，所以车轮转动不是平移。这种运动叫什么？下一课就会学到。' },
  { v: VIZ('tr-ask'), s: '判断的时候，问自己两个问题。第一，它是沿着一个方向走吗？第二，移动前和移动后，朝向一样吗？两个都答“是”，才是平移。' },
  { c: '怎样才能重合', f: 'think', v: VIZ('ship0'), s: '再来玩一个小船的游戏。蓝色的小船只能平移，不能转，也不能翻。它能和另外三条小船重合吗？' },
  { f: 'wow', v: VIZ('ship1'), s: '先看第一条，船头朝右，和蓝船一样。把蓝船移过去，看，完全重合了！' },
  { v: VIZ('ship2'), s: '再看第二条，船头朝上。蓝船移过去，船头还是朝右，对不上。' },
  { v: VIZ('ship3'), s: '第三条，船头朝左。蓝船移过去，一个朝右，一个朝左，也对不上。' },
  { f: 'happy', v: VIZ('tr-same'), s: '发现了吗？平移的时候，朝向不会变。所以两个图形，形状、大小、朝向都一样，才能通过平移重合。' },
  { q: '两条小鱼一样大，一条头朝左，一条头朝右。只用平移，它们能重合吗？', o: ['能', '不能'], a: 1, qv: `"""+fq+"""`, r: '对！朝向不一样，光靠平移对不上。', w: '平移不会改变朝向，鱼头朝哪边，移过去还是朝哪边。' },
"""
CSS="""<style id="sx-vz-css">.vz-wide{width:100%;height:100%;display:grid;place-items:center}.vz-wide svg{width:100%;height:100%;max-height:36cqw}.vz-pt.one{grid-template-columns:1fr}.vz-pt.one b{font-size:3.4cqw}.vz-yes{font-size:3.4cqw;font-weight:800;color:#047857;background:#e6f7ef;border-radius:1.6cqw;padding:1.4cqw 2cqw;text-align:center}.vz-tri{display:grid;grid-template-columns:repeat(3,1fr);gap:1.8cqw;width:100%}.vz-tri .vz-yes{grid-column:1/-1}.vz-tri .vz-card svg{width:100%;height:11cqw}.vz-tri .vz-card b{font-size:3.2cqw}
.v-vz [data-k]{transition:opacity .35s}.v-vz [data-k].vk-wait{opacity:0}.v-vz .vz-go{transform:translate(var(--tx),var(--ty));transition:transform 1.3s ease-in-out}.v-vz .vz-go.vk-wait{transform:none}.v-vz [data-l]{transition:filter .25s,box-shadow .25s}.v-vz div[data-l].vl-on{box-shadow:0 0 0 .7cqw #f59e0b}.v-vz g[data-l].vl-on{filter:drop-shadow(0 0 5px #f59e0b) drop-shadow(0 0 2px #f59e0b)}
.v-q .qfig{display:grid;place-items:center}.v-q .qfig svg{height:9cqw;width:auto;max-width:80%}</style>
"""
E=[
("          'tr-pts': `<div class=\"vz-pts\">","          "+M+"'tr-pts': `<div class=\"vz-pts\">"),
("<div class=\"vz-card g\"><i>变了</i>","<div class=\"vz-card g\" data-l=\"位置变了\"><i>变了</i>"),
("<div class=\"vz-card r\"><i>没变</i>","<div class=\"vz-card r\" data-l=\"形状大小都没变\"><i>没变</i>"),
("<div class=\"vz-pt\"><b>1. 沿着一个方向走","<div class=\"vz-pt\" data-l=\"第一\"><b>1. 沿着一个方向走"),
("<div class=\"vz-pt\"><b>2. 移动了一段距离","<div class=\"vz-pt\" data-l=\"第二\"><b>2. 移动了一段距离"),
("<div class=\"vz-card b\"><i>拉开抽屉</i>","<div class=\"vz-card b\" data-l=\"拉开抽屉\"><i>拉开抽屉</i>"),
("  { c: '小结', f: 'happy', v: SUM('平移：沿一个方向，移动一段距离'",NEW+"  { c: '小结', f: 'happy', v: SUM('平移：沿一个方向，移动一段距离'"),
("所以它有三条对称轴。' },\n","所以它有三条对称轴。' },\n  { v: VIZ('eq-name'), s: '三条边都相等的三角形，有个名字，叫等边三角形。“等边”，就是边都相等。题目里看到等边三角形，就想到它有三条对称轴。' },\n"),
("s: '这几种题，课本这一课没有，可是卷子里会考。先听我讲，再去做下一关。'","s: '这节是拓展课，讲三种课本上没有的题。学完第三课《旋转》，再来挑战。'"),
("<p>${esc(s.q)}</p><div class=\"o\">","<p>${esc(s.q)}</p>${s.qv ? `<div class=\"qfig\">${s.qv}</div>` : ''}<div class=\"o\">"),
("    // A. 多音字 / 形近字 / 会写字卡片：","""    // 数学示意图：念到 data-k 的词才出现，念到 data-l 的词就亮，念到 data-m 的词就移动
    const vz = [...document.querySelectorAll('.v-vz [data-k],.v-vz [data-l],.v-vz [data-m]')];
    if (vz.length) {
      const tm = w => { const p = cText.indexOf(clean(w)); return p < 0 ? 0 : at(p); };
      vz.forEach(el => el.classList.toggle('vk-wait', !!(el.dataset.k || el.dataset.m)));
      state = { mode: 'vz', vz: vz.map(el => ({ el, l: el.dataset.l, t: tm(el.dataset.k || el.dataset.l || el.dataset.m) })) };
      return;
    }

    // A. 多音字 / 形近字 / 会写字卡片："""),
("    if (state.mode === 'cards') {\n      let cur","""    if (state.mode === 'vz') {
      let cur = -1; state.vz.forEach((o, i) => { if (o.l && ms >= o.t && (cur < 0 || o.t >= state.vz[cur].t)) cur = i; });
      state.vz.forEach((o, i) => { if (o.l) o.el.classList.toggle('vl-on', i === cur); else o.el.classList.toggle('vk-wait', ms < o.t); });
      return;
    }
    if (state.mode === 'cards') {
      let cur"""),
("    state.segs?.forEach(el => el.classList.remove('rd-on'));","    state.vz?.forEach(o => o.el.classList.remove('vl-on', 'vk-wait'));\n    state.segs?.forEach(el => el.classList.remove('rd-on'));"),
('<script id="yw-follow-js">',CSS+'<script id="yw-follow-js">'),
]
out=[]
for f in sys.argv[1:]:
    m=os.stat(f).st_mtime_ns; s=open(f,encoding='utf8',newline='').read()
    for a,b in E:
        n=s.count(a); assert n==1,(f,n,a[:70]); s=s.replace(a,b)
    out.append((f,m,s))
for f,m,s in out:
    assert os.stat(f).st_mtime_ns==m,f
    t=f+'.tmp-py'; open(t,'w',encoding='utf8',newline='').write(s); os.chmod(t,os.stat(f).st_mode&0o777); os.replace(t,f); print('ok',f)
