const steps=['叫一声','说哪里不好','说怎么做'];
function speakers(n,t){
 const {s,on,idx,age,alive,focus}=cue(n,t);
 let i=[5,6,7].indexOf(n),lead=0;
 if(n===103){i=1;lead='男孩'}
 if(n===106)i=0;
 if(n===107||n===108)i=2;
 if(!alive||!on(lead))i=-1;
 const note={
  103:()=>focus([[0,'男孩是怎么说的？'],['指责','指责别人，听的人会不服气。']]),
  106:()=>focus([[0,'她说出了什么危险？'],['不过','她担心的是别人。']]),
  107:()=>focus([[0,'她怎么称呼这位同学？'],['真亲切','叫一声“小同学”，听着真亲切。'],['她担心','她担心的是小同学自己。']]),
  108:()=>focus([[0,'为什么更容易接受？'],['亲切','说话亲切，替他着想。']])
 };
 let a=n===8?readLine(n,t,s,16,46,40,24):center(note[n]?.()||'听听三位同学怎么劝',46,40,green);
 for(let j=0;j<3;j++){
   let x=180+j*320,hot=i===j,A=hot?age(lead):-1,q=pulse(A),v=B(j+5);
   let k=n===j+5?idx:-1;
   if(hot&&n>100){
     const keys={103:[['你怎么','你怎么'],['太不','太不'],['张口','']],106:[['你这样','你这样'],['有可能','有可能'],['她没有','']],107:[['小同学','小同学'],['听着',''],['扶手','扶手'],['没抓稳','没抓稳'],['你会','你会'],['她担心','']]}[n];
     const hit=keys&&focus(keys);k=hit?v.indexOf(hit):-1
   }
   let body=photo('口语_三位同学',x-97,302,194,241,[28+j*250,88,250,365])
     +box(x-144,96,288,190,hot?'#fff3c8':'#fffaf0',hot?'#ecaa54':'#e8d7b8',26,hot?4+q*3:2)
     +p('M'+(x-22)+' 282l23 23 19 -23',hot?'#fff3c8':'#fffaf0')
     +written(v,x-130,130,29,9,hot?k:-1,A);
   a+=g(enlarge(body,x,240,hot?1.05+.035*q:1),'',i<0||hot?1:.38)
 }
 return a
}
function advice(n,t){
 const {on,index,tile,age,s,idx,alive}=cue(n,t),road=n===112,example=road||n===114;
 const keys=road?['叫他','说哪里','说怎么']:n===114?['表哥','你已经','我们下楼']:n===111?['第一步','第二步','第三步']:[];
 const lines=road?['同学，先停一下！','你突然跑出去，司机来不及刹车，会撞到你的。','我们一起去前面走斑马线吧！']:['表哥，','你已经玩了几个小时，眼睛该累了。','我们下楼打一会儿球，好不好？'];
 let active=index(keys);
 if(n===111&&on('课本')||road&&on('再看'))active=-1;
 let a=example?photo(road?'口语_乱穿马路':'口语_表哥玩电脑',284,6,432):n===115?
   photo('口语_乱穿马路',55,5,425)+photo('口语_表哥玩电脑',520,5,425):
   photo('口语_滑扶手',24,10,420)+center('怎样劝告别人？',111,52,green,710,490)+center('分三步来说',203,43,ink,710,490);
 return a+steps.map((label,i)=>{
   const x=180+i*320,hot=active===i;
   let r=tile((i+1)+'　'+label,x,336,291,73,34,hot?age(keys[i]):-1);
   if(example){
     let v=lines[i],pos=s.indexOf(v),part=idx-pos;
     if(part>=0)r+=written(v,x-143,411,26,11,hot?part:-1,alive?t-D[n].c[idx]:-1,v.length,'',true)
   }else if(n===111&&on(keys[i]))r+=center(['亲切地叫他','替他想一想','给他一个建议'][i],448,36,ink,x,295);
   return r
 }).join('')+(n===115?center('选一种情况，照着三步劝一劝。',465,42,green):'')
}
function frame(n,t){
 const {s,paper,on,age,index,tile,focus}=cue(n,t);
 if([5,6,7,8,103,106,107,108].includes(n))return speakers(n,t);
 if([111,112,114,115].includes(n))return advice(n,t);
 if(n===1)return photo('口语_滑扶手',18,65,625)+center('口语交际',153,45,green,810,324)+tile('劝告',810,284,270,127,74,age('劝告'))+tx('第 27 页',810,423,35);
 if([101,3,102,19,23,113].includes(n)){
   let v={101:B(3),102:B(3),113:'怎么劝表哥呢？'}[n]||s;
   const [head,y]=paper(v,n===102?[[0,'往下滑'],['请他','劝他别这么做'],['劝告','']]:[],n!==102);
   return head+photo('口语_'+(n===19?'乱穿马路':n===23||n===113?'表哥玩电脑':'滑扶手'),12,y,976,545-y)
    +(n===102&&on('劝告')?tile('好好劝他',115,327,190,71,36,age('劝告')):'')
 }
 if(n===24||n===25)return center(B(n).split('\n')[0],268,50);
 if(n===26){
   let k=index([0,'第一句']);
   return center('说话的人在惦记谁？',66,46,green)+B(24).split('\n').slice(1).map((v,i)=>
    tile(v,500,171+200*i,906,87,37,k===1-i?age(i?0:'第一句'):-1)+
    (on(i?'关心':'我自己')?center(i?'关心表哥':'想自己玩',258+200*i,39,green):'')).join('')
 }
 const first=[104,11,105].includes(n);
 const keys=n===116?['语气','多替']:first?['口吻']:['对方'];
 let a=center(n===116?'回顾 · 怎样劝告别人？':'劝告小便条',60,48,green);
 for(let i=0;i<2;i++){
   if(first&&i)break;
   const y=first?212:168+i*136,num=i?14:11;
   let hot=n===116?index(keys)===i:(n===105||n===110)&&index(keys)===0&&i===+!first;
   a+=n===num?panel(44,y-57,912,114)+readLine(n,t,s,80,y,42,20):tile(B(num),500,y,883,106,40,hot?age(keys[n===116?i:0]):-1)
 }
 const msg={105:()=>focus([['说话的口气','口吻，就是说话的口气。'],['不要','好好说，别用批评人的口气。']]),110:()=>focus([['你要劝','对方，就是你要劝的那个人。'],['替他','替他想一想，他自己会怎么样？']])};
 return a+center(msg[n]?.()||'',433,44,green)
}
