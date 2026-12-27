import re
m=open('old/mkart2.py',encoding='utf8').read()
def line(prefix,new,to=None):
    global m
    i=m.index('\n'+prefix)+1; e=m.index('\n',i)
    if to: e=m.index('\n',m.index('\n'+to,i)+1)
    m=m[:i]+new+m[e:]
def R(a,b,n=1):
    global m
    assert m.count(a)==n,(m.count(a),a); m=m.replace(a,b)
R("// 打卡场景第二版：平涂大色块，每屏两三种主色，全部自己画","// 打卡场景第三版：背景浅而干净，前面的东西颜色饱满、同色深描边、脚下有清楚的影子（kevin 2026-12-24 选的“调实的颜色”）")
line("  const svg = ",r"""  // 所有画面共用的渐变。首字母 l 是上下渐变，r 是左上受光的球面
  const lg = (k, a, h = 0) => `<linearGradient id="d-${k}" x1="0" y1="0" x2="${h}" y2="${1 - h}">${a.map((c, i) => `<stop offset="${i / (a.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (k, a, x = .36, y = .26, r = .82) => `<radialGradient id="d-${k}" cx="${x}" cy="${y}" r="${r}">${a.map((c, i) => `<stop offset="${[0, .55, 1][i]}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const ug = (k, a) => `<radialGradient id="d-${k}" gradientUnits="userSpaceOnUse" cx="-30" cy="-50" r="135">${a.map((c, i) => `<stop offset="${[0, .5, 1][i]}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const sg = (k, c) => `<radialGradient id="d-${k}"><stop offset="0" stop-color="${c}" stop-opacity=".62"/><stop offset=".68" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const DF = `<defs>${lg('sky', ['#a6e0fd', '#c4ecfe', '#def5ff'])}${lg('h1', ['#d0f2a9', '#bae98f'])}${lg('h2', ['#bdec92', '#a0de74'])}${lg('h3', ['#a9e57f', '#86d25e'])}${lg('wa', ['#83d5f6', '#54bcec'])}${lg('wd', ['#fac778', '#e9a552', '#c67f33'], 1)}${rg('wt', ['#ffe3a6', '#ffdb95', '#ffcd7c'])}${rg('ns', ['#f5c27a', '#d9914a', '#b06a2c'], .34, 0, 1)}${rg('st', ['#ffe98a', '#ffc928', '#f09a0c'])}${rg('sn', ['#fffef0', '#fff0a8', '#ffd95c'])}${ug('cl', ['#fff', '#fff', '#cfe9f8'])}${ug('bu', ['#a5e57c', '#74cd5e', '#4fb04d'])}${ug('bl', ['#cdf2ad', '#b2e592', '#97d67d'])}${rg('co', ['#ffc9b6', '#ff9f88', '#ef7763'])}${rg('bb', ['#b9e8ff', '#74c8fa', '#3f9fe6'])}${rg('yy', ['#fff1a6', '#ffd64d', '#f5ac22'])}${rg('pk', ['#ffcbd9', '#ff9db8', '#ef6f95'])}${sg('sg', '#2a6f2c')}${sg('sw', '#7a4310')}${sg('sb', '#0f5c90')}</defs>`;
  const svg = (c, b) => `<svg class="${c}" viewBox="0 0 1200 718" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DF}${b}</svg>`;
  const sh = (x, y, rx, ry, k = 'sg') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#d-${k})"/>`;
  const gl = (x, y, rx, ry, a = -28, o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="#fff" opacity="${o}"/>`;
  const puff = (x, y, s, cs, k, e, o) => `<g transform="translate(${x} ${y}) scale(${s})">${cs.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2] + 2.6}" fill="${e}"/>`).join('')}${cs.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="url(#d-${k})"/>`).join('')}${cs.map(q => gl(q[0] - q[2] * .35, q[1] - q[2] * .52, q[2] * .3, q[2] * .15, -28, o)).join('')}</g>`;
  const BU = [[-58, -24, 36], [58, -22, 34], [0, -48, 48], [-22, -14, 36], [26, -12, 34]];
  const bush = (x, y, s) => sh(x, y + 18 * s, 100 * s, 15 * s) + puff(x, y, s, BU, 'bu', '#3f9a45', .45);
  // 山坡：上沿一条清楚的亮边，不起雾
  const hill = (d, k) => `<path d="${d}V740H0Z" fill="url(#d-${k})"/><path d="${d}" transform="translate(0 8)" fill="none" stroke="#fff" stroke-width="9" opacity=".34"/><path d="${d}" fill="none" stroke="#6dba4e" stroke-width="3"/>`;
  const SKY = '<path d="M0 0H1200V740H0Z" fill="url(#d-sky)"/>';
  const sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.35}" fill="#fff3b0" opacity=".45"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#d-sn)" stroke="#f3bd42" stroke-width="3"/>${gl(x - r * .35, y - r * .45, r * .3, r * .16)}`;""")
