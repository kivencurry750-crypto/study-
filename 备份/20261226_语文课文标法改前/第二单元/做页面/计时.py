"""用 afinfo 读秒数。只取 MPEG-2 单声道帧头后的全局增益，不解码音频。
参照原音.py 的分句做法，优先把句末放在较长的停顿，区间内按发声音节插值。"""
import re, subprocess
def timing(f,s):
    info=subprocess.check_output(['afinfo',str(f)],text=True)
    d=float(re.search(r'estimated duration: ([.\d]+)',info)[1])
    b=f.read_bytes()[int(re.search(r'audio data file offset: (\d+)',info)[1]):]
    vol=[]
    while b[:2]==b'\xff\xf3' and len(b)>12 and b[3]>>6==3:
        size=3*[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160,0][b[2]>>4]+((b[2]>>1)&1)
        if not size or b[2]&12!=4:break
        vol.append((int.from_bytes(b[7:9],'big')>>2)&255)
        b=b[size:]
    if abs(len(vol)*.024-d)>.2:vol=[166]*round(d/.024)
    amp=[max(0,min(4,(v-146)//6)) for v in vol]
    lip=''.join(str(max(amp[int(i/.024):int((i+.08)/.024)] or [0])) for i in [j*.08 for j in range(int(d/.08)+1)])
    sound=[i for i,v in enumerate(amp) if v] or [0,len(vol)-1]
    spans=[(a+1,b) for a,b in zip(sound,sound[1:]) if b-a>4]
    segments=re.findall(r'[^，。！？、：；…—]+[，。！？、：；…—]*[”’》]*',s)
    if ''.join(segments)!=s:segments=[s]
    def syll(x):return bool(re.match('[一-龥a-zA-Z0-9]',x))
    ns=[max(1,sum(map(syll,t))) for t in segments]
    left,right=sound[0],sound[-1]+1
    def voiced(a,b):return b-a-sum(y-x for x,y in spans if x>=a and y<=b)
    avg=voiced(left,right)/sum(ns)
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
                err=voiced(l,z)/avg-count
                penalty=err**2/(1+count*.22)+sum(min(6,(y-x)/6) for x,y in bounds[m+1:j])
                penalty+=sum(2 if re.search('[。！？]',u) else .45 for u in segments[k:i-1])
                if z!=right and re.search('[。！？]',segments[i-1]):penalty+=max(0,1.4-(w-z)/7)
                if cost+penalty<best[0]:best=cost+penalty,path+[(k,i,l,z)]
            if best[1]:dp[i,j]=best
    times=[]
    for k,i,l,z in dp[len(ns),len(bounds)-1][1]:
        letters=''.join(segments[k:i])
        active=[x for x in range(l,z) if not any(a<=x<b for a,b in spans)]
        ix=0
        for ch in letters:
            t=active[min(len(active)-1,int(ix*len(active)/sum(ns[k:i])))] if active else l
            if ix==sum(ns[k:i]):t=z
            ix+=syll(ch)
            times.append(round(min(max(0,t*.024-.024),d),3))
    # 讲稿要求同一条音频内稍停的地方，只选已经与标点匹配的低增益区。
    slots=[]
    for k,i,l,z in dp[len(ns),len(bounds)-1][1][:-1]:
        end=next(y for x,y in spans if x==z)
        if end-z>=6:
            slots.append((''.join(segments[:i]),round(z*.024+.018,3),round(end*.024-.054,3)))
    return dict(s=s,d=round(d,4),c=times,lip=lip,slots=slots)
