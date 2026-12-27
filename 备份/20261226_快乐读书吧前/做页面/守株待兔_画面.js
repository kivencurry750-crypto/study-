// 田野用同一组坐标。原点在左上，树桩在右。
const soil='#835231',hair='#3d302b',skin='#ffdbab',coat='#608f9d';
const defs='<defs>'+grad('ground','e0edb8 f7e0a4 eabe83')+grad('fur','fffefa fff7e4 e8cbb3',true)+grad('wood','b37847 83502e 693d29')+grad('sky','cfebef fffef1')+'</defs>';
function land(){
 return box(2,4,496,290,'url(#sky) #ebf8fd','none',40)+e(415,52,28,28,'#ffe0a2')+
 p('M3 146Q70 48 143 111Q217 49 303 145Q380 62 498 128V192H3Z','#b2d5c0')+
 p('M2 159Q94 121 252 149T498 148V257Q498 295 450 295H50Q2 295 2 257Z','url(#ground) #f3d4a1')+
 rep(5,i=>line('M24 '+(196+20*i)+'q115 -23 239 0t214 -8','#c49257',2.3))+
 rep(14,i=>put(p('M0 0q-14 -16 -15 -13q14 5 15 13q1 -23 9 -22l-6 19l15 -9L0 0','#89a958'),21+i*35,165+8*Math.sin(i*5),.6+i%3*.18));
}
function face(sad=false,hat=false,laugh=false){
 return e(0,-27,13,12,hair)+e(0,-6,29,30,hair)+e(5,2,24,25,skin,soil,2)+p('M-25 10Q-6 1 -4 -16Q16 -6 27 -11Q18 -36 -7 -28Q-29 -26 -25 10',hair)+e(-18,10,6,7,skin)+
 (laugh?line('M-10 5q6 -10 12 0M11 5q6 -10 12 0',hair,3.5)+p('M-5 11Q6 15 18 10Q8 35 -5 11','#953e2e',hair,2)+e(-10,12,5,3,'#f29d7b'):
 [-2,18].map(x=>e(x,4,2.7,4,hair)).join('')+e(0,13,6,3,'#f5ae83')+line(sad?'M6 19q6 -7 11 -2':'M6 15q5 7 12 -1',hair,2.5))+
 (hat?p('M-50 -14Q-4 -58 5 -50L51 -18Q9 -9 -50 -14','#e7b350',soil,2)+line('M-34 -18L-3 -45L29 -18M-12 -16L0 -42L9 -16',soil,1.4):'');
}
const tool=()=>line('M0 0V125M-12 116H12',soil,8)+p('M-14 116V150L-4 129H4L14 150V116Z','#945f37',soil,2);
function farmer(state='work',angle=0,col=coat){
 let sit=state==='sit',empty=state==='empty',pointing=state==='point',laugh=pointing||state==='whisper',s=sit?25:0;
 const head=laugh?g(face(false,false,true),'scale(-1 1)'):face(empty,col===coat);
 const gesture=pointing?'M-20 -102L-71 -93M21 -102L41 -77L8 -71':'M-20 -103L-45 -87L-36 -128M21 -103L38 -66';
 const hands=pointing?[[-75,-92],[8,-71]]:[[-33,-131],[39,-64]];
 let leg=sit?'M-15 -49L-30 -9L10 -9M18 -45L54 -47L64 -9':'M-12 -63L-28 -9M16 -62L37 -9';
 let arms=empty?'M-22 -105L-46 -80L-76 -96M19 -105L47 -80L74 -96':sit?'M-17 -80L9 -52L50 -64M20 -77L59 -61':'M17 -107L45 -85L72 -84M-20 -102L13 -68L64 -61';
 return e(9,0,69,8,'#845d382b')+line(leg,'#495869',20)+line(sit?'M-1 -6h19M60 -6h18':'M-34 -6h18M32 -6h18',hair,12)+
 put(p('M-18 -121Q0 -132 22 -119L34 -49Q8 -38 -38 -52Z',col,'#374f50',2)+p('M-20 -119L9 -88L23 -118L12 -122L6 -104L-12 -125Z','#fff3cf')+line('M-25 -77L26 -76','#754833',10)+put(head,0,-144,1,angle),0,s)+
 line(laugh?gesture:arms,col,22)+(empty||sit||laugh?'':put(tool(),82,-132,1,18))+
 (pointing?line('M-76 -95L-101 -89',soil,11)+line('M-76 -95L-101 -89',skin,8):'')+
 (laugh?hands:empty?[[-76,-96],[74,-96]]:sit?[[52,-64]]:[[69,-84],[61,-61]]).map(([x,y])=>e(x,y,11,8,skin,soil,1.6)+line('M'+(x-6)+' '+(y-4)+'l4 -5',skin,5)).join('');
}
function stump(){
 return e(0,0,57,10,'#bd915a')+p('M-31 -77L31 -77Q23 -13 54 0L10 -5L-4 5L-14 -3L-52 0Q-23 -19 -31 -77','url(#wood) #995931',soil,2)+line('M-21 -69Q-12 -28 -27 -10M4 -70Q-4 -45 5 -9M16 -60L20 -24','#cb9360',3)+e(0,-77,32,10,'#efc486',soil,3)+e(0,-77,20,6,'none','#b78248',2)+e(0,-77,9,3,'#be8852')
}
function rabbit(run=false,sleep=false){
 const white='url(#fur) #fffaf3',edge='#996745';
 return (run?line('M-87 -8h26M-107 3h36M-80 15h25','#a77842',2.5):'')+e(-41,-2,11,11,white,edge,2)+
 (run?line('M-21 5L-64 22M19 3L55 15',edge,14)+line('M-21 5L-64 22M19 3L55 15','#fff8eb',10):e(18,23,14,6,white,edge,2))+
 e(-7,1,36,23,white,edge,2)+e(-23,5,17,17,white,edge,1.5)+(run?'':e(-15,22,17,7,white,edge,2))+
 [-48,-20].map((r,i)=>put(e(0,-16,7,22,white,edge,2)+e(0,-15,3.5,17,'#edb2a0'),20+i*9,-26,1,run?r-22:r)).join('')+
 e(31,-12,21,19,white,edge,2)+e(51,-8,3,2,'#75412e')+(sleep?line('M31 -15q4 4 9 0',hair,2):e(37,-15,3,4,hair))+e(29,-6,5,3,'#f2b3a1')
}
function field(mode=1,u=1,spot='',ghost=false){
 let seated=mode===3||mode===5,empty=mode===4,hit=mode===2;
 let x=177+163*Math.min(1,u*1.45),y=205-44*Math.sin(Math.PI*Math.min(1,u*1.45))+25*smooth((u-.7)/.3);
 let a=land()+(mode===0||empty?put(farmer('point',-8,'#b96e4b'),235,185,.69)+put(farmer('whisper',-12,'#697353'),309,179,.65):'');
 if(empty)a+=e(400-225*u,259,30+60*u,6,'#86683942');
 a+=put(stump(),412,248)+put(farmer(seated?'sit':empty?'empty':'work',hit?18:0),seated?205:99,255,1,mode===1?4*Math.sin(6*u):0);
 if(seated||empty)a+=put(tool(),55,267,1,-88);
 if(hit)a+=put(rabbit(u<.7,u>.77),x,y,.86,59*smooth((u-.69)/.31))+(u>.63&&u<.88?line('M370 190l-11 -13M366 204h-14M370 218l-10 12',gold,5):'');
 if(mode===6)a+=put(rabbit(false,true),178,179,.75,34);
 if(mode===3||mode===5&&spot==='泡')a+=e(265,126,6,5,'white',blue)+e(284,108,10,8,'white',blue)+g(e(366,68,93,53,'#fffffff2',blue,3),'',1,'stroke-dasharray="8 7"')+(mode===3?put(rabbit(true),382,79,.83):'');
 if(ghost)a+=dash('M172 213Q310 201 342 145T477 140')+p('M477 140l-21 -7l9 -11Z',green)+tx('假想',322,111,26,green);
 const spots={人:seated?[216,175,88,94]:[103,161,83,111],手:[164,182,25,27],桩:[412,211,57,56],耒:[155,196,31,87],兔:[330,218,56,61],泡:[366,68,97,57],路:[271,113,101,80],空手:[98,162,93,23]};
 return a+(spot==="手"&&seated?ring(258,190,22,18):spots[spot]?ring(...spots[spot]):'')
}
function book(open=false){
 return box(3,7,114,90,'#a3c8be',green,8)+box(8,3,104,88,'#fffbed','#ba9e71',6)+line('M60 5V89','#ba9e71',1.6)+line('M71 34l9 9l21 -25',green,5)+(open?tx('6 × 4',33,32,16)+tx('= 24',33,57,17):'')
}
function problem(n,h){
 if(n===16)return {title:'哪幅图画出了课文里“走”的意思？',options:['A 慢慢走过去','B 飞快地跑过去'],defs:defs.slice(6,-7),pics:[false,true].map(r=>put(land()+put(stump(),414,248)+put(rabbit(r),221,r?170:212,1.36),19,1,.72))};
 return {title:'小林碰巧猜对了一道题。接下来怎么做，就跟农夫犯了一样的错？',options:['A 以后都不动脑筋，等着猜对','B 把题再读一遍，弄懂怎么做'],icon:book()+(!h?'':put(tool(),84,8,.69,30))}
}
// 道路从右下通往左上。马、车、乘车人一起移动。
function chariot(u=0,place=true,friend=true,part='',arrows=false,shake=0,dots=false){
 const wheel=()=>e(0,0,22,22,'#e7af67',soil,5)+rep(4,i=>put(line('M0 -20V20',soil,3),0,0,1,i*45+u*150))+e(0,0,6,6,soil);
 let horse=line('M55 42L43 70L26 78M75 54L92 77L78 92M112 58L141 88M109 56L125 90','#814729',9)+
 p('M134 40q30 6 36 44q-24 -7 -41 -29M33 13Q68 -4 86 45L49 50Z',hair)+
 p('M32 4L39 19L52 7L51 24L78 40Q135 20 139 54Q139 85 69 70Q54 68 46 41L18 45Q1 37 19 28L35 20Z','#ac6139',soil,2)+e(36,28,3,3,hair)+line('M23 28L28 45L165 57M69 33L58 68L171 95',soil,3);
 const bag=p('M0 0L-8 -15L8 -13L5 0Q37 37 2 36Q-31 34 0 0','#dc9a32',soil,2)+line('M-7 0h16',red,4)+e(3,19,7,7,'#fce884',soil);
 let car=horse+box(183,25,88,70,'#f1c379',soil,3)+p('M166 32L196 5H254L287 32Z','#597d77',soil,2)+
 put(farmer('sit',0,'#955038'),224,100,.39)+put(farmer('sit',-5,'#347c76'),163,100,.43)+
 box(143,84,130,21,'#8b5331',soil,3)+put(wheel(),171,106)+put(wheel(),249,106)+put(bag,264,56);
 let loc={马:[77,47,73,46],车夫:[163,51,26,37],盘缠:[267,68,22,26]};
 if(loc[part])car+=ring(...loc[part]);
 if(dots)car+=[[28,9],[139,32],[292,65]].map(([x,y])=>e(x,y,8,8,gold,'white',2)).join('');
 return box(0,2,500,292,'#dfedce','none',33)+p('M45 2H204L475 294H180Z','#f4d697')+line('M95 8L274 291M170 10L394 291','#c39c6e',3)+
 tx('北',27,34,34,blue)+tx('南',454,266,34,blue)+(place?tx('楚国',328,268,38,red):'')+
 put(car,130-86*u,106-94*u,1)+
 (friend?put(farmer('empty',shake,'#a45f51'),67,202,.58)+line('M105 147l-5 -32','#a45f51',11)+e(99,112,7,8,skin):'')+
 (arrows?line('M164 234L75 61',green,6)+p('M75 61l1 30l22 -10Z',green)+line('M414 66l55 146',red,6)+p('M469 212l2 -31l-24 9Z',red):'')
}
const ancient=D[5].s.match(/[^。]+。/g),slashes=D[4].b.match(/[^。]+。/g);
function classic(n,t,which,links=[],pause=false){
 let {s,idx,focus}=cues(n,t),hot=focus(links),all=which===0;
 let groups=n===4?[[0],[1],[2],[3]]:all?[[0,1],[2,3]]:[[which-1]],z=n===4?48:all?32:54;
 let active=idx;
 if(!all){let start=s.indexOf(ancient[which-1]);active=start<0?-1:idx-start}
 let cursor=0,out='',h=groups.length*(z+26)+27;
 out+=box(12,9,976,h-6,'#fff9eb','#f0debf');
 groups.forEach((ids,j)=>{
  let str=ids.map(k=>pause?slashes[k]:ancient[k]).join(''),w=c=>c==='／'?.53*z:z;
  let x=500-[...str].reduce((a,c)=>a+w(c),0)/2,y=27+(j+.5)*(z+26);
  let v=str.replaceAll('／',''),q=0,keys=[hot].flat().filter(Boolean);
  // 和《荷花》一样：读到或讲到的那一小句铺黄底、画红线
  let at=active-cursor,k0=keys.find(k=>v.includes(k)),r=t<D[n].d-.05&&(n===5||!all)&&at>=0&&at<v.length?around(v,Math.max(0,CL.test(v[at])?at-1:at),at+1,CL):(active<0||all&&n!==5)&&k0?around(v,v.indexOf(k0),v.indexOf(k0)+k0.length,CL):null;
  if(r){let X=x,A=0,B=0,i=0;for(const c of str){if(c!=='／'){if(i===r[0])A=X;i++}X+=w(c);if(c!=='／'&&i===r[1])B=X}out+=box(A-2,y-z*.6,B-A+4,z*1.2,'#fff0b8','none',6)+p('M'+A+' '+(y+z*.6)+'H'+B,'none',red,z*.07)}
  for(let c of str){
   if(c==='／'){out+=tx(c,x+w(c)/2,y,z*.58,green);x+=w(c);continue}
   let mark=keys.some(k=>v.indexOf(k)>=0&&q>=v.indexOf(k)&&q<v.indexOf(k)+k.length);
   let dot=n===5&&c==='。'&&active>=cursor;
   let no={走:'②',因:'③',释:'④',耒:'⑤',冀:'⑥'}[c];
   out+=tx(c,x+z/2,y,z,mark||dot?red:ink)+(no?tx(no,x+z*.94,y-z*.56,z*.38,green):'');
   x+=z;q++;cursor++
  }
 });return [out,h+12]
}
function frame(n,t){
 const {s,b,idx,time,on,f,show,focus,paper,rows}=cues(n,t);
 let pic=field(1),head=['',0],notes=[],字='',size=44;
 const set=(i,...ks)=>head=classic(n,t,i,ks.map(k=>Array.isArray(k)?k:[k,k]),n===21&&on('因释')),
 A=(k,v,c)=>[k,v,c],R=(k,v,c)=>[A(k,v,c)],meaning=(k,z,q,v)=>[A(k,z,red),A(q,' → '+v)],big=(str,y=75,z=56)=>tx(str,500,y,Math.min(z,925/units(str)),green);
 const strip=(arr,y,h,hi)=>arr.map((k,j)=>{const w=964/arr.length,x=18+(j+.5)*w;if((n===36||n===37)&&j===1&&hi!==k)return '';
   let sp=n===37?(k===3?focus([['手','手'],['守','桩'],['泡泡','泡']]):focus([['空手','空手'],['田边','路']])):'';
   return box(x-w/2+5,y,w-10,h,'white',hi===k?gold:'#d7e2cc',18,hi===k?6:2)+art(field(k,1,sp),x,y+(h-35)/2,w-20,h-47)+tx('①②③④'[k-1],x,y+h-26,38,green)}).join('');
 const render=()=>{
  const [top,y]=head,wide=字?744:980,H=547-y,ph=notes.length?H-Math.min(74*notes.length,H*.45):H;
  return defs+top+art(pic,wide/2+10,y+ph/2,wide-10,ph-6)+(字?card(字,872,y+H/2):'')+(notes.length?rows(notes,21,y+ph,wide-14,H-ph,size,'center'):'')
 };
 if(n===50)return done();
 if(n===1||n===2){
  pic=n===2&&on('到了结尾')?field(0):field(1,f(s.slice(0,2),4));
  return defs+art(pic,500,323,850,443)+big(n===1?'第二单元'+show('第五课','　5 守株待兔'):show('为什么',b[0]))
 }
 if(n===3)return classic(n,t,0)[0]+['耕','释','耒','冀'].map((a,i)=>{let x=152+231*i;return box(x-96,230,192,250,'#f9faf3','#c6dace')+tx(a,x,387,106,focus(['耕','释','耒','冀'].map(k=>[k,k]))===a?red:ink)+show(a,tx(['gēng','shì','lěi','jì'][i],x,286,45,green))}).join('');
 if(n===4||n===5){
  head=classic(n,t,0,[],n===5||on('斜线'));
  if(n===4)return put(head[0],0,107);
  pic=on('兔不可')?field(4,f('兔不可',3)):on('因释')?field(on('冀')?3:5):on('兔走')?field(2,f('兔走',time('而死')-time('兔走'))):field(1,f('宋人',2));return render()
 }
 if(n===6){head=classic(n,t,0,[[0,ancient[0]]]);return head[0]+big('守株待兔①',244)+show('序号',line('M627 218Q785 252 603 328',green,3)+big('① 株，树桩。',350,43))+show('课后第二题',big(b[0],478,48))}
 if(n>=7&&n<=11){
  set(1,...({7:['耕者',['“耕”','耕'],['耕者#2','耕者']],8:['株'],10:[['宋国','宋人'],['种田','耕者'],['树桩','株']],11:['耕']}[n]||[]));
  if(n===7){pic=field(1,f('翻身',1),focus([['翻身','耒'],['种田','人']]));notes=[[...meaning('耕者','耕','耕田','耕田'),A('耕者#2','　耕者',red),A('种田',' → 种田的人')]]}
  if(n===8||n===9){
   let tag=n===8?show('题目',tx('守株待兔①',500,168,42,green))+show('树桩',line('M604 148q60 37 -4 59',green)+tx('① 株，树桩。',500,221,36,red)):tx('① 本文选自《韩非子·五蠹（dù）》，题目为后人所加。',500,180,33,green);
   head=[head[0]+tag,245];if(n===8){字=on('株')?'株 zhū 植株、株距':'';pic=field(1,1,on('树桩')?'桩':'');notes=[meaning('株','株','树桩','树桩')]}
  }
  if(n===10){字=on('宋国')?'宋 sòng 宋代、宋朝':'';pic=field(1,1,on('树桩')?'桩':'人')+tx('宋国',269,60,37,green);notes=[[A('宋国','宋国有个农夫，'),A('田里','田里有个树桩。')]]}
 }
 if(n===11||n===22){
  if(n===22)set(3,'释');
  const first=n===11,k=first?'耕':'释',tag=first?'左边':'上面';
  return head[0]+rows(first?[[A('左边','耒 → '),A('耕','耕',red)],R('最后一笔','左边末笔是点')]:[R('释',b[0]),R('采花',b[1])],46,143,450,341,62,'left')+
  tx(first?'耕':'釆',612,246,156)+tx(first?'耒':'采',612,433,132,green)+show(tag,first?ring(596,273,17,20)+ring(649,466,24,20):ring(612,195,55,17))+show(first?'右边':'米',first?ring(651,246,38,77):ring(612,266,74,55))+card(first?'耕 gēng 耕田、耕地':'释 shì 解释、释放',868,329)
 }
 if(n>=12&&n<=15){
  set(2,...({13:['走'],14:['触','触株','折','颈','折颈']}[n]||[]));
  if(n===12||n===15){const key=n===12?'兔走':'飞跑',end=n===12?'而死':'撞断';pic=field(2,f(key,time(end)-time(key)),n===15&&on('伸手')?'手':'');if(n===15)notes=[[A('兔子','兔子跑来'),A('撞上',' → 撞上树桩'),A('撞断',' → 折颈而死')]]}
  if(n===13)return defs+head[0]+rep(5,i=>put(e(0,0,13,25,soil)+e(-3,30,10,9,soil),78+74*i,206+i%2*35,.79,80))+show('腾空',put(rabbit(true),247,420,1.6))+rows([[A('走路','今天说走路'),A('走路',' → 步行')],[A('走','兔走触株'),A('跑',' → 跑',red)]],485,112,500,433,46)+show('跑',tx('②〔走〕跑。',688,487,36,green));
  if(n===14){pic=field(2,.68)+line('M251 171L370 192',red)+show('颈',ring(349,204,12,15));字=focus([['折','折 zhé 折断、折纸'],['颈','颈 jǐng 颈部、长颈鹿']]);notes=[[...meaning('触','触','撞','撞'),...meaning('折','　折','断','断'),...meaning('颈','　颈','脖子','脖子')]]}
 }
 if(n===16||n===18){pic=n===16?field(2,1,'手'):on('农夫')?field(6):field(2,.32);if(n===18)notes=[[A('跑','走 → 跑',red),A('碰巧','　碰巧得到一只兔子')]]}
 if(n>=19&&n<=25){
  set(3,...({20:['因','释','耒'],21:['其','释其耒'],23:['冀','复','得兔'],24:[['放下','释其耒'],['守在','守株'],['希望','冀'],['再','复得兔']],25:['守株']}[n]||[]));
  pic=field(1);
  if(n===19){notes=[[A('做了','做了什么？'),A('想了','想了什么？')]];if(on('耒'))pic=field(5)}
  if(n===20){pic=on('释')?field(5):field(1);if(on('耒'))pic+=put(tool(),68,31,1.5,-8);notes=[[...meaning('因','③因','于是','于是'),...meaning('释','　④释','放下','放下'),...meaning('耒','　⑤耒','古代','古代的农具')]]}
  if(n===21){字='其 qí 其中、其实';pic=on('放下')?field(5,1,on('守株')?'桩':''):field(1,1,on('手')?'手':'耒');notes=[R('释其耒',b[0])]}
  if(n===23){pic=field(5,1,'泡');字=on('复')?'复 fù 重复、复习':'';notes=[[...meaning('冀','冀','希望','希望'),...meaning('复','　复','再','再'),...meaning('得兔','　得兔','得到','得到兔子')]];if(on('注释'))pic+=tx('⑥',52,61,41,green)+show('希望',tx('希望',136,61,39,red))}
  if(n===24){pic=field(on('希望')?3:5);notes=[[A(0,'做的事'),A('放下',' → 放下耒，'),A('守在','守着树桩')],[A('希望','心里的愿望'),A('再得到',' → 再得一只兔子')]]}
  if(n===25){字=focus([['守','守 shǒu 守门、守护'],['“待”容易','待 dài 等待、对待']]);pic=field(3,1,focus([['守','人'],['树桩','桩'],['兔子','泡']]));notes=[R('守',b[0]),[A('等待','等待的待',red),A('服侍','　服侍的侍',blue)]]}
 }
 if(n>=26&&n<=29){
  set(4,...({27:['复','不可','身'],28:['为'],29:['而']}[n]||[]));
  pic=field(4,n===26?f('兔不可',4):1);
  if(n===26&&!on('宋国'))pic=field(on('兔不可')?5:3)+show('兔不可',e(403,255,40+100*f('兔不可',3),9,'#71432845'));
  if(n===27||n===28){
   const spec=n===27?[[A('复','　冀'),A('复','复',red),A('复','得兔'),A('盼着',' → 希望再得到')],[A('不可','兔不可'),A('不可','复',red),A('不可','得'),A('不能',' → 不能再得到')],meaning('身','身','自己','自己')]:[[A('因为','因为'),A('第四声',' wèi',blue)],[A('这里','身'),A('这里','为',red),A('这里','宋国笑'),A('被',' → 被')]];
   return defs+head[0]+art(pic+(n===28?line('M202 67L147 87',green,4)+p('M147 87l13 -16l7 19Z',green):on('身')?ring(97,151,79,111):''),216,329,411,364)+rows(spec,440,128,540,411,44)+(n===28?show('第二声',tx('wéi',506,347,31,red)):'')
  }
  if(n===29)notes=[[A('兔子','再没得到兔子，'),A('自己','自己却被人笑话了。')]]
 }
 if(n===30||n===47||n===48){
  let end=n===48&&on('我用的办法'),last=n===48;
  return defs+(last&&!end?box(105,83,790,446,'#f5faf5','#a68651',92,10):'')+(end?'':art(field(n===30?6:3),last?499:251,180,377,201)+show(n===30?'第二天':last?0:'想到楚国',art(n===30?field(5):chariot(.43,false,false),last?499:251,408,367,216)))+
  (n===30?rows([[A('捡起','那个农夫为什么'),A('笑他','会被别人笑话？')]],438,145,542,235,44):last?big(end?b[1]:b[0],end?280:45,50):[['想得','想得到兔子','守着树桩'],['想到','想到楚国','一直向北']].map(([k,wish,act],i)=>{
   const y=180+228*i;
   return show(k,tx(wish,674,y,42,ink,'end')+tx('？',720,y,53,red)+tx(act,757,y,42,ink,'start'))
  }).join(''))
 }
 if(n===31){pic=field(2,1,'',on('要是'));notes=[[A('碰巧','碰巧撞上一次'),A('要是',' → 下次也会撞上吗？')]]}
 if(n===32||n===49)return defs+strip([1,2,3,4],116,257,focus(n===32?[[0,2],['连田',3],['笑话',4]]:[['耕田',1],['碰巧',2],['放下',3],['结果',4]]))+ (n===32?big('课后第2题',61,44):'')+rows([n===32?[A('偶然','把偶然当成必然'),A('连田',' → 放下农具等兔子'),A('笑话',' → 被人笑话')]:[A('碰巧','碰巧得到兔子'),A('放下',' → 放下农具，守着树桩'),A('没等',' → 没等到，被人笑话')]],22,390,956,137,41,'center');
 if(n===33||n===35)return art(book(n===35&&on('弄懂')),500,224,482,344,120,100)+(n===35?big(show('一次猜对','不能光靠运气，')+show('还得','要靠自己努力。'),475,54):'');
 if(n>=36&&n<=38)return defs+strip(n===38?[1,2,3,4]:n===36?[1,2]:[3,4],n===38?151:85,n===38?252:383,n===38?0:n===36?on('第二幅')?2:1:on('第四幅')?4:3);
 if(n>=39&&n<=46){
  let part=focus(n===42?[['马跑得快','马'],['车夫','车夫'],['盘缠','盘缠']]:n===43?[['马快','马'],['车夫','车夫'],['盘缠','盘缠']]:[]);
  let road=chariot(n===44?f('硬要',time('就越')-time('硬要')):n===40?.46*(1-f('飞驰',1)):0,n>40||n===40&&on('南边'),n!==39&&n!==44&&n!==46,part,n===46&&on('往北'),n===42&&on('摇摇头')?Math.sin(t*11)*12:0,n===43);
  if(n===39||n===41||n===45||n===46){
   head=[n===39?big('阅读链接'+show('南辕北辙','　南辕北辙　辕 yuán　辙 zhé'),62,46):n===46?big('课后第3题'+show('南边','　想往南，')+show('往北','偏往北')+show('方向反',' → 方向错了'),62,47):big(show(n===41?'几次':0,b[0]),64,48),113];
   if(n===45)road+=e(242,48,97,39,'white',green,2)+line('M152 68l-34 21',green)
  }
  if(n===40||n===42){
   let chunks=s.split(' '),k=0,chunk=chunks[0];
   for(let c of chunks){if(idx>=k)chunk=c;k+=c.length+1}
   head=paper(chunk,[],true,40);
   if(n===42)road+=rep(3,i=>show('没关系#'+(i+1),e(382+35*i,40,11,11,gold)))
  }
  if(n===43)notes=[[A('马快','马快'),A('车夫','　车夫本领大'),A('盘缠','　盘缠多')]];
  if(n===44){head=paper(s);notes=[R(0,'——根据《战国策·魏策四》相关内容改写。')];size=28}
  pic=road
 }
 return render()
}
const strokeNames={守:'点 点 横钩 横 竖钩 点',株:'横 竖 撇 点 撇 横 横 竖 撇 捺',待:'撇 撇 竖 横 竖 横 横 竖钩 点',宋:'点 点 横钩 横 竖 撇 捺',耕:'横 横 横 竖 撇 点 横 横 撇 竖',折:'横 竖钩 提 撇 撇 横 竖',颈:'横撇 点 横 竖 提 横 撇 竖 横折 撇 点',释:'撇 点 撇 横 竖 撇 点 横撇 捺 横 横 竖',其:'横 竖 竖 横 横 横 撇 点',复:'撇 横 竖 横折 横 横 撇 横撇 捺'};
