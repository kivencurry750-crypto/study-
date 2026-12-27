# python3 -B 物理看图.py 1或2 输出.jpg 画面@时间 …   例：python3 -B 物理看图.py 1 a.jpg n36@.1 n36@.5
import sys,json; from chrome import Page
L,O,*K=sys.argv[1:]; u={'1':'物理第1课_Claude.html','2':'物理第2课_新样式预览.html'}[L]; p=Page(f'http://localhost:18765/新界面预览/{u}?x=1',1600,1150); P='PH'+L
import time
for _ in range(60):
    if p.js("!!(window.PH1||window.PH2)&&!!window.VIDEOS&&document.readyState==='complete'"): break
    time.sleep(.5)
print(p.js("(()=>{const bad=[];for(const s of window.VIDEOS['kx1-l"+L+"'].filter(s=>s.v&&s.v.sc))for(let i=0;i<=12;i++){try{const r=window."+P+".fx({lines:[{sc:s.v.sc,spk:'t',mood:'smile'}]},0,4000+i*700,0,i/12);if(/NaN|undefined/.test(r.props+r.top))bad.push(s.v.sc+' 算错')}catch(e){bad.push(s.v.sc+' '+e.message)}}return JSON.stringify([window.VIDEOS['kx1-l"+L+"'].length,bad])})()"))
p.js("""(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#888;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;align-content:start';let q=0;d.innerHTML="""+json.dumps(K)+""".map(z=>{const[k,a]=z.split('@');q++;const o=window."""+P+""".fx({lines:[{sc:k,spk:'t',mood:'smile'}]},0,5000,0,+a);return '<svg viewBox="0 0 1280 720" style="width:100%;font-family:system-ui">'+o.props.replace(/(id="|url\\(#)/g,'$1z'+q)+'<g transform="translate(640,50)">'+o.top+'</g><rect x="64" y="450" width="100" height="130" opacity=".15"/><rect x="1116" y="450" width="100" height="130" opacity=".15"/><rect y="612" width="1280" height="108" opacity=".25"/><text x="14" y="40" font-size="30">'+z+'</text></svg>'}).join('');document.body.append(d)})()"""); p.shot(O); p.close(); print('错误',p.err)
