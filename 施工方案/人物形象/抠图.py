import sys,time,urllib.parse,base64; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); from chrome import Page
B='/Users/yulan/协作/三下预习/施工方案/人物形象/'; Q=lambda f:'http://localhost:18765/'+urllib.parse.quote('施工方案/人物形象/'+f)
p=Page(Q('卡通老师_样图.html'),1300,1000); time.sleep(.5)
p.js("""window.OUT=0;(async()=>{const im=new Image();im.src='%s';await im.decode();const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);const D=x.getImageData(0,0,w,h),d=D.data,bg=new Uint8Array(w*h);
// 背景：颜色和同一行最左边、最右边接近；脚边影子只是变暗，色调不变
const ref=[];for(let y=0;y<h;y++){let r=[0,0,0],n=0;for(let i=0;i<24;i++)for(const X of [i,w-1-i]){const k=(y*w+X)*4;r[0]+=d[k];r[1]+=d[k+1];r[2]+=d[k+2];n++}ref.push(r.map(v=>v/n))}
const near=(i)=>{const y=i/w|0,k=i*4,r=ref[y];const dr=d[k]-r[0],dg=d[k+1]-r[1],db=d[k+2]-r[2];if(Math.abs(dr)+Math.abs(dg)+Math.abs(db)<54)return true;if(y>h*.9){const s=(d[k]+d[k+1]+d[k+2])/(r[0]+r[1]+r[2]);return s>.5&&s<1.02&&Math.abs(d[k]/s-r[0])+Math.abs(d[k+1]/s-r[1])+Math.abs(d[k+2]/s-r[2])<34}return false};
const st=[];for(let y=0;y<h;y++){st.push(y*w,y*w+w-1)}for(let X=0;X<w;X++)st.push(X,(h-1)*w+X);while(st.length){const i=st.pop();if(bg[i]||!near(i))continue;bg[i]=1;const X=i%%w;if(X)st.push(i-1);if(X<w-1)st.push(i+1);if(i>=w)st.push(i-w);if(i<w*(h-1))st.push(i+w)}
for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=y*w+X;if(bg[i]){d[i*4+3]=0;continue}const n=bg[i-1]+bg[i+1]+bg[i-w]+bg[i+w]+bg[i-w-1]+bg[i-w+1]+bg[i+w-1]+bg[i+w+1];if(n)d[i*4+3]=255*(1-n/9)}
for(let i=0;i<w*h;i++)if(bg[i])d[i*4+3]=0;x.putImageData(D,0,0);window.OUT=c.toDataURL('image/png')})()"""%Q(sys.argv[1]))
for _ in range(40):
    if p.js('!!window.OUT'): break
    time.sleep(.25)
n=p.js('OUT.length'); s=''.join(p.js('OUT.slice(%d,%d)'%(i,i+400000)) for i in range(0,n,400000)); open(B+sys.argv[2],'wb').write(base64.b64decode(s.split(',')[1])); print(n,p.err); p.close()
