# python3 -B 翻知识卡.py 课号 网页文件名 输出夹：逐张看知识卡的问和答，截图拼图；再跑一次 PHn.check()
import sys,time,os,json,urllib.parse; from chrome import Page
n,f,O=sys.argv[1:4]; os.makedirs(O,exist_ok=True); p=Page('http://localhost:18765/'+urllib.parse.quote('新界面预览/'+f)+'#kx1',1280,760); im=[]
def w(x):
    for _ in range(40):
        if p.js(x): return
        time.sleep(.3)
w(f'!!(window.PH{n}&&PH{n}.check)'); c=json.loads(p.js(f'JSON.stringify(PH{n}.check())')); print('画面',c.get('画面'),'有问题',c.get('有问题'),'缺声音',len(c.get('缺声音',[])))
p.js("localStorage.setItem('yuxi-kxread','0')"); p.js(f"location.hash='#kx1-l{n}-sum'"); time.sleep(1.5); B="[...document.querySelectorAll('button')].filter(b=>b.offsetParent)"
p.js(B+".find(b=>/开始/.test(b.innerText))?.click()"); time.sleep(.4)
for i in range(16):
    a=f'{O}/{i:02d}.jpg'; p.shot(a,60); im.append(a); t=p.js(B+".map(b=>b.innerText.trim()).join('|')")
    r=p.js("(()=>{const b="+B+",k=b.find(b=>/翻|看答案/.test(b.innerText)&&!b.disabled)||b.find(b=>/下一张|完成/.test(b.innerText)&&!b.disabled);if(!k)return '';const s=k.innerText;k.click();return s})()"); time.sleep(.45)
    if not r: print('停在',t); break
print('报错',p.err); p.close(); import 拼图; 拼图.go(im,O+'/大图')
