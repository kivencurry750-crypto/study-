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
 let hot=now===key||now===key+':'+i,X=x(i),Y=y(j);
 if(!visible&&gridMode)return box(X-19,Y-19,38,38,'white',blue,2,2);
 return visible?(hot?box(X-23,Y-22,46,44,gold,'none',6):'')+text(X,Y,v,42,hot?red:clr):''
 }
 if(opts.guide)out+=list(len,i=>text(x(i),-49,'百十个'[3-len+i],27,blue)+(i?seg(x(i)-26,-25,x(i)-26,y(arr.length*2+1)+24,'#bad6ed',2,'5 6'):''));
 if(opts.bracket!==false)out+=pathD('M'+(x(0)-44)+' 77q17 -19 17 -52H'+(x(len-1)+31),'none',navy,3);
 if(opts.divisor!==false)out+=draw(-1,1,div,'div');
 for(let i=0;i<len;i++)if(i<(opts.digits??len))out+=draw(i,1,ds[i],'num');
 arr.forEach(({i,q,prod,r},k)=>{
 let b=4*k,j=2*k+2;
 if(k)out+=draw(i,j-1,ds[i],'drop'+k,progress>=b,blue);
 out+=draw(i,0,q,'q'+k,progress>=b+1,green);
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
const placeName=k=>['个','十','百'][k];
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
function chunk(k,col=0){
 if(k===1)return stick(true,col?green:'#c67d24');
 return stick(false,col?green:'#d8822b')
}
// 左侧教具，余下的一捆展开为十根，十颗一排的珠子按数位换档。
function splitPanel(num,div,k,f,split=1,beads=num>=100,mark=false){
 let arr=steps(num,div),part=arr[k],{power,high,digit,q,r}=part,groups=Math.min(div,div>8?5:div>6?4:div>4?3:div),rows=Math.ceil(div/groups),w=538/groups,h=rows===1?128:102,
 base=rows===1?306:243,cy=j=>base+Math.floor(j/groups)*h,cx=j=>283+(j%groups-(groups-1)/2)*w;
 let body='',colors=['#d98936',aqua,blue],ds=String(num);
 let src=(index,total)=>[283+(index%10-(Math.min(10,total)-1)/2)*45,120+((index/10|0)-(Math.ceil(total/10)-1)/2)*(beads?Math.min(24,128/Math.max(1,Math.ceil(total/10)-1)):21)];
 let token=(x,y,p,lit=0,z=1)=>put(x,y,beads?bead(0,0,lit?red:colors[p],9):chunk(p,lit),z);
 let unitW=Math.min(42,(w-20)/Math.max(1,arr.slice(0,k+1).reduce((s,a)=>s+a.q*(beads?1:a.power?1:.44),0)));
 function dest(j,level,id){
 let off=arr.slice(0,level).reduce((s,a)=>s+a.q*(beads?1:a.power?1:.44),0),step=beads||arr[level].power?1:.44;
 return [cx(j)-w/2+12+(off+(id+.5)*step)*unitW,cy(j)+7]
 }
 for(let j=0;j<div;j++){
 body+=tile(cx(j),cy(j),w-8,h-10,mark&&j===0);
 for(let l=0;l<k;l++)body+=list(arr[l].q,i=>token(...dest(j,l,i),arr[l].power,0,Math.min(1,unitW/(beads?20:30))))
 }
 let higher=high*10,all=part.part;
 if(beads)body+=list(3,i=>label(96+184*i,32,['百','十','个'][i],26,colors[2-i],1,+(power===2-i)));
 if(high)body+=g(list(high,i=>token(...src(i,high+digit),power+1,1)),1-split);
 for(let i=0;i<all;i++){
 let [x,y]=src(i,all),[ox,oy]=src(i<higher?i/10|0:high+i-higher,high+digit);
 if(high){x=mix(ox,x,split);y=mix(oy,y,split)}
 let v=i<q*div?smooth((f*(q*div+2)-i)/3):0;
 let [u,b]=dest(i%div,k,i/div|0),scale=beads?1:all>10?.30:.9;
 if(v)body+=token(x,y,power,0,scale).replace('<g opacity="1"','<g opacity=".10"');
 body+=g(token(mix(x,u,v),mix(y,b,v),power,v>0&&v<1||mark&&i>=q*div,mix(scale,Math.min(1,unitW/(beads?20:30)),v)),i<higher?split:1)
 }
 if(power>0){
 let low=Number(ds.slice(-power));
 for(let e=0;e<power;e++){
 let number=Math.floor(low/10**e)%10;
 body+=list(number,i=>token(520-i*23,173-e*25,e,0,beads?.85:.35))
 }
 }
 return body
}
function drawDivision(n,t,num,div,events,answer,unit='',opts={}){
 let {yes:Y,time:T,prog:P}=cues(n,t),{times,p,hot}=timesFor(n,t,events),arr=steps(num,div);
 let k=Math.max(0,arr.filter((a,j)=>j*4<events.length&&t>=(opts.start?.[j]??times[j*4])).length-1),v=arr[k],i=k*4;
 let start=opts.start?.[k]??times[i],end=times[i+1],middle=Number.isFinite(end)?end:Math.max(start+.1,D[n].d);
 let split=v.high?P(start,Math.min(middle,start+Math.max(.4,(middle-start)*.4))):1;
 let f=P(v.high?start+(middle-start)*.38:start,middle);
 if(middle<=0)f=split=1;
 let reveal=answer!==null&&Y(answer),total=Math.floor(num/div),rem=num%div;
 let a=(opts.circles?circleGroups(num,div,k,split,f,num<100):splitPanel(num,div,k,f,split,num>=100,p>=i+1))+divisionAt(724,num>99?77:109,num,div,p,{guide:true,hot},num>99?.94:1.15);
 let board=num+'÷'+div+'＝'+(reveal?total+(rem?'……'+rem:'')+unit:'____');
 let str=split<.99&&v.high?v.high+'个'+placeName(v.power+1)+'和'+v.digit+'个'+(v.power?placeName(v.power):'一'):p<i+1?v.part+'个'+(v.power?placeName(v.power):'一')+'÷'+div:p<i+2?v.part+'÷'+div+'　商'+v.q+'（'+placeName(v.power)+'位）':p<i+3?v.q+'×'+div+'＝'+v.prod:v.part+'－'+v.prod+'＝'+v.r;
 a+=line(466,board,37,blue,282,515)+line(417,str,30,p>=i+1?green:navy,282,515);
 return a
}
function checkWork(n,t,num,div,markers,plus=[],end=null){
 let {time:T,yes:Y}=cues(n,t),q=num/div|0,r=num%div,amount=a=>a.reduce((v,h,i)=>Y(h)?i+1+Math.min(.92,(t-T(h))*.95):v,0);
 let count=amount(markers),sum=amount(plus);
 const finished=Y(end??markers.at(-1)),product=q+'×'+div+(Y(markers.at(-1))?'＝'+(num-r):'');
 let body=divisionAt(219,94,num,div,99,{guide:true},.94)+seg(422,67,422,434,'#b3cee9',3,'6 7')
  +line(38,'验算',34,blue,650)+put(650,r?89:111,mult(q,div,count,carryAt(n,t,markers),false,r,sum),r?.98:1.08);
 if(r)return body+line(396,product,34,blue,650,407)
  +line(455,sum?num-r+'＋'+r+(finished?'＝'+num:''):'',36,green,650,407);
 if(num<100){
   const ones=q%10*div,carry=Math.floor(ones/10),write=T(markers[0]),finish=T(markers[1]);
   const first=D[n].s.indexOf('得'),show=D[n].times[first];
   const next=D[n].times[D[n].s.indexOf('，',D[n].s.indexOf(markers[0]))+1];
   body+=line(317,t>=show?q%10+'×'+div+'＝'+ones+(t>=write?'，写'+ones%10:'')+(Y('进')?'进'+carry:''):'',30,navy,650,422)
    +line(378,t>=next?Math.floor(q/10)+'×'+div+'＋'+carry+(t>=finish?'＝'+Math.floor(num/10):''):'',32,navy,650)
 }
 return body+line(453,product,38,green,650,405)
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
 const {part,high,q,r,power}=steps(num,div)[k],cols=Math.min(5,Math.max(1,q)),rows=Math.ceil(q/cols),dx=524/cols,dy=108;
 const x=j=>281+(j%cols-(cols-1)/2)*dx,y=j=>rows>1?227+dy*(j/cols|0):274;
 const token=(x,y,large=false,lit=false)=>sticks?put(x,y,stick(large,lit?red:'#ba7327'),large?.85:.49):bead(x,y,lit?red:[sun,aqua,blue][power+Number(large)],8);
 let out=line(32,power?'十位':'个位',28,blue,278);
 if(power===1&&num%10)out+=list(num%10,i=>sticks?put(90+25*i,151,stick(false),.49):bead(90+25*i,151,sun,8));
 
 out+=g(list(high,i=>token(280+(i-(high-1)/2)*48,89,true)),1-split);
 for(let j=0;j<q;j++){
 let m=smooth(f*(q+1)-j);
 out+=g(tile(x(j),y(j),dx-9,89,j===0),m)
 }
 let srcCols=Math.min(20,part);
 for(let i=0;i<part;i++){
 let j=i/div|0,u=i%div,move=j<q?smooth(f*(q+1)-j):0,converted=i<high*10;
 let X=281+((i%srcCols)-(srcCols-1)/2)*Math.min(25,482/srcCols),Y=80+(i/srcCols|0)*22;
 let targetX=x(j)+(u%3-1)*Math.min(24,dx/4),targetY=y(j)+(Math.floor(u/3)-(Math.ceil(div/3)-1)/2)*(sticks?35:23);
 if(sticks){targetX=x(j)+(u-(div-1)/2)*Math.min(power?36:15,dx/(div+1));targetY=y(j)}
 if(sticks&&power)X=281+(i-(part-1)/2)*39;
 if(converted){X=mix(280+((i/10|0)-(high-1)/2)*48,X,split);Y=mix(89,Y,split)}
 out+=g(token(mix(X,targetX,move),mix(Y,targetY,move),sticks&&power===1,j>=q&&f===1),converted?split:1)
 }
 return out
}
