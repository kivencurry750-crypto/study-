# 去掉洋红底、裁到边、缩小，存成 配图/叶公动画/透明_*.png
import sys,time,urllib.parse,base64,os;sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具');os.chdir(sys.path[0]);from chrome import Page
B='/Users/yulan/协作/三下预习/施工方案/第二单元/语文/配图/叶公动画/';Q=lambda f:'http://localhost:18765/'+urllib.parse.quote('施工方案/第二单元/语文/'+f)
p=Page(Q('三课新讲法_方案.html'),900,700);time.sleep(.5)
for n,H in (('龙头',620),('龙尾',560),('飞龙',560),('叶公_开心',640),('叶公_吓跑',640)):
    p.js("window.OUT=0;(async()=>{const im=new Image();im.src='%s';await im.decode();const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);const D=x.getImageData(0,0,w,h),d=D.data;let a=w,b=h,e=0,f=0;for(let i=0;i<w*h;i++){const k=i*4;let m=(Math.min(d[k],d[k+2])-d[k+1])/255,A=m<.12?1:Math.max(0,1-(m-.02)/.9);if(A<.06)A=0;if(A>0&&A<1){d[k]=Math.min(255,Math.max(0,(d[k]-(1-A)*255)/A));d[k+2]=Math.min(255,Math.max(0,(d[k+2]-(1-A)*255)/A));d[k+1]=Math.min(255,d[k+1]/A)}d[k+3]=A*255;if(A>.3){const X=i%%w,Y=i/w|0;a=Math.min(a,X);e=Math.max(e,X);b=Math.min(b,Y);f=Math.max(f,Y)}}x.putImageData(D,0,0);const W=e-a+1,Hh=f-b+1,s=Math.min(1,%d/Hh),o=document.createElement('canvas');o.width=Math.round(W*s);o.height=Math.round(Hh*s);const y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,a,b,W,Hh,0,0,o.width,o.height);window.SZ=[o.width,o.height];window.OUT=o.toDataURL('image/png')})()"%(Q('配图/叶公动画/'+n+'.png'),H))
    for _ in range(40):
        if p.js('!!window.OUT'):break
        time.sleep(.2)
    L=p.js('OUT.length');s=''.join(p.js('OUT.slice(%d,%d)'%(i,i+400000)) for i in range(0,L,400000));open(B+'透明_'+n+'.png','wb').write(base64.b64decode(s.split(',')[1]));print(n,p.js('SZ'),L)
p.close()
