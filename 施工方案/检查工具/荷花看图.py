# python3 -B 荷花看图.py 输出文件夹：先查每一幅有没有画错，再把新画面拼成几张图
import sys,json; from chrome import Page
O=sys.argv[1]; p=Page('http://localhost:18765/施工方案/样课_Codex/语文/语文荷花_Codex.html',1400,1000)
print(p.js("""(()=>{const bad=[];for(const n of seq){if(qa(n))continue;for(let i=0;i<=14;i++){try{const a=frame(n,D[n].d*i/14);if(/NaN|undefined/.test(a)){bad.push(n+' 算错');break}}catch(e){bad.push(n+' '+e.message);break}}}return JSON.stringify([seq.length,total/60,bad])})()"""))
ns=json.loads(p.js("JSON.stringify(seq.filter(n=>n>62&&!qa(n)))"))
for i in range(0,len(ns),12):
    p.js("""(()=>{document.getElementById('SH')?.remove();const d=document.createElement('div');d.id='SH';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#888;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start;font-family:'+getComputedStyle(board).fontFamily;d.innerHTML="""+json.dumps(ns[i:i+12])+""".map(n=>'<svg viewBox="0 0 1000 560" style="width:100%;background:#fffdf7">'+frame(n,D[n].d)+'<text x="960" y="30" font-size="24" fill="blue">'+n+'</text></svg>').join('');document.body.append(d)})()"""); p.shot(f'{O}/new{i//12}.jpg')
p.close(); print('错误',p.err)
