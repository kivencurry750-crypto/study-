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
 function zero(t){
  const {yes:Y,time:T}=cues(10,t);
  const p={...task(216,2),n:10,st:steps(216,2).slice(0,2),first:0,split:0,k:0,
   write:T('就写在'),mul:T('前面已经'),factor:Infinity,product:T('前面已经'),
   minus:T('后面哪'),sub:Infinity,diff:T('后面哪'),finish:Infinity};
  if(!Y('后面哪'))return largeColumn(p,t)+(Y('分到哪一位')?
   line(351,'分到哪一位'+(Y('就写在')?'，就写在那一位的上面':''),36,blue,550,631):'');
  // 先说规则，再代入例子。两次都从十位的 1 开始，等各自的“就写零”才在屋顶落笔。
  const example=Y('比如'),drop=T(example?'十位的一':'后面哪');
  const write=T(example?'~就写零':'就写零'),share=Y(example?'~每份分到零':'每份分到零');
  return largeColumn({...p,k:1,skipHigh:true,drop,land:drop+.65,split:drop+.75,write,
   mul:Infinity,product:Infinity,minus:Infinity,diff:Infinity},t)
   +(share?text(730,85,'每份分到 0',36,green):'')
 }
 function reverse69(t){
  const {yes:Y}=cues(7,t);
  if(!Y('二十三乘三'))return checkIntro(7,t,69,3,'每份二十三','每份 23','有 3 份');
  const ok=Y('和题目');
  const link=pathD('M290 77V166H610V254','none',green,5)
   +[ [290,42],[610,289] ].map(([x,y])=>box(x-54,y-35,108,70,'#daf8e9',green,13,4)).join('');
  return (ok?link:'')+
    text(290,42,69,57,blue)+text(450,42,'÷3＝',56,navy)+text(610,42,23,57,green)
    +text(290,289,23,57,green)+text(450,289,'×3＝',56,navy)
    +text(610,289,Y('等于')?'69':'？',57,blue)
    +(Y('算对了')?line(430,'算对了！',48,green):'')
 }
 function remainder(t){
  const {yes:Y}=cues(8,t);
  const add=Y('再加剩下'),mul=Y('先算分掉'),done=Y('正好');
  let h=title('有余数，先乘再加',36,42,navy);
  if(Y('十七除'))h+=line(124,'17 ÷ 5'+(Y('等于三')?' ＝ 3':'')+(Y('余二')?' …… 2':''),60,navy);
  for(let i=0;i<2;i++){
   const on=i?add||!mul&&Y('再加余数'):mul&&!add||Y('先乘')&&!Y('再加余数');
   const y=233+i*109;
   h+=box(83,y-44,734,88,on?'#ffe58a':'#eff5ff',on?sun:'#b4cde7',17,3)
    +text(259,y,i?'再加余数':'先乘',44,navy)
    +text(597,y,i?add?'15 ＋ 2'+(done?' ＝ 17':''):'剩下的':Y('三乘五')?'3 × 5'+(Y('等于十五')?' ＝ 15':''):'分掉的',42,i?red:blue)
  }
  return h+(Y('算对了')?line(452,'算对了！',46,green):'')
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
