const prompts=['去哪儿？','为什么推荐？','可以做什么？'];
function landscape(right,t,signs=false,highlight=''){
 if(right){
  const labels=[['杜鹃花',-236,91,-8,17],['香樟',-72,121,-8],['棕榈树',219,86,5]];
  return art('口语右图')+(signs?labels.map(([name,x,y,r,tilt=0])=>{
   const w=name.length*17+10;
   return g(box(-w/2,-13,w,26,'#fff2cc','#936338',3,1.4)+tx(name,0,0,16,'#603d1d','middle',700),xy(x,y,1,r)+' skewX('+tilt+')')
  }).join(''):'')
 }
 const water=rep(4,i=>{
  const q=(t*.32+i*.25)%1;
  return p('M'+(11-q*236)+' '+(53+q*134)+'q11 3 27 -1','none','#fff',2.4,.86*Math.sin(q*Math.PI))
 });
 return art('口语左图')+water+({山:ring(-135,-47,149,56),溪:ring(-124,104,112,39),花:ring(124,121,136,54)}[highlight]||'')
}
function frame(n,t){
 const {s,on,show,paper,rows,focus}=cues(n,t);
 const title=(v,y=63,z=47)=>tx(v,500,y,z,green);
 const note=(id,links=[])=>paper(D[id].s,links);
 const promptRows=(y,step,keys)=>prompts.map((q,i)=>{
  if(!on(keys[i]))return '';
  const cy=y+step*i;
  return box(127,cy-44,746,88,'#f4f9f3','#cedfd3',19)+tx(i+1,184,cy,38,green)
    +tx(q,244,cy,43,ink,'start')+p('M540 '+(cy+20)+'h281','none','#a1bcb0',2)
 }).join('');
 if(n===101)return title('口语交际',100)+tx('春游去哪里',500,244,86)
   +show('推荐',tx('推荐一个地方',289,408,47,green))+show('商量',tx('和同学商量',733,408,47,green));
 if(n===102||n===4)return note(4,n===4?['去哪儿','为什么推荐','哪些活动'].map(k=>[k,k]):[])[0]
   +art('口语左图',268,365,.73)+art('口语右图',732,365,.73);
 if(n===104)return title('推荐')+show('觉得',tx('把你觉得好的地方介绍给大家。',500,138,40))
   +promptRows(245,113,prompts);
 if(n===105||n===108){
  const right=n===108;
  return title(right?'右图':'左图',42,40)+put(landscape(right,t,right&&on('牌子'),
    right?'':focus([['青山','山'],['小溪','溪'],['黄花','花']])),500,311,1.17)
 }
 if(n===106||n===109){
  const right=n===109;
  const answers=right?[
    [['去植物园','去植物园。']],
    [['树的种类','树的种类多，'],['牌子','牌子上写着树的名字。']],
    [['认一认','认一认树，'],['比比','比比谁记住的多。']]
  ]:[
    [['去山里','去山里的小溪边。']],
    [['溪水','溪水清清的，'],['黄花','黄花开了一大片。']],
    [['沿着','沿着小溪散步，'],['看花','看花，'],['画画','画画。']]
  ];
  const active=prompts.findLastIndex(q=>on(q));
  return put(landscape(right,t,right),254,279,.78)+prompts.map((q,i)=>{
   const y=25+173*i,hot=active===i;
   return box(507,y,467,161,hot?'#fff6dc':'#f6faf5',hot?'#ebbc74':'#d6e5da',18)+tx(q,531,y+34,35,hot?red:green,'start')
    +(!on(answers[i][0][0])?p('M532 '+(y+107)+'h402','none','#a1bcb0',2):
      answers[i].map(([k,v],j)=>show(k,tx(v,531+(j===2?93:0),y+(j?126:79),32,ink,'start'))).join(''))
  }).join('')
 }
 if(n===107||n===110){
  const [a,h]=paper(s,[],true,36);
  return a+put(landscape(n===110,t,true),500,(h+548)/2,(542-h)/400)
 }
 if(n===111)return title('为什么推荐？',97)+tx('“那里特别好玩。”',500,253,58)
   +show('不知道',tx('好玩在哪儿？',500,410,51,red));
 if(n===12||n===113)return note(12,[[0,'理由']])[0]
   +rows(n===12?[[[0,'为什么推荐？',green]]]:[[['有什么','那里有什么？',green]],[['做什么','去了能做什么？',green]]],40,146,920,341,55,'center');
 if(n===114)return title('最后去哪儿呢？',87)+put(note(21)[0],0,168);
 if(n===21||n===116){
  const words=['小组讨论','全班交流','投票'];
  const keys=n===21?['分组讨论','全班交流','投票']:['小组','全班交流','投票'];
  const step=keys.findLastIndex(k=>on(k));
  return (n===21?note(21,keys.map(k=>[k,k]))[0]:title('一起商量',88))
   +words.map((v,i)=>{
    const x=179+321*i;
    return show(keys[i],art('口语_'+v,x,322,.505)+tx((i+1)+'　'+v,x,474,38,step===i?red:green))
   }).join('')
   +show('一两个地方',tx('选出一两个地方',500,530,32,green))
 }
 if(n===117||n===17||n===119){
  const a=note(17,n===17?[['耐心','耐心听别人讲完'],['不打断','不打断']]:[])[0];
  return a+art('口语_小组讨论',290,319,.87)
   +rows(n===119?[[[0,'等他说完再问',green]],[['你推荐','你推荐植物园，']],[['那里','那里离学校远吗？']]]:n===117?[[['会说','会说']],[['会听','还要会听',green]]]:[[[0,'先听完',green]]],580,140,387,350,41,'center')
 }
 if(n===120)return title('轮到你了',51,45)+promptRows(150,103,[0,0,0]);
 return title('推荐一个地方',54)+promptRows(163,111,['去哪儿','为什么推荐','可以做什么'])
  +show('听别人',tx('听别人说，要耐心听完。',500,503,42,green))
}
