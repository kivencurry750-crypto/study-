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
 const today=n===129&&on('叶尖');
 const added=n===129&&on('新发现');
 let active=-1;
 if(n===107)active=labels.findLastIndex(k=>on(k==='样子'?'样子#2':k));
 else if(n===127||n===128)active=labels.findLastIndex(k=>s.includes(k)&&on(k));
 else if(n===108)active=on('第二项')?1:0;
 else if(n===14||n===110)active=1;
 else if(n===111)active=on('第四项')?3:2;
 else active=4;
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
 const leftTitle=n===129?'再观察一次':'植物记录卡';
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
 const {on,show,f,paper,layout,rows}=cues(n,t);
 const title=(v,y=65,z=46)=>tx(v,500,y,z,green);
 const page=(i,mark,links=[])=>paper(mark+' '+D[i].s,links);

 if(n===101)return title('习作',118)+tx('我的植物朋友',500,252,80)
    +show('课本',tx('读课本',207,411,42,green))+show('记录卡',tx('看记录卡',500,411,42,green))+show('做一遍',tx('照着做',793,411,42,green));
 if(n===102||n===4||n===104){
  const hd=page(4,'①',n===102?[]:[['一种植物','一种植物'],['走近','走近它'],['了解','了解它'],['朋友','交朋友']]);
  return hd[0]+(n===104?rows([[['选一种','选一种植物']],[['走近','走近去看，'],['了解','了解它']],[['朋友','把它当成朋友',green]]],50,168,900,362,47,'center'):title('我的植物朋友',350,57))
 }
 if(n===105||n===11)return page(11,'②',n===11?[['记录卡','记录卡']]:[])[0]+put(miniCard(false),500,325,1.63);
 if([107,108,14,110,111,112,17,114,127,128,129].includes(n))return record(n,t);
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
 if(n<=205)return sentence(n,t);
 if(n===206)return sixCards(t);
 if(n<=212)return draft(n,t);
 if(n<=214)return essay(n,t);
 return nextSteps(n,t)
}

const lemon='#ffeb95',leafLine='#b4d2bf',ochre='#e4ae41';
const panel=(x,y,w,h,hot=false)=>box(x,y,w,h,hot?lemon:'#fffefa',hot?ochre:leafLine,17,hot?3:2);
const badge=(i,x,y,r=20,hot=false)=>e(x,y,r,r,hot?'#a74a26':green)+tx(i,x,y,r*1.32,'#fff','middle',650);
const originalLine='小葱的叶子是绿的。',colorWords='嫩绿嫩绿的',shapeWords='下边粗，顶上尖，像一支小毛笔。';
const feeling='我伸出手指轻轻一碰，叶子滑滑的。';
const answers=[
 ['我家窗台上住着一位新朋友，它是一棵小葱。'],
 ['它白白的身子泡在水里，头顶上钻出了两片绿叶。'],
 ['叶子'+colorWords+'，'+shapeWords],
 [feeling,'凑近一闻，有一点儿葱味。'],
 ['昨天我在杯子后面的纸上，对着叶尖画了一条线。','今天早上一看，叶尖高出了一截！'],
 ['小葱，小葱，明天你还能再长高吗？']
];
// 先按完整句子排版。新句出现时，已经写好的字不挪位置。
function wrapText(s,cols){
 const lines=[];
 for(let i=0;i<s.length;){
  let end=Math.min(i+cols,s.length);
  if(/[，。！？、]/.test(s[end]||''))end--;
  lines.push(s.slice(i,end));i=end
 }
 return lines
}
function written(s,x,y,z,hot=false){
 return (hot?box(x-2,y-z*.62,z*s.length+4,z*1.28,lemon,'none',6):'')+tx(s,x,y,z,ink,'start')
}
function brush(){
 return p('M-10 0Q-13 -22 1 -91Q14 -22 10 0Z','#4e403b','#45382f',2)
  +pen('M-5 -8Q-5 -30 0 -68','#ab9282',2)
  +box(-9,0,18,122,'#ebb167','#956132',4)+box(-10,0,20,15,green,'none',2)+pen('M-8 10H8','#ffe599',2)
}
function sentence(n,t){
 const {on,show,time,f}=cues(n,t);
 const active=n===205?['问了','刚才','变成'].findLastIndex(on):n===202&&!on('第一问')?-1:n-202;
 let a=n===201?tx('第四步　动笔写',500,68,47,green):
  ['什么样？','像什么？','摸上去怎么样？'].map((v,i)=>{
   const x=[45,336,627][i],w=[272,272,330][i];
   return panel(x,30,w,79,active===i)+tx(v,x+w/2,69,38,active===i?ink:green)
  }).join('');
 if(n===205){
  return a+tx('原句',104,184,37,green)+panel(191,136,768,93)+tx(originalLine,227,182,41,ink,'start')
   +tx('改后',104,304,37,green)+panel(191,252,768,283)
   +written('小葱的叶子',226,307,42)+written(colorWords+'，',436,307,42,active===0)
   +written(shapeWords,226,391,42,active===1)+written(feeling,226,475,42,active===2)
 }
 a+=put(onion(),161,324,1.55);
 if(n===201)a+=show('想不出',put(p('M-29 35Q-57 -14 21 -59Q58 13 -15 42Z','#eef0ee','#c9ceca',2)+tx('？',6,-1,56,'#a3ada8'),270,172));
 if(n>=203&&(n===204?!on('手指'):on('像什么')))a+=put(brush(),265,321,1.47);
 if(n===204)a+=touch(177,259,1.08,f('手指',.58));
 const changed=n>=203||n===202&&on('改成');
 const shape=n>=204||n===203&&on('下边');
 const hand=n===204&&on('我伸');
 const z=37,x=360;
 a+=panel(323,153,656,347);
 if(!changed){
  const dt=n===202?t-time('什么样的绿'):-1;
  const flash=dt>=0&&dt<1.2&&dt%.6<.34;
  return a+tx('小葱的叶子是',x,239,z,ink,'start')+tx('绿',x+6.5*z,239,flash?47:z,flash?red:ink,'middle',flash?700:500)+tx('的。',x+7*z,239,z,ink,'start')
 }
 a+=written('小葱的叶子',x,239,z)+written(colorWords+(shape?'，':'。'),x+5*z,239,z,n===202);
 if(shape)a+=written(shapeWords,x,326,z,n===203);
 if(hand)a+=written(feeling,x,413,z,true);
 return a
}

