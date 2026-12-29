# 草莓半身图：把头发两侧细发丝中间夹着的白底变透明。读 Q版零件/身体_有白块.png，写 Q版零件/身体.png
import sys,time,urllib.parse,base64,os; sys.dont_write_bytecode=True; B=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,B+'../检查工具'); from chrome import Page
p=Page('http://localhost:18765/'+urllib.parse.quote('施工方案/人物形象/卡通老师_样图.html'),900,800); time.sleep(.4)
print(p.js("""(async()=>{const m=new Image();m.src='Q版零件/身体_有白块.png';await m.decode();const w=m.width,h=m.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(m,0,0);const D=x.getImageData(0,0,w,h),d=D.data,F=new Uint8Array(w*h),log=[],wh=i=>d[i*4+3]>120&&Math.min(d[i*4],d[i*4+1],d[i*4+2])>222&&Math.max(d[i*4],d[i*4+1],d[i*4+2])-Math.min(d[i*4],d[i*4+1],d[i*4+2])<14;
for(let s=0;s<w*h;s++){if(F[s]||!wh(s))continue;const q=[s];F[s]=1;let sx=0,sy=0;for(let n=0;n<q.length;n++){const i=q[n];sx+=i%w;sy+=i/w|0;for(const j of [i-1,i+1,i-w,i+w])if(j>=0&&j<w*h&&!F[j]&&wh(j)){F[j]=1;q.push(j)}}
const X=sx/q.length,Y=sy/q.length;if(q.length>25&&(X<312&&Y<560||X>585||Y<92)){log.push([X|0,Y|0,q.length]);for(const i of q){d[i*4+3]=0;for(const j of [i-1,i+1,i-w,i+w])if(!wh(j)&&d[j*4+3]>0){const l=(d[j*4]+d[j*4+1]+d[j*4+2])/765;if(l>.45)d[j*4+3]*=1-l*.8}}}}
x.putImageData(D,0,0);window.OUT=c.toDataURL('image/png');window.LOG=JSON.stringify(log)})()"""))
for _ in range(40):
    if p.js('!!window.OUT'): break
    time.sleep(.2)
print(p.js('LOG'),p.err); n=p.js('OUT.length'); s=''.join(p.js('OUT.slice(%d,%d)'%(i,i+400000)) for i in range(0,n,400000)); open(B+'Q版零件/身体.png','wb').write(base64.b64decode(s.split(',')[1])); p.close()
