# 把年糕 5 张嘴型图的皮肤统一调成和草莓一样，再做成课件小图：年糕零件/身体.png（去背景、半身），嘴1～3.png、眨眼.png。原图不动
# 另存 年糕零件/定稿_全身.jpg 给人看。用法：python3 做零件_年糕.py
import sys,time,urllib.parse,base64,os; sys.dont_write_bytecode=True; B=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,B+'../检查工具'); from chrome import Page
os.makedirs(B+'年糕零件',exist_ok=True)
p=Page('http://localhost:18765/'+urllib.parse.quote('施工方案/人物形象/卡通老师_样图.html'),1300,1000); time.sleep(.5)
p.js("""window.OUT=null;window.ERR='';(async()=>{const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},R={},S=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
// 皮肤：红最多、绿其次、蓝最少，偏橙，够亮。只把发黄的部分往白里提，越靠近底色提得越准
const skin=(d,k)=>{const r=d[k],g=d[k+1],b=d[k+2],s=(r-b)/(r||1),q=(g-b)/((r-b)||1);return S(200,232,r)*S(.06,.13,s)*(1-S(.42,.56,s))*S(.12,.3,q)*(1-S(.72,.86,q))};
const ld=async f=>{const m=new Image();m.src='嘴型_年糕/'+f+'.jpg?x='+Date.now();await m.decode();const c=cv(m.width,m.height),x=c.getContext('2d');x.drawImage(m,0,0);const D=x.getImageData(0,0,c.width,c.height),d=D.data;
for(let y=0,k=0;y<c.height;y++)for(let X=0;X<c.width;X++,k+=4){if(y>1660)break;const w=skin(d,k);if(w){d[k+1]=255-(255-d[k+1])*(1-.17*w);d[k+2]=255-(255-d[k+2])*(1-.165*w)}}x.putImageData(D,0,0);return c};
const b=await ld('闭嘴'),w=b.width,h=b.height;R['定稿_全身']=b.toDataURL('image/jpeg',.92);
const k0=cv(w,h),x=k0.getContext('2d');x.drawImage(b,0,0);const D=x.getImageData(0,0,w,h),d=D.data,bg=new Uint8Array(w*h),ref=[];
for(let y=0;y<h;y++){let r=[0,0,0],n=0;for(let i=0;i<24;i++)for(const X of [i,w-1-i]){const k=(y*w+X)*4;r[0]+=d[k];r[1]+=d[k+1];r[2]+=d[k+2];n++}ref.push(r.map(v=>v/n))}
const near=i=>{const k=i*4,r=ref[i/w|0];return Math.abs(d[k]-r[0])+Math.abs(d[k+1]-r[1])+Math.abs(d[k+2]-r[2])<54},st=[];for(let y=0;y<h;y++)st.push(y*w,y*w+w-1);
while(st.length){const i=st.pop();if(bg[i]||!near(i))continue;bg[i]=1;const X=i%w;if(X)st.push(i-1);if(X<w-1)st.push(i+1);if(i>=w)st.push(i-w);if(i<w*(h-1))st.push(i+w)}
for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=y*w+X;if(bg[i])continue;const n=bg[i-1]+bg[i+1]+bg[i-w]+bg[i+w]+bg[i-w-1]+bg[i-w+1]+bg[i+w-1]+bg[i+w+1];if(n)d[i*4+3]=255*(1-n/9)}
for(let i=0;i<w*h;i++)if(bg[i])d[i*4+3]=0;x.putImageData(D,0,0);const c=cv(876,710);c.getContext('2d').drawImage(k0,0,0,876,1168);R['身体']=c.toDataURL('image/png');
const cut=async(n,f,x,y,w,h,es)=>{const m=await ld(f),k=cv(w,h),g=k.getContext('2d');g.filter='blur(8px)';g.fillStyle='#000';for(const [ex,ey,rx,ry] of es){g.beginPath();g.ellipse(ex-x,ey-y,rx,ry,0,0,7);g.fill()}g.filter='none';g.globalCompositeOperation='source-in';g.drawImage(m,-x,-y);const o=cv(w/2,h/2);o.getContext('2d').drawImage(k,0,0,w/2,h/2);R[n]=o.toDataURL('image/png')};
const M=[746,728,260,180,[[876,822,100,66]]];await cut('嘴1','小张',...M);await cut('嘴2','大张',...M);await cut('嘴3','圆嘴',...M);
await cut('眨眼','眨眼',650,580,460,150,[[758,658,84,54],[1000,658,84,54]]);window.OUT=R})().catch(e=>window.ERR=String(e))""")
for _ in range(150):
    if p.js('!!window.OUT||!!window.ERR'): break
    time.sleep(.2)
print(p.js('window.ERR'),p.err)
for n in p.js('JSON.stringify(Object.keys(OUT))') and ('定稿_全身','身体','嘴1','嘴2','嘴3','眨眼'):
    q=p.js('OUT[%r].length'%n); s=''.join(p.js('OUT[%r].slice(%d,%d)'%(n,i,i+400000)) for i in range(0,q,400000)); f=n if n[-1]=='身' and '.' in n else n+('.jpg' if n.startswith('定稿') else '.png'); d=base64.b64decode(s.split(',')[1]); open(B+'年糕零件/'+f,'wb').write(d); print(f,len(d))
p.close()
