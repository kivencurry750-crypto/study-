import math,re
A='/Users/yulan/测试/三下预习/新界面预览/index.html'
s=open(A,encoding='utf8').read()
i=s.index("const ty = (id = 'a', face"); ty=s[i:s.index('</svg>`;',i)+8]
j=s.index("const heroHTML = "); hero=s[j:s.index('\n',j)]
LN='#dcc3b6'
def defs(k): return f'<defs><radialGradient id="jg{k}" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff7f0"/><stop offset="1" stop-color="#f1d9cb"/></radialGradient><radialGradient id="jr{k}" cx="42%" cy="30%" r="80%"><stop offset="0" stop-color="#fffdfa"/><stop offset=".6" stop-color="#ffeee4"/><stop offset="1" stop-color="#f3d2c4"/></radialGradient></defs>'
sh='<ellipse cx="100" cy="187" rx="64" ry="9" fill="#000" opacity=".13"/>'
def hands(y=136,x=18): return ''.join(f'<ellipse cx="{c}" cy="{y}" rx="10.500" ry="8.500" fill="#fff4ec" stroke="{LN}" stroke-width="2"/>' for c in (x,200-x))
def face(dy=0,m='open',lash=1):
    e=''.join(f'<circle cx="{x}" cy="{118+dy}" r="9.200" fill="#2b2622"/><circle cx="{x+3}" cy="{114+dy}" r="3.200" fill="#fff"/><circle cx="{x-3}" cy="{122+dy}" r="1.500" fill="#fff"/>' for x in (75,125))
    l=f'<path d="M67 {111+dy}Q64 {109.5+dy} 62.500 {106.5+dy}M65 {116+dy}Q61 {115.5+dy} 59 {113+dy}M133 {111+dy}Q136 {109.5+dy} 137.500 {106.5+dy}M135 {116+dy}Q139 {115.5+dy} 141 {113+dy}" stroke="#2b2622" stroke-width="2.200" stroke-linecap="round"/>' if lash else ''
    b=''.join(f'<ellipse cx="{x}" cy="{139+dy}" rx="15" ry="8.500" fill="#ff9fb0" opacity=".85"/>' for x in (54,146))
    mo=f'<path d="M87 {140+dy}Q100 {144+dy} 113 {140+dy}Q111 {156+dy} 100 {156.500+dy}Q89 {156+dy} 87 {140+dy}Z" fill="#d9525a" stroke="#2b2622" stroke-width="3.400" stroke-linejoin="round"/><path d="M93 {152.500+dy}Q100 {147.500+dy} 107 {152.500+dy}Q104 {155+dy} 100 {155+dy}Q96 {155+dy} 93 {152.500+dy}Z" fill="#ff9da5"/>' if m=='open' else f'<path d="M88 {143+dy}Q100 {155+dy} 112 {143+dy}" fill="none" stroke="#2b2622" stroke-width="4.500" stroke-linecap="round"/>'
    return e+l+b+mo
def bow(x,y,r,k=1): return f'<g transform="translate({x} {y}) rotate({r}) scale({k})" stroke="#e0648f" stroke-width="2.500" stroke-linejoin="round"><path d="M-3 0C-12-20-34-22-34-3C-34 17-13 17-3 3Z" fill="#ff9dc0"/><path d="M3 0C12-20 34-22 34-3C34 17 13 17 3 3Z" fill="#ff9dc0"/><path d="M-27-7Q-19-6-12-1M27-7Q19-6 12-1" fill="none" stroke-linecap="round"/><ellipse cx="-24" cy="-9" rx="5" ry="2.500" fill="#fff" opacity=".7" stroke="none" transform="rotate(-20 -24 -9)"/><circle r="8.500" fill="#ffb9d3"/></g>'
def ruff(k,cx,cy,rx,ry,a0,a1,n,r0,r1):
    P=[]
    for q in range(n):
        t=q/(n-1); a=math.radians(a0+(a1-a0)*t); r=r0+(r1-r0)*math.sin(math.pi*t); P.append((cx+rx*math.cos(a),cy+ry*math.sin(a),r,a))
    back=''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="url(#jr{k})" stroke="{LN}" stroke-width="2.500"/>' for x,y,r,a in P)
    pl=''
    for (x,y,r,a),(x2,y2,r2,b) in zip(P,P[1:]):
        m=(a+b)/2; mx=cx+(rx-1)*math.cos(m); my=cy+(ry-1)*math.sin(m); L=15
        ex=mx-math.cos(m)*L*.75+(0); ey=my-math.sin(m)*L
        pl+=f'<path d="M{mx:.1f} {my:.1f}Q{(mx+ex)/2+2:.1f} {(my+ey)/2:.1f} {ex:.1f} {ey:.1f}"/>'
    return back,f'<g fill="none" stroke="#e6c9ba" stroke-width="3" stroke-linecap="round">{pl}</g>'
