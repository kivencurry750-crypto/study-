# -*- coding: utf-8 -*-
# python3 -B 找空白.py 网页(从项目根算)…：不播放，每 0.25 秒画一次，列出黑板上（除题目条外）空着超过 1 秒的地方
import sys,time,urllib.parse; from chrome import Page
# 加 标题 两字：黑板上只有标题也算空
M='标题' in sys.argv
for U in [a for a in sys.argv[1:] if a!='标题']:
    p=Page('http://localhost:18765/'+urllib.parse.quote(U)+'?x=%d'%time.time(),1200,800); time.sleep(.8)
    r=p.js("""(()=>{const M="""+str(M).lower()+""";const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:900px;visibility:hidden';document.body.append(box);const out=[];
for(const n of Object.keys(D).map(Number).filter(n=>n>0&&D[n])){let st=-1;const end=D[n].d;for(let t=0;t<=end+.24;t+=.25){let e=false;
 if(t<=end){box.innerHTML=frame(n,t);const v=box.querySelector('svg');if(v){const top=v.viewBox.baseVal.y;e=![...v.querySelectorAll('text,rect,circle,ellipse,path,line,image,polygon')].some(x=>{let o=1;for(let q=x;q&&q!==v;q=q.parentElement)o*=+(q.getAttribute('opacity')??1);if(o<.1)return false;const b=x.getBoundingClientRect(),vb=v.getBoundingClientRect(),k=vb.width/v.viewBox.baseVal.width,y=(b.bottom-vb.top)/k+top;const has=typeof INFO!=='undefined'&&INFO.some(([a,b])=>n>=a&&n<=b);return b.width>0&&y-top>(M?135:has?50:0)})}}
 if(e&&st<0)st=t;if(!e&&st>=0){if(t-st>=1)out.push([n,st,+t.toFixed(2)]);st=-1}}}return JSON.stringify(out)})()""")
    print(U.split('/')[-1],r,p.err); p.close()
