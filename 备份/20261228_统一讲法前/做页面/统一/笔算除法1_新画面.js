// 本页独用。所有动作都从句号和播放时间重建，拖到任意一帧无需重放前面的句子。
const divisionFilm=(()=>{
 const plans=new Map(), exercises=[
  [24,68,2],[27,42,3],[30,78,2],[32,96,4],[35,84,6],[38,75,3],
  [41,95,5],[44,76,4],[48,96,4],[50,96,6]
 ];
 const endOf=(a)=>a.length?a[a.length-1].shift:0;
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
  const at=w=>round(times[pos(w)]+endOf(pauses));
  // 停在标点的静音中间。start/end 是画面时间，audio 是音频位置，shift 是累计延长量。
  function wait(w,until){
   const i=pos(w),a=times[i-1],b=times[i];
   if(!/[。，？！]/.test(s[i-1])||b-a<.085)throw Error(D[n].id+' 停顿太短 '+w);
   const audio=round((a+b)/2),start=round(audio+endOf(pauses)),end=round(until);
   if(start<end)pauses.push({audio,start,end,shift:round(end-audio)});
   return start
  }
  const p={n,num,div,k,tens,ones,left,used,units,focus,pauses,main,book};
  // focus 中的区间左闭右开。最后一根到位后留一秒，期间另一边始终不动。
  function move(key,start,duration,before){
   const stop=round(start+duration),end=round(stop+1);
   // 先退去黄底、切换明暗，再起棒，避免相邻帧看起来两边同时变。
   p[key]=[start,stop];wait(before,end);focus.push([Math.max(0,round(start-.16)),end])
  }
  const share=book&&n>=48?'每行':'每份';
  if(n===69)focus.push([0,d+1]);
  if(n===26)p.blank=at('为什么');
  if(first){
   const start=main||n===62?'三捆分':n===70?'先分':s.lastIndexOf('捆',pos(share))-1;
   move('bundles',Math.max(1.15,at(start)),used*.86,share);
   if(!main)focus[0][0]=0;
   p.q=at('十位'+(book?'':'上')+'写');
   if(n===6)p.look=at('十位');
  }
  if(k===4||second&&(main||book)){
   const start=left?at('拆'):0;
   if(left){
    const w=book?'落下':main?'再把':'加上';
    move('open',start,.84+.18*(left-1),w);
    if(start>0)focus[0][0]=0
   }
   p.drop=at(book?'落下':main?'六落':'加');
   p.merged=at(book?(left?'合成':'，'):'合起来');
   if(p.merged<=p.drop)throw Error('落数时间 '+n);
  }
  if(second){
   let start;
   if(!main&&!book)start=0;
   else if(main)start=at('十六根分');
   else start=left?at(pos(share)-1):p.merged+.48;
   move('singles',round(start),Math.max(2.8,units*.235),share);
   p.q=at(main?'把八':book?'个位写':'个位上写');
  }
  if(k===2||k===6||book&&(first||second)){
   const mul=pos('乘');
   p.mul=at(n===7?'屋顶':mul-1);p.factor=at(n===7?'屋外':mul+1);
   p.equals=at('等于');
   p.product=at(n===7?'把二':n===10?'写在下面':'分掉');
   if(!book){
    p.top=at(n===7?'屋顶':n===10?'看屋顶':share);
    p.outside=at(n===7?'乘屋外':n===10?'再看屋外':'有两份');
    if(!main)focus.push([0,p.mul]);
    else focus.push([0,p.top]);
    // 复习下一句开头直接念减法，提前用本句句尾看一秒剩余的小棒。
    if(!main)focus.push([round(d-.68),round(d+1.2)])
   }else{
    const diff=first?(n===27?'方框':left?'还剩':'正好'):s.includes('没剩')?'没剩':'正好';
    const i=pos(diff),start=round(round((times[i-1]+times[i])/2)+endOf(pauses));
    wait(diff,start+1);
    p.diff=at(diff);focus.push([start,p.diff]);
    if(second)p.answer=at(s.indexOf('。',i)+1);
    if(n===25||n===28||n===33)p.answer=at('~得')
   }
  }
  if(k===3||k===7){
   p.minus=n===76?0:at(pos('减')-(k===3?1:2));
   if(main)focus.push([0,p.minus]);
   p.subtrahend=n===76?0:at(pos('减')+1);
   p.diff=at(k===3?(main?'等于':'剩一'):n===76?'全分完':'等于零');
   if(k===7)p.answer=at(n===68?'就是十八':'等于'+(n===76?'二十六':'十八'))
  }
  if(k===8){
   focus.push([0,1.05]);
   p.unitMul=at(['四乘六','五乘三','九乘五','九乘四'][(n-37)/3]);
   p.unitEquals=at('得');p.write=at('写');p.carry=at('进');
   p.tenMul=at(s.indexOf('乘',pos('进'))-1);p.sum=at('加');p.result=at('~得');
   p.check=at(s.includes('正好')?'正好':'积是')
  }
  p.duration=round(d+endOf(pauses));
  plans.set(n,p);
 }
 plan(5,36,2,-1);
 [1,2,3,5,6,7].forEach((k,i)=>plan(i+6,36,2,k));
 for(let i=0;i<16;i++)plan(61+i,i<8?36:52,2,i%8);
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
  if(b>0)out+=text(mix(282,506,b),mix(212,218,b)-55*Math.sin(Math.PI*b),'2',56,red);
  if(t>=at('写在屋顶'))out+=box(620,82,92,71,'#eff9f5',green,12)+text(666,117,'？',49,green);
  return out
 }
 // 棒区宽 500。上排保留待分的数，两排分框最多各三份。数量单独占一行。
 function rodsFor(p,t){
  const {n,k,div,tens,ones,left,used,units}=p;
  const b=p.b??phase(p.bundles,t,k>1)*used,u=p.u??phase(p.open,t,k>4),r=p.r??phase(p.singles,t,k>5)*units;
  const combined=u===1&&(left>0||k>=5),count=Math.floor(b+1e-8),given=Math.floor(r+1e-8);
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
  let out='',moving='';
  const startOnly=b===0&&!r&&!u;
  if(startOnly&&n===70&&t>=aligned[n][D[n].s.indexOf('五在')]){
   out+=t<aligned[n][D[n].s.indexOf('二在')]?mark(184,sy,194):mark(422,sy,50)
  }
  if(startOnly)out+=text(250,23,p.num+'＝'+tens+'捆 '+ones+'根',32,blue);
  if(p.flash)out+=pulse(mark((srcX(used)+srcX(tens-1))/2,sy,left*38+5));
  for(let j=0;j<div;j++){
   const x=cx(j),y=cy(j),a=Math.floor((count+div-1-j)/div),c=Math.floor((given+div-1-j)/div);
   out+=box(x-w/2+5,y-41,w-10,110,'#f3f8ff','#a5c6e9',14,2.4);
   const qty=a||c?(a?a+'捆':'')+(c?c+'根':''):'第'+(j+1)+(n>=48&&n<=51?'行':'份');
   out+=text(x,y+44,qty,31,a?green:navy)
  }
  if(!combined&&!startOnly){
   const remain=tens-count;
   if(remain)out+=text(Math.min(295,(srcX(count)+srcX(tens-1))/2),23,(u?'拆开':count===used?'剩':'')+remain+'捆',31,navy);
   out+=text(422,23,(ones-(p.reverse?Math.min(6,given):0))+'根',31,blue)
  }else if(combined){
   out+=text(254,23,given===units?'分完了':(given?'剩':'')+(units-given)+'根',31,navy)
  }
  for(let i=0;i<tens;i++){
   if(i>=used){
    if(!u)out+=bundle(srcX(i),sy);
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
   }else out+=bundle(x,y)
  }
  for(let i=0;i<units;i++){
   const unpacked=i<left*10;
   if(unpacked&&!u)continue;
   const from=unpacked?srcX(used+Math.floor(i/10))+(i%10-4.5)*2.9:looseX(i-left*10);
   const order=p.reverse?(unpacked?i+ones:i-left*10):i;
   const j=order%div,f=smooth(r-order),dest=start(j)+bw*q+5+(Math.floor(order/div)+.5)*dx;
   const y=mix(sy,cy(j),f),flying=f>0&&f<1;
   const x=route(mix(from,ux(i),smooth(u)),dest,j,y,f);
   const token=lineOne(x,y,flying?red:unpacked?stickColor:blue,flying?7:unpacked?mix(2.1,5,smooth(u)):5);
   if(flying)moving+=token;else out+=token
  }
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
   const thisPart=book?(step<=3?1:5):step;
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
  const coords={outside:[outer,1],tens:[tensCol,1],ones:[onesCol,1],qt:[tensCol,0],qu:[onesCol,0],
   pt:[tensCol,2],rt:[tensCol,3],ru:[onesCol,5],all:[left?658:onesCol,3,left?112:48],pu:[left?658:onesCol,4,left?112:48]};
  const digit=(x,row,v,c=navy)=>text(x,ys[row],v,48,c);
  const name=(row,s,c=navy)=>text(808,ys[row],s,32,c);
  const rule=row=>seg(595,ys[row]+34,718,ys[row]+34,navy,3.5);
  body+=digit(outer,1,div,red)+digit(tensCol,1,tens,blue)+digit(onesCol,1,ones,blue);
  if(!main||n>=7)body+=name(1,'要分的',blue);
  if(qt)body+=digit(tensCol,0,q,green);
  if(pt)body+=digit(tensCol,2,used)+rule(2)+name(2,'分掉'+used+'捆');
  if(n===26||n===27){
   if(n===26)body+=rule(2)+rule(4)+[[0,0],[1,0],[0,2],[1,3],[0,4],[1,4],[1,5]].map(([x,j])=>box((x?onesCol:tensCol)-22,ys[j]-24,44,48,'none',blue,5,2)).join('');
   body+=box(tensCol-23,ys[3]-25,46,50,'none',blue,5,2)
  }
  if(rt){
   if(left)body+=digit(tensCol,3,left);
   body+=name(3,merged?'还剩'+units+'根':left?'还剩'+left+'捆':'整捆分完',green)
  }
  if(drop>0)body+=text(onesCol,mix(ys[1],ys[3],drop),ones,48,blue);
  if(qu)body+=digit(onesCol,0,z,green);
  if(pu)body+=(left?digit(tensCol,4,left):'')+digit(onesCol,4,ones)+rule(4)+name(4,'分掉'+units+'根');
  if(ru)body+=digit(onesCol,5,0,green)+name(5,'分完了',green);
  const unit=k>=4;
  if(t>=p.answer)eq=num+'÷'+div+'＝'+num/div;
  else if(t>=p.diff){
   hot=unit?['ru']:left?['rt']:[];
   eq=unit?units+'－'+units+'＝0':tens+'－'+used+'＝'+left
  }else if(t>=p.minus){
   hot=[t>=p.subtrahend?(unit?'pu':'pt'):(unit?'all':'tens')];
   const top=unit?units:tens;
   eq=String(top)+(t>=p.subtrahend?'－'+(unit?units:used):'')
  }else if(t>=p.look&&t<p.q)hot=['tens'];
  else if(t>=p.mul){
   const prod=unit?units:used;
   eq=t>=p.equals?(unit?z:q)+'×'+div+'＝'+prod:'';
   hot=t>=p.product?[unit?'pu':'pt']:t>=p.equals?[]:t>=p.factor?['outside']:[unit?'qu':'qt']
  }else if(t>=p.outside)hot=['outside'];
  else if(t>=p.top)hot=[unit?'qu':'qt'];
  else if(t>=p.q)hot=[unit?'qu':'qt'];
  else if(t>=p.drop){
   hot=merged?['all']:drop<1?['ones']:[];
   if(merged&&left)eq=left*10+'＋'+ones+'＝'+units
  }
  if(k===8||k===9)eq=num+'÷'+div+'＝'+num/div;
  if(t>=p.blank)hot=['rt'];
  if(k===9)hot=['rt'];
  if(n===55&&!p.flash)hot=['qt'];
  if(p.flash)hot=['rt'];
  const marks=dim&&!p.flash?'':hot.map(key=>{const [x,row,w]=coords[key];return pulse(mark(x,ys[row],w))}).join('');
  return '<g transform="translate(50 0) scale(.93 .89)">'+marks+body+'</g>'+(eq?line(458,eq,40,blue,704,370):'')
 }
 // 验算先看已分好的各份。换到乘法竖式后，右边的除法和行名保留作对照。
 function verify(p,t){
  const {num,div,unitMul,write,carry,tenMul,sum,result,check}=p;
  const q=num/div,a=Math.floor(q/10),b=q%10,c=Math.floor(b*div/10);
  let out=text(247,33,'验算',32,blue);
  const x=t>=tenMul?241:307;
  if(t>=check)out+=mark(274,300,116);
  else if(t>=result)out+=mark(241,300);
  else if(t>=sum)out+=mark(247,210,32);
  else if(t>=tenMul||t<write&&t>=unitMul)out+=mark(x,102)+mark(307,170);
  else if(t>=carry)out+=mark(247,210,32);
  else if(t>=write)out+=mark(307,300);
  out+=text(241,102,a,50,green)+text(307,102,b,50,green)+text(174,170,'×',47,navy)+text(307,170,div,50,red)+seg(144,246,344,246);
  if(t>=write)out+=text(307,300,num%10,50,blue);
  if(t>=carry&&t<result)out+=text(247,210,c,26,red);
  if(t>=result)out+=text(241,300,Math.floor(num/10),50,blue);
  const eq=t>=check?q+'×'+div+'＝'+num:t>=tenMul?a+'×'+div+(t>=sum?'＋'+c:'')+(t>=result?'＝'+Math.floor(num/10):''):t>=unitMul?b+'×'+div+(t>=p.unitEquals?'＝'+b*div:''):'';
  return out+text(255,382,eq,36,green)
 }
 const pulse=h=>'<g class="pulse">'+h+'</g>';
 function compare(n,t){
  const {time:A,yes:Y,prog:P}=cues(n,t);
  const reverse=n!==18;
  let b=0,r=0,u=0,q='',ten=false,flash=false,cross=false,focus=true,note='',math='';
  if(n===12){
   r=6*P('先分','每份三根');b=2*P('再分','每份一捆');
   if(Y('个位上写'))q=3;
   ten=flash=Y('还剩');
   focus=!q||Y('再分')&&!ten
  }else if(n===13||n===14){
   b=2;ten=true;
   flash=n===13&&!Y('拆成');
   u=n===14?1:P('拆成','还得');r=6+10*(n===14?1:P('还得','每份又添'));
   cross=n===14||Y('要擦掉');q=n===14||Y('改成')?8:3;
   focus=n===13&&!Y('三加五');
   if(!focus)math='3＋5＝8';
   if(n===14)note='分了两次，还要改数，不方便'
  }else if(n===18){
   b=2*P('先分','剩的');flash=Y('剩的')&&!Y('拆开');
   u=P('拆开','和六');r=16*P('和六','一次就');
   ten=Y('剩的');if(Y('个位直接'))q=8;
   focus=!q;
   if(Y('所以'))note='笔算除法，从十位算起'
  }
  const p={...plans.get(6),reverse,b,r,u,flash};
  const rods=rodsFor(p,t);
  let col=pathD('M558 205Q581 181 580 135H804','none',navy,5)
    +text(646,30,'十',29,blue)+text(752,30,'个',29,blue)
    +text(515,181,2,56,red)+text(646,181,3,56,navy)+text(752,181,6,56,navy);
  if(ten)col+=text(646,88,1,56,green);
  if(q&&(!cross||q===3))col+=text(752,88,q,56,green);
  if(cross){
   const x=q===8?833:752;
   if(q===8)col+=text(x,88,3,50,navy)+text(752,88,8,56,green);
   col+=seg(x-24,112,x+24,64,red,6)
  }
  if(math)col+=text(679,288,math,44,blue);
  if(flash)col+=pulse(mark(646,317))+text(646,244,2,48)+seg(604,276,792,276)+text(646,317,1,48,red);
  return g(rods,focus||flash?1:.4)+g(col,focus&&!flash?.4:1)+(note?line(453,note,39,red):'')
 }
 function draw(n,t){
  if(n===5)return house(t);
  if([17,12,13,14,18].includes(n))return compare(n,t);
  if(n>=52&&n<=55){
   const p={...plans.get(8),k:4,flash:true};
   return rodsFor(p,t)+column({...p,k:8,flash:n===54||n===55&&t>=cues(n,t).time('第一条')},t,n===52||n===53)
  }
  const p=plans.get(n),look=active(p,t),checking=p.k===8&&!look;
  if(n===29&&t>=aligned[n][D[n].s.indexOf('后两题')])return manyDiv([[78,2],[96,4]],0,1.24);
  const flash=p.left&&((p.k===3||p.k===1)&&t>=p.diff||p.open&&t<p.open[0]);
  const left=checking?verify(p,t):rodsFor({...p,flash},t);
  const trees=(n===49||n===51)&&t>=aligned[n][D[n].s.lastIndexOf('棵')]+endOf(p.pauses);
  const perRow=p.num/p.div;
  const orchard=trees?list(96,i=>put(27+(i%perRow)*453/(perRow-1),55+Math.floor(i/perRow)*49,sapling,.78))
    +text(254,370,'每行'+perRow+'棵',33,green):'';
  return seg(507,14,507,476,'#c9dcef',2)
   +(checking||trees?'<g data-side="example">'+(orchard||left)+'</g>':'<g data-side="rods" opacity="'+(look||flash?1:.35)+'">'+left+'</g>')
   +'<g data-side="column" opacity="'+(look&&!flash ? .35 : 1)+'">'+column({...p,flash},t,look)+'</g>'
 }
 return {draw,plans,active,has:n=>plans.has(n)||[17,12,13,14,18,52,53,54,55].includes(n),pauses:n=>plans.get(n)?.pauses||[]}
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
