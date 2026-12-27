def load(p):
    global s; s=open(p,encoding='utf-8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
load('src/lab_v31.js')
# 实验一：大温度计收窄，杯子放宽
r("CX = [105, 292, 479]","CX = [112, 316, 520]"); r("X0 = 670, SX = 760, EX = 985","X0 = 700, SX = 776, EX = 1000"); r("HOME = [292, 230]","HOME = [316, 230]")
r("clamp(p.x + S.off[0], 40, 560)","clamp(p.x + S.off[0], 40, 600)"); r("Math.abs(S.pos[0] - x) < 93","Math.abs(S.pos[0] - x) < 102")
r("{ x: 12, w: 566,","{ x: 12, w: 612,"); r("H.glass(CX[i], 548, 174, 250","H.glass(CX[i], 548, 186, 250")
r('<rect x="592" y="10" width="476"','<rect x="640" y="10" width="428"')
r("H.iceBlock(CX[0] + 54, 384","H.iceBlock(CX[0] + 44, 384")
# 实验二：虚线从红线顶连到刻度
r("cy=\"${yb - 8}\" r=\"6\" fill=\"#fff\" opacity=\".6\"/>` : '') + a.join('');","cy=\"${yb - 8}\" r=\"6\" fill=\"#fff\" opacity=\".6\"/>` : '') + a.join('') + `<path d=\"M${x - 9} ${n(Y(T))}H${x + 53}\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-dasharray=\"7 5\"/>`;")
# 实验三
r("const DESK = [[445, 428], [660, 428]]","const DESK = [[455, 428], [668, 428]]")
i=s.index("wire = `<path d=\"M325 222C"); j=s.index("            const side = big +",i)
s=s[:i]+"""wire = `<path d="M252 -150H338Q374 -150 374 -112V140C374 230 ${n(wx)} 190 ${n(wx)} ${n(wy - 60)}V${n(wy + 40)}" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><path d="M${n(wx)} ${n(wy + 6)}v36" stroke="#334155" stroke-width="13" stroke-linecap="round"/>`;
            // 虚线从红线顶连到刻度，数字那里断开不挡字，度数写在框外面，跟着红线走
            const Y = v => 245 - v * 15, y = n(Y(w.T)), big = `<rect x="32" y="-190" width="214" height="906" rx="28" fill="#fffefb" stroke="#8b5a2b" stroke-width="9"/>` + H.tag(139, -144, '测水温', '#0369a1', '#f0f9ff', 36) +
              `<rect x="50" y="-102" width="52" height="720" rx="26" fill="#fff" stroke="${H.INK}" stroke-width="5"/><circle cx="76" cy="646" r="34" fill="#ef4444" stroke="${H.INK}" stroke-width="5"/><path d="M61 ${y}H91V646H61Z" fill="#ef4444"/><path d="M61 ${y}H91" stroke="#7f1d1d" stroke-width="5"/><circle cx="65" cy="635" r="8" fill="#fff" opacity=".6"/>
              <rect x="116" y="-88" width="34" height="666" rx="8" fill="#fef9c3" stroke="${H.INK}" stroke-width="4"/>` + Array.from({ length: 21 }, (_, k) => k * 2 - 20).map(v => `<path d="M118 ${Y(v)}h${v % 10 ? 14 : 30}" stroke="${H.INK}" stroke-width="${v % 10 ? 3.5 : 6}"/>`).join('') + [-20, -10, 0, 10, 20].map(v => H.txt(197, Y(v), String(v).replace('-', '−'), 38, v === 0 ? '#0369a1' : H.INK)).join('') +
              H.txt(180, 632, '1 小格', 25, '#8b5a2b') + H.txt(180, 664, '2℃', 27, '#8b5a2b') + '<circle cx="248" cy="-150" r="10" fill="#64748b"/>' +
              `<path d="M61 ${y}H152" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 6"/><path d="M246 ${y}l16 -11v22z" fill="#b91c1c"/>` + H.tag(w.T < -9.5 ? 316 : 304, +y, `${Math.round(w.T) + 0}℃`.replace('-', '−'), '#b91c1c', '#fff7ed', w.T < -9.5 ? 21 : 26);
"""+s[j:]
r("'c_in2' : 'c_in1'","'c_only' : 'c_in1', ...(S.c.every(x => x.in) ? ['c_sugar', 'c_in2'] : [])")
r("say(k, more) { const s = T(k) + (more ? T(more) : ''), p = q('.lb-say p'); talk(...more ? [k, more] : [k]);","say(k, ...more) { const s = [k, ...more].map(T).join(''), p = q('.lb-say p'); talk(k, ...more);")
i=s.index("          panel: () => '',",s.index("cold: { name"))
s=s[:i]+"          panel: () => !S.open && S.c.every(c => c.in) && S.c.some(c => c.f < 1) ? '<p class=\"lb-nt\"><b>为什么只量水？</b>冰淇淋水里有糖和奶，结冰的温度和水不一样。</p>' : '',"+s[i+len("          panel: () => '',"):]
r(".lb-go{width:100%",".lb-nt{margin:0;padding:10px 12px;border-radius:14px;background:#fff7e6;border-left:6px solid #f59e0b}.lb-nt b{display:block}\n.lb-go{width:100%")
r("H.txt(SX + 54, Y(v), String(v)","H.txt(SX + (v < 0 ? 60 : 54), Y(v), String(v)")
r("@media(max-width:860px){.lb{","@media(max-width:560px){.lb header{gap:6px;font-size:17px}.lb header b{white-space:nowrap;overflow:hidden}.lb header .lb-fs{display:none}.lb-re{padding:0 12px}}\n@media(max-width:860px){.lb{")
open('src/lab.js','w',encoding='utf-8').write(s)
load('src/after.py')
r("c_in2='都放好了。点一点门，关上。'","c_only='都放好了。我们只量水的温度，看它结冰时停在几度。', c_sugar='冰淇淋水里有糖和奶，结冰的温度和水不一样，我们只看它冻硬了还流不流。', c_in2='现在点一点门，关上。'")
open('src/after.py','w',encoding='utf-8').write(s)
load('src/quiz.js')
r("body.kxfs .qz-on{height:calc((100vh - 100px)/var(--kz))}","body.kxfs .qz-on{height:calc((100vh - 108px)/var(--kz))}")
r(".kc-s svg{width:54px}",".kc-s svg{width:54px}.kc-s div{flex-wrap:wrap}.kc-s p{min-width:130px}.kc-s h3{font-size:21px;padding-right:44px}")
open('src/quiz.js','w',encoding='utf-8').write(s)