line("  const cloud = ","  const cloud = (x, y, k) => puff(x, y, k, [[-72, 4, 28], [70, 6, 26], [-30, -16, 40], [28, -8, 34], [0, 10, 30]], 'cl', '#9fcfe9', 0);")
line("  const tree = ","  // 远处的树：浅一档，不抢前面的东西\n  const tree = (x, y, k) => `<g transform=\"translate(${x} ${y}) scale(${k})\"><path d=\"M-10 4V-60H10V4Z\" fill=\"#d9a566\" stroke=\"#b27c3d\" stroke-width=\"3\"/>${puff(0, -72, 1, BU, 'bl', '#7cc263', .4)}</g>`;")
line("  const tuft = ","")
line("  const daisy = ","  const daisy = (x, y, k) => `${sh(x, y + 17 * k, 18 * k, 5 * k)}<g transform=\"translate(${x} ${y}) scale(${k})\">${N(6, i => `<ellipse cy=\"-13\" rx=\"8\" ry=\"11\" fill=\"#fff\" stroke=\"#c9d9b8\" stroke-width=\"1.600\" transform=\"rotate(${i * 60})\"/>`)}<circle r=\"8\" fill=\"url(#d-st)\" stroke=\"#c67608\" stroke-width=\"1.600\"/></g>`;")
line("  const day = ",r"""  const day = svg('sky', `${SKY}<g class="cl1">${cloud(150, 318, .8)}</g><g class="cl2">${cloud(1050, 326, .75)}</g>${tree(300, 424, .62)}${tree(905, 420, .6)}${hill('M0 400Q300 366 620 394T1200 384', 'h3')}${bush(30, 402, .8)}${bush(700, 406, .6)}${bush(1170, 400, .85)}<path d="M0 432H1200V740H0Z" fill="url(#d-wa)"/><path d="M0 432H1200" stroke="#eefaff" stroke-width="7"/><path d="M0 438H1200" stroke="#2f93c6" stroke-width="3" opacity=".6"/><g stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M90 500H176M520 482H586M860 512H950M1080 474H1136M420 560H470"/></g>`);""")
line("  const stump = ",r"""  const stump = `<svg viewBox="0 0 240 200" aria-hidden="true"><ellipse cx="120" cy="170" rx="136" ry="22" fill="#0f6aa3" opacity=".42"/><ellipse cx="120" cy="164" rx="128" ry="20" fill="none" stroke="#eefaff" stroke-width="4"/><path d="M20 40Q22 104 8 150Q40 176 120 176T232 150Q218 104 220 40Z" fill="url(#d-wd)" stroke="#8f5216" stroke-width="4"/><path d="M20 40Q120 96 220 40V70Q120 110 21 70Z" fill="#8f5216" opacity=".34"/><g fill="none" stroke="#8f5216" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M60 100V138M108 114V154M174 100V134"/></g><path d="M42 92Q42 122 35 144" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".45"/><ellipse cx="120" cy="40" rx="101" ry="31" fill="url(#d-wt)" stroke="#8f5216" stroke-width="4"/><g fill="none" stroke="#dc9c4c" stroke-width="3"><ellipse cx="118" cy="40" rx="66" ry="19"/><ellipse cx="117" cy="40" rx="33" ry="9"/></g>${gl(74, 24, 24, 5, -8, .8)}</svg>`;""")
line("  const flag = ",r"""  const flag = `<svg class="flg" viewBox="0 0 110 170" aria-hidden="true"><path d="M16 166V8" stroke="#8f5216" stroke-width="12" stroke-linecap="round"/><path d="M16 164V10" stroke="#e9a552" stroke-width="6" stroke-linecap="round"/><path d="M20 16Q48 2 66 18T104 22L92 46L104 70Q80 80 62 68T20 72Z" fill="url(#d-co)" stroke="#c5564a" stroke-width="4" stroke-linejoin="round"/><path d="M58 28l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#fff3b0"/></svg>`;""")
line("  // 摩天轮：白天","  // 摩天轮：珊瑚红、黄、蓝三种车厢\n  const CC = [['co', '#c5564a'], ['yy', '#c97f12'], ['bb', '#2675b8']];",to="  const CC = ")
line("  const cab = ",r"""  const cab = j => { const [a, b] = CC[j %% 3]; return `<svg viewBox="0 0 140 150" aria-hidden="true"><path d="M70 0V20" stroke="#47718f" stroke-width="9"/><circle cx="70" cy="6" r="8" fill="#fff" stroke="#47718f" stroke-width="4"/><ellipse class="glw" cx="70" cy="84" rx="78" ry="74" fill="#ffe96b"/><path d="M18 50H122V110H18Z" fill="#fffaf0"/><g class="who"><g transform="translate(70 82) scale(.62)">${face(j %% 6)}</g></g><path d="M16 50V110M124 50V110" stroke="${b}" stroke-width="8"/><path d="M6 58Q8 16 70 14Q132 16 134 58Q134 62 128 62H12Q6 62 6 58Z" fill="url(#d-${a})" stroke="${b}" stroke-width="4"/><path d="M8 104H132V116Q130 146 92 146H48Q10 146 8 116Z" fill="url(#d-${a})" stroke="${b}" stroke-width="4"/><path d="M14 112H126" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>${gl(42, 32, 17, 6, -20)}</svg>`; };""")
line("  const rim = ",r"""  const rim = m => { const sp = (c, w) => N(m * 2, i => { const [x, y] = P(262, 90 - i * 180 / m); return `<path d="M300 300L${x} ${y}" stroke="${c}" stroke-width="${(i %% 2 ? 5 : 10) + w}"/>`; }), ci = (r, c, w) => `<circle cx="300" cy="300" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`; return `<svg class="rim" viewBox="0 0 600 600" aria-hidden="true">${sp('#6fa9cb', 5)}${ci(222, '#6fa9cb', 14)}${sp('#fff', 0)}${ci(222, '#fff', 9)}${ci(272, '#c5564a', 30)}${ci(272, '#ff9f88', 22)}${ci(278, '#ffd0c2', 5)}${N(m * 4, i => { const [x, y] = P(271, (i + .5) * 90 / m); return `<circle cx="${x}" cy="${y}" r="7" fill="#fff3b0" stroke="#c97f12" stroke-width="2"/>`; })}</svg>`; };""")
line("  const legs = ",r"""  const legs = `<svg class="legs" viewBox="0 0 600 700" aria-hidden="true">${sh(300, 674, 290, 24)}<g stroke="#2675b8" stroke-width="4" stroke-linejoin="round" fill="#7cc4ee"><path d="M176 558H424V574H176Z"/><path d="M286 300L122 672H158L306 316ZM314 300L478 672H442L294 316Z"/></g></svg>`;""")
line("  const hub = ",r"""  const hub = `<svg class="hub" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53" fill="url(#d-co)" stroke="#c5564a" stroke-width="5"/><path d="M60 26l10 21 23 3-17 16 4.500 23L60 77.500 39.500 89 44 66 27 50l23-3z" fill="#fff3b0" stroke="#c97f12" stroke-width="3" stroke-linejoin="round"/>${gl(38, 28, 14, 6)}</svg>`;""")
line("  const dusk = ",r"""  const dusk = svg('sky', `${SKY}<g class="cl1">${cloud(660, 96, .7)}</g><g class="cl2">${cloud(1120, 545, .75)}</g>${tree(1140, 640, 1)}${tree(30, 650, 1)}${hill('M0 628Q300 596 620 622T1200 612', 'h2')}${bush(1050, 640, .6)}${hill('M0 690Q320 660 700 686T1200 680', 'h3')}`);""")
line("  const meadow = ",r"""  const meadow = svg('sky', `${SKY}<g class="cl1">${cloud(150, 112, .7)}</g><g class="cl2">${cloud(1050, 122, .75)}</g>${hill('M0 430Q260 372 600 412T1200 398', 'h1')}${bush(56, 446, .95)}${bush(1144, 444, 1)}${hill('M0 500Q320 456 700 490T1200 478', 'h3')}${daisy(120, 650, 1.1)}${daisy(1080, 650, 1.1)}`);""")
line("  const fields = ",r"""  const fields = svg('sky', `${SKY}<g class="cl1">${cloud(640, 470, .9)}</g><g class="cl2">${cloud(1080, 455, .9)}</g>${hill('M0 560Q260 500 620 548T1200 530', 'h1')}${bush(1130, 566, .8)}${hill('M0 634Q340 590 720 626T1200 616', 'h3')}${daisy(860, 684, .9)}${daisy(1090, 670, 1)}`);""")
line("  const egg = ",r"""  // 三个蛋三种颜色：黄、粉、蓝，每题换位置，不提示答案
  const EC = [['yy', '#c97f12', '#fff5c4', '#e2930f'], ['pk', '#c24d74', '#ffdce6', '#d9557f'], ['bb', '#2675b8', '#d6f1ff', '#2f86cc']], ZG = 'M18 151L36 162L60 138L86 164L112 138L138 166L164 138L190 164L214 138L221 143';
  const egg = (p, j) => { const [g, e, dt, dk] = EC[p %% 3], sk = `<path d="${EG}" fill="url(#d-${g})" stroke="${e}" stroke-width="5"/><g clip-path="url(#ec)"><g fill="${dt}" opacity=".9">${[[70, 92, 20], [158, 78, 16], [206, 138, 20], [116, 128, 12], [40, 262, 20], [122, 288, 18], [200, 258, 20]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`).join('')}</g><path d="M18 236Q80 318 222 200V320H10Z" fill="${dk}" opacity=".28"/></g><path d="${EG}" fill="none" stroke="${e}" stroke-width="4"/>${gl(78, 84, 26, 11, -52)}`, zg = `<path class="zg" d="${ZG}" fill="none" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 240 340" aria-hidden="true"><defs><clipPath id="ec"><path d="${EG}"/></clipPath><clipPath id="et"><path d="M-9-9H249V160L214 138L190 164L164 138L138 166L112 138L86 164L60 138L36 162L-9 140Z"/></clipPath><clipPath id="eb"><path d="M-9 140L36 162L60 138L86 164L112 138L138 166L164 138L190 164L214 138L249 160V340H-9Z"/></clipPath></defs>${sh(120, 332, 142, 19)}<path d="M2 284Q120 254 238 284Q230 330 120 330T2 284Z" fill="#a8682d" stroke="#8c4f1c" stroke-width="3"/><g class="crk">${friend(j, 112)}</g><g clip-path="url(#eb)">${sk}</g>${zg}<g class="cap2"><g clip-path="url(#et)">${sk}</g>${zg}</g><path d="M-2 282Q30 312 120 312T242 282Q242 338 120 338T-2 282Z" fill="url(#d-ns)" stroke="#8c4f1c" stroke-width="4"/><g fill="none" stroke="#ffd99c" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M20 306Q70 328 150 323M112 315Q180 315 222 298"/></g></svg>`; };""",to='    return `<svg viewBox="0 0 240 340"')
