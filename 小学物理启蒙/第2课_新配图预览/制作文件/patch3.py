# 接在 patch2.py 后面跑：实验三大温度计；实验、小测、知识卡全屏放大
p='src/lab.js'; s=open(p,encoding='utf-8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:100]); s=s.replace(a,b)
r("const DESK = [[175, 428], [430, 428]], SLOT = [[832, 430], [1042, 430]]","const DESK = [[445, 428], [660, 428]], SLOT = [[888, 430], [1084, 430]]")
r("c.p[1] + 10, 104, 145)","c.p[1] + 10, 97, 145)"); r("if (p.x > 690) return S.drag = 'door'","if (p.x > 765) return S.drag = 'door'")
r("c.p[0] > 680","c.p[0] > 770")
r("[c[i].p[0], c[i].p[1] - 160, w, true, ...c[i].p]","[c[i].p[0], c[i].p[1] + 203, w, false, ...c[i].p]")
r("[1212, 130, '点门', true, 1212, 300] : [937, 170, '点门', true, 937, 250]","[1229, 130, '点门', true, 1229, 300] : [986, 170, '点门', true, 986, 250]")
i=s.index("wire = `<path d=\"M178 208C"); j=s.index("            return H.room()",i)
s=s[:i]+"""wire = `<path d="M325 222C${n(325 + (wx - 325) * 0.4)} 212 ${n(wx)} 200 ${n(wx)} ${n(wy - 60)}V${n(wy + 40)}" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><path d="M${n(wx)} ${n(wy + 6)}v36" stroke="#334155" stroke-width="13" stroke-linecap="round"/>`;
            const Y = v => 245 - v * 15, big = `<rect x="32" y="-190" width="292" height="906" rx="30" fill="#fffefb" stroke="#8b5a2b" stroke-width="9"/>` + H.tag(178, -142, '测水温', '#0369a1', '#f0f9ff', 38) +
              `<rect x="66" y="-102" width="62" height="720" rx="30" fill="#fff" stroke="${H.INK}" stroke-width="5"/><circle cx="97" cy="640" r="42" fill="#ef4444" stroke="${H.INK}" stroke-width="5"/><path d="M80 ${n(Y(w.T))}H114V640H80Z" fill="#ef4444"/><path d="M80 ${n(Y(w.T))}H114" stroke="#7f1d1d" stroke-width="5"/><circle cx="83" cy="626" r="9" fill="#fff" opacity=".6"/>
              <rect x="152" y="-88" width="36" height="666" rx="8" fill="#fef9c3" stroke="${H.INK}" stroke-width="4"/>` + Array.from({ length: 21 }, (_, k) => k * 2 - 20).map(v => `<path d="M154 ${Y(v)}h${v % 10 ? 15 : 32}" stroke="${H.INK}" stroke-width="${v % 10 ? 3.5 : 6}"/>`).join('') + [-20, -10, 0, 10, 20].map(v => H.txt(246, Y(v), String(v).replace('-', '−'), 44, v === 0 ? '#0369a1' : H.INK)).join('') +
              H.tag(233, 654, '1 小格 2℃', '#8b5a2b', '#fffaf0', 21) + '<circle cx="325" cy="222" r="11" fill="#64748b"/>';
            const side = big + H.txt(550, -164, '水的温度', 34, '#0369a1') + H.tag(550, -100, `${Math.round(w.T) + 0}℃`.replace('-', '−'), '#0369a1', '#fffaf0', 56) + H.at(550, 34, H.clock(0, 0, S.hour % 1, ''), 1.4) + H.txt(550, 118, `冰柜里过了 ${Math.floor(S.hour)} 小时`, 30, H.INK) + H.txt(550, 156, '这里 5 秒，算 1 小时', 23, '#6f5f50');
            const frz = S.c.every(c => c.f >= 1), hint = !done() && S.c.every(c => c.in) && S.open !== frz ? S.open ? '点门，关上' : '点门，打开' : '', sign = hint && H.tag(986, 676, hint, '#0369a1', '#fffaf0', 30);
"""+s[j:]
r('<rect x="706" y="-130" width="462" height="760" rx="26"','<rect x="772" y="-130" width="430" height="760" rx="26"')
r('<rect x="728" y="-72" width="418" height="676" rx="14"','<rect x="787" y="-72" width="400" height="676" rx="14"')
r('M730 532H1144','M789 532H1185'); r("H.tag(937, -134","H.tag(986, -134"); r("H.snowCrystal(782 + k * 103","H.snowCrystal(832 + k * 103")
r('M1168 -124L1262 -160V664L1168 624Z','M1202 -124L1268 -160V664L1202 624Z'); r('M1246 200V320','M1254 200V320')
r(" + H.tag(937, 676, '点门，关上', '#0369a1', '#fffaf0', 30)"," + sign"); r(" + H.tag(937, 676, '点门，打开', '#0369a1', '#fffaf0', 30)"," + sign")
r('<rect x="712" y="-76" width="450" height="700"','<rect x="778" y="-76" width="418" height="700"',2)
r('M770 -20L820 -60M770 40L880 -60','M826 -20L876 -60M826 40L936 -60'); r('M734 220V340','M796 220V340')
# 全屏
r("""<button type="button" class="lb-re" data-a="again">重新做</button>""","""<button type="button" class="lb-re" data-a="again">重新做</button><button type="button" class="lb-re lb-fs" data-a="full"></button>""")
r("    const put = (e, h) =>","""    const fb = q('.lb-fs'), canFs = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen, fsL = () => { fb.textContent = isFull() ? '退出全屏' : '全屏'; }; fb.hidden = !canFs; fsL(); const FE = ['fullscreenchange', 'webkitfullscreenchange']; FE.forEach(k => document.addEventListener(k, fsL));
    const put = (e, h) =>""")
r("removeEventListener('keydown', esc1); after?.();","removeEventListener('keydown', esc1); FE.forEach(k => document.removeEventListener(k, fsL)); after?.();")
r("if (e.key === 'Escape') close();","if (e.key === 'Escape' && !isFull()) close();")
r("if (a === 'close') return close();","if (a === 'close') return close(); if (a === 'full') return toggleFull();")
r("  const labCss = document.createElement","""  // 全屏时整块内容跟着屏幕放大，不是只多出空白
  const fsFit = () => { const m = location.hash.match(/^#kx1-l2-(lab|quiz|sum)/), on = !!m && isFull() && innerWidth >= 1000, [w, h] = { lab: [980, 470], quiz: [980, 590], sum: [660, 640] }[m?.[1]] || [980, 590], d = document.body, k = (a, b, c) => Math.max(1, Math.min(c, a, b)).toFixed(3);
    d.classList.toggle('kxfs', on); d.style.setProperty('--kw', w + 'px'); d.style.setProperty('--kz', k((innerWidth - 48) / w, (innerHeight - 100) / h, 2.2)); d.style.setProperty('--lz', on ? k(innerWidth / 1200, innerHeight / 718, 1.7) : 1); };
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(k => document.addEventListener(k, fsFit)); addEventListener('resize', fsFit); addEventListener('hashchange', fsFit); setTimeout(fsFit);
  const labCss = document.createElement""")
r("@media(max-width:860px){.lb{","""body.kxfs .al{display:none!important}body.kxfs main{max-width:none!important;margin:0!important}body.kxfs .act.rl{display:block!important;max-width:none!important}body.kxfs .act.rl>:not(.al){width:var(--kw)!important;max-width:none!important;margin:0 auto!important;zoom:var(--kz)}
body.kxfs .lb{grid-template-columns:minmax(0,1fr) calc(330px*var(--lz))}body.kxfs .lb header>*,body.kxfs .lb aside>*{zoom:var(--lz)}body.kxfs .lb-pk p{font-size:calc(19px*var(--lz))}body.kxfs .lb-pk div button{min-height:calc(48px*var(--lz));font-size:calc(19px*var(--lz))}
@media(max-width:860px){.lb{""")
r(".lb-x{padding:0}",".lb-x{padding:0}.lb-fs[hidden]{display:none}")
open(p,'w',encoding='utf-8').write(s)
