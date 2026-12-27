import json,re
W='/private/tmp/claude-501/s/495893865914/scratchpad/'
B='/Users/yulan/测试/三下预习/新界面预览/'
T=json.load(open(W+'yz_t.json'))
CL=re.compile(r'''[\s“”"'‘’（）()《》、，。！？；：—…·→]''')
KEY=lambda t,n=0:t
def seqs():
    """每一页：讲到哪句话，亮第几张卡（-1 都不亮，[行, 词] 亮行里的词）"""
    D=[
    ('在正式看课文之前',[('伶俐',0),('翼尖',1),('荡漾',2),('纤细',3),('飞倦',4),('几痕',5)]),
    ('特别要注意这三个',[('第一个',0),('第二个',1),('第三个',2),('把字音',-1)]),
    ('这一句里有两个',[('“凑”',0),('“泼”',1)]),
    ('“沾”碰的是水',[('“沾”',0),('粘贴的',1),('车站的',2),('想想',-1)]),
    ('“偶尔”就是',[('“偶尔”',0),('写的时候',1)]),
    ('这里有个多音字。闲散',[('闲散',0),('散步',1),('意思是松',0)]),
    ('还有一个多音字。立在',[('立在',0),('细细的',1)]),
    ('写“闲”字',[('写“闲”',0),('门里面换成',1)]),
    ('课后还有一个',[('第一组',[0,-1]),('乌黑',[0,0]),('轻快有力',[0,1]),('剪刀似',[0,2]),('伶俐可爱',[0,3]),('第二组',[1,-1]),('光彩夺目',[1,0]),('旷亮',[1,1]),('波光',[1,2]),('烂漫',[1,3]),('规律',[2,-1]),('前面写',[2,0]),('中间一个',[2,1]),('后面写',[2,2]),('记住这个',-1)]),
    ('作者对燕子是什么',[('第一段',0),('第二段',1),('最后还说',2),('都是夸奖',-1)]),
    ('遇到“作者表达',[('第一步',0),('第二步',1),('第三步',2)]),
    ('我们来把整课',[('第一，',0),('第二，',1),('第三，',2),('第四，',3),('第五，',4),('合上课本',-1)]),
    ('要说类似的',[]),
    ('第一个，剪刀',[('第一个',0),('露珠',1)]),
    ('后面三个，',[('小狗',0),('气球',1),('“无比”',2)]),
    ('写完要检查',[('前面和后面',0),('香甜无比的西瓜',1),('香甜无比的天空',2),('你写的',0)]),
    ('怎么找呢',[('有比喻',0),('颜色多',1),('还有动作',2)]),
    ('抄写的时候',[('一个字都',1),('再在旁边',2),('快看看',-1)]),
    ]
    O={}
    for head,L in D:
        ks=[t for t in T if t.startswith(head)]; assert len(ks)==1,(head,ks); t=ks[0]; o=[];p=0
        for w,i in L:
            p=t.index(w,p); o.append([max(0,round(T[t][p])-120),i]); p+=1
        O[t]=o
    return O
def data():
    S=seqs(); o={}
    for t,ms in T.items():
        o[t]={'t':[round(m/10) for c,m in zip(t,ms) if not CL.match(c)]}
        if t in S: o[t]['i']=S[t]
    return json.dumps(o,ensure_ascii=False,separators=(',',':'))
