import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物

import re
S=HERE+''; O=_o.environ.get('SHIKAN','/Users/yulan/测试/三下预习/shikan.html')
h=open(W+'www/off.html',encoding='utf8').read()
head="""<script>/* 试看页：学习记录只放在内存里，关掉就没了，不碰孩子的真记录 */
(()=>{const m=new Map(),api={getItem:k=>m.has(k+'')?m.get(k+''):null,setItem:(k,v)=>{m.set(k+'',v+'')},removeItem:k=>{m.delete(k+'')},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}};
for(const n of ['localStorage','sessionStorage'])Object.defineProperty(window,n,{configurable:true,value:api});if(window.localStorage!==api)throw new Error('试看页没有隔离好');history.replaceState(null,'','#en1-map');})();</script>
"""
go="""addEventListener('load',()=>setTimeout(()=>{const u=UNITS.find(x=>x.id==='en1'),l=u.lessons[0],a=laySteps(l).filter(s=>s.sec&&s.day===1).map(s=>s.id),f=[];eyeRun(u,[...f,...a.filter(i=>!f.includes(i))].map(i=>l.id+':'+i))},300));
"""
k='function eyeRun(u, ids) {'; assert h.count(k)==1; h=h.replace(k,go+k)
i=h.index('<head>')+6; h=h[:i]+'\n'+head+h[i:]
h=re.sub(r'<title>.*?</title>','<title>打卡新画面试看</title>',h,count=1)
open(O,'w',encoding='utf8').write(h)
