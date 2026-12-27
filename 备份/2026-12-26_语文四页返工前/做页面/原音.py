"""用 macOS 本机 AudioToolbox 在内存解码。10ms 音量谷匹配标点，区间内按音节插值。"""
import ctypes as c, audioop, os, re
P,I,U=c.c_void_p,c.c_int,c.c_uint
cf=c.CDLL('/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation')
au=c.CDLL('/System/Library/Frameworks/AudioToolbox.framework/AudioToolbox')
cf.CFURLCreateFromFileSystemRepresentation.restype=P
class Format(c.Structure):
    _fields_=[('sr',c.c_double)]+[(k,U) for k in 'abcdefgh']
class Buffer(c.Structure):
    _fields_=[('n',U),('channels',U),('size',U),('ptr',P)]
def decode(f):
    b=os.fsencode(f.resolve())
    url=P(cf.CFURLCreateFromFileSystemRepresentation(None,b,len(b),0))
    a=P()
    err=au.ExtAudioFileOpenURL(url,c.byref(a))
    cf.CFRelease(url)
    if err: raise ValueError((f,err))
    try:
        tag=lambda t:int.from_bytes(t.encode(),'big')
        fmt=Format(24000,tag('lpcm'),12,2,1,2,1,16,0)
        err=au.ExtAudioFileSetProperty(a,tag('cfmt'),c.sizeof(fmt),c.byref(fmt))
        if err: raise ValueError(err)
        raw=bytearray()
        while True:
            buf=c.create_string_buffer(48000)
            bl=Buffer(1,1,len(buf),c.addressof(buf))
            frames=U(24000)
            err=au.ExtAudioFileRead(a,c.byref(frames),c.byref(bl))
            if err: raise ValueError((err,f))
            if not frames.value: break
            raw+=buf.raw[:frames.value*2]
        return raw
    finally: au.ExtAudioFileDispose(a)

def timing(f,s):
    raw=decode(f)
    d=len(raw)/48000
    vol=[audioop.rms(raw[j:j+480],2) for j in range(0,len(raw),480)]
    lip=''.join(str(min(4,round(max(vol[i:i+8])/410))) for i in range(0,len(vol),8))
    sound=[i for i,a in enumerate(vol) if a>max(85,max(vol)*.022)]
    spans=[(a+1,b) for a,b in zip(sound,sound[1:]) if b-a>7]
    # 以发声时间作为横轴，避免长停顿把之后的词推早。
    segments=re.findall(r'[^，。！？、：；…——]+[，。！？、：；…——]*[”’》]*',s)
    assert ''.join(segments)==s, (f,segments)
    def syll(x):return bool(re.match('[一-龥a-zA-Z0-9]',x))
    ns=[max(1,sum(map(syll,t))) for t in segments]
    left,right=sound[0],sound[-1]+1
    def voiced(a,b):return b-a-sum(y-x for x,y in spans if x>=a and y<=b)
    avg=voiced(left,right)/sum(ns)
    # 允许无停顿的逗号合并。优先将较长的停顿和句末对齐。
    bounds=[(left,left)]+spans+[(right,right)]
    dp={(0,0):(0,[])}
    for j,(z,w) in enumerate(bounds[1:],1):
        for i in range(1,len(ns)+1):
            if (i==len(ns))!=(z==right):continue
            best=(1e8,[])
            for (k,m),(cost,path) in list(dp.items()):
                if k>=i or m>=j:continue
                count=sum(ns[k:i])
                l=bounds[m][1]
                err=(voiced(l,z)/avg-count)
                penalty=err**2/(1+count*.22)+sum(min(6,(y-x)/14) for x,y in bounds[m+1:j])
                penalty+=sum(2 if re.search('[。！？]',u) else .45 for u in segments[k:i-1])
                if z!=right and re.search('[。！？]',segments[i-1]):penalty+=max(0,1.4-(w-z)/17)
                if cost+penalty<best[0]:best=cost+penalty,path+[(k,i,l,z)]
            if best[1]:dp[i,j]=best
    times=[]
    for k,i,l,z in dp[len(ns),len(bounds)-1][1]:
        letters=''.join(segments[k:i])
        active=[x for x in range(l,z) if not any(a<=x<b for a,b in spans)]
        ix=0
        for ch in letters:
            if syll(ch) or ch in '“‘《':
                t=active[min(len(active)-1,int(ix*len(active)/sum(ns[k:i])))] if active else l
                ix+=syll(ch)
            else:t=z if ix==sum(ns[k:i]) else (times[-1]*100 if times else l)
            times.append(round(min(t/100,d),3))
    return dict(s=s,d=round(d,4),c=times,lip=lip)

