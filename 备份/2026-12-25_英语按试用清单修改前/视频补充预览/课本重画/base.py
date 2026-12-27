import re,random
W,H=1040,1469
DEFS='''<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9f3"/><stop offset="1" stop-color="#eef7f4"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbefdc"/><stop offset="1" stop-color="#fdf1e6"/></linearGradient>
<linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a464c"/><stop offset="1" stop-color="#1d1b1f"/></linearGradient>
<linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8502c"/><stop offset="1" stop-color="#8c3118"/></linearGradient>
<linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ed06a"/><stop offset="1" stop-color="#6cb74c"/></linearGradient>
<linearGradient id="pk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c6e2"/><stop offset="1" stop-color="#e9a5cf"/></linearGradient>
<linearGradient id="fx"><stop offset="0" stop-color="#000"/><stop offset=".035" stop-color="#fff"/><stop offset=".965" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="fy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".08" stop-color="#fff"/><stop offset=".93" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<g id="lf"><circle r="34"/><circle r="28" cx="38" cy="14"/><circle r="30" cx="-36" cy="16"/><circle r="26" cx="8" cy="34"/></g>'''
extra=[];_n=[0]
def grad(a,b,x2=0,y2=1):
    _n[0]+=1;i=f'g{_n[0]}';extra.append(f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>');return f'url(#{i})'
def fade(x,y,w,h,c):
    _n[0]+=1;i=f'm{_n[0]}';R=f'x="{x}" y="{y}" width="{w}" height="{h}"'
    extra.append(f'<mask id="{i}" maskUnits="userSpaceOnUse" {R}><rect {R} fill="url(#fx)"/></mask><mask id="{i}y" maskUnits="userSpaceOnUse" {R}><rect {R} fill="url(#fy)"/></mask>')
    return f'<g mask="url(#{i})"><g mask="url(#{i}y)">{c}</g></g>'
def clip(x,y,w,h,c,r=0):
    _n[0]+=1;i=f'c{_n[0]}';extra.append(f'<clipPath id="{i}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/></clipPath>');return f'<g clip-path="url(#{i})">{c}</g>'
def P(d,f='none',s='',w=0,o=''):return f'<path d="{d}" fill="{f}"'+(f' stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' if s else '')+(' '+o if o else '')+'/>'
def E(x,y,a,b,f,o=''):return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" {o}/>'
def T(x,y,s,w,sz,b=0,f='#231f20',o=''):
    s=re.sub(r'\[(\w+)\]',r'<tspan fill="#e4252b">\1</tspan>',s)
    return f'<text x="{x}" y="{y}" font-size="{sz}"'+(f' textLength="{w}" lengthAdjust="spacingAndGlyphs"' if w else '')+(' font-weight="700"' if b else '')+f' fill="{f}" {o}>{s}</text>'
def lf(f,*p):return f'<g fill="{f}">'+''.join(f'<use href="#lf" x="{x}" y="{y}"/>' for x,y in p)+'</g>'
def leaves(n,x0,x1,y0,y1,cs):return ''.join(f'<path d="M0 0Q7 -9 16 -3Q9 7 0 0Z" fill="{random.choice(cs)}" transform="translate({random.randint(x0,x1)} {random.randint(y0,y1)}) rotate({random.randint(0,359)}) scale({random.uniform(.8,1.6):.1f})"/>' for _ in range(n))
def at(x,y,s,c):return f'<g transform="translate({x} {y}) scale({1/s:.5f})">{c}</g>'
SK,SKL='#fbd8bb','#dc9f7c'
def eye(x,y,r=9,c='#2a2326'):return E(x,y,r*.85,r,c)+f'<circle cx="{x+r*.3:.1f}" cy="{y-r*.4:.1f}" r="{r*.32:.1f}" fill="#fff"/>'
def ear(p):return p
def phones(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})"><path d="M4 32Q-3 1 18 1Q39 1 32 32" fill="none" stroke="#231f20" stroke-width="2.6"/><rect x="3" y="25" width="8" height="13" rx="3" transform="rotate(-18 7 31)" fill="#231f20"/><rect x="25" y="25" width="8" height="13" rx="3" transform="rotate(18 29 31)" fill="#231f20"/></g>'
def dot(x,y):return f'<circle cx="{x}" cy="{y}" r="28" fill="#b4e5e1"/>'
def dot2(y):return f'<circle cx="128" cy="{y}" r="14.5" fill="#82b9c4"/><circle cx="119" cy="{y}" r="14" fill="#b4e5e1"/>'
def bub(d,w=1.8):return P(d,'#fff','#231f20',w)
def page(c,vb=f'0 0 {W} {H}',wh=f' width="{W}" height="{H}"',bg=1):
    ids=set(re.findall(r'(?:url\(#|href="#)(\w+)',c));d=DEFS+''.join(extra)
    keep=[]
    for m in re.finditer(r'<(linearGradient|g|mask|clipPath) id="(\w+)".*?</\1>',d,re.S):keep.append((m[2],m[0]))
    ch=1
    while ch:
        ch=0
        for i,x in keep:
            if i in ids:
                n=set(re.findall(r'url\(#(\w+)\)',x))-ids
                if n:ids|=n;ch=1
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{wh} style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif;font-feature-settings:\'ss07\'"><defs>'+''.join(x for i,x in keep if i in ids)+'</defs>'+(f'<rect width="{W}" height="{H}" fill="#fff"/>' if bg else '')+c+'</svg>'
