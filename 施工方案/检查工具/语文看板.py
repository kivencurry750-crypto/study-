# -*- coding: utf-8 -*-
# python3 -B 语文看板.py 网页(从项目根算) 输出前缀 [几成 0.6] [all]：不播放，直接画出有课文板的每一句（写 all 就画全部），24 格一张
import sys,json,time,urllib.parse; from chrome import Page
U,O=sys.argv[1:3]; k=float(sys.argv[3]) if len(sys.argv)>3 else .6; al='all' in sys.argv
p=Page('http://localhost:18765/'+urllib.parse.quote(U)+'?x=%d'%time.time(),1500,1180); time.sleep(.8)
p.js("""(()=>{const st=getComputedStyle(board.querySelector('svg')||board),ff=getComputedStyle(board).fontFamily;window.G=seq.filter(n=>!questions[n]).map(n=>[n,frame(n,D[n].d*%g)]).filter(([n,h])=>%s||h.includes('#f1dfbc'));
document.head.insertAdjacentHTML('beforeend','<style>.gg{position:fixed;inset:0;background:#fff;z-index:99999;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;align-content:start}.gg div{border:1px solid #c33;position:relative}.gg b{position:absolute;right:3px;top:0;font:12px sans-serif;color:#06c}.gg svg{width:100%%;display:block;stroke-linecap:round;stroke-linejoin:round}</style>');
window.PG=i=>{document.querySelector('.gg')?.remove();document.body.insertAdjacentHTML('beforeend','<div class=gg style="font-family:'+ff.replace(/"/g,"'")+'">'+G.slice(i*20,i*20+20).map(([n,h])=>'<div><b>'+n+'</b>'+(h.startsWith('<svg')?h:'<svg viewBox="0 0 1000 560">'+h+'</svg>')+'</div>').join('')+'</div>')}})()"""%(k,'true' if al else 'false'))
N=p.js('G.length'); 
for i in range((N+19)//20): p.js(f'PG({i})'); time.sleep(.25); p.shot(f'{O}{i}.jpg',72)
print(U.split('/')[-1],N,'格',p.err); p.close()