R('<ellipse cx="120" cy="180" rx="56" ry="9" fill="#000" opacity=".08"/>','${sh(120, 180, 64, 11)}')
line("  const note = ",r"""  const note = '<svg class="nt" viewBox="0 0 60 70" aria-hidden="true"><g stroke="#c5564a" stroke-width="3" stroke-linejoin="round" fill="#ff8a70"><path d="M16 56V9L54 2V48H47V13L23 17V56Z"/><ellipse cx="13" cy="57" rx="11" ry="9"/><ellipse cx="43" cy="49" rx="11" ry="9"/></g></svg>';""")
line("  const stage = ",r"""  const stage = svg('sky', `${SKY}<g class="cl1">${cloud(130, 370, .75)}</g><g class="cl2">${cloud(1080, 380, .75)}</g>${tree(40, 560, 1)}${tree(1165, 560, 1)}${hill('M0 540Q300 505 620 530T1200 522', 'h3')}<path d="M60 628Q600 580 1140 628V740H60Z" fill="url(#d-wd)" stroke="#8f5216" stroke-width="4"/><path d="M60 628Q600 580 1140 628V654Q600 606 60 654Z" fill="#ffdb95" stroke="#8f5216" stroke-width="4" stroke-linejoin="round"/>`);""")
line("  const park = ",r"""  const park = svg('sky', `${SKY}<g class="cl1">${cloud(690, 100, .7)}</g>${tree(30, 600, 1.15)}${tree(1140, 610, 1.25)}${hill('M0 590Q300 556 620 584T1200 574', 'h2')}${hill('M0 670Q320 640 700 666T1200 658', 'h3')}`);
  // 打卡首页：远山、近坡，小路和圆球由页面自己画在上面
  const home = `<svg class="wbg" viewBox="0 0 1200 718" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DF}${SKY}${sun(1095, 150, 46)}<g class="cl1">${cloud(430, 140, .95)}</g><g class="cl2">${cloud(860, 112, .7)}</g>${hill('M0 372Q200 270 420 340T820 326T1200 350', 'h1')}${bush(40, 420, .8)}${hill('M0 470Q280 392 600 446T1200 432', 'h2')}${bush(1150, 492, .9)}${hill('M0 566Q340 516 720 552T1200 540', 'h3')}${daisy(210, 590, 1)}${daisy(760, 596, .9)}${daisy(990, 582, 1)}</svg>`;""")
