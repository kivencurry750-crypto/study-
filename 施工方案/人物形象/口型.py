# 给一句录音算口型：每 40 毫秒一个数。0 闭嘴 1 小张 2 大张 3 圆嘴。先按 对字.py 找每个字的时间，再看拼音的韵母，声音小的地方闭嘴
import sys,re,json,subprocess; sys.dont_write_bytecode=True; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具')
import 对字; Y=对字.Y
def pinyin(x):   # 整句转拼音（系统自带，不联网），一个汉字对一个音节
    j="ObjC.import('Foundation');JSON.stringify(ObjC.unwrap($(%s).stringByApplyingTransformReverse('Any-Latin; Latin-ASCII',false)))"%json.dumps(' '.join(c if '\u4e00'<=c<='\u9fff' else '|' for c in x))
    return [w.lower() for w in json.loads(subprocess.run(['osascript','-l','JavaScript','-e',j],capture_output=True,text=True,check=True).stdout).split()]
def shape(s):
    f=re.sub(r'^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])','',s)
    if 'a' in f: return 2
    if f[:1] in ('o','u','v') or s[:2] in('wu','yu','ju','qu','xu') or s=='wo': return 3
    return 1
def mouth(f,x):
    P=pinyin(x); assert len(P)==len(x),(len(P),len(x)); r=对字.at(f,x); d=r['d']/1000; e=Y.env(Y.pcm(f)); top=sorted(e)[int(len(e)*.95)]; out=[]
    T=[(p*d,P[i]) for i,p in enumerate(r['f']) if P[i]!='|']
    for k in range(int(d*25)+1):
        t=k*.04; v=max(e[int(t*100):int(t*100)+4] or [0])/top; cur=None
        for a,s in T:
            if a<=t+.02: cur=(a,s)
        if v<.1 or not cur: out.append(0); continue
        a,s=cur
        if s[0] in 'bpm' and t-a<.07: out.append(0); continue
        m=shape(s); out.append(1 if m==2 and (v<.32 or t-a<.05) else m)
    return ''.join(map(str,out))
if __name__=='__main__': print(pinyin(sys.argv[2])); print(mouth(sys.argv[1],sys.argv[2]))