BIRD=('<g id="B"><path d="M-4 3L-19 -2L-16 6Z" fill="#7a5236"/><ellipse cx="6" cy="2" rx="15" ry="12.5" fill="#a9764c"/><ellipse cx="9" cy="6" rx="10" ry="8" fill="#f4e3c8"/><circle cx="16" cy="-9" r="9.5" fill="#a9764c"/><path d="M24.500 -10L33 -7L24.500 -4.500Z" fill="#e8973a"/><circle cx="19" cy="-11" r="1.900" fill="#1d1b19"/><path d="M-6 0Q4 -7 11 3Q2 11 -6 0Z" fill="#7a5236"/><path d="M4 14v6M10 14v6" stroke="#7a5236" stroke-width="2"/></g>').replace('00"','"')
def bird(x,y,k=1,f=1): return f'<g transform="translate({x} {y}) scale({k*f} {k})">{BIRD[10:-4]}</g>'
JI=('<rect width="360" height="300" rx="16" fill="#eef6f2"/><path d="M0 262Q90 244 180 258T360 254V300H0Z" fill="#cfe5bd"/>'
 '<path d="M166 276Q176 214 170 150L190 150Q188 214 202 276Z" fill="#94694a"/>'
 '<g fill="#a9d190"><circle cx="112" cy="104" r="52"/><circle cx="250" cy="100" r="54"/><circle cx="182" cy="66" r="58"/></g><g fill="#8fc177"><circle cx="146" cy="120" r="38"/><circle cx="214" cy="122" r="38"/><circle cx="182" cy="92" r="40"/></g>'
 '<path d="M180 190Q120 178 46 176M182 176Q250 166 318 160" fill="none" stroke="#94694a" stroke-width="9" stroke-linecap="round"/>'
 '<g fill="#8fc177"><ellipse cx="50" cy="168" rx="13" ry="7" transform="rotate(-24 50 168)"/><ellipse cx="316" cy="150" rx="13" ry="7" transform="rotate(24 316 150)"/></g>'
 +bird(98,156,1.25)+bird(284,142,1.25,-1)+bird(228,148,1.05))