R('fill="#ffcb45" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>`;','fill="url(#d-st)" stroke="#c67608" stroke-width="3.500" stroke-linejoin="round"/></svg>`;')
R('#dcc3b6" stroke-width="3"','#b98d63" stroke-width="3"',2); R('stroke="#f2c14e"','stroke="#d99a45"',3)
R('fill="#7d93a8"/><path d="M36 26','fill="#7d93a8" stroke="#46596b" stroke-width="3"/><path d="M36 26')
# 小动物：左上受光，加同色深描边
R("keep['defs']=keep","""OL="const OL = ['#c99a8e', '#8f5a26', '#4a4452', '#b26a12', '#bb551c', '#c28d10', '#c25f7d', '#4c8a2c', '#6d7888', '#a9834a'];"
def ol(n,a,b,k):
    assert keep[n].count(a)==k,(n,a,keep[n].count(a)); keep[n]=keep[n].replace(a,b)
keep['defs']=keep""")
R("order='\\n'.join(","""keep['pal']="  const pal = [['#fff', '#ecdcd6'], ['#f0c08a', '#c98846'], ['#fff', '#d9dce6'], ['#ffd98f', '#f0a23c'], ['#ffb585', '#ee7a36'], ['#fff09a', '#ffc930'], ['#ffd3dd', '#ef8ba4'], ['#c1ec98', '#74bb48'], ['#d9e1ea', '#94a3b6'], ['#fbe8c8', '#dcb67c']];\\n  "+OL
n=keep['face'].count('fill="${F}"/>'); assert n>=9,n
keep['face']=keep['face'].replace('fill="${F}"/>','fill="${F}" stroke="${OL[j]}" stroke-width="3"/>')
keep['ears']=keep['ears'].replace('fill="url(#fw)"/>','fill="url(#fw)" stroke="#c99a8e" stroke-width="3"/>')
ol('face','rx="57" ry="47" fill="url(#fw)"/>','rx="57" ry="47" fill="url(#fw)" stroke="#c99a8e" stroke-width="3"/>',1)
ol('friend','fill="${pal[j][1]}"/>','fill="${pal[j][1]}" stroke="${OL[j]}" stroke-width="3"/>',1)
ol('friend',"pal[j][0]}\\"/>","pal[j][0]}\\" stroke=\\"${OL[j]}\\" stroke-width=\\"3\\"/>",2)
ol('pals','[0, 1, 2, 3, 4, 5]','[0, 1, 2]',1)
order='\\n'.join(""")
R("    more,',1)","    more, home,',1)")
open('mkart2.py','w',encoding='utf8').write(m)

