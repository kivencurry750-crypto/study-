# 量每个单音：分成几遍、每遍多长、前中后的共鸣 F1/F2/F3（女声：r 的 F3 低于约 2200，uː 的 F1 低）
import wave,array,math,subprocess,sys,cmath,os,tempfile
SR=12000
def pcm(o):  # 直接找 data 段，系统转出来的扩展格式 wave 读不了
    b=open(o,'rb').read(); i=12
    while b[i:i+4]!=b'data': n=int.from_bytes(b[i+4:i+8],'little'); i+=8+n+n%2
    n=int.from_bytes(b[i+4:i+8],'little')//2*2; return list(array.array('h',b[i+8:i+8+n]))
def load(p):
    o=tempfile.mktemp('.wav'); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',p,o],check=True); a=pcm(o); os.remove(o); return [(a[i-1]+2*a[i]+a[i+1])/4 for i in range(1,len(a)-1,2)]
def segs(a,th=-45,gap=.3):
    H=120; r=[10*math.log10(sum(v*v for v in a[i:i+H])/H/32768**2+1e-12) for i in range(0,len(a)-H,H)]; o=[];st=None
    for i,x in enumerate(r):
        if x>th: st=i if st is None else st; last=i
        elif st is not None and (i-last)*.01>gap: o.append((st*.01,(last+1)*.01)); st=None
    if st is not None: o.append((st*.01,(last+1)*.01))
    return [x for x in o if x[1]-x[0]>.03]
def lpc(x,p=12):
    n=len(x); x=[(x[i]-.97*x[i-1])*(.54-.46*math.cos(2*math.pi*i/(n-1))) for i in range(1,n)]; n-=1
    R=[sum(x[i]*x[i+k] for i in range(n-k)) for k in range(p+1)]; R[0]=R[0]*1.0001+1e-6; a=[1.0]; e=R[0]
    for i in range(1,p+1):
        k=-sum(a[j]*R[i-j] for j in range(i))/e; b=a+[0.0]; a=[b[j]+k*b[i-j] for j in range(i+1)]; e*=1-k*k
    return a
def formants(x):
    a=lpc(x); n=len(a)-1; z=[(.4+.9j)**k for k in range(n)]
    for _ in range(80):
        for i in range(n):
            v=0
            for c in a: v=v*z[i]+c
            d=1
            for j in range(n):
                if j!=i: d*=z[i]-z[j]
            z[i]-=v/d
    f=[]
    for r in z:
        if r.imag>0:
            F=cmath.phase(r)*SR/2/math.pi; B=-math.log(abs(r)+1e-9)*SR/math.pi
            if F>180 and B<600: f.append(round(F))
    return sorted(f)[:4]
def show(p):
    a=load(p); print('##',os.path.basename(p))
    for s,e in segs(a):
        o=[]
        for q in (.12,.3,.5,.7,.88):
            c=int((s+(e-s)*q)*SR); x=a[max(0,c-180):c+180]; o.append('/'.join(map(str,formants(x)[:3])) if len(x)==360 else '-')
        print(f'  {s:.2f}-{e:.2f} {e-s:.2f}s ',' | '.join(o))
for p in sys.argv[1:]: show(p)
