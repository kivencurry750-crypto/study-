import wave,array,math,cmath,sys
def rd(p):
    w=wave.open(p); return array.array('h',w.readframes(w.getnframes()))
def lpc(x,o):
    n=len(x); r=[sum(x[i]*x[i+k] for i in range(n-k)) for k in range(o+1)]
    if r[0]==0: return None
    a=[1.0]+[0]*o; e=r[0]
    for i in range(1,o+1):
        k=-(r[i]+sum(a[j]*r[i-j] for j in range(1,i)))/e
        b=a[:]; 
        for j in range(1,i): b[j]=a[j]+k*a[i-j]
        b[i]=k; a=b; e*=1-k*k
    return a
def formants(x,fs=8000):
    x=[(x[i]-.95*x[i-1])*(.54-.46*math.cos(2*math.pi*i/(len(x)-1))) for i in range(1,len(x))]
    a=lpc(x,10)
    if not a: return []
    S=[]
    for f in range(150,3600,20):
        z=cmath.exp(-2j*math.pi*f/fs); S.append((f,1/abs(sum(c*z**k for k,c in enumerate(a)))))
    return [S[i][0] for i in range(1,len(S)-1) if S[i][1]>S[i-1][1] and S[i][1]>S[i+1][1]][:4]
for p in sys.argv[1:]:
    n,_,rg=p.partition(':'); a=rd(f'n/{n}.wav'); a=[(a[i]+a[i+1])/2 for i in range(0,len(a)-1,2)]
    s,e=(float(v) for v in rg.split('-')) if rg else (0,len(a)/8000)
    print('##',n,rg)
    t=s
    while t+.03<e:
        i=int(t*8000); x=a[i:i+240]; l=10*math.log10(sum(v*v for v in x)/240/32768**2+1e-9)
        zc=sum(1 for q in range(1,240) if x[q]*x[q-1]<0)
        print(f'{t:.2f} {l:5.0f} z{zc:3d}',formants(x) if l>-32 else ''); t+=.04
