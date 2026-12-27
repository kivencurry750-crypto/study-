const lesson={title:'剪纸',key:'sx1-l4',pages:'第 7 页',topic:'试一试',end:34,ex:[[135,146,'四个纸人围一圈']],
 ch:[[1,'两个纸人'],[4,'准备材料'],[6,'对折和画线'],[12,'剪出一个纸人'],[15,'对折验证'],[18,'长纸对折两次'],[21,'女孩的画法'],[223,'为什么从折痕画'],[25,'头和手的位置'],[130,'剪出两个纸人'],[34,'小结']],
 sequences:{'-1':[1,2,3,4,5,6,7,8,9,10,11,12,213,214,15,16,17,18,19,220,221,222,21,223,224,225,226,228,229,230,24,25,26,27,28,129,130,131,32,33,34],
  0:[135,36,137,38,39,40,41,42,143,144,45,146]},
 wait:{},q:{},gaps:{12:.76,214:1.2,130:.74,143:.7,144:1.4,146:1.2,220:.9,221:.9,222:1.2,225:1,226:1.2,229:.8,230:1.4,32:1.5,34:1.5}};
const mint='#79d6d1',light='#c7f2ec',edge='#267d84',dark='#176673';
const cream='#ffe9a5',yellow='#ffce4a',azure='#73bbf5',ice='#c5e5ff';
const keep=(x,y,u,v)=>seg(x,y,u,v,'#00834d',8);
const curve=points=>'M'+points.map(v=>v.join(' ')).join('L');
function palm(){
 return '<g class="sleeve">'+box(-32,146,68,500,'#659dd8',navy,4)+pathD('M-29 145L-32 115C-45 95 -55 76 -58 64Q-59 52 -47 57L-31 73L-33 13C-33 -3 -17 -4 -16 10L-13 64L-12 48Q-10 36 3 43L6 59Q6 40 21 49L24 64Q26 50 37 60Q49 80 32 116L33 145Z','#ffdfbd','#9c6550',3)+pathD('M-30 76Q-11 76 -10 98M-29 122Q-4 128 28 120','none','#cea07a',2)+box(-33,131,70,31,'#84b9ee',navy,6)+'</g>'
}
function pencil(){
 return rotate(pathD('M0 0L-9 -27V-119H9V-27Z','#fbd973',navy,2)+pathD('M0 0L-9 -27H9Z','#ffe0ba',navy,2)+pathD('M0 0L-3 -9H3Z',ink,ink)+box(-9,-131,18,17,paper,navy,3,2),35)
}
function shears(a=10){
 const half=pathD('M-6 2L-5 -75Q0 -86 5 -75L6 4L-5 45L-13 43Z','#d1deea',navy,2)+oval(-12,58,13,23,'white',red,8);
 return rotate(half,-a)+rotate(scale(half,-1),a)+dot(0,0,7,'#ffdb70',navy,2)
}
function trace(a,f){
 let lens=a.slice(1).map(([x,y],i)=>Math.hypot(x-a[i][0],y-a[i][1]));
 let remain=lens.reduce((s,v)=>s+v,0)*f;
 let b=[a[0]],angle=0;
 for(let i=0;i<lens.length;i++){
  let [x,y]=a[i],[xx,yy]=a[i+1],q=clamp(remain/lens[i]);
  angle=Math.atan2(yy-y,xx-x)*180/pi;
  b.push([mix(x,xx,q),mix(y,yy,q)]);remain-=lens[i];if(remain<=0)break
 }
 return {line:curve(b),point:b.at(-1),angle}
}
// 以半幅为单位。三段剪线连同保留的折边，正好分出成品和三块余纸。
function templateJ(triangle){
 const r=triangle?43:51,top=triangle?34:6,y=triangle?136:122,b=y+29;
 const u=triangle?y:150,v=triangle?b:150;
 const head=Array.from({length:43},(_,i)=>[r*Math.sin(i*2.94/42),top+r*(1-Math.cos(i*2.94/42))]);
 head.push([10,y]);
 const arm=[[10,y],[u,y]],low=[[v,b],[63,b]];
 const body=[[63,b],[63,219],[37,219],[37,270],[48,266],[61,265],[71,268],[78,277],[79,300]];
 const leg=[[12,300],[12,219],[0,219]];
 const cuts=[[...head,arm[1]],[low[0],...body],leg];
 const contour=cuts.flat();
 const pieces=[cuts[0].concat(triangle?[[0,0]]:[[150,0],[0,0]]),
   cuts[1].concat([[triangle?300:150,300]]),leg.concat([[0,300]])];
 return {top,y,b,u,v,cuts,parts:[head,arm,low,body,leg],pieces,shape:curve(contour)+'Z',
   sheet:triangle?'M0 0L300 300H0Z':'M0 0H150V300H0Z'}
}
const stripJ=templateJ(false),wedgeJ=templateJ(true);
const polyJ=(d,c)=>pathD(d,c,edge,1.8);
const halfJ=(c=mint)=>polyJ(stripJ.shape,c);
const childJ=(c=mint)=>halfJ(c)+scale(halfJ(c),-1);
const pairJ=(hot=false)=>put(-150,0,childJ(yellow))+put(150,0,childJ(azure))+
 (hot?keep(0,122,0,151)+ring(0,137,24):'');
