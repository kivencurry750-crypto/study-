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
 const {s,idx,on,show}=cues(n,t);
 const peach=[107,108,14,110,111,112,17,114].includes(n);
 const fields=peach?['桃花',D[14].s,'粉红','淡淡的清香',D[17].s]:
 ['小葱','葱白短，叶子下粗上细，顶上尖，摸着滑滑的。','葱白是白的，叶子嫩绿。','一点儿葱味。','昨天我在杯子后面贴了张纸，对着叶尖画了条线。'];
 const today=n===129&&on('叶尖')||n===130;
 const added=n===129&&on('新发现')||n===130;
 let active=-1;
 if(n===107)active=labels.findLastIndex(k=>on(k==='样子'?'样子#2':k));
 else if(n===127||n===128)active=labels.findLastIndex(k=>s.includes(k)&&on(k));
 else if(n===108)active=on('第二项')?1:0;
 else if(n===14||n===110)active=1;
 else if(n===111)active=on('第四项')?3:2;
 else if(n!==130)active=4;
 if(n===127||n===128){
  const words=n===127?[['小葱'],['葱白短','叶子','顶上','摸着']]:[['葱白','叶子'],['一点儿'],['昨天','对着']];
  fields.forEach((v,i)=>{
   if(n===128&&i<2)return;
   const cuesHere=words[n===127?i:i-2];
   fields[i]=cuesHere?(v.match(/[^，。]+[，。]?/g)||[]).filter((part,j)=>on(cuesHere[j])).join(''):''
  })
 }
 if(added)fields[4]+='今天，叶尖高出那条线一截。';
 let picture=peach?photo:onion(today,n!==127&&(n!==128||on('贴了')),false,today,n!==128||on('画了'));
 if(n===110||n===14){
  const bud=n===110?on('这儿是花骨朵儿'):true,flower=on(n===110?'这儿是开了的花':'已经绽放');
  const mark=(x,y,r)=>e(x,y,r,r,'none','#fff',4)+e(x,y,r,r,'none',red,2.3);
  if(bud)picture+=mark(-14,-108,14);
  if(flower)picture+=mark(-2,14,22)
 }
 const leftTitle=n===129?'再观察一次':n===130?'看着卡片写':'植物记录卡';
 let a=box(11,10,978,540,'#fffefa','#9cc6b4',26,3)+tx(leftTitle,157,61,40,green)
  +put(picture,157,298,peach?1.46:1.25);
 if(n===114)a+=show('问大人',tx('问大人',94,516,30,green))+show('查书',tx('查书',217,516,30,green));
 if(added)a+=tx('新发现',157,508,36,red);
 let y=22;
 fields.forEach((v,i)=>{
  const height=[71,139,71,71,164][i],hot=i===active,read=(n===14&&i===1||n===17&&i===4);
  a+=box(300,y,675,height-5,hot?'#fff2d3':'#f4f8f2',hot?'#edb456':'none',12);
  let lines=[],start=0;
  while(start<v.length){
   let end=Math.min(v.length,start+19);
   if(/[，。、]/.test(v[end]||''))end--;
   lines.push([start,v.slice(start,end)]);start=end
  }
  const cy=y+(height-5)/2-(Math.max(1,lines.length)-1)*22;
  a+=tx(labels[i],347,cy,32,hot?red:green,'middle',650);
  if(!v)a+=pen('M403 '+(cy+17)+'h537','#bfd3c7',2);
  let litRange=[0,0];
  if(read&&idx>=0){
   let j=idx;while(j>0&&CL.test(v[j]))j--;
   litRange=around(v,j,j+1,CL)
  }
  lines.forEach(([first,line],j)=>{
   const start=Math.max(first,litRange[0]),end=Math.min(first+line.length,litRange[1]),Y=cy+44*j;
   if(start<end){
    const x=403+29*(start-first),width=(end-start)*29;
    a+=box(x,Y-18,width,36,'#ffe694','none',5)+pen('M'+x+' '+(Y+18)+'h'+width,red,2.4)
   }
   a+=rep(line.length,k=>tx(line[k],417.5+k*29,Y,29,added&&i===4&&first+k>=v.indexOf('今天')?red:ink))
  });
  y+=height
 });
 return a
}
function miniCard(full){
 return box(-177,-116,354,232,'#fffefa','#9db9af',12)+box(-163,-90,117,181,'#fff','#d4daca',7)+(full?put(onion(),-105,0,.51):'')+labels.map((v,j)=>tx(v+'：____',-29,-80+j*40,24,green,'start')).join('')
}
function frame(n,t){return '<defs>'+drawZ+'</defs>'+plants(n,t)}
function plants(n,t){
 const {s,on,show,f,paper,layout,rows}=cues(n,t),empty=['',10];
 const title=(v,y=65,z=46)=>tx(v,500,y,z,green);
 const page=(i,mark,links=[])=>paper(mark+' '+D[i].s,links);

 if(n===101)return title('习作',118)+tx('我的植物朋友',500,252,80)
    +show('课本',tx('读课本',207,411,42,green))+show('记录卡',tx('看记录卡',500,411,42,green))+show('做一遍',tx('照着做',793,411,42,green));
 if(n===102||n===4||n===104){
  const hd=page(4,'①',n===102?[]:[['一种植物','一种植物'],['走近','走近它'],['了解','了解它'],['朋友','交朋友']]);
  return hd[0]+(n===104?rows([[['选一种','选一种植物']],[['走近','走近去看，'],['了解','了解它']],[['朋友','把它当成朋友',green]]],50,168,900,362,47,'center'):title('我的植物朋友',350,57))
 }
 if(n===105||n===11)return page(11,'②',n===11?[['记录卡','记录卡']]:[])[0]+put(miniCard(false),500,325,1.63);
 if([107,108,14,110,111,112,17,114,127,128,129,130].includes(n))return record(n,t);
 if([115,23,117,24,119,28,121,122,47].includes(n)){
  const i=[115,23,117].includes(n)?23:[24,119].includes(n)?24:[28,121].includes(n)?28:47;
  const links={23:['借助记录卡','让更多的人了解它'],117:['记录卡'],24:['看一看','摸一摸','闻一闻','新的发现'],28:['观察','感受'],121:['观察','感受'],47:['读给同学听','一起交流']};
  const hd=page(i,({23:'③',24:'④',28:'⑤',47:'⑥'})[i],(links[n]||[]).map(k=>[k,k]));
  const spec={
    115:[[[0,'有了记录卡，接下来怎么写？',green]]],
    23:[[[0,'我的植物朋友',green]]],
    117:[[['记录卡','卡上记了什么，'],['写什么','就可以写什么。',green]]],
    24:[[['看一看','看一看　'],['摸一摸','摸一摸　'],['闻一闻','闻一闻']],[['新的发现','有新的发现吗？',green]]],
    119:[[['再去看','再看一次　'],['摸一摸','摸一摸　'],['闻一闻','闻一闻']],[['新发现','留心新发现',green]]],
    28:[[['观察','观察到的　',green],['感受','感受到的',red]]],
    121:[[['观察','观察到的　',green],['看到','看到、'],['摸到','摸到、'],['闻到','闻到的']],[['感受','感受到的　',red],['心里','心里想的']]],
    122:[[[0,'写完以后呢？',green]]],
    47:[[['读给','读给同学听']],[['同一种','写同一种植物'],['交流','，一起交流',green]]]
  };
  return layout(hd,'',spec[n],0,47)
 }
 if(n===124)return title('照着做一遍',121)+tx('我的植物朋友',500,243,60)+show('小葱',put(onion(),405,415,.94)+tx('小葱',622,408,55,green));
 if(n===125||n===126){
  let pic=onion();
  if(n===125)pic+=on('尖尖')?ring(18,-88,10):on('绿叶')?ring(-4,-47,37,51):show('葱白',ring(0,38,22,39));
  if(n===126&&on('闻一闻')&&!on('不认识'))pic+=ring(0,10,75,17);
  const lines=n===125?[[[0,'第一步　走近观察',green]],[['葱白','下面是白白的葱白']],[['绿叶','上面是绿叶']],[['下边粗','下粗，'],['上越细','上细，'],['顶上','顶上尖',red]]]:
   on('不认识')?[[[0,'不认识的植物',red]],[['只看','只看，'],['不要摸','不要摸']],[['不要凑近','不要凑近闻']]]:
    [[[0,'妈妈说小葱可以摸',green]],[['碰一碰','摸　'],['滑滑','叶子滑滑的']],[['闻一闻','闻　'],['一点儿','一点儿葱味']]];
  return put(pic,218,272,1.77)+rows(lines,477,23,496,500,44,'block')
    +(n===126&&!on('再凑近')?touch(237,202,1.43,f('轻轻',.45)):'')
 }
 if(n===37)return tx('我的植物朋友',500,265,82);

 if(n===40){
  const [a,h]=page(40,'③',[['昨天晚上','昨天晚上'],['今天早上','今天早上'],['长高','长高了一截']]);
  const step=(544-h)/2;
  return a+[0,1].map(i=>show(i?'今天':0,put(onion(!!i,true,false,i&&on('长高'),on('画了')),303,h+step*(i+.5),step/282)
    +tx(i?'今天早上':'昨天晚上',504,h+step*(i+.5),38,green,'start'))).join('')
 }
 if(n===38||n===39){
  const hd=page(n,n===38?'①':'②',n===38?[['小葱','小葱']]:[['下边','下边粗'],['越往上','越往上越细'],['尖尖','尖尖的']]);
  const cy=(hd[1]+550)/2,scale=(543-hd[1])/270;
  const pic=onion()+(n===38?'':on('杯口')?ring(0,10,76,16):on('手指')?'':show('顶上',ring(18,-88,13)))+(n===39?'<path d="M2 0Q9 -46 18 -88" pathLength="1" stroke-dasharray="'+f('下边',2)+' 1" stroke="'+red+'" stroke-width="3" fill="none"/>':'');
  return hd[0]+put(pic,456,cy,scale)+(n!==38&&!on('鼻子')?touch(456+scale*10,cy-37*scale,scale*.96,f('手指',.63)):'')
 }
 if(n===41)return layout(page(41,'④'),onion(true,true,on('又画')),[],370,42,275,300);
 if(n===136)return layout(empty,onion(true,true,true,true),[
  [[0,'对照课本',green]],
  [['样子','样子、'],['颜色','颜色、'],['气味','气味'],['卡上','　卡上记录',green]],
  [['叶尖','叶尖高过了线'],['新发现','　新发现',green]],
  [['我问','能超过这条线吗？'],['感受','　感受',red]]
 ],360,40,268,300);
 return title('轮到你了')+rows([[['选一种','选一种植物'],['记录卡','，做记录卡']],[['再去看','再去看一次']],[['写成','写成《我的植物朋友》',green]],[['读给','读给同学听'],['交流','，互相交流']]],34,112,932,423,46,'center')
}
