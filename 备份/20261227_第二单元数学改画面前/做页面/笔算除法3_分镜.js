const lesson=textbook(46,[[47,49],[50,66],[67,84],[85,101],[102,116]].map(([a,b],i)=>[a,b,'第 '+D[a].page+' 页 · 第 '+(i%3+1)+' 题',D[a].page+'页 '+(i%3+1)]),[[1,'例 4 · 空盘子'],[10,'例 5 · 两套书'],[21,'十位不够分'],[29,'例 6 · 跳绳'],[37,'买长跳绳'],[44,'小结']],'sx2-bs3','笔算除法3','第 22～24 页');
setQuiz(9,117,['8÷0','0÷8','8－0'],'0÷8');
setQuiz(28,121,['15','105','115'],'105');
lesson.gaps={2:1.2,5:1.2,7:1.2,10:1.2,12:1.2,13:1.2,21:1.2,22:1.2,29:1.2,31:1.2,37:1.2,39:1.2,42:1.2,44:1.2};
lesson.cards={47:'先把4个得数填好，再指一指，哪1道用的是加法？',50:'先填好第1道竖式，再做右边3道。十位上是零，商的十位该怎么写？',67:'先算这4题。第1道横线下，为什么有2个格子并排呢？',85:'4个竖式请你先写完。最后落下来的数，各够分1轮吗？',102:'请把4道横式写成竖式算一算。别忘了看一看，商的第1位写在哪儿。'};
const sets={50:[[804,4],[402,2],[609,3],[606,6]],67:[[312,3],[316,3],[545,5],[624,6]],85:[[750,5],[980,7],[631,3],[843,6]],102:[[360,3],[680,4],[262,6],[403,8]]};
function tasks(n){
 return n===47?[['0÷3＝',0],['0÷9＝',0],['0×7＝',0],['0＋6＝',6],['加法是','0＋6',['0÷3','0÷9','0×7','0＋6']]]:sets[n].map(a=>simpleRows(...a))
}
function plates(k,y=243,active=-1){
 let dx=Math.min(160,814/k);
 return pictureGrid(k,k,i=>oval(0,0,dx*.44,dx*.19,i===active?gold:sky,blue)+oval(0,0,dx*.33,dx*.11,'white','#7fadd6',2),450,y,dx)
}
const orange=bead(0,0,'#f39c27',20)+pathD('M0 -17q4 -20 22 -8q-9 13 -22 8',green,green);
function books(n,t){
 let {yes:Y}=cues(n,t);
 return title('例 5　促销',44)+list(2,i=>{
 let x=235+430*i;
 return tile(x,228,405,287,n===21&&i===1)+line(124,i?'《少儿百科全书》':'《中国古典名著》',35,navy,x,394)+list(2,j=>put(x+(j-.5)*131,205,list(4,h=>box(20*h-40,-35,17,70,[aqua,sun,paper,blue][h],navy,3,1)+seg(20*h-37,-22,20*h-27,-22,'white',3))))+text(x,280,'1套：'+(i?125:120)+'元',32)+label(x,337,'2套：'+(i?216:208)+'元',34,navy,1,+(n===11&&!i&&Y('两套')))
 })+(n===11&&Y('平均')?line(435,'208÷2＝____',40,blue):'')
}
function rackRope(long=false){
 return box(-65,-60,130,120,'#fff4de','#d3a465',12)+pathD('M-32 12C-88 -67 69 -67 33 12M-24 12C-60 -48 45 -48 25 12','none',long?blue:aqua,6)+list(2,i=>box(i*56-36,8,16,39,sun,navy,5,2))
}
function frame(n,t,state){
 const {time:T,yes:Y,prog:P,show:S,write:W,B,d}=cues(n,t),end=state==='preview',L=(...a)=>timed(n,t,...a);
 let a='';
 if(n<=6||n===48){
 let k=n===4?(Y('四个盘')?4:2):n===48?(Y('九人')?9:3):5;
 a=title(n===48?'0÷3　　0÷9':'第22页　例4',47)+S(n===1?'想象':0,box(30,103,840,213,'#fff4e2','none')+put(450,147,pathD('M-73 -26H73L55 31H-55Z','#eac08b','#ae723d')+oval(0,-25,73,16,'#fff','#ae723d')+seg(-56,7,56,7,'#ae723d',3))+plates(k,252,n===2?Math.floor(P('五个','试着')*5):n===3?Math.floor(P(0,'零除')*5):-1));
 if(n===48)a+=W(370,['0÷3', ['都得零','＝0'],'　0÷9',['都得零','＝0']])+S('乘三',line(444,'验　0×3＝0　0×9＝0',35,green));
 else{
 a+=list(3,i=>tag(176+i*274,366,'0÷'+[5,2,4][i]+'＝'+(n>[3,4,4][i]||n===[3,4,4][i]&&Y(i?'都得零':'~得零')?'0':'□'),247,n===5,39));
 if(n===3||n===4)a+=S(n===3?'每盘':'零乘二',line(451,n===3?'0×5＝0':'0×2＝0　　0×4＝0',35,green));
 if(n>=5)a+=line(449,'0除以任何不是0的数，都得'+(n===6&&Y('得零')?'0。':'____。'),36,green)
 }
 }else if(n<=9){
 a=title('怎样填，等号两边才相等？',63)+list(3,i=>tag(164+286*i,184,(i===2&&n>7&&(n===9||Y('填二'))?(n===9||Y('填九')?'9':'2'):'□')+'×0＝'+[5,1,0][i],238,false,42)+(n===9||n===8&&Y(i===2?'填什么':'找不到')?text(164+286*i,270,i===2?'都可以':'找不到',34,i===2?green:red):''));
 if(n===7)a+=list(4,i=>tag(240+140*i,360,[1,2,5,9][i],93));
 if(n===9)a+=S('所以',tag(450,400,'0不能作除数。',442,true,45))
 }else if([10,11,21].includes(n))a=books(n,t);
 else if(n<=28){
 let v=n<21?208:216,h=v===208,q=v/2;
 if(n===20||n===28){
 a=compareForms(n,t,v,2)
 }else{
 let j=n===12||n===22?0:2,f=j?([13,23,26].includes(n)?P(n===13?'八根':n===23?'十六个':'二八',n===26?'个位':n===23||n===13?'~每份':'每份'):1):P(h?'先分箱':'两个百',h?'~十位':'十位');
 a=trays(v,2,j,f,h?1:n===23?P('换成','加上'):n===26?P(0,'十六'):1,f===1);
 const plan={
 14:[0,0,'写一',null,null],15:[0,0,0,'得二','正好'],16:[1,0,'写零',null,null],
 17:[1,0,0,'得零','没有剩'],18:[2,0,'写四','得八','相减'],
 24:[0,0,'写一','分掉','没剩'],25:[1,0,'写零','分掉','剩的'],26:[2,'落下','写八','下面','相减']
 }[n];
 if(plan){
 let [k,...ev]=plan;
 if([17,24].includes(n)&&Y('落下')){k++;ev=['落下',null,null,null]}
 a=drawDivision(n,t,v,2,Array(4*k).fill(0).concat(ev),null,'',{start:[0,0,0],mul:[15,17].includes(n)&&!Y('落下')?0:undefined,opened:n===25})
 }else if(n===19||n===27){
 const start=T(h?'验一验':'两份合');
 a=t<start?trays(v,2,2,1)+divisionAt(716,75,v,2,99,{guide:true})+W(445,[[0,v+'÷2'],[h?'一百零四':'一百零八','＝'+q+'（元）']]):checkWork(n,t,v,2,[T('乘二'),T('乘二')+.25,T(h?'~二百零八':'~二百一十六')],[],null,{merge:P(start,'乘二')})
 }else{
 a+=tag(723,174,h?'古典名著':'少儿百科',242)+tag(723,273,'2套 '+v+'元',254,true);
 a+=line(460,v+'÷2＝____',36,blue,280,520);
 if(n===13)a+=S('每份四',line(405,'每份 1 箱、0 捆、4 根',32,navy,280,520));
 if(n===23)a+=S('十六个',line(405,'1 个十 ＋ 6 个一 ＝ 16 个一',30,navy,280,520))
 }
 }
 }else if(n<=45){
 if(n===29||n===37)a=title('第24页　例6　买跳绳')+list(2,i=>put(275+i*350,189,rackRope(i)+text(0,99,i?'长　8元':'短　5元',37,blue),1.22))+line(407,n===29?'650元可以买多少根短跳绳？':'245÷8＝____（根）……____（元）',40);
 else if(n===36)a=compareForms(n,t,650,5);
 else if(n>=44)a=title('什么时候直接商0？')+put(285,147,simple(245,8,n===44?0:Y('写零')?99:Y('前两位')?1:0))+put(637,147,simple(216,2,n===44?0:Y('写零')?5:1))+line(448,n===44?'2＜8　　　5＜8':Y('写零')?'已经开始写商，哪一位不够商1就在那一位商0':'首位不够看前两位',35,blue);
 else{
 let h=n<37,v=h?650:245,b=h?5:8,first=n===30;
 let f=first?P('五个百','够买'):n===31?P('五个十是','够买')/3:n===38?P('八个十','能买')/3:n===32||n===39?mix(1/3,1,P(0,h?'三十根':'还有')):1;
 let k=first?0:h?1:0,split=n===31||n===38?P('换成',h?'一共':'共二十四'):1;
 a=circleGroups(v,b,k,split,f);
 if(first)a+=line(34,'6 箱 5 捆',32,blue,281);
 if(!first)a+=list(3,i=>g(text(281+(i-1)*175,349,'10根',28,green),f>i/3?1:0));
 if(h&&!first)a+=tag(440,145,'整箱 100根',191,false,26);
 const plan={
 32:[0,0,'写一',null,null],33:[0,0,0,'用去','余一'],34:[1,0,'写三','用掉','没剩'],
 35:[2,'落下','写零','下面','相减'],40:[0,0,'十位上','用去','没剩'],41:[1,'落下','写零','得零','还是五']
 }[n];
 if(plan){
 let [j,...ev]=plan;
 if(n===33&&Y('落下')){j=1;ev=['落下',null,null,null]}
 a=drawDivision(n,t,v,b,Array(4*j).fill(0).concat(ev),null,'',{start:[0,0,0],circles:true,opened:n===34||n===40})
 }else if(n===43)a=checkWork(n,t,245,8,['乘八','花了','二百四十'],['加上','正好','正好','正好'],'正好');
 else if(n===42)a+=put(713,79,simple(v,b),.96)+W(454,['245÷8＝',['三十','30（根）'],['还剩','……5（元）']]);
 else a+=put(716,200,rackRope(!h)+text(0,105,b+'元 / 根',32,blue),1.12)+line(455,v+'÷'+b+'＝____',36,blue,279,530)
 }
 }else if(n===46)a=title('第23、24页　做一做',110)+rowDiv(sets[50],1,230,.84);
 else if(n===47||n===102)a=promptGrid(n);
 else if(n===49){
 a=plates(7,54)+line(120,'0×7'+(Y('得零')?'＝0':''),40,blue);
 a+=S('最后',oval(450,249,228,81,sky,blue)+oval(450,249,204,65,'white','#7fadd6',2)+
 pictureGrid(6,6,i=>g(orange,clamp(6*P('添到','零加')-i)),450,253,55)+line(377,'0＋6'+(Y('得六')?'＝6':''),40,blue));
 a+=S('还是',line(451,'6＋0＝6',37,green))
 }
 else if(sets[n])a=title('第'+D[n].page+'页　做一做')+rowDiv(sets[n],n<85?1:0,160);
 else if(n<117){
 let i=+[50,67,85,102].filter(v=>v<n).pop(),starts={50:[51,55,59,63],67:[68,73,77,81],85:[86,90,94,98],102:[103,107,111,114]}[i],j=starts.filter(v=>v<=n).length-1,[v,b]=sets[i][j],k=n-starts[j];
 a=n===72?trays(312,3,2,P('下面','已经'),P(0,'十二'))+put(715,85,simple(312,3,Y('下面')?10:8))+line(449,'12－12＝0'):k===steps(v,b).length?verifyScene(n,t,v,b):columnScene(n,t,v,b,k)
 }else if(n<=120){
 a=quizCard('哪道算式能算，而且得数是0？',list(3,i=>tag(166+284*i,166,['8÷0','0÷8','8－0'][i],239,n===118&&i===(Y('减去')?2:0),47)));
 if(n===119)a+=S('零除',plates(8,317))+S('得零',line(420,'0÷8＝0',42,green));
 if(n===120){
 a+=S('不能算',ring(166,292,44,red)+seg(135,261,197,323,red,8)+text(166,406,'不能算',36,red));
 a+=S('零除',pictureGrid(4,8,()=>oval(0,0,29,15,sky,blue)+oval(0,0,21,9,'white','#7fadd6',2),450,292,65,59))+S('得零',text(450,406,'0÷8＝0',36,green));
 a+=S('八减零',pictureGrid(4,8,()=>orange,734,295,58,62))+S('还有',text(734,406,'8－0＝8',36,navy));
 a+=S('所以选',oval(450,166,130,54,'none',red,6))
 }
 }else{
 let step=n>122&&Y('换成');
 a=put(167,10,trays(420,4,step?2:0,n===121?0:step?P('二十','五个一'):P(0,n===122?'再看':'每份'),step?P('换成','二十'):1,n>122&&Y('商是')))+W(407,['420÷4＝',...[n>122?['一百零五','105']:'？']]);
 if(n===124)a+=S('得二十',line(351,'5×4＝20'+(Y('得四百')?'　100×4＝400':''),31,blue));
 if(n>122)a+=S(n===123?'正好':'合起来',line(466,'验　105×4＝420',33,green))
 }
 return svg(a,n)
}
function compareForms(n,t,v,b){
 const {yes:Y}=cues(n,t);
 if(n===20&&Y('商的零')){
 const hide=Y('省了'),blink=Math.sin(12*t)>0;
 return title('商的 0 能省吗？')+divisionAt(210,121,208,2,99,{flash:blink?1:-1},1)
 +line(157,'百　十　个',36,blue,650,350)
 +list(3,i=>text(557+i*92,242,hide?' 14'[i]:'104'[i],66,i===1&&blink?red:green))
 +(hide?line(358,'104 ≠ 14',46,red,651,380):oval(649,242,36,45,'none',red,5))
 }
 return title('完整写法　　　　　　　简便写法',38,34)+divisionAt(253,97,v,b,99,{},.9)+put(650,97,simple(v,b,99,false,false),.9)+box(217+(v===650?46:0),v===650?301:208,98,98,'none',paper,10,3)+line(458,n===36?(Y('一百三十')?'650÷5＝130（根）'+(Y('正好')?'　验 130×5＝650':''):'商末尾的0要写'):n===20?(Y('十四')?'104 ≠ 14':'商的0能省吗？'):(Y('两道题')?'104　　　108':'直接落16'),34,blue)
}

// 同一题保留整题讲解，也可以只看某一式；返回题卡时恢复完整序列。
const segments={
 47:[[48,48,'0÷3、0÷9'],[49,49,'0×7、0＋6']],
 50:[[51,54],[55,58],[59,62],[63,66]],
 67:[[68,72],[73,76],[77,80],[81,84]],
 85:[[86,89],[90,93],[94,97],[98,101]],
 102:[[103,106],[107,110],[111,113],[114,116]]
};
function chooseClip(i){
 let n=lesson.ex[i][0],area=$('#sheet'),panel=document.createElement('div');
 panel.className='answers';panel.style.marginTop='12px';
 panel.append('分开看讲解');
 segments[n].forEach(([from,to,caption],j)=>{
  const name=caption||sets[n][j].join('÷');
  panel.append(btn(name,()=>{
   stop();range(i);
   seq=seq.filter(k=>k>=from&&k<=to);
   total=0;at={};chapters=[[from,name]];
   for(const k of seq){at[k]=total;total+=D[k].d+gap(k)}
   enterVideo(from)
  }))
 });
 area.append(panel)
}
