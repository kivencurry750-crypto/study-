const line=(y,s,z=40,c=ink,x=450,width=825)=>text(x,y,s,Math.min(z,width/Math.max(1,[...String(s)].reduce((a,b)=>a+(/[0-9a-zA-Z. ]/.test(b)?.64:1),0))),c);
const tile=(x,y,w,h,active=false)=>box(x-w/2,y-h/2,w,h,active?'#fff5ca':'#f1f8ff',active?sun:'#a6cbea',13,2);
const tag=(x,y,s,w=182,lit=false,z=34)=>tile(x,y,w,z+31,lit)+line(y,s,z,lit?red:navy,x,w-12);
const frames=(count,y=287,h=112,w=840,lit=-1)=>list(count,i=>tile(450+w*((i+.5)/count-.5),y,w/count-11,h,i===lit));
const bead=(x,y,c=aqua,r=9)=>dot(x,y,r,c)+dot(x-.27*r,y-.32*r,.28*r,'#ffffffaa');
function cues(n,t){
 const r=D[n],s=r.s,d=r.d;
 function time(a){
 if(typeof a==='number')return a;
 if(!a)return 0;
 let k=a[0]==='~'?s.lastIndexOf(a.slice(1)):s.indexOf(a);
 return k<0?d*.82:r.times[k]
 }
 const yes=a=>t>=time(a);
 const prog=(a,b=d)=>smooth((t-time(a))/Math.max(.08,time(b)-time(a)));
 const show=(a,body)=>yes(a)?body:'';
 const say=(a,b)=>yes(a)&&!yes(b);
 const write=(y,parts,z=42)=>terms(parts.map(v=>typeof v==='string'?[v]:[v[1],+yes(v[0]),v[2]||red,+(yes(v[0])&&t<time(v[0])+.48)]),y,z);
 return {s,d,time,yes,prog,show,say,write,B:r.board}
}
function share(count,groups,f,y=128,to=287,w=810,unit='格',lit=false){
 return groupsOf(count,groups,f,'十',1,y,to)
}
function grid(rows,y=230,w=830,h=82,lit=()=>false,z=34,header=false){
 return rows.map((row,j)=>row.map((s,i)=>{
 let a=w/row.length,x=450+(i-(row.length-1)/2)*a,b=y+(j-(rows.length-1)/2)*h,on=lit(i,j);
 return box(x-a/2,b-h/2,a,h,on?gold:!j&&header?sky:'white','#9bbbd1',0,2)+line(b,s,z,on?red:navy,x,a-9)
 }).join('')).join('')
}
function promptGrid(n,y=242,z=37){
 const rows=D[n].board.split('<br>').map(r=>r.split(/　+/));
 return rows.map((row,j)=>row.map((s,i)=>tag(450+(i-(row.length-1)/2)*850/row.length,y+(j-(rows.length-1)/2)*119,s,850/row.length-13,false,z)).join('')).join('')
}
const stick=(bundle=true,c='#cd7a22')=>bundle?list(10,i=>seg((i-4.5)*2.4,-30+i%3,(i-4.5)*2.4,29+i%3,c,1.8))+box(-14,-6,28,12,paper,red,2,1):seg(0,-28,0,28,c,4);
function rods(num,groups,f,ones=f,y=135,b=282,w=825){
 let tens=num/10|0,lo=num%10,per=Math.floor(tens/groups),r=Math.floor(lo/groups),size=Math.min(1,w/groups/(per*30+r*12+18));
 return frames(groups,b,96,w,f===1&&ones===1?0:-1)+list(tens+lo,i=>{
 let single=i>=tens,k=single?i-tens:i,j=k%groups,v=smooth((single?ones:f)*((single?lo:tens)+1)-k);
 let x=450-(tens*33+lo*16)/2+(single?tens*33+16*k+8:33*k+16);
 let u=450+w*((j+.5)/groups-.5)+size*(-(per*30+r*12)/2+(single?per*30+12*(k/groups|0)+6:30*(k/groups|0)+15));
 return put(mix(x,u,v),mix(y,b,v),stick(!single,v===1?green:'#bd7822'),mix(1,size,v))
 })
}
function groupsOf(count,groups,f,unit='十',change=1,y=138,b=288,bars=false){
 let per=count/groups,cols=Math.min(10,per),dist=Math.min(36,760/groups/cols),src=Math.min(20,count),old=Math.floor(count/10);
 const piece=(v,higher=false)=>put(0,0,rodPiece('一十百千'.indexOf(unit)+Number(higher),v>0&&v<1),Math.min(.82,dist/42,count>20?.46:.88));
 return frames(groups,b,94,830,f===1?0:-1)+g(list(old,i=>put(450+(i-(old-1)/2)*48,y,piece(0,true))),1-change)+list(count,i=>{
 let j=i%groups,k=i/groups|0,v=smooth((count+4)*f-i<0?0:((count+4)*f-i)/5),q=change;
 let x=450+(i%src-(src-1)/2)*Math.min(36,740/src),a=y+((i/src|0)-(Math.ceil(count/src)-1)/2)*34;
 let end=450+830*((j+.5)/groups-.5)+dist*((k%cols)-(cols-1)/2);
 return put(mix(mix(450+((i/10|0)-(old-1)/2)*48,x,q),end,v),mix(mix(y,a,q),b+((k/cols|0)-(Math.ceil(per/cols)-1)/2)*30,v),piece(v),mix(bars?.8:1,1,v),i<old*10?q:1)
 })
}
const building=(name,c=blue)=>pathD('M-65 -30L0 -78L65 -30Z',c,navy)+box(-54,-30,108,86,sky,navy,3)+box(-16,18,32,38,c,navy,1)+text(0,-4,name,23,navy);
const flower=seg(0,0,0,16,green,3)+list(5,i=>put(0,0,rotate(dot(0,-6,5,paper),72*i)))+dot(0,0,4,sun)+pathD('M-9 13H9L6 24H-6Z','#d49153',navy,1);

// 单根、整捆、百根箱和十箱装。中心对齐，按可用宽度缩放。
const roles=['#2f62d0','#d1482f','#3f9f8f'];
function rodPiece(p,hot=false){
 const c=hot?roles[1]:'#b8732c';
 if(!p)return seg(0,-23,0,23,c,5);
 if(p===1)return stick(true,c);
 const crate=box(-22,-18,44,39,'#f7c788',c,4,2)+list(10,i=>seg(-18+i*4,-23-i%3,-18+i*4,-15,c,2.7))+box(-21,-11,42,26,'#fff0cb','none',2)+text(0,2,'100',18,c);
 if(p===2)return crate;
 return box(-28,-36,56,72,'#fff1d0',c,4,2)+list(10,i=>put(i%2?12:-12,-26+13*(i>>1),crate,.45))
}
function rodNumber(num,x,y,w=500,z=1){
 const items=[...String(num)].flatMap((d,i,a)=>Array(+d).fill(a.length-i-1));
 const space=p=>[15,36,51,64][p],width=items.reduce((a,p)=>a+space(p),0);
 let u=-width/2;
 return put(x,y,items.map(p=>{const x=u+space(p)/2;u+=space(p);return put(x,0,rodPiece(p))}).join(''),Math.min(z,w/Math.max(width,1)))
}
function factPair(left,right,y=45){
 return [[left,250,0],[right,650,1]].map(([s,x,j])=>oval(x,y,183,35,'none',roles[j],4)+line(y,s,34,roles[j],x,320)).join('')
}
