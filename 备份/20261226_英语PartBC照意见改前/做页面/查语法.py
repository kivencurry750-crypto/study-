import sys,json,urllib.parse; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具')
from chrome import Page
for U in sys.argv[1:]:
    p=Page('about:blank'); h=open('../'+U,encoding='utf-8').read(); js=h[h.rindex('<script>')+8:h.rindex('</script>')]
    print(U,p.js("(()=>{try{new Function(%s);return '语法对'}catch(e){return String(e)}})()"%json.dumps(js))); 
    r=p.cmd('Runtime.compileScript',expression=js,sourceURL='x',persistScript=False); print(json.dumps(r,ensure_ascii=False)[:500]); p.close()
