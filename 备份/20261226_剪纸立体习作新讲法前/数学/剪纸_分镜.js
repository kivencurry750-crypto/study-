const lesson={title:'剪纸',key:'sx1-l4',pages:'第 7 页',topic:'试一试',end:34,ex:[[135,146,'四个纸人围一圈']],
 ch:[[1,'两个纸人'],[4,'准备材料'],[6,'对折和画线'],[12,'剪出一个纸人'],[15,'对折验证'],[18,'长纸对折两次'],[21,'女孩的画法'],[25,'头和手的位置'],[130,'剪出两个纸人'],[34,'小结']],
 sequences:{'-1':[...Array.from({length:19},(_,i)=>i+1),120,21,123,124,24,25,26,27,28,129,130,131,32,33,34],
  0:[135,36,137,38,39,40,41,42,143,144,45,146]},
 wait:{},q:{},gaps:{12:.76,123:2.7,130:.74,143:.7,144:1,146:1.2}};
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
   side=g(levelsJ(focus),visible);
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
       const fill=group===lit?gold:a*d-b*c<0?light:mint;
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
function frame(n,t,fb){
 const {p,d,on,B}=scene(n,t);
 let head=title(B),s='';
 if(n===1||n===2||n===3){
   s=put(450,117,pairJ(n===3&&t<3.4),1.1);
   if(n===3)s+=g(box(110,104,337,360,'none',blue,20,5),p(3.3,4.2))
 }else if(n===4||n===5){
   s=box(48,193,162,162,mint,edge,1)+box(246,193,324,162,cream,edge,1)+
    put(607,354,pencil(),1.42)+put(783,267,rotate(shears(n===4?13:13-12*p('合好','一旁')),25),1.25)
 }else if(n<=16)s=singleJ(n,t);
 else if(n===17){
   s=put(228,169,childJ(),.8)+put(648,169,pairJ(),.74)+text(228,456,'对折 1 次',31,navy)+text(648,456,'对折 2 次',31,navy)
 }else if(n===24){
   s=put(157,119,polyJ(stripJ.sheet,cream)+seg(0,0,0,300,blue,5)+drawJ(stripJ,3,1,1),1.08)+levelsJ(1)
 }else if(n===33){
   const v=p(0,1.28);
   s=put(222,157,longJ(0,0,true,true),.65,p(1.18,1.65))+
     put(mix(450,675,v),mix(123,157,v),longJ(0,0,true)+g(keep(0,122,0,151)+ring(0,137,26),on('中间')),mix(1.04,.65,v))+
     g(text(222,406,'从右边画起',30,red)+text(675,406,'从左边折痕画起',30,green),v)
 }else if(n===34){
   head=title(t<d-.5?'头和身体靠折痕，手伸到边留一段':'看完啦！');
   s=put(221,143,childJ(),.8)+put(639,143,pairJ(on('手伸')), .75)+text(221,431,'对折 1 次',31,navy)+text(639,431,'对折 2 次',31,navy)
 }else if([18,19,120,21,123,124,25,26,27,28,129,130,131,32].includes(n))s=longSceneJ(n,t);
 else s=tryJ(n,t);
 return svg(head+s,n)
}