g=open('old/gen36.py',encoding='utf8').read()
i=g.index("CSS=css\n")
g=g[:i]+'''# 打卡首页：新画面、白色的锁、名字和练法分两行，八个圆球一屏放下
r("mapEl = el;\\n  el.innerHTML = `${SCENE}<header>","mapEl = el;\\n  const LKW = '<svg class=\\"mi lkw\\" viewBox=\\"0 0 40 40\\" aria-hidden=\\"true\\"><path d=\\"M12 19V13a8 8 0 0 1 16 0V19\\" fill=\\"none\\" stroke=\\"#fff\\" stroke-width=\\"4.500\\"/><rect x=\\"7\\" y=\\"18\\" width=\\"26\\" height=\\"19\\" rx=\\"5.500\\" fill=\\"#fff\\"/><circle cx=\\"20\\" cy=\\"26\\" r=\\"2.600\\" fill=\\"#c5564a\\"/><path d=\\"M20 27V31\\" stroke=\\"#c5564a\\" stroke-width=\\"2.400\\" stroke-linecap=\\"round\\"/></svg>';\\n  el.innerHTML = `${SCN.home}<header>")
r("${ico(done[i] || i === at ? x.icon : 'lock')}<em>","${done[i] || i === at ? ico(x.icon) : LKW}<em>")
r("<b>${esc(x.title)}</b><small>${esc(subOf(x, u, done[i]))}</small></button>`","<b>${esc(x.title.split('：')[0])}</b><small>${esc(x.title.includes('：') && x.st?.sec ? `${x.title.split('：')[1]}　${x.st.cnt} 道` : subOf(x, u, done[i]))}</small></button>`")
r("gap = Math.max(innerHeight > 640 ? 196 : 158, Math.min(250, (W - 220) / (k - 1))), top = H * .38, amp = Math.min(46, H * .13); N.forEach((_, i) => P.push([110 + i * gap, top + (i % 2 ? amp : -amp * .1)])); way.style.cssText = `width:${Math.max(W, 220 + gap * (k - 1))}px;","gap = Math.max(innerHeight > 640 ? 150 : 132, Math.min(250, (W - 196) / (k - 1))), top = H * .38, amp = Math.min(62, H * .13); N.forEach((_, i) => P.push([98 + i * gap, top + (i % 2 ? amp : -amp * .1)])); way.style.cssText = `width:${Math.max(W, 196 + gap * (k - 1))}px;")
'''+g[i:]
open('gen36.py','w',encoding='utf8').write(g)

