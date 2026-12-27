import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
s=open(W+'www/off.html',encoding='utf8').read()
i=s.rindex('</body>') if '</body>' in s else len(s)
s=s[:i]+'''<script>(()=>{const q=new URLSearchParams(location.search).get('go');if(!q)return;const [id,sel,ex]=q.split('~');setTimeout(async()=>{localStorage.clear();eval.call(window,await(await fetch('t2.js')).text());await __boot();await __go(id);const iv=setInterval(()=>{if(document.querySelector(sel)){clearInterval(iv);setTimeout(()=>{window.__hold=1},+ex||0)}},50);},900)})()</script>'''+s[i:]
open(W+'www/one.html','w',encoding='utf8').write(s)
