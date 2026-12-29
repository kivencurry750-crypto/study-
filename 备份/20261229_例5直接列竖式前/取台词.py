"""从原稿取台词。用 macOS AudioToolbox 在内存中量停顿、口型和时长。"""
from pathlib import Path
import json,re,ctypes as c,audioop,sys
here=Path(__file__).resolve().parent
root=here.parent
def lib(name):
    return c.CDLL('/System/Library/Frameworks/'+name+'.framework/'+name)
cf,a=lib('CoreFoundation'),lib('AudioToolbox')
p,u=c.c_void_p,c.c_uint32
cf.CFURLCreateFromFileSystemRepresentation.restype=p
def pcm(f):
    b=bytes(f)
    url=p(cf.CFURLCreateFromFileSystemRepresentation(None,b,len(b),False))
    ref=p()
    assert a.ExtAudioFileOpenURL(url,c.byref(ref))==0,f
    cf.CFRelease(url)
    class ASBD(c.Structure):
        _fields_=[('rate',c.c_double)]+[(k,u) for k in 'abcdefgh']
    fmt=ASBD(24000,0x6c70636d,12,2,1,2,1,16,0)
    assert a.ExtAudioFileSetProperty(ref,0x63666d74,c.sizeof(fmt),c.byref(fmt))==0
    class Buff(c.Structure):
        _fields_=[('n',u),('pad',u),('ch',u),('size',u),('data',p)]
    data=c.create_string_buffer(24000*2*60)
    count=u(len(data)//2)
    buf=Buff(1,0,1,len(data),c.addressof(data))
    assert a.ExtAudioFileRead(ref,c.byref(count),c.byref(buf))==0
    a.ExtAudioFileDispose(ref)
    return data.raw[:count.value*2]
def measure(path,s):
    raw=pcm(path)
    rms=lambda n:[audioop.rms(raw[i:i+n],2) for i in range(0,len(raw),n)]
    v=rms(480)
    lip=''.join(str(sum(x>y for y in (60,160,460,1100))) for x in rms(3840))
    # 以实际有声区间为权重，在标点附近选最合适的停顿。字内对齐是近似值。
    threshold=max(65,max(v)*.018)
    w=[0]
    for x in v:w.append(w[-1]+(.08 if x<threshold else 1))
    chars=[i for i,x in enumerate(s) if re.match(r'\w',x)]
    times=[0]*len(s)
    active=[i for i,x in enumerate(v) if x>=threshold]
    assert active,path
    gaps=[(i,j) for i,j in zip(active,active[1:]) if j-i>6]
    anchors=[(0,active[0])]
    for k,h in enumerate(chars[1:],1):
        if h==chars[k-1]+1:continue
        options=[(abs(w[j]/w[-1]*len(chars)-k)-min(1.6,(j-i)/24),j) for i,j in gaps if j>anchors[-1][1]+8]
        if options and min(options)[0]<1.1:anchors.append((k,min(options)[1]))
    anchors.append((len(chars),active[-1]+1))
    for (i,x),(j,y) in zip(anchors,anchors[1:]):
        for k in range(i,j):
            target=w[x]+(w[y]-w[x])*(k-i)/(j-i)
            h=min(range(x,y),key=lambda h:abs(w[h]-target)+min(2,v[h]/500))
            times[chars[k]]=h/100
    for i in range(len(s)):
        if i not in chars:times[i]=times[i-1]
    return dict(d=round(len(raw)/48000,3),lip=lip,times=times)
def make(name,code,total):
    src=(root/(name+('_讲解' if name.startswith('练习') else '_讲稿')+'.md')).read_text()
    rows=[None]
    for line in src.splitlines():
        fields=[f.strip() for f in line.strip('|').split('|')]
        if not re.fullmatch(code+r'\d{2,3}',fields[0]):continue
        num,s,scene,title,page=fields
        if num=='D23':s=json.loads((here/'笔算除法1_台词.json').read_text())[34]['s']
        who='汤圆'
        assert num==f'{code}{len(rows):02}'
        file='录音/'+('C34' if num=='D23' else num)+'.mp3'
        rows.append(dict(id=num,who=who,j=who=='包子',s=s,board=title,scene=scene,page=page,file=file,**measure(root/file,s)))
    assert len(rows)==total+1
    with (here/(name+'_台词.json')).open('w') as f:json.dump(rows,f,ensure_ascii=False,indent=1)
    print(code,total,round(sum(x['d'] for x in rows[1:]),2),'秒')
if __name__=='__main__':make(sys.argv[1],sys.argv[2],int(sys.argv[3]))