const prompts=[['它是谁？','住在哪儿？'],['从下往上','什么样？'],['挑一处','看仔细'],['摸一摸，','闻一闻'],['有什么','新发现？'],['想对它','说什么？']];
function sheet(x,y,w,h,lines,step){
 return panel(x,y,w,h)+rep(lines,i=>pen('M'+(x+19)+' '+(y+step*(i+1))+'h'+(w-38),'#dfebe1',1.6))
}
function sixCards(t){
 const {on}=cues(206,t),hot=on('六个问题')&&!on('小葱');
 let a=tx('六个问题',339,66,49,green)+sheet(694,31,283,367,7,46)
  +put(onion(),834,469,.6);
 return a+prompts.map((pair,i)=>{
  const x=18+219*(i%3),y=i<3?124:339;
  return panel(x,y,202,192,hot)+badge(i+1,x+101,y+38)+tx(pair[0],x+101,y+95,32)+tx(pair[1],x+101,y+145,32)
 }).join('')
}
function observation(n,t){
 const {on,show,f}=cues(n,t);
 if(n===211){
  const now=on('今天'),line=on('画了一条线');
  return [0,1].map(i=>put(onion(!!i,true,false,i&&on('高出'),line)
   +((i===1)===now?ring(18,now?-105:-88,33,now?38:23):''),i?240:86,340,.7)
   +tx(i?'今天':'昨天',i?240:86,477,32,(i===1)===now?red:green)).join('')
 }
 let pic=onion(),extra='';
 if(n===207)pic+=ring(0,19,93,127);
 if(n===208)pic+=on('头顶')?ring(-4,-43,36,56):ring(0,43,24,40);
 if(n===209)pic+=on('顶上')?ring(18,-88,14):on('下边')?ring(2,-5,20):ring(-4,-45,37,54);
 if(n===210){
  const smell=on('凑近')||on('闻一闻')&&!on('我伸');
  pic+=smell?ring(0,10,75,18):ring(9,-39,17);
  if(!smell)extra=touch(172,302,.98,on('我伸')?f('我伸',.5):f('轻轻摸',.5))
 }
 if(n===212)pic+=ring(18,-87,16)+show('明天',pen('M40 -82V-127m-10 11l10 -11 10 11',red,3)+tx('？',67,-108,35,red));
 return put(pic,160,n===209?295:352,n===209?.88:1.27)+extra
}
// 长句在逗号处换行，让一小句完整地留在同一行。
function draftLines(s){
 if(s.length<=20)return [s];
 const split=s.indexOf('，')+1;
 return [s.slice(0,split),s.slice(split)]
}
// 念到回答才出现原来的句子条，飞到作文纸上第三句的位置。
function flyingLine(progress,target){
 // 先沿纸的下沿向右，再上移，避开左侧的小葱。
 const x=26+363*smooth(progress*1.8),y=462-(462-target)*smooth((progress-.36)/.64);
 return draftLines(answers[2][0]).map((line,j)=>written(line,x,y+46*j,28,true)).join('')
}
function draft(n,t){
 const {on,f}=cues(n,t),which=n-207,pair=prompts[which];
 let a=panel(15,22,292,146,true)+badge(which+1,53,95,23,true)
  +tx(pair[0],188,64,35)+tx(pair[1],188,121,35)+observation(n,t)
  +sheet(324,14,660,532,11,46);
 let y=39,fly='';
 for(let i=0;i<=which;i++){
  const parts=answers[i],current=i===which;
  const count=current?parts.filter(s=>on(s)).length:parts.length;
  if(i===2&&current){
   const progress=f(parts[0],.86);
   if(progress<1){
    if(count)fly=flyingLine(progress,y);
    continue
   }
  }
  if(!count)continue;
  a+=badge(i+1,358,y,17,current);
  for(let j=0;j<count;j++){
   for(const line of draftLines(parts[j])){
    a+=written(line,389,y,28,current&&j===count-1);
    y+=46
   }
  }
 }
 return a+fly
}

