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
css=re.search(r'\.ty \.e-h,.*?\n(?:\.ty.*\n){1,6}',s).group(0)
open('www/jz.html','w',encoding='utf8').write(f'''<!DOCTYPE html><meta charset=utf8><style>{css}*{{animation:none!important}}body{{margin:0;width:900px;height:1230px;flex-direction:column;background:#dff1fb;font-family:"LXGW WenKai Screen","Kaiti SC",sans-serif;display:flex;gap:18px;padding:18px;box-sizing:border-box}}.c{{flex:1;background:linear-gradient(#e4f4fd 60%,#a9db7f 60%);border-radius:28px;position:relative}}.c b{{position:absolute;left:24px;top:14px;font:700 64px/1 system-ui;color:#c95f28}}.r{{position:absolute;left:130px;right:60px;bottom:26px;display:flex;justify-content:space-between}}.hero2{{position:relative;width:320px;aspect-ratio:200/214;--hw:100%}}.hero2 .ty{{position:absolute;inset:0 0 auto;width:100%;height:auto;overflow:visible}}.hero2 .feet{{position:absolute;left:0;bottom:0;width:100%}}</style><body><script>const F={{}};{ty}
F.ty=ty;{hero}
const D={__import__('json').dumps(D)};document.body.innerHTML=Object.keys(D).map(k=>`<div class=c><b>${{k}}</b><div class=r>${{D[k]}}${{heroHTML('t'+k)}}</div></div>`).join('')</script>''')
import json; json.dump(D,open('jz.json','w'))
