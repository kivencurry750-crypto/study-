// 配图都是 Gemini 照清单画的水彩，图在页面里只存一份，这里按名字取。每张按 500×333 摆。
const soil='#835231';
const defs='<defs><clipPath id="bub"><ellipse cx="384" cy="74" rx="96" ry="58"/></clipPath><clipPath id="lei"><rect x="386" y="12" width="104" height="206"/></clipPath></defs>';
const use=(name,x=0,y=0,w=500)=>put('<use href="#art-'+name+'"/>',x+w/2,y+w/3,w/600);
const photo=(a,x,y,w,h)=>art(a,x,y,w,h,500,333);
const tag=(s,x,y,c=green,z=30)=>box(x-units(s)*z/2-12,y-z*.72,units(s)*z+24,z*1.44,'#fffffFe6',c,12,2)+tx(s,x,y,z,c);
const spots={
 1:{人:[205,165,85,135],手:[203,145,50,38],桩:[411,222,65,48],耒:[250,210,95,90]},
 2:{手:[180,128,35,26]},3:{手:[305,102,32,26],颈:[226,246,24,21]},
 5:{人:[194,188,125,128],耒:[155,292,98,36],手:[147,211,25,22],桩:[80,221,74,60]},
 7:{人:[178,181,75,140],空手:[180,161,95,30],路:[395,148,80,72]}};
