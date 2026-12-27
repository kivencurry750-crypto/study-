# python3 -B 数学停顿.py 网页(从项目根算)…：算每句最后一样字出来后，到下一句还剩几秒，列出不到 1.4 秒的
import sys,time,json,urllib.parse; from chrome import Page
for u in sys.argv[1:]:
    p=Page('http://localhost:18765/'+urllib.parse.quote(u)+'?z=%d'%time.time(),1280,760); time.sleep(.8)
    r=json.loads(p.js("""JSON.stringify(Object.keys(D).map(Number).filter(i=>i>0&&D[i]).map(i=>{const d=D[i].d,f=t=>{try{return frame(i,t).replace(/<[^>]*>/g,'').replace(/\\s+/g,'')}catch(e){return ''}},b=f(d);let t=d;while(t>0&&d-t<2&&f(t-.1)===b)t-=.1;return[i,+(d-t+gap(i)).toFixed(1)]}).filter(x=>x[1]<1.4))"""))
    print(u.split('_')[-1][:-5],'不够的',r,p.err); p.close()
