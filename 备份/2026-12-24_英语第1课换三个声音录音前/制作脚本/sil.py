import wave,array,math
def sil(p,mn=8):
    a=array.array('h',wave.open(p).readframes(10**9)); H=240
    e=[math.sqrt(sum(x*x for x in a[i:i+H])/H) for i in range(0,len(a)-H,H)]; th=sorted(e)[int(len(e)*.95)]*.06; g=[];st=None
    for i,x in enumerate(e+[1e9]):
        if x<th: st=i if st is None else st
        else:
            if st is not None and i-st>=mn: g.append((st*10,i*10))
            st=None
    return len(a)/24,g
