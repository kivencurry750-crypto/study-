const lesson={title:'剪纸',key:'sx1-l4',pages:'第 7 页',topic:'试一试',end:34,ex:[[35,45,'四个纸人围一圈']],ch:[[1,'两个纸人'],[4,'准备材料'],[6,'对折和画线'],[12,'剪出一个纸人'],[15,'对折验证'],[18,'长纸对折两次'],[22,'课中小题'],[25,'头和手的位置'],[30,'剪出两个纸人'],[34,'小结']],
 wait:{2:'我找到了',4:'我准备好了',5:'放好了',6:'折好了',7:'摸到了',8:'头画好了',9:'胳膊画好了',10:'半个画好了',12:'腿间剪好了',15:'我对过了',18:'第一次折好了',19:'第二次折好了',20:'我摸过了',25:'头画好了',26:'手画到边了',27:'我画好了',29:'我指好了',30:'剪好了',31:'打开一折了',32:'全打开了',33:'我也找到了',35:'我试过了，看讲解',36:'第一折好了',37:'我找到了',38:'第三折好了',39:'摆好了',40:'头画好了',41:'手画好了',42:'画好了',43:'剪好了',44:'全打开了'},
 // J12 的外边剪完后等原音结束，再在尾部静音中演示剪腿间。
 mid:{12:[[5.32,'头肩剪好了'],[D[12].d+.04,'外边剪好了']],13:[[2.17,'放好了'],[6.23,'打开了']],16:[[8.71,'我摊开了']],18:[[4.18,'摆好了']],30:[[5.74,'剪到手边了'],[9.12,'外边剪好了']],31:[[3.10,'放好了']],37:[[2.85,'第二折好了']],43:[[4.76,'头肩剪好了'],[7.04,'外边剪好了']],44:[[1.62,'放好了'],[4.82,'斜折打开了'],[7.54,'又打开一折']]},
 after:{29:true},gaps:{12:1.85,44:.85,45:1.5},q:{22:[['左边两道叠在一起的新折痕','右边能拨开的纸边'],'左边两道叠在一起的新折痕','左边的新折痕。对！这里每两层都连在一起，能拼成完整的头和身体。','轻轻拨一拨纸边。哪边的四层纸正好两层两层连在一起？','从左边的新折痕画起。这里一对纸层连成一个头，另一对也连成一个头，展开就有两个完整的人。']}};
