def load(p):
    global s; s=open(p,encoding='utf-8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
load('src/after_v31.py')
r("q='冰变成水，叫什么？'","q='冰变成水，叫什么？要吸热还是放热？'"); r("q='水变成冰，叫什么？'","q='水变成冰，叫什么？要吸热还是放热？'")
r("k='0℃',s='冰和水都在，温度就【停住不动】。'","k='都是 0℃',s='冰和水都在，温度就【停住不动】。'")
r("q='为什么化雪的时候更冷？',k='化雪吸热',s='雪把空气里的热【吸走】了。')]","""q='为什么下雪不太冷，化雪反而更冷？',k='下雪放热，化雪吸热',s='水汽变成雪花，【放出】一点热；雪化成水，【吸走】热。'),
 dict(p='sum',col='#0f766e',q='这节课，记住 5 件事',k='',s='',rows=[
  ['thermo','温度计','热胀冷缩，红线会动','平着看','#15803d'],
  ['melt','熔化','固态 → 液态','吸热','#c2410c'],
  ['freeze','凝固','液态 → 固态','放热','#0369a1'],
  ['zero','冰熔化、水结冰','没化完、没冻完，温度不动','都是 0℃','#0369a1'],
  ['snow','下雪不冷化雪冷','看它放热还是吸热','下雪放热|化雪吸热','#6d28d9']],
  rd='这节课，记住五件事。温度计靠热胀冷缩，眼睛要平着看。熔化，固态变液态，要吸热。凝固，液态变固态，要放热。冰熔化，水结冰，都是零度。下雪放热，没那么冷。化雪吸热，更冷。')]""")
r("c['rd']=sp(c['k']+'。'+c['s'])","c.setdefault('rd',sp(c['k']+'。'+c['s']))")
open('src/after.py','w',encoding='utf-8').write(s)
load('src/quiz_v31.js')
i=s.index("    ping: H =>"); j=s.index("  };\n  const draw =")
s=s[:i]+"""    // o = 点开答案了没有。没点开时，图里不露答案
    ping: (H, o) => o ? H.scaleView('flat') : H.at(640, 360, `<g transform="translate(-640,-360)">${QP.eyes(H)}</g>`, 0.84),
    rong: (H, o) => H.room() + H.puddle(640, 548, 200, '#7dd3fc') + H.iceBlock(630, 440, 190, 176, 9) + (o ? H.heatRun([[330, 240, 520, 380], [330, 500, 500, 460], [950, 240, 770, 380], [950, 500, 780, 460]], 1900, 1.15) : ''),
    ning: (H, o) => H.freezer() + H.iceCup(640, 375, 1.6, 0.5 - 0.5 * Math.cos(H.t / 1900), 0, WA) + (o ? H.heatRun([[530, 380, 330, 220], [530, 450, 300, 430], [750, 380, 950, 220], [750, 450, 980, 430]], 1900, 1.15) : ''),
    zero: (H, o) => { const th = x => H.thermo(x, 530, 0, 250, { noNum: 1 }) + (o ? `<circle cx="${x}" cy="${n(530 - 34 - 200 / 6)}" r="${n(30 + 3 * Math.sin(H.t / 180))}" fill="none" stroke="#0284c7" stroke-width="7"/>` + H.tag(x + 6, 226, '0℃', '#0369a1', '#f0f9ff', 42) : `<rect x="${x - 48}" y="262" width="96" height="222" rx="20" fill="#fffaf0" stroke="${VIO}" stroke-width="6"/>` + H.txt(x, 345, '?', 62, VIO) + H.txt(x, 415, '℃', 46, VIO));
      return two(H, ['冰在化', '#c2410c', '#fff8e8'], ['水在结冰', '#0369a1', '#e6f4fd']) + H.at(330, 585, `<g transform="translate(-330,-585)">${H.beaker(330, 585, 0.35 + 0.25 * Math.sin(H.t / 1500))}</g>`, 0.95) + th(535) +
        [[700, 250], [860, 235], [780, 285]].map(([x, y]) => H.snowCrystal(x, y, 0.5, 0)).join('') + H.iceCup(795, 450, 1.3, 0.5 + 0.25 * Math.sin(H.t / 1500), 0, WA) + th(1015); },
    xue: (H, o) => two(H, ['下雪', '#c2410c', '#dbeafe'], ['化雪', '#0369a1', '#dbeafe']) +
      [0, 1, 2, 3, 4, 5, 6].map(k => H.at(205 + (k * 137) % 380, 215 + (k * 83 + H.t / 26) % 330, H.flake(0, 0, 0.3, 0), 1)).join('') + H.flake(395, 375, 1.5, H.t / 90) + `<circle cx="1050" cy="180" r="34" fill="#fde047" stroke="#f59e0b" stroke-width="6"/>` + H.man(885, 490, 0.35 + 0.15 * Math.sin(H.t / 1500), 0.95) +
      (o ? H.heatRun([[345, 330, 240, 240], [445, 330, 550, 240], [345, 420, 235, 480], [445, 420, 555, 480]], 1900, 0.95) + H.heatRun([[710, 240, 815, 350], [1060, 270, 955, 350], [700, 470, 795, 440], [1070, 470, 975, 440]], 1900, 0.95) + H.tag(395, 565, '放热，没那么冷', '#c2410c', '#fff7ed', 32) + H.tag(885, 565, '吸热，更冷', '#0369a1', '#f0f9ff', 32) : '')
"""+s[j:]
r("  const CP = {","""  const WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
  const two = (H, ...P) => `<rect x="0" y="0" width="1280" height="720" fill="#fffefb"/>` + P.map(([t, c, bg], i) => `<rect x="${172 + i * 490}" y="114" width="446" height="492" rx="28" fill="${bg}" stroke="${c}" stroke-width="6"/>` + H.txt(395 + i * 490, 158, t, 42, c)).join('');
  const IC = { thermo: H => H.at(54, 80, H.thermo(0, 0, 26, 220, { noNum: 1 }), 0.32), melt: H => H.puddle(60, 82, 48, '#7dd3fc') + H.iceBlock(56, 50, 50, 46, 5), freeze: H => H.iceCup(60, 56, 0.5, 1, 0, WA), zero: H => H.tag(60, 50, '0℃', '#0369a1', '#f0f9ff', 38), snow: H => H.man(66, 88, 0.05, 0.42) + H.flake(20, 24, 0.34, 0) };
  const CP = {""")
r("live($('.qz-pic', box), CP[c.p]);","if (!c.rows) live($('.qz-pic', box), H => CP[c.p](H, open));")
r("const show = () => { quiet(); const c = CARDS[i], open = seen.has(i);","const show = () => { quiet(); const c = CARDS[i]; if (c.rows && !seen.has(i)) { seen.add(i); saveStep({ seen: [...seen] }); } const open = seen.has(i);")
r("""<div class="kc-c" style="--k:${c.col}">${picSvg('c' + i)}<div class="kc-t">""","""<div class="kc-c" style="--k:${c.col}">${c.rows ? `<div class="kc-s"><h3>${c.q}</h3>${c.rows.map(([ic, a, b, k, col]) => `<div style="--k:${col}"><svg viewBox="0 0 120 100" aria-hidden="true">${labFx(0, IC[ic])}</svg><p><b>${a}</b>${b}</p>${k.split('|').map(x => `<em>${x}</em>`).join('')}</div>`).join('')}</div>` : picSvg('c' + i) + `<div class="kc-t">""")
r("""看答案</button>`}</div>${open ?""","""看答案</button>`}</div>`}${open ?""")
r("addEventListener('click', () => { i++; show(); }); \n" if 0 else "$('#nx', box)?.addEventListener('click', () => { i++; show(); });","$('#nx', box)?.addEventListener('click', () => { i++; show(); if (CARDS[i].rows && rdOn()) { REC.unlock(); speak(CARDS[i].rd); } });")
# 小测：题目在上，大图在中间，选项在下
r("""<div class="qz"><div class="qz-l">${picSvg(q.ph)}</div><div class="qz-r"><div class="qz-q">""","""<div class="qz"><div class="qz-q">""")
r("""aria-label="再听一遍">${I.spk}</button></div><div class="qz-o">""","""aria-label="再听一遍">${I.spk}</button></div><div class="qz-l">${picSvg(q.ph)}</div><div class="qz-o">""")
r("""<div class="qz-f" aria-live="polite"></div></div></div>`;""","""<div class="qz-f" aria-live="polite"></div></div>`; box.classList.add('qz-on');""")
r("const end = () => {","const end = () => { box.classList.remove('qz-on');")
r(".qz{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px;align-items:start}.qz-q{display:flex;gap:10px;align-items:flex-start;margin-bottom:12px}.qz-q p{margin:0;flex:1;font-size:22px;",
""".qz-on{display:flex;flex-direction:column;height:calc(100vh - 100px);min-height:470px}.qz{flex:1;min-height:0;display:flex;flex-direction:column;gap:12px}.qz-l{flex:1;min-height:0;text-align:center}.qz-l .qz-pic{height:100%;width:auto;max-width:100%;margin:0 auto;box-sizing:border-box}
.qz-q{display:flex;gap:14px;align-items:center;justify-content:center}.qz-q p{margin:0;font-size:25px;""")
r(".qz-o{display:grid;gap:10px}",".qz-o{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.qz-f:empty{display:none}.qz-f{display:flex;gap:12px;align-items:stretch}.qz-f .qz-ex{flex:1;margin:0}.qz-f .lb-go{flex:none;width:170px}")
r("@media(max-width:760px){.qz,.qz-in{grid-template-columns:minmax(0,1fr)}}",""".kc-s{padding:14px 20px 14px;display:grid;gap:7px}.kc-s h3{margin:0 0 2px;text-align:center;font-size:26px;color:var(--k)}.kc-s div{display:flex;align-items:center;gap:14px;background:color-mix(in srgb,var(--k) 7%,#fffefb);border-radius:16px;padding:6px 14px 6px 8px}.kc-s svg{flex:none;width:74px;height:60px}.kc-s p{margin:0;flex:1;font-size:18px;line-height:1.35}.kc-s b{display:block;font-size:22px;color:var(--k)}.kc-s em{flex:none;font-style:normal;font-weight:700;font-size:22px;color:#fff;background:var(--k);border-radius:99px;padding:5px 18px}.kc-c:has(.kc-s) .qz-sp{top:10px;bottom:auto}
body.kxfs .qz-on{height:calc((100vh - 100px)/var(--kz))}
@media(max-width:760px){.qz-in,.qz-o{grid-template-columns:minmax(0,1fr)}.qz-on{height:auto}.qz-l{flex:none}.qz-l .qz-pic{width:100%;height:auto}.qz-f{flex-direction:column}.qz-f .lb-go{width:100%}.kc-s em{font-size:17px;padding:4px 10px}.kc-s svg{width:54px}}""")
open('src/quiz.js','w',encoding='utf-8').write(s)
