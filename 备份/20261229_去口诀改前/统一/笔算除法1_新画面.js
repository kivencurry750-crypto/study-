// 本页独用。所有动作都从句号和播放时间重建，拖到任意一帧无需重放前面的句子。
// 共用板书。按音轨定位，不依赖动画启动时刻，暂停、拖动后仍在同一位置。
function divisorBeat(n,t,times=D[n].times){
 const s=D[n].s;
 for(const m of s.matchAll(/分(?:成|给)?[一二两三四五六七八九](?:份|套)|(?:也?比)[一二三四五六七八九]小|乘[一二三四五六七八九]等于/g)){
  const i=m.index,split=m[0].startsWith('分'),mul=m[0].startsWith('乘');
  const start=times[i],end=times[i+m[0].length-(mul?2:0)]??D[n].d;
  if(t>=start&&t<Math.max(start+.51,end))
   return {scale:split&&t<start+.5?1+.15*Math.sin(2*Math.PI*(t-start)):1}
 }
 return null
}
function zoomAt(x,y,h,beat){
 if(!beat)return h;
 return '<g data-divisor="1" transform="translate('+x+' '+y+') scale('+beat.scale+') translate('+(-x)+' '+(-y)+')">'+h+'</g>'
}
// 从横线右端外侧落下，在目标行回到原列。整条横线始终可见。
function dropAround(x,y,to,edge,f,size,v){
 const u=edge+size/2+7,dx=mix(x,u,smooth(f/.2))- (u-x)*smooth((f-.77)/.23);
 const dy=mix(y,to,smooth((f-.2)/.57));
 return box(dx-size/2,dy-size/2,size,size,'#ffe58a','none',9)+text(dx,dy,v,size*.91,blue)
}
// 两个总数用同色边框和一条折线连接，黄色仍只跟随一个数字。
function matchTotals(x,y,w,u,v,width,lane=157){
 return pathD('M'+(x-w/2)+' '+y+'H'+lane+'V'+v+'H'+(u-width/2),'none',green,5)
  +[[x,y,w],[u,v,width]].map(([a,b,c])=>box(a-c/2,b-35,c,70,'#daf8e9',green,13,4)).join('')
}
function checkTitle(){
 return text(88,39,'验算',50,blue,800)
}
// 用除法 → 总数 → 份数 → 每份 → 复读整式。黄底先画，数字由各题的飞入动画叠上去。
function divisionMeaning(c,first,second,repeat,rem=false){
 const {yes:Y}=c;
 if(!Y('用除法'))return '';
 const total=Y('~总数'),parts=Y('除以份数'),each=Y('就等于每份'),again=Y(repeat);
 const light=(x,y,w,h)=>box(x-w/2,y-h/2,w,h,'#ffe58a','none',14);
 let h='';
 if(!rem){
  if(!total||again)h+=light(450,264,388,98);
  else if(!parts)h+=light(first,264,first===339?122:170,95);
  else if(!each)h+=light(second,264,84,95);
  else h+=light(693,410,144,78)
 }
 h+=text(first===339?450:489,264,'÷',68,navy);
 if(total)h+=text(207,410,'总数',53,blue);
 if(parts)h+=text(328,410,'÷',53,navy)+text(450,410,'份数',53,red);
 if(each)h+=text(572,410,'＝',53,navy)+text(693,410,'每份',53,green);
 return h
}
// 总数与份数从题目原处各飞一次。保留题干，以便回指余数问题。
function whyDivide(n,t,num,div,totalCue,partsCue){
 const {yes:Y,time:T}=cues(n,t),books=num===208||num===216,fruit=num===148;
 const fly=w=>smooth((t-T(w))/1.05);
 const a=fly(totalCue),b=fly(partsCue),rem=fruit&&Y('就是还剩的');
 const ask=!rem&&Y('求每份')&&!Y('用除法'),stage=rem?3:Y('用除法')?2:ask?-1:t>=T(partsCue)?1:t>=T(totalCue)?0:-1;
 const units=books?'元':fruit?'个石榴':'篇读后感';
 const data=[[164,num,units],[450,div,books?'套书':'个年级']];
 let h='';
 for(const [i,[x,v,label]] of data.entries()){
  const on=i===stage,c=i?red:blue;
  h+=box(x-129,9,258,88,on?'#ffe58a':sky,on?sun:'#a7c9eb',17,3)
    +text(x-67,52,v,43,c)+text(x+49,52,label,32,navy)
 }
 if(ask)h+=box(books?632:602,fruit?1:24,books?210:270,fruit?46:56,'#ffe58a','none',12);
 h+=text(737,fruit?25:52,books?'每套多少钱？':fruit?'每个年级多少个？':'每个年级多少篇？',32,navy);
 if(fruit)h+=(rem?box(627,48,220,54,'#ffe58a','none',12):'')+text(737,75,'还剩几个？',35,red);
 if(Y(books?'平均分成':'就是平均'))h+=text(450,159,books?'平均分成 2 份':'平均分给 '+div+' 个年级，就是分成 '+div+' 份',39,navy);
 h+=divisionMeaning(cues(n,t),360,578,totalCue+'除以',rem);
 for(const [i,[x,v]] of data.entries()){
  const f=i?b:a;
  if(f>0)h+=text(mix(x-67,i?578:360,f),mix(52,264,f),v,mix(43,74,f),i?red:blue)
 }
 return h
}
// 上下两条路径表示同一组数的分与合。余数不参与每份的乘法。
function inverse(n,t,num,div){
 const {yes:Y,s}=cues(n,t),q=Math.floor(num/div),r=num%div;
 const full=num===36,back=full?Y('现在倒过来'):Y('倒过来');
 const reveal=full?Y('每份的数'):Y('用乘法');
 const split=s.includes('分的时候')?Y('分的时候'):full?Y('刚才'):!back;
 let h=text(450,45,num+' ÷ '+div+' ＝ '+q+(r?'……'+r:''),49,navy);
 if(full&&!Y('刚才'))return h+line(217,Y('倒过来算')?'倒过来算':Y('算得对')?'算得对不对？':'每个社区 18 人',50,blue);
 h+=box(286,100,328,87,'#e6f2ff','#8ab7ec',19,3)+text(450,144,'总数 '+num,50,blue);
 const w=Math.min(168,542/div);
 h+=list(div,i=>{
  const x=450+(i-(div-1)/2)*w;
  return box(x-w/2+4,278,w-8,78,'#e4f8ee','#72bf9f',13,3)+text(x,317,q,41,green)
 });
 for(const i of [0,1]){
  const x=i?769:131,on=i?back:split&&!back,c=i?green:blue;
  h+=g(arrow(x,i?315:138,x,i?138:315,c,7)
    +box(x-102,191,204,72,on?'#ffe58a':'white',on?sun:'#cedfea',16,3)
    +text(x,227,i?'合起来 ×':'分开 ÷',39,c),on?1:.46)
 }
 h+=text(450,233,div+' 份，每份 '+q,38,navy);
 if(reveal)h+=line(427,r?'每份 × 份数 ＋ 余数 ＝ 总数':'每份 × 份数 ＝ 总数',43,green);
 return h
}
function checkIntro(n,t,num,div,phrase,label,group){
 const {yes:Y,s}=cues(n,t),q=num/div;
 if(s.includes('用乘法')&&(!phrase||!s.includes(phrase)||!Y(phrase)))return inverse(n,t,num,div);
 let h=text(290,42,num,57,blue)+text(450,42,'÷'+div+'＝',56,navy)+text(610,42,q,57,green);
 if(phrase&&Y(phrase)){
  h+=line(180,label+(Y('有')?'，'+group:''),47,navy);
  if(Y('乘'))h+=line(322,q+' × '+div+' ＝ ？',62,green)
 }else if(Y('验算')){
  h+=line(217,'倒过来算',48,navy);
 }else if(s.includes('算得对')&&Y('算得对'))h+=line(217,'算得对不对？',49,navy);
 return h
}
// 共用板书结束
// 第 4 句前半段。题目条和飞下来的数字共用起点，跳播时按原声时间还原。
function communityDivision(c){
 const {yes:Y,prog:P}=c;
 const parts=Y('平均分给'),ask=Y('求每份'),formula=Y('用除法');
 const a=P('六人','，'),b=P('两个社区','就是平均');
 let h='',numbers='';
 for(const [x,v,unit,color,on,f,to] of [
  [155,36,'名志愿者',blue,!parts,a,339],
  [424,2,'个社区',red,parts&&!ask,b,561]
 ]){
  const from=x-74;
  h+=box(x-126,9,252,88,sky,'#a7c9eb',17,3)
    +(on?box(x-112,20,77,66,'#ffe58a','none',12):'')
    +text(from,52,v,43,color)+text(x+39,52,unit,32,navy);
  // 先向下离开题目条，再往算式中间靠，避开单位文字。
  if(f>0)numbers+=text(mix(from,to,f*f),mix(52,264,f),v,mix(43,74,f),color)
 }
 if(ask&&!formula)h+=box(568,24,304,56,'#ffe58a','none',12);
 h+=text(720,52,'平均每个社区多少名？',31,navy);
 if(b===1)h+=line(159,'平均分给 2 个社区，就是分成 2 份',39,navy);
 h+=divisionMeaning(c,339,561,'三十六除以');
 return put(0,-31,h+numbers)
}
const divisionFilm=(()=>{
 const plans=new Map(), exercises=[
  [24,68,2],[27,42,3],[30,78,2],[32,96,4],[35,84,6],[38,75,3],
  [41,95,5],[44,76,4],[48,96,4],[50,96,6]
 ];
 const round=x=>Math.round(x*1000)/1000;
 // k 按顺序表示读题、写十位、乘、减、拆和落、写个位、乘、减、验算、回看。
 // 主课和练习把多步连在一句，时间点只从本句的实际录音取。
 function plan(n,num,div,k){
  const tens=Math.floor(num/10),ones=num%10,left=tens%div,used=tens-left,units=left*10+ones;
  const main=n<=11,book=n>=24&&n<=51,first=k===1,second=k===5;
  const {s,d}=D[n],times=aligned[n],pauses=[],focus=[];
  const pos=w=>{
   const i=typeof w==='number'?w:w.startsWith('~')?s.lastIndexOf(w.slice(1)):s.indexOf(w);
   if(i<0||i>=s.length)throw Error(D[n].id+' 缺提示词 '+w);
   return i
  };
  const at=w=>round(times[pos(w)]);
  const p={n,num,div,k,tens,ones,left,used,units,focus,pauses,main,book,combinedSteps:book};
  // 开头及做一做共用一套“屋顶、屋外、乘、写、解释”提示词。
  function productCues(){
   const mul=pos('乘');
   p.roof=at('屋顶上的');p.share=at('是每');
   p.outside=at('屋外的');p.frames=at('是有');
   p.mul=at(mul-1);p.factor=at(mul+1);p.equals=at(pos('等于')+2);
   p.product=at('写在');p.explain=at('~这个');
   if(![p.roof,p.share,p.outside,p.frames,p.mul,p.factor,p.equals,p.product,p.explain,d]
    .every((x,i,a)=>!i||x>a[i-1]))throw Error('乘法顺序 '+n);
  }
  if(book&&(first||second)){
   p.paired=true;
   p.q=at('写');
   if(first){
    p.ten=at('十位上的');
    p.bundles=[at(pos('。分')+1),round(p.q-1)];
   }else{
    p.drop=at('落下');
    p.merged=left?at('合起来'):at('是要分的');
    if(left){
     p.open=[at('拆成')+.22,p.drop-.08];
     p.remain=at('这个');
    }
    const start=left?at(s.lastIndexOf('。',pos('根分'))+1):at('分两份');
    p.singles=[start,round(p.q-1)];
   }
   productCues();
   const order=first?p.bundles:[...(left?p.open:[]),p.drop,p.merged,...(left?[p.remain]:[]),...p.singles];
   if(![...order,p.q,p.roof].every((x,i,a)=>!i||x>a[i-1]))throw Error('分棒顺序 '+n);
  }
  // 开头四句按原录音的停顿分配动作，不另停音。
  if([6,7,9,10].includes(n)){
   p.paired=true;
   if(n===6){
    p.look=at('是要分的');
    p.bundles=[at('分两份'),at('每份')+.24];
    p.leftover=at('还多');p.q=at('写一');
    if(!(p.bundles[1]<p.leftover&&p.leftover<p.q))throw Error('分捆顺序');
   }else if(n===9){
    p.open=[at('拆成'),at('落。')];
    p.drop=at('把个位的六');p.merged=at('合起来');
    p.explain=at('是十六根');
    p.singles=[at('十六根分'),at('每份八根')+.32];
    p.empty=at('正好');p.q=at('写八');
    if(![...p.open,p.drop,p.merged,p.explain,...p.singles,p.empty,p.q,d].every((x,i,a)=>!i||x>a[i-1]))
     throw Error('拆分顺序');
   }else productCues();
   p.duration=round(d);
   plans.set(n,p);
   return
  }
  if(n===26)p.blank=at('为什么');
  if(k===3||k===7||p.combinedSteps&&(first||second)){
   const m=pos('减'),eq=s.indexOf('等于',m);
   p.minus=at(s.lastIndexOf('。',m)+1);
   p.subtrahend=at(m+1);p.diff=at(eq+2);
   if(book&&!(p.explain<p.minus&&p.minus<p.diff))throw Error('减法顺序 '+n);
   if(n===11)p.diff=at('最后写上零');
   if(second||k===7)p.answer=at('~等于')
  }
  p.duration=round(d);
  plans.set(n,p);
 }
 plan(5,36,2,-1);
 plan(77,36,2,8);
 [1,2,3,5,6,7].forEach((k,i)=>plan(i+6,36,2,k));
 for(const [n,num,div] of exercises){
  plan(n,num,div,1);plan(n+1,num,div,5);
  if(n>=35&&n<=44)plan(n+2,num,div,8)
 }
 plan(26,42,3,0);
 plan(29,42,3,9);
 const active=(p,t)=>p.focus.some(([a,b])=>t>=a&&t<b);
 const phase=(span,t,done)=>span?clamp((t-span[0])/(span[1]-span[0])):+done;
 const mark=(x,y,w=48)=>lit1(x,y,w,54);
 function house(t){
  const at=w=>aligned[5][w[0]==='~'?D[5].s.lastIndexOf(w.slice(1)):D[5].s.indexOf(w)];
  const travel=(a,b)=>smooth((t-at(a))/(at(b)-at(a)));
  const h=travel('先画','小屋'),a=travel('住在','里。'),b=travel('站在','左边');
  let out=(t>=at('~三十六除以二')&&t<at('每份')?mark(208,212,230):'')
   +text(148,212,'36',56,blue)+text(220,212,'÷',56,navy)+text(282,212,'2',56,red);
  if(h>0)out+='<path d="M542 257Q567 225 566 171H768" fill="none" stroke="'+navy+'" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="'+h+' 2"/>';
  if(a>0)out+=text(mix(148,666,a),mix(212,218,a)-93*Math.sin(Math.PI*a),'36',56,blue);
  const beat=divisorBeat(5,t,aligned[5]);
  if(beat)out+=zoomAt(506,218,lit1(506,218,52,60)+text(506,218,2,56,red),beat);
  else if(b>0)out+=text(mix(282,506,b),mix(212,218,b)-55*Math.sin(Math.PI*b),'2',56,red);
  else if(t>=at('分成两份'))out+=text(506,218,2,56,red);
  if(t>=at('写在屋顶'))out+=box(620,82,92,71,'#ffe58a',green,12)+text(666,117,'？',49,green);
  return out
 }
 // 一次只指一个数和它所表示的实物。份框、捆、散棒分别控制亮度。
 function pairAt(p,t){
  const pair=(col,rods='',blink=false)=>({col,rods,blink});
  if(p.n===6){
   if(t>=p.q)return pair('qt','bundle');
   if(t>=p.leftover)return pair('','left',true);
   if(t>=p.bundles[0])return pair('','bundles');
   return {...pair('tens',t>=p.look?'three':''),label:t>=p.look?1:0}
  }
  if(p.n===9){
   if(t>=p.q)return pair('qu','eight');
   if(t>=p.empty)return pair('','empty');
   if(t>=p.singles?.[0])return pair('','singles');
   if(t>=p.explain)return {...pair('all','singles'),label:3};
   if(t>=p.merged)return pair('all','singles');
   if(t>=p.drop)return pair('drop','six');
   if(t>=p.open[0])return pair('rt','ten');
   return pair('rt','left',true)
  }
  const unit=p.k>=5,roof=unit?'qu':'qt';
  if(p.book&&t<p.roof){
   if(t>=p.q)return pair(roof,unit?'eight':'bundle');
   if(!unit){
    if(t<p.ten)return pair('','whole');
    if(t<p.bundles[0])return {...pair('tens','three'),label:1};
    return pair('','bundles')
   }
   if(t>=p.singles[0])return pair('','singles');
   if(p.n===25){
    const ready=t>=p.merged;
    return {...pair(ready?'all':t<=p.drop?'ones':'drop','six'),label:ready?3:1}
   }
   if(t>=p.remain)return {...pair('all','singles'),label:3};
   if(t>=p.merged)return pair('all','singles');
   if(t>=p.drop)return pair('drop','six');
   if(p.open&&t>=p.open[0])return pair('rt','ten');
   return pair('rt','left',true)
  }
  if(t>=p.explain)return {...pair(unit?'pu':'pt',unit?'singles':'bundles'),label:unit?4:2};
  if(t>=p.product)return pair(unit?'pu':'pt');
  if(t>=p.equals)return pair('result');
  if(t>=p.mul)return pair(t>=p.factor?'outside':roof);
  if(t>=p.outside)return pair('outside',p.book||t>=p.frames?'frames':'');
  return pair(roof,p.book||t>=p.share?(unit?'eight':'bundle'):'')
 }
 // 棒区宽 500。上排保留待分的数，两排分框最多各三份。数量单独占一行。
 function rodsFor(p,t){
  const {n,k,div,tens,ones,left,used,units}=p;
  const b=phase(p.bundles,t,k>1)*used,u=phase(p.open,t,k>4),r=phase(p.singles,t,k>5)*units;
  const combined=u===1&&(p.merged==null||t>=p.merged),count=Math.floor(b+1e-8);
  const width=p.paired&&p.book?Math.max(1,Math.ceil(units/9)):1;
  const travel=width===1?r:r*(units+width-1)/units;
  const given=Math.max(0,Math.floor(travel-width+1+1e-8));
  const cols=div<=3?div:Math.ceil(div/2),w=486/cols,rows=Math.ceil(div/cols);
  const bw=cols===2?37:33,dx=cols===2?12:11;
  const cx=j=>254+(j%cols-(Math.min(cols,div-Math.floor(j/cols)*cols)-1)/2)*w;
  const cy=j=>rows===1?272:203+Math.floor(j/cols)*128;
  const q=used/div,z=units/div;
  const start=j=>cx(j)-(bw*q+dx*z+5)/2;
  const lineOne=(x,y,c,ww=5)=>seg(x,y-25,x,y+25,c,ww);
  const stickColor='#b7722d';
  const bundle=(x,y)=>list(10,i=>lineOne(x+(i-4.5)*2.9,y,stickColor,2.1))
    +box(x-16,y-6,32,12,'#e97660','#bd4938',4,1.3);
  const srcX=i=>184+(i-(tens-1)/2)*38,looseX=i=>422+(i-(ones-1)/2)*14;
  const ux=i=>254+(i-(units-1)/2)*Math.min(22,452/units),sy=79;
  const show=p.pair?.rods;
  const tone=(h,on)=>p.pair&&!on&&show!=='whole'?g(h,.28):h;
  function litStick(h,x,y,width,on){
   if(!p.pair)return h;
   if(!on&&!(show==='portion'&&x<254))return tone(h,false);
   // 练习区用深浅表示对应实物，唯一的黄底留给竖式或乘积。
   if(p.book||n===6||p.review)return h;
   return (width?box(x-width/2,y-31,width,62,'#d9edff','none',9):'')+h
  }
  let out='',moving='';
  const startOnly=b===0&&!r&&!u;
  if(startOnly)out+=tone(text(250,23,p.num+'＝'+tens+'捆 '+ones+'根',32,blue),p.paired&&(p.book||n===6));
  if(p.flash)out+=pulse(box((srcX(used)+srcX(tens-1))/2-left*19-2.5,sy-27,left*38+5,54,'#d9edff','none',9));
  for(let j=0;j<div;j++){
   const x=cx(j),y=cy(j),a=Math.floor((count+div-1-j)/div),c=Math.floor((given+div-1-j)/div);
   out+=show==='frames'?box(x-w/2+5,y-41,w-10,110,'#fff8df',sun,14,5):
    tone(box(x-w/2+5,y-41,w-10,110,'#f3f8ff','#a5c6e9',14,2.4));
   const qty=a||c?(a?a+'捆':'')+(c?c+'根':''):'第'+(j+1)+(n>=48&&n<=51?'行':'份');
   const rowName=p.book&&show==='frames'&&n>=48?'第'+(j+1)+'行':qty;
   out+=tone(text(x,y+44,rowName,31,a?green:navy),p.book&&show==='frames')
  }
  if(!combined&&!startOnly){
   const remain=tens-count;
   if(remain)out+=tone(text(u?174:Math.min(295,(srcX(count)+srcX(tens-1))/2),23,u?remain+'捆＝'+remain*10+'根':(count===used?'剩':'')+remain+'捆',31,navy));
   out+=tone(text(422,23,ones+'根',31,blue))
  }else if(combined){
   const done=given===units;
   if(!p.review&&(n!==9||!done||t>=p.empty))out+=tone(text(254,23,done?'分完了':(given?'剩':'')+(units-given)+'根',31,navy),show==='empty')
  }
  for(let i=0;i<tens;i++){
   if(i>=used){
    if(!u){
     const stick=bundle(srcX(i),sy);
     const rest=litStick(stick,srcX(i),sy,36,show==='left'||show==='three');
     out+=p.pair?.blink||p.blink?pulse(rest):rest
    }
    continue
   }
   const j=i%div,f=smooth(b-i),dest=start(j)+bw*(.5+Math.floor(i/div));
   const y=mix(sy,cy(j),f);
   const x=route(srcX(i),dest,j,y,f);
   if(f>0&&f<1){
    moving+=bundle(x,y);
    // 用独立的计数行，横向跟随正在移动的一捆，避开上下两排实物。
    const labelX=Math.max(61,Math.min(444,x));
    moving+=box(labelX-55,430,110,42,'#fff3ee',red,11,2)+text(labelX,451,'第'+(i+1)+'捆',30,red)
   }else out+=litStick(bundle(x,y),x,y,36,show==='three'||show==='bundles'||show==='bundle'&&j===0)
  }
  for(let i=0;i<units;i++){
   const unpacked=i<left*10;
   if(unpacked&&!u)continue;
   const from=unpacked?srcX(used+Math.floor(i/10))+(i%10-4.5)*2.9:looseX(i-left*10);
   const order=i;
   // 多根时让相邻小棒错开出发，每根都能看清飞行路径。
   const f=smooth((travel-order)/width);
   const j=order%div,dest=start(j)+bw*q+5+(Math.floor(order/div)+.5)*dx;
   const y=mix(sy,cy(j),f),flying=f>0&&f<1;
   // 十根先摊开，六根等讲到落数时再靠过来。
   const join=n===9&&!unpacked?smooth((t-p.drop)/(p.merged-p.drop)):smooth(u);
   const x=route(left?mix(from,ux(i),join):from,dest,j,y,f);
   // 回看时两份各有五根棕棒来自余捆。原地取出这十根，合拢后再沿原路拆回。
   if(p.review&&unpacked&&p.fold>0){
    const v=p.fold;
    out+=tone(lineOne(mix(x,254+(i-4.5)*3.4,v),mix(y,107,v),stickColor,mix(5,2.5,v)),true);
    continue
   }
   const token=lineOne(x,y,flying?red:unpacked?stickColor:blue,flying?7:unpacked?mix(2.1,5,smooth(u)):5);
   const on=show==='singles'||show==='three'&&p.review&&unpacked||show==='eight'&&j===0||show===(unpacked?'ten':'six');
   if(flying)moving+=token;else out+=litStick(token,x,y,u>0&&u<1?0:dx-1,on)
  }
  if(p.fold>.85)out+=g(box(235,100,38,14,'#e97660','#bd4938',4,1.4),(p.fold-.85)/.15);
  return out+moving
  // 去第二排时绕开第一排的计数，穿过两份之间的空隙。
  function route(from,to,j,y,f){
   if(j<cols)return mix(from,to,f);
   const lane=11+Math.round((to-11)/w)*w;
   const via=Math.max(19,Math.min(488,lane));
   return mix(mix(from,via,smooth((y-sy)/122)),to,smooth((y-289)/42))
  }
 }
 function column(p,t,dim){
  const {n,num,div,k,tens,ones,left,used,units,main,book}=p;
  const tensCol=626,onesCol=690,outer=549,ys=[82,155,220,294,359,434];
  const q=used/div,z=units/div;
  // 练习把写商、写积、写差放在同一句，主课和复习分别讲。
  const reached=(step,key)=>{
   if(k>step)return true;
   const thisPart=p.combinedSteps?(step<=3?1:5):step;
   return k===thisPart&&t>=p[key]
  };
  const qt=reached(1,'q'),pt=reached(2,'product'),rt=reached(3,'diff');
  const qu=reached(5,'q'),pu=reached(6,'product'),ru=reached(7,'diff');
  const drop=p.drop!=null?smooth((t-p.drop)/Math.min(.8,p.merged-p.drop)):k>=5?1:0;
  const merged=p.merged!=null?t>=p.merged:k>=5;
  const guides=text(tensCol,25,'十',24,blue)+text(onesCol,25,'个',24,blue)
    +seg(658,46,658,464,'#c5d8ec',2,'4 7');
  let body=guides+pathD('M571 182Q593 162 592 118H722','none',navy,4);
  let eq='',hot=[];
  const coords={inside:[658,1,112],quotient:[658,0,112],outside:[outer,1],tens:[tensCol,1],ones:[onesCol,1],qt:[tensCol,0],qu:[onesCol,0],
   pt:[tensCol,2],rt:[tensCol,3],fallen:[onesCol,3],ru:[onesCol,5],all:[left?658:onesCol,3,left?112:48],pu:[left?658:onesCol,4,left?112:48]};
  const digit=(x,row,v,c=navy)=>text(x,ys[row],v,48,c);
  // 正在解释的行注和数字一起画在淡化层外，其他行保持淡色。
  let explanation='';
  const falling=p.pair&&drop>0&&drop<1;
  const name=(row,s,c=navy)=>{
   const spot=p.pair?.col;
   const supporting=row===3&&p.extra&&!p.extra.startsWith('要分的');
   const label=text(falling?834:808,ys[row]+(supporting?15:0),s,falling||supporting?28:33,c);
   if(supporting)explanation+=text(808,ys[row]-16,p.extra,27,navy);
   if(p.review){
    const key=p.spots[Math.min(p.spots.length-1,Math.floor((t-(p.roleStart??t))/.8))];
    if(coords[key]?.[1]===row){explanation+=label;return ''}
    return g(label,p.dim===1?.52:1)
   }
   if(p.pair){
    const active=p.pair.label||({qt:1,qu:3,drop:1,rt:3,all:3,pt:2,pu:4})[spot]||(k>=5?3:1);
    if(row===active){explanation+=label;return ''}
    return label
   }
   const active=t>=p.diff||p.flash?(k>=5?5:3):t>=p.subtrahend?(k>=5?4:2):k>=5?3:1;
   return g(label,row===active?1:.52)
  };
  const rule=row=>seg(592,ys[row]+34,722,ys[row]+34,navy,3.5);
  body+=digit(outer,1,div,red)+digit(tensCol,1,tens,blue)+digit(onesCol,1,ones,blue);
  body+=name(1,'要分的',blue);
  if(qt)body+=digit(tensCol,0,q,green);
  if(pt)body+=digit(tensCol,2,used)+rule(2)+name(2,'分掉的');
  if(n===26||n===27){
   if(n===26)body+=rule(2)+rule(4)+[[0,0],[1,0],[0,2],[1,3],[0,4],[1,4],[1,5]].map(([x,j])=>box((x?onesCol:tensCol)-22,ys[j]-24,44,48,'none',blue,5,2)).join('');
   body+=box(tensCol-23,ys[3]-25,46,50,'none',blue,5,2)
  }
  if(rt){
   if(left)body+=digit(tensCol,3,left);
   else if(drop<1&&n!==26&&n!==27)body+=digit(tensCol,3,0,green);
   body+=name(3,drop===1?'要分的':'还剩的',drop===1?blue:green)
  }
  // 先从个位右侧绕过横线，再向左落回个位。
  let fallingDigit='';
  if(drop>0){
   if(n===9&&drop<1){
    fallingDigit=dropAround(onesCol,ys[1],ys[3],722,drop,50,ones)
   }else{
   const x=onesCol+(p.pair?64:45)*(1-smooth((drop-.8)/.2));
   const y=mix(ys[1],ys[3],smooth(drop/.8));
   const six=text(x,y,ones,48,blue);
   if(p.pair?.col==='drop')fallingDigit=g(mark(x,y)+six,n===25?1:smooth(drop/.12));
   else body+=g(six,smooth(drop/.12))
   }
  }
  if(qu)body+=digit(onesCol,0,z,green);
  if(pu)body+=(left?digit(tensCol,4,left):'')+digit(onesCol,4,ones)+rule(4)+name(4,'分掉的');
  if(ru)body+=digit(onesCol,5,0,green)+name(5,n===11?'全分完了':'分完了',green);
  const unit=k>=4;
  if(p.review){
   let bright='';
   for(const key of p.spots){
    if(key==='first'||key==='second'){
     const y=ys[key==='first'?2:4]+34;
     bright+=g(box(590,y-9,133,18,p.spots.length>1&&p.spots.indexOf(key)!==Math.min(1,Math.floor((t-p.roleStart)/.8))?'#cce7ff':'#ffe58a','none',8)+seg(592,y,722,y,navy,5),p.flashStrength??1);
     continue
    }
    const [x,row,w=48]=coords[key];
    const fill=p.spots.length>1&&p.spots.indexOf(key)!==Math.min(1,Math.floor((t-p.roleStart)/.8))?'#cce7ff':p.fill||'#ffe58a';
    const digits={tens:digit(tensCol,1,3,blue),pt:digit(tensCol,2,2),rt:digit(tensCol,3,1),
     fallen:digit(onesCol,3,6,blue),all:digit(tensCol,3,1)+digit(onesCol,3,6,blue),
     pu:digit(tensCol,4,1)+digit(onesCol,4,6),ru:digit(onesCol,5,0,green)};
    bright+=box(x-w/2,ys[row]-27,w,54,fill,'none',10)+digits[key]
   }
   return '<g transform="translate(50 0) scale(.93 .89)">'+g(body,p.dim)+bright+explanation+'</g>'
  }
  if(p.pair){
   const beat=divisorBeat(n,t,aligned[n]);
   const key=beat?'outside':p.pair.col,spot=coords[key];
   // 淡化原板书，再在同一坐标画出正在讲的数字，跨两列的 16 共用一块黄底。
   let bright=fallingDigit,formula='';
   if(spot){
    const [x,row,w]=spot;
    const value={tens,ones,qt:q,qu:z,outside:div,rt:left,pt:used,all:ones,pu:ones}[key];
    const color=key==='tens'||key==='ones'?blue:key==='outside'?red:key==='qt'||key==='qu'?green:navy;
    const digits=key==='inside'?digit(tensCol,row,tens,blue)+digit(onesCol,row,ones,blue):
     key==='quotient'?digit(tensCol,row,q,green)+digit(onesCol,row,z,green):
     w&&left?digit(tensCol,row,left)+digit(onesCol,row,ones,key==='all'?blue:navy):digit(x,row,value,color);
    bright=zoomAt(x,ys[row],mark(x,ys[row],w)+digits,beat)
   }
   if(t>=p.mul){
    const y=454,prod=unit?units:used,show=key==='result';
    const factors=text(597,y,unit?z:q,42,green)+text(638,y,'×',38,blue)+text(679,y,div,42,red);
    formula=g(factors,t>=p.equals ? .35 : 1);
    if(t>=p.equals)formula+=g(text(724,y,'＝',38,blue),.45)
     +(show?mark(783,y,unit?72:48):'')+g(text(783,y,prod,42,navy),show?1:.32)
   }else if(key==='all'&&left&&n!==77){
    formula=line(454,left*10+'＋'+ones+'＝'+units,40,blue,704,370);
    if(explanation)formula=g(formula,.32)
   }
   const shade=n===77 ? .42 : .32;
   return '<g transform="translate(50 0) scale(.93 .89)">'+g(body,shade)+bright+explanation+'</g>'+formula
  }
  if(t>=p.answer)eq=num+'÷'+div+'＝'+num/div;
  else if(t>=p.diff){
   hot=unit?['ru']:left?['rt']:[];
   eq=unit?units+'－'+units+'＝0':tens+'－'+used+'＝'+left
  }else if(t>=p.minus){
   hot=[t>=p.subtrahend?(unit?'pu':'pt'):(unit?'all':'tens')];
   const top=unit?units:tens;
   eq=String(top)+(t>=p.subtrahend?'－'+(unit?units:used):'')
  }
  if(k===8||k===9)eq=num+'÷'+div+'＝'+num/div;
  if(t>=p.blank)hot=['rt'];
  if(k===9)hot=['rt'];
  if(n>=52&&n<=55){
   for(const [label,x,row] of [['①',565,3],['②',565,0],['③',626,5]]){
    body+=text(x,ys[row],label,51,blue,700)
   }
   hot=n===55&&!p.flash?['qt']:[];
  }
  if(p.flash)hot=['rt'];
  const marks=dim&&!p.flash?'':hot.map(key=>{const [x,row,w]=coords[key];return pulse(mark(x,ys[row],w))}).join('');
  return '<g transform="translate(50 0) scale(.93 .89)">'+marks+body+'</g>'+(eq?line(458,eq,40,blue,704,370):'')
 }
 const pulse=h=>'<g class="pulse">'+h+'</g>';
 // 先分个位的反例。十位和个位始终对齐，改写只在原个位右边留一个字位。
 function trialColumn(x,y,one,three,cross,eight,hot,beat){
  const a=x-42,b=x+42;
  let out=text(a,y-67,'十',27,blue)+text(b,y-67,'个',27,blue)
   +pathD('M'+(a-64)+' '+(y+115)+'q24 -20 24 -73h210','none',navy,5)
   +zoomAt(a-94,y+84,(beat?lit1(a-94,y+84,54,60):'')+text(a-94,y+84,2,56,red),beat)+text(a,y+84,3,56,blue)+text(b,y+84,6,56,blue);
  const digit=(u,v)=> (hot===v?lit1(u,y,54,63):'')+text(u,y,v,56,green);
  if(one)out+=digit(a,1);
  if(three)out+=digit(b,3);
  if(cross)out+=seg(b-20,y+24,b+20,y-24,red,5);
  if(eight)out+=digit(three?b+58:b,8);
  return out
 }
 function compare(n,t){
  const {yes:Y,prog:P,time:T}=cues(n,t);
  if(n===15){
   const right=Y('先分捆'),two=Y('两位数'),three=Y('三位数');
   const panel=(x,label,correct)=>{
    const on=!two&&right===correct;
    const h=box(x-207,9,414,291,on?'#f4faff':'#f8fafd',on?blue:'#bbcee5',20,on?4:2)
     +(on?lit1(x,55,correct?313:172,57):'')+text(x,55,label,39,navy)
     +trialColumn(x,165,true,!correct,!correct,true,0);
    return g(h,two||on?1:.4)
   };
   let out=panel(227,'先分根',false)+panel(673,'先分捆，再分根',true);
   if(two)out+=text(450,363,'两位数从十位分起',43,three?navy:green);
   if(three)out+=text(450,446,'三位数从百位分起',43,green);
   return out
  }
  const first=n===12,second=n===13,last=n===14;
  const six=first&&Y('先分六根'),three=!first||Y('写三'),one=last||second&&Y('写一');
  const left=second&&Y('还多'),opening=last?1:second?P('拆成',D[n].d-.07):0;
  const more=last&&Y('每份又多'),sum=last&&Y('刚才'),add=last&&Y('再加'),total=last&&Y('是八');
  const early=last&&Y('个位上的三'),cross=last&&Y('要划掉'),eight=last&&Y('改成八');
  const hot=eight?8:early&&!cross||first&&three?3:second&&one&&!left?1:0;
  let out=seg(507,14,507,476,'#c9dcef',2)+trialColumn(703,165,one,three,cross,eight,hot,divisorBeat(n,t));
  const cx=j=>131+j*244,sy=93,dy=260;
  const stick=(x,y,c,w=6)=>seg(x,y-31,x,y+31,c,w);
  const brown='#ac6022',bundle=(x,y)=>list(10,i=>stick(x+(i-4.5)*3.7,y,brown,2.8))
   +box(x-21,y-7,42,14,'#ef8061','#b8442b',4,1.6);
  const emphasis=(h,on)=>g(h,on||hot||first&&!six?1:.29);
  const progress=(start,end,i,count)=>smooth(((t-start)/(end-start)*(count+1)-i)/2);
  const giveSix=i=>first?progress(T('每份三根'),T('个位上')-.48,i,6):1;
  const giveBundle=i=>first?0:second?progress(T('每份一捆'),T('十位上')-.36,i,2):1;
  const giveMore=i=>last?progress(T('每份又多'),T('刚才')-.48,i,10):0;
  const finished=f=>f>=1;
  if(first&&!six)out+=text(250,26,'36＝3捆 6根',34,blue);
  else if(!opening){
   if(!finished(giveBundle(1)))out+=text(139,26,(3-[0,1].filter(i=>finished(giveBundle(i))).length)+'捆',32,navy);
   else out+=text(254,26,'剩1捆',32,navy);
   if(!finished(giveSix(5)))out+=text(378,26,(6-[0,1,2,3,4,5].filter(i=>finished(giveSix(i))).length)+'根',32,blue)
  }else if(!finished(giveMore(9)))out+=text(254,26,more?'分10根':'1捆＝10根',32,brown);
  for(let j=0;j<2;j++){
   const x=cx(j),b=finished(giveBundle(j));
   let amount=0;
   for(let i=j;i<6;i+=2)amount+=+finished(giveSix(i));
   for(let i=j;i<10;i+=2)amount+=+finished(giveMore(i));
   const label=amount?(b?'1捆 ':'')+amount+'根':'第'+(j+1)+'份';
   out+=box(x-115,200,230,161,'#f3f8ff','#94bbe7',16,2.5)+text(x,328,label,32,navy)
  }
  for(let i=0;i<6;i++){
   const f=giveSix(i),x=mix(318+i*24,cx(i%2)-45+Math.floor(i/2)*18,f);
   out+=emphasis(stick(x,mix(sy,dy,f),blue),six||sum&&!add||total)
  }
  for(let i=0;i<2;i++){
   const f=giveBundle(i);
   out+=emphasis(bundle(mix(53+i*97,cx(i)-86,f),mix(sy,dy,f)),second&&!left)
  }
  if(!opening){
   const rest=emphasis(bundle(247,sy),second);
   out+=left?pulse(rest):rest
  }else{
   for(let i=0;i<10;i++){
    const f=giveMore(i),x=mix(247+(i-4.5)*mix(3.7,38,opening),cx(i%2)+19+Math.floor(i/2)*18,f);
    out+=emphasis(stick(x,mix(sy,dy,f),brown,mix(2.8,6,opening)),!sum||add)
   }
  }
  if(sum){
   out+=text(123,434,3,52,blue);
   if(add)out+=text(188,434,'＋',46,navy)+text(253,434,5,52,brown);
   if(total)out+=text(318,434,'＝',46,navy)+text(383,434,8,52,green)
  }
  return out
 }
 // 验算时横式位置固定。竖式的进位、小计和最后核对都按本句字音出现。
 // 算对后认识三个名字。数、名字、小棒说的是同一件事。
 function nameParts(t){
  const {time:T}=cues(20,t),q=T('商，就是'),d=T('。除数，就是')+.1,m=T('被除数，就是');
  const focus=t>=m?'num':t>=d?'div':t>=q?'q':'';
  let h=productCards(20,t,45)+namedEquation(180,36,2,18,{q:[q,d],div:[d,m],num:[m,Infinity]},t);
  for(const j of [0,1]){
   const x=225+j*390,frame=focus==='div'||focus==='q'&&!j;
   h+=box(x-175,325,350,140,frame?'#dff1ff':'#f6faff',frame?blue:'#aac5e4',16,frame?6:2.5);
   const sticks=list(10,i=>seg(x-128+i*4,360,x-128+i*4,430,'#c47a34',3))+box(x-133,387,46,14,'#ef7a6d','none',3)
    +list(8,i=>loneStick(x-55+i*27,395,70));
   h+=g(sticks,focus==='div'||focus==='q'&&j?.3:1)
  }
  return h
 }
 function verify(n,t){
  const {yes:Y,prog:P,s}=cues(n,t);
  if(n===20&&Y('商乘除数'))return nameParts(t);
  const {num,div}=plans.get(n)||{num:36,div:2};
  const q=num/div,a=Math.floor(q/10),b=q%10,c=Math.floor(b*div/10);
  const checked=n===20?Y('和题目'):Y('正好'),done=Y('算对了');
  if(n===19||n===20&&!Y('列竖式'))return checkIntro(n,t,num,div,'每个社区','每个社区 18 人','有 2 个社区');
  let out=(checked?matchTotals(324,40,103,452,375,147):'')+text(324,40,num,65,blue)
   +text(450,40,'÷'+div+'＝',64,navy)+text(576,40,q,65,green);
  if(n!==60&&!Y('列竖式')){
   out+=line(132,'上面的计算正确吗？请验算一下。',40,red);
   if(Y('每份'))out+=line(225,'每份 '+q+' 根'+(Y('有')?'，有 '+div+' 份':''),42,navy);
   if(Y('就是'))out+=line(313,div+' 个 '+q+' 合起来',42,blue);
   if(Y('用乘法'))out+=line(421,q+'×'+div+'＝？',56,green);
   return out
  }
  const i=s.indexOf('。',s.indexOf('列竖式'))+1;
  const unit=t>=D[n].times[i],ten=t>=D[n].times[s.indexOf('乘',i)-1];
  const write=Y('写'),carry=Y('进'),sum=Y('加'),result=t>=D[n].times[s.lastIndexOf('得',n===20?s.indexOf('等于三十六'):s.length)+1];
  const x=411,y=494;
  if(checked)out+=mark(452,375,133);
  else if(result)out+=mark(x,375);
  else if(sum)out+=lit1(x,272,42,46);
  else if(ten||unit&&!write)out+=ten?(t>=D[n].times[s.indexOf('乘',i)+1]?mark(y,226,60):mark(x,146,60)):
    t>=D[n].times[i+1]?mark(y,146,60):mark(y,226,60);
  else if(carry)out+=lit1(x,272,42,46);
  else if(write)out+=mark(y,375);
  out+=text(x,146,a,58,green)+text(y,146,b,58,green)+text(325,226,'×',53,navy)
   +text(y,226,div,58,red)+seg(285,307,550,307,navy,5);
  if(write)out+=text(y,375,num%10,60,blue);
  if(carry&&!result)out+=text(x,272,c,35,red);
  if(result)out+=text(x,375,Math.floor(num/10),60,blue);
  if(done)out+=line(466,'算对了！',50,green);
  else if(ten&&!checked)out+=line(466,a+'×'+div+(sum?'＋'+c:'')+(result?'＝'+Math.floor(num/10):''),40,navy);
  else if(unit&&!checked)out+=line(466,b+'×'+div+(write?'＝'+b*div:''),40,navy);
  return out
 }
 // 一捆里的十根与散棒逐根对应。闪动只改变棒的明暗，黄底留给竖式。
 function ten(x,y,fold=1){
  const dx=mix(40,6.4,fold);
  return list(10,i=>{
   const cx=x+(i-4.5)*dx,cy=y+(i%3-1)*12*(1-fold);
   return seg(cx,cy-63,cx,cy+63,'#b7722d',mix(8,4.6,fold))
  })+g(box(x-36,y-11,72,22,'#e97660','#bd4938',6,2),clamp((fold-.85)/.15))
 }
 function count36(t){
  const {yes:Y,time:T,prog:P}=cues(78,t);
  const three=Y('三捆'),point=Y('十位上的三');
  // 第 5 句末尾的屋顶、问号和两个数保持原位。
  const right=pathD('M542 257Q567 225 566 171H768','none',navy,6)
   +box(620,82,92,71,'#eff9f5',green,12)+text(666,117,'？',49,green)
   +(point?lit1(649,218,40,66):'')+text(666,218,'36',56,blue)+text(506,218,2,56,red);
  let left='';
  if(!three){
   left=ten(241,212,P('捆成','捆，'));
   if(Y('一捆就是'))left+=line(362,'1 捆 ＝ 10 根 ＝ 1 个十',36,navy,241,456)
  }else{
   const dt=t-T('三捆');
   for(let i=0;i<3;i++){
    const x=i===0?mix(241,106,smooth(dt/.37)):241+(i-1)*135,age=dt-i*.38;
    if(age<0)continue;
    const b=ten(x,212)+text(x,91,10*(i+1),43,blue);
    left+=point?pulse(b):g(b,i?smooth(age/.18):1)
   }
   if(Y('三个十'))left+=line(362,'3 捆 ＝ 3 个十 ＝ 30 根',36,navy,241,456)
  }
  return left+right
 }
 // 不重算。完整竖式上逐项辨认两次减法，按句内时间还原余捆的形态。
 function reviewColumn(n,t){
  const {yes:Y,prog:P}=cues(n,t);
  const p={...plans.get(77),n,review:true,spots:[],labels:[],dim:1,fold:0};
  const point=(spots,labels=[],rods='')=>{
   p.spots=spots;p.labels=labels;p.pair={rods};p.dim=.32
  };
  let equation='',legend='';
  if(n===16){
   if(Y('横线下面')){
    point(['rt'],[],'ten');p.extra='还剩1捆';p.fold=P('横线下面','就是还剩');
    equation='3－2＝1'
   }else if(Y('三减二')){
    point([]);equation='3－2'
   }else if(Y('二，是分掉')){
    point(['pt'],[2],'bundles')
   }else if(Y('上面的三')){
    point(['tens'],[1],'three');p.fold=1
   }else if(Y('先看第一条')){
    point(['first'])
   }else if(Y('两条横线')){
    const f=P('两条横线','先看第一条');
    point([f<.5?'first':'second']);
    p.flashStrength=Math.sin(Math.PI*(2*f%1))
   }
  }else if(n===17){
   if(Y('相减')){
    point(['ru'],[5]);equation='16－16＝0'
   }else if(Y('下面的十六')){
    point(['pu'],[4],'singles')
   }else if(Y('上面的十六')){
    point(['all'],[],'singles');p.extra='要分的16根'
   }else if(Y('再看第二条')){
    point(['second'])
   }else if(Y('合起来')){
    point(['all'],Y('还剩十六根')?[3]:[],'singles')
   }else if(Y('落下来')){
    point(['fallen'],[],'six')
   }else{
    point(['rt'],[],'ten');p.fold=1-P('拆成','，和');
    p.extra=Y('拆成')?'1捆＝10根':'还剩1捆'
   }
  }else{
   const labels=['要分的','分掉的','还剩的'],colors=['#ffe58a','#cce7ff','#c5f3db'];
   const role=Y('横线下面')?2:Y('相减')?-1:Y('下面一行')?1:Y('上面一行')?0:-1;
   if(role===0){point(['tens','all'],[1],'whole');p.extra='要分的16根'}
   if(role===1)point(['pt','pu'],[2,4],'whole');
   if(role===2){point(['rt','ru'],[5],'ten');p.extra='还剩1捆';p.fold=1}
   if(role<0&&Y('相减'))point(['first','second']);
   p.fill=colors[role];
   p.roleStart=cues(n,t).time(role===0?'上面一行':'相减');
   for(let i=0;i<3;i++){
    if(!Y(['上面一行','下面一行','横线下面'][i]))continue;
    const x=94+i*160;
    legend+=g(box(x-71,12,142,51,i===0?'#fff1c2':colors[i],'none',12)+text(x,37,labels[i],34,navy),i===role?1:.38)
   }
  }
  return seg(507,14,507,476,'#c9dcef',2)
   +'<g data-side="rods">'+rodsFor(p,t)+legend+'</g>'
   +'<g data-side="column">'+column(p,t,false)+'</g>'
   +(equation?line(456,equation,42,blue,704,370):'')
 }
 // 两道竖式共用同一组数位。四步用蓝色指示，黄底只跟随当前读到的一个数或一步。
 function fourSteps(n,t){
  const {yes:Y,prog:P}=cues(n,t);
  const review=n===77,chant=review&&Y('跟我念'),back=review&&Y('再从分开始')&&!chant;
  const steps=['分','乘','减','落'];
  let step=-1,hot='';
  if(n===69||chant){
   step=steps.filter(w=>Y('~'+w)).length-1;
  }else if(review){
   step=back?0:steps.filter(w=>Y(w+'，')).length-1;
   if(!back)hot=['qt','pt','rt',Y('，再从')?'upper':'ones'][step];
  }else if(n===70){
   step=0;hot=Y('二写在')?'qt':Y('五分成')?'tens':''
  }else if(n===71){
   step=1;hot=Y('写在五')?'pt':Y('二等于四')?'outside':Y('二乘二')?'qt':''
  }else if(n===72){
   step=2;hot=Y('二小')?'outside':Y('一比二')||Y('一，这是')?'rt':Y('四等于')?'pt':Y('五减四')?'tens':''
  }else if(n===73){
   step=3;hot=Y('和剩下的')?'upper':Y('个位')?'ones':''
  }else if(n===74){
   if(Y('五十二除以二'))hot='equation';
   else if(Y('减。')){
    step=2;hot=Y('最后写上零')?'zero':Y('十二等于零')?'lower':'upper'
   }else if(Y('乘。')){
    step=1;hot=Y('写在下面')?'lower':Y('二等于十二')?'outside':'qu'
   }else{
    step=0;hot=Y('六写在')?'qu':'upper'
   }
  }
  const beat=divisorBeat(n,t);
  if(beat)hot='outside';
  const x=410,u=490,outer=314,ys=[85,161,229,304,372,448];
  const tens=review?3:5,ones=review?6:2;
  const written=(i,word)=>n>i||n===i&&Y(word);
  const qt=written(70,'二写在'),pt=written(71,'写在五'),rt=written(72,'一，这是');
  const qu=written(74,'六写在'),pu=written(74,'写在下面'),zero=written(74,'最后写上零');
  // 小结先展示完整的 36÷2。重看十位时淡化后半段，读到“减”先只留下余数 1。
  const tensReview=review&&Y('分，')&&!Y('再从分开始');
  const fall=review?(Y('减，')?P('落下来','，再从'):1):n===73?P('落下来','，和剩下的'):+(n===74);
  const moving=fall>0&&fall<1;
  if(moving)hot='fall';
  const answer=review||n===74&&Y('二十六');
  const equation=review?'36÷2＝18':answer?'52÷2＝26':'52÷2';
  let out=(hot==='equation'?lit1(450,-24,answer?308:184,62):'')+text(450,-24,equation,49,hot==='equation'?green:navy);
  for(let j=0;j<4;j++){
   const on=j===step,y=59+j*113,say=on&&(n===69||chant);
   out+=g(box(113,y-45,100,90,say?'#ffe58a':on?blue:'#edf4fd',say?sun:on?blue:'#aac6eb',19,3)
    +text(163,y,steps[j],on?62:55,on&&!say?'white':navy,700),on||step<0?1:.46)
  }
  if(back)out+=pathD('M102 398H74Q49 398 49 373V84Q49 59 74 59H99M83 43L100 59 83 75','none',blue,7);
  if(chant)out+=text(163,-24,'跟我念',36,blue);
  out+=text(x,28,'十',29,blue)+text(u,28,'个',29,blue)+seg(450,49,450,478,'#c5d8ec',2,'5 8')
   +pathD('M343 196Q370 172 368 123H534','none',navy,5);
  function digit(key,cx,row,v,color=navy){
   const cy=ys[row];
   out+=zoomAt(cx,cy,(hot===key?lit1(cx,cy,59,64):'')+text(cx,cy,v,58,color),key==='outside'?beat:null)
  }
  function note(row,s,c=navy){
   const active=hot==='zero'?5:hot==='lower'?4:['rt','upper','qu'].includes(hot)||n===74&&hot==='outside'?3:hot==='pt'?2:1;
   out+=g(text(690,ys[row],s,38,c),row===active||chant||hot==='equation'?1:.48)
  }
  if(qt)digit('qt',x,0,review?1:2,green);
  if(qu){
   if(tensReview)out+=g(text(u,ys[0],8,58,green),.22);
   else digit('qu',u,0,review?8:6,green)
  }
  digit('outside',outer,1,2,red);digit('tens',x,1,tens,blue);digit('ones',u,1,ones,blue);
  note(1,'要分的',blue);
  if(pt){
   digit('pt',x,2,review?2:4);note(2,'分掉的')
  }
  if(written(72,'减。'))out+=seg(368,265,534,265,navy,4);
  if(rt){
   if(hot==='upper')out+=lit1(450,ys[3],140,64);
   digit('rt',x,3,1);
   if(fall===1)digit('fallen',u,3,ones,blue);
   else if(moving){
    out+=dropAround(u,ys[1],ys[3],534,fall,64,ones)
   }
   const remaining=fall!==1;
   note(3,remaining?'还剩的':'要分的',remaining?green:blue)
  }
  if(tensReview)out+='<g opacity=".22">';
  if(pu){
   if(hot==='lower')out+=lit1(450,ys[4],140,64);
   digit('lowTen',x,4,1);digit('lowOne',u,4,ones);note(4,'分掉的')
  }
  if(written(74,'减。'))out+=seg(368,408,534,408,navy,4);
  if(zero){digit('zero',u,5,0,green);note(5,n===74?'全分完了':'分完了',green)}
  if(tensReview)out+='</g>';
  return out
 }
 // 利用“验算。”后的原有静音，只补到约一秒。字幕、口型和换屏共用原声时间。
 const last=cues(22,0),from=last.time('。看完啦'),to=last.time('看完啦');
 const holdAt=round((from+to)/2),extra=round(Math.max(0,1-(to-from)));
 plans.set(22,{duration:round(D[22].d+extra),pauses:extra?
  [{audio:holdAt,start:holdAt,end:round(holdAt+extra),shift:extra}]:[]});
 function summary(t){
  const {yes:Y}=cues(22,audioPosition(22,t));
  if(Y('看完啦'))return title('看完啦！',222,76,green)
   +(Y('第十六页')?line(335,'第 16 页　做一做　1　2　3',40,blue):'');
  const check=Y('记得验算');
  return checkTitle()+(check?matchTotals(305,132,103,591,295,104,169):'')+text(305,132,36,65,navy)+text(505,132,'÷ 2 ＝ 18',64,navy)
   +(check?text(388,295,'18 × 2 ＝',63,green)+text(591,295,36,65,green):'')
 }
 function draw(n,t){
  if(n===5)return house(t);
  if(n===78)return count36(t);
  if(n===22)return summary(t);
  if(n>=12&&n<=15)return compare(n,t);
  if(n>=16&&n<=18)return reviewColumn(n,t);
  if((n>=69&&n<=74)||n===77)return fourSteps(n,t);
  if(n===19||n===20||n===60||plans.get(n)?.k===8)return checkTitle()+verify(n,t);
  if(n>=52&&n<=55){
   const p={n,num:36,div:2,k:4,tens:3,ones:6,left:1,used:2,units:16,flash:true};
   return rodsFor(p,t)+column({...p,k:8,flash:n===54||n===55&&t>=cues(n,t).time('第一条')},t,false)
  }
  const p=plans.get(n),look=active(p,t);
  if(p.paired&&!(t>=p.minus)){
   const scene={...p,pair:pairAt(p,t)};
   return seg(507,14,507,476,'#c9dcef',2)
    +'<g data-side="rods">'+rodsFor(scene,t)+'</g>'
    +'<g data-side="column">'+column(scene,t,false)+'</g>'
  }
  if(n===29&&t>=aligned[n][D[n].s.indexOf('后两题')])return manyDiv([[78,2],[96,4]],0,1.24);
  const flash=p.left&&((p.k===3||p.k===1)&&t>=p.diff||p.open&&t<p.open[0]);
  const left=rodsFor({...p,flash:flash&&!p.book,blink:flash&&p.book},t);
  const trees=(n===49||n===51)&&t>=aligned[n][D[n].s.lastIndexOf('棵')];
  const perRow=p.num/p.div;
  const orchard=trees?list(96,i=>put(27+(i%perRow)*453/(perRow-1),55+Math.floor(i/perRow)*49,sapling,.78))
    +text(254,370,'每行'+perRow+'棵',33,green):'';
  return seg(507,14,507,476,'#c9dcef',2)
   +(trees?'<g data-side="example">'+(orchard||left)+'</g>':'<g data-side="rods" opacity="'+(look||flash?1:.35)+'">'+left+'</g>')
   +'<g data-side="column" opacity="'+(look&&!flash ? .35 : 1)+'">'+column({...p,flash},t,look)+'</g>'
 }
 return {draw,plans,active,has:n=>plans.has(n)||n>=69&&n<=74||[12,13,14,15,16,17,18,19,20,52,53,54,55,60,77,78].includes(n),pauses:n=>plans.get(n)?.pauses||[]}
})();
const filmLength=n=>divisionFilm.plans.get(n)?.duration??D[n].d;
function audioPosition(n,t){
 let shift=0;
 for(const p of divisionFilm.pauses(n)){
  if(t<p.start)break;
  if(t<p.end)return p.audio;
  shift=p.shift
 }
 return t-shift
}
