# -*- coding: utf-8 -*-
# python3 -B 英语看板.py 网页(从项目根算) 输出前缀 [几成 0.85] [起-止]：不播放，直接画出每一句的画面，20 格一张
import sys,time,urllib.parse; from chrome import Page
U,O=sys.argv[1:3]; k=float(sys.argv[3]) if len(sys.argv)>3 else .85; a,b=map(int,sys.argv[4].split('-')) if len(sys.argv)>4 else (1,999)
p=Page('http://localhost:18765/'+urllib.parse.quote(U)+'?x=%d'%time.time(),1500,1180); time.sleep(.8)
p.js("""(()=>{window.G=D.map((d,n)=>[n,d]).filter(([n,d])=>d&&n>=%d&&n<=%d).map(([n,d])=>[n,frame(n,d.d*%g),d.s]);
document.head.insertAdjacentHTML('beforeend','<style>.gg{position:fixed;inset:0;background:#fff;z-index:99999;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;align-content:start}.gg div{border:1px solid #c33;position:relative}.gg b{position:absolute;right:3px;top:0;font:12px sans-serif;color:#06c}.gg svg{width:100%%;height:auto!important;aspect-ratio:900/500;display:block}</style>');
window.PG=i=>{document.querySelector('.gg')?.remove();document.body.insertAdjacentHTML('beforeend','<div class=gg>'+G.slice(i*20,i*20+20).map(([n,h])=>'<div><b>'+n+'</b>'+h+'</div>').join('')+'</div>')}})()"""%(a,b,k))
N=p.js('G.length')
for i in range((N+19)//20): p.js(f'PG({i})'); time.sleep(.3); p.shot(f'{O}{i}.jpg',72)
print(U.split('/')[-1],N,'格',p.err); p.close()
