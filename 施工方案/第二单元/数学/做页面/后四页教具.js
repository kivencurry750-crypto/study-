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
function trays(v,b,k,f=0,split=1,lit=false){
 return splitPanel(v,b,k,f,split,false,lit)
}
function columnScene(n,t,v,b,k,unit=''){
 const {s,time:T,yes:Y,prog:P,d}=cues(n,t),a=steps(v,b)[k],{q,part,prod,r,power,high}=a;
 let find=(pattern,after,def)=>{
  let i=D[n].times.findIndex(x=>x>=after),m=i<0?null:s.slice(i).match(pattern);
  return m?D[n].times[i+m.index]:def
 };
 let drop=find(/落/,0,0),write=find(/补上零|写[一二三四五六七八九零]/,0,d*.55),mul=find(/乘|分掉|用掉|用去|减|正好|相减|分完|[一二三四五六七八九]{2}得/,write+.3,Math.min(d*.85,write+.55)),subtime=find(/剩|余|分完|没剩|相减得|减去|减完/,mul,Math.min(d*.94,mul+.6));
 const ans=find(/商是|商为|商一百|商二百/,0,Infinity);
 const m=Math.max(write+.15,find(/得|分掉|用掉|用去/,mul,Math.min(d*.9,mul+.38))),sub=Math.max(m+.18,subtime);
 const ev=!q&& !/零乘|减零/.test(s)?[drop,write,null,null]:[drop,write,m,sub];
 return drawDivision(n,t,v,b,Array(k*4).fill(0).concat(ev),ans,unit,{start:[0,0,0,0],compact:true})
}
function verifyScene(n,t,v,b){
 const {s,time:T,d}=cues(n,t),r=v%b;
 const add=r?T('加'):Infinity,answer=r?Math.max(add+.35,T('~得')):T(s.includes('得')?'~得':'~是');
 const product=Math.min(answer,add,T('得')),times=Array(String(v-r).length).fill(product);
 return checkWork(n,t,v,b,times,r?[add,answer,answer,answer,answer]:[],answer)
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
 return list(k,i=>put(x+(i-(k-1)/2)*20,y,rodPiece(c===aqua?1:0),.52))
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
 return put(mix(x+w*(col%(k*cols)+.5)/(k*cols),x+w*(i+.5)/k+(j%cols-(cols-1)/2)*Math.min(24,(w/k-16)/cols),v),mix(y-157+(col/(cols*k)|0)*21,y+((j/cols|0)-(Math.ceil(per/cols)-1)/2)*20,v),rodPiece(color===aqua?1:2),.46)
 }))
}
