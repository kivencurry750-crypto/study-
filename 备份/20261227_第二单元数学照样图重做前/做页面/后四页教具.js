// 课本第23页简式。商的0照写，中间不减0，末位不够分直接作余数。
function simpleRows(num,div){
 let width=String(num).length,align=(s,i)=>String(s).padStart(i+1).padEnd(width),steps1=steps(num,div);
 let rows=[align(num/div|0,width-1),String(num)],keys=[steps1.map((e,i)=>4*i+1),[0]];
 steps1.forEach(({q,prod,i,r},k)=>{
  if(!q)return;
  rows.push(align(prod,i));keys.push([k*4+2]);
  let next=steps1.find((v,j)=>j>k&&v.q);
  if(next){
   rows.push(align(next.part,next.i));
   keys.push([...String(next.part)].map((v,j)=>r&&j===0?4*k+3:4*steps1.indexOf(next)))
  }else{
   rows.push(align(num%div,width-1));keys.push([i===width-1?4*k+3:4*(steps1.length-1)])
  }
 });
 return {div,rows,keys,given:rows.map((s,i)=>i===1?s:s.replace(/\d/g,'□'))}
}
function simple(num,div,p=99,blank=false,guide=true){
 let {rows,keys}=simpleRows(num,div),width=rows[1].length,x=i=>(i-(width-1)/2)*52+17;
 let body=vertical(num,div,-1,{guide:false});
 if(guide)body+=list(width,i=>text(x(i),-51,'千百十个'[4-width+i],27,blue)+(i?seg(x(i)-26,-23,x(i)-26,rows.length*50-25,'#c3d8ee',2,'5 6'):''));
 rows.forEach((s,j)=>{
  if(j===1)return;
  let k=0;
  [...s].forEach((v,i)=>{
   if(v===' ')return;
   let a=keys[j][k++]??keys[j][0],hot=Math.floor(p)===a;
   body+=p>=a?label(x(i),j*50,v,42,hot?red:j?navy:green,1,+hot,46):blank?box(x(i)-19,j*50-19,38,38,'white',blue,2,2):''
  });
  if(j&&j%2===0&&(blank||p>=keys[j][0]))body+=seg(x(Math.max(0,s.search(/\d/)-1))-25,j*50+25,x(width-1)+26,j*50+25,navy,3)
 });
 return body
}
function rowDiv(pairs,blanks=0,y=123,z=.92){
 return pairs.map(([v,b],i)=>put(450+(i-(pairs.length-1)/2)*850/pairs.length,y,simple(v,b,0,i<blanks,false),z)).join('')
}
// 数位盘。未轮到的珠子留在原位，余珠按十颗一行换开。
function trays(v,b,k,f=0,split=1,lit=false){
 const arr=steps(v,b),{power,part,q,digit,high}=arr[k],levels=String(v).length,colors=[sun,aqua,blue,'#9454a3'];
 let cols=b<=4?b:b<=6?3:b<=8?4:5,w=544/cols,rows=Math.ceil(b/cols),r=Math.min(8,(w-12)/levels/5.5);
 const cx=j=>280+w*(j%cols-(cols-1)/2),cy=j=>rows>1?222+99*(j/cols|0):274;
 // 按每行实际珠数居中，四份时给最外侧两列留出边距。
 if(b===4)r=Math.min(r,(w-24)/levels/6.6);
 const column=(j,h)=>cx(j)+(w-(b===4?24:8))*(.5-(h+.5)/levels);
 const dest=(j,h,i)=>{
  const col=column(j,h);
  const count=b===4?Math.min(3,Math.floor(v/b/10**h)%10-3*Math.floor(i/3)):3;
  return [col+(i%3-(count-1)/2)*r*2.1,cy(j)-6+Math.floor(i/3)*r*2.12]
 };
 const src=(h,i)=>[280+(levels-1-2*h)*68+(i%5-2)*22,86+Math.floor(i/5)*23];
 let body=list(levels,h=>label(src(h,2)[0],32,'个十百千'[h],27,colors[h],1,+(h===power)));
 body+=list(b,j=>tile(cx(j),cy(j),w-7,90,lit&&j===0)+list(levels,h=>text(column(j,h),cy(j)-29,'个十百千'[h],17,colors[h]))+list(k,l=>list(arr[l].q,i=>bead(...dest(j,arr[l].power,i),colors[arr[l].power],r))));
 for(let h=0;h<power;h++)body+=list(Math.floor(v/10**h)%10,i=>bead(...src(h,i),colors[h]));
 if(high)body+=g(list(high,i=>bead(...src(power+1,i),colors[power+1])),1-split);
 let u=part>40?6:part>30?7:9;
 for(let i=0;i<part;i++){
  let swapped=i<high*10,[x,y]=src(power+Number(swapped),swapped?Math.floor(i/10):i-high*10);
  if(high){
   let sx=power===1?215:350;
   x=mix(x,sx+(i%10-4.5)*23,split);y=mix(y,65+Math.floor(i/10)*u*2.25,split)
  }
  let [a,h]=dest(i%b,power,Math.floor(i/b)),m=i<q*b?smooth((f*(q*b+1)-i)/2):0;
  if(m)body+=g(bead(x,y,colors[power],u),.14);
  body+=g(bead(mix(x,a,m),mix(y,h,m),m>0&&m<1||lit&&i>=q*b?red:colors[power],mix(u,r,m)),swapped?split:1)
 }
 return body
}
function columnScene(n,t,v,b,k,unit=''){
 const {s,time:T,yes:Y,prog:P,d}=cues(n,t),a=steps(v,b)[k],{q,part,prod,r,power,high}=a;
 let find=(pattern,after,def)=>{
  let i=D[n].times.findIndex(x=>x>=after),m=i<0?null:s.slice(i).match(pattern);
  return m?D[n].times[i+m.index]:def
 };
 let drop=find(/落/,0,0),write=find(/补上零|写[一二三四五六七八九零]/,0,d*.55),mul=find(/乘|分掉|用掉|用去|减|正好|相减|分完|[一二三四五六七八九]{2}得/,write+.3,Math.min(d*.85,write+.55)),subtime=find(/剩|余|分完|没剩|相减得|减去|减完/,mul,Math.min(d*.94,mul+.6));
 let change=find(/换成|换开/,0,0),end=high?Math.min(write*.74,change+1.65):0;
 let f=P(end,write),p=4*k+(Y(subtime)?3:Y(mul)?2.3:Y(write)?1:Y(drop)?0:-1);
 let a1=trays(v,b,k,f,high?P(change,end):1,Y(write));
 let side=part+'个'+(power?'个十百千'[power]:'一')+' ÷ '+b;
 if(high&&!Y(end))side=high+'个'+'个十百千'[power+1]+' ＋ '+a.digit+'个'+(power?'十':'一');
 if(!q&&Y(drop))side=part?part+'＜'+b:'0÷'+b;
 if(Y(write))side='个十百千'[power]+'位商'+q;
 if(Y(mul))side=q+'×'+b+'＝'+prod;
 if(Y(subtime))side=part+'－'+prod+'＝'+r;
 if(D[n].id==='F52')side='0÷'+b+(Y('得零')?'＝0':'')+(Y(write)?'　'+'个十百千'[power]+'位商0':'');
 let ans=find(/商是|商为|商一百|商二百/,0,Infinity);
 return a1+put(722,75,simple(v,b,p),.94)+line(409,side,31,navy,280,530)+line(465,v+'÷'+b+'＝'+(Y(ans)?Math.floor(v/b)+(v%b?'……'+v%b:'')+unit:'____'),36,blue,280,535)
}
function verifyScene(n,t,v,b){
 let {s,time:T,yes:Y,d}=cues(n,t),q=Math.floor(v/b),r=v%b,m=T(s.includes('得')?'得':'~是'),a=T('加'),g=T('余数');
 const math=q+'×'+b+(Y(m)?'＝'+q*b:'');
 return put(710,80,simple(v,b),.94)+trays(v,b,steps(v,b).length-1,1,1,!Y(m))+line(408,'验　'+math,34,blue,280,530)+(r&&Y(a)?line(464,q*b+'＋'+r+(Y(a+.52)?'＝'+v:'')+(Y(g)?'　'+r+'＜'+b:''),32,green,280,530):'')
}
function timed(n,t,items,y=345,space=59,z=36){
 const {yes:Y}=cues(n,t);
 return items.map(([cue,s,c],i)=>Y(cue)?line(y+space*i,s,z,c||([blue,navy,green][i%3])):'').join('')
}
function pictureGrid(cols,count,draw,x=450,y=177,dx=80,dy=65){
 return list(count,i=>put(x+(i%cols-(cols-1)/2)*dx,y+((i/cols|0)-(Math.ceil(count/cols)-1)/2)*dy,draw(i)))
}
function quizCard(s,art=''){return title(s,art?62:212,45)+art}
function setQuiz(after,prompt,options,answer){
 lesson.q[prompt]=[options,answer,prompt+2,prompt+1,prompt+3];
 const seq=lesson.sequences['-1'];seq.splice(seq.indexOf(after)+1,0,prompt)
}
function textbook(end,ex,ch,key,title,pages){
 return {key,title,pages,topic:'做一做',end,ch,sequences:{'-1':Array.from({length:end},(_,i)=>i+1)},ex,wait:Object.fromEntries(ex.map(([i])=>[i,'我做好了，看讲解'])),q:{}}
}
function practiceBook(name,key,pg,ranges,extra,readCount={}){
 const ex=ranges.map(([a,b],i)=>[a,b,'第 '+(i+1)+' 题'+(key==='sx2-lx4'&&i===11?' ★ 选做':'')]);
 return {title:name,key,pages:pg,topic:name,end:0,q:{},wait:{},extra,ex,readCount,readFrames:ex.flatMap(([a])=>Array.from({length:readCount[a]||1},(_,j)=>a+j))}
}
function dotted(x,y,k,c=blue){
 return list(k,i=>bead(x+(i-(k-1)/2)*20,y,c,8))
}
function barParts(x,y,w,k,lit=0,z=42){
 return list(k,i=>box(x+i*w/k,y-z/2,w/k-2,z,i<lit?gold:sky,blue,3,2))
}
// 线段图上下括线，标注固定在对应区间中点。
function brace(x,y,w,s,up=false,c=blue,z=32){
 let h=up?-1:1,m=x+w/2;
 return pathD('M'+x+' '+y+'v'+h*6+'q0 '+h*9+' 12 '+h*9+'H'+(m-11)+'l11 '+h*9+'l11 '+(-h*9)+'H'+(x+w-12)+'q12 0 12 '+(-h*9)+'v'+(-h*6),'none',c,3)+text(m,y+h*49,s,z,c)
}
function pack(x,y,w,h,open=true){
 return box(x-w/2,y-h/2,w,h,open?'#fff6df':'#efc18d','#a67346',7,3)+(open?'':box(x-w/10,y-h/2,w/5,h,'#ffe8b8','none',0)+seg(x-w/2,y,x+w/2,y,'#ac7642',2))
}
function shareMarks(k,per,x,y,w,f,cols=per,color=aqua){
 return list(k,i=>tile(x+w*(i+.5)/k,y,w/k-10,97)+list(per,j=>{
 let v=smooth((f*(k*per+2)-j*k-i)/3),col=i+j*k;
 return bead(mix(x+w*(col%(k*cols)+.5)/(k*cols),x+w*(i+.5)/k+(j%cols-(cols-1)/2)*Math.min(24,(w/k-16)/cols),v),mix(y-157+(col/(cols*k)|0)*21,y+((j/cols|0)-(Math.ceil(per/cols)-1)/2)*20,v),color,9)
 }))
}
