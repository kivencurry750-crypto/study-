# 做一遍小测和知识卡，看课中小题背景、目录、播放。用法：python3 看课后.py 输出前缀 quiz|sum|vid
import sys; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); sys.dont_write_bytecode=True
from chrome import Page; import urllib.parse,json,time
o,k=sys.argv[1:3]; U='http://localhost:18765/'+urllib.parse.quote('新界面预览/物理第8课_Claude.html')
H={'quiz':'#kx1-l8-quiz','sum':'#kx1-l8-sum','vid':'#kx1-l8-talk'}[k]
p=Page(U+'#kx1',1280,760)
def wait(x,n=40):
    for _ in range(n):
        if p.js(x): return True
        time.sleep(.4)
    return False
try:
    wait('!!(window.PH8&&PH8.check)'); print('步骤',p.js("JSON.stringify(UNITS.find(u=>u.id==='kx1').lessons.find(l=>l.id==='l8').steps.map(s=>[s.id,s.type]))")); p.shot(o+'mulu.jpg',70)
    H='#kx1-l8-'+p.js("UNITS.find(u=>u.id==='kx1').lessons.find(l=>l.id==='l8').steps.find(s=>s.type==='%s').id"%{'quiz':'quiz','sum':'kxsum','vid':'video'}[k]); p.js("location.hash='%s'"%H); time.sleep(2)
    if k=='quiz':
        p.js("localStorage.setItem('yuxi-kxread','0')"); p.js("[...document.querySelectorAll('button')].find(b=>/开始|做题/.test(b.innerText)&&b.offsetParent)?.click()"); time.sleep(1); bad=[]
        for i in range(9):
            if not wait("!!document.querySelector('.qz-o button')",10): bad.append((i,'没题')); break
            q=p.js("document.querySelector('.qz-q p').innerText"); a=p.js("UNITS.find(u=>u.id==='kx1').lessons.find(l=>l.id==='l8').steps.find(s=>s.type==='quiz').qs[%d].a"%i)
            if i in (1,7): p.js("document.querySelectorAll('.qz-o button')[%d].click()"%((a+1)%3)); time.sleep(.3); p.shot(o+f'q{i}_x.jpg',70)
            p.js("document.querySelectorAll('.qz-o button')[%d].click()"%a); time.sleep(.3)
            if '答对' not in (p.js("document.querySelector('.qz-f').innerText") or ''): bad.append((i,q))
            p.shot(o+f'q{i}.jpg',70); p.js("document.querySelector('#qn').click()"); time.sleep(.3)
        time.sleep(.5); p.shot(o+'qend.jpg',70); print('答错的',bad,p.js("document.querySelector('.sc-pg')?.innerText"))
    if k=='sum':
        p.shot(o+'s0.jpg',70); print(p.js("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText).join('|')")[:400])
    if k=='vid':
        p.js("location.hash='kx1'"); time.sleep(1); p.js("(()=>{const u=UNITS.find(x=>x.id==='kx1'),l=u.lessons.find(x=>x.id==='l8');watch(u,l,l.steps.find(s=>s.id==='talk'))})()"); time.sleep(4)
        for n in range(3): print(p.js("JSON.stringify([document.querySelector('#vsub')?.innerText,document.querySelector('#vtm')?.innerText,document.querySelector('#vtip')?.innerText])")); p.shot(o+f'v{n}.jpg',70); time.sleep(7)
    print('报错',p.err)
finally: p.close()
