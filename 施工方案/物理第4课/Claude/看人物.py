# 带人物的真画面：python3 看人物.py 输出前缀 f02@.9 …
import sys; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); sys.dont_write_bytecode=True
from chrome import Page; import urllib.parse,json,time
p=Page('http://localhost:18765/'+urllib.parse.quote('新界面预览/物理第4课_Claude.html')+'#kx1',1500,1130)
try:
    for _ in range(30):
        if p.js('!!(window.PH4&&PH4.check)'): break
        time.sleep(.5)
    L=sys.argv[2:]
    for i in range(0,len(L),12):
        p.js("""(L=>{document.getElementById('GG')?.remove();const g=document.createElement('div');g.id='GG';g.style.cssText='position:fixed;inset:0;z-index:99999;background:#444;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start';document.body.append(g);
        L.forEach(x=>{const [sc,lp]=x.split('@'),d=document.createElement('div');d.className='vstage ph2';d.style.cssText='position:relative;aspect-ratio:16/9;overflow:hidden;height:auto;width:100%;min-height:0';d.innerHTML='<div class="vsub">'+x+'</div>';g.append(d);PH2.mount(d,{sc,spk:'t',lp:()=>+(lp||1),talk:()=>false})})})("""+json.dumps(L[i:i+12])+")"); time.sleep(1.2); p.shot(f'{sys.argv[1]}{i//12}.jpg',75)
    print(p.err)
finally: p.close()