c=open('old/scn.css',encoding='utf8').read()
def C(a,b):
    global c
    assert a in c,a; c=c.replace(a,b)
C('--ac:#d9580a;--fr:#ffc64a;background:#d6f1fc','--ac:#0f6cb5;--fr:#ffd98f;--fe:#d99a45;background:#c4ecfe')
C('.scn.bun{--fr:#e0a565}.scn.whl{--fr:#ffcb45}','')
C('#d9760a','#a3600a'); C('background:#d8cfe6','background:#d9b98a'); C('rgba(150,95,40,.3)','rgba(110,60,15,.5)')
c+='''
/* 第三版：白条和框都有细描边、清楚的影子 */
.scn :is(.tkl,.wend,.sgn),.scn :is(.kpic,.wtxt){box-shadow:0 0 0 calc(var(--k)*2.500) var(--fe),0 calc(var(--k)*8) calc(var(--k)*8) rgba(29,95,143,.34)!important}
.walk.ckin.scn.svy .tkl::after{filter:none}
.scn>header :is(.wx,.ckg,.cka,.mor),.scn .rvw>header :is(.wx,.ckt,.ckn,.cbtn),.scn .wact p:not(.tryp),.scn .tkh,.scn .wact .cbtn.wh,.scn .ckar{box-shadow:0 0 0 2px #d9b98a,0 4px 5px rgba(29,95,143,.32)!important}
.scn>header .ckm{box-shadow:0 0 0 2px #d9b98a,0 4px 5px rgba(29,95,143,.32)!important;clip-path:inset(-4px 0 -12px -4px)}.scn>header .ckn{box-shadow:0 0 0 2px #d9b98a,0 4px 5px rgba(29,95,143,.32)!important;clip-path:inset(-4px -4px -12px 0)}
.scn .ckar{border-color:#fff!important}.scn .ear{background:radial-gradient(circle at 36% 26%,#ffe98a,#ffc928 55%,#f09a0c)!important;border:4px solid #c67608!important;box-shadow:0 6px 6px rgba(42,111,44,.45)!important;color:#5a3300!important}
.scn .ob .zg{opacity:0}.scn .ob.won .zg{opacity:1}.scn .pks .row3 .ob{color:#33251c!important}
.scn .yn{background:#23894f}.scn .yn.no{background:#c5564a}
/* 打卡首页 */
.emap .mline .p0{stroke:#d99a45}.emap .mline .p1{stroke:#ffe0a0}.emap .mline .p2{stroke:#fff}
.emap .nb,.emap .nd.lk .nb{background:radial-gradient(circle at 36% 26%,#ffc9b6,#ff9f88 55%,#ef7763)!important;border:3.5px solid #c5564a;box-sizing:border-box;box-shadow:0 8px 0 #c5564a,0 17px 9px rgba(42,111,44,.5)!important;color:#fff}
.emap .nd.on .nb{background:radial-gradient(circle at 36% 26%,#7dd0ff,#3aa6f4 55%,#1c7dd2)!important;border-color:#1363ae;box-shadow:0 8px 0 #1363ae,0 17px 9px rgba(42,111,44,.5)!important}
.emap .nd:is(.ok,.fin) .nb{background:radial-gradient(circle at 36% 26%,#ffe98a,#ffc928 55%,#f09a0c)!important;border-color:#c67608;box-shadow:0 8px 0 #c67608,0 17px 9px rgba(42,111,44,.5)!important;color:#6b3f00}
.emap .nb::before{content:"";position:absolute;left:17%;top:12%;width:28%;height:15%;border-radius:50%;background:#fff;opacity:.85;transform:rotate(-28deg)}
.emap .nb em{color:#2d2f45;box-shadow:0 0 0 2px #d9b98a,0 2px 3px rgba(0,0,0,.2)}
.emap .nd>b{background:#fff;color:#2d2f45;border-radius:16px 16px 0 0;padding:4px 12px 0;box-shadow:0 0 0 2px #d9b98a}.emap .nd small{margin-top:0;color:#0f6cb5;background:#fff;border-radius:16px;padding:1px 14px 5px;box-shadow:0 0 0 2px #d9b98a,0 6px 5px rgba(42,111,44,.4)}
.emap .nd.fin>b{border-radius:16px;padding:4px 14px;box-shadow:0 0 0 2px #d9b98a,0 6px 5px rgba(42,111,44,.4)}
.emap header :is(.wx,.wtit,.wsum,.mbtn){box-shadow:0 0 0 2px #d9b98a,0 4px 5px rgba(29,95,143,.32);color:#2d2f45}.emap header .mbtn{color:#0f6cb5}.emap header .wx svg{stroke:#0f6cb5}
.emap .mbar{background:linear-gradient(#fff,#fffaf0);box-shadow:0 0 0 2.500px #d9b98a,0 -6px 7px rgba(42,111,44,.3)}.emap .mbar .cbtn.big{background:linear-gradient(#ffe27a,#ffc021 55%,#f09a0c);border:3px solid #c67608;color:#2d2f45;box-shadow:0 5px 6px rgba(120,70,10,.35)}
'''
open('scn.css','w',encoding='utf8').write(c)
