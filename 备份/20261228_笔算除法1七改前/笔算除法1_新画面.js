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
  const main=n<=11,book=n>=24&&n<=51,first=k===1,second=k===5,recap=n===77;
  const {s,d}=D[n],times=aligned[n],pauses=[],focus=[];
  const pos=w=>{
   const i=typeof w==='number'?w:w.startsWith('~')?s.lastIndexOf(w.slice(1)):s.indexOf(w);
   if(i<0||i>=s.length)throw Error(D[n].id+' 缺提示词 '+w);
   return i
  };
  const at=w=>round(times[pos(w)]+endOf(pauses));
  // 锚点取自本句音频。只在标点内短暂停音，余下的时间由小棒加快补足。
  const p={n,num,div,k,tens,ones,left,used,units,focus,pauses,main,book,combinedSteps:book||recap};
  function move(key,start,duration,before){
   const i=pos(before),a=times[i-1],b=times[i],gap=b-a;
   const extra=round(Math.max(0,Math.min(.78-gap,start+duration+1-at(before))));
   if(extra>0&&gap>.12&&/[。，]/.test(s[i-1])){
    const audio=round((a+b)/2),begin=round(audio+endOf(pauses));
    if(begin>start)pauses.push({audio,start:begin,end:round(begin+extra),shift:round(endOf(pauses)+extra)});
   }
   const until=at(before),stop=round(Math.min(start+duration,until-1));
   if(stop<=start)throw Error('没有足够时间分棒 '+n);
   p[key]=[start,stop];
   focus.push([Math.max(0,start-.12),round(stop+1)])
  }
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
    p.bundles=[Math.max(.15,at(pos('捆分')-1)),round(p.q-1)];
   }else{
    p.drop=at('落下');
    p.merged=left?at('合起来'):at('，分两份');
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
    p.look=at('就是');
    p.bundles=[at('三捆分'),at('每份')+.24];
    p.leftover=at('还多');p.q=at('写一');
    if(!(p.bundles[1]<p.leftover&&p.leftover<p.q))throw Error('分捆顺序');
   }else if(n===9){
    // “根”字读完后才解开，利用逗号处的静音，等小棒排好再落 6。
    p.open=[at('，和')+.02,at('落下')-.05];
    p.drop=at('落下');p.merged=at('合起来');
    p.explain=at('这个十六');
    p.singles=[at('十六根分'),at('每份八根')+.32];
    p.empty=at('正好');p.q=at('写八');
    if(![...p.open,p.drop,p.merged,p.explain,...p.singles,p.empty,p.q,d].every((x,i,a)=>!i||x>a[i-1]))
     throw Error('拆分顺序');
   }else productCues();
   p.duration=round(d);
   plans.set(n,p);
   return
  }
  if(n===69)focus.push([0,d+1]);
  if(n===26)p.blank=at('为什么');
  if(recap){
   p.calls=steps.map(w=>at(w+'！'));
   p.chant=pos('分，乘，减，拆');
   p.q=at('写在屋顶');
   p.bundles=[at('三捆'),at('每份一捆')-.25];
   p.open=[at('拆成'),at('十根')+.36];
   p.drop=at('落下来');p.merged=at('合起来');
   focus.push([p.calls[0],p.q],[p.open[0],p.drop]);
  }else if(first&&!book){
   const start=at(pos('捆分')-1);
   move('bundles',Math.max(.44,start),used*.56,'十位上写');
   focus[0][0]=n===70?start:0;
   p.q=at('写');
  }
  if(k===4||second&&main){
   if(left){
    const start=at('拆'),end=Math.min(start+1.18,at('落下')-.85);
    if(end<=start)throw Error('拆捆时间 '+n);
    p.open=[start,end];focus.push([0,at('落下')])
   }
   p.drop=at('落下');
   p.merged=left?at('合起来'):at('分两份');
  }
  if(second&&!book){
   const start=left?at(s.lastIndexOf('。',pos('根分'))+1):at('分两份');
   move('singles',Math.max(.15,start),Math.max(2,units*.19),'个位上写');
   p.q=at('写');
  }
  if(k===2||k===6||recap){
   const roof=pos('屋顶上的'),mul=s.lastIndexOf('乘',pos('等于'));
   p.share=at(s.lastIndexOf('每',roof));
   p.roof=at(roof);p.outside=at('乘屋外的');
   p.mul=at(mul-1);p.factor=at(mul+1);
   p.equals=at(pos('等于')+2);
   p.product=at('写在下面');
   if(s[mul]!=='乘'||![p.share,p.roof,p.outside,p.mul,p.factor,p.equals,p.product]
    .every((x,i,a)=>!i||x>a[i-1]))throw Error('乘法顺序 '+n);
   focus.push([p.share,p.roof]);
  }
  if(k===3||k===7||p.combinedSteps&&(first||second)){
   const m=recap?pos('三减二')+1:pos('减'),eq=s.indexOf('等于',m);
   p.minus=at(recap?m-1:s.lastIndexOf('。',m)+1);
   p.subtrahend=at(m+1);p.diff=at(eq+2);
   if(book&&!(p.explain<p.minus&&p.minus<p.diff))throw Error('减法顺序 '+n);
   if(second||k===7)p.answer=at(n===68?'就是十八':'~等于')
  }
  p.duration=round(d+endOf(pauses));
  plans.set(n,p);
 }
 const steps=['分','乘','减','拆'];
 plan(5,36,2,-1);
 plan(77,36,2,1);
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
 // 一次只指一个数和它所表示的实物。份框、捆、散棒分别控制亮度。
 function pairAt(p,t){
  const pair=(col,rods='',blink=false)=>({col,rods,blink});
  if(p.n===6){
   if(t>=p.q)return pair('qt','bundle');
   if(t>=p.leftover)return pair('','left',true);
   if(t>=p.bundles[0])return pair('','bundles');
   return pair('tens',t>=p.look?'three':'')
  }
  if(p.n===9){
   if(t>=p.q)return pair('qu','eight');
   if(t>=p.empty)return pair('','empty');
   if(t>=p.singles[0])return pair('','singles');
   if(t>=p.explain)return {...pair('all','singles'),label:3};
   if(t>=p.merged)return pair('all','singles');
   if(t>=p.drop)return pair('drop','six');
   if(t>=p.open[0])return pair('rt','ten');
   return pair('rt','left',true)
  }
  const unit=p.k>=5,roof=unit?'qu':'qt';
  if(p.book&&t<p.roof){
   if(t>=p.q)return pair(roof,unit?'eight':'bundle');
   if(!unit)return pair('','bundles');
   if(t>=p.singles[0])return pair('','singles');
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
  const tone=(h,on)=>p.pair&&!on?g(h,.28):h;
  function litStick(h,x,y,width,on){
   if(!p.pair)return h;
   if(!on)return tone(h,false);
   // 练习区用深浅表示对应实物，唯一的黄底留给竖式或乘积。
   if(p.book)return h;
   return (width?lit1(x,y,width,62):'')+h
  }
  let out='',moving='';
  const startOnly=b===0&&!r&&!u;
  if(startOnly)out+=tone(text(250,23,p.num+'＝'+tens+'捆 '+ones+'根',32,blue),p.paired&&p.book);
  if(p.flash)out+=pulse(mark((srcX(used)+srcX(tens-1))/2,sy,left*38+5));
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
   if(n!==9||!done||t>=p.empty)out+=tone(text(254,23,done?'分完了':(given?'剩':'')+(units-given)+'根',31,navy),show==='empty')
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
   const x=route(left?mix(from,ux(i),smooth(u)):from,dest,j,y,f);
   const token=lineOne(x,y,flying?red:unpacked?stickColor:blue,flying?7:unpacked?mix(2.1,5,smooth(u)):5);
   const on=show==='singles'||show==='eight'&&j===0||show===(unpacked?'ten':'six');
   if(flying)moving+=token;else out+=litStick(token,x,y,u>0&&u<1?0:dx-1,on)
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
  const coords={outside:[outer,1],tens:[tensCol,1],ones:[onesCol,1],qt:[tensCol,0],qu:[onesCol,0],
   pt:[tensCol,2],rt:[tensCol,3],ru:[onesCol,5],all:[left?658:onesCol,3,left?112:48],pu:[left?658:onesCol,4,left?112:48]};
  const digit=(x,row,v,c=navy)=>text(x,ys[row],v,48,c);
  // 正在解释的行注和数字一起画在淡化层外，其他行保持淡色。
  let explanation='';
  const name=(row,s,c=navy)=>{
   const label=text(808,ys[row],s,32,c);
   if(row!==p.pair?.label)return label;
   explanation=label;
   return ''
  };
  const rule=row=>seg(595,ys[row]+34,718,ys[row]+34,navy,3.5);
  body+=digit(outer,1,div,red)+digit(tensCol,1,tens,blue)+digit(onesCol,1,ones,blue);
  const falling=p.pair&&drop>0&&drop<1;
  if((!main||n>=7)&&!falling)body+=name(1,'要分的',blue);
  if(qt)body+=digit(tensCol,0,q,green);
  if(pt)body+=digit(tensCol,2,used)+rule(2)+(falling?'':name(2,'分掉'+used+'捆'));
  if(n===26||n===27){
   if(n===26)body+=rule(2)+rule(4)+[[0,0],[1,0],[0,2],[1,3],[0,4],[1,4],[1,5]].map(([x,j])=>box((x?onesCol:tensCol)-22,ys[j]-24,44,48,'none',blue,5,2)).join('');
   body+=box(tensCol-23,ys[3]-25,46,50,'none',blue,5,2)
  }
  if(rt){
   if(left)body+=digit(tensCol,3,left);
   if(!falling&&!((n===9||p.paired&&book)&&drop>0&&!merged))body+=name(3,merged?'还剩'+units+'根':left?'还剩'+left+'捆':'整捆分完',green)
  }
  // 先从个位右侧绕过横线，再向左落回个位。
  let fallingDigit='';
  if(drop>0){
   const x=onesCol+(p.pair?64:45)*(1-smooth((drop-.8)/.2));
   const y=mix(ys[1],ys[3],smooth(drop/.8));
   const six=text(x,y,ones,48,blue);
   if(p.pair?.col==='drop')fallingDigit=g(mark(x,y)+six,smooth(drop/.12));
   else body+=g(six,smooth(drop/.12))
  }
  if(qu)body+=digit(onesCol,0,z,green);
  if(pu)body+=(left?digit(tensCol,4,left):'')+digit(onesCol,4,ones)+rule(4)+name(4,'分掉'+units+'根');
  if(ru)body+=digit(onesCol,5,0,green)+name(5,'分完了',green);
  const unit=k>=4;
  if(p.pair){
   const key=p.pair.col,spot=coords[key];
   // 淡化原板书，再在同一坐标画出正在讲的数字，跨两列的 16 共用一块黄底。
   let bright=fallingDigit,formula='';
   if(spot){
    const [x,row,w]=spot;
    const value={tens,qt:q,qu:z,outside:div,rt:left,pt:used,all:ones,pu:ones}[key];
    const color=key==='tens'?blue:key==='outside'?red:key==='qt'||key==='qu'?green:navy;
    bright=mark(x,ys[row],w)+(w&&left?digit(tensCol,row,left)+digit(onesCol,row,ones,key==='all'?blue:navy):digit(x,row,value,color))
   }
   if(t>=p.mul){
    const y=454,prod=unit?units:used,show=key==='result';
    const factors=text(597,y,unit?z:q,42,green)+text(638,y,'×',38,blue)+text(679,y,div,42,red);
    formula=g(factors,t>=p.equals ? .35 : 1);
    if(t>=p.equals)formula+=g(text(724,y,'＝',38,blue),.45)
     +(show?mark(783,y,unit?72:48):'')+g(text(783,y,prod,42,navy),show?1:.32)
   }else if(key==='all'&&left){
    formula=line(454,left*10+'＋'+ones+'＝'+units,40,blue,704,370);
    if(explanation)formula=g(formula,.32)
   }
   return '<g transform="translate(50 0) scale(.93 .89)">'+g(body,.32)+bright+explanation+'</g>'+formula
  }
  let multiplication='';
  if(t>=p.answer)eq=num+'÷'+div+'＝'+num/div;
  else if(n===77&&t>=p.calls[3]){
   if(merged){hot=['all'];eq='10＋6＝16'}
   else if(t>=p.drop)hot=['ones'];
   else if(t<p.open[0])hot=['rt']
  }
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
   multiplication=text(704,458,'<tspan fill="'+green+'">'+(unit?z:q)+'</tspan>'
    +(t>=p.factor?'×<tspan fill="'+red+'">'+div+'</tspan>':'')
    +(t>=p.equals?'＝<tspan fill="'+navy+'">'+prod+'</tspan>':''),40,blue);
   hot=t>=p.product?[unit?'pu':'pt']:t>=p.equals?[]:t>=p.factor?['outside']:[unit?'qu':'qt']
  }else if(t>=p.outside)hot=['outside'];
  else if(t>=p.roof)hot=[unit?'qu':'qt'];
  else if(t>=p.q)hot=[unit?'qu':'qt'];
  else if(t>=p.drop){
   hot=merged?['all']:drop<1?['ones']:[];
   if(merged&&left)eq=left*10+'＋'+ones+'＝'+units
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
  if(p.lit)hot=[p.lit];
  const marks=dim&&!p.flash?'':hot.map(key=>{const [x,row,w]=coords[key];return pulse(mark(x,ys[row],w))}).join('');
  return '<g transform="translate(50 0) scale(.93 .89)">'+marks+body+'</g>'+multiplication+(eq?line(458,eq,40,blue,704,370):'')
 }
 const pulse=h=>'<g class="pulse">'+h+'</g>';
 // 先分个位的反例。十位和个位始终对齐，改写只在原个位右边留一个字位。
 function trialColumn(x,y,one,three,cross,eight,hot){
  const a=x-42,b=x+42;
  let out=text(a,y-67,'十',27,blue)+text(b,y-67,'个',27,blue)
   +pathD('M'+(a-64)+' '+(y+115)+'q24 -20 24 -73h210','none',navy,5)
   +text(a-94,y+84,2,56,red)+text(a,y+84,3,56,blue)+text(b,y+84,6,56,blue);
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
  let out=seg(507,14,507,476,'#c9dcef',2)+trialColumn(703,165,one,three,cross,eight,hot);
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
 function verify(n,t){
  const {yes:Y,prog:P,s}=cues(n,t);
  const {num,div}=plans.get(n)||{num:36,div:2};
  const q=num/div,a=Math.floor(q/10),b=q%10,c=Math.floor(b*div/10);
  const checked=n!==19&&n!==20&&Y('正好'),done=Y('算对了');
  let out=(checked?lit1(324,40,94,78):'')+text(324,40,num,65,blue)
   +text(450,40,'÷'+div+'＝',64,navy)+text(576,40,q,65,green);
  if(n===19||n===20){
   if(n===20||Y('上面'))out+=line(131,'上面的计算正确吗？请验算一下。',46,red);
   if(n===19)return out;
   out+=line(207,'每个社区 18 人，2 个社区一共多少人？',38,navy);
   const f=P('合起来','十八加');
   for(let j=0;j<2;j++){
    const x=450+(j?1:-1)*mix(239,152,f);
    out+=box(x-142,256,284,124,'#eef6ff','#8db7ec',17,3)
     +text(x,291,'社区 '+(j+1),30,navy)+text(x,345,'18 人',45,blue)
   }
   if(Y('用乘法'))out+=text(252,448,'18＋18',48,blue)+text(450,448,'→',46,navy)+text(646,448,'18×2＝？',48,green);
   else if(Y('合起来'))out+=text(450,448,'18＋18',49,blue);
   return out
  }
  if(n!==60&&!Y('列竖式')){
   out+=line(132,'上面的计算正确吗？请验算一下。',40,red);
   if(Y('每份'))out+=line(225,'每份 '+q+' 根'+(Y('有')?'，有 '+div+' 份':''),42,navy);
   if(Y('就是'))out+=line(313,div+' 个 '+q+' 合起来',42,blue);
   if(Y('用乘法'))out+=line(421,q+'×'+div+'＝？',56,green);
   return out
  }
  const i=s.indexOf('。',s.indexOf('列竖式'))+1;
  const unit=t>=D[n].times[i],ten=t>=D[n].times[s.indexOf('乘',i)-1];
  const write=Y('写'),carry=Y('进'),sum=Y('加'),result=t>=D[n].times[s.lastIndexOf('得')+1];
  const x=411,y=494;
  if(checked)out+=lit1(452,375,147,70);
  else if(result)out+=mark(x,375);
  else if(sum)out+=lit1(x,272,42,46);
  else if(ten||unit&&!write)out+=mark(ten?x:y,146,60)+mark(y,226,60);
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
 function count52(p,t){
  const {yes:Y,time:T}=cues(70,t);
  const units=Y('两根'),start=T('五个十');
  const lit=units?'ones':t>=start?'tens':null;
  let rods='';
  for(let i=0;i<5;i++){
   const x=52+i*80,on=t>=start+i*.31;
   rods+=g(ten(x,209),on&&!units?1:.26);
   if(on)rods+=text(x,93,(i+1)*10,37,units?navy:blue)
  }
  rods+=g(list(2,i=>seg(444+i*22,146,444+i*22,272,blue,8)),units?1:.23);
  if(Y('五捆'))rods+=line(351,'5 捆 ＝ 5 个十 ＝ 50 根',38,navy,250,484);
  if(units)rods+=text(250,432,'52 ＝ 5 捆 2 根',38,blue);
  return seg(507,14,507,476,'#c9dcef',2)+rods+column({...p,lit},t,false)
 }
 // 第 22 句收尾，完整竖式居中。
 function reviewColumn(x,y,stage,drop,hot,full=false){
  const a=x-38,b=x+38;
  const digit=(x,row,v,c=navy)=>text(x,y[row],v,56,c);
  const rule=row=>seg(a-37,y[row]+35,b+37,y[row]+35,navy,4);
  const roof=y[0]+36;
  let out=pathD('M'+(a-62)+' '+(roof+66)+'q24 -21 24 -66h152','none',navy,5)
   +digit(a-90,1,2,red)+digit(a,1,3,blue)+digit(b,1,6,blue);
  if(stage>=0)out+=digit(a,0,1,green);
  if(stage>=1)out+=digit(a,2,2)+rule(2);
  if(stage>=2)out+=digit(a,3,1);
  // 先在个位右侧落下，绕过横线再归位，避免两个 6 叠在一起。
  if(drop>0){
   const across=smooth((drop-.78)/.22),down=smooth(drop/.8);
   out+=g(text(b+76*(1-across),mix(y[1],y[3],down),6,56,blue),smooth(drop/.12))
  }
  if(full)out+=digit(b,0,8,green)+digit(a,4,1)+digit(b,4,6)+rule(4)+digit(b,5,0,green);
  const row=[0,2,3,3][hot];
  return (hot>=0?lit1(hot===3?x:a,y[row],hot===3?132:56,62):'')+out
 }
 function recapSteps(t){
  const p=plans.get(77),{calls,chant}=p;
  if(t>=aligned[77][D[77].s.indexOf('跟我念')]){
   const now=steps.filter((_,i)=>t>=aligned[77][chant+i*2]).length-1;
   return title('跟我念',106,47)+steps.map((w,i)=>{
    const x=147+i*202,on=now===i;
    return box(x-83,197,166,164,on?'#ffe58a':'#eff6ff',on?sun:'#bed5ef',24,3)
     +text(x,279,w,on?112:98,on?red:navy)
   }).join('')
  }
  const step=calls.filter(v=>v<=t).length-1,look=active(p,t);
  const blink=t>=p.diff&&t<p.open[0];
  const word=step<0?'36 ÷ 2':steps[step];
  const pop=step<0?1:1+.17*Math.sin(pi*clamp((t-calls[step])/.34));
  return seg(507,14,507,476,'#c9dcef',2)
   +'<g data-side="rods" opacity="'+(look||blink?1:.35)+'">'+rodsFor({...p,blink},t)+'</g>'
   +'<g data-side="column" opacity="'+(look ? .35 : 1)+'">'+column(p,t,look)+'</g>'
   +put(702,354,text(0,0,word,step<0?47:78,red),pop)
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
  const count=steps.filter(w=>Y(w+'，')).length;
  const check=Y('验算'),hot=Y('算完了')?-1:count-1;
  const y=[23,99,168,242,311,385];
  let out=reviewColumn(472,y,3,1,hot,true);
  // “减”连十位的 1，“拆”从右边连整行的 16。线端停在数字外。
  const labels=[[249,y[0],392],[249,y[2],392],[249,y[3]+20,392],[695,y[3],552]];
  for(let i=0;i<count;i++){
   const [x,cy,end]=labels[i],on=hot===i,row=[0,2,3,3][i];
   const c=on?red:navy;
   // 亮起时同一条底色贯穿字、连线和数。
   if(on)out+=seg(x,cy,i===3?532:412,y[row],'#ffe58a',16);
   out+=seg(x+(i===3?-43:43),cy,end,y[row],on?sun:'#92afcd',on?5:4)
    +dot(end,y[row],5,on?sun:'#92afcd')
    +box(x-43,cy-36,86,72,on?'#ffe58a':'#eff6ff',on?sun:'#bed5ef',16,3)
    +text(x,cy,steps[i],54,c)
  }
  if(check)out+=line(473,'18×2＝36，算对了！',48,green);
  return out
 }
 function draw(n,t){
  if(n===5)return house(t);
  if(n===78)return count36(t);
  if(n===70&&t<plans.get(70).bundles[0])return count52(plans.get(70),t);
  if(n===22)return summary(t);
  if(n>=12&&n<=15)return compare(n,t);
  if(n===77)return recapSteps(t);
  if(n===19||n===20||n===60||plans.get(n)?.k===8)return verify(n,t);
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
  const trees=(n===49||n===51)&&t>=aligned[n][D[n].s.lastIndexOf('棵')]+endOf(p.pauses);
  const perRow=p.num/p.div;
  const orchard=trees?list(96,i=>put(27+(i%perRow)*453/(perRow-1),55+Math.floor(i/perRow)*49,sapling,.78))
    +text(254,370,'每行'+perRow+'棵',33,green):'';
  return seg(507,14,507,476,'#c9dcef',2)
   +(trees?'<g data-side="example">'+(orchard||left)+'</g>':'<g data-side="rods" opacity="'+(look||flash?1:.35)+'">'+left+'</g>')
   +'<g data-side="column" opacity="'+(look&&!flash ? .35 : 1)+'">'+column({...p,flash},t,look)+'</g>'
 }
 return {draw,plans,active,has:n=>plans.has(n)||[12,13,14,15,19,20,52,53,54,55,60,77,78].includes(n),pauses:n=>plans.get(n)?.pauses||[]}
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
