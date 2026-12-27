// 每个商位依次记录落数、写商、写积、写差的时刻。中间差为零时不写。
function steps(num,div){
 let rem=0,arr=[],ds=String(num);
 for(let i=0;i<ds.length;i++){
 let high=rem,part=high*10+Number(ds[i]),q=Math.floor(part/div);
 rem=part%div;
 if(q||arr.length||i===ds.length-1)arr.push({i,q,part,high,prod:div*q,r:rem,power:ds.length-i-1,digit:+ds[i]})
 }
 return arr
}
function vertical(num,div,progress=99,opts={}){
 const ds=String(num),len=ds.length,arr=steps(num,div),x=i=>(i-(len-1)/2)*52+17,y=k=>k*50;
 let out='',now=opts.hot||'',gridMode=opts.blanks;
 function draw(i,j,v,key,visible=true,clr=navy){
 let hot=now===key||now===key+':'+i||(j===0&&opts.flash===i),X=x(i),Y=y(j);
 if(!visible&&gridMode)return box(X-19,Y-19,38,38,'white',blue,2,2);
 return visible?(hot?oval(X,Y,22,23,gold,j===0?roles[2]:key==='div'?roles[1]:roles[0],3):'')+text(X,Y,v,42,j===0?roles[2]:key==='div'?roles[1]:key==='num'?roles[0]:clr):''
 }
 if(opts.guide)out+=list(len,i=>text(x(i),-49,'千百十个'[4-len+i],27,blue)+(i?seg(x(i)-26,-25,x(i)-26,y(arr.length*2+1)+24,'#bad6ed',2,'5 6'):''));
 if(opts.bracket!==false)out+=pathD('M'+(x(0)-44)+' 77q17 -19 17 -52H'+(x(len-1)+31),'none',navy,3);
 if(opts.divisor!==false)out+=draw(-1,1,div,'div');
 for(let i=0;i<len;i++)if(i<(opts.digits??len))out+=draw(i,1,ds[i],'num');
 arr.forEach(({i,q,prod,r},k)=>{
 // 简写：商仍占位，省去减零的两行，下一位落到余数身旁。
 let b=4*k,j=2*(opts.compact?arr.slice(0,k).filter(v=>v.q).length:k)+2;
 if(k&&!(opts.compact&&!q&&!r&&progress>=b+4))out+=draw(i,j-1,ds[i],'drop'+k,progress>=b,blue);
 out+=draw(i,0,q,'q'+k,progress>=b+1,green);
 if(opts.compact&&!q&&progress>=b+4)return;
 let str=String(prod);
 for(let a=0;a<str.length;a++)out+=draw(i-str.length+1+a,j,str[a],'m'+k,progress>=b+2+a*.08);
 if(progress>=b+2||gridMode)out+=seg(x(Math.min(i-String(arr[k].part).length+1,k?i:0))-26,y(j)+25,x(len-1)+27,y(j)+25,navy,3);
 if(r||k===arr.length-1)out+=draw(i,j+1,r,'r'+k,progress>=b+3,r&&k===arr.length-1?red:navy)
 });
 return out
}
function divisionAt(x,y,num,div,p=99,opts={},z=1){
 return put(x,y,vertical(num,div,p,opts),z)
}
function timesFor(n,t,events){
 const c=cues(n,t),times=events.map(v=>v===null?Infinity:typeof v==='number'?v:c.time(v)),done=times.filter(v=>v<=t).length-1;
 const part=k=>smooth((t-times[k])/.21);
 let p=done<0?-1:done+Math.min(.99,Math.max(0,(t-times[done])*.87));
 let hot=done>=0?['drop','q','m','r'][done%4]+(done>>2):'';
 return {times,p,hot,part}
}
function mult(q,div,count=99,carry=[],blanks=false,extra=0,add=0){
 let s=String(q),m=String(q*div),x=i=>53-50*i,prod=0,out='',shift=0;
 out+=list(s.length,i=>text(x(i),0,s[s.length-1-i],42,green))+text(x(0),58,div,42)+text(x(s.length),58,'×',39)+seg(x(s.length)-24,96,82,96);
 for(let i=0;i<m.length;i++){
 let a=(+(s[s.length-1-i]||0))*div+prod;
 prod=Math.floor(a/10);
 if(count>=i+1)out+=text(x(i),133,a%10,43,blue);
 else if(blanks)out+=box(x(i)-20,112,40,42,'none',blue,2,2);
 if(prod&&i+1<s.length&&carry[i])out+=g(text(x(i+1)+8,74,prod,23,red),carry[i])
 }
 if(extra&&add>=1)out+=text(x(0),190,extra,42,red)+text(x(m.length-1),190,'＋',38)+seg(x(m.length-1)-31,218,82,218)+list(m.length,i=>add>=2+i?text(x(i),251,String(q*div+extra).split('').reverse()[i],42,green):'');
 return out
}
const placeName=k=>['个','十','百','千'][k];
// 只为要继续乘的数位记进位。按原声中“写…进…”的字时刻显示。
function carryAt(n,t,markers){
 const {time:T,prog:P}=cues(n,t);
 return markers.slice(0,-1).map((mark,i)=>{
   const start=T(mark),used=T(markers[i+1]);
   const pos=D[n].s.indexOf('进',D[n].times.findIndex(v=>v>=start));
   const show=D[n].times[pos];
   return show>=start&&show<used&&t>=show?1-P(used,used+.55):0
 })
}
// 高位留在各份中，剩下的小棒拆开再逐轮分。验算沿相反方向合回去。
function splitPanel(num,div,k,f,split=1,unused=false,mark=false,merge=0,add=0){
 const arr=steps(num,div),{part,high,power,q,digit}=arr[k],cols=div<=4?div:Math.ceil(div/2),w=536/cols;
 const cy=j=>div<=4?268:218+92*Math.floor(j/cols),cx=j=>278+(j%cols-(cols-1)/2)*w;
 const sizes=[13,34,50,63],span=l=>arr[l].q*sizes[arr[l].power];
 const total=arr.slice(0,k+1).reduce((r,a,l)=>r+span(l),0),z=Math.min(1,(w-22)/Math.max(1,total));
 const dest=(j,l,u)=>cx(j)+z*(-total/2+arr.slice(0,l).reduce((r,a,i)=>r+span(i),0)+(u+.5)*sizes[arr[l].power]);
 const across=Math.min(14,Math.max(1,part)),rows=Math.ceil(part/across),step=Math.min(42,492/across),scale=Math.min(.89,step/sizes[power],97/rows/65);
 const src=i=>[278+(i%across-(Math.min(across,part-across*Math.floor(i/across))-1)/2)*step,96+(Math.floor(i/across)-(rows-1)/2)*Math.min(56,97/rows)];
 let out='',x0=i=>278+(i-(high+digit-1)/2)*Math.min(52,480/(high+digit));
 const combined=(j,l,u,x,y,size)=>{
   const p=arr[l].power,dx=Math.min(49,497/Math.max(1,arr[l].q*div)),dy=215+(k/2-l)*72;
   return put(mix(x,278+(u*div+j-(arr[l].q*div-1)/2)*dx,merge),mix(y,dy,merge),rodPiece(p),mix(size,Math.min(1,dx/sizes[p]),merge))
 };
 for(let j=0;j<div;j++){
   out+=g(tile(cx(j),cy(j),w-7,84,mark&&j===0),1-merge);
   for(let l=0;l<k;l++)out+=list(arr[l].q,u=>combined(j,l,u,dest(j,l,u),cy(j),z))
 }
 if(power)out+=rodNumber(num%10**power,278,160,485,.42);
 if(high)out+=g(list(high,i=>put(x0(i),95,rodPiece(power+1),Math.min(.78,9/(high+digit)))),1-split);
 for(let i=0;i<part;i++){
   let [x,y]=src(i),converted=i<high*10,j=i%div,u=Math.floor(i/div);
   if(high){x=mix(x0(converted?Math.floor(i/10):i-high*10+high),x,split);y=mix(95,y,split)}
   const m=i<q*div?smooth(((q*div+2)*f-i)/3):0;
   if(i<q*div)out+=g(combined(j,k,u,mix(x,dest(j,k,u),m),mix(y,cy(j),m),mix(scale,z,m)),converted?split:1);
   else out+=put(mix(x,278+(i-q*div-(part-q*div-1)/2)*22,add),mix(y,72,add),rodPiece(power,mark),mix(scale,.8,add),converted?split:1)
 }
 return out
}
// 当前位的落数、写商、写积和写差时刻控制教具、圈注和四步条。
function drawDivision(n,t,num,div,events,answer,unit='',opts={}){
 const {time:T,yes:Y,prog:P,d}=cues(n,t),arr=steps(num,div),len=String(num).length;
 const clock=events.map(x=>x===null?Infinity:T(x));
 let k=0;
 for(let j=1;j<arr.length&&4*j<clock.length;j++)if(t>=(opts.start?.[j]??clock[j*4]))k=j;
 const {i,part,q,prod,r,power,high,digit}=arr[k],base=4*k;
 let [drop,write,mul,sub]=clock.slice(base,base+4);
 const start=opts.start?.[k]??drop,until=Number.isFinite(write)?write:d;
 const breakEnd=high&&!opts.opened?Math.min(until,start+Math.max(.3,(until-start)*.48)):start;
 const shareAt=opts.share??(k?Math.max(breakEnd,Math.min(until,drop+(until-drop)*.48)):breakEnd);
 const split=high&&!opts.opened?P(start,breakEnd):1,f=until<=0?1:P(shareAt,until);
 const multAt=opts.mul??(Number.isFinite(mul)?Math.max(write,mul-Math.min(1.3,(mul-write)*.65)):Infinity);
 const minusAt=opts.sub??(Number.isFinite(sub)?Math.max(mul,sub-Math.min(.92,(sub-mul)*.63)):Infinity);
 const active=t>=minusAt?2:t>=multAt?1:k&&t<shareAt?3:0;
 const p=base+(t>=sub?3:t>=mul?2.3:t>=write?1:t>=drop?0:-1);
 const z=len===4?.83:len===3?.99:1.19,top=len===4?78:len===3?78:106,mid=697;
 const x=j=>17+(j-(len-1)/2)*52,y=j=>50*j,row=(opts.compact?arr.slice(0,k).filter(v=>v.q).length:k)*2+1;
 const [B,R,G]=roles;
 let rings='',labelAt=(j,s,c)=>text((852-mid)/z,y(j),s,23/z,c);
 function mark(j,end,val,c){
  const half=(String(val).length-1)*26;
  rings+=oval(x(end)-half,y(j),half+22,23,'none',c,3.5)
 }
 let u=['个一','个十','个百','个千'][power],note='';
 if(active===3){
  mark(1,i,digit,B);
  if(t>=drop){
   rings+=arrow(x(i)+24,74,x(i)+24,y(row)-23,B,3);
   mark(row,i,part,B)
  }else if(high)mark(row,i-1,high,G);
  note=high?high+'个'+'一十百千'[power+1]+' 换成 '+high*10+u:'落下 '+digit;
  if(t>=drop&&split>.85)note=(high?high*10+' ＋ '+digit+' ＝ ':'')+part+u
 }else if(active===0){
  if(t>=drop||!k)mark(row,i,part,B);
  if(t>=write)mark(0,i,q,G);
  note=part+u+' ÷ '+div+(t>=write?'，每份 '+q+u:'');
  if(high&&split<.9)note=high+'个'+'一十百千'[power+1]+' 换成 '+high*10+u
 }else if(active===1){
  mark(0,i,q,G);mark(1,-1,div,R);
  if(t>=mul)mark(row+1,i,prod,B);
  note='商 '+q+' × 除数 '+div+(t>=mul?' ＝ '+prod:'')
 }else{
  mark(row,i,part,B);mark(row+1,i,prod,R);
  rings+=labelAt(row,'要分的',B)+labelAt(row+1,'分掉的',R);
  if(t>=sub&&(r||k===arr.length-1))mark(row+2,i,r,G);
  note=part+' － '+prod+(t>=sub?' ＝ '+r+(k===arr.length-1&&r?'（余数）':''):'')
 }
 const reveal=answer!=null&&Y(answer),rem=num%div;
 const board=num+'÷'+div+'＝'+(reveal?Math.floor(num/div)+(rem?'……'+rem:'')+unit:'____');
 let art=opts.circles?circleGroups(num,div,k,split,f):splitPanel(num,div,k,f,split,false,t>=write);
 let column=vertical(num,div,p,{guide:true,compact:opts.compact,flash:q===0&&t>=write&&t-write<1.25&&Math.sin((t-write)*13)>0?i:-1});
 return art+put(mid,top,column+rings,z)+line(30,note,32,active===1?R:navy,278,520)
  +stepStrip(active)+line(461,board,36,B,278,510)
}
function stepStrip(active){
 return [...'商乘减落'].map((s,j)=>box(46+j*119,369,99,48,j===active?'#ffe27a':'white',j===active?roles[1]:'#c7d3ea',12,j===active?4:2)+text(95+j*119,392,s,31,j===active?roles[1]:'#788ba3')).join('')
}
function checkWork(n,t,num,div,markers,plus=[],end=null,options={}){
 const {time:T,yes:Y,prog:P}=cues(n,t),q=Math.floor(num/div),r=num%div,places=String(q).length;
 const times=markers.map(T),count=times.filter(Y).length,sum=plus.filter(Y).length;
 const done=count>=times.length,finished=Y(end??markers.at(-1)),last=steps(num,div).length-1;
 const merged=options.merge??P(0,Math.max(.25,Math.min(1.5,times[0]*.62)));
 const back=plus.length?P(plus[0],end??plus.at(-1)):0;
 const regroup=r?back:done?P(times.at(-1),times.at(-1)+.46):0;
 let art=g(splitPanel(num,div,last,1,1,false,true,merged,back),1-regroup)+g(rodNumber(num,278,212,492,1.45),regroup);
 const [B,R,G]=roles;
 let who=Math.min(places-1,times.filter(a=>t>a+.65).length);
 const carry=carryAt(n,t,markers);
 const ix=53-50*who;
 let marks='';
 if(!done){
   marks=oval(ix,0,23,25,'none',G,4)+oval(53,58,23,25,'none',R,4);
   if(count>who)marks+=oval(ix,133,23,24,'none',B,4)
 }else if(sum&&r){
   marks=oval(53,190,23,23,'none',R,4)
 }else{
   const h=(String(q*div).length-1)*25;
   marks=oval(53-h,133,24+h,24,'none',B,4)
 }
 let eq=merged<.95?'每份 '+q+'，共 '+div+' 份':'商 '+q+' × 除数 '+div+(done?' ＝ '+q*div:'');
 let note=merged<1?'把 '+div+' 份合回去':r&&sum?q*div+' ＋ '+r+(finished?' ＝ '+num:''):done?(r?'还有 '+r+' 根':'正好是被除数 '+num):div+' × '+String(q).at(-who-1);
 // 写全"几×几＋进位＝几，写几进几"（原来把进位小字的透明度当成了进几，会写错）
 if(!done&&merged>=1){
   const dg=+String(q).at(-who-1),cin=Math.floor((q%10**who)*div/10**who),v=div*dg+cin,last=who===places-1;
   note=div+' × '+dg+(cin?' ＋ '+cin:'')+(count>who?' ＝ '+v+'，写 '+(last?v:v%10+(v>=10?' 进 '+Math.floor(v/10):'')):'')
 }
 return art+line(30,'验算',33,B,278)+line(397,eq,33,navy,278,528)+line(459,note,34,G,278,510)
 +put(721,101,mult(q,div,count,carry,false,r,sum)+g(marks,merged>=.95?1:0),1.23)
}
function manyDiv(pairs,boxes=0,zoom=.92,y=110){
 return pairs.map(([num,gp],i)=>divisionAt(450+(i-(pairs.length-1)/2)*850/pairs.length,y,num,gp,0,{blanks:i<boxes},zoom)).join('')
}
function perColumn(n,t,num,div,k,stepsText,answer=null){
 let events=Array(4*k).fill(0).concat(stepsText);
 return drawDivision(n,t,num,div,events,answer,'',{start:[0,0,0]})
}
function verify(n,t,num,div,markers,plus,done){
 let {time:T,yes:Y,d}=cues(n,t),r=num%div,q=num/div|0;
 if(!r)return checkWork(n,t,num,div,markers);
 let add=T(plus),full=T(done),prod=markers||[add*.5,add*.65,add*.8];
 let a=checkWork(n,t,num,div,prod,[add,full,full+.15,full+.3],full);
 return a+Scheck();
 function Scheck(){return Y('~比')?tag(403,47,r+'＜'+div,130,true,30):''}
}
// 按指定数量圈组（每班、每盏、每种商品），保留组外余数。
function circleGroups(num,div,k,split,f,sticks=false){
 const {part,high,q,power}=steps(num,div)[k],cols=q>5?Math.ceil(q/2):Math.max(1,q),rows=Math.ceil(q/cols),dx=524/cols,dy=90;
 const x=j=>281+(j%cols-(cols-1)/2)*dx,y=j=>rows>1?220+dy*(j/cols|0):274;
 const token=(x,y,large=false,lit=false)=>put(x,y,rodPiece(power+Number(large),lit),Math.min(power?.58:.43,part>20?.32:.58,dx/(div+1)/(power?44:13)));
 let out=power?rodNumber(num%10**power,278,145,481,.4):'';
 if(!q&&k)out+=rodNumber(num-part*10**power-num%10**power,278,252,450,.9)+line(329,'每份分不到 1 个'+('一十百千'[power]),27,navy,278,490);
 out+=g(list(high,i=>token(280+(i-(high-1)/2)*48,89,true)),1-split);
 for(let j=0;j<q;j++){
 let m=smooth(f*(q+1)-j);
 out+=g(tile(x(j),y(j),dx-9,89,j===0),m)
 }
 let srcCols=Math.min(20,part);
 for(let i=0;i<part;i++){
 let j=i/div|0,u=i%div,move=j<q?smooth(f*(q+1)-j):0,converted=i<high*10;
 let X=281+((i%srcCols)-(srcCols-1)/2)*Math.min(25,482/srcCols),Y=68+(i/srcCols|0)*22;
 let targetX=x(j)+(u-(div-1)/2)*Math.min(power?36:15,dx/(div+1)),targetY=y(j);
 if(converted){X=mix(280+((i/10|0)-(high-1)/2)*48,X,split);Y=mix(89,Y,split)}
 out+=g(token(mix(X,targetX,move),mix(Y,targetY,move),false,j>=q&&f===1),converted?split:1)
 }
 return out
}
