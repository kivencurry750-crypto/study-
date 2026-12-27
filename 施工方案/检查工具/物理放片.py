# python3 -B 物理放片.py 1或2 输出文件夹 目录名 句数：从目录里那一段开始放，记每句开始的时间，每句说到四成和快说完时各存一张图
import sys,json,time,os; from chrome import Page
L,O,C,N=sys.argv[1:]; N=int(N); os.makedirs(O,exist_ok=True); u={'1':'物理第1课_Claude.html','2':'物理第2课_新样式预览.html'}[L]
p=Page(f'http://localhost:18765/新界面预览/{u}?x=4#kx1',1280,800); J=p.js
for _ in range(60):
    if J("document.querySelectorAll('[data-vid=talk]').length>1"): break
    time.sleep(.5)
SH=json.loads(J(f"JSON.stringify(window.VIDEOS['kx1-l{L}'].map(s=>s.q?null:[s.v?.sc,s.s,(window.KX_AUD_MS[(window.KX_AUD[s.sp]||'').split('/').pop()]||0)/1000]))")); D={x[0]:x for x in SH if x}
J("document.querySelectorAll('[data-vid=talk]')["+str(int(L)-1)+"].click()"); time.sleep(1.5); J("document.querySelector('#v0')?.click()"); time.sleep(.6); J("document.querySelector('[data-m=ch]').click()"); time.sleep(.3)
J("[...document.querySelectorAll('#vmenu button')].find(b=>b.textContent.includes("+json.dumps(C)+")).click()"); time.sleep(.2)
i0=next(i for i,x in enumerate(SH) if x and json.loads(J("JSON.stringify(window.VIDEOS['kx1-l"+L+"'][%d].c)"%i))==C); W=[x for x in SH[i0:] if x][:N]; clean="s=>s.replace(/[\\s：，。！？、“”]|汤圆|饺子/g,'')"
norm=lambda s:''.join(c for c in s.replace('汤圆：','').replace('饺子：','') if '\u4e00'<=c<='\u9fff'); t0=time.time(); res=[]; end=t0+sum(x[2] for x in W)+len(W)*1.5+15; k=0; st=None; got=0
while time.time()<end and k<=len(W):
    sub=norm(J("document.querySelector('#vsub').textContent")); now=time.time()
    if k<len(W) and sub and sub in norm(W[k][1]) and (k==0 or sub not in norm(W[k-1][1])): st=now; got=0; res.append([W[k][0],round(now-t0,1),W[k][2]]); k+=1
    if st:
        x=W[k-1]; e=now-st
        for g,f in ((0,.4),(1,.93)):
            if got==g and e>=x[2]*f: p.shot(f'{O}/{k:02d}_{x[0]}_{g+1}.jpg',70); got=g+1; break
        if k==len(W) and got==2: break
    time.sleep(.08)
gap=[[a[0],round(b[1]-a[1]-a[2],1)] for a,b in zip(res,res[1:])]; print(C,'放到',len(res),'/',len(W),'句间停顿',gap,'没声音',[x[0] for x in W if not x[2]],'报错',p.err); p.close()
