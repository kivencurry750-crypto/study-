# 把 Q 版 5 张嘴型图做成课件用的小图：Q版零件/身体.png（去背景、半身），嘴1～3.png、眨眼.png（只留嘴或眼睛，边上慢慢变淡）。都缩到一半大
import sys,time,urllib.parse,base64,os; sys.dont_write_bytecode=True; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); from chrome import Page
B=os.path.dirname(os.path.abspath(__file__))+'/'; os.makedirs(B+'Q版零件',exist_ok=True)
p=Page('http://localhost:18765/'+urllib.parse.quote('施工方案/人物形象/卡通老师_样图.html'),1300,1000); time.sleep(.5)
p.js("""window.OUT=null;(async()=>{const ld=async f=>{const m=new Image();m.src=f;await m.decode();return m},CUT=1420,cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},R={};
const b=await ld('Q版_去背景.png'),c=cv(876,CUT/2);c.getContext('2d').drawImage(b,0,0,876,1168);R['身体']=c.toDataURL('image/png');
const cut=async(n,f,x,y,w,h,es)=>{const m=await ld('嘴型_Q版/'+f+'.jpg'),k=cv(w,h),g=k.getContext('2d');g.filter='blur(8px)';g.fillStyle='#000';for(const [ex,ey,rx,ry] of es){g.beginPath();g.ellipse(ex-x,ey-y,rx,ry,0,0,7);g.fill()}g.filter='none';g.globalCompositeOperation='source-in';g.drawImage(m,-x,-y);const o=cv(w/2,h/2);o.getContext('2d').drawImage(k,0,0,w/2,h/2);R[n]=o.toDataURL('image/png')};
const M=[754,678,260,190,[[884,768,108,74]]];await cut('嘴1','小张',...M);await cut('嘴2','大张',...M);await cut('嘴3','圆嘴',...M);
await cut('眨眼','眨眼',660,510,460,180,[[773,603,88,66],[1000,603,88,66]]);window.OUT=R})()""")
for _ in range(60):
    if p.js('!!window.OUT'): break
    time.sleep(.2)
for n in ('身体','嘴1','嘴2','嘴3','眨眼'): d=base64.b64decode(p.js('OUT[%r]'%n).split(',')[1]); open(B+f'Q版零件/{n}.png','wb').write(d); print(n,len(d))
print(p.err); p.close()
