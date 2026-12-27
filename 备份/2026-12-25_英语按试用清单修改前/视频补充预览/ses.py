import wave,array,math,json
s=open('py/seg.py').read(); s=s[:s.index("for i in ('ee'")]; exec(s)
def rdw(f):
    w=wave.open(f); return array.array('h',w.readframes(w.getnframes()))
def segs(a,th=-48,gap=.22,H=120):
    r=[10*math.log10(sum(v*v for v in a[i:i+H])/H/32768**2+1e-9) for i in range(0,len(a)-H,H)]
    o=[];st=None;last=None
    for i,x in enumerate(r):
        if x>th:
            if st is None: st=i
            last=i
        elif st is not None and (i-last)*H/24000>gap: o.append((st*H/24000,(last+1)*H/24000)); st=None
    if st is not None: o.append((st*H/24000,(last+1)*H/24000))
    return [(round(x,3),round(y,3),round(max(r[int(x*200):int(y*200)+1]),0)) for x,y in o]
