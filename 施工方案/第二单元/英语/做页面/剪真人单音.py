# python3 -B 剪真人单音.py：从 kevin 给的视频里剪缺的 7 个音，再拼 8 个词（只留本机，不上传）
import sys,wave,array;sys.path.insert(0,'../../第一单元/英语/做页面')
from 音频 import pcm,SR
B='/private/tmp/claude-501/s/004896622624/scratchpad/sp/'
a=pcm(B+'a.wav');V={n:pcm(B+f'n2/{n}.wav') for n in (10,15,17,21,22,25)}
# 音=(来源,开始秒,长,峰值,前留,后留)
T=dict(th=(V[10],38.255,.19,5000,.005,.0),sh=(V[22],42.23,.18,11000,.01,.0),ch=(V[15],52.05,.25,11000,.02,.03),
 ture=(V[21],181.225,.235,20000,.0,.0),ng=(V[17],35.83,.29,15000,.0,.03),or_=(V[25],25.06,.40,20000,.01,.1),er=(V[21],41.24,.38,20000,.02,.09),
 h=(a,62.51,.24,8000,.04,.09),i=(a,69.37,.14,20000,.04,.09),n=(a,105.04,.31,18000,.04,.09),m=(a,98.36,.26,18000,.04,.09),
 p=(a,118.37,.17,10000,.04,.09),u=(a,151.93,.15,20000,.04,.09),o=(a,111.4,.14,20000,.04,.09),l=(a,91.13,.26,20000,.04,.09),
 t=(a,145.26,.13,10000,.04,.09),k=(a,83.87,.15,10000,.04,.09),s=(a,138.51,.26,9000,.04,.09))
def cut(z,s,d,pk,b,e):
    x=[float(q) for q in z[int((s-b)*SR):int((s+d+e)*SR)]];n=int(.012*SR);k=int(.03*SR)
    for i in range(n): x[i]*=i/n
    for i in range(k): x[-1-i]*=i/k
    m=max(map(abs,x));return [q*pk/m for q in x]
def save(n,x):
    w=wave.open(f'参考发音_单音/{n}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(array.array('h',[int(q) for q in x]).tobytes());w.close()
_cut=cut
def ture():   # 不拉长：picture 里的 ch ＋ 老师单独念的 er 的后半段（自然收尾），只接一处
    c=[float(q) for q in V[21][int(181.222*SR):int(181.312*SR)]];e=[float(q) for q in V[21][int(41.375*SR):int(41.70*SR)]]
    m=max(map(abs,e));e=[q*17000/m for q in e];m=max(map(abs,c[:int(.075*SR)]));c=[q*8500/m for q in c[:int(.082*SR)]]
    w=int(.012*SR);n=int(.05*SR)
    for i in range(w): c[i]*=i/w
    for i in range(int(.025*SR)): e[i]*=i/int(.025*SR)
    for i in range(n): e[-1-i]*=i/n
    return c[:-w]+[c[len(c)-w+i]*(1-i/w)+e[i] for i in range(w)]+e[w:]
def cut(*q): return ture() if q==T['ture'] else _cut(*q)
z=[0.0]*int(.28*SR);pad=[0.0]*int(.05*SR)
S7=dict(th='th',sh='sh',ch='ch',ture='ture',ng='ng',or_='or',er='er')
for n,f in S7.items(): save(f,pad+cut(*T[n])+pad)
save('ture_乙',pad+_cut(V[21],210.045,.225,20000,.0,.0)+pad)   # 另一遍 picture，原声不动
W=dict(thin='th i n',short='sh or_ t',much='m u ch',picture='p i k ture',long='l o ng',sing='s i ng',her='h er')
LAB=dict(thin='th　i　n',short='sh　or　t',much='m　u　ch',picture='p　i　c　ture',long='l　o　ng',sing='s　i　ng',her='h　er')
for w,p in W.items(): save(w+'_单音',z+sum((cut(*T[k])+z for k in p.split()),[]))
s=open('真人单音_试听.html',encoding='utf-8').read()
if '补齐的 7 个音' not in s:
    k='<h2>点一个听一个</h2>';assert s.count(k)==1
    b='<h2>这次补齐的 7 个音</h2>'+''.join(f'<button data-f="{f}">{t}</button>' for f,t in (('th','th'),('sh','sh'),('ch','ch'),('ture','ture'),('ng','ng'),('or','or'),('er','er')))+'<p>th 是 thin 开头的音，sh 是 short 开头的音，ch 是 much 末尾的音，ture 是 picture 末尾的音，ng 是 long 末尾的音，or 是 short 中间的音，er 是 her 末尾的音。</p><h2>用真人单音拼 7 个词</h2>'+''.join(f'<button data-f="{w}_单音">{LAB[w]}</button>' for w in W)
    s=s.replace(k,b+'<h2>之前的单音</h2>')
    s=s.replace('<h2>新视频里找到的 4 个音</h2>','<h2>上次找到的 4 个音</h2>');open('真人单音_试听.html','w',encoding='utf-8').write(s)
