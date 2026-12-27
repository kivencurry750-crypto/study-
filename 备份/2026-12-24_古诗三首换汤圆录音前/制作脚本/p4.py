# 亮的时间改按录音里实际念到的时间；开头不再整页变灰；“集”换水彩图
import re,json,base64,sys,os
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; sys.path.insert(0,W+'nr'); sys.path.insert(0,W); os.chdir(W)
from hy import C,times,y,B
P='/Users/yulan/测试/三下预习/'
X=json.load(open('nr/all.json')); N=json.load(open('nr/real.json'))
OV=[('这一段最要紧','掠”。',1),('写“闲”','间”。',1),('“沾”碰的是水，所以是三点水。米','立”，所',0),('先读准字音。鸳鸯','融”，是',0),('读的时候，前面两','前面两个',0),('迟日江山丽。“迟日','太阳好像',0),('再找地点','就是沙滩',0),('先读准字音。惠崇','叫蒌蒿',0),('花刚开','叫早春',0),('读的时候，前面四','前面四个',0),('前两首写春天','这回天天',0),('小溪泛尽','一直到了',0),('添得黄鹂','多了几声',0),('竹外桃花三两枝，春江','正是河豚',0),('注意看这个','字。',0)]
OLD={}
for k,t,d,a in X:
    o,_,_=times(y,t); OLD[t]=o
for h,w,_ in OV:
    ts=[t for t in N if t.startswith(h)]; assert ts,h
    for t in ts:
        if w not in t: continue
        n=N[t]; o=OLD[t]; i=t.rindex(w) if h.startswith('小溪')or h.startswith('写')or h.startswith('这一段') else t.index(w); d=o[i]-n[i]
        if abs(d)<250: continue
        n[i]=round(o[i])
        z=i
        while z and C.match(t[z-1]): z-=1; n[z]=n[i]
        for j in range(i+1,len(n)): n[j]=max(n[j],n[i]) 
        for j in range(i-1,-1,-1): n[j]=min(n[j],n[i])
def conv(t,ms,off=0):
    o=OLD[t]; q=min(range(len(t)),key=lambda q:abs(o[q]-ms-off)); assert abs(o[q]-ms-off)<200,(t[:10],ms); return max(0,N[t][q]-off)
def patch(s,log=True):
    def r(a,b):
        nonlocal s; assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
    m=re.search(r'(?m)^window\.YUXI_RDT = (\{.*\});$',s); R=json.loads(m[1]); ch=0
    for t,v in R.items():
        v['t']=[round(q/10) for c,q in zip(t,N[t]) if not C.match(c)]
        for x in v.get('i',[]):
            q=conv(t,x[0],120) if x[0]>0 else 0
            if abs(q-x[0])>250: ch+=1; log and print('卡片',t[:8],x[0],'→',q,x[1])
            x[0]=q
    s=s[:m.start(1)]+json.dumps(R,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
    for k in('yw1-l1','yw1-l2'):
        a=s.index("\n'%s': [\n"%k); e=s.index("\n],",a); b=s[a:e]
        for t in N:
            for q in ('"','\''):
                p=b.find('s%s: '%('"' if q=='"' else '')+q+t+q)
                if p<0: continue
                ln=b.rfind('\n',0,p); le=b.find('\n',p); le=len(b) if le<0 else le; L=b[ln:le]; mm=re.search(r'cue"?: (\[\[.*\]\])',L)
                if not mm: continue
                cu=json.loads(mm[1]); 
                # 四格页和新页面的时间写的时候提前了一点，这里按同样的提前量换
                for x in cu:
                    o=OLD[t]; off=min((0,120,-0),key=lambda f:min(abs(v-x[0]-f) for v in o)); z=conv(t,x[0],off)
                    if abs(z-x[0])>250: ch+=1; log and print('高亮',t[:8],x[0],'→',z,x[1])
                    x[0]=z
                L2=L[:mm.start(1)]+json.dumps(cu,ensure_ascii=False)+L[mm.end(1):]; b=b[:ln]+L2+b[le:]
        s=s[:a]+b+s[e:]
    log and print('改动处',ch)
    r("        o.t = at(o.rawPos);\n        o.el.classList.add('cd-dim');","        o.t = at(o.rawPos);")
    m=re.search(r'(?m)^\(window\.YUXI_YP \|\|= \{\}\)\.ji = .*$',s); assert m
    v=[600,512,'<defs><clipPath id="jiClip"><rect width="600" height="512" rx="14"/></clipPath></defs><g clip-path="url(#jiClip)"><image href="data:image/jpeg;base64,'+base64.b64encode(open('yp/ji.jpg','rb').read()).decode()+'" width="600" height="512"/></g>','水彩小鸟停在树枝上']
    s=s[:m.start()]+'(window.YUXI_YP ||= {}).ji = '+json.dumps(v,ensure_ascii=False)+';'+s[m.end():]
    return s
