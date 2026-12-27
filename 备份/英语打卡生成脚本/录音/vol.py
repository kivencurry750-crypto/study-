import json,subprocess,wave,array,math,sys
def lev(b):
    open('l2/c.mp3','wb').write(b); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1','l2/c.mp3','l2/c.wav'],check=True)
    w=wave.open('l2/c.wav'); a=array.array('h',w.readframes(w.getnframes())); n=480
    r=[sum(x*x for x in a[i:i+n])/n for i in range(0,len(a)-n,n)]; v=[x for x in r if x>150**2]
    return round(10*math.log10(sum(v)/len(v)/32768**2),1), round(20*math.log10(max(map(abs,a))/32768),1), round(len(a)/24,0)
def fs(b): return {6:144,8:192}[b[2]>>4]  # 每帧字节数：第 1 批 48k，第 2 批 64k
def gain(b,k):
    b=bytearray(b)
    for i in range(0,len(b),fs(b)):
        assert b[i]==0xff and b[i+1]==0xf3,(i,b[i:i+2]); v=int.from_bytes(b[i+4:i+13],'big'); sh=72-38; g=(v>>sh)&255
        if g: v+= k<<sh; assert g+k<256
        b[i+4:i+13]=v.to_bytes(9,'big')
    return bytes(b)
