const lesson={title:'练习一',key:'sx1-l5',end:0,pages:'第 8～9 页',topic:'课本上的题',ch:[],
 ex:[[1,7,'第 1 题'],[9,13,'第 2 题'],[14,20,'第 3 题'],[21,28,'第 4 题'],[29,34,'第 5 题'],[35,38,'第 6 题（1）','6（1）'],[39,42,'第 6 题（2）','6（2）'],[43,53,'第 7 题','7'],[54,57,'成长小档案','成长小档案']],
 wait:{44:'第一折好了',45:'第二折好了',46:'第二张剪好了',47:'我做好了，看讲解'},mid:{46:[[5.81,'第一张剪好了']],47:[[1.61,'放好了']]},q:{},gaps:{7:1,13:1.3,20:1.2,28:1.4,34:1.5,38:1.3,42:1.3,53:1.4,57:1.5}};
// 第 2 题用 L09 出题，L08 的概念回顾只在进入本题讲解后播放。
if(typeof document!=='undefined'){
 const normalRange=range,normalPlay=play,normalWork=work,normalPaint=paint;
 range=function(i){
  normalRange(i);if(i!==1)return;
  seq=[8,10,11,12,13];chapters=[[8,lesson.ex[1][2]]];total=0;at={};shot=8;
  for(let n of seq){at[n]=total;total+=D[n].d+gap(n)}
 };
 play=function(n,offset=0){normalPlay(mode==='work'&&practice===1&&n===10?8:n,offset)};
 paint=function(n,t,live=false){
  normalPaint(n,t,live);if(mode==='work'&&n===9)$('#expr').innerHTML=frame(n,t)
 };
 work=function(i,push=false,done=false){
  normalWork(i,push,done);
  if(!done&&i===7)$('#act .pri').textContent='准备好了';
  if(!done&&memo.seen.includes(i)){
   let stage=0,b=btn('给我提示',()=>{
    stop();$('#explain').textContent=retryText[i][stage];b.textContent=stage?'再看提示':'看解析';stage=1-stage
   });$('#act').append(b)
  }
 }
}
const retryText=[["折好以后，从一头看到另一头，有没有多出来的一截？", "星、球拍、飞机沿中间竖着折都能重合。箭头的弯把儿对不上，第二个留空。"], ["先指会动的部分，看它绕着哪儿转，还是直直地移，再看题头的符号。", "扇叶和魔方的一层绕中心转，画圆。抽屉和箱子沿一个方向移，画三角。"], ["用手遮住鱼身，只比一比鱼嘴朝哪儿，再比鱼背。", "能叠上的三条头都正朝右，背朝上。斜着、竖着、朝左的都得改变朝向。"], ["描一小块试试看。你挪动的是里面的花纹，还是整幅图？", "花瓣和细条能绕中心转。方图能左右折合，也能转半圈对上。双喜中间的小框能向右平移，整圆左右能折合。"], ["只看短针，前两次各跨了几大格？", "从十二到三、从三到六都走三大格。从六再数七、八、九，短针向左。"], ["用手指摸一摸横边和竖边相遇的角，按顺序点三次。", "左下、左上、右上，接着是右下。中间那个三角形的两条边正好在右和下。"], ["遮住第一行，看看这一行的颜色最先往哪边转。", "色块从左上到左下再到右下，逆时针再转一格到右上，圈中图。"], ["在整张纸中心点个点，折好后它还在吗？试着比对剪线。　只打开最后一折，看缺口在哪一条边上。", "右上角是原纸中心，剪掉这里，打开中间有洞，配图二。　先打开，下边有缺口。再打开，上边也有，中间没剪掉，配图一。"], ["想一想哪一次动手最有意思。", "可以先说自己怎么做，再说看到了什么，用自己的话写下来。"]];
const verm='#e44732',coal='#313746';
function brackets(y){
 return put(0,y,pathD('M-37 -25Q-58 0 -37 25M37 -25Q58 0 37 25','none',ink,4))
}
function symmetry(i,f,axis,hl){
 let parts=[
 pathD('M0 -99L23 -29H99L37 17L61 89L0 45Z','#ff5c68',coal,3),
 '',
 pathD('M0 -112C79 -112 86 6 31 25Q7 33 12 108H0Z','#f4c988',coal,3)+pathD('M0 -112C79 -112 86 6 31 25H0Z','#ff767c',coal,2.5),
 pathD('M0 -115Q25 -108 21 -35L21 -25L97 24Q107 31 102 53L18 20L17 70L42 85L37 105L11 96Q8 110 0 109Z','#fafcff',coal,3)
 ];
 if(i===1){
  let upper=pathD('M-88 0L-44 -50H-12L-41 -16H25Q66 -16 66 0Z','#55aff4',coal,3);
  let lower=pathD('M-88 0L-44 50H-12L-41 16H25Q36 16 36 26V119H66V0Z','#55aff4',coal,3);
  return put(0,-17,upper+scale(lower,1,Math.cos(pi*f))+g(pathD('M-44 -50L-88 0L-44 50','none',sun,7),hl===1?1:0)+g(seg(-102,0,97,0,blue,4,'8 5'),axis)+g(box(31,-122,40,112,'none',red,4,6),hl===2?1:0))
 }
 let c=parts[i],r= -Math.cos(pi*f);
 return c+scale(c,r)+g(seg(0,-127,0,128,blue,4,'8 6'),axis)+
 (i===0?g(dot(0,-99,9,sun),hl===1||hl===3?1:0)+g(dot(0,45,9,sun),hl===3?1:0)+g(ring(99,-29,14)+ring(61,89,14),hl===2?1:0):'')+
 (i===3?g(ring(90,30,25),hl===1?1:0)+g(ring(32,88,21),hl===2?1:0):'')
}
function fan(k,h){
 return box(-10,9,20,86,'#bad1ea',navy,7)+oval(0,96,60,12,'#89b2dc')+
 put(0,-20,dot(0,0,84,'#f5faff',navy)+rotate(list(4,i=>rotate(pathD('M-10 -9Q-51 -70 -13 -75Q28 -80 23 -46Q19 -23 7 -4Z',!i&&h?gold:'#6486af',navy,2),45+i*90)),225*k)+list(16,i=>rotate(seg(0,0,0,83,'#556787',1.3),i*22.5))+list(4,i=>dot(0,0,25+14*i,'none',navy,1))+dot(0,0,19,'#3d587b',navy))
}
function drawers(v){
 let tray=pathD('M-78 -42L-28 -72H96L46 -42V14L96 -16V-72H-28V-16L-78 14Z','#c6a277',navy)+box(-78,-42,125,56,'#ffe2ba',navy,3)+seg(-28,-18,1,-18,navy,7);
 return pathD('M-72 -46L-23 -82H103V52L52 90H-72Z','#dfc299',navy)+box(-72,-46,124,136,'#6b5743',navy,0)+put(-8,74,tray,.91)+put(-33*v,5+22*v,tray,.91)
}
function cargo(v,h){
 let cube=pathD('M-23 -12L-7 -23H26L9 -12ZM-23 -12H9V21H-23ZM9 -12L26 -23V10L9 21Z','#ffcc87','#875b2f',2)+seg(-6,-11,10,-22,'white',4);
 return pathD('M-105 5L89 41L110 15L-79 -20Z','#8194a5')+seg(-86,16,-86,69)+seg(72,45,72,93)+seg(-103,12,89,48,navy,9)+list(9,i=>dot(-95+i*22,15+i*4,6,'#b3cadd',navy,2))+put(-79,-23,cube,.75)+put(78,4,cube,.83)+g(box(-61,-39,53,45,'none',sun,4,4),h)+put(-36+65*v,-16+12*v,cube+g(ring(0,0,34),h))
}
function cube(k){
 const colors=['#ff634b','#43b87e','#ffcf43','#f5f9fb','#28b4e9','#ff9135'];
 let tiles=[];
 for(let j=0;j<3;j++){
  let a=j===1?rad(21+90*k):0,co=Math.cos(a),si=Math.sin(a);
  function proj(x,y,z){let Y=y*co-z*si,Z=z*co+y*si;return [x*39+Z*15,Y*39-Z*13-x*6]}
  for(let face=0;face<4;face++){
   let b=face*pi/2;
   const projFace=(u,v)=>proj(j-1.5+u,Math.cos(b)*v+1.5*Math.sin(b),Math.sin(b)*v-1.5*Math.cos(b));
   for(let r=0;r<3;r++){
    let pts=[[0,r-1.5],[1,r-1.5],[1,r-.5],[0,r-.5]].map(q=>projFace(...q));
    let [x,y]=pts[0],[xx,yy]=pts[1],[u,v]=pts[3];
    if((xx-x)*(v-y)-(yy-y)*(u-x)>0)tiles.push(pathD('M'+pts.map(p=>p.join(' ')).join('L')+'Z',colors[(face*2+r+j*2)%6],coal,2.4))
   }
  }
 }
 for(let r=-1;r<=1;r++)for(let h=-1;h<=1;h++){
   let x=-58.5+h*15,y=9+r*39-h*13;
   tiles.unshift(put(x,y,pathD('M7.5 -26L-7.5 -13V26L7.5 13Z',colors[(r+h+6)%6],coal,2)))
 }
 return tiles.join('')
}
const fishPos=[[144,171,0],[144,356,-40],[323,270,-90],[510,171,0],[510,356,0],[729,171,180],[766,356,0]];
function fish(i,color='white',stroke=navy){
 let shape=pathD('M-39 -11Q0 -54 9 -21M-13 17L-23 26L0 22M8 20Q0 36 20 32L21 18',color,stroke,2.7)+pathD('M-40 0Q9 -44 61 0Q18 43 -40 0L-64 17Q-72 17 -67 0Q-74 -25 -60 -14Z',color,stroke,2.7)+pathD('M28 -12Q15 0 29 12','none',stroke,2)+dot(41,-4,4,stroke);
 return i===5?scale(shape,-1):rotate(shape,fishPos[i][2])
}
function fishBoard(n,t){
 let {p,d,on,during}=scene(n,t),s='',idx=6,v=0,visible=0;
 const yes=i=>i===6||i===0&&(n>16||n===16&&on('涂色'))||[3,4].includes(i)&&(n>19||n===19&&on('两条都涂'));
 fishPos.forEach(([x,y],i)=>{
  s+=put(x,y,fish(i,yes(i)?'#ff795e':'white')+g(ring(60,0,13),n===15&&i===6?during('头','背上'):0)+g(ring(-9,-25,13),n===15&&i===6?during('背上','咱们'):0)+
   g(ring(0,0,77),n===20&&on('数数')&&[0,3,4].includes(i)?p(d*.76+[0,3,4].indexOf(i)*.39):0))
 });
 if(n===15)visible=on('描');
 if(n===16){idx=0;v=p(0,'鱼头');visible=1-on('涂色')}
 if(n===17){idx=1;v=p(0,'可它');visible=1}
 if(n===18){idx=2;v=p('旁边','头朝正上方');visible=1-on('都不能');s+=g(ring(190,317,14),during('左下','旁边'))+g(ring(323,210,14),on('正上方'))}
 if(n===19){let second=on('下面');idx=second?4:3;v=second?p('向左移','也正好'):p('斜着移','正好');visible=on('上面')-on('两条都涂')}
 if(n===20){idx=5;v=p('头朝左','鱼头');visible=on('头朝左')-on('不能涂')}
 let [x,y]=fishPos[idx],[a,b]=fishPos[n===18?1:6];
 return s+put(mix(a,x,v),mix(b,y,v),fish(6,'#ffe98a',sun),1,.74*visible)
}
function petal(c){
 return pathD('M0 -32Q-26 -53 0 -75Q26 -53 0 -32Z','none',c,4)+pathD('M0 -32Q-12 -54 0 -72Q12 -54 0 -32M0 -34V-73M-20 -33L-31 -65M20 -33L31 -65','none',c,2.6)+dot(-18,-69,4.7,c)+dot(18,-69,4.7,c)
}
const corner=c=>pathD('M0 -91H91V0M0 -27H39V0M20 -28V-63H61V-90M58 0V-44H90M61 -63V-44','none',c,10);
const spoke=c=>seg(0,-12,0,-62,c,5)+dot(0,-63,8,c);
function joyHalf(){
 return pathD('M0 -94A94 94 0 0 1 0 94V-94M0 -56H75M0 -38H83M34 -88V-38M0 -23H90M0 16H89M0 31H85M38 31V85M0 -4H73','none',verm,8)+box(7,-22,66,36,'none',verm,1,7)
}
function motif(i,n=0,t=0){
 let {p,on,d}=scene(n||21,t),s=dot(0,0,94,'white',verm,7)+dot(0,0,82,'none',verm,4);
 if(i===0){
  let count=n===23?Math.min(6,1+Math.floor(6*clamp(t/(d*.77)))):6;
  s+=list(count,j=>rotate(petal(verm),j*60))+dot(0,0,27,'white',verm,6)+dot(0,0,15,'none',verm,5)+dot(0,0,5,verm);
  if(n===22)s+=g(rotate(petal(sun),60*p('绕着','看，')),on('描下'))
 }else if(i===1){
  let right=corner(verm)+scale(corner(verm),1,-1),f=n===24?p('左半','每一个'):0;
  s=right+scale(right,-Math.cos(pi*f))+g(seg(0,-113,0,113,blue,4,'8 6'),n===24?on('竖着'):0);
  if(n===24)s+=g(ring(90,-90,13),on('每一个'))+g(ring(21,-62,13),on('拐弯'));
  if(n===25)s+=g(rotate(scale(corner(sun),-1),180*p('绕方框','落到')),on('左上'))+g(rotate(corner(blue),180*p('落到',d-.2)),on('落到'))
 }else if(i===2){
  s+=list(16,j=>rotate(spoke(verm),22.5*j))+dot(0,0,11,'white',verm,5);
  if(n===26)s+=g(rotate(spoke(sun),360*p('一次转',d-.3)),on('描一根'))
 }else{
  let half=joyHalf(),f=n===28?p('竖线','左右')-p('你说','指着'):0;
  s=half+scale(half,-Math.cos(pi*f))+g(seg(0,-111,0,111,blue,4,'7 5'),n===28?on('竖线'):0);
  if(n===27)s+=g(box(-73+80*p('向右','合上'),-22,66,36,'none',sun,2,7),on('描下'))
 }
 return s
}
function watch(hr,len=1,pop=false,hot=[],arrows=''){
 const hand=hr===null?'':rotate(scale(pathD('M-4 0L0 -58L4 0Z',pop?red:ink,pop?red:ink,3),1,len),hr*30);
 const minute=pathD('M-3 0L0 -77L3 0Z',ink,ink,2);
 return dot(0,0,107,'#c8e4f8',navy,2)+dot(0,0,95,'white','#9dcee7',2)+list(60,j=>rotate(seg(0,-93,0,j%5?-88:-84,coal,j%5?1.35:2.7),6*j))+
 digits(hot,18,74)+arrows+(pop?minute+hand:hand+minute)+dot(0,0,5,'white',ink,3)
}
function clockRow(n,t){
 let {on,p,d}=scene(n,t);
 if(n===30||n===31)return put(450,275,watch(12,1,n===31&&on('描亮')),1.74);
 return list(4,i=>{
  let v=0,m=[],a='',hr=[12,3,6,null][i],pop=false;
  if(n===32&&i===0){v=p(9,10.65)+p(10.76,11.66)+p(11.84,12.78);hr=v;pop=on('看短针');m=[Math.round(v)||12];a=arc(56,0,30*v,red,4)}
  if(n===33&&(i===1||i===2)){
   v=i===1?p(0,.77)+p(.84,1.65)+p(1.71,2.72):p(5.7,6.98)+p(7.1,8.06)+p(8.13,8.89);
   pop=i===1||on('接着');hr=3*i+v;m=[Math.round(hr)];a=arc(56,90*i,hr*30,red,4)
  }
  if(n===34&&i===3&&on('向左')){hr=9;pop=true;m=on('九')?[9]:[]}
  return put(120+220*i,261,watch(hr,i===3&&n===34?p('向左','指着'):1,pop,m,a),.97)
 })
}
function sequenceShape(circle,angle,mark=0){
 if(circle)return dot(0,0,39,'white',ink,2.3)+rotate(pathD('M0 0H-39A39 39 0 0 1 0 -39Z','#92dedf',ink,2)+seg(-39,0,39,0,ink,2)+seg(0,-39,0,39,ink,2)+g(dot(-17,-17,8,sun),mark),angle);
 return g(box(-31,-31,62,62,'none','#bbcee3',1,2),mark)+rotate(pathD('M-31 -31V31H31Z','white',ink,2.6)+g(dot(-31,31,7,red),mark),angle)
}
function patternTask(n,t){
 let {on,p,d}=scene(n,t),circle=n>=39,delta=circle?-90:90,moveStep=n===38||n===42,done=n===38?on('圈中间'):n===42?on('圈中间'):0;
 let s=box(605,150,281,126,'#fffefa',navy,3,2)+seg(434,249,556,249,ink,3);
 s+=list(3,i=>{
  let mark=n===36?on(['左下','左上','右上'][i]):n===40?i===0?on('左上'):i===1?on('左下'):0:n===37||n===41||moveStep?1:0;
  let option=circle?sequenceShape(true,i*90):i===2?pathD('M-37 30L0 -10L37 30Z','white',ink,2.6):sequenceShape(false,i===1?270:0);
  return put(61+138*i,212,sequenceShape(circle,i*delta,mark))+arrow(114+138*i,212,144+138*i,212,ink,3)+put(653+93*i,212,option,.89)
 });
 if(moveStep){
  let v=circle?p('右下','到了'):p(.25,'右下'),w=circle?p('到了','所以'):p('右下','横边');
  s+=put(mix(337,495,w),212,sequenceShape(circle,delta*(2+v),1),1,v>.01?1:0)+g(ring(746,212,53,red),done)
 }else if(n===37||n===41){
  let v=circle?p(0,'从左下')+p('从左下','两步'):p('从左边','再转')+p('再转','跟时针');
  s+=put(373,386,sequenceShape(circle,v*delta,1)+arc(58,circle?-45:225,(circle?-45:225)+v*delta,red,4),1.4)+put(586,390,watch(3)+arc(124,0,90,blue,6),.66)
 }
 return s
}
const salmon='#ffc1b3',peach='#ffe1cd',rust='#cc795f';
function scissorsL(){
 let b=pathD('M-4 0L-5 -62L4 -75L4 5L-8 33H-14Z','#cfd8e2',navy,2)+oval(-17,47,12,21,'white',red,7);
 return rotate(b,-8)+rotate(scale(b,-1),8)+dot(0,0,6,'#ffc658',ink,2)
}
function cutSheet(which,v=1,x=0,y=0,center=false,lit=false){
 // 原纸中心始终是局部坐标原点，打开先左右镜像，再上下镜像。
 let up=which===1,a=up?0:120;
 let face=pathD(up?'M-120 0H-60L0 60V120H-120Z':'M-120 0H0V60L-60 120H-120Z',salmon,rust,1.7);
 let scrap=pathD('M0 60L-60 '+a+'H0Z',peach,rust,1.5);
 let edge=seg(0,60,-60,a,lit?red:rust,lit?4:2);
 let part=face+edge;
 let both=part+scale(part,Math.cos(pi*x));
 return both+scale(both,1,Math.cos(pi*y))+
  (v<1?put(41*v,(up?-45:45)*v,scrap+(center&&up?dot(0,0,7,blue):''),1,1-v)+seg(0,60,-60,a,ink,2.5,'6 5'):'')+
  (center&&!up?dot(0,0,7,blue):'')
}
function original7(result=0){
 let s=box(38,139,180,91,salmon,rust,1,1)+arrow(235,183,272,183,blue)+box(294,139,91,91,peach,rust,1,1)+seg(449,99,449,478,'#8b9eb4',2,'6 7');
 for(let i=0;i<2;i++){
  let x=149+i*210,xx=573+i*206;
  s+=put(x,292,cutSheet(i+1,0)+put(14,i?48:73,rotate(scissorsL(),i?-133:-45),.76),.86)+text(x-49,445,'剪法 '+(i+1),31,navy);
  s+=put(xx,252,cutSheet(2-i,1,1,1),.75)+text(xx,397,'（'+(i+1)+'）',34,navy)
 }
 if(result)s+=pathD('M100 394V411H252L272 469H777V431','none',red,4)+arrow(777,452,777,422,red,4);
 if(result===2)s+=arrow(320,411,556,420,blue,4);
 return s
}
function folding(v,w,center){
 let lower=box(-120,0,120,120,salmon,rust,0,2);
 let side=lower+scale(box(-120,0,120,120,peach,rust,0,2),1,Math.cos(pi*v)*-1);
 return side+scale(side,-Math.cos(pi*w))+g(seg(-120,0,120*(1-w),0,blue,4),v)+g(seg(0,0,0,120,blue,4),w)+(center?dot(0,0,7,blue):'')
}
function seventh(n,t){
 let {on,p,d,B}=scene(n,t),s='';
 if(n===43||n===47)return original7()+g(put(462,309,rotate(scissorsL(),30)),n===47?1-p(0,1.58):0);
 if(n<=46){
  let v=n===44?p('上边','压平'):1,w=n===45?p(.13,'别转动'):n===46?1:0;
  return list(2,i=>{
   let cut=i===0?p(2.94,5.29):p(8.83,11),a=i?120:0;
   let pic=n<46?folding(v,w,false):cutSheet(i+1,cut)+g(put(-60*cut+26,mix(60,a,cut)+(i?-26:26),rotate(scissorsL(),i?-135:-45),.65),cut<1?1:0);
   return put(229+438*i+85*w,263-85*v,pic,1.42)+text(229+438*i,465,'剪法 '+(i+1),29,navy)
  })
 }
 if(n===48){
  let v=p('盯住','最后'),w=p('最后',d-.1);
  return put(450+72*w,282-72*v,folding(v,w,on('点个点')),1.38)
 }
 if(n===53)return put(237,271,cutSheet(1,1,1,1)+ring(0,0,39),1.17)+put(618,271,cutSheet(2,1,1,1,true)+ring(0,0),1.17);
 let up=n<=50,first=n===49||n===51,v=first?p(.45,up?'正好':'纸中心'):1,x=first?p('先往右','缺口出现在') :1;
 if(n===49)x=p('先往右','长方形');
 let y=first?0:p(.1,up?'合在一起':'各有'),show=first?0:up?on('图二'):on('图一');
 if(show)return original7(up?1:2);
 return put(450+84*(1-x),278-84*(1-y),cutSheet(up?1:2,v,x,y,true,x>.78)+
  g(ring(0,0,34),n===50?on('洞'):n===52?on('中间'):0)+g(box(-120,-120,240,240,'none',green,0,4),n===50?on('四条'):0),1.42)
}
function frame(n,t,fb){
 const {p,on,during,d,B}=scene(n,t);
 let head=title(B),s='';
 if(n<=7){
  let f=n===2?p('沿这条',d-.1):n===3?1-p('画钩','这样'):n===5?p('横着折','上面')-p('没有','这里'):n===6?p('顺着','重合')-p('重合',d):n===7?p('机头','机翼')-p('尾翼','对一对'):0;
  let current=[-1,-1,0,0,1,1,2,3][n];
  s=list(4,i=>{
   let active=i===current,a=active&&(n===2?on('沿这条'):n===3?1:n===5?on('横着'):n===6?on('正中'):n===7?during('机头','对一对'):0);
   let h=n===2?(on('凹口')?3:on('尖尖')):n===3?2:n===4?on('尖'):n===5&&during('翻上去','没有')?2:n===7?on('机翼')+on('尾翼'):0;
   let checked=i===0&&(n>3||n===3&&on('画钩'))||i===2&&(n>6||n===6&&on('画钩'))||i===3&&n===7&&on('也画钩');
   return put(123+218*i,241,g(box(-103,-142,206,284,'#fffae2','none',18),active?1:0)+put(0,0,symmetry(i,active?f:0,a,active?h:0),active?1:.85)+brackets(187)+g(text(0,186,'√',54,red),checked?1:0))
  });
  if(n===3)head=terms([['五角星'],['（√）　',on('画钩'),red],['对称轴',on('对称轴'),blue,1]]);
  if(n===5)head=g(head,on('留空'));
  if(n===6)head=terms([['球拍'],['（√）',on('画钩'),red]]);
  if(n===7)head=g(head,on('对一对'))
 }else if(n===8){
  head='';
  s=put(142+235*p('沿着','朝向'),148,box(-58,-45,116,90,'#9ad7f0',navy,10)+arrow(-29,0,28,0))+
  g(text(647,119,'沿一个方向移，朝向不变',37,navy),on('朝向'))+label(647,184,'平移',43,red,on('平移'),1)+
  g(put(180,389,rotate(box(-14,-14,247,28,'#f6b760',navy,7),-68*p('绕着','叫旋转'))+dot(0,0,12,red,navy)),on('绕着'))+
  g(text(647,320,'绕着某一点转',38,navy),on('转动'))+label(647,390,'旋转',43,red,on('旋转'),1)
 }else if(n<=13){
  if(n===9)head=terms([['平移画 △　',on('三角')],['旋转画 ○',on('圆圈')]]);
  let say=n===10||n===13?'圆圈':'三角';
  if(n>=10)head=terms([[B.split('（')[0]+'　'],[n===13?'（○）':B.slice(B.indexOf('（')),on(say),red,1]]);
  s=list(4,i=>{
   let hot=i===n-10,v=n>10+i?1:hot?p(['扇叶','两边','顺着','绕着'][i],['是旋转','抽屉面','没转身','是旋转'][i]):0;
   let answer=n>10+i||hot&&on(say),circ=i===0||i===3;
   return put(119+220*i,244,g(box(-105,-125,210,250,'#fff6d7',sun,20,3),hot?1:0)+put(0,0,[fan,drawers,cargo,cube][i](v,hot),.9)+brackets(175)+g(circ?dot(0,175,20,'none',red,5):pathD('M-22 193L0 153L22 193Z','none',red,5),answer?1:0))
  })
 }else if(n<=20){
  s=fishBoard(n,t);
  if(n===15)head=terms([['头朝右　',on('朝右')],['背朝上',on('朝上')]]);
  if(n===16)head=terms([['左上　'],['涂',on('涂色'),red,1]]);
  if(n===18)head=terms([['斜着的、竖着的　',on('竖着')],['不涂',on('不能涂'),red,1]]);
  if(n===19)head=terms([['中间偏右　'],['上下两条都涂',on('两条都涂'),red,1]]);
  if(n===20)head=g(head,on('三条'))
 }else if(n<=28){
  if(n===21)s=list(4,i=>put(119+220*i,235,motif(i)+brackets(159)));
  else{
   let i=n<=23?0:n<=25?1:n===26?2:3;
   s=put(450,278,motif(i,n,t),1.79);
   let word={22:'绕着',23:'六瓣',24:'翻到',25:'半圈',26:'一次转',27:'平移',28:'重合'}[n];
   head=g(head,on(word))
  }
 }else if(n<=34){
  s=clockRow(n,t);
  if(n===31)head=g(head,on('十二时'));
  if(n===32)head=title(t<8.6?(on('顺时针')?'顺时针':''):t<10.62?'12':t<11.56?'12 → 1':t<12.63?'12 → 1 → 2':B);
  if(n===33)head=title(t<.85?'12 → 3':t<8.77?'12 → 3 → 6':B);
  if(n===34)head=g(head,on('九'))
 }else if(n<=42){
  s=patternTask(n,t);
  if(n===36)head=title(on('右上')?B:on('左上')?'左下 → 左上':on('左下')?'左下':'');
  if(n===37)head=g(head,on('顺时针'));
  if(n===38||n===42)head=terms([[n===38?'右下　':'右上　',on(n===38?'右下':'右上')],['圈中间',on('圈中间'),red,1]]);
  if(n===40)head=title(on('左下')?B:on('左上')?'左上':'');
  if(n===41)head=terms([['左上 → 左下',1],[' → 右下　',on('右下')],['逆时针',on('逆时针'),red,1]])
 }else if(n<=53){
  s=seventh(n,t);
  if(n===46)head=terms([['剪法 1　右上角　',on('右上角')],['剪法 2　右下角',on('右下角')]]);
  if(n===48)head=terms([['纸中心',on('点个点')],[' → 上边中间',on('最后')],[' → 右上角',p('最后',d-.15)===1?1:0,red]]);
  if(n===49)head=g(head,on('纸中心'));
  if(n===51)head=g(head,on('外边'));
  if(n===50||n===52)head=g(head,on(n===50?'图二':'图一'))
 }else if(n===54||n===57){
  head=n===54?title('本单元结束了，你想说些什么？'):terms([['我做了什么　',on('动了'),blue,during('动了','发现')],['我发现了什么',on('发现'),red,1]]);
  s=label(244,170,'我的收获是……',39,navy,1,n===54?on('写在'):0)+seg(94,276,800,276,navy,3)+seg(94,389,800,389,navy,3)
 }else if(n===55){
  head=terms([['轴对称　',on('轴对称'),red,during('轴对称','平移')],['平移　',on('平移'),red,during('平移','旋转')],['旋转',on('旋转'),red,1]]);
  s=box(67,151,545,233,'#fff6da',sun,20)+g(text(340,207,'我发现生活中有很多',39,ink),on('我发现'))+put(-108,0,terms([['轴对称、',on('轴对称')],['平移、',on('平移')],['旋转现象，',on('旋转')]],267,37))+g(text(340,327,'太有意思了！',39,ink),on('太有意思'))+
  put(742,258,box(-65,45,130,128,'#85c1ed',navy,35)+pathD('M-48 52L0 106L48 52Z','white',navy)+pathD('M-31 59L22 115L12 66Z',red,red)+dot(0,-8,65,'#ffdfc4',navy)+pathD('M-66 -10Q-80 -79 0 -80Q81 -78 63 -6L43 -34L23 -28L2 -43L-22 -24L-38 -32Z',coal,coal)+dot(-25,-2,5,ink)+dot(25,-2,5,ink)+pathD('M-13 21Q0 39 13 21','none',ink,4))
 }else{
  let side=pathD('M0 0Q69 5 10 94V113H150V141H63V213H34V262Q83 240 79 288H14V213H0Z','#88ded9',aqua,2);
  let kid=side+scale(side,-1),v=p('一打开','手拉手');
  s=title('包子的发现',119,34,green)+put(429,163,put(-150,0,kid)+scale(put(-150,0,kid),Math.cos(pi*v))+g(seg(0,114,0,141,green,9)+ring(0,127,28),on('留一小段')),.91)
 }
 return svg(head+s,n)
}