hl='<ellipse cx="50" cy="104" rx="13" ry="7" fill="#fff" transform="rotate(-42 50 104)"/>'
def a_():
    k='A'; b,p=ruff(k,100,134,79,70,200,340,9,11,15)
    body=f'<path d="M100 64C152 64 185 98 185 134C185 168 150 184 100 184C50 184 15 168 15 134C15 98 48 64 100 64Z" fill="url(#jg{k})" stroke="{LN}" stroke-width="2.500"/>'
    return defs(k)+sh+b+body+p+hl+face(2)+hands(142,17)+bow(150,68,24,.92)
def b_():
    k='B'; b,p=ruff(k,100,142,70,82,226,314,7,11,16)
    body=f'<path d="M7 122C-2 107 14 94 30 105C46 78 72 66 100 66C128 66 154 78 170 105C186 94 202 107 193 122C196 162 158 184 100 184C42 184 4 162 7 122Z" fill="url(#jg{k})" stroke="{LN}" stroke-width="2.500" stroke-linejoin="round"/><path d="M17 116Q25 112 31 119M183 116Q175 112 169 119" fill="none" stroke="#e6c9ba" stroke-width="3" stroke-linecap="round"/>'
    return defs(k)+sh+b+body+p+'<ellipse cx="58" cy="96" rx="13" ry="6.500" fill="#fff" transform="rotate(-34 58 96)"/>'+face(5)+hands(153,16)+bow(100,54,0,.9)
def c_():
    k='C'; b,p=ruff(k,100,124,68,70,196,344,6,17,23)
    body=f'<path d="M100 56C150 56 181 92 181 130C181 167 148 184 100 184C52 184 19 167 19 130C19 92 50 56 100 56Z" fill="url(#jg{k})" stroke="{LN}" stroke-width="2.500"/>'
    return defs(k)+sh+b+body+p+'<ellipse cx="54" cy="98" rx="13" ry="7" fill="#fff" transform="rotate(-42 54 98)"/>'+face(3,'smile',0)+hands(142,18)+bow(48,60,-24,.92)
feet='<svg class="feet" viewBox="0 0 200 40"><path d="M74 0V18M126 0V18" stroke="#ecd2c4" stroke-width="10" stroke-linecap="round"/><path d="M52 35Q52 14 73 14Q95 16 98 35ZM108 35Q108 14 129 14Q151 16 154 35Z" fill="#f2789b"/><path d="M60 22q8-6 16-3M116 22q8-6 16-3" stroke="#ffb3c8" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M50 36H100M106 36H156" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'
D={k:f'<div class="hero2">{feet}<svg class="ty" viewBox="0 0 200 200"><g>{f()}</g></svg></div>' for k,f in (('A',a_),('B',b_),('C',c_))}

