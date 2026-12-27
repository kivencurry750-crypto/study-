p='src/lab.js'; s=open('src/lab_v21.js',encoding='utf-8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:100]); s=s.replace(a,b)
# 实验一：没有放大镜，杯子上移放大；杯子、名字、提示、框各占一行
r("CX = [185, 340, 495]","CX = [105, 292, 479]")
r(", LN = [385, 180, 158]",""); r("HOME = [52, 590]","HOME = [292, 230]")
r("near(p, x, BOX, 74, 36)","near(p, x, BOX, 90, 38)")
r("clamp(p.y + S.off[1], 250, 640)","clamp(p.y + S.off[1], 215, 560)")
r("Math.abs(S.pos[0] - x) < 78 && S.pos[1] > 360","Math.abs(S.pos[0] - x) < 93 && S.pos[1] > 320")
r("[CX[i] + 14, 578]","[CX[i] + 10, 486]")
r("[S.pos[0] + (S.cup < 0 ? 22 : 0), S.pos[1] - 262, S.cup < 0 ? '拖我' : '拖到下一杯', true, S.pos[0], S.pos[1] - 60]","S.cup < 0 ? [S.pos[0] - 108, S.pos[1] - 100, '拖我', 'r', S.pos[0], S.pos[1] - 60] : [S.pos[0], S.pos[1] - 262, '拖到下一杯', true, S.pos[0], S.pos[1] - 60]")
r("[CX[S.cup], BOX - 82, '点框选温度', true, CX[S.cup], BOX]","[CX[S.cup], BOX - 79, '点框选温度', true, CX[S.cup], BOX]")
r("{ x: 12, w: 566, y: 692, h:","{ x: 12, w: 566, y: -4, h:")
r("H.glass(CX[i], 640, 142, 190, 0.72,","H.glass(CX[i], 548, 174, 250, 0.72,")
r("H.iceBlock(CX[0] - 38, 512, 38, 32, 6, -8) + H.iceBlock(CX[0] + 42, 514, 32, 28, 6, 10)","H.iceBlock(CX[0] - 46, 382, 46, 40, 7, -8) + H.iceBlock(CX[0] + 54, 384, 38, 34, 7, 10)")
r("H.steam(CX[2] + 40, 426)","H.steam(CX[2] + 48, 280)")
r("H.tag(CX[i], 668, names[i], ['#0369a1', '#0f766e', '#c2410c'][i], '#fffaf0', 24)","H.tag(CX[i], 583, names[i], ['#0369a1', '#0f766e', '#c2410c'][i], '#fffaf0', 27)")
r('x="${n(CX[i] - 69 + dx)}" y="${BOX - 32}" width="138"','x="${n(CX[i] - 84 + dx)}" y="${BOX - 32}" width="168"')
i=s.index("            const [lx, ly, R] = LN"); j=s.index("            const slot = i =>")
s=s[:i]+"""            // 连错两次：在大温度计的刻度上，从最近的大数字开始一格一格数
            const base = Math.round(S.T / 10) * 10, dir = Math.sign(S.T - base), hop = S.ct < 0 || !ok ? -1 : Math.min(Math.abs(S.T - base) / 2, Math.floor(S.ct / 1.1)), hv = base + dir * 2 * hop;
            const count = hop < 0 ? '' : `<circle cx="${SX + 54}" cy="${n(Y(base))}" r="31" fill="none" stroke="#f59e0b" stroke-width="6"/>` + Array.from({ length: hop }, (_, i) => base + dir * 2 * (i + 1)).map(v => `<path d="M${SX - 14} ${n(Y(v))}h30" stroke="#ea580c" stroke-width="7"/>`).join('') + (hop ? H.tag(SX + 128, Y(hv), hv + '℃', '#c2410c', '#fff7ed', 24) : '');
            const unit = `<path d="M${SX + 24} ${Y(-6)}h13V${Y(-8)}h-13M${SX + 37} ${Y(-7)}H${SX + 96}" fill="none" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + H.tag(SX + 190, Y(-7), '1 小格 2℃', '#8b5a2b', '#fffaf0', 27);
"""+s[j:]
r("return H.room(590) + lens + [0","return H.room() + '<rect x=\"-400\" y=\"-900\" width=\"2400\" height=\"1400\" fill=\"#fff8e8\"/>' + [0")
r("+ H.eye(EX, S.eye, ok ?","+ unit + count + H.eye(EX, S.eye, ok ?")
# 实验二、三：标签挪到旁边，不压器材
r("k[0] === 't' ? [x + 22, y - 178, '拖进杯子', true, x, y - 90] : [x, y - 96, '拖进杯子', true, x, y]","k[0] === 't' ? [x - 122, y - 90, '拖进杯子', 'r', x, y - 90] : [x - 196, y, '拖进杯子', 'r', x, y]")
r("c[i].p[1] - 165, w, true","c[i].p[1] - 160, w, true"); r("[1200, 200, '点门'","[1212, 130, '点门'")
r("S.eye + (S.eye > 200 ? -78 : 78)","S.eye + (S.eye > 200 ? -98 : 98)")
r("svg.onpointermove = e => { const p = at(e);","svg.onpointermove = e => { if ((sx || sy) && Math.hypot(e.clientX - gx, e.clientY - gy) > 8) sx = sy = 0; const p = at(e);")   # 拖标签时，东西跳到手指下面，放哪算哪
r("let sx = 0, sy = 0;","let sx = 0, sy = 0, gx = 0, gy = 0;"); r("sx = sy = 0; if (c &&","sx = sy = 0; gx = e.clientX; gy = e.clientY; if (c &&")
# 外壳：标签可以朝右指；选温度的面板从上往下放
r("""b = c && Math.sin(t / 190) * 7;""","""b = c && Math.sin(t / 190) * 7, side = c && c[3] === 'r', hw = c && c[2].length * 13 + 16;""")
r("""translate(${n(c[0])},${n(c[1] + b)})" pointer-events="none"><path d="M-16 ${c[3] === false ? -20 : 20}h32l-16 ${c[3] === false ? -20 : 20}z\"""","""translate(${n(c[0] + (side ? b : 0))},${n(c[1] + (side ? 0 : b))})" pointer-events="none"><path d="${side ? `M${hw} -15v30l19 -15z` : `M-16 ${c[3] === false ? -20 : 20}h32l-16 ${c[3] === false ? -20 : 20}z`}\"""")
r("bottom:${n(b.bottom - pk.y * m.d - m.f)}px","top:${n(Math.max(4, pk.y * m.d + m.f - b.top))}px")
r("bottom:8px!important;width","top:auto!important;bottom:8px;width")
open(p,'w',encoding='utf-8').write(s)
p='src/after.py'; s=open('src/after_v21.py',encoding='utf-8').read()
r("眼睛放平了。看放大镜，再点杯子下面的框，选温度。","眼睛放平了。看看红线顶在几度，再点框选温度。")
r("读大了。再看看放大镜。","读大了。再看看刻度。"); r("读小了。再看看放大镜。","读小了。再看看刻度。")
r("看放大镜，我们从大数字开始","我们从大数字开始")
open(p,'w',encoding='utf-8').write(s)
