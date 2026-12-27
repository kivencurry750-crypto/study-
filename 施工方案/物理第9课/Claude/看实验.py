# 真的点一遍三个实验和播放器截图。用法：python3 看实验.py 输出前缀
import sys; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); sys.dont_write_bytecode=True
from chrome import Page; import urllib.parse,json,time
o=sys.argv[1]; U='http://localhost:18765/'+urllib.parse.quote('新界面预览/物理第9课_Claude.html')
p=Page(U+'#kx1-l9-lab',1280,760)
try:
    for _ in range(40):
        if p.js("!!document.querySelector('[data-lab]')"): break
        time.sleep(.5)
    p.shot(o+'lab0.jpg',70)
    CL="""(()=>{const X=PH9.X(),s=document.querySelector('.lb-st svg'),m=s.getScreenCTM(),go=(x,y)=>{const a={clientX:x*m.a+m.e,clientY:y*m.d+m.f,bubbles:true,pointerId:1};s.dispatchEvent(new PointerEvent('pointerdown',a));s.dispatchEvent(new PointerEvent('pointerup',a))};%s})()"""
    for key in ('box','chair','baby'):
        p.js(f"PH9.openLab('{key}',()=>{{}})"); time.sleep(.8); p.shot(o+key+'0.jpg',70); n=1; t0=time.time(); wrong=False
        while time.time()-t0<75:
            if key=='six':
                st=p.js("JSON.stringify([PH9.X().S.n,PH9.X().S.ok,PH9.X().S.end,PH9.X().S.q])"); a=json.loads(st)
                if a[3]: break
                if not a[1] and not a[2]:
                    W=[0,1,0,1,0,1][a[0]]
                    if not wrong: p.js(CL%f"go({440+320*(1-W)},705)"); wrong=True; time.sleep(.4); p.shot(o+'six_wrong.jpg',70)
                    p.js(CL%f"go({440+320*W},705)"); time.sleep(.3)
                    if a[0] in (2,5): p.shot(o+f'six{a[0]}.jpg',70)
            else:
                r=p.js(CL%"const c=X.cue();if(X.S.q)return 'q';if(c){go(c[6]||c[4],c[7]||c[5]);return 'c'}return ''")
                if r=='q': break
                if r=='c' and n<6: time.sleep(.9); p.shot(o+key+f'{n}a.jpg',70); time.sleep(1.4); p.shot(o+key+f'{n}b.jpg',70); n+=1
            time.sleep(.3)
        time.sleep(.5); p.shot(o+key+'_q.jpg',70); print(key,'做到问题',round(time.time()-t0),'秒',p.js("document.querySelectorAll('.lb-ak button').length"),'个选项')
        for k in range(2):
            p.js("(()=>{const K=[...document.querySelectorAll('.lb-ak button')];const w=K[%d];w&&w.click()})()"%{'box':[1,1],'chair':[1,0],'baby':[0,1]}[key][k]); time.sleep(8 if k==0 else 6)
        print(' 结束语',p.js("document.querySelector('.lb-ak')?.innerText")); p.js("history.back()"); time.sleep(.6)
    print('报错',p.err)
finally: p.close()