sh=sh.replace('<ellipse','<ellipse class="gsh"')
k='A'; b,p=ruff(k,100,134,79,70,200,340,9,11,15)
body=f'<path d="M100 64C152 64 185 98 185 134C185 168 150 184 100 184C50 184 15 168 15 134C15 98 48 64 100 64Z" fill="url(#jg{k})" stroke="{LN}" stroke-width="2.500"/>'
f=face(2); a=f.index('<ellipse cx="54"'); m=f.index('<path d="M87 142')
eyes,bl,mo=f[:a],f[a:m],f[m:]
bw=bow(150,68,24,.92); j=bw.index('scale(.92)"') if 'scale(.92)"' in bw else bw.index('scale(0.92)"')
q=bw.index('"',bw.index('scale('))
bw=bw[:q+1]+'><g class="bow"'+bw[q+1:]+'</g>'
svg=sh+f'<g class="tyb">{b}{body}{p}{hl}<g class="e-n">{eyes}</g>{bl}<g class="jz-m">{mo}</g>{hands(142,17)}{bw}</g>'
import re as _r
def rnd(s): return _r.sub(r'(\d+\.\d*?)0+(?=[^\d])',r'\1',s).replace('. ',' ').replace('."','"')
ds=defs(k)
html=(feet.replace('viewBox="0 0 200 40"','viewBox="0 0 200 40" aria-hidden="true"')+'<svg class="ty" viewBox="0 0 200 200" aria-label="饺子">'+ds+svg+'</svg>')
html=rnd(html).replace('jgA','jg${n}').replace('jrA','jr${n}')
NEW='let jzN = 0; const jiaoHTML = (n = ++jzN) => `<div class="hero2 jz">'+html+'</div>`;'
L=open(A,encoding='utf8').read(); i=L.index('const jiaoHTML = '); OLD=L[i:L.index('\n',i)]
i=L.index('    // 可爱洋葱风大头特写：饺子'); i=L.index('      // 身体（蓝棉袄 / 浅蓝短袖）',i); e=L.index('      // 手里拎的小铁桶',i); SO=L[i:e]
SN="""      // 头：和页面上的饺子同一个样子，一圈小花边、圆眼睛、粉蝴蝶结
      const LJ = '#8a6a5e', el = (x, y, a, b, f, st) => { ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, Math.PI * 2); ctx.fillStyle = f; ctx.fill(); if (st) { ctx.strokeStyle = INK; ctx.lineWidth = st; ctx.stroke(); } };
      // 身体（蓝棉袄 / 浅蓝短袖）
      rrect(ctx, -38, 40, 76, 70, 22, o.winter ? '#38bdf8' : '#60a5fa', INK, 3.8);
      for (let i = 0; i < 9; i++) { const a = (200 + i * 17.5) * Math.PI / 180, r = 9 + 3.5 * Math.sin(Math.PI * i / 8); el(61 * Math.cos(a), 2 + 53 * Math.sin(a), r, r, '#ffeee4', 3.4); }
      el(0, 2, 64, 49, '#fff8f2', 4);
      ctx.strokeStyle = '#e2bfae'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      for (let i = 0; i < 8; i++) { const a = (208.75 + i * 17.5) * Math.PI / 180, c = Math.cos(a), s1 = Math.sin(a); ctx.beginPath(); ctx.moveTo(59 * c, 2 + 45 * s1); ctx.lineTo(51 * c, 2 + 35 * s1); ctx.stroke(); }
      if (o.winter) {
        // 黄色小围巾
        rrect(ctx, -36, 44, 72, 16, 8, '#fde047', INK, 3.2);
        // 蓝色毛线帽（雪山剧情），两边露出花边
        ctx.beginPath(); ctx.arc(0, -36, 40, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#38bdf8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.8; ctx.stroke();
        rrect(ctx, -45, -44, 90, 18, 9, '#7dd3fc', INK, 3.5);
        ctx.lineWidth = 2.5; for (let bx = -30; bx <= 30; bx += 15) { ctx.beginPath(); ctx.moveTo(bx, -42); ctx.lineTo(bx, -28); ctx.strokeStyle = INK; ctx.stroke(); }
      }
      // 粉色蝴蝶结
      ctx.save(); ctx.translate(38, -50); ctx.rotate(.4);
      for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s2 * 2, 0); ctx.bezierCurveTo(s2 * 9, -15, s2 * 25, -16, s2 * 25, -2); ctx.bezierCurveTo(s2 * 25, 13, s2 * 9, 12, s2 * 2, 2); ctx.closePath(); ctx.fillStyle = '#ff9dc0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); }
      el(0, 0, 6.5, 6.5, '#ffb9d3', 3); ctx.restore();
      // 圆眼睛、高光和睫毛
      const eyR = o.shock ? 11 : 8.6;
      for (const s3 of [-1, 1]) {
        el(s3 * 21, 2, eyR, eyR, INK); el(s3 * 21 + 3, -1.5, 3, 3, '#fff'); el(s3 * 21 - 3, 5.5, 1.4, 1.4, '#fff');
        ctx.strokeStyle = INK; ctx.lineWidth = 2.3; ctx.beginPath(); ctx.moveTo(s3 * 28, -4); ctx.lineTo(s3 * 32.5, -8.5); ctx.moveTo(s3 * 30, 0.5); ctx.lineTo(s3 * 35.5, -2); ctx.stroke();
        el(s3 * 41, 19, 11, 6.5, 'rgba(255,150,172,0.8)');
      }
      // 夸张流鼻涕泡（雪山冷）
      if (o.cold) {
        ctx.beginPath(); ctx.moveTo(-7, 9); ctx.quadraticCurveTo(0, 21, -7, 26); ctx.quadraticCurveTo(-14, 21, -7, 9);
        ctx.fillStyle = '#7dd3fc'; ctx.fill(); ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2; ctx.stroke();
      }
      // 嘴巴
      if (o.talk || o.shock) {
        const mh = o.talk ? 4 + Math.abs(Math.sin(t * 18)) * 8 : 11;
        el(0, 28, 10, mh, '#d9525a', 3);
      } else {
        ctx.beginPath(); ctx.moveTo(-12, 21); ctx.quadraticCurveTo(0, 25, 12, 21); ctx.quadraticCurveTo(10, 36, 0, 36); ctx.quadraticCurveTo(-10, 36, -12, 21); ctx.closePath(); ctx.fillStyle = '#d9525a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
      }
""".replace("const LJ = '#8a6a5e', el","const el")
CSS="""/* 饺子：说话时小嘴一张一合 */
.jz .jz-m{transform-box:fill-box;transform-origin:50% 0}.jzt .vjz .jz-m,.wb.say .jz-m{animation:jzm .34s ease-in-out infinite alternate}@keyframes jzm{from{transform:scaleY(.35)}to{transform:scaleY(1.15)}}
"""
open('r37.py','w',encoding='utf8').write('R='+repr([(OLD,NEW),(SO,SN)])+'\nCSS='+repr(CSS)+'\n')
print(len(NEW),len(SO))
