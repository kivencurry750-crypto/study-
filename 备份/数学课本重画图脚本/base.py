import json,math,subprocess,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
D='#26262a'; RED='#e5402e'
def ld(f): return json.load(open(f)) if os.path.exists(f) else {}
INK=ld('ink.json'); GL=ld('gl.json'); needI={}; needG={}
def ink(p,x0,y0,x1,y1,th=140):
    k=f'{p},{x0},{y0},{x1},{y1},{th}'
    if k in INK:
        if not INK[k]: print('空框',k); return [x0,y0,x1,y1]
        return INK[k]
    needI[k]=[p,x0,y0,x1,y1,th]; return [x0,y0,x1,y1]
def flush():
    if needI:
        r=json.loads(subprocess.run(['./ink'],input=json.dumps(list(needI.values())).encode(),capture_output=True).stdout); INK.update(zip(needI,r)); json.dump(INK,open('ink.json','w')); needI.clear()
    if needG:
        GL.update(json.loads(subprocess.run(['./gl'],input=json.dumps({k:''.join(sorted(v)) for k,v in needG.items()}).encode(),capture_output=True).stdout)); json.dump(GL,open('gl.json','w')); needG.clear()
def g(f,c):
    k=f+'|'+c
    if k not in GL: needG.setdefault(f,set()).add(c); return [100,0,-80,90,10,'']
    return GL[k]
KT='STKaitiSC-Regular'; AR='Arial'; AB='Arial-BoldMT'; TM='TimesNewRomanPSMT'; TB='TimesNewRomanPS-BoldMT'; CB='CourierNewPS-BoldMT'
n=lambda v:('%.2f'%v).rstrip('0').rstrip('.')
def run(s,font=KT,dg=AR):
    x=0; L=[]
    for c in s:
        f=dg if c in '0123456789' else font; q=g(f,c); L.append((x,q)); x+=q[0]+(12 if f!=font else 0)
    return L
def put(L,s,x,y,col,sw=0):
    return f'<g transform="translate({n(x)} {n(y)}) scale({s:.4f})" fill="{col}"'+(f' stroke="{col}" stroke-width="{n(sw)}"' if sw else '')+'>'+''.join(f'<path transform="translate({n(a)})" d="{q[5]}"/>' if a else f'<path d="{q[5]}"/>' for a,q in L if q[5])+'</g>'
SZ={}
def T(p,b,s,col=D,sw=2.2,th=150):
    """照课本那一行字的外框排字"""
    x0,y0,x1,y1=ink(p,*b,th); L=run(s); a0=L[0][0]+L[0][1][1]; a1=L[-1][0]+L[-1][1][3]; k=(x1-x0)/(a1-a0)
    t=min(q[2] for _,q in L); u=max(q[4] for _,q in L); SZ[s]=k*100
    return put(L,k,x0-a0*k,(y0+y1)/2-(t+u)/2*k,col,sw)
def TC(x,y,s,size,font=AB,col=D,dg=None):
    L=run(s,font,dg or font); a0=L[0][1][1]; a1=L[-1][0]+L[-1][1][3]; t=min(q[2] for _,q in L); u=max(q[4] for _,q in L); k=size/100
    return put(L,k,x-(a0+a1)/2*k,y-(t+u)/2*k,col)
def pts(P): return ' '.join(f'{n(x)},{n(y)}' for x,y in P)
def P(d,fill='none',st=None,w=1,x=''):
    cap='' if 'linecap' in x else ' stroke-linecap="round"'
    return f'<path d="{d}" fill="{fill}"'+(f' stroke="{st}" stroke-width="{w}" stroke-linejoin="round"{cap}' if st else '')+f'{x}/>'
def G(Q,fill='none',st=None,w=1,x=''): return f'<polygon points="{pts(Q)}" fill="{fill}"'+(f' stroke="{st}" stroke-width="{w}" stroke-linejoin="round"' if st else '')+f' {x}/>'
def LN(Q,st=D,w=1,x=''):
    cap='' if 'linecap' in x else ' stroke-linecap="round"'
    return f'<polyline points="{pts(Q)}" fill="none" stroke="{st}" stroke-width="{w}" stroke-linejoin="round"{cap} {x}/>'
def E(x,y,a,b=None,fill='none',st=None,w=1,x_=''): return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(a)}" ry="{n(b if b is not None else a)}" fill="{fill}"'+(f' stroke="{st}" stroke-width="{w}"' if st else '')+f'{x_}/>'
def R(x0,y0,x1,y1,fill='none',st=None,w=1,r=0,x=''): return f'<rect x="{n(x0)}" y="{n(y0)}" width="{n(x1-x0)}" height="{n(y1-y0)}"'+(f' rx="{r}"' if r else '')+f' fill="{fill}"'+(f' stroke="{st}" stroke-width="{w}" stroke-linejoin="round"' if st else '')+f' {x}/>'
def S(Q,closed=True,t=.5):
    """过各点的光滑曲线"""
    m=len(Q); at=(lambda i:Q[i%m]) if closed else (lambda i:Q[max(0,min(m-1,i))]); d=f'M{n(Q[0][0])} {n(Q[0][1])}'
    for i in range(m if closed else m-1):
        a,b,c,e=at(i-1),at(i),at(i+1),at(i+2); q=t/3*2*.5
        d+=f'C{n(b[0]+(c[0]-a[0])*q)} {n(b[1]+(c[1]-a[1])*q)} {n(c[0]-(e[0]-b[0])*q)} {n(c[1]-(e[1]-b[1])*q)} {n(c[0])} {n(c[1])}'
    return d+('Z' if closed else '')
