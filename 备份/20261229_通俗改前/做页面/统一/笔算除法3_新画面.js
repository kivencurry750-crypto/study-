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
 large.get(27).chant=['分、','乘、','减、','落。'].map(cues(27,0).time);
 addColumns(large,650,5,[31,32,33]);
 addColumns(large,245,8,[39,40]);
 large.get(39).ready=true;
 // 插入乘法验算

 // 商中间是 0 时，暂留的数和下一位合在同一行。商的十位始终保留。
 function columns(p,t){
  const {st,k}=p;
  if(!st[k].power&&!st[k].q&&!st[k].part)p={...p,hold:p.finish};
  if(st.length!==3||st[1].q)return largeColumn(p,t);
  if(k<2)return largeColumn({...p,st:st.slice(0,2)},t);
  return largeColumn({...p,k:1,st:[st[0],st[2]]},t)+text(450,85,0,58,green)
 }

 // 208 元分两套。钱从待分区逐个移入两套书，纸币和硬币均沿用原题图形。
 function shareMoney(n,t,key){
  const {prog:P,yes:Y}=cues(n,t);
  const hundreds=n===16?P('分两套','百位上写'):1;
  const coins=n<21?0:P('分两套','个位上写');
  const tens=n===18||n===19||n===20&&!Y('再落下');
  const one=key==='q0'||key==='q2',both=key==='outside';
  const all=key==='answer',rest=key.startsWith('r');
  const unit=n>=21||n===20&&Y('再落下');
  const bright=(a,on)=>g(a,on||all?1:.29);
  let out=line(29,n===18?'十位上的 0 除以 2，商是几？':'两套书共 208 元',n===18?30:34,n===18?red:blue,237,448);
  const head=n===18?'想一想':tens?'没有 10 元纸币':rest?(unit?'1 元硬币分完了':'100 元纸币分完了'):
   unit?'8 个 1 元':'2 张 100 元';
  if(key==='noTen')out+=lit1(237,79,235,43);
  out+=line(79,head,30,rest?green:navy,237,432);
  const cx=j=>122+j*228;
  const tenCount=j=>text(cx(j),356,'0 张 10 元',30,green);
  for(let j=0;j<2;j++){
   const x=cx(j),on=both||one&&j===0||tens||all;
   out+=box(x-106,198,212,232,on?'#e9f5ff':'#f6faff',on?blue:'#aac5e4',17,on?4:2)
     +bright(put(x-65,236,shop.set(0),.52)+text(x+26,236,'第'+(j+1)+'套',29,blue),on);
   if(tens&&n===20)out+=tenCount(j);
   if(all)out+=text(x,402,'104 元',30,green)
  }
  // 两套的张数共用一条黄底，等两个框画完再铺，避免遮挡。
  if(n===19&&(key==='perSet'||key==='q1')){
   if(key==='perSet')out+=lit1(236,356,400,46);
   out+=list(2,tenCount)
  }
  if(tens&&n!==18)out+=put(236,138,g(shop.n10,.42),1.25)+seg(178,166,294,109,red,5);
  let flying='';
  for(let i=0;i<2;i++){
   const u=smooth(hundreds*2-i),x=mix(157+i*160,cx(i),u);
   const a=put(x,mix(139,294,u),shop.n100(),1.15);
   flying+=bright(a,!unit&&!tens&&!rest&&(!one||!i)&&!both)
  }
  for(let i=0;i<8;i++){
   const u=smooth(coins*6-i*.7);
   const x=mix(236+(i-3.5)*51,cx(i%2)+(Math.floor(i/2)-1.5)*47,u);
   const y=mix(139,354,u);
   const a=put(x,y,shop.c1,1.07);
   if(unit)flying+=bright(a,!rest&&!both&&(!one||i%2===0))
  }
  return out+flying
 }
 function booksColumn(n,t){
  const {yes:Y,prog:P}=cues(n,t);
  const reached=(m,w)=>n>m||n===m&&Y(w);
  const pos=(w,d=0)=>t>=D[n].times[D[n].s.indexOf(w)+d];
  const drop=n===20?P('落下','八。'):n>20?1:0;
  let key='',eq='';
  function explain(a,v){
   const product=v*2;
   if(Y('减二')||Y('减八')){
    const minus=a?'八减八':'二减二';
    key=Y('等于零')&&pos('等于零',2)?'r'+a:pos(minus,2)?'p'+a:'d'+a;
    eq=product+'－'+product+(key==='r'+a?'＝0':'')
   }else if(Y('写在')){key='p'+a;eq=v+'×2＝'+product}
   else if(Y('乘二')){
    key=pos('乘二',1)?'outside':'q'+a;
    eq=v+'×2'+(pos('等于',2)?'＝'+product:'')
   }else if(Y('屋外'))key='outside';
   else key='q'+a
  }
  if(n===16)key=Y('百位上写')&&pos('百位上写',4)?'q0':Y('百位上的')?'d0':'';
  if(n===17)explain(0,1);
  if(n===18)key='d1';
  if(n===19)key=Y('写零')?'q1':Y('每套就分到零张')?'perSet':Y('一张十元也没有')?'noTen':'d1';
  if(n===20)key=Y('再落下')?'d2':pos('还是零',2)?'r1':pos('下面写零',3)?'p1':'tens';
  if(n===21){
   if(Y('等于一百零四'))key='answer';
   else if(Y('屋顶'))explain(2,4);
   else key=pos('个位上写四',4)?'q2':'d2'
  }
  let out=seg(474,10,474,488,'#c9dcef',2)+shareMoney(n,t,key);
  const beat=divisorBeat(n,t);
  if(beat)key='outside';
  const x=i=>579+57*i,y=j=>62+50*j;
  const dim=h=>g(h,key&&key!=='answer'?.39:1);
  const digit=(id,i,j,v,c=navy,yy=y(j))=>{
   const a=text(x(i),yy,v,42,c);
   out+=id===key?zoomAt(x(i),yy,lit1(x(i),yy,43,45)+a,id==='outside'?beat:null):dim(a)
  };
  const note=(id,j,s,c=navy)=>{
   const a=text(drop>0&&drop<1?837:807,y(j),s,id==='q1'?27:30,c);
   const hot=id===key||key==='outside'&&j===(n===21?5:1)||key==='q1'&&j===3||key==='q2'&&j===5;
   out+=g(a,hot||key==='answer'?1:.48)
  };
  out+=dim(list(3,i=>text(x(i),20,'百十个'[i],24,blue))
    +list(2,i=>seg(x(i)+28.5,38,x(i)+28.5,434,'#c5d8ec',2,'4 7'))
    +pathD('M537 135Q553 112 552 87H721','none',navy,4));
  digit('outside',-1.24,1,2,red);
  digit('d0',0,1,2,blue);digit('d1',1,1,0,blue);
  digit(n===20&&drop===0?'d2':'ones',2,1,8,blue);
  note(n<18?'d0':n<20?'d1':drop===0?'d2':'ones',1,'要分的',blue);
  const show=(i,w,d)=>n>i||n===i&&pos(w,d);
  const roof=[show(16,'百位上写一',4),n>19||key==='q1',show(21,'个位上写四',4)];
  const product=[reached(17,'写在'),show(20,'下面写零',3),reached(21,'写在')];
  const rule=[reached(17,'二减二'),reached(20,'减完'),reached(21,'八减八')];
  const diff=[show(17,'等于零',2),show(20,'还是零',2),show(21,'等于零',2)];
  for(let i=0;i<3;i++){
   const row=2+2*i;
   if(roof[i])digit('q'+i,i,0,'104'[i],green);
   if(key==='q'+i)note(key,0,['每套100元','每套分到 0 张','每套4元'][i],green);
   if(product[i]){digit('p'+i,i,row,'208'[i]);note('p'+i,row,'分掉的')}
   if(rule[i])out+=dim(seg(552,y(row)+25,721,y(row)+25,navy,3));
   if(diff[i]&&(i===0?n<18:i===1?drop<1:true)){
    digit('r'+i,i,row+1,0,green);note('r'+i,row+1,i===2?'分完了':'还剩的',green)
   }
  }
  if(n>=18){digit('tens',1,3,0,blue);note('tens',3,'要分的',blue)}
  if(drop>0){
   if(drop<1)out+=dropAround(x(2),y(1),y(5),721,drop,44,8);
   else {digit('d2',2,5,8,blue);note('d2',5,'要分的',blue)}
  }
  if(key==='answer')out+=lit1(680,465,369,54)+text(680,465,'208÷2＝104（元）',36,green);
  else if(n===21&&Y('二百零八除以'))out+=text(680,465,'208÷2',37,blue);
  else if(eq)out+=text(684,464,eq,37,blue);
  return out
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
   const seen=i?second:Y('十位上是零'),share=i?Y('每套也分到'):Y('每套分到');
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
   const lead=Y('百位写了'),zero=Y('就写零');
   return zeroExample(false,zero?'zero':Y('十位的一')?'d1':lead?'lead':'',false,lead,zero)
  }
  const second=Y('后面不够分');
  let h=text(450,39,'记住',46,blue);
  for(const i of [0,1]){
   const y=176+i*208,on=i===+second;
   const summary=i?'后面不够分：分到 0，写 0':'开头不够分：不写 0，看前两位';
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
  if(n===28)return redQuestions(t);
  if(n===13||n===24)return whyDivide(n,t,n===13?208:216,2,n===13?'二百零八':'二百一十六','平均分成');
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
   return columns(p,t)+text(730,p.st.length===3&&p.st[1].q?64:85,'每份分到 0',36,green);
  if(n===33&&!Y('等于一百三十')||n===127&&!Y('等于一百零八'))return columns({...p,finish:Infinity},t);
  if(n===33&&Y('可以买'))return columns({...p,answer:'可以买 130 根'},t);
  if(n===127&&Y('每套一百'))return columns({...p,answer:'每套 108 元'},t);
  return columns(p,t)
 }
 function frame(n,t){
  const h=svg((checks.has(n)||n===43?checkTitle():'')+draw(n,t),n);
  return large.has(n)||[30,38,41].includes(n)?h.replace('0 0 900 500','0 -62 900 562').replace('height="500"','height="562"'):h
 }
 return {large,checks,calculations,frame,has:(n,t=0)=>n===13||n===24&&!cues(n,t).yes('就是两张')||[28,44,45,72].includes(n)||large.has(n)||checks.has(n)||n>=16&&n<=21||[30,38,41,43].includes(n)}
})();
