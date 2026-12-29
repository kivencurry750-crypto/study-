# python3 -B 亮几处.py 网页(从项目根算)：每句每 0.1 秒画一次，数同时亮了几处（上方题目、图、算式、文字）；再列出台词里找不到的词
import sys,time,urllib.parse,json; from chrome import Page
p=Page('http://localhost:18765/'+urllib.parse.quote(sys.argv[1])+'?x=%d'%time.time(),900,600); time.sleep(.8)
p.js("window.R=[];window.M=new Set();window.C0=String.prototype.indexOf;1")
p.js("""(()=>{for(let n=1;n<D.length;n++){if(!D[n])continue;const s=D[n].s,o=[];let last='';
 for(let t=0;t<D[n].d;t+=.1){let h=frame(n,t);const top=(h.match(/translate\\([\\d.]+ -31\\)[^>]*><rect[^>]*#ffe58a/g)||[]).length;
 const glow=(h.match(/stroke="#ffb300"/g)||[]).length,all=(h.match(/fill="#ffe58a"/g)||[]).length,gd=(h.match(new RegExp('opacity="1"[^>]*><g opacity="1"[^>]*><rect[^>]*fill="'+gold+'"','g'))||[]).length,til=(h.match(/fill="#fff5ca"/g)||[]).length;
 const eq=all-top;const k=[top,glow,eq,gd,til].join();const ov=(h.match(new RegExp('<ellipse[^>]*fill="'+gold+'"','g'))||[]).length;const m=top+glow+eq+gd+til+ov;if(m>1&&k!==last)R.push([n,+t.toFixed(1),'题目'+top+' 图圈'+glow+' 算式或字'+eq+' 行'+gd+' 底色'+til+' 圈'+ov]);last=m>1?k:''}}})()""")
print('同时亮两处以上：');[print(' ',*r) for r in json.loads(p.js('JSON.stringify(R)'))];print(p.err);p.close()