def V(L,x0,y0,k,o=0): return [(x0+x/k,y0+(y-o)/k) for x,y in L]
def MIR(cx,s): return s+f'<g transform="translate({n(2*cx)} 0) scale(-1 1)">{s}</g>'
def PR(p,x0,y0,x1,y1,th=150):
    """一对括号"""
    m=(x0+x1)/2; o=''
    for i,(a,b) in enumerate(((x0,m),(m,x1))):
        l,t,r,u=ink(p,a,y0,b,y1,th); h=u-t; e=1.5
        if i==0: o+=P(f'M{n(r)} {n(t)}Q{n(2*l-r)} {n((t+u)/2)} {n(r)} {n(u)}Q{n(2*l-r+2*e)} {n((t+u)/2)} {n(r)} {n(t)}Z',D,D,.4)
        else: o+=P(f'M{n(l)} {n(t)}Q{n(2*r-l)} {n((t+u)/2)} {n(l)} {n(u)}Q{n(2*r-l-2*e)} {n((t+u)/2)} {n(l)} {n(t)}Z',D,D,.4)
    return o
def PF(xl,xr,y0,y1):
    m=(y0+y1)/2; w=5.5; f=lambda x,d:P(f'M{n(x+d*w)} {n(y0)}Q{n(x-d*w)} {n(m)} {n(x+d*w)} {n(y1)}Q{n(x-d*w+d*3)} {n(m)} {n(x+d*w)} {n(y0)}Z',D,D,.4)
    return f(xl,1)+f(xr,-1)
def FULL(p,b):
    x0,y0,x1,y1=ink(p,*b,150); r=min(x1-x0,y1-y0)/2; return E((x0+x1)/2,(y0+y1)/2,r-.6,None,'none',D,1.2)
def QT(p,a,b,mid='check'):
    """“√” 引号和里面的记号；a,b 是两边引号的框"""
    o=''
    for i,bx in enumerate((a,b)):
        x0,y0,x1,y1=ink(p,*bx,150); L=run('“' if i==0 else '”',TM); q=L[0][1]; k=(y1-y0)/(q[4]-q[2]); o+=put(L,k,(x0+x1)/2-(q[1]+q[3])/2*k,y0-q[2]*k,D)
    return o
def CK(p,b):
    x0,y0,x1,y1=ink(p,*b,150); return P(f'M{n(x0+1)} {n(y0+(y1-y0)*.42)}L{n(x0+(x1-x0)*.37)} {n(y1-1)}L{n(x1-.4)} {n(y0+.4)}','none',D,1.7)
def BY(x,y,d,r=15): return E(x,y,r,None,'#fff3a0')+TC(x,y,d,19,AB,'#3f5a5e')
def BB(x,y,d,r=13.3): return E(x,y,r,None,'#4fa9d2','#2b6f96',1.2)+TC(x,y,d,19,AB,'#fff')
def BUB(xl,xr,yt,yb,tail):
    m=lambda x:xl+xr-x
    Q=[(xl,yb),(xl+7,yb-3),(xl+14,yb),(xr-22,yb)]
    d=f'M{n(xl-6)} {n(yb+.5)}Q{n(xl)} {n(yb)} {n(xl+4)} {n(yb-2.6)}Q{n(xl+8)} {n(yb)} {n(xl+16)} {n(yb)}H{n(xr-18)}Q{n(xr)} {n(yb)} {n(xr)} {n(yb-18)}'
    s=R(xl+3,yt,xr,yb,'#fffde9',None,1,14)+P(d+f'V{n(yt+14)}','none','#c9c1a9',1.3)
    return s if tail=='l' else f'<g transform="translate({n(xl+xr)} 0) scale(-1 1)">{s}</g>'
def TR(k,under='',mid=''):
    """描好的线稿；under 垫在最下面，mid 垫在线下面、颜色上面"""
    s=open(f't/{k}.svgf').read(); a,_,b=s.partition('<!--L-->') if '<!--L-->' in s else ('','',s)
    return under+a+mid+b
def ARW(x0,y0,x1,y1,w=1.2,h=7,col=D,hc=None):
    a=math.atan2(y1-y0,x1-x0); c,s=math.cos(a),math.sin(a); b=(x1-c*h*.8,y1-s*h*.8)
    return LN([(x0,y0),b],col,w)+G([(x1,y1),(x1-c*h-s*h*.38,y1-s*h+c*h*.38),(x1-c*h+s*h*.38,y1-s*h-c*h*.38)],hc or col)
def SVG(b,s,ox=0,pre=''):
    x,y,w,h=b; return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w*2}" height="{h*2}"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fff"/>{pre}'+(f'<g transform="translate({ox} 0)">{s}</g>' if ox else s)+'</svg>'
def beam(x0,y0,x1,y1,w,f): return LN([(x0,y0),(x1,y1)],'#4a4f63',w+1.5)+LN([(x0,y0),(x1,y1)],f,w)
