# -*- coding: utf-8 -*-
# python3 -B 数学看板.py 网页(从项目根算) 输出前缀 [编号,编号|all]：不播放，每句画开头、中间、末尾三幅（3成、65%、95%），一张 12 格
import sys,time,urllib.parse; from chrome import Page
U,O=sys.argv[1:3]; w=sys.argv[3] if len(sys.argv)>3 else 'all'
p=Page('http://localhost:18765/'+urllib.parse.quote(U)+'?x=%d'%time.time(),1500,1180); time.sleep(.8)
p.js("""(()=>{const w=%r;const ns=Object.keys(D).map(Number).filter(n=>n>0&&D[n]&&(w=='all'||w.split(',').includes(String(n))));window.G=[];for(const n of ns)for(const k of [.3,.65,.95]){let h='';try{h=frame(n,D[n].d*k)}catch(e){h='<text x=20 y=80 font-size=30>'+e+'</text>'}G.push([n+' '+k,h])}
document.head.insertAdjacentHTML('beforeend','<style>.gg{position:fixed;inset:0;background:#fff;z-index:99999;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start}.gg>div{border:1px solid #c33;position:relative}.gg b{position:absolute;right:3px;top:0;font:12px sans-serif;color:#06c}.gg svg{width:100%%;height:auto!important;aspect-ratio:1000/560;display:block}</style>');
window.PG=i=>{document.querySelector('.gg')?.remove();document.body.insertAdjacentHTML('beforeend','<div class=gg>'+G.slice(i*12,i*12+12).map(([n,h])=>'<div><b>'+n+'</b>'+(h.startsWith('<svg')?h:'<svg viewBox="'+(document.querySelector('#board svg,.board svg')?.getAttribute('viewBox')||'0 0 1000 560')+'">'+h+'</svg>')+'</div>').join('')+'</div>')}})()"""%w)
N=p.js('G.length')
for i in range((N+11)//12): p.js(f'PG({i})'); time.sleep(.3); p.shot(f'{O}{i}.jpg',72)
print(U.split('/')[-1],N,'格',p.err); p.close()
