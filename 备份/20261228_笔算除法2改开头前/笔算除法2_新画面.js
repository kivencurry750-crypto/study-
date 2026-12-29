// 沿用笔算除法 1 的分区、颜色和逐词提示。只用本句时间还原任意一帧。
const divisionFilm=(()=>{
 const plans=new Map(),checks=new Map();
 const exercises=[[4,256,2,14],[18,148,6,31],
  [40,432,2,43],[45,522,3,48],[49,855,5,52],[54,636,4,57],
  [59,431,5,61],[62,532,6,64],[65,857,7,68],[69,235,4,71],
  [74,327,4,76],[77,325,5,79],[81,848,6,84],[86,349,7,88]];
 const units=['根','捆','箱'],places=['个','十','百'],brown='#b7722d';
 const phase=(t,a,b)=>clamp((t-a)/(b-a));
 const pair=(col,rods='',label=col)=>({col,rods,label});
 function clockFor(n){
  const {s,times}=D[n];
  return (word,offset=0)=>{
   const i=typeof word==='number'?word:word[0]==='~'?s.lastIndexOf(word.slice(1)):s.indexOf(word);
   if(i<0||times[i+offset]==null)throw Error(n+' 缺提示词 '+word);
   return times[i+offset]
  }
 }
 for(const [start,num,div,check] of exercises){
  const st=steps(num,div),q=Math.floor(num/div),r=num%div;
  const task={num,div,st,q,r,answer:num+'÷'+div+'＝'+q+(r?'……'+r:'')};
  st.forEach((step,k)=>{
   const n=start+k,T=clockFor(n),s=D[n].s;
   const p={...task,...step,n,k,share:step.q,quotient:q,last:k===st.length-1};
   const mul=s.indexOf('乘'),minus=s.indexOf('减'),split=s.indexOf('分',s.lastIndexOf('。',s.indexOf('每份'))+1);
   Object.assign(p,{
    give:T(split),write:T('写'),roof:T('屋顶'),outside:T('屋外'),
    mul:T(mul-1),factor:T(mul+1),equal:T('等于',2),product:T('写在'),explain:T('~这个'),
    minus:T(s.lastIndexOf('。',minus)+1),sub:T(minus+1),diff:T(s.indexOf('等于',minus)+2),
    finish:p.last?T(s.lastIndexOf('。',s.indexOf('除以'))+1):Infinity,
    drop:k?T('落下'):Infinity,open:s.includes('拆成')?T('拆成'):Infinity,
    merge:s.includes('合起来')?T('合起来'):s.includes('是要分的')?T('是要分的'):0
   });
   p.stop=p.write-.88;
   if(n===86){p.trial=T('每份五捆');p.give=T('所以')}
   if(![p.give,p.stop,p.write,p.roof,p.outside,p.mul,p.factor,p.equal,p.product,p.explain,
        p.minus,p.sub,p.diff,p.finish].every((v,i,a)=>!i||v>a[i-1]))throw Error('分步顺序 '+n);
   plans.set(n,p)
  });
  checks.set(check,task);
  if(start===4)for(const i of [12,13])checks.set(i,task);
  if(start===18)for(const i of [30,32,33])checks.set(i,task)
 }
 for(const [n,src] of [[3,4],[17,18],[44,45],[53,54]]){
  const p={...plans.get(src),intro:true,n,give:Infinity,stop:Infinity,write:Infinity,
   open:Infinity,merge:Infinity};
  if(n===17){const T=clockFor(n);p.open=T('拆成');p.merge=T('合起来')}
  plans.set(n,p)
 }
 for(const n of [7,29,89,90,91,92,37,38])plans.set(n,{...plans.get(n===7?6:19),n,done:true});

 function focus(p,t){
  const {n,k,high}=p,T=clockFor(n);
  if(p.done){
   if(n===7)return pair('','all');
   if(n===29||n===91||n===92||n===89){
    const cue=n===29?'还剩':n===91?'最下面':'~最下面';
    return t>=T(cue)?pair('rest','rest'):n===91?pair('','all'):pair(n===29?'answer':'roof',n===29?'portion':'share')
   }
   if(n===90)return pair('','given');
   if(n===37)return t>=T('最后')?pair('rest','rest'):t>=T('剩两个十')?pair('previous','opened'):pair('first','bundles');
   return t>=T('最后')?pair('rest','rest'):t>=T('写在')?pair('roof','share'):
     t>=T('拆开')?pair('previous','opened'):pair('first','bundles')
  }
  if(p.intro){
   if(n===44||n===53)return pair('','all');
   if(n===17&&t>=T('一箱不够')){
    if(t>=p.merge)return pair('part','part');
    if(t>=p.open)return pair('hundreds','opened');
    return pair(t>=T('就看')?'part':'hundreds','hundreds','')
   }
   for(const [w,key] of [['平均','outside'],['个位','ones'],['十位','tens'],['百位','hundreds']])
    if(t>=T(w))return pair(key,key==='outside'?'frames':key,'');
   return pair('','all')
  }
  if(t>=p.finish)return pair('','all');
  if(t>=p.diff)return pair('rest','rest');
  if(t>=p.sub)return pair('product','used');
  if(t>=p.minus)return pair('part','part');
  if(t>=p.product)return pair('product','used');
  if(t>=p.equal)return pair('equals','used');
  if(t>=p.factor)return pair('outside','frames');
  if(t>=p.mul)return pair('roof','share');
  if(t>=p.outside)return pair('outside','frames');
  if(t>=p.write)return pair('roof','share');
  if(t>=p.give)return pair('','part');
  if(t>=p.trial)return pair('part','part');
  if(!k&&high&&n!==18&&t<p.merge){
   if(t>=p.open)return pair('hundreds','opened');
   return pair(t>=T('就看')?'part':'hundreds','hundreds','')
  }
  if(k&&t<p.merge){
   if(t>=p.drop)return pair('fall','fresh','');
   if(t>=p.open)return pair('previous','opened');
   return pair('previous','left')
  }
  return pair('part','part')
 }

 // 待分区的每个实物都保留自己的来源和目的地。多于一排时按十根或十捆换行。
 const token=[seg(0,-22,0,22,blue,5),rodPiece(1),rodPiece(2)];
 const unpacked=seg(0,-22,0,22,brown,5);
 const sizes=[12,33,51];
 function layout(counts,x,y,w,h){
  let size=counts.reduce((a,v,i)=>a+sizes[i]*v,0);
  const z=Math.min(1,w/Math.max(size,1),h/60);
  let u=x-size*z/2;
  const pos=[[],[],[]];
  for(let l=2;l>=0;l--)for(let i=0;i<counts[l];i++){
   const dx=sizes[l]*z;
   pos[l].push([u+dx/2,y,z]);u+=dx
  }
  return pos
 }
 function source(p){
  const {power:l,part,high,digit,num}=p;
  const counts=[num%10,Math.floor(num/10)%10,Math.floor(num/100)];
  for(let a=l+1;a<3;a++)counts[a]=0;
  counts[l]=digit;
  if(high)counts[l+1]=high;
  const before=layout(counts,252,105,478,64);
  if(!high)return {before,after:before};
  const after=[[],[],[]],cols=l?20:30,rows=Math.ceil(part/cols);
  const available=l?386:476,center=l?201:252;
  const dx=Math.min(available/Math.min(cols,part),l?33:18);
  const height=Math.min(62,152/rows);
  for(let i=0;i<part;i++){
   const row=Math.floor(i/cols),len=Math.min(cols,part-row*cols);
   after[l].push([center+(i%cols-(len-1)/2)*dx,112+(row-(rows-1)/2)*height,
    Math.min(1,dx/sizes[l],height/(l?64:50))])
  }
  if(l)after[0]=layout([counts[0],0,0],448,112,82,52)[0];
  return {before,after}
 }
 const blend=(a,b,f)=>a.map((v,i)=>mix(v,b[i],f));
 function rodsFor(p,t,f){
  const {n,div,st,k,power:l,part,prod,share,high,digit,num,r}=p;
  const {before,after}=source(p),show=f.rods,unit=units[l];
  const opened=high?(n===18||p.done?1:smooth(phase(t,p.open,Math.min(p.merge,p.drop)-.07))):0;
  const moving=p.done?1:p.intro?0:phase(t,p.give,p.stop);
  const overlap=Math.max(1,Math.ceil(prod/8)),travel=moving*(prod+overlap-1);
  const given=Math.max(0,Math.floor(travel-overlap+1+1e-7));
  const cols=div<=3?div:Math.ceil(div/2),rows=Math.ceil(div/cols),w=488/cols;
  const centers=Array.from({length:div},(_,j)=>[252+(j%cols-(Math.min(cols,div-Math.floor(j/cols)*cols)-1)/2)*w,
    rows===1?285:245+Math.floor(j/cols)*132]);
  const full=[p.quotient%10,Math.floor(p.quotient/10)%10,Math.floor(p.quotient/100)];
  const dim=(h,on)=>show==='all'||on?h:g(h,.29);
  const qty=a=>[2,1,0].filter(i=>a[i]).map(i=>a[i]+units[i]).join('');
  const remain=part-given,burst=p.done||t>=p.diff&&!p.intro;
  let out='',movingLayer='',note='';
  if(!moving&&(!opened||!high)){
   const counts=before.map(a=>a.length);
   note=!k?num+'＝'+qty(counts):(high?'剩':'')+qty(counts)
  }else if(high&&opened<1)note=high+units[l+1]+'＝'+high*10+unit;
  else if(!moving&&high&&t<p.merge&&n!==18)note=high*10+unit+' ＋ '+digit+unit;
  else {
   const low=l===2?qty([num%10,Math.floor(num/10)%10,0]):l===1?qty([num%10,0,0]):'';
   note=(given&&remain?'剩':'')+(remain?remain+unit:burst&&!low?'分完了':'')+(low?'   '+low:'')
  }
  if(p.done&&n===7)note='';
  if(p.done&&show==='bundles')note='14捆＝12捆＋2捆';
  if(p.done&&(n===37||n===38)&&show==='opened')note='2捆＝20根';
  if(note)out+=dim(line(22,note,31,blue,252,482),!moving||show==='rest'||show==='opened');
  const dest=centers.map(([x,y],j)=>{
   const cnt=full.map((v,a)=>a>l?v:a<l?0:Math.floor((given+div-1-j)/div));
   const on=show==='frames'||show==='portion'&&!j;
   const width=w-10;
   out+=dim(box(x-width/2,y-46,width,122,on?'#e3f5ff':'#f3f8ff',on?blue:'#94bbe7',14,on?4:2.4),
    on||show==='given'||moving>0&&moving<1);
   const name=qty(cnt)||'第'+(j+1)+'份';
   out+=dim(line(y+51,name,29,cnt.some(Boolean)?green:navy,x,width-6),on||show==='given'||show==='share'&&!j||moving>0&&moving<1);
   const shelf=full.reduce((v,c,i)=>v+c*sizes[i],0)>(width-12)*1.23;
   if(!shelf)return layout(full,x,y,width-12,68);
   const a=layout([0,full[1],full[2]],x,y-23,width-11,39);
   a[0]=layout([full[0],0,0],x,y+15,width-10,33)[0];
   return a
  });
  function add(l,pos,on,element=token[l],flying=false,blink=false){
   const [x,y,z]=pos;
   const h=put(x,y,element,z);
   if(flying)movingLayer+=h;
   else out+=dim(blink?'<g class="pulse">'+h+'</g>':h,on)
  }
  // 先前已经分好的高位留在原来各份中，不会重分。
  for(let a=2;a>l;a--)for(let j=0;j<div;j++)for(const pos of dest[j][a])
   add(a,pos,show==='portion'&&!j||show==='given'||show==='bundles'&&a===1);
  for(let a=0;a<l;a++)before[a].forEach((pos,i)=>
   add(a,blend(pos,after[a][i],opened),show===['ones','tens'][a]));
  if(high&&!opened)before[l+1].forEach(pos=>add(l+1,pos,show==='left'||show==='hundreds',token[l+1],false,show==='left'));
  for(let i=0;i<part;i++){
   const old=i<high*10;
   if(old&&!opened)continue;
   const src=old?before[l+1][Math.floor(i/10)]:before[l][i-high*10];
   const origin=blend(old?[src[0]+(i%10-4.5)*2.7,src[1],.23]:src,after[l][i],opened);
   const j=i%div,slot=Math.floor(i/div),used=i<prod;
   const a=used?smooth((travel-i)/overlap):0,flying=a>0&&a<1;
   const target=used?dest[j][l][slot]:origin;
   let pos=blend(origin,target,a);
   if(flying&&j>=cols){
    const via=Math.max(28,Math.min(474,8+Math.round((target[0]-8)/w)*w));
    pos[0]=mix(mix(origin[0],via,smooth(a/.31)),target[0],smooth((a-.79)/.21))
   }
   const on=show==='part'||show==='used'&&used||show==='share'&&used&&!j||
    show==='rest'&&!used||show==='portion'&&used&&!j||show==='given'&&used||
    (show==='opened'||show==='bundles')&&old||show==='fresh'&&!old||show===['ones','tens','hundreds'][l]&&!old;
   const piece=flying?rodPiece(l,true):!l&&old?unpacked:token[l];
   add(l,pos,on,piece,flying,show==='rest'&&!used);
  }
  if(moving>0&&moving<1){
   const label='第'+Math.min(prod,given+1)+unit;
   out+=box(178,459,148,36,'#fff3ee',red,10,2)+text(252,477,label,26,red)
  }else if(n===86&&t>=p.trial&&t<p.give)out+=line(475,'5×7＝35　35＞34',31,red,252,472);
  return out+movingLayer
 }

 function review(t){
  const {yes:Y,prog:P}=cues(7,t);
  const role=Y('横线下面')?'rest':Y('相减')?'rule':Y('下面一行')?'product':Y('上面一行')?'part':'';
  const v=P('三条横线','每条横线')*3;
  const index=role==='rule'?-1:Math.floor(v);
  return {role,index,flash:role==='rule'?1:v>0&&v<3?Math.sin(Math.PI*(v%1)):0,
   fill:{part:'#ffe58a',product:'#cce7ff',rest:'#c5f3db'}[role]}
 }
 // 同一行可先表示上一步的余数，再和落下的一位组成这一步要分的数。
 function column(p,t,f){
  const {n,k,num,st,div,power:l}=p,rv=n===7?review(t):null;
  const short=st.length===2,x=i=>589+i*53,y=i=>short?67+i*63:56+i*50;
  const font=short?48:43,ow=526;
  const shade=rv?(rv.role||rv.flash ? .34 : 1):f.rods==='all'?1:.34;
  let body='',bright='',formula='',notes='';
  const number=(i,row,value,color,key,on=f.col===key,fill='#ffe58a')=>{
   const str=String(value),w=(str.length-1)*53+44;
   const digits=list(str.length,j=>text(x(i-str.length+1+j),y(row),str[j],font,color));
   if(on)bright+=box(x(i)-(str.length-1)*26.5-w/2,y(row)-font*.52,w,font*1.04,fill,'none',9)+digits;
   else body+=digits
  };
  const name=(row,s,on,c=navy)=>{
   const falling=f.col==='fall'&&t>=p.drop&&t<p.drop+.86;
   const h=falling?line(y(row),s,26,c,832,126):line(y(row),s,29,c,819,150);
   notes+=on?h:g(h,shade)
  };
  body+=list(3,i=>text(x(i),16,'百十个'[i],24,blue)+(i?seg(x(i)-26.5,33,x(i)-26.5,426,'#c5d8ec',2,'4 7'):''));
  body+=pathD('M541 '+(y(1)+24)+'Q558 '+y(1)+' 558 '+((y(0)+y(1))/2)+'H722','none',navy,4);
  const outside=f.col==='outside';
  const divisor=text(ow,y(1),div,font,red);
  if(outside)bright+=lit1(ow,y(1),42,font*1.04)+divisor;else body+=divisor;
  if(outside)bright+=text(ow,y(1)+44,div+'份',24,blue);
  const first=st[0],part0=rv?.role==='part'||f.col==='first'||k===0&&f.col==='part';
  const whole=f.col==='answer';
  const ds=String(num);
  for(let i=0;i<3;i++){
   if(part0&&i<=first.i)continue;
   number(i,1,ds[i],blue,['hundreds','tens','ones'][i])
  }
  if(part0)number(first.i,1,first.part,blue,'',true);
  name(1,'要分的',rv?part0:k===0&&f.label==='part',blue);
  const given=p.done||t>=p.write&&!p.intro;
  if(whole)number(2,0,p.quotient,green,'answer');
  for(let j=0;j<=k;j++){
   const step=st[j],{i,prod,part,r,high,digit,power}=step;
   const current=j===k,row=2*j+2,unit=units[power];
   const complete=!current||p.done;
   const hasQ=complete||given,hasProd=complete||t>=p.product&&!p.intro,hasRest=complete||t>=p.diff&&!p.intro;
   if(hasQ&&!whole)number(i,0,step.q,green,'roof',current&&f.col==='roof');
   if(j){
    const drop=complete?1:smooth(phase(t,p.drop,Math.min(p.drop+.86,p.merge)));
    const merged=complete||t>=p.merge;
    const prev=current&&f.col==='previous';
    const showRest=rv?.role==='rest';
    const showAll=rv?.role==='part'||current&&f.col==='part';
    if(showAll&&merged){
     number(i,row-1,part,blue,'part',true)
    }else{
     if(high||showRest)number(i-1,row-1,high,green,'previous',prev||showRest,rv?.fill);
     if(drop===1)number(i,row-1,digit,blue,'fall',current&&f.col==='fall');
     else if(drop>0){
      const xx=x(i)+(i===2?43:21)*Math.sin(Math.PI*drop),yy=mix(y(1),y(row-1),drop);
      bright+=lit1(xx,yy,42,font)+text(xx,yy,digit,font,blue)
     }
    }
    if(showRest)name(row-1,'还剩'+high+units[power+1],true,green);
    else if(rv?.role==='part')name(row-1,'要分的',true,blue);
    else if(merged)name(row-1,high?'还剩'+part+unit:'要分的',current&&f.label==='part',high?green:blue);
    else name(row-1,high?'还剩'+high+units[power+1]:'分完了',prev,green)
   }
   if(!hasProd)continue;
   const hot=rv?.role==='product'||current&&f.col==='product';
   number(i,row,prod,navy,'product',hot,rv?.fill);
   name(row,'分掉'+prod+unit,hot);
   const y0=(y(row)+y(row+1))/2,x0=x(i-String(part).length+1)-23;
   body+=seg(x0,y0,719,y0,navy,3.5);
   if(rv?.flash&&(rv.index<0||rv.index===j))
    bright+=g(box(x0-4,y0-7,727-x0,14,'#ffe58a','none',7)+seg(x0,y0,719,y0,navy,5),rv.flash);
   if(hasRest&&current){
    const hot=rv?.role==='rest'||f.col==='rest';
    number(i,row+1,r,green,'rest',hot,rv?.fill);
    name(row+1,r?'还剩'+r+unit:rv?.role==='rest'?'还剩0根':'分完了',hot,green)
   }
  }
  if(!rv&&f.col==='roof')name(0,'每份'+p.share+units[l],true,green);
  if(whole)name(0,'每份'+p.quotient+'个',true,green);
  if(!p.intro&&!p.done&&t<p.finish){
   const y0=466;
   if(t>=p.minus){
    const s=p.part+(t>=p.sub?'－'+p.prod:'')+(t>=p.diff?'＝'+p.r:'');
    formula=g(line(y0,s,38,blue,704,378),t>=p.diff?.48:1)
   }else if(t>=p.mul){
    const on=f.col==='equals',a=t>=p.equal;
    formula=g(text(590,y0,p.share,40,green)+text(637,y0,'×',36,blue)+text(684,y0,div,40,red),a?.35:1);
    if(a)formula+=g(text(731,y0,'＝',37,blue),.5)+(on?lit1(792,y0,68,48):'')+g(text(792,y0,p.prod,40,navy),on?1:.35)
   }else if(p.high&&t>=p.merge&&t<p.give)formula=g(line(y0,p.high*10+'＋'+p.digit+'＝'+p.part,37,blue,704,360),.5)
  }else if(!p.intro&&(t>=p.finish||n===7||n===29)){
   formula=line(464,p.answer,p.r?33:39,blue,704,377)
  }
  if(rv){
   for(const [i,w,key,c] of [[0,'上面一行','要分的','#fff1c2'],[1,'下面一行','分掉的','#cce7ff'],[2,'横线下面','还剩的','#c5f3db']]){
    if(!cues(7,t).yes(w))continue;
    const xx=91+i*160;
    formula+=g(box(xx-71,13,142,51,c,'none',12)+text(xx,38,key,34,navy),['part','product','rest'][i]===rv.role?1:.38)
   }
  }
  return g(body,shade)+bright+notes+formula
 }

 // 从“列竖式”之后逐句取乘法口诀、加进位、写和进的时刻。
 function multiplication(n,q,div){
  const {s,times}=D[n];
  let cursor=s.indexOf('。',s.indexOf('列竖式'))+1,carry=0;
  const digits=[...String(q)].reverse();
  return digits.map((digit,j)=>{
   const a=+digit,raw=a*div,value=raw+carry,last=j===digits.length-1;
   const end=s.indexOf('。',cursor),words=s.slice(cursor,end);
   if(end<cursor||!words)throw Error('缺验算 '+n);
   const time=(w,offset=0)=>words.includes(w)?times[cursor+words.indexOf(w)+offset]:Infinity;
   const from=times[cursor],factor=times[cursor+(words[1]==='乘'?2:1)];
   // “二乘二得四，加一得五”里的第一个“得”只报本位积，第二个才写入竖式。
   const add=time('加'),subtotal=time('得',1);
   const write=words.includes('写')?time('写'):words.includes('得')?times[cursor+words.lastIndexOf('得')+1]:times[end-2];
   const next=last?0:Math.floor(value/10),up=time('进');
   if(!!carry!==isFinite(add)||!!next!==isFinite(up)||carry&&write<=add||next&&up<=write)throw Error('进位 '+n+' '+words);
   const step={j,a,raw,carry,value:last?value:value%10,from,factor,add,subtotal,write,up,next,
    reverse:words[1]!=='乘'&&'零一二三四五六七八九'[div]===words[0]};
   cursor=end+1;carry=next;
   return step
  })
 }
 const calculations=new Map();
 for(const [n,{q,div}] of checks)if(D[n].s.includes('列竖式'))calculations.set(n,multiplication(n,q,div));
 function verify(n,t){
  const {yes:Y}=cues(n,t),{q,num,div,r}=checks.get(n),product=q*div;
  const later=n===32||n===33,main=n<=33;
  const ok=n!==33&&D[n].s.includes('正好')&&Y('正好'),done=ok&&Y('算对了');
  const plus=r&&(n===32?Y('再加上'):n===33?Y('后加'):D[n].s.includes('最后再加')&&Y('最后再加'));
  const sum=ok||n===33;
  const mulOn=n===31&&Y('一共')||n===32&&Y('要等')&&!plus||n===33&&Y('先乘')&&!plus||
     D[n].s.includes('先乘完')&&Y('先乘完')&&!plus;
  const rem=n===32&&!Y('要等')||n===33&&Y('余数还要');
  const start=n===14||later||calculations.has(n)&&Y('列竖式');
  let out='';
  if(r){
   out+=text(369,42,num+'÷'+div+'＝'+q,55,navy)
    +text(575,42,'……',50,navy)+(rem?lit1(658,42,54,68):'')+text(658,42,r,55,red)
  }else{
   out+=text(290,42,num,57,blue)+text(450,42,'÷'+div+'＝',56,navy)+text(610,42,q,57,green)
  }
  if(!start){
   const prompt=n===12||n===30;
   if(!prompt||Y('上面'))out+=line(137,'上面的计算正确吗？请验算一下。',42,red);
   if(prompt)return out;
   if(n===13){
    const a=cues(n,t).prog('合起来','用乘法');
    out+=line(209,'每个年级 128 篇，两个年级一共多少篇？',37,navy);
    for(let j=0;j<2;j++){
     const x=450+(j?1:-1)*mix(233,152,a);
     out+=box(x-141,254,282,124,'#eef6ff','#8db7ec',17,3)+text(x,290,'年级 '+(j+1),30,navy)+text(x,343,'128 篇',45,blue)
    }
   }else{
    if(n===31||Y('每份'))out+=line(227,(main?'每个年级 ':'每份 ')+q+(main?' 个':' 根')+
      (Y('有')?'，有 '+div+(main?' 个年级':' 份'):''),42,navy);
    if(Y('就是'))out+=line(320,div+' 个 '+q+' 合起来',43,blue)
   }
   if(Y('用乘法'))out+=line(439,q+'×'+div+'＝？',55,green);
   else if(n===13&&Y('合起来'))out+=line(439,'128＋128',48,blue);
   return out
  }
  const calc=calculations.get(later?31:n),time=later?Infinity:t;
  const x=j=>r?372-j*73:531-j*81;
  const y1=124,y2=194,y3=291;
  const current=calc.filter(a=>time>=a.from).pop();
  let hot='',formula='';
  if(!later&&current&&!ok&&!mulOn&&!plus){
   const {a,raw,carry,factor,write,up,add,subtotal,reverse}=current;
   hot=time>=up?'carry':time>=write?'digit':time>=add?'add':(time>=factor)!==reverse?'factor':'a';
   formula=(reverse?div+'×'+a:a+'×'+div)+(time>=add?'＋'+carry:'')+(time>=write?'＝'+(raw+carry):time>=subtotal&&time<add?'＝'+raw:'')
  }
  const mark=(u,v,w=53,h=58)=>lit1(u,v,w,h);
  if(hot==='factor')out+=mark(x(0),y2);
  if(hot==='a')out+=mark(x(current.j),y1);
  if(hot==='digit')out+=mark(x(current.j)-(current.value>9?(r?36.5:40.5):0),y3,current.value>9?128:53);
  if(hot==='carry'||hot==='add')out+=mark(x(current.j+(hot==='carry'?1:0)),222,41,38);
  if(mulOn||ok&&!r)out+=mark(x(1),y3,233,63);
  out+=text(x(2)-65,y2,'×',49,navy)+text(x(0),y2,div,53,red)+seg(x(2)-94,246,x(0)+44,246,navy,4);
  for(const a of calc){
   out+=text(x(a.j),y1,a.a,54,green);
   if(time>=a.write){
    out+=text(x(a.j),y3,a.value%10,53,blue);
    if(a.value>=10)out+=text(x(a.j+1),y3,Math.floor(a.value/10),53,blue)
   }
   if(time>=a.up&&a.next&&time<calc[a.j+1].write)out+=text(x(a.j+1),222,a.next,31,red)
  }
  if(plus){
   if(!ok&&!rem)out+=mark(x(1)-33,354,292,52);
   out+=text(x(2)-65,354,'＋',44,navy)+text(x(0),354,r,48,red)+seg(x(2)-94,386,x(0)+44,386,navy,4);
   if(sum){
    if(ok)out+=mark(x(1),432,235,62);
    out+=list(3,j=>text(x(2-j),432,String(num)[j],54,green))
   }
  }
  if(r){
   const note=(y,s,c=navy,z=37)=>line(y,s,z,c,662,430);
   if(n===32||n===33||mulOn||plus){
    out+=note(163,n===31?'一共 '+product+' 个':'先乘',blue)+note(220,q+'×'+div+'＝'+product,navy,44);
    if(plus)out+=note(300,'再加余数',red)+note(356,product+'＋'+r+(sum?'＝'+num:''),navy,43);
    else if(rem)out+=note(330,'剩下的 '+r+' 个没有分出去',red,35);
    if(n===33&&rem)out+=note(443,r+'＜'+div,green,50);
    if(done)out+=note(443,'算对了！',green,49)
   }else if(formula)out+=note(235,formula,navy,46);
  }else if(done)out+=line(438,'算对了！',50,green);
  else if(formula)out+=line(428,formula,45,navy);
  return out
 }
 function draw(n,t){
  if(checks.has(n))return verify(n,t);
  const p=plans.get(n),f=focus(p,t);
  let extra='';
  if(n===37){
   const {yes:Y}=cues(n,t);
   extra=line(475,'剩下的要比份数小',32,blue,252,475);
   if(Y('二比六'))extra+=line(475,Y('四也比')?'2＜6　4＜6':'2＜6',35,green,706,360)
  }
  if(n===38){
   const {yes:Y}=cues(n,t);
   if(Y('第十七'))return title('看完啦！',202,72,green)+line(322,'第 17、18 页　做一做',44,blue);
   extra=line(474,Y('最后')?'剩下的还够分吗？':Y('写在')?'分到几，就写在那一位':Y('拆开')?'剩下的拆开再分':Y('先分')?'先分大的':'看完啦！',34,blue)
  }
  return seg(501,9,501,482,'#c9dcef',2)
    +'<g data-side="rods">'+rodsFor(p,t,f)+'</g>'
    +'<g data-side="column">'+column(p,t,f)+'</g>'+extra
 }
 return {plans,checks,calculations,draw,has:n=>plans.has(n)||checks.has(n),pauses:()=>[]}
})();
const filmLength=n=>D[n].d;
function audioPosition(n,t){return t}
