// 本课独立的板书。例 5 的题目和分钱沿用原分镜。
const fourFilm=(()=>{
 const lit1=(x,y,w,h)=>box(x-w/2,y-h/2,w,h,'#ffe58a','none',10);
 const lenOf=s=>[...s].reduce((a,c)=>a+(/[0-9 .×÷＝]/.test(c)?.64:1),0);
 // 插入四步竖式
 const large=new Map(),checks=new Map([[22,{num:208,div:2,q:104,r:0}]]);
 for(const [base,starts] of [[50,[51,55,59,63]],[67,[68,73,77,81]],[85,[86,90,94,98]],[102,[103,107,111,114]]]){
  sets[base].forEach(([num,div],j)=>{
   const ids=steps(num,div).map((_,k)=>starts[j]+k);
   checks.set(starts[j]+ids.length,addColumns(large,num,div,ids))
  })
 }
 addColumns(large,216,2,[27,126,127]);
 addColumns(large,650,5,[31,32,33]);
 addColumns(large,245,8,[39,40]);
 large.get(39).ready=true;
 for(const n of [32,39]){
  const {time}=cues(n,0);
  Object.assign(large.get(n),{clear:time('正好分完'),fade:time('这个零不用写')});
  large.get(n+1).skipHigh=true
 }
 // 插入乘法验算

 // 商中间是 0 时，暂留的数和下一位合在同一行。商的十位始终保留。
 function columns(p,t){
  const {st,k}=p;
  if(!st[k].power&&!st[k].q&&!st[k].part)p={...p,hold:p.finish};
  if(st.length!==3||st[1].q)return largeColumn(p,t);
  if(k<2)return largeColumn({...p,st:st.slice(0,2)},t);
  return largeColumn({...p,k:1,st:[st[0],st[2]]},t)+text(370,85,0,58,green)
 }

 // 除法和乘法上下对着写。同一个数同色，用线连起来，读到哪个闪哪个。
 function turnBack(t){
  const {yes:Y}=cues(7,t),r=D[7],end=Infinity;
  const k=Y('那五除以零')?2:Y('零除以五')?1:0;
  const from=r.s.indexOf(['六除以二','零除以五','那五除以零'][k]);
  const at=(w,m)=>{const p=r.s.indexOf(w,from);if(p<0)throw Error('台词里没有：'+w);return r.times[p+m]};
  const c=[blue,red,green],X=[230,450,670];
  // 上式依次是总数、份数、每份；下式依次是每份、份数、总数。
  const v=[[6,2,3],[0,5,0],[5,0,'□']][k];
  const [u,ue,w,we]=[['六除以二','等于三','三乘二','等于六'],['零除以五','等于零','零乘五','等于零，也对'],['五除以零','等于几呢','几乘零','等于五']][k];
  const up=[at(u,0),at(u,3),at(ue,2)],down=[at(w,0),at(w,2),at(we,2)];
  const stop=at('倒过来',0),last=k===2?end:at(we,2)+.7;
  let h=k<2?line(35,'除法倒过来'+(Y('就是乘法')?'，就是乘法':''),46,navy):k===2&&t>=stop?line(35,'倒过来想',46,navy):'';
  const row=(y,vals,times,colors,sign,over)=>vals.map((a,i)=>t<times[i]?'':flashNumber(X[i],y,a,colors[i],times[i],times[i+1]??over,t,78)).join('')
   +(t>=times[1]?text((X[0]+X[1])/2,y,sign,66,navy):'')+(t>=times[2]?text((X[1]+X[2])/2,y,'＝',66,navy):'');
  if(t>=down[0])h+=[0,1,2].filter(i=>t>=down[2-i]).map(i=>seg(X[i],195,X[2-i],315,c[i],4,'9 9')).join('');
  h+=row(145,v,up,c,'÷',stop)+row(368,[v[2],v[1],v[0]],down,[green,red,blue],'×',last);
  if(k===1&&Y('也对'))h+=text(800,368,'✓',64,green);
  return h
 }
 // 例 4 开头只看盘子，不出乘法。
 function emptyPlates(n,t){
  const {yes:Y,prog:P}=cues(n,t),k=n===5?4:n===4?(Y('四个盘')?4:Y('两个盘')?2:5):5;
  const zero=n===5||n===4&&(k===5||Y('一个也分'))||n===3&&Y('零个');
  const run=(a,b)=>Y(a)?Math.floor(P(a,b)*5):-1;
  const active=n===2?run('五个盘','每盘有'):n===3?run('每个盘','就是零个'):-1;
  const dx=Math.min(160,814/k);
  let h=line(47,'第22页　例4',36,blue)+box(30,103,840,213,'#fff4e2','none');
  if(n>1)h+=put(450,147,pathD('M-73 -26H73L55 31H-55Z','#eac08b','#ae723d')+oval(0,-25,73,16,'#fff','#ae723d')+seg(-56,7,56,7,'#ae723d',3));
  h+=plates(k,252,active);
  if(zero)h+=list(k,i=>text(450+(i-(k-1)/2)*dx,252,'0个',30,green));
  if(n>2||n===2&&Y('这三道'))h+=list(3,i=>{
   const d=[5,2,4][i];
   const done=i===0?n>3||n===3&&Y('等于零'):n===5||n===4&&Y('等于零');
   const lit=n===3?i===0&&Y('零除以五'):n===4&&(i===1&&Y('零除以二')&&!Y('零除以四')||i===2&&Y('零除以四')&&!Y('也都等于'));
   return tag(176+i*274,366,'0÷'+d+'＝'+(done?'0':'□'),247,lit,39)
  });
  if(n===5&&Y('把书上'))h+=line(449,'0除以任何不是0的数，都得____。',36,green);
  return h
 }

 // 第 22 页。留出空格指认除数，不在这里另写除数为零的算式。
 function zeroFacts(n,t){
  const {yes:Y}=cues(n,t);
  if(n===6){
   const ask=Y('除号后面');
   let h=line(57,'第22页　例4',36,blue)
     +list(3,i=>tag(172+278*i,155,'0÷'+[5,2,4][i]+'＝0',246,false,46))
     +line(276,'0除以任何不是0的数，都得'+(Y('得零')?'0。':'____。'),43,green);
   if(ask)h+=line(397,'除号后面'+(Y('能不能')?'，能不能是 0 呢？':'…'),44,navy);
   return h
  }
  if(n===7)return turnBack(t);
  if(n===8){
   const active=Y('换成零')?2:Y('换成一')?1:0,x=i=>164+286*i;
   let h=line(48,'想一想：你能找到使下面算式相等的数吗？',41,blue)
    +list(3,i=>box(x(i)-125,106,250,107,i===active?'#ffe58a':'#f1f8ff',i===active?sun:'#a6cbea',16,3)
     +text(x(i),160,'□×0＝'+[5,1,0][i],47,navy)
     +(Y(['找不到','也找不到','填几都行'][i])?text(x(i),265,i===2?'填几都行':'找不到',42,i===2?green:red):''));
   if(Y('五除以零')){
    const u=smooth((t-cues(n,t).time('没有得数'))/.5);
    h+=text(x(0),350,'5 ÷ 0',58,blue)+(u>0?seg(x(0)-90,312,x(0)-90+180*u,312+76*u,red,7)+seg(x(0)+90,312,x(0)+90-180*u,312+76*u,red,7):'')
     +(Y('没有得数')?text(x(0),430,'没有得数',40,red):'')
   }
   return h+(Y('得数定不下来')?text(x(2),350,'得数定不下来',38,red):'')
  }
  // □÷0。只指出除号后面这个位置，不写得数。
  const {time:T}=cues(n,t),zero=T('零不能'),remember=T('记住'),cross=smooth((t-T('不能作'))/.5);
  const x=560,y=205;
  let h=box(255,y-62,124,124,'#fff',blue,14,5)+text(455,y,'÷',110,navy);
  h+=t>=zero?flashAt(x+30,y,116,140,text(0,0,0,112,red),t>=remember?T('除号后面'):zero,t):text(x+30,y,0,112,red);
  if(cross>0)h+=seg(x-42,y-88,x-42+144*cross,y-88+176*cross,red,9)
   +seg(x+102,y-88,x+102-144*cross,y-88+176*cross,red,9);
  if(Y('除号后面'))h+=arrow(590,382,590,322,green,5)+text(590,414,'除号后面',38,green);
  if(Y('零不能'))h+=text(450,466,Y('除号后面')?'除号后面不能是 0':'0 不能作除数',50,navy);
  return h
 }
 // 208÷2 直接列竖式，大小、位置和 216÷2 一样。乘减时只闪竖式里的数。
 function booksColumn(n,t){
  const {yes:Y,prog:P,time:T}=cues(n,t);
  const pos=(w,d)=>t>=D[n].times[D[n].s.indexOf(w)+d];
  const tens=n===18?P('落。','落下来'):n>18?1:0;
  const drop=n===20?P('把个位的八','来。'):n>20?1:0;
  const falling=tens>0&&tens<1||drop>0&&drop<1;
  const fade=w=>1-smooth((t-T(w))/.52);
  const pair=n===20&&Y('零八')&&!Y('前面的零');
  const rule=n===20&&Y('记住');
  const writeEnd=n===21&&Y('最后写上零'),end=n===21&&Y('二百零八除以');
  let key='';
  function multiply(a){
   const minus=a?'八减八':'二减二';
   if(Y(minus))key=pos('等于零',2)?(a&&!writeEnd?'':'r'+a):pos(minus,2)?'p'+a:(a?'u':'d')+a;
   else if(Y('写在下面'))key='p'+a;
   else key=pos('乘二',1)?'outside':'q'+a
  }
  if(n===16)key=Y('就是商一')?'q0':Y('百位的二')?'d0':'';
  if(n===17){
   multiply(0);
   if(Y('这个零就不用写'))key=Y('直接落下')?'d1':''
  }
  if(n===18)key=tens===1?'tens':tens===0?'d1':'';
  if(n===19)key=Y('写零')?'q1':'tens';
  if(n===20)key=Y('把个位的八')?Y('前面的零')&&!rule?'u2':'':Y('不用乘')?'':'q1';
  if(n===21){
   if(Y('四乘二'))multiply(2);
   else key=Y('四写在')?'q2':'u2'
  }
  const beat=divisorBeat(n,t);
  if(beat)key='outside';
  if(end)key='answer';
  const x=i=>290+80*i,y=j=>[85,161,229,304,372,448][j],fs=58,edge=494;
  let out='';
  const digit=(id,i,j,v,c=navy,opacity=1)=>{
   if(opacity<=0)return;
   const a=(id===key?lit1(x(i),y(j),59,64):'')+text(x(i),y(j),v,fs,c);
   out+=g(id==='outside'?zoomAt(x(i),y(j),a,beat):a,opacity)
  };
  const note=(j,w,c,on)=>{out+=g(text(650,y(j),w,38,c),on||end?1:.48)};
  if(end)out+=lit1(370,-25,360,55);
  out+=text(370,-25,'208÷2'+(end&&Y('等于一百零四')?'＝104':''),end?42:47,navy);
  out+=list(3,i=>text(x(i),28,'百十个'[i],29,blue))+list(2,i=>seg(x(i)+40,49,x(i)+40,n===18||n===20?340:487,'#c5d8ec',2,'5 8'))
   +pathD('M223 '+(y(1)+34)+'Q250 '+(y(1)+10)+' 248 '+((y(0)+y(1))/2)+'H'+edge,'none',navy,5);
  digit('outside',-1.2,1,2,red);
  ['d0','d1','d2'].forEach((id,i)=>digit(id,i,1,'208'[i],blue));
  note(1,'要分的',blue,n===16||key==='d0'||key==='d1');
  const roof=[n>16||Y('就是商一'),n>19||n===19&&Y('写零'),n===21&&Y('四写在')];
  roof.forEach((on,i)=>{if(on)digit('q'+i,i,0,'104'[i],green)});
  if(n===19&&Y('每份就分到')||n===20&&!Y('把个位的八'))note(0,'每份分到 0',green,true);
  if(n>17||Y('写在下面')&&n===17){digit('p0',0,2,2);note(2,'分掉的',navy,key==='p0')}
  if(n>17||n===17&&Y('二减二'))out+=seg(248,(y(2)+y(3))/2,edge,(y(2)+y(3))/2,navy,4);
  if(n===17&&pos('等于零',2)){
   const a=fade('这个零就不用写');
   if(a>0)out+=g(lit1(x(0),y(3),59,64)+text(x(0),y(3),0,fs,green)+line(y(3),'分完了，没有剩的',35,green,650,300),a)
  }
  if(pair)out+=lit1((x(1)+x(2))/2,y(3),140,64);
  if(tens===1&&n<21)digit('tens',1,3,0,blue,n===20?fade('前面的零'):1);
  if(drop===1)digit('u2',2,3,8,blue);
  if(tens===1)note(3,'要分的',blue,['tens','u2','q1','q2'].includes(key)||pair);
  if(falling)out+=dropAround(x(n===18?1:2),y(1),y(3),edge,n===18?tens:drop,64,n===18?0:8);
  if(n===21&&Y('写在下面')){digit('p2',2,4,8);note(4,'分掉的',navy,key==='p2')}
  if(n===21&&Y('八减八'))out+=seg(248,(y(4)+y(5))/2,edge,(y(4)+y(5))/2,navy,4);
  if(writeEnd){digit('r2',2,5,0,green);note(5,'全分完了',green,true)}
  if(n===18&&Y('看书上的红字'))out+=line(400,'十位上的 0 除以 2，商是几？',42,red,450,800);
  if(n===20&&!Y('把个位的八'))for(const [i,w] of ['不用乘','不用减'].entries()){
   if(!Y(w))continue;
   const cx=260+220*i,u=smooth((t-T(w)-.18)/.5);
   out+=tag(cx,410,'乘减'[i],139,false,64);
   if(u>0)out+=seg(cx-59,444,cx-59+118*u,444-68*u,red,5)
  }
  if(pair)out+=line(400,Y('就是八')?'0 8 就是 8':'0 8',49,blue,370,440);
  if(rule)out+=box(6,390,888,87,'#e9f6ff','#a6cbea',14,2)+line(434,'横线下面，最前面是 0：不用写，直接落后面的数',41,navy,450,860);
  return out
 }
 // 216÷2 只列算式。为什么用除法，第一道题已经讲过。
 function secondBooks(t){
  const {yes:Y}=cues(24,t);
  return line(125,'2 套一共 216 元',50,blue)+(Y('平均分成')?line(230,'平均分成 2 份',50,red):'')
   +(Y('二百一十六除以')?line(365,'216 ÷ 2',72,navy):'')
 }
 function checkBooks(t){
  const {yes:Y}=cues(22,t);
  if(!Y('列竖式'))return checkIntro(22,t,208,2,'每套一百','每套 104 元','有 2 套');
  const h=verify(22,t);
  return Y('每套合')?h.replace('算对了！','每套合 104 元'):h
 }
 function checkRopes(t){
  const {yes:Y}=cues(43,t);
  if(!Y('先算花掉的'))return inverse(43,t,245,8);
  const mul=Y('三十乘八'),written=Y('等于二百四十元'),plus=Y('再加剩下的'),ok=Y('等于二百四十五');
  const match=Y('和题目'),recap=Y('记住');
  let h=(match?pathD('M169 39H155V89H65V425H178','none',green,5)
   +box(169,4,112,70,'#daf8e9',green,13,4)+box(178,390,228,70,'#daf8e9',green,13,4):'')+
   text(225,39,245,48,blue)+text(490,39,'÷ 8 ＝ 30（根）',46,navy)
   +list(6,i=>dot(667+13*i,39,4,navy))+text(800,39,'5 元',44,red);
  if(!mul){
   h+=line(146,Y('倒过来')?'验算，倒过来算':'算得对不对？',44,navy);
   if(Y('先算花掉的'))h+=line(247,'先算花掉的',49,blue);
   if(Y('每根'))h+=line(358,'每根 8 元'+(Y('买了三十根')?'，买了 30 根':''),45,navy);
   return h
  }
  const x=j=>365-73*j;
  const number=(v,y,c=navy)=>[...String(v)].reverse().map((d,i)=>text(x(i),y,d,51,c)).join('');
  const rule=y=>seg(125,y,410,y,navy,4);
  h+=number(30,120,green)+text(152,188,'×',48,navy)+number(8,188,red)+rule(227);
  const card=(y,title,value,color,on)=>box(469,y-55,383,110,on?'#ffe58a':'#f1f6fc',on?sun:'#c2d5ea',17,3)
    +text(659,y-21,title,31,color)+text(659,y+22,value,43,navy);
  if(written)h+=number(240,272,blue)+card(151,'花掉的','30 × 8 ＝ 240 元',blue,!plus||recap&&Y('先乘')&&!Y('再加余数'));
  if(plus)h+=text(152,340,'＋',48,navy)+number(5,340,red)+rule(378)+card(282,'剩下的','5 元',red,!ok||Y('再加余数'));
  if(ok)h+=number(245,425,green)+line(387,'240 ＋ 5 ＝ 245 元',41,green,659,429);
  if(Y('算对了'))h+=text(659,456,recap?'先乘，再加余数':'算对了！',38,green);
  return h
 }
 // 两道红字题仍使用书店里的原竖式。已算过的个位随十位一起还原。
 function redQuestions(t){
  const {yes:Y}=cues(28,t);
  const second=Y('十位上是一'),both=Y('~分到零');
  let h=text(450,61,'两个红字问题',39,blue);
  for(const [i,v] of [208,216].entries()){
   const seen=i?second:Y('十位上是零'),share=i?Y('每份也分到'):Y('每份分到');
   const write=i?Y('也写零'):Y('写零');
   const hot=seen&&!both&&i===+second?[write?'q1':'d1']:[];
   let a=box(16,74,476,340,'#f4f9ff','#a9c8ea',16,3)
    +shop.div(110,186,v,write?3:1,0,hot,56);
   if(seen)a+=text(375,140,i?'十位是 1':'十位是 0',31,red);
   if(i&&Y('不够分'))a+=text(375,185,'不够分',31,red);
   if(share)a+=text(254,280,'每份分到 0',35,red);
   if(write)a+=text(254,350,'十位写 0',36,green);
   h+=put(i*441,46,a,.9)
  }
  if(both){
   const write=Y('就写零');
   h+=lit1(450,460,write?395:250,62)+text(450,460,'每份分到 0'+(write?'，就写 0':''),39,green)
  }
  return h
 }
 // 两句共用相同的数位间距。缩小后用作上下两行的提示图。
 function zeroExample(first,focus,empty,lead,zero,small=false){
  const digits=first?'245':'216',x=i=>402+112*i;
  let h=pathD('M291 374Q342 320 325 247H693','none',navy,8)
    +text(233,319,first?8:2,103,red);
  const number=(i,y,v,c,key)=>(focus===key?lit1(x(i),y,96,115):'')+text(x(i),y,v,100,c);
  if(focus==='pair')h+=lit1(458,319,209,115);
  for(let i=0;i<3;i++)h+=number(i,319,digits[i],blue,'d'+i);
  if(empty){
   h+=pathD('M357 132H447V230H357Z','none',blue,5,'10 9');
   if(!small)h+=text(238,181,'不写 0',49,blue)
  }
  if(lead)h+=number(+first,181,first?3:1,green,'lead');
  if(zero){
   h+=number(first?2:1,181,0,green,'zero');
   if(!small)h+=text(first?788:716,181,'每份分到 0',39,green)
  }
  return h
 }
 function zeroLesson(n,t){
  const {yes:Y}=cues(n,t);
  if(n===44){
   if(!Y('先看'))return line(242,'什么时候要写 0？',62,blue);
   let h=title('什么时候要写 0？');
   const empty=Y('这是开头'),lead=Y('写三'),zero=Y('就写零');
   const focus=zero?'zero':Y('再看个位')?'d2':lead?'lead':Y('就看前两位')?'pair':
    Y('百位的二')&&!empty?'d0':'';
   return h+zeroExample(true,focus,empty,lead,zero)
  }
  if(!Y('记住')){
   const {time:T}=cues(n,t),lead=Y('百位写了'),zero=t>=T('零，写零')+.1,quotient=T('就商零'),share=T('每份分到');
   const focus=zero?'zero':Y('就商零')?'':Y('十位的一')?'d1':lead?'lead':'';
   let h=put(245,115,zeroExample(false,focus,false,lead,zero,true),.8)
    +wordCard(620,95,170,'商 0',green,quotient,share,t,50);
   if(!Y('十位的一'))return h;
   if(Y('不够分'))h+=text(195,150,'不够分',46,red);
   for(const j of [0,1]){
    if(!Y('分成两份'))break;
    const x=105+j*185;
    h+=box(x-85,245,170,170,Y('每份分到')?'#e3f5ff':'#f6faff',Y('每份分到')?blue:'#aac5e4',15,3)
     +text(x,290,'第'+(j+1)+'份',34,blue)+(Y('每份分到')?text(x,360,'0',60,green):'')
   }
   return h
  }
  const second=Y('后面不够分');
  let h=text(450,39,'记住',46,blue);
  for(const i of [0,1]){
   const y=176+i*208,on=i===+second;
   const summary=i?'后面不够分：就商 0':'开头不够分：不写 0，看前两位';
   h+=box(15,y-93,870,186,on?'#ffe58a':'#f0f6fd',on?sun:'#bfd7ef',19,3)
    +line(y,summary,40,navy,317,586)
    +put(554,y-103,zeroExample(!i,'',!i,true,!!i,true),.42)
  }
  return h
 }
 // 简式不移动横线，讲到 12 时两个数字共用黄底。
 function compareZero(n,t){
  const {yes:Y}=cues(n,t);
  if(n!==72)return zeroLesson(n,t);
  function sample(v,b,p,focus,compare=false){
   const {rows,keys}=simpleRows(v,b);
   let h='';
   for(let j=1;j<rows.length;j++){
    const digits=rows[j].trim(),last=j===rows.length-1;
    if(p<keys[j][0])continue;
    const name=j===1?'要分的':j%2===0?'分掉的':last?v%b?'余数':'分完了':'要分的';
    const hot=focus===j;
    if(hot)h+=lit1(69-(digits.length-1)*26,j*50,46+52*(digits.length-1),46);
    h+=g(text(171,j*50,name,31,j===1?blue:last?green:navy),hot?1:.47)
   }
   return h+simple(v,b,p,false,true,compare)
  }
  const lower=Y('下面');
  return put(4,34,trays(312,3,2,1,1),.83)
    +put(616,97,sample(312,3,lower?10.5:8.5,lower?4:3))
    +line(442,'12－12＝0',43,blue)
 }
 function draw(n,t){
  const {yes:Y,time:T}=cues(n,t);
  if(n>=1&&n<=5)return emptyPlates(n,t);
  if([6,7,8,9].includes(n))return zeroFacts(n,t);
  if(n===28)return redQuestions(t);
  if(n===13)return whyDivide(n,t,208,2,'二百零八','平均分成');
  if(n===24)return secondBooks(t);
  if(n===125)return columns({...large.get(126),n:125,drop:1e9,land:1e9+1,split:2e9,write:2e9,share:2e9,hold:2e9,finish:Infinity},t)+(Y('不够分')?line(400,'不够分，怎么办？',46,red,450,700):'');
  if(n===44||n===45||n===72)return compareZero(n,t);
  if(n===22)return checkBooks(t);
  if(n===43)return checkRopes(t);
  if(n<=21)return booksColumn(n,t);
  if(checks.has(n))return verify(n,t);
  if(n===30||n===38){
   const first=n===30,p=large.get(n+1),equation=first?'六百五十除以五':'二百四十五除以八';
   if(!Y('列竖式')){
    let h=line(97,first?'每 5 元买 1 根':'每 8 元买 1 根',50,navy);
    if(first&&Y('六百五十元'))h+=line(218,'650 元里有几个 5 元？',45,blue);
    if(!first&&Y('二百四十五元'))h+=line(218,'245 元里有几个 8 元？',45,blue);
    if(Y('除以'))h+=line(345,p.num+'÷'+p.div,65,green);
    return h
   }
   return columns({...p,n,ready:false,first:first?Infinity:T('先看百位'),join:T('就看前两位'),split:Infinity,write:Infinity,mul:Infinity,product:Infinity,minus:Infinity,diff:Infinity},t)
  }
  if(n===41){
   const p=large.get(40);
   const answer=Y('可以买')?'可以买 30 根'+(Y('还剩')?'，还剩 5 元':''):Y('余五')?'245÷8＝30……5':Y('等于')?'245÷8＝30……□':'245÷8';
   return columns({...p,answer,finish:0},D[40].d)
  }
  const p=large.get(n);
  if(t>=p.share&&t<Math.min(p.hold,p.finish))
   return columns(p,t)+text(650,p.st.length===3&&p.st[1].q?64:85,'每份分到 0',36,green);
  if(n===33&&!Y('等于一百三十')||n===127&&!Y('等于一百零八'))return columns({...p,finish:Infinity},t);
  if(n===33&&Y('可以买'))return columns({...p,answer:'可以买 130 根'},t);
  if(n===127&&Y('每套一百'))return columns({...p,answer:'每套 108 元'},t);
  return columns(p,t)
 }
 function frame(n,t){
  const h=svg((checks.has(n)||n===43?checkTitle():'')+draw(n,t),n);
  return large.has(n)||[30,38,41,125].includes(n)||n>=16&&n<=21?h.replace('0 0 900 500','0 -62 900 562').replace('height="500"','height="562"'):h
 }
 return {large,checks,calculations,frame,has:(n,t=0)=>[13,24,125,1,2,3,4,5,6,7,8,9,28,44,45,72].includes(n)||large.has(n)||checks.has(n)||n>=16&&n<=21||[30,38,41,43].includes(n)}
})();