function essay(n,t){
 const {on,show}=cues(n,t),full=n===214;
 const k=full?-1:['第一段','第二段','第三段','第四段'].findLastIndex(on);
 const names=['它是谁','样子','新发现','心里话'];
 const parts=[answers[0],answers.slice(1,4).flat(),answers[4],answers[5]];
 const x=full?38:172,z=full?36:33;
 const paragraphs=parts.map(part=>wrapText('　　'+part.join(''),Math.floor((972-x)/z)));
 const step=(full?443:512)/paragraphs.flat().length;
 let y=(full?81:18)+step/2;
 let a=panel(full?13:151,9,full?974:836,542);
 if(full)a+=show('题目',tx('我的植物朋友',500,48,45,green,'middle',650));
 paragraphs.forEach((lines,i)=>{
  if(!full)a+=tx(names[i],76,y,32,i===k?red:green,'middle',650);
  for(const line of lines){
   a+=written(line,x,y,z,i===k);y+=step
  }
  y+=5
 });
 return a
}

function eyeOnPlant(){
 return p('M-106 0Q-65 -49 -24 0Q-65 49 -106 0Z','#fff',green,3)
  +e(-65,0,18,18,green)+e(-60,0,10,11,ink)+e(-56,-5,4,4,'#fff')
  +pen('M-13 0H-7M-4 0H2','#88ad92',3)+put(onion(),56,0,.48)
}
function speech(){
 return e(-16,0,52,53,'#ffdfbc','#af7751',3)+e(-35,-13,5,7,ink)+e(1,-13,5,7,ink)
  +e(-16,20,17,14,'#833e32')+e(-16,26,11,6,'#ff9985')
  +pen('M48 -2L70 -14M52 17H82M48 35L70 47',green,5)
}
function pencil(){
 return box(-79,-51,123,106,'#fff',leafLine,9)
  +tx('从',-44,-4,39,'#80786d')+pen('M-65 17L-23 -23',red,3)+tx('葱',3,-9,40,green)
  +put(p('M-10 -73H10V-9L0 12L-10 -9Z','#ffcd65','#936434',2)
   +p('M-10 -9H10L0 12Z','#ffe2bb')+p('M-4 4H4L0 12Z',ink)+box(-10,-85,20,15,'#ed836d','#936434',3),31,31,41/35,42)
}
function choosePlant(){
 return put(onion(),-47,0,.48)+box(14,6,64,49,'#db8960','#aa613e',6)
  +pen('M46 5V-39',green,4)+put(e(0,0,24,11,'#82bc64'),24,-13,1,25)+put(e(0,0,23,11,'#60a95f'),67,-23,1,-31)
  +rep(5,i=>put(e(0,-16,11,13,'#ed9288'),46,-46,1,i*72))+e(46,-46,11,11,'#ffdc76')
}
function nextSteps(n,t){
 const {on}=cues(n,t);
 if(n===217){
  const k=['选一种','看一看','打开写作页'].findLastIndex(on);
  let a=tx('轮到你了',500,86,54,green);
  const icons=[choosePlant(),eyeOnPlant(),sheet(-51,-63,102,126,5,21)+put(pencil(),31,22,.56)];
  ['选植物','看一看','写作页'].forEach((v,i)=>{
   const x=168+i*332;
   a+=panel(x-133,170,266,289,i===k)+put(icons[i],x,271,1.1)+tx(v,x,395,43,i===k?ink:green);
   if(i<2)a+=pen('M'+(x+146)+' 310h40m-14 -14l14 14 -14 14',green,5)
  });
  return a
 }
 const k=n===215?['第一个办法','第二个办法'].findLastIndex(on):on('第四个办法')?3:2;
 const icons=[eyeOnPlant(),speech(),tx('cōng',0,0,58,green,'middle',650),pencil()];
 const tips=[['回去','再看一眼'],['先说出来','再写下来'],['不会写的字','先写拼音'],['先写完，再读','不顺就改一改']];
 return tx('写不出来怎么办？',500,55,48,green)+tips.map((pair,i)=>{
  const x=23+i%2*487,y=112+Math.floor(i/2)*222;
  return panel(x,y,465,201,k===i)+badge(i+1,x+34,y+34,20,k===i)
   +put(icons[i],x+109,y+111,.86)+tx(pair[0],x+323,y+70,36)+tx(pair[1],x+323,y+133,36,k===i?ink:green)
 }).join('')
}

// 只给习作的封面和课后首页加入口。公共播放器会在每次回首页时重建 #actions。
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{
 const openWriting=()=>location.assign('语文_习作写作页.html');
 const row=document.createElement('div');
 row.style.cssText='display:flex;align-items:center;gap:3cqw';
 cover.append(row);
 row.append($('#v0'),btn('写作页',openWriting));
 const writing=btn('写作页',openWriting,'pri');
 writing.style.marginTop='8px';
 $('#home').append(writing)
});
