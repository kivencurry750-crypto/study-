// 敞口箱的前后两排各放五捆。装箱、拆箱和静态小图共用同一组落点。
function boxSlot(i){
 return [(i%5-2)*7.8+(i<5?1:-1),i<5?-17:-7]
}
function packedTen(){
 return pathD('M-3 7V-7Q0 -9 3 -7V7Z','#e5a347','#844416',.85)
  +pathD(list(9,i=>'M'+((i-4)*.6).toFixed(1)+' -7V6'),'none','#964d1e',.26)
  +box(-3.4,-2.1,6.8,3.5,'#ed5547','#a43326',.65,.45)
}
function hundredBox(hot=false,count=10,number=true){
 const edge=hot?red:'#90461d';
 const back=pathD('M-19 -9L-16 -18H19L21 -7V10H-19Z','#974f23',edge,1.4)
  +pathD('M-19 -9L-24 -13L-22 1L-17 6M20 -9L24 -13L23 1L17 6','#f7bc6c',edge,1.3);
 const front=pathD('M-20 0H18V22H-19Z','#ffce87',edge,1.6)
  +pathD('M18 0L22 -7V15L18 22Z','#c57b37',edge,1.35)
  +pathD('M-20 0H18L15 4H-23Z','#ffe1a8',edge,1.1);
 return '<g data-box="'+count+'">'+back+list(count,i=>put(...boxSlot(i),packedTen()))+front
  +(number?text(-1,12.5,'100',16,hot?red:'#693511',800):'')+'</g>'
}
// 四步竖式。按每句的字音时间定位，拖进度条也能重建任意一步。
function columnCue(n){
 const {s,times}=D[n];
 const at=(word,shift=0,start=0)=>{
  const k=s.indexOf(word,start);
  return k<0?Infinity:times[k+shift]
 };
 const minus=s.indexOf('减。'),zero=s.includes('每份分到零，就写零');
 const arithmetic=s.lastIndexOf('。',s.indexOf('除以'))+1;
 const p={
  n,first:at('先看百位'),join:at('就看前两位'),
  drop:at('落下来'),land:at('落下来',3),
  split:zero?at('落下来',4):at('分。'),
  write:zero?at('就写零'):at('写在',-1),share:at('每份分到零'),
  clear:at('百位正好分完'),fade:at('这个零就不用写'),nextDigit:at('直接落下一位'),
  lastZero:at('最后写上零'),complete:at('全分完了'),
  mul:at('乘。'),factor:at('乘。',4),product:at('写在',0,s.indexOf('乘。')),
  minus:at('减。'),sub:at('减',1,minus+1),diff:at('等于',2,minus+1),
  compare:at('比',1),again:Math.min(at('不够再分'),at('不能再分')),
  hold:at('没有分掉',-1),rem:at('就是余数'),
  finish:s.includes('除以')?times[arithmetic]:Infinity
 };
 if(p.lastZero<Infinity)p.diff=p.lastZero;
 if(zero)p.mul=p.product=p.minus=p.diff=Infinity;
 if(!(p.split<p.write&&p.write<p.mul&&(zero||p.mul<p.factor&&p.factor<p.product&&p.product<p.minus&&p.minus<p.sub&&p.sub<p.diff)))
  throw Error('四步提示词 '+n);
 return p
}
function addColumns(map,num,div,ids){
 const st=steps(num,div),q=Math.floor(num/div),r=num%div;
 if(ids.length!==st.length)throw Error('商的位数 '+num);
 const task={num,div,st,q,r,answer:num+'÷'+div+'＝'+q+(r?'……'+r:'')};
 ids.forEach((n,k)=>{
  const p=columnCue(n);
  if(k&&!(p.drop<p.land&&p.land<p.split))throw Error('落位 '+n);
  map.set(n,{...task,...p,k,skipHigh:k>0&&map.get(ids[k-1]).fade<Infinity})
 });
 return task
}
function largeColumn(p,t){
 const {num,div,st,k,answer}=p,cur=st[k],end=t>=p.finish;
 const fall=!k?0:smooth((t-p.drop)/(p.land-p.drop));
 let active=0,hot='part',chant=false;
 if(end){active=-1;hot='answer'}
 else if(t>=p.minus){
  active=2;
  hot=t>=p.diff?(t>=p.compare&&t<p.again?'outside':'rest'):t>=p.sub?'product':'part'
 }else if(t>=p.mul){
  active=1;hot=t>=p.product?'product':t>=p.factor?'outside':'roof'
 }else if(t>=p.hold)hot='part';
 else if(t>=p.write)hot='roof';
 else if(k&&t<p.split){
  active=3;hot=fall===1?'part':fall>0?'fall':'source'
 }else if(!k&&t<p.first&&t<p.split&&!p.ready){
  active=(p.chant||[]).filter(a=>t>=a).length-1;chant=true;hot=''
 }else if(!k&&cur.i&&t<p.join&&!p.ready)hot='source';
 const beat=divisorBeat(p.n,t);
 if(beat&&!end)hot='outside';
 if(t>=p.nextDigit){active=3;hot='nextDigit'}
 const short=st.length===2,fs=short?58:43,dy=short?64:46;
 const len=String(num).length,x=i=>450+80*(i-(len-1)/2),y=j=>short?[85,161,229,304,372,448][j]:64+58*j;
 let out='';
 const putNumber=(i,row,v,c,on)=>{
  const str=String(v),w=80*(str.length-1);
  const item=(on?lit1(x(i)-w/2,y(row),w+fs+1,dy):'')+list(str.length,j=>text(x(i)-w+80*j,y(row),str[j],fs,c));
  out+=i<0?zoomAt(x(i),y(row),item,beat):item
 };
 const rowNow=hot==='product'?2*k+2:hot==='rest'?2*k+3:hot==='fall'||hot==='source'?1:
  t>=p.minus&&t>=p.diff?2*k+3:t>=p.mul&&t<p.minus&&t>=p.product?2*k+2:2*k+1;
 const note=(j,w,c=navy)=>{out+=g(text(730,y(j),w,short?38:35,c),end||j===rowNow?1:.48)};
 note(1,'要分的',blue);
 const formula=end?answer:num+'÷'+div;
 if(end)out+=lit1(450,-25,Math.max(270,lenOf(formula)*43+40),55);
 out+=text(450,-25,formula,end?42:47,navy);
 for(let j=0;j<4;j++){
  const on=active===j,v=59+j*113,say=on&&chant;
  out+=g(box(113,v-45,100,90,say?'#ffe58a':on?blue:'#edf4fd',say?sun:on?blue:'#aac6eb',19,3)
    +text(163,v,'分乘减落'[j],on?62:55,on&&!say?'white':navy,700),on||active<0?1:.46)
 }
 const mid=(y(0)+y(1))/2;
 out+=list(len,i=>text(x(i),short?28:18,'百十个'[3-len+i],short?29:26,blue))
  +list(len-1,i=>seg(x(i)+40,short?49:38,x(i)+40,487,'#c5d8ec',2,'5 8'))
  +pathD('M'+(x(0)-67)+' '+(y(1)+fs*.58)+'Q'+(x(0)-40)+' '+(y(1)+10)+' '+(x(0)-42)+' '+mid+'H'+(x(len-1)+44),'none',navy,5);
 putNumber(-1.2,1,div,red,hot==='outside');
 if(!k&&hot==='part')out+=lit1(x(st[0].i/2),y(1),80*st[0].i+fs+1,dy);
 for(let i=0;i<len;i++)putNumber(i,1,String(num)[i],blue,hot==='nextDigit'?i===cur.i+1:hot==='source'&&i===(k?cur.i:0));
 for(let j=0;j<=k;j++){
  const {i,q,prod,r,part,high,digit}=st[j],row=2*j+2,now=j===k;
  const on=key=>now&&hot===key;
  if(!now||t>=p.write)putNumber(i,0,q,green,on('roof'));
  if(j){
   const a=now?fall:1;
   if(a===1){
    if(on('part'))out+=lit1(x(i)-(high?40:0),y(row-1),fs+1+(high?80:0),dy);
    if(high)putNumber(i-1,row-1,high,navy,false);
    putNumber(i,row-1,digit,blue,false);
    const held=!q&&now&&(t>=p.hold||end);
    note(row-1,held?(cur.power?'还剩的':digit||high?'余数':'分完了'):'要分的',held?green:blue)
   }else{
    // 百位正好分完的 0 已淡去，落十位时不补回。
    if(high||st[j-1].q&&!p.skipHigh){
     putNumber(i-1,row-1,high,green,false);
     note(row-1,'还剩的',green)
    }
    if(a>0){
     out+=dropAround(x(i),y(1),y(row-1),x(len-1)+44,a,dy,digit)
    }
   }
  }
  if(!q||now&&t<p.product)continue;
  putNumber(i,row,prod,navy,on('product'));note(row,'分掉的');
  if(now&&t<p.minus)continue;
  const rule=(y(row)+y(row+1))/2;
  out+=seg(x(0)-42,rule,x(len-1)+44,rule,navy,4);
  if(now&&t>=p.diff){
   if(p.fade<Infinity){
    const opacity=1-smooth((t-p.fade)/.52);
    out+=g(lit1(x(i),y(row+1),fs+1,dy)+text(x(i),y(row+1),0,fs,green),opacity);
    if(t>=p.clear&&t<p.nextDigit)
     out+=line(y(row+1),'分完了，没有剩的',35,green,710,339)
   }else{
    putNumber(i,row+1,r,green,on('rest'));
    if(p.lastZero<Infinity){
     if(t>=p.complete)note(row+1,'全分完了',green)
    }else note(row+1,st[j].power?'还剩的':r?'余数':'分完了',green)
   }
  }
 }
 return out
}
// 沿用笔算除法 1 的分区、颜色和逐词提示。只用本句时间还原任意一帧。
const divisionFilm=(()=>{
 const large=new Map(),plans=new Map(),checks=new Map();
 const exercises=[[4,256,2,14],[18,148,6,31],
  [40,432,2,43],[45,522,3,48],[49,855,5,52],[54,636,4,57],
  [59,431,5,61],[62,532,6,64],[65,857,7,68],[69,235,4,71],
  [74,327,4,76],[77,325,5,79],[81,848,6,84],[86,349,7,88]];
 addColumns(large,256,2,[10,11,21]);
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
  if(start>=40){
   checks.set(check,addColumns(large,num,div,st.map((_,k)=>start+k)));
   continue
  }
  st.forEach((step,k)=>{
   // 第 29 句、原选择题和小结只需完整竖式，沿用原来的两步计算数据。
   if(start===18){
    if(k===1)plans.set(29,{...task,...step,n:29,k,share:step.q,quotient:q,last:true,done:true});
    return
   }
   const n=start+k,T=clockFor(n),s=D[n].s;
   const p={...task,...step,n,k,share:step.q,quotient:q,last:k===st.length-1};
   const mul=s.indexOf('乘'),minus=s.indexOf('减'),split=s.indexOf('分',s.lastIndexOf('。',s.indexOf('每份'))+1);
   Object.assign(p,{
    give:T(split),write:T('写'),roof:T('屋顶'),outside:T('屋外'),
    mul:T(mul-1),factor:T(mul+1),equal:T('等于',2),product:T('写在'),explain:T(n===4?'这个二':'~这个'),
    minus:T(s.lastIndexOf('。',minus)+1),sub:T(minus+1),diff:T(s.indexOf('等于',minus)+2),
    finish:p.last?T(s.lastIndexOf('。',s.indexOf('除以'))+1):Infinity,
    drop:k?T(k===1?'把十位的五':'把个位的六'):Infinity,open:s.includes('拆成')?T('拆成'):Infinity,
    merge:s.includes('合起来')?T('合起来'):s.includes('是要分的')?T('是要分的'):0
   });
   if(n===4)p.fade=T('这个零不用写');
   if(n===6)p.diff=T('最后写上零');
   p.stop=p.write-.88;
 
   if(![p.give,p.stop,p.write,p.roof,p.outside,p.mul,p.factor,p.equal,p.product,p.explain,
        p.minus,p.sub,p.diff,p.finish].every((v,i,a)=>!i||v>a[i-1]))throw Error('分步顺序 '+n);
   plans.set(n,p)
  });
  checks.set(check,task);
  if(start===4)for(const i of [12,13])checks.set(i,task);
  if(start===18)for(const i of [30,32,33])checks.set(i,task)
 }
 for(const [n,src] of [[44,45],[53,54]]){
  const task=large.get(src),step=task.st[0];
  const p={...task,...step,share:step.q,quotient:task.q,intro:true,n,give:Infinity,stop:Infinity,write:Infinity,
   open:Infinity,merge:Infinity};
  plans.set(n,p)
 }
 for(const n of [7,89,90,91,92])plans.set(n,{...plans.get(n===7?6:29),n,done:true});

 function focus(p,t){
  const {n,k,high}=p,T=clockFor(n);
  if(p.done){
   if(n===7)return pair('','all');
   if(n===29||n===91||n===92||n===89){
    const cue=n===29?'还剩':n===91?'最下面':'~最下面';
    return t>=T(cue)?pair('rest','rest'):n===91?pair('','all'):pair(n===29?'answer':'roof',n===29?'portion':'share')
   }
   if(n===90)return pair('','given');
   return pair('','all')
  }
  if(p.intro)return pair('','all');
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
  if(!k&&high&&t<p.merge){
   if(t>=p.open)return pair('hundreds','opened');
   return pair(t>=T('就看')?'part':'hundreds','hundreds','')
  }
  if(k&&t<p.merge){
   if(t>=p.drop)return pair('fall','fresh','');
   if(t>=p.open)return pair('previous','opened');
   return high?pair('previous','left'):pair('tens','tens')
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
  const opened=high?(p.done?1:smooth(phase(t,p.open,Math.min(p.merge,p.drop)-.07))):0;
  const join=n===6?smooth(phase(t,p.drop,p.merge)):opened;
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
  else if(!moving&&high&&t<p.merge)note=high*10+unit+(t>=p.drop?' ＋ '+digit+unit:'');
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
  // 拆百时先取前排。从箱口升起，向两边排开，空箱随后淡出。
  const unpack=l===1&&high&&opened>0&&opened<1;
  if(unpack)before[2].forEach(([x,y,z])=>{
   const left=10-Math.ceil(10*clamp(opened*1.6));
   out+=put(x,y,hundredBox(false,left,false),z,1-smooth((opened-.63)/.24))
  });
  for(let i=0;i<part;i++){
   const old=i<high*10;
   if(old&&!opened)continue;
   const src=old?before[l+1][Math.floor(i/10)]:before[l][i-high*10];
   let origin=blend(old?[src[0]+(i%10-4.5)*2.7,src[1],.23]:src,after[l][i],opened);
   // 拆开时留一段空隙，避免十根棕棒和原有六根蓝棒交叉。落数时再合拢。
   if(n===6)origin[0]+=(old?-23:49)*opened*(1-join);
   if(unpack&&old){
    const index=i%10,u=clamp((opened-index/16)/(1-9/16));
    if(!u)continue;
    const [dx,dy]=boxSlot(9-index),[x,y,z]=src;
    origin=blend([x+dx*z,y+dy*z,.24*z],after[l][i],smooth(u));
    origin[1]=Math.max(43+31*origin[2],origin[1]-32*Math.sin(Math.PI*u))
   }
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
  const selected=Math.min(2,Math.floor(3*(role==='rule'?P('相减','横线下面'):P('上面一行','下面一行'))));
  return {role,index,selected,flash:role==='rule'?1:v>0&&v<3?Math.sin(Math.PI*(v%1)):0,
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
   if(rv&&fill==='#ffe58a'&&on&&row!==1+2*rv.selected)fill='#dcecff';
   if(on)bright+=box(x(i)-(str.length-1)*26.5-w/2,y(row)-font*.52,w,font*1.04,fill,'none',9)+digits;
   else body+=digits
  };
  const name=(row,s,on,c=navy)=>{
   const falling=f.col==='fall'&&t>=p.drop&&t<p.drop+.86;
   const h=falling?line(y(row),s,26,c,832,126):line(y(row),s,29,c,819,150);
   notes+=on?h:g(h,.5)
  };
  body+=list(3,i=>text(x(i),16,'百十个'[i],24,blue)+(i?seg(x(i)-26.5,33,x(i)-26.5,426,'#c5d8ec',2,'4 7'):''));
  body+=pathD('M541 '+(y(1)+24)+'Q558 '+y(1)+' 558 '+((y(0)+y(1))/2)+'H722','none',navy,4);
  const outside=f.col==='outside';
  const divisor=text(ow,y(1),div,font,red);
  if(outside)bright+=zoomAt(ow,y(1),lit1(ow,y(1),42,font*1.04)+divisor,divisorBeat(n,t));else body+=divisor;
  if(outside)bright+=text(ow,y(1)+44,div+'份',24,blue);
  const first=st[0],part0=rv?.role==='part'||f.col==='first'||k===0&&f.col==='part';
  const whole=f.col==='answer';
  const ds=String(num);
  for(let i=0;i<3;i++){
   if(part0&&i<=first.i)continue;
   number(i,1,ds[i],blue,['hundreds','tens','ones'][i])
  }
  if(part0)number(first.i,1,first.part,blue,'',true);
  name(1,'要分的',rv?part0&&rv.selected===0:k===0&&['part','roof','outside',''].includes(f.col),blue);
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
     if(high)number(i-1,row-1,high,green,'previous',prev||showRest,rv?.fill);
     if(drop===1)number(i,row-1,digit,blue,'fall',current&&f.col==='fall');
     else if(drop>0){
      bright+=dropAround(x(i),y(1),y(row-1),722,drop,44,digit)
     }
    }
    if(drop===1)name(row-1,'要分的',rv?rv.role==='part'&&rv.selected===j:current&&['part','fall','roof','outside'].includes(f.col),blue);
    else if(high)name(row-1,'还剩的',prev,green)
   }
   if(!hasProd)continue;
   const hot=rv?.role==='product'||current&&f.col==='product';
   number(i,row,prod,navy,'product',hot,rv?.fill);
   name(row,'分掉的',hot&&(!rv||rv.selected===j));
   const y0=(y(row)+y(row+1))/2,x0=558;
   body+=seg(x0,y0,722,y0,navy,3.5);
   if(rv?.flash&&(rv.index<0?rv.selected===j:rv.index===j))
    bright+=g(box(x0-4,y0-7,727-x0,14,'#ffe58a','none',7)+seg(x0,y0,722,y0,navy,5),rv.flash);
   if(hasRest&&current&&n===4){
    const a=1-smooth((t-p.fade)/.52);
    if(a>0)bright+=g(lit1(x(i),y(row+1),45,46)+text(x(i),y(row+1),0,font,green)
     +line(y(row+1),'分完了，没有剩的',31,green,759,266),a)
   }else if(hasRest&&current){
    const hot=rv?.role==='rest'||f.col==='rest';
    number(i,row+1,r,green,'rest',hot,rv?.fill);
    name(row+1,power?'还剩的':r?'余数':n===6?'全分完了':'分完了',hot,green)
   }
  }
  if(!rv&&f.col==='roof')name(0,'每份'+p.share+units[l],true,green);
  if(whole)name(0,'每份'+p.quotient+'个',true,green);
  if(!p.intro&&!p.done&&t<p.finish){
   const y0=466;
   if(t>=p.minus){
    const s=p.part+(t>=p.sub?'－'+p.prod:'')+(t>=p.diff?'＝'+p.r:'');
    if(!(t>=p.fade))formula=g(line(y0,s,38,blue,704,378),t>=p.diff?.48:1)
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
   const write=words.includes('写')?time('写'):words.includes('得')?times[cursor+words.lastIndexOf('得')+1]:times[cursor+2];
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
  const ok=D[n].s.includes('和题目')?Y('和题目'):n!==33&&D[n].s.includes('正好')&&Y('正好'),done=ok&&Y('算对了');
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
   if(ok)out+=matchTotals(290,42,136,450,291,240,162);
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
    if(n===31||Y('每份'))out+=line(227,(main?'每个年级 ':'每份 ')+q+(main?' 个':'')+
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
 // 十根收拢后保留第一捆，补齐十捆，再按后排、前排的顺序入箱。
 function pack(t){
  const {time:T,yes:Y,prog:P}=cues(3,t);
  let out='';
  const full=Y('就是一百根'),fold=P('捆成','一捆，');
  const count=1+Math.floor(9*phase(t,T('用小棒'),T('十根')-.42));
  const start=T('十捆装进'),end=T('就是一百根');
  const spread=smooth((t-start+.72)/.68),cx=226,cy=225;
  out+=g(line(49,'256 ÷ 2',53,navy),1-spread);
  const bundle=(i,x,y,z=1)=>{
   const dx=mix(35,4.1,i),width=mix(8,3.1,i);
   return put(x,y,list(count,j=>seg((j-4.5)*dx,-48,(j-4.5)*dx,48,brown,width))
    +g(box(-22,-9,44,18,paper,red,4,1.6),smooth((i-.7)/.3)),z)
  };
  if(!spread){
   out+=bundle(fold,cx,cy)+text(cx,355,fold===1?'1捆':count+'根',45,blue);
   if(Y('一捆就是'))out+=line(225,'1捆＝10根',50,navy,670,412);
   return out
  }
  const progress=phase(t,start,end)*11;
  const x=676,y=222,z=5.7;
  const inside=Math.max(0,Math.floor(progress)-1);
  out+=put(x,y,hundredBox(false,inside,full),z,spread);
  for(let i=inside;i<10;i++){
   const f=smooth((progress-i)/2),[dx,dy]=boxSlot(i);
   const sx=cx+(2-i%5)*78*spread,sy=cy+(i<5?-63:63)*spread;
   const bx=mix(sx,x+dx*z,f),by=mix(sy,y+dy*z,f)-82*Math.sin(Math.PI*f);
   const settle=smooth((f-.66)/.34);
   const item=g(bundle(1,bx,by,mix(1,.83,f)),1-settle)+put(bx,by,packedTen(),z,settle);
   out+=g(item,i?spread:1)
  }
  out+=text(cx,409,inside?'已装 '+inside+' 捆':'10捆',40,blue);
  if(full)out+=text(x,409,'1箱＝100根',46,navy);
  if(Y('所以一箱'))out+=line(476,'1 箱就是 1 个百',34,green);
  return out
 }
 function placeValues(t){
  const {yes:Y}=cues(8,t);
  const active=Y('还有六根')?2:Y('有五个十')?1:Y('两个百')?0:-1;
  return list(3,i=>{
   const x=168+282*i,on=i===active;
   const things=i===0?list(2,j=>put((j-.5)*129,0,token[2],2.53)):
    i===1?list(5,j=>put((j-2)*49,0,token[1],1.47)):
    list(6,j=>put((j-2.5)*29,0,token[0],2));
   const group=put(x,269,things)+text(x,408,['2箱','5捆','6根'][i],47,blue);
   return (on?lit1(x,115,96,108):'')+text(x,29,'百十个'[i]+'位',33,blue)
    +text(x,115,'256'[i],96,navy)+g(group,on||active<0?1:.26)
  })
 }
 // 与笔算除法 1 第 5 句的屋顶、弧线和两条入屋路径同形。
 function house(t){
  const {prog:P,yes:Y,time:T}=cues(9,t);
  const h=P('写成','。'),a=P('住在','里。'),b=P('站在','左边');
  let out=(Y('要分的')&&!Y('分成')?lit1(149,212,129,69):'')
    +text(149,212,256,56,blue)+text(244,212,'÷',56,navy)+text(310,212,2,56,red);
  if(h>0)out+='<path d="M542 257Q567 225 566 171H768" fill="none" stroke="'+navy+'" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="'+h+' 2"/>';
  if(a>0)out+=text(mix(149,666,a),mix(212,218,a)-93*Math.sin(Math.PI*a),'256',56,blue);
  if(Y('分成'))out+=zoomAt(506,218,(!Y('每份')?lit1(506,218,56,69):'')+text(506,218,2,56,red),divisorBeat(9,t));
  if(Y('写在屋顶')){
   const flash=Math.sin(Math.PI*clamp((t-T('写在屋顶'))/.91));
   out+=g(seg(568,171,767,171,sun,12),flash)
    +box(620,82,92,71,'#ffe58a',green,12)+text(666,117,'？',49,green)
  }
  return out
 }

 // 笔算除法 1 的四步板书。14 和 28 各用一个黄底，横线从百位画到个位。
 function fourSteps(n,t){
  const {yes:Y,prog:P}=cues(n,t);
  const words=['分','乘','减','落'];
  let step=-1,hot='',chant=false;
  if(n===17){
   if(Y('先看百位')){
    step=0;hot=Y('就看前两位')?'first':Y('百位的一')?'hundreds':''
   }else{
    step=words.filter(w=>Y(w+(w==='落'?'。':'、'))).length-1;
    chant=true
   }
  }else if(n===19){
   step=3;hot=Y('和剩下的')?'upper':Y('个位')?'ones':''
  }else{
   const last=n===20;
   if(Y('减。')){
    step=2;
    if(Y(last?'四。四比':'二，这是')){
     hot=Y('六小')&&!Y(last?'就是余数':'不够再分')?'outside':last?'remainder':'rest'
    }else hot=Y(last?'二十四等于':'十二等于')?(last?'lower':'product'):(last?'upper':'first')
   }else if(Y('乘。')){
    step=1;
    hot=Y('写在下面')?(last?'lower':'product'):Y('六等于')?'outside':last?'qu':'qt'
   }else{
    step=0;hot=Y(last?'四写在':'二写在')?(last?'qu':'qt'):(last?'upper':'first')
   }
  }
  const reached=(i,w)=>n>i||n===i&&Y(w);
  const fall=n===19?P('落下来','，和剩下的'):+(n===20);
  if(fall>0&&fall<1)hot='fall';
  const beat=divisorBeat(n,t);
  if(beat)hot='outside';
  const h=370,x=450,u=530,outer=274,ys=[85,161,229,304,372,448];
  let out=text(450,-24,'148÷6',49,navy);
  for(let j=0;j<4;j++){
   const on=j===step,y=59+j*113,say=on&&chant;
   out+=g(box(113,y-45,100,90,say?'#ffe58a':on?blue:'#edf4fd',say?sun:on?blue:'#aac6eb',19,3)
    +text(163,y,words[j],on?62:55,on&&!say?'white':navy,700),on||step<0?1:.46)
  }
  out+=list(3,i=>text(h+80*i,28,'百十个'[i],29,blue))
   +list(2,i=>seg(410+i*80,49,410+i*80,478,'#c5d8ec',2,'5 8'))
   +pathD('M303 196Q330 172 328 123H574','none',navy,5);
  function digit(key,cx,row,v,color=navy){
   const cy=ys[row];
   out+=zoomAt(cx,cy,(hot===key?lit1(cx,cy,59,64):'')+text(cx,cy,v,58,color),key==='outside'?beat:null)
  }
  const rowNow=hot==='remainder'?5:hot==='lower'?4:hot==='rest'||hot==='upper'||hot==='qu'||n===20&&hot==='outside'?(n===20&&Y('四。四比')?5:3):hot==='product'?2:1;
  function note(row,s,c=navy){out+=g(text(730,ys[row],s,38,c),rowNow===row?1:.48)}
  note(1,'要分的',blue);
  if(reached(18,'二写在'))digit('qt',x,0,2,green);
  if(reached(20,'四写在'))digit('qu',u,0,4,green);
  if(hot==='first')out+=lit1(410,ys[1],140,64);
  digit('outside',outer,1,6,red);digit('hundreds',h,1,1,blue);
  digit('tens',x,1,4,blue);digit('ones',u,1,8,blue);
  if(reached(18,'写在下面')){
   if(hot==='product')out+=lit1(410,ys[2],140,64);
   digit('p1',h,2,1);digit('p2',x,2,2);note(2,'分掉的')
  }
  if(reached(18,'减。'))out+=seg(328,265,574,265,navy,4);
  if(reached(18,'二，这是')){
   if(hot==='upper')out+=lit1(490,ys[3],140,64);
   digit('rest',x,3,2);
   if(fall===1){digit('fallen',u,3,8,blue);note(3,'要分的',blue)}
   else{
    note(3,'还剩的',green);
    if(fall>0){
     out+=dropAround(u,ys[1],ys[3],574,fall,64,8)
    }
   }
  }
  if(reached(20,'写在下面')){
   if(hot==='lower')out+=lit1(490,ys[4],140,64);
   digit('p3',x,4,2);digit('p4',u,4,4);note(4,'分掉的')
  }
  if(reached(20,'减。'))out+=seg(328,408,574,408,navy,4);
  if(reached(20,'四。四比')){
   digit('remainder',u,5,4,green);
   note(5,'余数',green)
  }
  return out
 }
 // 点数由当前字音决定，拖回时可以逐个退掉。
 function remainder(t){
  const {yes:Y,time:T}=cues(29,t);
  const start=T('点六个点'),finish=T('再写四');
  const count=t<start?0:Math.min(6,1+Math.floor(6*(t-start)/(finish-start)));
  let h=line(74,'每个年级 24 个'+(Y('还剩')?'，还剩 4 个':''),47,blue);
  h+=text(262,228,'148 ÷ 6',72,navy);
  if(Y('等于'))h+=text(478,228,'＝24',72,green);
  h+=list(count,i=>dot(600+i*21,228,6,navy));
  if(Y('再写四'))h+=text(769,228,4,72,red);
  if(Y('读余'))h+=lit1(652,318,80,76)+text(652,318,'余',57,navy);
  if(Y('所以读作'))h+=line(438,'二十四 余 四',51,green);
  return h
 }
 // 每个年级两排，每排十二个。虚线的四个是反例，不计入实物。
 function fruit(x,y,ghost=false){
  const edge=ghost?red:'#9f3734';
  return put(x,y,pathD('M-3 -5L-5 -10L0 -8L5 -10L3 -5',ghost?'white':'#8c9138',edge,1.2)
   +(ghost?'<circle r="7" fill="white" stroke="'+red+'" stroke-width="2" stroke-dasharray="3 2"/>':
     dot(0,0,7,'#df5844',edge,1)+dot(-2,-2,2,'#ffc399')))
 }
 function fruitCheck(n,t){
  const {yes:Y,prog:P,time:T}=cues(n,t);
  if(n===22){
   const add=Y('~再加')||Y('再加余数')&&!Y('~先乘');
   let h=title('有余数，怎么办？',55,46,navy);
   for(let i=0;i<2;i++){
    const y=194+167*i,active=Y('先乘')&&+add===i;
    h+=box(68,y-62,764,124,active?'#ffe58a':'#eef5ff',active?sun:'#bbcee5',23,3)
     +text(263,y,i?'再加余数':'先乘',55,navy)+text(450,y,'→',60,blue)
     +text(640,y,i?'剩下的':'分掉的',55,i?red:green)
   }
   return h
  }
  const intro=n===30,mul=n===31,plus=n===32,wrong=n===33;
  const split=intro?P('分成了','一部分是分掉'):1;
  const extra=wrong&&Y('就变成')&&!Y('这四个'),cross=extra&&Y('六个年级');
  const sum=plus&&Y('等于'),match=plus&&Y('和题目'),glow=match?Math.sin((t-T('和题目'))*8)*.19+.81:1;
  const left=mul||intro&&Y('一部分是分掉')&&!Y('一部分是剩下')||sum||extra;
  const right=intro&&Y('一部分是剩下')||plus||wrong&&!extra&&Y('这四个');
  let h='';
  if(match)h+=g(pathD('M228 34H192V73H26V440H564V423H609','none',green,5)
    +box(228,1,122,66,'#daf8e9',green,12,4)+box(609,390,191,66,'#daf8e9',green,12,4),glow);
  h+=g(text(289,34,148,52,blue),glow)+text(493,34,'÷ 6 ＝ 24',51,navy)
    +list(6,i=>dot(625+14*i,34,4,navy))+text(739,34,4,52,red);
  if(intro&&!Y('不过'))return inverse(n,t,148,6);
  if(intro&&!split){
   return h+line(151,Y('倒过来')?'倒过来算一算':'算得对不对？',43,navy)
     +list(148,i=>fruit(139+i%28*23,238+Math.floor(i/28)*33))
  }
  const shift=intro?130*split:0;
  let piles='';
  for(let j=0;j<6;j++){
   const y=147+50*j;
   piles+=g(box(51,y-24,extra?435:355,48,left?'#e3f5ff':'#f4f7fc',left?blue:'#bacfe2',9,1.5)
    +text(96,y,(j+1)+'年级',22,navy),split);
   for(let k=0;k<24;k++){
    const i=j*24+k;
    piles+=fruit(mix(139+i%28*23,151+k%12*21,split),mix(238+Math.floor(i/28)*33,y-9+20*Math.floor(k/12),split))
   }
   if(extra)piles+=list(4,k=>fruit(410+k*20,y,true))
  }
  piles+=g(text(227,96,'分掉的',33,blue),split);
  let rest=g(box(431,207,91,100,right?'#ffebdf':'#f6f8fb',right?red:'#c8d9ea',15,3)
    +text(476,174,'剩下的',28,red)+text(476,342,'4 个',30,red),split);
  for(let j=0;j<4;j++)rest+=fruit(mix(139+(144+j)%28*23,457+j%2*38,split),mix(403,240+Math.floor(j/2)*38,split));
  h+=put(shift,0,g(piles,left?glow:right?.34:1)+(extra?'':g(rest,right?glow:left?.3:1)));
  if(intro){
   if(Y('乘出来的'))h+=line(464,Y('还要加上')?'分掉的 144 ＋ 剩下的 4 ＝ 148':'24 × 6 ＝ 144，只是分掉的',38,blue);
   return h
  }
  if(wrong){
   let a=extra?'每个年级多 4 个':Y('这四个')?'4 个只加一次':'先加 4，再乘 6 ？';
   h+=line(157,a,37,navy,700,358);
   if(cross)h+=line(251,'多算 4 × 6 ＝ 24 个',36,red,700,361)+text(700,358,'×',96,red);
   else if(Y('所以只'))h+=line(268,'144 ＋ 4 ＝ 148',39,green,700,357);
   else if(!Y('就变成'))h+=line(253,'（24＋4）×6',41,red,700,350);
   return h
  }
  const digit=(x,y,v,c,on=false)=>(on?lit1(x,y,54,54):'')+text(x,y,v,47,c);
  const rule=y=>seg(574,y,832,y,navy,4);
  const ones=plus||Y('写四'),ten=plus||Y('得十四'),carry=mul&&Y('进二')&&!ten;
  if(plus||Y('每个年级'))h+=digit(704,105,2,green)+digit(771,105,4,green,mul&&Y('四六')&&!ones);
  if(plus||Y('有六个'))h+=text(601,162,'×',42,navy)+digit(771,162,6,red,mul&&Y('乘六')&&!Y('四六'))+rule(205);
  if(ones&&!(ten&&mul))h+=digit(771,246,4,blue);
  if(carry)h+=text(704,177,2,30,red);
  if(ten)h+=(mul?lit1(704,246,190,59):'')+digit(637,246,1,blue)+digit(704,246,4,blue)+(mul?digit(771,246,4,blue):'');
  if(mul&&ten)h+=line(343,'24 × 6 ＝ 144',40,blue,707,350);
  if(plus){
   h+=text(601,311,'＋',42,navy)+digit(771,311,4,red,!sum)+rule(353);
   if(sum)h+=g(list(3,j=>digit(637+67*j,423,'148'[j],green)),glow)
  }
  if(sum)h+=line(465,'144 ＋ 4 ＝ 148'+(Y('算对了')?'　算对了！':''),32,green,284,460);
  return h
 }
 // 小结三题共用 steps 的每一步，落下的数与余数放在同一行。
 // 三句话共用 148÷6 的第一步，左边闪数，右边逐张出卡。
 function threeRules(t){
  const {yes:Y,time:T}=cues(38,t),done=Y('看完啦'),end=T('看完啦');
  const a=['第一，','第二','第三'].map(T),two=Y('第二'),three=Y('第三');
  let h=line(29,done?'看完啦！':'记住三句话',51,done?green:blue);
  ['不够就看前两位','除到哪位，商写哪位','余数＜除数'].forEach((s,i)=>{
   if(t<a[i])return;
   h+=put(660,150+i*108,done||i<2&&t>=a[i+1]?box(-215,-41,430,82,sky,'#bfdaef',16,3)+line(0,s,40,navy,0,400)
    :box(-215,-41,430,82,'#dff1ff',blue,16,6)+line(0,s,42,navy,0,400),1)
  });
  const X=i=>205+75*i,num=(x,y,v,c,at,to)=>flashNumber(x,y,v,c,at,to,t,60,62);
  const first=T('先看被除数'),less=T('比除数小'),pair=T('就看前两位');
  const digit=T('除到哪'),roof=T('商就写在'),left=T('余下的数'),must=T('必须比');
  h+=pathD('M137 246Q168 220 166 172H410','none',navy,5);
  h+=num(105,210,6,red,three?must:less,three?end:pair);
  if(t>=pair&&t<a[1])h+=flashAt(242.5,210,140,72,text(-37.5,0,1,60,red)+text(37.5,0,4,60,red),pair,t);
  else h+=num(X(0),210,1,blue,first,less)+num(X(1),210,4,blue,digit,roof);
  h+=text(X(2),210,8,60,blue);
  if(t>=roof)h+=num(X(1),132,2,green,roof,a[2]);
  if(three)h+=text(X(0),282,1,60,navy)+text(X(1),282,2,60,navy)+seg(166,320,410,320,navy,4)
   +num(X(1),360,2,green,left,must);
  if(t>=must)h+=text(242,440,'2 ＜ 6',50,green);
  return h+(done?line(480,'第 17、18 页　做一做',38,green,660,440):'')
 }
 function recap(n,t){
  const {yes:Y,time:T}=cues(n,t);
  if(n===38)return threeRules(t);
  const rules=['从最左边分起，不够分就看前两位','分到哪一位，就写在哪一位的上面','每次剩下的，都要比份数小'];
  if(n===25){
   const fix=Y('上面的数'),cross=Y('说明')&&!fix,q=fix?2:1,r=14-q*6;
   let h=line(23,'第三件　剩下的要比份数小',44,blue)
    +pathD('M173 228Q202 201 201 148H391','none',navy,5)+seg(201,299,391,299,navy,4)
    +text(147,192,6,61,red)+text(296,192,'1 4',60,blue)+text(296,262,fix?'1 2':'　6',60,navy)
    +lit1(330,106,67,71)+text(330,106,q,60,fix?green:red)+text(330,341,r,60,green)
    +text(480,192,'要分的',33,blue)+text(480,262,'分掉的',33,navy)+text(480,341,'还剩的',33,green)
    +text(716,126,'14 分成 6 份',42,navy)+text(716,245,r+(fix?'＜':'＞')+'6',71,fix?green:red)
    +text(716,358,fix?'每份分 2':'还能再分 1',43,fix?green:navy)
    +line(452,fix?'14 － 12 ＝ 2':'14 － 6 ＝ 8',47,navy);
   if(cross)h+=seg(301,78,360,132,red,7)+seg(360,78,301,132,red,7);
   return h
  }
  const active=n===34?-1:n===37?2:['三十六','二百五十六','一百四十八'].filter(Y).length-1;
  const headline=n===34?'除数是一位数的除法，记住三件事':'第'+'一二三'[n-35]+'件　'+rules[n-35];
  let h=line(-25,headline,42,navy);
  const scales=[0,1,2].map(i=>active<0?1:active===i?1.12:.94);
  let edge=12;
  for(const [j,[num,div]] of [[36,2],[256,2],[148,6]].entries()){
   const st=steps(num,div),z=scales[j],on=active===j,mid=edge+146*z;
   edge+=292*z;
   const x=i=>-53+39*(i+3-String(num).length),y=i=>43*i;
   const first=st[0].i,look=on&&n===35,write=on&&n===36,check=on&&n===37;
   const both=look&&j===2&&Y('就看前两位');
   const focus=look||write?1:check?Y('最后剩四')?5:3:-1;
   const name=(r,s)=>g(text(91,y(r),s,25,navy),focus<0||focus===r?1:.5);
   let a=line(-44,num+'÷'+div+'＝'+Math.floor(num/div)+(num%div?'……'+num%div:''),32,blue,0,275);
   if(look)a+=lit1(x(0)+(both?19.5:0),43,both?76:36,38);
   if(both)a+=box(x(0)-19,23,77,40,'none',red,6,2);
   if(write){
    const cue=j===2?'所以二写在':j?'~所以一写在':'所以一写在';
    const f=smooth((t-T(cue))/.65),u=x(first);
    a+=lit1(u,43*(1-f),36,38)+arrow(u+20,42,u+20,1,red,2.5);
    if(j===2)a+=pathD('M-69 -18h32v36h-32Z','none',blue,2,'5 4')
   }
   if(check&&Y('剩二')){
    const last=Y('最后剩四'),merged=Y('合成二十八')&&!last;
    a+=lit1(x(last?2:1)+(merged?19.5:0),y(last?5:3),merged?76:36,38)
   }
   a+=pathD('M'+(x(0)-34)+' 64Q'+(x(0)-21)+' 47 '+(x(0)-22)+' 21H47','none',navy,3)
    +text(x(0)-54,43,div,36,red)+name(1,'要分的')
    +[...String(num)].map((v,i)=>text(x(i),43,v,35,blue)).join('');
   for(const [k,{i,q,prod,r}] of st.entries()){
    const row=2*k+2,last=k===st.length-1;
    a+=text(x(i),0,q,35,green)+name(row,'分掉的')
     +[...String(prod)].reverse().map((v,b)=>text(x(i-b),y(row),v,35,navy)).join('')
     +seg(x(0)-22,y(row)+21,47,y(row)+21,navy,3);
    if(r||last)a+=text(x(i),y(row+1),r,35,green);
    if(!last)a+=text(x(i+1),y(row+1),st[k+1].digit,35,blue);
    a+=name(row+1,last?r?'余数':'分完了':'要分的')
   }
   const note=look?j===2?both?'看前两位':'不够分':'够分':write?j===1?'写在百位':'写在十位':
     check&&Y('二比六')?Y('四也比六')?'2＜6　4＜6':'2＜6':'';
   if(note)a+=text(0,st.length===3?336:277,note,32,green);
   if(check&&Y('就是余数'))a+=box(55,195,72,40,'none',green,9,3);
   h+=put(mid,238-124*z,a,z,active<0||on?1:.37)
  }
  return h
 }
 // 看百位，再看前两位。方格只给得数的首位，不先写出答案。
 function placesLesson(n,t){
  const {yes:Y,time:T}=cues(n,t);
  const sums=[[327,4],[325,5],[848,6],[349,7]];
  if(n===72){
   if(!Y('先看'))return lit1(450,235,454,112)+text(450,235,'商＝得数',77,navy);
   let h=line(37,'商＝得数',48,green);
   if(Y('得数是几位数'))h+=line(131,'得数是几位数？',47,navy)
    +list(4,i=>put(119+i*220,201,vertical(...sums[i],-1),.96));
   if(Y('在每道题'))h+=list(4,i=>text(119+i*220,346,'□ 位数',36,blue));
   if(Y('再动笔'))h+=line(442,'再动笔算'+(Y('算完')?'，算完要验算':''),44,green);
   return h
  }
  const pair=n===73,enough=n===80,from=Y(enough?'从百位':'从十位'),done=Y(pair?'得数都是':'得数是');
  const ids=pair?[0,1]:[enough?2:3];
  const swap=(w,next)=>(T(w)+T(next))/2;
  const active=!pair?ids[0]:Y('从十位')?+(t>=swap('从十位','得数都是')):
    Y('要看前两位')?+(t>=swap('要看前两位','从十位')):
    Y('分成四份')?+Y('五份'):Y('百位都是')?+(t>=swap('百位都是','分成四份')):+Y('第二题');
  const both=pair&&Y('要看前两位')||n===85&&Y('不够分')&&t>T('不够分')+.45;
  const compare=Y(pair?'都不够分':enough?'够分':'不够分');
  let h=line(-14,'得数是几位数？',48,blue);
  ids.forEach((id,j)=>{
   const [v,b]=sums[id],on=id===active,mid=pair?235+430*j:450;
   const showBox=from&&(!pair||!j||active===1);
   let a=list(3,i=>text(-35+i*52,-52,'百十个'[i],26,blue));
   if(on&&!from)a+=lit1(both?-9:-35,50,both?98:46,47);
   a+=vertical(v,b,-1);
   if(showBox)a+=box((enough?-35:17)-20,-21,40,40,on?'#ffe58a':'white',green,4,3);
   h+=put(mid,180,g(a,on||done?1:.56),1.43);
   if(compare)h+=text(mid,347,String(v)[0]+(enough?' ＞ ':' ＜ ')+b+(enough?'，够分':'，不够分'),39,navy)
  });
  if(from)h+=line(449,(enough?'从百位写起':'从十位写起')+(done?(enough?'，得数是三位数':pair?'，得数都是两位数':'，得数是两位数'):''),43,green);
  return h
 }
 function draw(n,t){
  if([72,73,80,85].includes(n))return placesLesson(n,t);
  if(n===23)return whyDivide(n,t,256,2,'二百五十六','平均分给');
  if(n===24)return whyDivide(n,t,148,6,'一百四十八','平均分给');
  if(n===25||n>=34&&n<=38)return recap(n,t);
  if(large.has(n))return largeColumn(large.get(n),t);
  if(n===3)return pack(t);
  if(n===12||n===13)return checkTitle()+checkIntro(n,t,256,2,'每个年级','每个年级 128 篇','有 2 个年级');
  if(n===29)return remainder(t);
  if([30,31,32,33,22].includes(n))return checkTitle()+fruitCheck(n,t);
  if(n===8)return placeValues(t);
  if(n===9)return house(t);
  if(n>=17&&n<=20)return fourSteps(n,t);
  if(checks.has(n))return checkTitle()+verify(n,t);
  const p=plans.get(n),f=focus(p,t);
  if(divisorBeat(n,t))f.col='outside';
  return seg(501,9,501,482,'#c9dcef',2)
    +'<g data-side="rods">'+rodsFor(p,t,f)+'</g>'
    +'<g data-side="column">'+column(p,t,f)+'</g>'
 }
 return {large,plans,checks,calculations,draw,has:n=>large.has(n)||[3,8,9,17,18,19,20,22,23,24,25,34,35,36,37,38,72,73,80,85].includes(n)||plans.has(n)||checks.has(n),pauses:()=>[]}
})();
const filmLength=n=>D[n].d;
function audioPosition(n,t){return t}
