// 只替换五段讲解。进度、字幕、板书和口型共用音轨时间。
const divisionFilm=(()=>{
 // 插入大竖式
 const task=(num,div)=>({num,div,st:steps(num,div),answer:num+'÷'+div+'＝'+num/div});
 // 第 5 句有两轮“分、乘、减”。以“落。”为界，分别寻找各自的落笔字。
 function round69(k){
  const {s,times}=D[5],start=k?s.indexOf('落。'):0;
  function at(w,offset=0,after=start){
   const i=s.indexOf(w,after);
   if(i<0)throw Error('复习 69÷3 缺提示词 '+w);
   return times[i+offset]
  }
  const mul=s.indexOf('乘。',start),minus=s.indexOf('减。',mul);
  return {...task(69,3),n:5,k,first:at('先看十位',0,0),split:at('分。'),write:at('写在',-1),
   mul:at('乘。'),factor:at('乘。',4),product:at('写在',0,mul),
   minus:at('减。'),sub:at('减',1,minus+1),diff:at('等于',2,minus),
   drop:at('落下来'),land:at('落下来',3),finish:k?at('六十九除以三'):Infinity,
   ...(k?{skipHigh:true,diff:at('最后写上零'),lastZero:at('最后写上零'),complete:at('全分完了')}:
      {clear:at('正好分完'),fade:at('这个零不用写'),nextDigit:at('直接落下一位')})}
 }
 const rounds=[round69(0),round69(1)];
 // 216÷2。除到哪一位闪哪一位，讲到十位才写 0。
 function zero(t){
  const {yes:Y,time:T}=cues(10,t);
  if(!Y('除到哪'))return line(220,'要记住的地方',60,blue);
  const X=i=>405+95*i,num=(x,y,v,c,at,to)=>flashNumber(x,y,v,c,at,to,t,76,78);
  const on=T('除到哪'),write=T('商就写在'),lack=T('不够除时'),card=T('要商零'),eg=T('比如');
  const one=T('十位的一'),two=T('分成两份'),no=T('不够分'),roof=T('十位就写零')+.2;
  let h=pathD('M318 292Q355 262 352 203H665','none',navy,6);
  h+=['百','十','个'].map((s,i)=>text(X(i),48,s,32,blue)).join('');
  h+=num(275,250,2,red,two,no)+num(X(0),250,2,blue,on,write)+num(X(1),250,1,blue,t<eg?lack:one,t<eg?card:two)+text(X(2),250,6,76,blue);
  if(t>=write)h+=num(X(0),145,1,green,write,lack);
  if(t>=card&&t<roof)h+=pathD('M'+(X(1)-36)+' 104h72v82h-72Z','none',green,4,'9 8');
  if(t>=roof){const u=smooth((t-roof)/.3);h+=u<1?text(X(1),mix(70,145,u),0,76,red):num(X(1),145,0,green,roof+.3,Infinity)}
  if(t>=no)h+=text(X(1),345,'不够分',36,red);
  h+=t<eg?wordCard(490,430,300,'商 0 占位',green,card,eg,t,48):line(440,'216 ÷ 2',50,blue);
  return h
 }
 function reverse69(t){
  const {yes:Y,time:T}=cues(7,t),r=D[7],i=r.s.indexOf('商乘除数'),at=k=>r.times[i+k];
  if(!Y('商乘除数'))return namedEquation(180,69,3,23,{q:[1e9,1e9],div:[1e9,1e9],num:[1e9,1e9]},t);
  const end=T('二十三乘三');
  let h=productCards(7,t,45,false,true)+namedEquation(180,69,3,23,{q:[at(0)+.12,at(2)],div:[at(2),at(7)],num:[at(7),end]},t);
  if(Y('二十三乘三'))h+=text(330,375,'23 × 3 ＝',64,navy)+(Y('等于六十九')?flashNumber(530,375,69,blue,T('等于六十九'),T('和题目'),t):'');
  if(Y('和题目'))h+=box(161,138,108,84,'none',green,13,5)+box(476,333,108,84,'none',green,13,5);
  return h+(Y('算对了')?pathD('M640 372l22 26 44 -58','none',green,11)+line(480,'算对了！',46,green):'')
 }
 // 17 根小棒分 5 份，每份 3 根，圈外余 2 根。
 function remainder(t){
  const {yes:Y,time:T}=cues(8,t),eg=T('比如');
  const seventeen=T('十七除以'),five=seventeen+(T('等于三')-seventeen)*.7,three=T('等于三')+.15,two=T('余二')+.1;
  const mul=T('三乘五'),add=T('再加二'),all=T('正好十七');
  let h=put(135,4,productCards(8,t,45,true),.84);
  if(t<eg)return h;
  const part=(x,v,name,c,at,to)=>t<at?'':flashNumber(x,150,v,c,at,to,t,58)+text(x,215,name,31,t<to?red:c);
  h+=part(190,17,'被除数',blue,seventeen,five)+(t>=five?text(280,150,'÷',52,navy):'')+part(370,5,'除数',red,five,three)
   +(t>=three?text(460,150,'＝',52,navy):'')+part(550,3,'商',green,three,two)+(t>=two?text(640,150,'……',46,navy):'')+part(730,2,'余数','#a35400',two,mul);
  const inside=t>=mul&&t<add,outside=t>=two&&t<mul||t>=add&&t<all;
  for(let j=0;j<5;j++)h+=g(box(38+j*136,262,124,112,inside?'#dff1ff':'#f6faff',inside?blue:'#aac5e4',15,inside?5:2.5)
   +list(3,i=>loneStick(70+j*136+i*30,318,74)),outside?.35:1);
  h+=g(list(2,i=>loneStick(775+i*34,318,74))+(outside?box(742,262,100,112,'none','#a35400',15,5):''),inside?.35:1);
  if(t>=mul)h+=text(300,440,'3 × 5'+(Y('等于十五')?' ＝ 15':''),50,blue);
  if(t>=add)h+=text(570,440,'＋ 2'+(t>=all?' ＝ 17':''),50,'#a35400');
  return h+(Y('算对了')?line(500,'算对了！',42,green):'')
 }
 function reverse406(t){
  const {yes:Y}=cues(12,t);
  if(!Y('四百零六'))return title('第 36 页',218,63);
  if(!Y('验算')){
   // 简式中十位只在屋顶写 0。个位的 6 直接落在第一道横线下。
   const {time:T}=cues(12,t);
   const atDigit=w=>D[12].times[D[12].s.indexOf(w)+w.length-1];
   const tens=Y('十位是零'),ones=Y('个位的六'),done=Y('等于二百');
   const write=ones?atDigit('每份分三'):tens?T('写零'):atDigit('每份分二');
   const progress=done?11:t>=write?(ones?9:tens?5:1):ones?8:tens?3:0;
   const i=ones?2:tens?1:0;
   let h=line(-16,'406 ÷ 2'+(done?' ＝ 203':''),48,blue);
   const mark=!done&&t<write&&Y('百位的四')&&!ones?lit1(-35+52*i,50,45,45):'';
   h+=put(346,118,mark+simple(406,2,progress),1.24);
   if(Y('百位的四'))h+=text(658,113,'百十个'[i]+'位',40,blue);
   if(t>=write||tens&&!ones&&Y('每份分到零'))
    h+=text(658,193,'每份分到 '+'203'[i],40,green);
   return h
  }
  if(!Y('二三得六'))return checkIntro(12,t,406,2,'每份二百','每份 203','有 2 份');
  const ok=Y('和题目'),x=j=>531-81*j;
  let h=(ok?matchTotals(290,42,132,450,319,236,163):'')
    +text(290,42,406,57,blue)+text(450,42,'÷2＝',56,navy)+text(610,42,203,57,green)
    +text(304,209,'×',50,navy)+seg(275,255,577,255,navy,4);
  const k=Y('二乘二')?2:Y('零乘二')?1:0;
  const written=Y(['得六','得零','得四'][k]);
  const factor=k>0&&t>=D[12].times[D[12].s.indexOf(k===1?'零乘二':'二乘二')+1]&&!written;
  if(!ok)h+=factor?lit1(x(0),209,57,60):lit1(x(k),written?319:133,57,60);
  h+=text(x(0),209,2,55,red);
  for(let j=0;j<3;j++){
   h+=text(x(j),133,String(203)[2-j],55,green);
   if(j<k||j===k&&written)h+=text(x(j),319,String(406)[2-j],55,blue)
  }
  return h+(Y('算对了')?line(439,'算对了！',48,green):'')
 }
 function draw(n,t){
  if(n===5)return largeColumn(rounds[+cues(5,t).yes('落。')],t);
  if(n===7)return checkTitle()+reverse69(t);
  if(n===8)return checkTitle()+remainder(t);
  if(n===10)return zero(t);
  return (cues(12,t).yes('验算')?checkTitle():'')+reverse406(t)
 }
 function compare(full,active,step){
  const small=step!==undefined,progress=step??(full?7:3);
  // 先分十位，再分个位。中间的 0 在 9 落下前保留。
  let h=vertical(69,3,progress,{hot:active&&!small?full?'q1':'q0':''});
  if(progress===3)h+=text(-9,150,0,42,green);
  const names=progress>=4?['要分的','分掉的','要分的','分掉的','分完了']:['要分的','分掉的','还剩的'];
  const current=progress>=7?4:progress===6?3:progress>=3?2:progress===2?1:0;
  return h+names.map((s,i)=>i>current?'':g(text(163,50*(i+1),s,small?41:36,i%2?navy:i===names.length-1?green:blue),
    active&&i===(small?current:full?2:0)?1:.53)).join('')
 }
 return {draw,compare,has:n=>[5,7,8,10,12].includes(n),pauses:()=>[]}
})();
const filmLength=n=>D[n].d;
function audioPosition(n,t){return t}
