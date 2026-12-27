// 四课共用。图中各步以原台词中词语的起点为准，~ 表示最后一次出现。
function lessonFlow(skip=[]){
 lesson.wait={};
 lesson.sequences={'-1':Array.from({length:lesson.end},(_,i)=>i+1).filter(i=>!skip.includes(i))};
 lesson.ex.forEach(([a,b],i)=>lesson.sequences[i]=Array.from({length:b-a+1},(_,k)=>a+k));
 lesson.ordered=Object.keys(lesson.q).map(Number)
}
function frame(n,t,state){
 const {yes:Y,time:T,prog:P,d,show:S}=cues(n,t);
 const flash=a=>Y(a)&&t-T(a)<1.1?Math.abs(Math.sin((t-T(a))*Math.PI/.55)):0;
 const idx=(...a)=>a.filter(Y).length-1;
 function read(rows,y=42,h=53,z=36){
  let j=idx(...rows.map(r=>r[0]));
  return rows.map(([a,s],i)=>{
   const hot=j===i&&state!=='preview',w=Math.min(854,units(s)*z+26);
   return (hot?box(450-w/2,y+i*h-z*.62,w,z*1.24,gold)+seg(455-w/2,y+i*h+z*.64,445+w/2,y+i*h+z*.64,red,3):'')+line(y+i*h,s,z,navy)
  }).join('')
 }
 // 标注贴着两个运算数，结果出现时圈转到结果上。
 function calc(y,expr,begin,end,names='',until=Infinity,x=450,z=46){
  if(!Y(begin))return '';
  let [a,op,b,res,unit]=expr.match(/^(\d+)([×÷＋－])(\d+)＝(\d+)(.*)$/).slice(1);
  const done=Y(end),hot=!Y(until),c=names.split('|');
  let w=[a,op,b,'＝',res,unit].map((v,i)=>z*(units(v)+(i%2===0?.68:.12)));
  let u=x-w.reduce((l,r)=>l+r,0)/2;
  return [a,op,b,'＝',res,unit].map((v,i)=>{
   const mid=u+w[i]/2;u+=w[i];
   if(i>=4&&!done)return '';
   const color=i===0?blue:i===2?red:i===4?green:navy,lit=hot&&(done?i===4:i===0||i===2);
   let body=(lit?oval(mid,y,w[i]/2,z*.66,gold,color,3):'')+text(mid,y,v,z,color);
   if(c[i/2]&&i<=2&&hot)body+=line(y-z*1.19,c[i/2],z*.56,color,mid,i===0?z*3.55:z*2.9);
   return body
  }).join('')
 }
 function chain(rows,marks,focus,y=126,h=110,z=50,x=270){
  const k=idx(...marks);
  return rows.map((s,i)=>{
   if(i>k)return '';
   const hot=i===k,part=focus[i]||s,before=s.indexOf(part),left=x+units(s.slice(0,before))*z,w=units(part)*z,b=y+i*h;
   return (i?text(x-z*.66,b,'＝',z,navy):'')+(hot?box(left-5,b-z*.63,w+10,z*1.26,gold)+seg(left,b+z*.68,left+w,b+z*.68,red,4):'')+
    [...s].map((ch,j)=>text(x+(units(s.slice(0,j))+units(ch)/2)*z,b,ch,z,i===2?green:navy)).join('')+
    (hot&&i<2?[...part.matchAll(/\d+/g)].map((m,j)=>oval(left+(units(part.slice(0,m.index))+units(m[0])/2)*z,b,(units(m[0])/2+.17)*z,z*.57,'none',j?red:blue,3)).join(''):'')
  }).join('')
 }
 return svg(drawLesson({n,t,state,Y,T,P,S,d,flash,idx,read,calc,chain}),n)
}
const units=s=>[...String(s)].reduce((a,b)=>a+(/[0-9A-Za-z]/.test(b)?.64:b===' '?.36:1),0);
const rowArt=(count,y,gap,fn,x=450)=>list(count,i=>put(x+(i-(count-1)/2)*gap,y,fn(i)));
function strips(x,y,w,k,val='',total='',lit=0,fill=k,draw=k){
 const dx=w/k;
 return list(k,i=>{
  let f=clamp(draw-i),hot=typeof lit==='function'?lit(i):i<lit;
  return f<=0?'':(hot?box(x+dx*i+3,y-58,dx-6,57,gold,'none',8):'')+
   seg(x+i*dx,y,x+(i+f)*dx,y,hot?red:navy,5)+seg(x+i*dx,y-18,x+i*dx,y,navy,4)+
   (i<fill&&val?line(y-33,val,34,hot?red:blue,x+(i+.5)*dx,dx-6):'')
 })+(draw>=k?seg(x+w,y-18,x+w,y,navy,4)+(total?brace(x,y+8,w,total):''):'')
}
function cells(rows,widths,y,h,lit=()=>false,x=450,z=33){
 return rows.map((r,j)=>{
  let u=x-widths.reduce((a,b)=>a+b)/2;
  return r.map((s,i)=>{
   let w=widths[i],m=u+w/2,b=y+h*j,hot=lit(j,i);u+=w;
   return box(m-w/2,b-h/2,w,h,hot?'#fff3bd':!j?sky:'white','#5584a7',0,2)+
    (hot&&s!==''?oval(m,b,Math.min(w*.48,units(s)*z*.5+12),h*.43,'none',red,3):'')+line(b,s,z,hot?red:navy,m,w-12)
  }).join('')
 }).join('')
}
const tree=seg(0,0,0,-73,'#98663e',10)+oval(0,4,35,7,'#cce8bd','none')+
 dot(-17,-57,25,'#64bb79',green,2)+dot(18,-57,25,'#6bc789',green,2)+dot(0,-86,31,'#92d872',green,2)+seg(-12,-95,-5,-101,'white',5);