def patch(s):
    def r(a,b,n=1):
        nonlocal s; assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
    # 1 融在上，鸳鸯在下
    r('"side": ["鸳鸯：都读第一声", "融：翘舌音"]','"side": ["融：翘舌音", "鸳鸯：都读第一声"]')
    r('"cue": [[3160, ["3:鸳鸯", "s0"]], [8590, ["2:融", "s1"]]]','"cue": [[3160, ["3:鸳鸯", "s1"]], [8590, ["2:融", "s0"]]]')
    # 2 七言停顿注释去掉（《惠崇春江晚景》《三衢道中》各一处），斜线留着
    r('"cut": 4, "side": ["七言诗：前面四个字停一下"]','"cut": 4',2)
    r('"cue": [[760, ["s0"]], [3450, ','"cue": [[3450, '); r('"cue": [[1040, ["s0"]], [4900, ','"cue": [[4900, ')
    # 3 名词下划线只画最后那个名词
    r("t.match(/^([^，。！？]{1,8}?的)([^，。！？]{1,6})$/)","t.match(/^([^，。！？]{0,12}的)([^，。！？的]{1,6})$/)")
    # 4 集：鸟停在树上
    r("{ t: 'cards', h: '会写字', items: [['集'","{ t: 'cards', h: '会写字', pic: 'ji', items: [['集'")
    r('<div class="v-cards">${v.items.map(([a, b, c]) =>','<div class="v-cards${v.pic ? \' wp\' : \'\'}">${v.pic ? `<div class="cd-pic">${ypic(v.pic)}</div>` : \'\'}${v.items.map(([a, b, c]) =>')
    # 5 电线图：大图在上，解释在下面排成一行
    r("pic: 'wire_wide', m: ['几痕细线', '几个小黑点#r'], side:","pic: 'wire_wide', wd: 1, m: ['几痕细线', '几个小黑点#r'], side:")
    r("(side || nt) && !(nt && !side) ? ' two' : ''}\">","(side || nt) && !(nt && !side) ? v.wd ? ' wd' : ' two' : ''}\">")
    # 6 名词加粗、规律一行
    r("""<div class="rd-rule">前面写颜色 / 样子 / 感觉　+　<b class="de-hl">的</b>　+　<u class="noun-u">后面写东西</u></div>""","""<div class="rd-rule"><span class="rd-item">前面写颜色 / 样子 / 感觉</span><i>+</i><span class="rd-item"><b class="de-hl">的</b></span><i>+</i><span class="rd-item"><u class="noun-u">后面写东西</u></span></div>""")
    # 7 亮的时间按录音对
    r("    const totalLen = Math.max(1, cText.length);\n","    const totalLen = Math.max(1, cText.length);\n    // 有录音时间表的句子按录音对，没有的照旧按字数估\n    const R = totalMs ? window.YUXI_RDT?.[text] : null, at = p => R ? p >= R.t.length ? est : R.t[p] * 10 : (p / totalLen) * est;\n")
    r("o.t = (o.rawPos / totalLen) * est;","o.t = at(o.rawPos);")
    r("t: (pos / totalLen) * est }",'t: at(pos) }',3)
    r("[(m.start / totalLen) * est, (m.end / totalLen) * est]","[at(m.start), at(m.end)]")
    for m in("mode: 'cards', cds","mode: 'sum', sums","mode: 'list', lis"): r("state = { "+m+", activeIdx: -1 };","state = { "+m+", seq: R?.i, activeIdx: -1 };")
    r("""  function pos(ms) {
    if (!state) return;
    if (state.mode === 'cards') {""","""  function pos(ms) {
    if (!state) return;
    if (state.seq) {
      let k = -1; state.seq.forEach((x, i) => { if (ms >= x[0]) k = i; });
      if (k === state.activeIdx) return; state.activeIdx = k;
      const [cur, w] = k < 0 ? [-1] : [].concat(state.seq[k][1]);
      state.cds?.forEach((o, i) => { o.el.classList.toggle('cd-on', i === cur); o.el.classList.toggle('cd-dim', cur >= 0 && i !== cur); });
      state.sums?.forEach((o, i) => o.el.classList.toggle('sum-on', i === cur));
      state.lis?.forEach((o, i) => { o.el.classList.toggle('li-on', i === cur); o.el.querySelectorAll('.rd-item').forEach((e, j) => e.classList.toggle('it-on', i === cur && j === w)); });
      return;
    }
    if (state.mode === 'cards') {""")
    r("state.lis?.forEach(o => { o.el.classList.remove('li-on'); });","state.lis?.forEach(o => { o.el.classList.remove('li-on'); o.el.querySelectorAll('.it-on').forEach(e => e.classList.remove('it-on')); });")
    css='''<style id="yw-v6-css">
/* 读一读记一记：名词加粗，不画线；讲到哪个词亮哪个词 */
.v-list.yuxi-read u.noun-u{border-bottom:0;padding-bottom:0;font-weight:900}
.v-list.yuxi-read .rd-rule{display:flex;align-items:center;justify-content:center;gap:.5em;white-space:nowrap}.v-list.yuxi-read .rd-rule i{font-style:normal}
.v-list.yuxi-read .rd-item{justify-self:start;border-radius:.3em;padding:0 .18em;transition:background-color .3s}.v-list.yuxi-read .rd-item.it-on{background:#ffd84d}
.v-list.yuxi-read .rd-rule>*{flex:none}
@media(max-width:600px){.v-list.yuxi-read .rd-rule{font-size:10px;gap:.15em}.v-list.yuxi-read .rd-rule .rd-item{padding:0 .05em}}
/* 会写字配图 */
.v-cards.wp{align-items:center;flex-wrap:nowrap}.cd-pic{flex:0 0 27cqw}.cd-pic svg{display:block;width:100%;height:auto}
/* 三张卡排成一行，不掉到框外 */
.v-cards-wrap .v-cards:has(.cd:nth-child(3)):not(:has(.cd:nth-child(4))){flex-wrap:nowrap;gap:1.6cqw}.v-cards-wrap .v-cards:has(.cd:nth-child(3)):not(:has(.cd:nth-child(4))) .cd{padding:1.4cqw 1.6cqw}.v-cards-wrap .v-cards:has(.cd:nth-child(3)):not(:has(.cd:nth-child(4))) .c{font-size:max(11px,2.1cqw)}
/* 宽图放大：图在上，解释在下 */
.tx-b.wd{grid-template:minmax(0,1fr) auto / minmax(0,1fr);gap:1.2cqw}.tx-b.wd .st-side{width:100%;grid-template-columns:auto auto;justify-content:center;gap:1.2cqw}.v-tx .tx-b.wd .st-side li{font-size:clamp(11px,2.25cqw,24px)}.v-tx:has(>.tx-b.wd) .tx-p p{font-size:3.7cqw;line-height:1.45}
@media(max-width:600px){.tx-b.wd .st-side{grid-template-columns:1fr}}
</style>
'''
    k=s.index('<script id="yw-rd-js">') if '<script id="yw-rd-js">' in s else -1; assert k>0
    d='<script id="yw-rdt-js">\nwindow.YUXI_RDT = '+data()+';\n(window.YUXI_YP ||= {}).ji = [360, 300, '+json.dumps(JI,ensure_ascii=False)+', "三只小鸟停在树上"];\n</script>\n'
    return s[:k]+css+d+s[k:]
