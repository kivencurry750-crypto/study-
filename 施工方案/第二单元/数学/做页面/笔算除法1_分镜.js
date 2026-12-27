const lesson={key:'sx2-bs1',title:'笔算除法1',pages:'第 15～16 页',topic:'做一做',end:22,ch:[[1,'例 1'],[4,'分小棒'],[5,'写竖式'],[19,'验算'],[22,'小结']],ex:[[23,33,'第 1 题'],[34,46,'第 2 题'],[47,51,'第 3 题']],sequences:{'-1':Array.from({length:22},(_,i)=>i+1).flatMap(i=>i>=12&&i<=16?[]:i===20?[20,60]:i===18?[18,52]:i===21?[21,56]:[i])},q:{52:[['商里的 1','第一条横线下 16 里的 1','最后的 0'],'第一条横线下 16 里的 1',54,53,55],56:[['15＋3','15×3','15－3'],'15×3',58,57,59]},
 gaps:{3:1.2,5:1.2,6:1.2,19:1.2},wait:{23:'我做好了，看讲解',34:'我做好了，看讲解',47:'我做好了，看讲解'}};
lesson.cards={
 23:'计算。请先填好前2道竖式里的方框，再独立写完后2道。',
 47:'园林工人种96棵树苗，如果种成4行，每行种多少棵？如果种成6行，每行种多少棵？'
};
const person=dot(0,-10,8,'#ffdbad',navy,1.5)+pathD('M-10 12Q-10 -3 0 -3Q10 -3 10 12Z',aqua,navy,1.6)+pathD('M-10 -12Q-8 -23 6 -18L12 -12Z',red,red,1);
const sapling=seg(0,-4,0,12,'#99602b',3)+oval(-5,-5,6,4,green,green,1)+oval(5,-10,6,5,aqua,aqua,1);
function model36(b=0,open=0,dist=0,fold=1,early=false){
 let a=frames(2,309,122,806,dist===1?0:-1);
 for(let i=0;i<3;i++){
 let v=i===2?0:smooth(b*2-i),x=mix(204+i*60,170+i*403,v),y=mix(148,310,v);
 a+=put(204+i*60,148,stick(),1,.11*v);
 if(i!==2||!open)a+=put(x,y,stick(),1,fold);
 a+=list(10,j=>{
 let k=(early?6:0)+j,r=early?smooth((Math.max(0,dist*18-8)*1.2-j)/3):smooth((dist*18-k)/3),u=mix(130+(i*10+j)*18,x,fold);
 return put(mix(mix(u,190+j*34,open),213+k%2*403+(k>>1)*22,r),mix(y,310,r),stick(false),.94,i===2&&open?open:1-fold)
 })
 }
 return a+list(6,i=>{
 let k=early?i:i+10,v=smooth((dist*18-k)/3);
 return put(mix(mix(670+i*18,530+i*34,Math.max(fold*.6,open)),213+k%2*403+(k>>1)*22,v),mix(148,310,v),stick(false,blue))
 })
}
function frame(n,t,state){
 let {yes:Y,prog:P,time:T,d,show:S,write:W,B}=cues(n,t),a='';
 if(n<=3){
 let f=n===3?P('再拿','试着'):0;
 a=title(n===1?'第 15 页　2. 笔算除法':n===2?'36名　2个社区':B)+put(115,164,building('学校'),.87,1-f)+list(36,i=>put(222+i%12*51,105+Math.floor(i/12)*43,person,1.1,1-f)+put(130+i*18,148,stick(false),.9,f))+list(2,i=>tag(248+i*403,281,'社区 '+(i+1),221,n===2&&Y('两个社区')))+frames(2,388,108,806);
 if(n===2)a+=S('平均',label(450,281,'平均',38,red,1,1))
 }else if(n===4){
 a=model36(0,0,0,P('十根','三捆'))+W(48,[['用','36÷2＝____']])+W(439,[['三捆','3个十'],['六根','和6个一']])
 }else if(D[n].id.startsWith('M')){
 a=NV.play('split',Number(D[n].id.slice(1))-11,n,t)
 }else if(n===17)a=model36(P('等剩下','拆开'),P('拆开','十根'),P('六根','每边')*8/18+P('十根','五根')*10/18,1,true)+W(439,[['三根','先分6根，每份3根'],'　',['五根','再分10根，每份5根']],36);
 else if(n===18){
 const f=P('剩下','合起来'),m=P('合起来',d);
 a=list(2,i=>put(i*447+8,91,model36(1,i?f:1,i?m:1,1,!i),.49)+tag(228+444*i,72,i?'先分十位':'先分个位',327,!!i,36))
 +line(350,'3 根 ＋ 5 根',35,navy,228)+S('合起来',line(350,'16 根一起分',35,blue,672))+line(430,'每份都是 1 捆 8 根',38,green)
 }else if(n>=52&&n<=55){
 let hot=n===54&&Y('十六')?'r0':n===55?(Y('第一条')?'r0':'q0'):'';
 a=divisionAt(710,109,36,2,99,{guide:true,hot},1.17)+put(0,74,model36(n===53?P('三捆','送走'):n===18?0:1,0,0),.61)+line(416,n===54&&Y('剩下')?'3－2＝1（个十）':n===55&&Y('十六')?'10＋6＝16':'36÷2＝18',39,blue,269);
 if(hot==='r0')a+=arrow(658,284,212,187,red,3)
 }else if(n===19||n===21){
 a=model36(1,1,1)+title(n===19?'每个社区 18 人':'两份合起来正好 36 人')+line(438,n===19?'18 × 2 ＝ ？':'36 ÷ 2 ＝ 18（名）',42,green)
 }else if(n===22)a=title('看完啦！',69,58)+divisionAt(242,187,36,2,99,{hot:Y('对齐')?'q0':''},.89)+W(133,[['从高位','从高位分'],'　',['对齐','对齐数位']],31)+S('验算',line(276,'商×除数＝被除数',38,blue,595))+S('第十六',line(377,'做一做　1　2　3',32,green,595));
 else if(n===23)a=title('计算')+manyDiv([[68,2],[42,3],[78,2],[96,4]],2,1.1,126);
 else if(n===26)a=divisionAt(217,114,42,3,0,{blanks:true},1.2)+put(550,177,list(4,i=>put(i*45,0,stick()))+list(2,i=>put(185+i*25,0,stick(false))))+line(371,'42÷3',48,blue,643);
 else if(n===29)a=Y('后两题')?manyDiv([[78,2],[96,4]],0,1.24):divisionAt(225,107,42,3,99,{hot:'r0'},1.25)+line(224,B,34,blue,590,504);
 else if(n===34)a=promptGrid(n);
 else if(n===47){
 let f=P('棵树苗','如果');
 a=title('96棵树苗')+g(list(96,i=>put(120+i%12*60,105+(i/12|0)*41,sapling,1.13)),1-f)
 +g(list(9,i=>put(142+i*54,212,stick(),1.39))+list(6,i=>put(642+i*24,212,stick(false,blue),1.39))
 +tag(271,375,'4行',225,Y('四行')&&!Y('六行'))+tag(629,375,'6行',225,Y('六行')),f)
 }
 else if(n>=56){
 let f=n<=57?0:P('十五乘','四十五');
 a=title('45÷3＝15')+frames(3,270,142,810)+list(3,j=>put(mix(112+j*270,315+j*48,f),mix(270,154,f),stick())+list(5,i=>put(mix(167+j*270+i*20,490+(j*5+i)*15,f),mix(270,154,f),stick(false))))+(n>57?W(431,[['十五乘','15×3'],['四十五','＝45']]):'')
 }else{
 let table=[[24,68,2,'写三','六个','分完','写四','得八','没剩','三十四'],[27,42,3,'写一','三个','剩的','写四','十二个，','分完','十四'],[30,78,2,'写三','六个','余一','写九','得十八','分完','三十九'],[32,96,4,'写二','八个','剩一','写四','四四','分完','二十四'],[35,84,6,'写一','六个','还剩','写四','四六','分完','~十四'],[38,75,3,'写二','六个','剩一','写五','三五','没剩','二十五'],[41,95,5,'写一','五个','还剩','写九','五九','用完','十九'],[44,76,4,'写一','四个','留下','写九','四九','没剩','十九'],[48,96,4,'写二','八捆','还剩','写四','四四','分完','二十四'],[50,96,6,'写一','六捆','还剩','写六','六六','分完','十六']];
 let [base,num,div,b,c,e,h,j,k,l]=table.filter(r=>r[0]<=n).pop(),step=n-base;
 if(step===2)a=checkWork(n,t,num,div,[['写四','写五','写五','写六'][(n-37)/3],['得八','得七','得九','得七'][(n-37)/3]]);
 else {
 let events=step?[0,0,0,0,'落',h,j,k]:[0,b,c,e];
 a=drawDivision(n,t,num,div,events,step?l:null,n>47?'（棵）':'',{start:[0,0]});
 if(n>47&&step&&Y(l))a=divisionAt(723,103,96,div,99,{guide:true},1.12)+list(96,i=>put(34+(i%(96/div))*506/(96/div-1),86+Math.floor(i/(96/div))*47,sapling,.76))+line(429,B.split('　').pop(),38,green,288)
 }
 }
 return svg(a,n)
}

function tasks(n){
 if(n===23)return [written(68,2),written(42,3),...quotients([[78,2],[96,4]])];
 if(n===34)return quotients([[84,6],[75,3],[95,5],[76,4]]);
 return [['4行，每行',24,'棵'],['6行，每行',16,'棵']]
}