const truck=box(-65,-47,83,51,'#ffd582',navy,6)+pathD('M18 -34H45L65 -12V5H18Z',aqua)+pathD('M28 -28H42L54 -12H28Z','white',navy,2)+seg(-55,-33,8,-33,'#fff6d1',5)+wheels();
function wheels(){return [-39,40].map(x=>dot(x,6,14,navy)+dot(x,6,6,'white')).join('')}
const sedan=pathD('M-65 5L-62 -15L-36 -20L-17 -42H21L43 -18L65 -11V5Z',paper)+pathD('M-25 -20L-12 -36H15L30 -20Z',sky,navy,2)+wheels();
function route(y,k=1,f=0,car='',s='',hot=false,a='A 城',b='B 城'){
 const x=130,w=640;
 return text(61,y,a,34,navy)+text(838,y,b,34,navy)+
 list(k,i=>seg(x+w*i/k,y,x+w*(i+1)/k,y,hot?sun:'#99b6ce',14)+seg(x+w*i/k,y-10,x+w*i/k,y+10,navy,4)+
 (s&&f*k>=i+.98?line(y+38,s,31,blue,x+w*(i+.5)/k,w/k-6):''))+
 seg(x+w,y-10,x+w,y+10,navy,4)+seg(x,y,x+w*f,y,green,5)+put(x+20+(w-72)*f,y-22,car,.89)
}
function travelTable(y,hot=()=>false,ans='？',count=6){
 const v=['货车',60,3,'轿车',2,ans].map((v,i)=>i<count?v:'');
 return cells([['车型','每小时行驶的路程/千米','时间/时'],v.slice(0,3),[v[3],v[5],v[4]]],[146,461,175],y,65,hot)
}
function quizSpec(a,b,n){return [['A　'+a,'B　'+b],'A　'+a,n+2,n+1,n+2]}
// 例九开始
const lesson=textbook(34,[[41,44,'第 33 页 · 第 1 题'],[45,47,'第 33 页 · 第 2 题']],[[1,'例 9 · 买树苗'],[5,'画线段图'],[7,'两种思路'],[10,'列式解答'],[15,'小题 1'],[18,'例 10 · 两城之间'],[21,'列表'],[24,'列式解答'],[29,'小题 2'],[32,'回顾']],'sx2-jj2','解决问题（二）','第 31～33 页');
lesson.q={15:quizSpec('一本多少钱','五本比三本多几本',15),29:quizSpec('家到学校有多远','小亮比姐姐多走几分钟',29)};
lessonFlow([16,17,30,31]);
lesson.cards={41:'5辆卡车每次可运货25吨。照这样计算，9辆卡车每次运货多少吨？120吨货物需要多少辆卡车一次运完？',45:'某小学收到一批捐赠的电脑。如果每班分3台，正好可以分给15个班。如果每班分5台，可以分给几个班？'};
function tasks(n){return n===41?[['9辆车运',45,'吨'],['一次运完需要',24,'辆']]:[['可以分给',9,'个班']]}
function thought(reverse,hot){
 const y=i=>reverse?300-i*110:80+i*110;
 return seg(85,y(0),143,y(1))+seg(275,y(0),143,y(1))+seg(143,y(1),224,y(2))+seg(352,y(1),224,y(2))+
 tag(85,y(0),'4 棵树苗',149,hot===0,29)+tag(275,y(0),'300 元',146,hot===0,30)+tag(143,y(1),'1 棵树苗多少钱',246,hot===1,30)+tag(352,y(1),'6 棵',97,hot===2,29)+tag(224,y(2),'6 棵树苗的总价钱',300,hot===2,30)
}
function drawLesson({n,t,Y,T,P,S,d,flash,idx,read,calc,chain}){
 const trees=(k,y,w=126)=>rowArt(k,y,w,()=>tree);
 const pair=(x,y,z=1,a=0,b=0)=>put(x,y,strips(0,0,400,4,'','300 元',a)+strips(0,150,600,6,'',n===13?'450 元':'？元',b),z);
 const both=(f,g,lit)=>route(142,3,f,truck,'60 千米',lit)+route(294,2,g,sedan,n===22?'':'90 千米',lit)+[130,770].map(x=>seg(x,149,x,281,blue,2,'6 6')).join('');
 const pc=box(-30,-24,60,40,sky,navy,5)+seg(-18,25,18,25,navy)+seg(0,16,0,25)+seg(-21,-13,4,-13,aqua,4);
 switch(n){
 case 1:return title('第 31 页　例 9',68)+title('解决问题（二）',152,60,navy)+put(153,340,dot(0,-54,38,'#ffdfaf',navy)+pathD('M-49 -65Q-23 -150 49 -65Z',gold)+dot(-12,-55,4,navy)+dot(12,-55,4,navy)+pathD('M-10 -39Q0 -29 10 -39','none',red)+box(-51,-13,102,76,aqua,navy)+text(0,26,'王师傅',27,'white'))+put(111,0,trees(4,394,132));
 case 2:case 3:{
  const k=n===2?idx(0,'共花','买六','需要'):idx('四棵','三百元','买六','需要');
  const part=(x,y,s,i)=>tag(x,y,s,172,k===i,37)+(k===i?oval(x,y,84,35,'none',red,4):'');
  return (n===2?read([[0,'王师傅买了4棵树苗，'],['共花','共花了300元。'],['如果','如果按照同样的价钱买6棵，'],['需要','需要多少钱？']],31,45,32):title('同样的价钱',92))+
   list(2,i=>i&&n===2&&k<2?'':part(106,261+147*i,i?'6 棵':'4 棵',2*i)+rowArt(i?6:4,308+i*147,79,()=>put(0,0,tree,.8),450)+
    (n===3||k>=i*2+1?part(789,261+147*i,i?'？元':'300 元',2*i+1):''))
 }
 case 4:return title('同样的价钱',80)+trees(6,279,138)+rowArt(6,340,138,i=>seg(0,-62,0,-24)+tag(0,0,'？元',116,t>.25*i,34));
 case 5:case 6:{
  let f=n===5?P('画一小段','表示')+3*P('四棵','合起来'):4,h=n===6?6*P(0,'每段'):0;
  return (n===5?title('一小段表示一棵树苗的价钱',30,37):label(450,42,'线段图',41,blue,1,flash('线段图')))+
   list(4,i=>put(151+i*118,142+51*clamp(f-i),tree,.65,1-clamp(f-i)))+
   strips(92,190,472,4,'',n===6||Y('三百')?'300 元':'',n===5?1:0,0,f)+strips(92,374,708,6,'',n===6&&Y('要求')?'？元':'',6,0,h)
 }
 case 7:case 8:{
  let a=n===7?(Y('一段')?1:0):(Y('一棵')?1:2);
  return title(n===7?'从已知条件想起':'从问题想起')+pair(28,166,.68,n===7?(a?1:4):0,n===8?(a===1?1:6):0)+put(460,50,thought(n===8,a))
 }
 case 9:return title('第一步都求什么？')+put(0,60,thought(false,1))+put(445,60,thought(true,1))+label(450,450,'先求 1 棵树苗多少钱',40,green,1,flash('一棵'));
 case 10:case 11:{
  const a=n===10,b=!a||Y('七十五'),f=a?0:P(0,'七十五乘');
  return title(a?'先求一棵的价钱':'再求六棵的价钱')+strips(90,137,472,4,b?'75元':'','300 元',a?4:0)+
   strips(90,291,708,6,a?'':'75元',!a&&Y('四百五十')?'450 元':'',a?0:6,Math.ceil(6*f))+
   (a?calc(451,'300÷4＝75（元）','三百除','七十五','4棵一共的钱|4棵'):calc(451,'75×6＝450（元）','七十五乘','四百五十','1棵的钱|6棵'))
 }
 case 12:case 26:return title('综合算式')+(n===12?chain(['300÷4×6','75×6','450（元）'],['三百','是一棵','四百五十'],['300÷4'],155):chain(['60×3÷2','180÷2','90（千米）'],['六十','是这条','九十'],['60×3'],155));
 case 13:return title('原题　4 棵共 300 元')+pair(47,157,.64,Y('七十五乘')?4:0,Y('七十五元')?1:6)+
 calc(176,'450÷6＝75（元）','四百五十','七十五元','','七十五乘',666,36)+calc(302,'75×4＝300（元）','七十五乘','三百元','',Infinity,666,36)+S('三百元',pathD('M690 339V401H865V47H658','none',green,4)+arrow(658,47,625,47,green)+title('和原题一样，算对了！',450,39,green));
 case 14:return trees(6,253)+S('答',title('答：如果买 6 棵，需要'+(Y('四百五十')?' 450 元。':'……'),371,46));
 case 15:return read([[0,'3 本本子 12 元。'],['照这样','照这样的价钱，买 5 本要多少钱？'],['第一步','第一步先求什么？']],135,108,44);
 case 16:case 17:{
  let a=n===17&&Y('四元'),b=n===17&&Y('四乘五');
  return title(n===16?'每一段表示什么？':'先求一本多少钱')+strips(125,153,390,3,a?'4元':'','',3)+strips(125,273,650,5,b?'4元':'','',b?5:0)+
   (n===16?'':calc(405,'12÷3＝4（元）','十二','四元','','四乘五',225,39)+calc(405,'4×5＝20（元）','四乘五','二十','',Infinity,658,39))
 }
 case 18:return title('第 32 页　例 10',94,52)+route(295,1,0,truck);
 case 19:return read([[0,'张叔叔开货车从 A 城到 B 城。'],['货车每','货车每小时行驶60千米，'],['三小时','3小时到达。'],['黄叔叔','黄叔叔开轿车从 A 城去 B 城，'],['两小时','2小时到达。'],['轿车平均','轿车平均每小时行驶多少千米？']],29,43,32)+route(345,1,0,truck)+route(450,1,0,sedan);
 case 20:{
  let f=P('就是','~六十');
  return title('货车每小时行驶 60 千米')+route(368,3,f/3,truck,'60 千米')+dot(450,180,76,'white',blue)+list(12,i=>put(450,180,rotate(seg(0,-60,0,-70),i*30)))+put(450,180,rotate(seg(0,0,0,-42),30*f)+rotate(seg(0,0,0,-58,red),360*f))+text(654,181,'1 小时',38,blue)
 }
 case 21:case 23:{
  let i=n===23?5:idx('货车','六十','三小时','轿车','两小时','问号');
  return title(n===21?'列表整理条件和问题':'要求轿车每小时走多远')+route(162,1,0,truck,'',n===23&&Y('这条路'))+
   travelTable(246,(r,c)=>n===21?[[0,0,0],[0,1,2],[3,5,4]][r][c]===i&&r>0:n===23&&(!Y('这条路')?r===2&&c===1:Y('货车')&&r===1&&c>0),'？',n===21?i+1:6)
 }
 case 22:return both(P(0,'路程相等'),P(0,'路程相等'),true)+label(450,421,'路程相等',49,green,1,flash('路程相等'));
 case 24:return title('先求 A 城到 B 城的路程')+route(230,3,P(0,'六十乘'),truck,'60 千米',true)+calc(409,'60×3＝180（千米）','六十乘','一百八十','每小时走的|3小时');
 case 25:return route(87,2,P(0,'一百八十除'),sedan,Y('九十')?'90 千米':'',true)+travelTable(178,(r,c)=>r===2&&c===1,Y('九十')?90:'？')+calc(435,'180÷2＝90（千米）','一百八十除','九十','路程|2小时');
 case 27:return both(1,1,true)+calc(399,'90×2＝180（千米）','九十','一百八十','','货车',231,33)+calc(399,'60×3＝180（千米）','六十乘','~一百八十','',Infinity,664,33)+S('路程相等',title('路程相等，算对了！',464,34,green));
 case 28:return route(221,2,1,sedan,'90 千米')+title('答：轿车平均每小时行驶'+(Y('九十')?' 90 千米。':'……'),362,43);
 case 29:return read([[0,'小亮从家走到学校，每分钟走60米，'],['八分钟','8分钟走到。'],['姐姐走','姐姐走同一条路，6分钟走到。'],['姐姐每','姐姐每分钟走多少米？'],['第一步','第一步先求什么？']],76,87,40);
 case 30:case 31:return title(n===30?'什么是一样的？':'先求家到学校有多远')+route(150,n===30?1:8,1,'',n===31?'60米':'',true,'家','学校')+route(275,n===30?1:6,1,'',n===31&&Y('八十。姐姐')?'80米':'',true,'家','学校')+
 (n===30?'':calc(420,'60×8＝480（米）','六十','四百八十','','再求',222,36)+calc(420,'480÷6＝80（米）','四百八十除','八十。姐姐','',Infinity,664,36));
 case 32:return tag(230,42,'例 9　每棵的价钱不变',404,!Y('例十'))+put(112,197,tree,.8)+strips(225,188,621,6,'75元','',6,Math.ceil(6*P('除法','例十')))+put(mix(110,276,P('先用除法','再用乘法')),mix(241,111,P('先用除法','再用乘法')),tag(0,0,'75元',96,true,23))+
 S('例十',tag(235,287,'例 10　两城的路程不变',421,true)+route(433,Y('再用除法')?2:3,Y('再用除法')?P('再用除法',d):P('先用乘法','再用除法'),Y('再用除法')?sedan:truck,'',true));
 case 33:return title('先找出什么是一样的')+(Y('列表')?tag(790,112,'例 10',130,true,30)+route(190,1,0,truck)+travelTable(265,(r,c)=>r>0&&c===1):tag(790,112,'例 9',130,true,30)+pair(230,190,.9,Y('线段图')?4:0));
 case 34:return title('看完啦！',240,70);
 case 41:return read([[0,'5辆卡车每次可运货25吨。'],['照这样','（1）照这样计算，9辆卡车每次运货多少吨？'],['一百二十','（2）照这样计算，120吨货物需要多少辆卡车一次运完？']],65,81,36)+rowArt(5,359,158,()=>truck);
 case 42:case 43:{
  let k=n===42?5:9;
  return title(n===42?'每辆车运的一样多，共 25 吨':'9 辆卡车每次运多少吨？')+rowArt(k,231,810/k,i=>put(0,0,truck,n===42?1:.62)+put(0,-93,tag(0,0,'5吨',87,true,29),1,n===42?+Y('五。一辆'):clamp(P(0,'五乘九')*9-i)))+
   (n===42?calc(399,'25÷5＝5（吨）','二十五','五。一辆','总吨数|5辆'):calc(399,'5×9＝45（吨）','五乘九','四十五','一辆运的|9辆'))
 }
 case 44:return title('120 吨里有几个 5 吨？')+pictureGrid(8,24,i=>text(0,-20,'5吨',23,blue)+g(oval(0,-19,38,18,gold,red,2)+text(0,-20,'5吨',23,navy)+seg(0,0,0,9)+put(0,32,truck,.42),clamp(24*P(0,'一百二十除')-i)),450,206,104,93)+calc(440,'120÷5＝24（辆）','一百二十除','二十四','总吨数|每辆运的');
 case 45:return read([[0,'某小学收到一批捐赠的电脑。'],['如果每班分三','如果每班分3台，正好可以分给15个班。'],['如果每班分五','如果每班分5台，可以分给几个班？']],55,78)+rowArt(3,352,196,()=>put(0,0,pc,2.2));
 case 46:case 47:{
  let a=n===46,k=a?3:5,f=a?1-P('三乘','四十五'):P('每班','四十五除');
  return title(a?'每班 3 台，15 个班':'45 台电脑，每班分 5 台')+pictureGrid(15/k,45/k,i=>g(tile(0,0,k*53,77,true),clamp(f*45/k-i))+rowArt(k,0,50,()=>put(0,0,pc,.72),0),450,204,k*55,89)+
   (a?calc(433,'3×15＝45（台）','三乘','四十五','每班台数|班数'):calc(433,'45÷5＝9（班）','四十五除','九。','总台数|每班台数'))
 }
 }
}