function pointJ(x,y,v){
 return v>0?put(x+19,mix(530,y,v),palm(),.77):''
}
function levelsJ(focus=0){
 const order=[1,4,3,2],colors=[cream,azure,ice,yellow];
 const L=focus===1?blue:navy,R=focus===2?blue:navy;
 const turn=(d,c)=>pathD(d,'none',c,9);
 let s=turn('M0 0A75 75 0 0 0 0 150',L)+turn('M0 50A25 25 0 0 0 0 100',L)+turn('M210 100A25 25 0 0 1 210 150',R);
 s+=list(4,i=>{
  let y=i*50,to=i===0?-11:y;
  return seg(0,y,210,to,navy,16)+seg(0,y,210,to,colors[i],12)+
    dot(100,y-(i===0?5:0),19,colors[i],navy,2)+text(100,y-(i===0?5:0),order[i],25,navy)
 });
 return put(563,198,text(84,-78,'从侧面看',30,navy)+s+
  text(14,220,'新折痕',25,L)+text(165,220,'老折痕',25,R)+text(207,-42,'开口',25,R))
}
// 每片的变换同时用于原纸、剪过的轮廓和剪线。余弦为纸宽的投影，正弦表示翻起的高度。
const hingeJ=v=>Math.cos(pi*v),riseJ=v=>.16*Math.sin(pi*v);
function matrixJ([a,b,c,d,x,y],body){
 return g(body,1,'matrix('+[a,b,c,d,x,y].join(' ')+')')
}
function drawJ(z,step,t,d){
 const ramp=(a,b)=>smooth((t/d-a)/(b-a));
 const f=step===-1?[ramp(0,.28),ramp(.28,.4),ramp(.43,.55),ramp(.55,.84),ramp(.86,1)]:
   [step>0?1:ramp(.13,.92),step>1?1:step===1?ramp(.03,.41):0,step>1?1:step===1?ramp(.55,.94):0,
    step>2?1:step===2?ramp(.05,.76):0,step>2?1:step===2?ramp(.79,.98):0];
 let strokes='',tool='';
 z.parts.forEach((pts,i)=>{
   if(!f[i])return;
   const {point:[x,y],line}=trace(pts,f[i]);
   strokes+=pathD(line,'none',ink,3.6,'7 6');
   if(f[i]<1)tool=put(x,y,rotate(pencil(),y<98?72:24),.66)
 });
 return strokes+tool
}
function keepJ(z,hand,body){
 return (hand?keep(z.u,z.y,z.v,z.b):'')+(body?keep(0,z.top,0,219):'')
}
function cutJ(z,c,t,periods,hand){
 let traces='',tool='',scraps='';
 z.cuts.forEach((line,i)=>{
   const [a,b]=periods[i],frac=clamp((t-a)/(b-a)),fall=clamp((t-b)/.61);
   if(fall<1){
     const piece=pathD(curve(z.pieces[i])+'Z',c,fall?edge:'none',1.7);
     scraps+=put((i===2?-36:48)*fall,440*fall*fall,rotate(piece,fall*(i===2?24:-13),55,150),1,1-fall**3)
   }
   if(frac<1)traces+=pathD(curve(line),'none',ink,3.6,'7 6');
   if(frac>0&&frac<1){
    const {point:[x,y],line:done,angle}=trace(line,frac);
    traces+=pathD(done,'none',dark,3);
    const opening=6+5*Math.sin(t*21);
    tool=put(x,y,rotate(put(0,40*Math.cos(rad(opening)),shears(opening),.5),angle+90))
   }
 });
 return scraps+traces+keepJ(z,hand,hand||z===stripJ&&c===light)+tool
}
// 右半向左翻，打开时走同一条轨迹。纸人从右折痕起笔。
function singleJ(n,t){
 const {p,d,on}=scene(n,t);
 let f=n===6?p('右边','压平'):n===7?1-.14*(p(.6,2)-p(3.4,4.7)):
   n===13?1-p('捏住','数数'):n===14?0:n===15?p('沿原来','看看'):n===16?1-p('摊开','让两边'):1;
 let s='',cut=n>=12,z=stripJ;
 let left=scale(polyJ(cut?z.shape:z.sheet,mint),-1);
 let right=matrixJ([hingeJ(f),-riseJ(f),0,1,0,0],polyJ(cut?z.shape:z.sheet,f>.5?light:mint));
 s+=left+right;
 if(n===7||n===6&&f===1)s+=seg(0,0,0,300,blue,5);
 if(n>=8&&n<=11)s+=scale(drawJ(z,n-8,t,d),-1);
 if(n===11)s+=g(ring(-37,259,44),on('一条腿'));
 if(n===12)s+=scale(cutJ(z,light,t,[[1.05,4.5],[4.8,8.1],[8.36,9.58]],false),-1);
 if(n===13)s+=g(keepJ(z,false,true),1-p(0,2));
 if(n===14)s+=g(ring(-40,282,26)+ring(40,282,26),p(.1,.5));
 if(n===16)s+=g(seg(0,-16,0,319,blue,4,'9 6'),p('折痕所在','对称轴'));
 let x=450+75*f*1.09;
 return put(x,120,s,1.09)+(n===6?pointJ(x+4,410,p(d-1.6,d-.82)-p(d-.52,d)):n===7?pointJ(x+6,301,p(5,6)-p(8.3,9.4)):'' )
}
// 长纸的原点在 2、3 之间。z 是从新折痕量起的距离。
// 1、4 初始在各自的外端，第一次翻右半张，第二次翻左边两层。
function longJ(a,b,cut=false,wrong=false,numbers=0,lift=0){
 const A=hingeJ(a),B=hingeJ(b),z=stripJ;
 const planes=[
   [-B,-riseJ(b),0,1,-150,0],
   [1,0,0,1,-150,0],
   [-A,riseJ(a),0,1,150*A,-150*riseJ(a)-lift],
   [a===1?-B:A,-riseJ(a)-riseJ(b),0,1,150*A,-150*riseJ(a)-lift]
 ];
 // 在第一次折好时 3、4 在上。第二次翻转后 1 在 4 上，4 在 3 上。
 const order=b>.5?[1,2,3,0]:[1,0,2,3];
 const colors=[b>.5?cream:yellow,yellow,a>.5?ice:azure,(a>.5)!==(b>.5)?ice:azure];
 return order.map(i=>{
   let shape=polyJ(cut?z.shape:z.sheet,colors[i]);
   if(wrong)shape=put(150,0,scale(shape,-1));
   let [m,h,,,x,y]=planes[i];
   return matrixJ(planes[i],shape)+(numbers&&Math.abs(m)>.25?g(text(x+75*m,y+75*h+150,i+1,42,navy),numbers):'')
 }).join('')
}
function longSceneJ(n,t){
 const {p,d,on}=scene(n,t),z=stripJ;
 const bad=n===123||n===124;
 let a=n===18?p('右边','压平'):n===32?1-p('拉着','打开'):n===124?1-p(.05,1.26):1;
 let b=n===18?0:n===19?p('左边','对齐'):n===131?1-p(2.1,4.9):n===123?1-p(d+.56,d+1.65):n===124?0:n===32?0:1;
 // 随折叠平滑移到左侧，腾出右边放截面图。展开时反向移回。
 const k=1.04,x=mix(450,345,a),y=123;
 const stack=n===131?p(5,6):n===32?1-p(.6,4.5):0;
 const numbers=n===18||n===19?1:n===120?1-p(0,2):0;
 const cut=[130,131,32,124].includes(n)||n===123&&t>=2.4;
 let s=longJ(a,b,cut,bad,numbers,16*stack);
 if(!cut&&b===1)s+=seg(-150,0,-150,300,blue,4);
 if(n===18||n===19)s+=g(seg(0,0,0,300,blue,4)+dot(0,0,7,red),a);
 const left=body=>put(-150,0,body),right=body=>scale(body,-1);
 if(n===123&&t<d+.56)s+=right(t<2.4?drawJ(z,-1,t,2.4):cutJ(z,cream,t,[[2.4,4.03],[4.16,5.87],[6,6.56]],false));
 if(n>=25&&n<=28||n===129){
   s+=left(drawJ(z,n-25,t,d));
   if(n>=26)s+=g(left(keepJ(z,true,false)),n===26?p(d*.9,d):1)
 }
 if(n===130)s+=left(cutJ(z,cream,t,[[1.4,5.12],[5.45,8.05],[8.31,10.06]],true));
 if(n===131||n===32)s+=g(keep(0,122,0,151),1-b);
 let main=put(x,y,s,k),side='';
 if(n===19||n===120||n===21||n===123||n===124||n>=25&&n<=27||n===129||n===130){
   let focus=n===120?(t<1.7?0:t<9?1:2):bad||n===21||n===129?2:1;
   let visible=n===19?p('对齐',d):n===123?1-p(d+.52,d+1.3):n===124?0:1;
   side=g(topPanelJ(focus),visible);
   if(n===21)side+=g(rightPreviewJ(x,y,k),p('这样画'));
   if(n===120){
     let leftCue=p(1.7,2.4)-p(8,8.8),rightCue=p(9.2,10)-p(13.7,d);
     side+=pointJ(474,284,leftCue)+pointJ(810,337,rightCue)
   }
   if(n===129)side+=pointJ(x+5,y+156*k,p(1,2)-p(8.8,9.9))
 }
 if(n===123||n===124){
   side+=text(n===123?235+215*p(d+.56,d+1.65):450,468,'从右边画起',28,red);
   if(n===124){
     side+=g(box(292,109,316,342,'none',green,18,4),p(1.26,1.62)-p(3.42,3.92))+
       g(box(123,109,161,342,'none',red,18,4)+box(616,109,161,342,'none',red,18,4),p(3.99,4.5))
   }
 }
 if(n===28){
   let v=p(1.4,4.6);
   side=put(661,201,put(-150-34*v,0,childJ(yellow))+put(150+34*v,0,childJ(azure)),.61)+
    g(text(661,433,'手分开了',31,red),v)
 }
 if(n===131||n===32){
   let show=n===131?1-p(0,1):p(4,4.9);
   side=g(levelsJ(1),n===131?show:0)+
     g(put(645,151,childJ(yellow),.42)+text(645,116,'1 和 2',27,navy)+put(645,324,childJ(azure),.42)+text(645,292,'3 和 4',27,navy),
       n===131?p(4.8,5.8):1-p(4.1,5.2))
 }
 return main+side
}
function rightPreviewJ(x,y,k){
 return put(x,y,scale(drawJ(stripJ,3,1,1),-1),k,.62)
}
// 正方形只定义一个八分之一。以纸中心为原点，沿 x=y 交换坐标，
// 再分别关于两条坐标轴镜像。折起时绕相应折线投影，打开复用同一组矩阵。
function productJ([a,b,c,d,e,f],[h,i,j,k,l,m]){
 return [a*h+c*i,b*h+d*i,a*j+c*k,b*j+d*k,a*l+c*m+e,b*l+d*m+f]
}
function squareJ(bottom,right,diag,turn,cut,overlay='',showDot=true,lit=-1){
 const z=wedgeJ,co=-Math.cos(pi*turn),si=-Math.sin(pi*turn);
 const spin=[co,si,-si,co,0,0],panels=[],xs=[],ys=[];
 for(const diagonal of [0,1]){
   let halves=[];
   for(const east of [0,1]){
     const pair=[];
     for(const south of [0,1]){
       const u=east?-hingeJ(right):1,v=south?-hingeJ(bottom):1;
       const m=diagonal?(1-hingeJ(diag))/2:1,h=diagonal?riseJ(diag)*.52:0;
       const across=[m,1-m,1-m,m,0,0];
       const axes=[u,east?riseJ(right):0,0,v,0,0];
       // 转半圈只在三次折好后进行。斜折抬起距离与到斜线的距离成正比。
       const mat=productJ(spin,productJ(axes,across));
       mat[1]+=h;mat[3]-=h;
       const [a,b,c,d]=mat;
       for(const [x,y] of [[0,0],[0,300],[300,300]]){
        xs.push(a*x+c*y);ys.push(b*x+d*y)
       }
       const group=diagonal?(east?1:3):(south?2:0);
       const fill=group===lit?gold:diag===1&&turn===1||a*d-b*c<0?light:mint;
       pair.push(matrixJ(mat,polyJ(cut?z.shape:z.sheet,fill)))
     }
     halves.push(...(east&&right>.5?pair.reverse():pair))
   }
   panels.push(...(diagonal&&diag>.5?halves.reverse():halves))
 }
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 const k=Math.min(1.09,345/Math.max(w,h));
 let s=panels.join('');
 if(!cut){
   const corner=(x,y)=>[co*x-si*y,si*x+co*y];
   if(bottom===1&&diag===0)s+=seg(...corner(0,0),...corner(300,0),blue,4);
   if(right===1)s+=seg(0,0,...corner(0,300),blue,4);
   if(diag>0)s+=seg(0,0,...corner(300,300),blue,4,'8 6')
 }
 s+=overlay;
 if(showDot)s+=dot(0,0,9/k,'#e02f30','white',2/k);
 return put(450-(x+w/2)*k,274-(y+h/2)*k,s,k)
}
function tryJ(n,t){
 const {p,on,d}=scene(n,t),z=wedgeJ;
 if([135,45,146].includes(n)){
   const lit=n===45&&t<5?Math.floor(4*t/5):-1;
   return squareJ(0,0,0,0,true,'',false,lit)
 }
 if([36,137,38,39,144].includes(n)){
  const up=n===144?p(0,.8)-p(d-.7,d-.05):n===36?p('先把'):n===39?1-p('斜折边',d):1;
  const o={a:n===36?p('先把',d-.4):n===144?1-p('全部',d-.7):1,b:n===36?0:n===137?p('再把','现在是'):n===144?1-p('再打开','最后'):1,
   c:n===38?p('左下角','压出'):n===39?1:n===144?1-p('先打开','再打开'):0,r:n===39?p('转一转','尖角朝上'):n===144?1-p(0,'先打开'):0};
  return tableJ({...o,tilt:pi/2-.75*up,yaw:.18*up,cut:n===144,center:n!==144})+(n===144?'':text(450,477,'红点是纸的中心',26,red))
 }
 let a=1,b=1,c=1,r=1,cut=false,extra='',center=true;
 if(n===36){a=p('先把',d-.4);b=c=r=0}
 if(n===137){b=p(.08,2.55);c=r=0}
 if(n===38){c=p('左下角','压出');r=0}
 if(n===39)r=p('转一转','尖角朝上');
 if(n>=40&&n<=42){
   extra=drawJ(z,n-40,t,d);
   if(n>=41)extra+=g(keepJ(z,true,false),n===41?p(d*.91,d):1)
 }
 if(n===143){
   cut=true;center=t<5.87;
   extra=cutJ(z,light,t,[[1.71,5.87],[6.19,10.66],[11,13.55]],true)
 }
 if(n===144){
   cut=true;center=false;
   r=1-p(.05,1.05);c=1-p(1.1,2.64);b=1-p(3.64,4.94);a=1-p(5.94,7.29)
 }
 const info=n===36||n===137||n===38||n===39?text(450,477,'红点是纸的中心',26,red):'';
 return squareJ(a,b,c,r,cut,extra,center)+info
}
// ───── 立体的纸（kevin 12-26 同意的样图 样图_剪纸_立体.html）。纸立着，可以斜看，也可以从正上方看。
const solidJ=(()=>{
 const CO={1:cream,2:yellow,3:ice,4:azure},DK='#2a4a63',op=(q,a)=>g(a,clamp(q));
 const SS=[0,5,10,12,18,24,30,37,42,46,49,51,63,79,100,125,150],hh=v=>Math.sqrt(Math.max(0,2601-v*v));
 // 半个纸人：离身体中线 a～b 这一窄条上，哪几段是纸（左上、右上、左下、右下，从纸的上边往下量）
 function iv(a,b){
  const m=(a+b)/2,H=[57-hh(a),57-hh(b),57+hh(a),57+hh(b)],q=(x,y)=>[x,x,y,y];
  if(m<10)return [[H[0],H[1],219,219]];if(m<12)return [H,q(122,219)];if(m<37)return [H,q(122,300)];if(m<51)return [H,q(122,219),q(266,300)];
  if(m<63)return [q(122,219),q(266,300)];if(m<79)return [q(122,151),q(272,300)];return [q(122,151)]
 }
 const rest=v=>{const r=[];let a=0,b=0;v.forEach(i=>{if(i[0]>a||i[1]>b)r.push([a,b,i[0],i[1]]);a=i[2];b=i[3]});if(a<300)r.push([a,b,300,300]);return r};
 // 从上面看纸的走向。a 第一次折，b 第二次折，0 摊平、1 折好；gap 层与层的缝。折痕 1、2、3，纸边 0、4
 function walk(o){
  const {a=1,b=1,gap=.05,ps=[1,2,3,4],r1=1.5*gap}=o,SQ=o.free?SS.map(v=>150-v).reverse():SS,out=[],fold={};
  function go(st,th,plan){
   let [x,z]=st;
   for(const [kind,q,v] of plan){
    if(kind==='p'){
     const list=v?[...SQ].reverse():SQ;
     for(let i=0;i<list.length-1;i++){const l=Math.abs(list[i+1]-list[i])/150,x1=x+Math.cos(th)*l,z1=z+Math.sin(th)*l;out.push({p:q,s0:list[i],s1:list[i+1],A:[x,z],B:[x1,z1]});x=x1;z=z1}
     fold['e'+q]=[x,z]
    }else{
     const [u,R,turn]=q,n=16;
     for(let i=0;i<n;i++){const d=turn/n,l=Math.abs(d)*R;th+=d/2;const x1=x+Math.cos(th)*l,z1=z+Math.sin(th)*l,s=u===2?150:0;out.push({p:v,s0:s,s1:s,A:[x,z],B:[x1,z1],fold:u});if(i===7)fold[u]=[x1,z1];x=x1;z=z1;th+=d/2}
    }
   }
  }
  go([0,0],0,ps.includes(3)?[['p',2,0],['f',[2,gap/2,pi*a],3],['p',3,1],['f',[3,gap/2,-pi*b],3],['p',4,0]]:[['p',2,0]]);
  go([0,0],pi,[['f',[1,r1,-pi*b],1],['p',1,0]]);
  return {out,fold}
 }
 function place(o,c){
  const [w,f]=o.cam||[-.45,.5],m=o.m||1,cw=Math.cos(w),sw=Math.sin(w),cf=Math.cos(f),sf=Math.sin(f),k=o.S||110;
  const pr=(x,y,z)=>{x*=m;const X=x*cw+z*sw,Z=-x*sw+z*cw;return [X,-y*cf+Z*sf,Z]};
  let lo=1e9,hi=-1e9;for(const q of c.out)for(const v of [q.A,q.B]){const X=pr(v[0],0,v[1])[0];lo=Math.min(lo,X);hi=Math.max(hi,X)}
  return (q,y)=>{const v=pr(q[0],1-y/150,q[1]);return [o.x+(v[0]-(lo+hi)/2)*k,o.y+v[1]*k,v[2]]}
 }
 const pt=v=>v[0].toFixed(1)+' '+v[1].toFixed(1),at4=(c,u)=>u===0?c.fold.e1:u===4?c.fold.e4:c.fold[u];
 // free：身体画在开口那边；k：0 没剪～1 剪好；trace：画线画到几成
 function paper(o){
  const c=walk(o),at=place(o,c),k=o.k??1,it=[];
  for(const q of c.out){
   let a=q.s0,b=q.s1;if(o.free){a=150-a;b=150-b}
   const v=iv(a,b),col=CO[q.p],quad=(r,dy,q1)=>'<path d="M'+pt(at(q.A,r[0]+dy))+'L'+pt(at(q.B,r[1]+dy))+'L'+pt(at(q.B,r[3]+dy))+'L'+pt(at(q.A,r[2]+dy))+'Z" fill="'+col+'" stroke="'+col+'" stroke-width=".9" opacity="'+q1+'"/>';
   const ln=(A,y,B,z)=>'<path d="M'+pt(at(A,y))+'L'+pt(at(B,z))+'" stroke="'+DK+'" stroke-width="2" stroke-linecap="round"/>';
   let s='';
   if(k<1){rest(v).forEach(r=>s+=quad(r,170*k*k,1-k));if(k<=0)s+=ln(q.A,0,q.B,0)+ln(q.A,300,q.B,300)}
   v.forEach(r=>{s+=quad(r,0,1);if(k>0)s+=op(k,ln(q.A,r[0],q.B,r[1])+ln(q.A,r[2],q.B,r[3]))});
   if(k>0&&q.s0!==q.s1)for(const [e,A] of [[a,q.A],[b,q.B]]){
    const V={10:[107,122],12:[219,300],37:[219,266],63:[151,219],79:[272,300]}[e];
    if(V&&(a+b)/2<e===(e!==12))s+=op(k,ln(A,V[0],A,V[1]))
   }
   if(q.s1===150&&(q.p===1||q.p===4))s+=k<=0?ln(q.B,0,q.B,300):o.free?op(k,ln(q.B,6,q.B,219)):op(k,ln(q.B,122,q.B,151));
   it.push([(at(q.A,150)[2]+at(q.B,150)[2])/2,s])
  }
  let s=it.sort((x,y)=>x[0]-y[0]).map(i=>i[1]).join('');
  (o.mark||[]).forEach(([u,col,q])=>{const v=at4(c,u);if(v&&q>0){const A=at(v,0),B=at(v,300);s+=op(q,seg(A[0],A[1],B[0],B[1],col,6))}});
  if(o.trace>0&&k<1){
   const front=c.out.filter(q=>q.p===1&&!q.fold),A=front[0].A,B=front.at(-1).B,on=v=>{const r=(o.free?150-v:v)/150;return [mix(A[0],B[0],r),mix(A[1],B[1],r)]};
   const all=list25.map(w=>[51*Math.sin(w),57-51*Math.cos(w)]).concat([[10,122],[150,122],null,[150,151],[63,151],[63,219],[37,219],[37,266],[79,272],[79,300],null,[12,300],[12,219],[0,219]]);
   let d='',up=1;all.slice(0,Math.max(1,Math.round(all.length*o.trace))).forEach(q=>{if(!q){up=1;return}d+=(up?'M':'L')+pt(at(on(q[0]),q[1]));up=0});
   s+=op(1-k,pathD(d,'none',red,4,'8 6'))
  }
  return s
 }
 const list25=Array.from({length:25},(_,i)=>i*2.95/24);
 // 同一张纸，从正上方往下看，只看见上边
 function above(o){
  const q={...o,cam:[0,pi/2]},c=walk(q),at=place(q,c),W=o.w||9,ls=c.out.map(i=>[at(i.A,0),at(i.B,0),CO[i.p]]);
  return ls.map(([a,b])=>seg(a[0],a[1],b[0],b[1],DK,W+4)).join('')+ls.map(([a,b,col])=>seg(a[0],a[1],b[0],b[1],col,W)).join('')
   +(o.mark||[]).map(([u,col,k])=>{const v=at4(c,u);if(!v||k<=0)return '';const [x,y]=at(v,0);return op(k,dot(x,y,o.r||17,'none',col,5))}).join('')
 }
 const eye=(x,y)=>put(x,y,pathD('M-26 0Q0 -24 26 0Q0 24 -26 0Z','white',navy,3.5)+dot(0,0,9,blue)+dot(0,0,4,navy))+arrow(x,y+27,x,y+60,blue,4);
 const pane=(x,y,w,h)=>box(x,y,w,h,'#f6f9ff','#97bcec',16,3)+text(x+w/2,y+26,'从上往下看',25,blue);
 return {paper,above,eye,pane,op}
})();
// 画线、剪纸时右边的小图：四层纸从上往下看。focus 1 指左边折痕，2 指右边
function topPanelJ(focus){
 const J=solidJ,o={x:690,y:292,S:190,w:12,r:20,gap:.13};
 return J.pane(520,130,340,300)+J.above({...o,mark:focus===1?[[1,blue,1],[3,blue,1]]:[[2,blue,1],[0,red,1],[4,red,1]]})
  +(focus===1?text(622,398,'折痕，连着',27,blue):text(790,222,'连着',26,blue)+text(790,398,'开口',26,red))
}
function standJ(n,t){
 const J=solidJ,{p,d,on}=scene(n,t),op=J.op;
 // 一个纸人：两层
 if([213,214,15,16].includes(n)){
  const b=n===213?1:n===214?1-p('慢慢','半个加'):n===15?p('再合','看看'):1-p('摊开','让两边');
  const f=n===16?p('摊开','让两边'):0,o={ps:[1,2],b:Math.min(b,.955),gap:.05,r1:.05,m:-1};
  const hint=n===213?1:n===214?1-p('捏住','慢慢'):0;
  return J.paper({...o,x:mix(235,450,f),y:mix(300,290,f),S:mix(115,150,f),cam:[mix(.3,0,f),mix(.55,0,f)]})
   +op(1-f,J.eye(235,100)+J.pane(500,105,360,300)+J.above({...o,x:680,y:225,S:145,w:11,mark:[[1,blue,hint*(n===213?p('右边'):1)]]}))
   +op(hint*(n===213?p('右边'):1),text(795,312,'连着',28,blue))+op(hint*(n===213?p('左边'):1),text(570,312,'开口',28,red))
   +(n===214?op(p('变成'),text(450,460,'半个 ＋ 半个 ＝ 一个',36,red)):'')
   +(n===16?op(p('折痕所在','对称轴'),seg(450,112,450,470,blue,4,'9 6')):'')
 }
 // 长纸折两次，再从上面看
 if([18,19,220,221,222].includes(n)){
  const a=n===18?p('右边','压平'):1,b=n===18?0:n===19?p('一起','对齐'):1,late=n===221||n===222;
  const m=late?1:n===220?p('把纸'):0,q=late?1:n===220?p('从上往下','它的上边'):0,base={a,b,gap:mix(.05,.13,m),k:0};
  const mk=n===221?[[1,blue,p('外面')],[3,blue,p('里面')]]:n===222?[[2,blue,p('后面')],[0,red,p('前面')],[4,red,p('前面')]]:[];
  let s=J.paper({...base,x:mix(450,210,m),y:mix(270,310,m),S:mix(105,105,m),cam:[-.35,.6],mark:mk});
  if(m>0){
   s+=op(m,J.eye(210,90)+J.pane(420,85,450,380));
   const o={...base,x:mix(210,645,q),y:mix(310,275,q),S:mix(105,215,q)};
   if(q>0&&q<1)s+=op((1-q)*4,J.paper({...o,cam:[-.35*(1-q),mix(.6,pi/2,q)]}));
   s+=op((q-.7)*3.4,J.above({...o,x:645,y:275,S:215,w:13,r:22,mark:mk}))
  }
  if(n===221)s+=op(p('也连着'),text(512,408,'两处都连着',27,blue))+op(p('这里'),text(210,473,'左边是折痕',28,blue));
  if(n===222)s+=op(p('后面'),text(800,222,'连着',27,blue))+op(p('前面'),text(778,408,'散开',27,red))+op(p('这里'),text(210,473,'右边有开口',28,red));
  return s
 }
 if(n===21)return J.paper({x:235,y:300,S:118,cam:[-.3,.5],gap:.06,k:0,free:true,trace:p('这样画','剪出')})+J.pane(420,85,450,380)+J.above({x:645,y:275,S:215,w:13,gap:.13});
 // 两层纸，两种画法并排
 if([223,224,225,226].includes(n)){
  const k=n===223?0:n===224?p('沿着','看上去'):1,c={ps:[1,2],gap:.05,r1:.05,S:112,y:275,cam:[-.3,.5],k},done=n>=225;
  const b1=n===225?1-p('打开','两半'):n===226?0:1,b2=n===226?1-p('打开','两半'):1,h=n===223?1:0;
  const L=n===223?p('左边'):1,Q=n===223?p('右边'):1;
  return seg(450,90,450,450,'#c7d3ea',3,'8 8')
   +op(L,text(225,102,'从折痕画',32,blue)+J.paper({...c,x:225,b:Math.min(b1,.95),trace:n===223?p('从折痕','右边'):1,mark:[[1,blue,h]]}))
   +op(Q,text(675,102,'从开口画',32,red)+J.paper({...c,x:675,b:Math.min(b2,.95),free:true,trace:n===223?p('从开口',d-.1):1,mark:[[0,red,h]]}))
   +(done?op(n===225?p('是一个'):1,text(225,458,'✓ 连着，头是完整的',30,green)):'')+(n===226?op(p('头分成'),text(675,458,'✗ 没连着，头分家了',30,red)):'')
 }
 // 四层纸打开
 if([228,229,230].includes(n)){
  const k=n===228?0:n===229?p('照她','先打开'):1,b=n===228?1:n===229?1-p('先打开','再打开'):0,a=n===228?1:n===229?1-p('再打开',d):0;
  const o={a,b,gap:.06,free:true};
  return J.paper({...o,x:305,y:282,S:118,cam:[-.12,.42],k,trace:n===228?p('女孩','右边有'):1,mark:[[0,red,n===228?p('右边有'):0]]})
   +J.pane(612,105,268,250)+J.above({...o,x:746,y:198,S:57,w:7})
   +(n===230?op(p('中间'),text(305,470,'一个',30,green))+op(p('两头'),text(80,470,'半个',30,red)+text(530,470,'半个',30,red)):'')
 }
 if(n===24)return J.paper({x:235,y:300,S:118,cam:[-.3,.5],gap:.06,k:0,trace:p('头和身体',d-.2),mark:[[1,blue,p('头和身体')]]})
  +J.pane(420,85,450,380)+J.above({x:645,y:275,S:215,w:13,r:22,gap:.13,mark:[[1,blue,p('折痕处')],[3,blue,p('折痕处')]]})+op(p('折痕处'),text(512,408,'连着',27,blue));
 // 两个纸人：先开第二次折的，再开第一次折的。首尾都回到正面，和前后画面接上
 const f=n===131?1-p(0,'先打开'):p('也打开',d),b=n===131?1-p('先打开','两个纸人'):0,a=n===131?1:1-p('拉着','也打开');
 const o={a:Math.min(a,n===131&&b===1?1:.94+.06*b),b,gap:.05},X=n===131?mix(305,267,f):mix(305,450,f);
 return J.paper({...o,x:X,y:mix(290,279,f),S:mix(118,156,f),cam:[-.12*(1-f),.42*(1-f)]})
  +op(1-f,J.pane(612,105,268,250)+J.above({...o,x:746,y:198,S:57,w:7}))
  +(n===32?op(p('两层拼成')*(1-p('拉着')),text(305,462,'前面 1 个，后面 1 个',28,green)):'')
}
// 四个纸人那张方纸，平放在桌上折和打开。tilt=pi/2 是从正上方看
function tableJ(o){
 const {a,b,c,r,tilt,yaw=0,cut}=o,h=5,z=wedgeJ,shape=cut?z.cuts.flat():[[0,0],[300,300],[0,300]];
 const cw=Math.cos(yaw),sw=Math.sin(yaw),cf=Math.cos(tilt),sf=Math.sin(tilt),cr=Math.cos(pi*r),sr=Math.sin(pi*r),it=[],all=[];
 const turn=(u,w,c0,v)=>[u*Math.cos(v)-(w-c0)*Math.sin(v),c0+u*Math.sin(v)+(w-c0)*Math.cos(v)];
 const view=([x,y,w])=>{[x,y]=[x*cr-y*sr,x*sr+y*cr];const X=x*cw-y*sw,Y=x*sw+y*cw;return [X,Y*sf-w*cf,Y*cf+w*sf]};
 for(const diag of [0,1])for(const e of [-1,1])for(const s of [-1,1]){
  const at=([x,y])=>{
   if(diag)[x,y]=[y,x];x*=e;y*=s;let w=0;
   if(s>0)[y,w]=turn(y,w,h/2,pi*a);
   if(e>0)[x,w]=turn(x,w,h*1.5,pi*b);
   if(diag){let u=(x-y)/Math.SQRT2,v=(x+y)/Math.SQRT2;const k=turn(-u,w,h*3.5,pi*c);u=-k[0];w=k[1];x=(u+v)/Math.SQRT2;y=(v-u)/Math.SQRT2}
   return view([x,y,w])
  };
  const pts=shape.map(q=>at(q).slice(0,2)),corner=[[0,0],[300,300],[0,300]].map(at);all.push(...corner);
  const area=(corner[1][0]-corner[0][0])*(corner[2][1]-corner[0][1])-(corner[1][1]-corner[0][1])*(corner[2][0]-corner[0][0]);
  const back=(area>0)===((diag?-1:1)*e*s>0);
  it.push([corner.reduce((v,q)=>v+q[2],0),pathD(curve(pts)+'Z',(cut?(diag?-1:1)*e*s>0:back)?mint:light,edge,1.8)])
 }
 const xs=all.map(v=>v[0]),ys=all.map(v=>v[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(1.09,345/Math.max((x1-x0)*.75,y1-y0,1)),q=view([0,0,h*8]);
 return put(450-(x0+x1)/2*k,274-(y0+y1)/2*k,it.sort((u,v)=>u[0]-v[0]).map(v=>v[1]).join('')+(o.center?dot(q[0],q[1],9/k,'#e02f30','white',2/k):''),k)
}
function frame(n,t,fb){
 const {p,d,on,B}=scene(n,t);
 let head=title(B),s='';
 if(n===1||n===2||n===3){
   s=put(450,117,pairJ(n===3&&t<3.4),1.1);
   if(n===3)s+=g(box(110,104,337,360,'none',blue,20,5),p(3.3,4.2))
 }else if(n===4||n===5){
   s=box(48,193,162,162,mint,edge,1)+box(246,193,324,162,cream,edge,1)+
    put(607,354,pencil(),1.42)+put(783,267,rotate(shears(n===4?13:13-12*p('合好','一旁')),25),1.25)
 }else if(n<=12)s=singleJ(n,t);
 else if([213,214,15,16,18,19,220,221,222,21,223,224,225,226,228,229,230,24,131,32].includes(n))s=standJ(n,t);
 else if(n===17){
   s=put(228,169,childJ(),.8)+put(648,169,pairJ(),.74)+text(228,456,'对折 1 次',31,navy)+text(648,456,'对折 2 次',31,navy)
 }else if(n===33){
   const v=p(0,1.28);
   s=put(222,157,longJ(0,0,true,true),.65,p(1.18,1.65))+
     put(mix(450,675,v),mix(123,157,v),longJ(0,0,true)+g(keep(0,122,0,151)+ring(0,137,26),on('中间')),mix(1.04,.65,v))+
     g(text(222,406,'从右边画起',30,red)+text(675,406,'从左边折痕画起',30,green),v)
 }else if(n===34){
   head=title(t<d-.5?'头和身体靠折痕，手伸到边留一段':'看完啦！');
   s=put(221,143,childJ(),.8)+put(639,143,pairJ(on('手伸')), .75)+text(221,431,'对折 1 次',31,navy)+text(639,431,'对折 2 次',31,navy)
 }else if([25,26,27,28,129,130].includes(n))s=longSceneJ(n,t);
 else s=tryJ(n,t);
 return svg(head+s,n)
}
