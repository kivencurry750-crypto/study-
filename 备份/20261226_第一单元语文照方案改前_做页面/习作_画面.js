const drawZ=grad('shoot','bce876 7ecb40 428f34')+grad('whitebud','b6dc78 f9fae6 f9faf2')+grad('glass','f3fafc caf1f5 96d2dc');
const pen=(d,c=green,w=3)=>p(d,'none',c,w);
const photo='<image x="-81.5" y="-126" width="163" height="252" href="桃花原照"/>';
// 叶尖和纸上的刻度共用坐标。管状叶两侧较暗，沿叶身留一道高光。
function shoots(today=false){
 const tip=today?-122:-88;
 function tube(x,y,w,bend){
  const mid=x*.44+bend;
  return p(`M${-w} 18Q${mid-w*.8} ${y*.47} ${x} ${y}Q${mid+w*.8} ${y*.47} ${w} 18Z`,'#67af43','#448638',1.3)
   +pen(`M-2 14Q${mid-2} ${y*.47} ${x} ${y+6}`,'#a7db68',2.6)
 }
 return tube(-28,-76,6,-3)+tube(18,tip,7,0)
}
function onion(today=false,paperOn=false,line2=false,measure=false,original=true){
 return (paperOn?box(-100,-140,200,268,'#fff','#d3caba',5):'')+e(0,120,103,12,'#dbc8af','none',0,.42)
 +p('M-71 9L-59 106Q0 129 59 106L71 9Z',pigment('glass'),'#75adbd',2,.73)+e(0,10,71,14,'#ecfaff','#8cbac2',2)
 +shoots(today)
 +p('M-7 1Q-4 9 0 6L7 1Q5 30 9 65Q8 73 0 73Q-10 73 -9 65Q-6 28 -7 1Z',pigment('whitebud'),'#97b076',1.4)
 +pen('M-3 9Q2 15 5 7M-4 32L-5 63','#fff',2)
 +rep(11,i=>{const x=i-5;return pen(`M${x*1.35} 72q${2*x+3} 5 ${2*x} 12t${x*.8-2} ${10+i%4*3}`,'#ab8243',1.35)})
 +p('M-66 57Q0 79 66 57L59 105Q0 129 -59 105Z','#7dcdd9','none',0,.35)+e(0,57,65,9,'#c4f1f2','#7bbac6',1,.6)+pen('M-71 9Q0 38 71 9','#74a9b7',2)+pen('M-52 28L-46 89','#fff',5)
 +(paperOn&&original?pen('M-14 -88H67','#b95838',3):'')+(line2?pen('M-14 -122H67',red,3):'')+(measure?pen('M50 -122H62M56 -122V-88M50 -88H62',red,2.8):'')
}
// 指尖原点，食指伸直，另外三指弯曲。手腕和袖口延伸到白板下边。
function touch(x,y,z,up){
 const skin='#ffdbb9',edge='#995e48';
 let a=p('M45 290L48 139Q21 119 22 92L8 82Q-4 76 1 65Q5 59 14 62L32 74L1 13Q-4 2 6 0Q14 -2 19 10L45 54Q47 37 62 43Q71 45 73 56Q90 50 98 71Q115 67 118 86L118 113Q117 135 102 144L114 290Z',skin,edge,2)
 +pen('M45 54L58 77Q66 89 77 80L73 56M77 80Q84 96 98 89L98 71M98 89Q108 101 117 93M32 74Q58 83 57 104M42 125Q56 133 68 132',edge,2)
 +p('M32 160Q76 170 114 156L129 344H19Z','#87bccc','#477f91',2)+pen('M33 173Q76 182 113 169','#e6f2f0',4);
 return put(a,x,y+(1-up)*(580-y),z)
}
const labels=['名称','样子','颜色','气味','其他'];
function record(n,t){
 const {on,show,focus}=cues(n,t),peach=n<19,blank=n===21;
 let a=box(10,10,980,536,'#fffefa','#a9c9c6',32,3)+e(952,45,10,10,'#e4d6bb','#af9363',3);
 let fields=peach?['桃花',D[14].s,'粉红','淡淡的清香',D[17].s]:blank?Array(5).fill('____'):(D[19].b+'\n'+D[20].b).split('\n').map(v=>v.slice(3));
 a+=blank?box(42,63,240,420,'white','#d1dabd',6):peach?put(photo,161,268,1.52):put(onion(false,n===20&&on('画了')),159,271,1.2);
 let y=60;
 let hot=n===12?focus(labels.map(k=>[k,k]).concat([['填的是','桃花']])):'';
 const steps=[['小葱'],['葱白','叶子','顶上','摸着'],['葱白','叶子'],['一点儿'],['昨天']];
 fields.forEach((txt,i)=>{
  let z=peach?29:31,cols=peach?18:17;
  a+=tx(labels[i]+'：',308,y,z,hot===labels[i]?red:green,'start');
  let shown=txt;
  if(!peach&&!blank){
   if(n===19&&i>=2)shown='';
   else if(n!==20||i>=2)shown=(txt.match(/[^，。]+[，。]?/g)||[]).map((v,j)=>on(steps[i][j]||steps[i][0])?v:'').join('')
  }
  rep(Math.ceil(txt.length/cols),j=>{
   let part=shown.slice(j*cols,(j+1)*cols);
   if(part)a+=tx(part,403,y,z,hot===part?red:ink,'start');
   y+=peach?48:53;return ''
  });
  y+=peach?10:22;
 });
 return a
}
function miniCard(full){
 return box(-177,-116,354,232,'#fffefa','#9db9af',12)+box(-163,-90,117,181,'#fff','#d4daca',7)+(full?put(onion(),-105,0,.51):'')+labels.map((v,j)=>tx(v+'：____',-29,-80+j*40,24,green,'start')).join('')
}
function frame(n,t){return '<defs>'+drawZ+'</defs>'+plants(n,t)}
function plants(n,t){
 const {s,b,on,show,f,idx,focus,paper,rows,layout}=cues(n,t),empty=['',12],page=(k,mark,links=[])=>paper(mark+' '+D[k].s,links);
 const center=a=>rows(a,43,24,914,505,55,'block'),card=(v,y=278)=>tx(v,500,y,53,green);
 const ref=(k,mark,words)=>page(k,mark,words.map(w=>[w,w]));
 if(n===1)return tx('习作',500,114,52,green)+show('第十二页',tx('12',922,494,33,green))+show('我的植物',tx('我的植物'+(on('朋友')?'<tspan fill="'+red+'">朋友</tspan>':'朋友'),500,264,74));
 if(n===2)return box(261,54,478,284,'#fff','#d4c7b4',9)+put(shoots(),474,299,2)+show('线',pen('M451 123H616',red,5))+e(500,333,284,37,'#d6f5f8','#7aaaba',4,.9)+show('变化',card(b[0],470));
 if(n===3||n===4)return layout(n===3?page(4,'①'):ref(4,'①',['一种','走近它','了解它']),n===3?'':wash(0,65,165,38)+put(onion(),0,-10,.9),n===3?[0]:[]);
 if(n===5){
  const tree=pen('M0 91L0 -52L42 -85M1 -32L-49 -81','#875f41',13)+rep(12,i=>pen('M0 -52Q'+(i-6)*22+' -143 '+(i-6)*18+' '+(36-i%4*18),'#86b85e',8));
  const pot=p('M-63 6H63L49 89H-49Z','#d59469')+pen('M0 6V-61',green,5)+rep(7,i=>put(e(0,-23,15,27,'#efa7ac'),0,-65,1,i*360/7))+e(0,-65,14,14,gold);
  return put(tree,289,244,1.4)+show('家里',put(pot,700,245,1.35))+show('家里',card(b[0],454))
 }
 if(n===6||n===7||n===8||n===9){
  let pic=onion();
  if(n===6)pic+=show('根',ring(0,85,37,20))+show('白白',ring(0,36,25,37))+show('绿叶',ring(-4,-49,41,51));
  if(n===7||n===8)pic+='<path d="M2 0Q9 -46 18 -88" pathLength="1" stroke-dasharray="'+f(n===7?'从下':'钻出来',1.8)+' 1" stroke="'+red+'" stroke-width="3" fill="none"/>';
  if(n===8)pic+=show('下边',pen('M-2 -14H12',red))+show('上越细',pen('M10 -64H18',red))+show('尖尖',ring(18,-88,10));
  if(n===9)pic+=on('杯口')?ring(0,10,75,17):'';
  const spec={6:['小葱',[['远看','远看'],['白白',' → 下白，'],['绿叶','上绿',green]]],7:['哪儿','从下'],8:[[[0,'近看 → '],['下边','下粗，'],['上越细','上细，'],['顶上','顶上尖',red]]],9:[[['摸','摸 → '],['滑滑','叶子滑滑的',green]],[['闻','闻 → '],['一点儿','一点儿葱味',green]]]}[n];
  return layout(empty,pic,spec,457,43,268,283)+(n===9&&!on('凑到')?touch(256,219,1.45,f('轻轻',.5)):'')
 }
 if(n>=10&&n<=12){
  if(n===12)return record(n,t);
  let [a,h]=page(11,'②',n===11?[['记录卡','记录卡']]:[]);
  return a+put(record(n,t),135,h+40,.73)+(n===10?tx(b[0],500,h+16,28,green):'')
 }
 if(n>=13&&n<=18){
  const other=n>=16,words=other?17:14;
  let hd=page(words,other?'其他：':'样子：',({14:[['花骨朵儿','花骨朵儿'],['花瓣儿','一个花瓣儿挨着一个花瓣儿'],['圆形','圆形']],15:[['没开','胀鼓鼓的'],['开了','围成圆形']],17:[['只开花','观赏桃花']],18:[['结果','结出的果实']]})[n]||[]);
  let pic=photo;
  if(n===14)pic+=on('已经绽放')?'<circle cx="-6" cy="17" r="27" fill="none" stroke="#fff575" stroke-width="3" pathLength="1" stroke-dasharray="'+f('花瓣儿',2)+' 1"/>':ring(-15,-108,16);
  if(n===15)pic+=ring(-15,-108,16)+show('开了',ring(-6,17,27));
  return layout(hd,pic,({13:['哪两种'],15:['没开','开了',[['颜色','颜色：'],['粉红','粉红',red]],[['气味','气味：'],['清香','淡淡的清香',green]]],16:['哪些事'],18:['问清楚']})[n]||[],407,44,180,265)
 }
 if(n<=21)return record(n,t);
 if(n>=22&&n<=24){
  let [a,h]=paper('③ '+D[23].s+'\n④ '+D[24].s,(n===23?['借助记录卡','让更多的人了解它']:n===24?['再','看一看','摸一摸','闻一闻']:[]).map(k=>[k,k]));
  return a+(n===22?card(b[0],392):put(miniCard(true),500,h+(545-h)/2,1.13))
 }
 if(n===25||n===40){
  const [a,h]=n===25?empty:page(40,'③',[['昨天晚上','昨天晚上'],['今天早上','今天早上'],['长高','长高了一截']]);
  let step=(544-h)/2;
  return a+[0,1].map(i=>show(i?'今天':n===25?0:'昨天',put(onion(!!i,true,false,i&&n===40&&on('长高'),n!==40||on('画了')),303,h+step*(i+.5),step/282)+show(i?'今天':'昨天',tx(n===25?b[i]:i?'今天早上':'昨天晚上',504,h+step*(i+.5),n===25?49:38,green,'start')))).join('')
 }
 if(n===26)return layout(empty,onion(true,true,false,true),[[['补了','其他（补记）：',green]],[['补了','今天叶尖高出线一截。']]],384,46,300,310);
 if(n===27||n===28)return layout(n===27?page(28,'⑤'):ref(28,'⑤',['观察','感受到的']),n===27?'':onion(true,true),n===27?['一起']:[],392,47,275,314);
 if(n===29)return layout(empty,onion(true,true,false,true),['看到','盼着'],397,43,278,290);
 if(n===30)return center([[[0,'嫩绿　',green],['顶上尖','顶上尖',green]],'怎么放']);
 if(n===31)return tx(b[0],500,100,55,green)+show('小葱的',tx('小葱的叶子',83,322,48,ink,'start'))+show('嫩绿',tx('嫩绿嫩绿的，',323,322,48,green,'start')+pen('M406 145L420 274','#bc9252'))+show('顶上',tx('顶上尖尖的。',611,322,48,red,'start')+pen('M588 145L698 274','#bc9252'));
 if(n===32)return layout(paper(D[31].b.split('\n')[1]),'',['怎么知道','请暂停']);
 if(n===33||n===34||n===35||n===38||n===39){
  let hd=page(n===38||n===39?n:34,n===38?'①':n===39?'②':'',n===38?[['小葱','小葱']]:n===35?[[0,'轻轻一碰'],['凑到','凑到杯口']]:n===39?[['下边','下边粗'],['越往上','越往上越细'],['尖尖','尖尖的']]:[]);
  if(n===33)return layout(hd,'',[[[0,'看 → 摸'],['闻到',' → 闻',green]]]);
  if(n===35)return layout(hd,'',[[[0,'滑滑的 → '],[0,'轻轻一碰',red],[0,'，叶子滑滑的。']],[['凑到','一点儿葱味 → 我把鼻子'],['凑到','凑到杯口',red],['凑到','，闻到了一点儿葱味。']]]);
  const cy=(hd[1]+550)/2,scale=(543-hd[1])/270;
  const pic=onion()+(n===38?'':on('杯口')?ring(0,10,76,16):on('手指')?'':show('顶上',ring(18,-88,13)))+(n===39?'<path d="M2 0Q9 -46 18 -88" pathLength="1" stroke-dasharray="'+f('下边',2)+' 1" stroke="'+red+'" stroke-width="3" fill="none"/>':'');
  return hd[0]+put(pic,456,cy,scale)+(n!==38&&!on('鼻子')?touch(456+scale*10,cy-37*scale,scale*.96,f('手指',.63)):'')
 }
 if(n===36)return tx(b[0],500,102,62,green)+['开头','观察','发现','结尾'].map((v,i)=>put(box(-94,-48,188,96,'#eef6ef','#bed8c5')+tx(v,0,0,39,green),173+i*218,256)).join('')+show('明早',card(b[1],430));
 if(n===37)return tx(b[0],500,272,83,ink);
 if(n<=43){
  const hd=page(41,'④',n===43?[['又画','又画了一条线'],['小葱','小葱，小葱'],['超过','？']]:[]);
  return layout(hd,n===42?'':onion(true,true,n===43||on('又画')),n===42?['哪儿']:n===43?[[['还问','④ 跟朋友说话'],['盼着',' → 写出盼望',red]]]:[],370,42,275,300)
 }
 if(n===44){
  let k=on('第三段')?40:on('第二段')?39:38;
  const hd=page(k,'①②③'[k-38],[['开头','你猜着了吗'],['第二段','下边粗'],['往上','越往上越细'],['摸一摸','轻轻一碰'],['闻一闻','闻到'],['昨天','昨天晚上'],['今天','今天早上']]);
  return layout(hd,'',['开头','第二段','第三段','新发现'],0,39)
 }
 if(n===45)return layout(empty,miniCard(false),['圈出','写成一段','开头'],440,44);
 if(n<=47)return layout(n===46?page(47,'⑥'):ref(47,'⑥',['读给同学听','同一种植物','交流']),'',n===46?[0]:[]);
 return card(b[0],94)+show('同一种',put(miniCard(true),262,284,1.18)+put(miniCard(true),736,284,1.18))+show('新发现',card(b[1],476))
}