const names={1:'守株_1耕田',2:'守株_2兔子跑',3:'守株_3撞桩',4:'守株_4捡兔',5:'守株_5守桩',6:'守株_6空等',7:'守株_7被笑话'};
// mode：0、4 被笑话，1 耕田，2 兔子跑来再撞上，3 守桩想兔子，5 守桩，6 捡兔，7 傍晚空等
function field(mode=1,u=1,spot='',ghost=false){
 const k=mode===0||mode===4?7:mode===2?(u<.6?2:3):mode===6?4:mode===7?6:mode===1?1:5;
 let a=use(names[k]);
 if(mode===3||mode===5&&spot==='泡')a+=e(204,88,6,5,'white',blue)+e(243,80,11,9,'white',blue)+e(384,74,99,61,'#fffffff2',blue,3)+(mode===3?g(use('守株_9兔子快跑',274,1,222),'',1,'clip-path="url(#bub)"')+e(384,74,97,59,'none',blue,3):'');
 if(ghost)a+=dash('M245 245Q300 312 390 310T478 276')+p('M494 268l-24 -1l10 20Z',green)+tag('要是从旁边跑过去',362,40);
 const r=spot==='泡'?[384,74,101,63]:spots[k]?.[spot];
 return a+(r?ring(...r):'')
}
function problem(n,h){
 if(n===16)return {title:'哪幅图画出了课文里“走”的意思？',options:['A 慢慢走过去','B 飞快地跑过去'],defs:'',pics:['守株_8兔子慢走','守株_9兔子快跑'].map(k=>use(k,35,0,330))};
 return {title:'小林碰巧猜对了一道题。接下来怎么做，就跟农夫犯了一样的错？',options:['A 以后都不动脑筋，等着猜对','B 把题再读一遍，弄懂怎么做'],defs:'',pics:['小林_1等着猜','小林_2弄懂'].map(k=>use(k,35,0,330))}
}
const way=place=>tag('北',30,34,blue)+tag('南',470,34,blue)+(place?tag('楚国',396,34,red):'');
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
   return box(x-w/2+5,y,w-10,h,'white',hi===k?gold:'#d7e2cc',18,hi===k?6:2)+photo(field(k===4?4:k,1,sp),x,y+(h-35)/2,w-20,h-47)+tx('①②③④'[k-1],x,y+h-21,34,green)}).join('');
 const render=()=>{
  const [top,y]=head,wide=字?744:980,H=547-y,ph=notes.length?H-Math.min(74*notes.length,H*.45):H;
  return defs+top+photo(pic,wide/2+10,y+ph/2,wide-10,ph-6)+(字?card(字,872,y+H/2):'')+(notes.length?rows(notes,21,y+ph,wide-14,H-ph,size,'center'):'')
 };
 if(n===50)return done();
 if(n===1||n===2){
  pic=n===2&&on('到了结尾')?field(0):field(1,f(s.slice(0,2),4));
  return defs+photo(pic,500,323,850,443)+big(n===1?'第二单元'+show('第五课','　5 守株待兔'):show('为什么',b[0]))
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
  if(n===10){字=on('宋国')?'宋 sòng 宋代、宋朝':'';pic=field(1,1,on('树桩')?'桩':'人')+tag('宋国',390,50,green,34);notes=[[A('宋国','宋国有个农夫，'),A('田里','田里有个树桩。')]]}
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
  if(n===13)return defs+head[0]+rep(5,i=>put(e(0,0,13,25,soil)+e(-3,30,10,9,soil),78+74*i,206+i%2*35,.79,80))+show('腾空',use('守株_9兔子快跑',100,300,330))+rows([[A('走路','今天说走路'),A('走路',' → 步行')],[A('走','兔走触株'),A('跑',' → 跑',red)]],485,112,500,433,46)+show('跑',tx('②〔走〕跑。',688,487,36,green));
  if(n===14){pic=on('“折”')?field(2,1,on('颈')?'颈':''):field(2,.3);字=focus([['折','折 zhé 折断、折纸'],['颈','颈 jǐng 颈部、长颈鹿']]);notes=[[...meaning('触','触','撞','撞'),...meaning('折','　折','断','断'),...meaning('颈','　颈','脖子','脖子')]]}
 }
 if(n===16||n===18){pic=n===16?field(2,1,'手'):on('农夫')?field(6):field(2,.32);if(n===18)notes=[[A('跑','走 → 跑',red),A('碰巧','　碰巧得到一只兔子')]]}
 if(n>=19&&n<=25){
  set(3,...({20:['因','释','耒'],21:['其','释其耒'],23:['冀','复','得兔'],24:[['放下','释其耒'],['守在','守株'],['希望','冀'],['再','复得兔']],25:['守株']}[n]||[]));
  pic=field(1);
  if(n===19){notes=[[A('做了','做了什么？'),A('想了','想了什么？')]];if(on('耒'))pic=field(1)+g(field(5),'',Math.max(.01,Math.min(1,f('耒',1.2))))}   // 放下耒只慢慢换这一次，后面几句都停在这张图上
  if(n===20){pic=field(5,1,on('耒')||on('释')?'耒':'');if(on('耒'))pic+=box(384,10,108,210,'white',gold,10,4)+g(use('守株_10耒',278,5,320),'',1,'clip-path="url(#lei)"');notes=[[...meaning('因','③因','于是','于是'),...meaning('释','　④释','放下','放下'),...meaning('耒','　⑤耒','古代','古代的农具')]]}
  if(n===21){字='其 qí 其中、其实';pic=field(5,1,on('放下')?(on('守株')?'桩':'耒'):on('手')?'手':'');notes=[R('释其耒',b[0])]}
  if(n===23){pic=field(5,1,'泡');字=on('复')?'复 fù 重复、复习':'';notes=[[...meaning('冀','冀','希望','希望'),...meaning('复','　复','再','再'),...meaning('得兔','　得兔','得到','得到兔子')]];if(on('注释'))pic+=tag('⑥冀',60,40)+show('希望',tag('希望',150,40,red))}
  if(n===24){pic=field(on('希望')?3:5);notes=[[A(0,'做的事'),A('放下',' → 放下耒，'),A('守在','守着树桩')],[A('希望','心里的愿望'),A('再得到',' → 再得一只兔子')]]}
  if(n===25){字=focus([['守','守 shǒu 守门、守护'],['“待”容易','待 dài 等待、对待']]);pic=field(3,1,focus([['守','人'],['树桩','桩'],['兔子','泡']]));notes=[R('守',b[0]),[A('等待','等待的待',red),A('服侍','　服侍的侍',blue)]]}
 }
 if(n>=26&&n<=29){
  set(4,...({27:['复','不可','身'],28:['为'],29:['而']}[n]||[]));
  pic=field(4,n===26?f('兔不可',4):1);
  if(n===26&&!on('宋国'))pic=field(on('兔不可')?7:3);
  if(n===27||n===28){
   const spec=n===27?[[A('复','　冀'),A('复','复',red),A('复','得兔'),A('盼着',' → 希望再得到')],[A('不可','兔不可'),A('不可','复',red),A('不可','得'),A('不能',' → 不能再得到')],meaning('身','身','自己','自己')]:[[A('因为','因为'),A('第四声',' wèi',blue)],[A('这里','身'),A('这里','为',red),A('这里','宋国笑'),A('被',' → 被')]];
   return defs+head[0]+photo(n===27?field(4,1,on('身')?'人':''):field(4,1,on('谁被')?'路':''),216,329,411,364)+rows(spec,440,128,540,411,44)+(n===28?show('第二声',tx('wéi',506,347,31,red)):'')
  }
  if(n===29)notes=[[A('兔子','再没得到兔子，'),A('自己','自己却被人笑话了。')]]
 }
 const ask='课后第2题　那个农夫为什么会被别人笑话？';
 if(n===30)return defs+big(ask,62,46)+[['捡到',6,'碰巧捡到一只兔子'],['第二天',5,'地也不种，坐着等兔子']].map(([k,m,w],i)=>show(k,photo(field(m),255+490*i,295,470,330)+tx(w,255+490*i,500,42,i?red:ink))).join('');
 if(n===47)return defs+[['想得',field(3),'想得到兔子','守着树桩'],['想到',use('南辕_1飞驰')+way(true),'想到楚国','一直向北']].map(([k,a,wish,act],i)=>show(k,photo(a,255+490*i,215,470,330)+tx(wish,255+490*i,420,42)+tx('↓',255+490*i,464,32,green)+tx(act,255+490*i,508,42,red))).join('')+show('他们用',tx('？',500,464,70,red));
 if(n===48){const end=on('我用的办法');return defs+(end?'':photo(on('乘车人')?use('南辕_1飞驰')+way(true):field(3),500,320,790,420))+big(end?b[1]:b[0],end?280:52,50)}
 if(n===31){pic=field(2,on('要是')?.3:1,'',on('要是'));notes=[[A('碰巧','碰巧撞上一次'),A('要是',' → 下次也会撞上吗？')]]}
 if(n===32||n===49)return defs+strip([1,2,3,4],116,257,focus(n===32?[[0,2],['连田',3],['笑话',4]]:[['耕田',1],['碰巧',2],['放下',3],['结果',4]]))+ (n===32?big(ask,61,44):'')+rows([n===32?[A('偶然','把偶然当成必然'),A('连田',' → 放下农具等兔子'),A('笑话',' → 被人笑话')]:[A('碰巧','碰巧得到兔子'),A('放下',' → 放下农具，守着树桩'),A('没等',' → 没等到，被人笑话')]],22,390,956,137,41,'center');
 if(n===33||n===35)return photo(use(n===35&&on('弄懂')?'小林_2弄懂':'小林_1等着猜'),500,235,700,440)+(n===35?big(show('一次猜对','不能光靠运气，')+show('还得','要靠自己努力。'),500,54):'');
 // 看图背诵：老师一边提示，一边把那句原文写在图下面，不停下来等
 if(n===36||n===37){const [a,z]=n===36?[1,2]:[3,4],next=n===36?'第二幅':'第四幅';return defs+strip([a,z],60,383,on(next)?z:a)+[[a,n===36?'有什么？':'看泡泡'],[z,n===36?'结果':'看田边']].map(([k,w],i)=>show(w,tx(ancient[k-1],259+482*i,495,33,red))).join('')}
 if(n===38)return defs+[1,2,3,4].map((k,i)=>{const x=255+490*(i%2),y=130+275*(i>>1);return photo(field(k),x,y-18,440,215)+tx('①②③④'[i]+ancient[i],x,y+116,31,ink)}).join('');
 if(n>=39&&n<=46){
  let road=use(n===39||n===40&&!on('叫住')?'南辕_1飞驰':n===40||n===45?'南辕_2拦车':n===41||n===42?'南辕_3不在乎':'南辕_7越走越远');
  if(n===39)road+=way(false);
  if(n>40||n===40&&on('南边'))road+=way(true);
  if(n===46)road+=(on('往北')?line('M210 84H90',green,8)+p('M66 84l28 -14v28Z',green):'')+line('M290 84H410',red,8)+p('M434 84l-28 -14v28Z',red);
  if(n===39||n===41||n===45||n===46)head=[n===39?big('阅读链接'+show('南辕北辙','　南辕北辙　辕 yuán　辙 zhé'),62,46):n===46?big('课后第3题'+show('南边','　想往南，')+show('往北','偏往北')+show('方向反',' → 方向错了'),62,47):big(b[0],64,48),113];
  if(n===40||n===42){
   let chunks=s.split(' '),k=0,chunk=chunks[0];
   for(let c of chunks){if(idx>=k)chunk=c;k+=c.length+1}
   head=paper(chunk,[],true,40);
  }
  const three=['南辕_4马','南辕_5车夫','南辕_6盘缠'];
  if(n===42){const y=head[1],h=547-y;return defs+head[0]+photo(road,330,y+h/2,640,h-6)+three.map((k,i)=>{const cy=y+(i+.5)*h/3,at='没关系#'+(i+1);return show(at,box(700,cy-h/6+4,250,h/3-8,'white',gold,14,4)+photo(use(k),825,cy,240,h/3-16))}).join('')}
  if(n===43)return defs+big('三次“没关系”',56,48)+three.map((k,i)=>{const x=173+327*i,w=['马快','车夫','盘缠'][i];return show(w,box(x-157,110,314,300,'white',focus([['马快',0],['车夫',1],['盘缠',2]])===i?gold:'#d7e2cc',18,5)+photo(use(k),x,225,300,210)+tx(['马跑得快','车夫本领大','盘缠带得多'][i],x,372,44))}).join('')+show('车头',tx('可车头还朝着北边！',500,480,54,red));
  if(n===44){const [a,y]=paper(s);return defs+a+photo(road,500,y+(518-y)/2,980,518-y)+tx('——根据《战国策·魏策四》相关内容改写。',975,538,23,ink,'end')}
  pic=road
 }
 return render()
}
const strokeNames={守:'点 点 横钩 横 竖钩 点',株:'横 竖 撇 点 撇 横 横 竖 撇 捺',待:'撇 撇 竖 横 竖 横 横 竖钩 点',宋:'点 点 横钩 横 竖 撇 捺',耕:'横 横 横 竖 撇 点 横 横 撇 竖',折:'横 竖钩 提 撇 撇 横 竖',颈:'横撇 点 横 竖 提 横 撇 竖 横折 撇 点',释:'撇 点 撇 横 竖 撇 点 横撇 捺 横 横 竖',其:'横 竖 竖 横 横 横 撇 点',复:'撇 横 竖 横折 横 横 撇 横撇 捺'};