const mint='#80dcd8',edge='#328d94',light='#c9f3ef',dark='#167778',fold=(v)=>Math.cos(pi*v);
const crease=(x,y,u,v)=>seg(x,y,u,v,blue,6),keep=(x,y,u,v)=>seg(x,y,u,v,'#048650',10);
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
const sheet=(x,y,w,h,col=light)=>box(x,y,w,h,col,edge,1,2);
function levels(x=0,gap=15,high=0,alt=0){
 let panel=list(4,i=>seg(0,i*gap,150+(i===0?alt:0),i*gap,edge,3));
 for(let i of [0,2])panel+=pathD('M0 '+i*gap+'a'+gap/2+' '+gap/2+' 0 0 0 0 '+gap,'none',high?blue:edge,5);
 panel+=pathD('M150 '+gap+'a'+gap/2+' '+gap/2+' 0 0 1 0 '+gap,'none',high===2?blue:edge,4);
 return put(x,0,panel)
}
// 所有剪线和成品来自相同的半幅轮廓。斜折时两条臂线的端点均在 x=y 上。
function pattern(tri=false){
 const r=tri?42:51,top=tri?30:0,y=tri?133:120,b=y+29,u=tri?y:150,v=tri?b:150;
 let head=Array.from({length:35},(_,i)=>[r*Math.sin(i*2.925/34),top+r*(1-Math.cos(i*2.925/34))]);
 head.push([11,y]);
 let arm=[[11,y],[u,y]],low=[[v,b],[63,b]],body=[[63,b],[63,222],[37,222],[37,272],[51,266],[63,266],[74,270],[80,282],[80,300]],leg=[[12,300],[12,222],[0,222]];
 let outline=[...head,[u,y],[v,b],...body,...leg];
 return {head,arm,low,body,leg,outline,y,b,u,v,top}
}
const curve=points=>'M'+points.map(v=>v.join(' ')).join('L');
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
function half(tri=false,col=mint){
 let {outline}=pattern(tri);
 return pathD(curve(outline)+'Z',col,edge,1.9)
}
const child=(c=mint)=>half(false,c)+scale(half(false,c),-1);
function pairJ(mark=false){
 return put(-150,0,child())+put(150,0,child())+(mark?keep(0,120,0,149)+ring(0,134,26):'')
}
function steps(n,t,fb){
 const {p,on,d,at}=scene(n,t),tri=n>=40,left=n<=12,cut=[12,30,43].includes(n);
 let z=pattern(tri),k=left?n-8:tri?n-40:n-25;
 let progress=[k>0?1:p(left?'从这儿':tri?'画半个':'先画',d-.3),...([0,1].map(i=>k>1?1:k<1?0:i?p(d*.52,d*.9):p(.2,d*.4))),...([0,1].map(i=>k>2?1:k<2?0:i?p(d*.73,d-.1):p(d*.22,d*.7)))];
 let portions=[z.head,z.arm,z.low,z.body,z.leg],pencilAt='',strokes='',waste='',sc='',code='';
 let stage=0,frac=0;
 if(cut){
  let cuts=n===12?[2.43,5.21,d-.05,d+1.65]:n===30?[3,5.62,9,12.26]:[1.86,4.62,6.95,10.45];
  stage=t<=cuts[1]+.16?0:t<=cuts[2]+.16?1:2;frac=p(cuts[stage]+(stage?.18:0),cuts[stage+1]);
  let lines=[[...z.head,z.arm[1]],[...z.low,...z.body.slice(1)],z.leg];
  let scraps=[lines[0].concat(tri?[[0,0]]:[[150,0]]),lines[1].concat(tri?[[300,300]]:[[150,300]]),lines[2].concat([[0,300]])];
  waste=scraps.map((a,i)=>{let q=i<stage?1:i===stage?smooth((frac-.86)/.14):0;return put(i===2?0:33*q,i===0?-33*q:32*q,pathD(curve(a)+'Z',light,edge,1.6),1,1-q)}).join('');
  code=half(tri)+waste;
  for(let i=stage;i<3;i++)strokes+=pathD(curve(lines[i]),'none',ink,3.4,'7 6');
  let {line,point:[x,y],angle}=trace(lines[stage],frac);
  strokes+=pathD(line,'none',dark,4);
  sc=put(x,y,rotate(put(0,46,shears(7+6*Math.sin(17*t)),.68),angle+90),1,frac<.998?1:0);
 }else{
  code=tri?pathD('M0 0V300H300Z',light,edge,2):sheet(0,0,150,300);
  portions.forEach((a,i)=>{
   let v=progress[i];if(v<=0)return;
   let {line,point:[x,y]}=trace(a,v);
   strokes+=pathD(line,'none',ink,3.7,'7 6');
   if(v<1)pencilAt=put(x,y,rotate(pencil(),y<60?45:0),.78)
  })
 }
 const link=n===26?on('手掌'):n===29?fb==='after':n===41?on('留一小段'):n>=27&&n!==40;
 let mid=cut?keep(0,z.top,0,222):crease(0,0,0,300);
 let detail=tri?crease(0,0,300,300)+dot(0,0,8,red):n>20?put(0,-48,levels(0,12,1)):seg(3,-6,153,-6,edge,3);
 if(cut)detail='';
 return code+detail+mid+strokes+(link?keep(z.u,z.y,z.v,z.b):'')+pencilAt+sc
}
function sample(rev=false,hot=0,alt=0,split=0){
 let z=pattern(),line=pathD(curve([...z.head,z.arm[1]])+curve([...z.low,...z.body.slice(1)])+curve(z.leg),'none',ink,3.5,'7 6');
 let top=alt?pathD('M0 0L155 -23L150 0M0 -3L134 -31','none',edge,3):levels(0,13,hot,split);
 let figure=rev?put(150,0,scale(line,-1)):line;
 return sheet(0,0,150,300)+put(0,alt?0:-50,top)+figure+g(crease(0,0,0,300),hot)+g(keep(150,120,150,149),hot&&!rev?1:0)
}
function firstFold(w,v){
 return sheet(-w,0,w,300)+scale(sheet(0,0,w,300,mint),fold(v))+crease(0,0,0,300)
}
function diag(a,v){
 let c=fold(v);
 return g(a,1,'matrix('+(1+c)/2+' '+(1-c)/2+' '+(1-c)/2+' '+(1+c)/2+' 0 0)')
}
function openFour(x,y,z){
 let piece=half(true);
 let quarter=piece+diag(piece,x);
 let side=quarter+scale(quarter,fold(y));
 return side+scale(side,1,fold(z))
}
function four(j=-1,line=0){
 const one=half(true)+scale(half(true),-1);
 let s=list(4,i=>rotate(i===j?half(true,gold)+scale(half(true,gold),-1):one,i*90));
 if(line)s+=pathD(trace([[-148,148],[148,148],[148,-148],[-148,-148],[-148,148]],line).line,'none','#057356',10);
 return s
}
function frame(n,t,fb){
 let {p,on,during,d,B}=scene(n,t),head=title(B),s='';
 if(n<=3){
  if(n===1)head=g(title(B),on('剪纸'))+g(title('第 7 页',145,44),during('第七页','剪纸'));
  s=put(450,124,pairJ(n===3&&on('中间'))+g(box(-306,-10,312,320,'none',sun,24,6),n===3?on('一个'):0),1,n===1?p('剪纸',d):1);
  if(n===3)head=g(head,on('一个'))
 }else if(n<=5){
  let v=n===5?p('合好','一旁'):0;
  let f=w=>n===5?1:p(w);
  s=g(sheet(110,115,176,176),f('小方纸'))+g(sheet(374,115,352,176),f('长方形纸'))+
  put(140,394,rotate(pencil(),55),1.4,f('铅笔'))+put(564+200*v,387-30*v,rotate(shears(17*(1-v)),70),1.2,f('圆头'));
  if(n===4)head=terms([['方纸、',f('小方纸')],['长方形纸、',f('长方形纸')],['铅笔、',f('铅笔')],['圆头剪刀',f('圆头')]])
  else head=title(B,54,48,red)
 }else if(n<=7){
  let v=n===6?p('把右边','两边'):1,gap=n===7?p(.1,'左边')-p('右边','摸一摸'):0;
  s=put(450+75*v,117,n===6?firstFold(150,v)+g(put(24,135+220*(1-p('用手','压平'))+62*p('压平',d),palm()),on('用手')):sheet(-150,0,150,300)+g(sheet(-150,0,150,300,mint),1,'matrix(1 '+(.26*gap)+' 0 1 0 0)')+g(crease(0,0,0,300),on('右边'))+g(put(24,183+172*(1-p('摸一摸','右边的折痕')),palm()),on('摸一摸')),1.1);
  if(n===7)head=g(head,on('右边'))
 }else if(n<=12){
  let r=n===11?p('另一条'):0;
  let h=n===8?1.1:1.04;
  s=put(536,124,g(sheet(-166,-15,150,300,mint),r)+rotate(scale(steps(n,t,fb),-1),n===12?6*Math.sin(t*1.4):0)+g(box(-88,214,87,92,'none',sun,12,5),n===11?on('一条腿'):0),h);
  if(n===11)head=g(head,on('另一条'));
  if(n===12)head=terms([['两层一起剪　'],['留住折痕',on('折痕'),green,1]])
 }else if(n<=16){
  let v=n===13?p(4.04,6.15):n===14?1:n===15?1-p('沿原来','看看'):p(7.5,8.64);
  let l=n===16?p(9.15,13.58):0;
  s=put(450,125,scale(half(false,n===14&&during('上面','下面')?gold:mint),-1)+scale(half(false,n===14&&during('下面','打开')?gold:mint),-fold(v))+
  g(seg(0,-37*l,0,300+40*l,blue,5,'10 8'),n===16||n===14||n===15?1:0)+
  (n===14||n===15?list(2,j=>g(ring((j?1:-1)*51,281,24),n===14?during(j?'下面':'上面','打开'):on('两只脚'))):'')+
  g(put(206,170,rotate(shears(0),55)),n===13?1-p(1.1,2):0),1.05);
  if(n===14)head=terms([['对折 1 次　'],['2 个半边拼成 1 个',on('打开'),red,1]]);
  if(n===16)head=terms([['轴对称图形　',on('轴对称'),blue,during('轴对称','摊开')],['对称轴',on('对称轴'),red,1]])
 }else if(n===17){
  s=put(221,121,child())+g(box(423,166,432,197,'#fff8d6',sun,21)+text(639,222,'对折一次可以剪出',34)+text(639,269,'一个纸人，对折两次',34)+text(639,316,'就可以剪出两个。',34),on('对折一次'));
 }else if(n<=19){
  let v=n===18?p(4.56,7):p('一起','对齐');
  let pic=n===18?firstFold(300,v)+g(put(-213,186,palm()),1-p(3.35,4)):sheet(-150,0,150,300)+
   put(-150,0,scale(sheet(-150,0,150,300,mint)+seg(-150,-6,0,-6,edge,3),fold(v)))+crease(-150,0,-150,300)+crease(0,0,0,300);
  s=put(450+(n===18?150*v:150-75*v),114,pic+g(dot(0,145,9,red),n===18?on('压平'):1),1.12);
  if(n===18)head=g(head,on('先把'))
 }else if(n===20){
  let a=on('左边'),b=on('右边'),q=p('能分开','两边');
  s=put(279,183,levels(0,24,b?2:a?1:0,16*q)+g(dot(150,36,4,red),b)+g(ring(2,12,16),a&&!b?1:0)+g(ring(2,60,16),a&&!b?1:0),2.23)+
   g(arrow(208,370,255,318)+text(195,403,'新折痕',33,blue),a)+g(arrow(712,369,649,277)+text(730,405,'老折痕',33,blue),b)+g(arrow(718,131,665,174,green)+text(747,110,'散边',31,green),q);
  head=terms([['左边：新折痕　',a],['右边：老折痕和散边',b]])
 }else if(n===21){
  s=put(368,155,sample(true,0,0,18),1.04);head=g(head,on('怎么'))
 }else if(n===22||n===24){
  let a=fb==='answer',h=fb==='hint';
  s=list(2,i=>put(190+i*366,155,sample(n===22&&i===1,n===22?(a?1:0):on(i?'折痕':'头和身体'),n===24&&i===0,h?26:0)+
  (a?'<g><animate attributeName="opacity" values="0;1;1" dur=".6s" fill="freeze"/>'+ring(0,-42,14)+'<g opacity="0"><animate attributeName="opacity" begin=".6s" from="0" to="1" dur=".6s" fill="freeze"/>'+ring(0,-18,14)+'</g></g>':'')+
  (h?'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -12;0 0" dur="1.5s" repeatCount="2"/>'+seg(0,-50,176,-50,edge,3)+'</g>':''),1.02));
  if(n===24)head=g(head,on('头和身体'))
 }else if(n===23){
  let f=p('一打开','分家');
  s=put(450,145,g(put(-75,0,sample(true,0,0,25*p('有两张','头画'))),1-p('头画','一打开'))+g(put(-104*f,0,scale(half(),-1))+put(104*f,0,half())+ring(-104*f,53,23,red)+ring(104*f,53,23,red),p('头画','一打开')));
  head=terms([['纸边分开，　',on('分开')],['半个头也分开',on('分家'),red,1]])
 }else if(n<=30){
  if(n===28){
   let f=p('剪掉',d-.2);
   s=put(116,166,sample(false,1),.85)+put(583,181,g(put(-80,0,sample(false)+box(141,119,12,32,'white',red,0,2)+put(145,115,shears(8),.74)),1-f)+
   g(put(-150-39*f,0,child())+put(150+39*f,0,child())+ring(0,135,49,red),f),.73);
   head=g(head,on('剪掉'))
  }else{
   s=put(368,139,rotate(steps(n,t,fb),n===30?6*Math.sin(t*1.2):0),1.04);
   if(n===29)head=fb==='after'?title(B,46,41,green):title('哪一小段不能剪？')
  }
 }else if(n<=33){
  let v=n===31?p(3.72,6.55):1,w=n===32?p('拉着',d-.15):n===33?1:0;
  // 每对半幅绕左侧新折痕展开。背层稍微错开，绕右端手掌的老折痕翻向右边。
  const layer=put(-150,0,half()+scale(half(),fold(v)));
  const back=scale(layer,fold(w));
  const two=g(back,1,'skewY('+3.5*v*(1-w)+')')+layer+keep(0,120,0,149);
  s=put(450+(75+75*v)*(1-w),131,two+g(put(132,137,rotate(shears(0),45)),n===31?1-p(1.6,3.02):0));
  if(n===33)s=put(253,176,pairJ(true)+g(put(24,142+335*(1-p('摸到了','中间')),palm()),on('摸到了')),.69)+put(667,176,pairJ(),.56);
  if(n===32)head=terms([['4 个半边　',on('另外')],['2 个纸人',on('打开'),red,1]])
 }else if(n===34){
  head='';s=t>=d?title(B,247,78):put(195,138,child(),.87,on('对折一次'))+put(610,138,pairJ(on('手伸')), .78,on('对折两次'))+g(title('第 7 页　试一试',443,41,green),on('再去'))
 }else if(n===35||n===36&&!on('新方纸')){
  s=put(450,276,four()+list(4,i=>rotate(g(ring(0,72,49),n===36?during('四个','脚'):0)+g(ring(0,276,55),n===36?on('脚'):0),i*90)),.65)
 }else if(n<=39){
  let x=n===36?p('先把',d-.1):1,y=n===37?p(0,2.67):n>37?1:0,z=n===38?p('把左下角','压出'):0;
  let a=sheet(-300,-300,300,300)+scale(sheet(0,-300,300,300,mint),fold(y))+crease(-300,0,300*(1-y),0);
  if(n===36)a+=scale(sheet(-300,0,600,300,mint),1,fold(x))+crease(-300,0,300,0);
  if(n===37)a+=crease(0,-300,0,0)+g(ring(0,0,27),on('右下角'));
  if(n===38)a=pathD('M0 0V-300H-300Z',light,edge,3)+diag(pathD('M0 0H-300V-300Z',mint,edge,3),z)+crease(0,0,-300,-300)+crease(0,-300,0,0);
  let q=n===39?p(.28,'朝上'):0;
  if(n===39)a=rotate(pathD('M0 0V-300H-300Z',light,edge,3)+crease(0,0,-300,-300)+crease(0,-300,0,0),180*q,-150,-150);
  let k=n===36?.6:n===37?.6+.43*p(3.35,6.1):n===39?1.03-.28*Math.sin(pi*q):1.03;
  s=put(450+150*y*k,274+150*x*k,a+g(rotate(dot(0,0,10,red),180*q,-150,-150),n>=38?1:n===37?on('右下角'):0),k);
  if(n===37)head=g(head,on('右下角'))
 }else if(n<=43){
  s=put(293,119,rotate(steps(n,t,fb),n===43?3*Math.sin(1.4*t):0),1.1);
  if(n===40)s+=put(118,259,four()+half(true,gold),.36)
 }else if(n===44){
  let x=p(2.03,4.68),y=p(5.14,7.4),z=p(7.77,9.26),k=1.08-.46*y;
  s=put(450-150*k*(1-y),274-150*k*(1-z),openFour(x,y,z)+g(put(355,159,rotate(shears(0),24)),1-p(.5,1.56)),k)
 }else{
  let v=clamp((t-.1)/(d*.53)),l=p('他们',d);
  s=put(360,279,four(Math.floor(4*v),l),.62)+put(724,234,four(),.34,l);
  head=g(head,on('四个'))
 }
 return svg(head+s,n)
}
