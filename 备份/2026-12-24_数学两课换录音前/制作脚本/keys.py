# 每个会亮/会出现的词，切 1.6 秒重新听写，看念的是不是它
import json,re,subprocess,os,wave,sys
sys.argv=['x'];from hy import C
src=open('/Users/yulan/测试/三下预习/备份/2026-12-24_平移新画面（等录音）/制作脚本/apply_video.py').read();ns={};exec(src,ns)
N=json.load(open('real.json'));G=json.load(open('new.json'));K={t:g for g,t in G['L'].items()};K.update({t:f'o{i:02}' for i,t in enumerate(G['old'])})
cl=lambda s:C.sub('',s)
def at(t,w):
    n=[v for c,v in zip(t,N[t][0]) if not C.match(c)];p=cl(t).find(cl(w));assert p>=0,(t,w);return n[p]
J=[]
viz={'no-swing':ns['swing'],'no-car':ns['car'],'tr-ask':ns['ask'],'tr-same':ns['same'],'eq-name':ns['eq'],**{f'ship{i}':ns['ships'](i) for i in range(4)}}
sh=ns['NEW']+[b for a,b in ns['E'] if 'eq-name' in b and "s: '" in b][0]
for l in sh.split('\n'):
    m=re.search(r"VIZ\('([\w-]+)'\), s: '([^']*)'",l)
    if m and m[1] in viz:
        for w in dict.fromkeys(re.findall(r'data-[klm]="([^"]+)"',viz[m[1]])):J.append((m[2],w))
f=lambda h:next(t for t in N if t.startswith(h))
for h,ws in [('比一比移动前',['位置变了','形状大小都没变']),('抓住两点',['第一','第二']),('我也说两个：拉开',['拉开抽屉','箱子在传送带']),('这节课我们一起来小结一下。平移',['平移是','横着','平移后','接下来']),('所以题目问的',['问车身','问车轮'])]:
    for w in ws:J.append((f(h),w))
os.makedirs('ff',exist_ok=True);[os.remove('ff/'+x) for x in os.listdir('ff')]
for j,(t,w) in enumerate(J):
    ms=at(t,w);subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',f'g/{K[t]}.mp3','v.wav'],check=True);W=wave.open('v.wav');W.setpos(int(max(0,ms-60)*24));b=W.readframes(int(1.6*24000));z=wave.open(f'ff/{j:03}.wav','wb');z.setnchannels(1);z.setsampwidth(2);z.setframerate(24000);z.writeframes(b'\0'*24000+b+b'\0'*24000);z.close()
o=subprocess.run(['./tr']+sorted('ff/'+x for x in os.listdir('ff')),capture_output=True,text=True).stdout;R={int(b[:3]):b.split('\n')[1] for b in o.split('## ')[1:]}
for j,(t,w) in enumerate(J):print(K[t],'%.1f'%(at(t,w)/1000),w,'|',R.get(j))
