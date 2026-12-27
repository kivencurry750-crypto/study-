const dark='#302c34',stem='#578553',legs=(d,w=3,c=dark)=>p(d,'none',c,w);
const both=fn=>[-1,1].map(a=>g(fn(a),xy(0,0,a,0,1))).join('');
const tint=grad('shell','ffb274 ef482e b22e23',true)+grad('armor','948382 504651 211d27',true)+grad('blade','c5dc75 92bb62 52864c')+grad('glass','ecfbfc b3d8df 92bbb4')+grad('facet','94cbbb 477e75 243b42',true);
function eyeBall(x,y,r){
 let a=e(0,0,50,50,pigment('facet'),dark,2);
 for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){
  let X=i*11+(j%2)*5.5,Y=j*9.5;
  if(X*X+Y*Y<2050)a+=put(p('M-5 -3L0 -6L5 -3V3L0 6L-5 3Z','none','#c9e7c7',.9,.8),X,Y)
 }
 return put(a+e(-18,-22,9,7,'white','none',0,.6),x,y,r/50)
}
function dragon(fly=false){
 let a=fly?e(0,39,24,37,pigment('armor')):rep(10,i=>e(0,24+i*11,8-i*.47,9,pigment('blade'),dark,1.4));
 a+=both(()=>legs('M8 -9L31 -30L47 -16L54 -20M9 0L37 9L49 29L57 28M8 10L28 34L27 55L36 61',2.7));
 a+=e(0,0,20,27,fly?dark:pigment('blade'),dark,2);
 a+=both(()=>rep(fly?1:2,i=>put(p('M0 0Q60 -35 119 -17C161 -2 128 13 92 12Q43 12 0 0Z',pigment('glass'),'#50818b',1.5,.8)+legs('M2 0Q56 -10 130 -8M44 -5L63 -20M64 -8L87 11M90 -9L106 -18',1,'#78a8a9'),10,-7+i*15,fly?.7:1,fly?54:i*27-14)));
 return put(a+e(0,-31,24,18,dark)+both(()=>eyeBall(14,-34,16)),0,-20,1,fly?-23:134)
}
// 0 合拢，1 刚落下，2 膜翅折短。两片鞘翅绕前胸后缘向外转。
function lady(state=0,spots=7){
 const black='#211f29';
 const feet=both(()=>legs('M24 -35L48 -52L62 -39L71 -42M36 -5L67 -9L76 9L86 8M34 23L57 45L61 63L73 68',4.5,black));
 const head=both(()=>legs('M9 -69Q12 -85 26 -91',2.6)+e(26,-91,3,3,black))
  +e(0,-65,21,18,black)+e(0,-43,40,24,black)
  +both(()=>p('M21 -59Q35 -55 35 -44L26 -48Z','#fff4ce'));
 let a=feet+e(0,13,49,64,black)+head;
 if(state){
  a+=rep(5,i=>legs('M-29 '+(-14+i*17)+'q29 12 58 0',2,'#565060'));
  a+=both(()=>state===1?
   p('M6 -32C23 -4 131 73 103 116C73 157 21 77 6 -32Z','#b7e3ef','#406881',2.2,.93)
   +legs('M7 -30Q51 73 98 119M35 29L69 40L85 76L62 72L55 100M85 76L106 90M62 72L30 55',1.7,'#608eaa'):
   p('M6 -30Q49 -6 31 49Q21 74 5 54L2 3Z','#b7e3ef','#4c7892',2)
   +legs('M6 -28L29 37L5 22L23 57M11 53L23 34L12 6',1.8,'#608eaa'));
 }
 const shell=p('M0 -42C32 -45 57 -24 58 15C60 52 35 82 0 82Z',pigment('shell'),black,2.4)
  +[[33,-9],[42,27],[19,54]].map(([x,y])=>e(x,y,9.6,9.6,black)).join('')
  +(spots===7?p('M0 -27A11 11 0 0 1 0 -5Z',black):'')
  +p('M12 -36Q38 -33 48 -8Q33 -27 12 -29Z','#ffdbb3','none',0,.82);
 return a+both(()=>put(put(shell,0,42),0,-42,1,state?-68:0))
}
function leaf(bite=false){
 return p('M-167 35Q-141 -59 -20 -58Q74 -60 154 -8Q109 80 -8 75Q-99 74 -167 35Z',pigment('blade'),stem,2)+legs('M-182 38Q-40 14 133 -7M-98 22L-77 -27M-54 16L-25 60M-13 11L36 -39M21 6L65 49M75 0L98 -15',2.3,'#678d50')+(bite?p('M-75 -72L-70 -35Q-58 -18 -43 -30Q-29 -9 -16 -34Q-4 -29 5 -62Z','#fff'):'')
}
function meal(good,hint=false){
 const aphid=put(legs('M-7 -6L-14 -13M0 -6L2 -17M7 -4L18 -11M-8 6L-16 12M0 6L2 15M7 4L18 10',2)+e(6,0,14,10,'#c2d045',dark,2)+e(-8,0,6,7,'#5c6d23',dark,2)+legs('M-10 0L-21 -8M-10 1L-23 6',1.4),-1,0,1.14);
 return put(put(leaf(!good),21,good?12:35,.84)+(good?aphid:'')+put(lady(),-84,-39,.76,118),hint?248:210,128,hint?1.22:1)
}
function problem(n,h){
 const [title,...options]=D[n].b.split('\n');
 return {title,options,defs:tint,pics:n===39?[meal(false,h),meal(true,h)]:null}
}
function beetle(){
 const limb='M42 -1L74 23L96 38L126 39L132 44M20 3L-8 32L-25 53L-43 54L-49 49M5 2L-58 24L-87 34L-118 32L-132 39';
 return put(put(legs(limb,5,'#655965'),10,-18,1,-8)+legs(limb,6)+p('M4 -20C-11 -65 -131 -83 -113 -33Q-100 4 -2 17Z',pigment('armor'),dark,2.5)+legs('M-110 -51Q-54 -47 -8 -18',2,'#a4928e')+e(20,-6,34,27,pigment('armor'),dark,2)+p('M21 -24Q42 -47 61 -36Q44 -37 40 -12',dark)+e(52,5,20,17,pigment('armor'),dark,2)+e(57,3,4,4,'#ffefcf')+legs('M61 13L72 24L77 21M64 10L83 19L86 15',2)+p('M62 1Q97 8 122 -16Q125 -31 116 -43L121 -45L129 -37L134 -49L139 -47L135 -24Q151 -29 152 -44L157 -44L158 -36L166 -42L169 -38Q145 3 63 13Z',pigment('armor'),dark,2),-22,5)
}
function hopper(dirt=false,fan=0,spit=false,draw=false){
 let c=draw?'#fff':dirt?'#726359':pigment('blade'),k=dirt?'#45372f':'#476837';
 let leg='M-54 1L-99 5L-103 42H-116M-37 5L-66 25L-50 63H-66M-21 6L63 -43L100 62L120 67';
 let a=put(legs(leg,3,k),17,-13,.9,-7)+e(dirt?6:22,3,dirt?66:91,dirt?26:14,c,k,2);
 if(fan)a+=put(p('M0 0Q35 -113 144 -77Q146 -32 0 0Z','#ffd4dd','#d78794',2)+legs('M0 0L63 -75M0 0L92 -80M0 0L123 -73',1,'#e892a2'),-24,-7,fan);
 a+=p(dirt?'M-45 -20L-90 -24L-93 10L-56 20Z':'M-49 15L-111 -53L-44 -25Z',c,k,2)+legs(dirt?'M-85 -20L-141 -45M-80 -23L-118 -63':'M-110 -52L-151 -97M-107 -48L-123 -102',1.7,k)+e(-78,dirt?-10:-24,5,5,dark)+e(-79,dirt?-11:-25,1.6,1.6,'white');
 a+=e(-39,0,30,20,c,k,2)+put(p(dirt?'M-30 -18Q30 -33 73 11Q15 28 -30 -18Z':'M-36 -14Q0 -29 139 29Q28 24 -36 -14Z',c,k,2)+legs('M-30 -12L55 9',2,k)+(dirt?rep(4,i=>e(i*17,-9+i*4,5,5,dark)):''),0,0,1,-fan*13)+legs(leg,3.8,k)+legs('M-21 6L63 -43',9,k)+legs('M-21 6L63 -43',5,dirt?'#98856a':'#aad068');
 return a+(spit?e(-100,21,9,9,'#995933')+e(-113,31,4,4,'#995933'):'')
}
const flower=(part=0)=>(part!==2?rep(9,i=>put(e(0,-23,10,22,'#ffda59','#e5a238',1.4),0,0,1,i*40)):'')+(part!==1?e(0,0,15,15,'#cc802e'):'');
const book=box(-138,-101,276,210,'#85b6a5',stem,20)+box(-129,-109,260,208,'#fff8e9','#b09a70',16)+rep(7,i=>legs('M-141 '+(-78+i*26)+'h22',5,'#b89c75'));
const skirt=p('M-36 -66H36Q45 14 73 51Q0 82 -73 51Q-39 -10 -36 -66Z',pigment('armor'),dark,2)+legs('M-36 -54H36M-12 -51L-36 52M15 -51L31 54',2,'#a89ba2');
const grass=legs('M90 113Q104 41 58 -21M97 112Q111 59 144 45',5,stem)+p('M60 -18Q-8 -15 -21 24Q41 13 60 -18',pigment('blade'));
function cart(q){
 const wheel=e(0,0,22,22,'#efd5a3','#9f683e',5)+legs('M0 -21V21M-21 0H21',3,'#9f683e');
 return box(-194,-98,388,196,'#f3f8f2','#88a89c',65,2)+put(legs('M-112 14L-8 -7',3,'#ac8054')+p('M-157 -23H-70L-83 19H-140Z','#d9a174','#925534',2)+put(wheel,-110,27,1,q*270)+put(beetle(),22,1,.69),-12+q*65,6)
}
function ant(turn,move,crumbOn=true,hole=true){
 let body=legs('M0 -5L-26 -23L-39 -19M-4 0L-39 1L-50 12M-4 6L-23 29L-39 34M6 -5L23 -25L40 -21M6 0L38 0L49 9M6 6L23 28L35 34M-7 -28L-24 -40M7 -28L24 -40',3)+e(0,27,14,20,pigment('armor'))+e(0,0,10,13,dark)+e(0,-22,13,13,dark)+legs('M0 0V27',4);
 let crumb=box(-65,-11,130,22,'#e8b761','#b9823c',8)+rep(6,i=>e(i*20-51,0,3,3,'#aa7336'));
 return (hole?e(0,-73,36,34,'#6b4c39','#c7966c',6):'')+put(body,0,68+22*turn-29*move,.8)+(crumbOn?put(crumb,0,23-58*move,1,90*turn):'')
}
function lampScene(n,t){
 const {time,f,on}=cues(n,t);
 const fly=f('呜',time('扑')-time('呜')),hit=f('扑',.35),drop=f('摔在',.69),lift=f('住',.42);
 const back=f('扑',1.2),near=f('飞来',time('摔在')-time('飞来'));
 const x=153+35*f(0,time('呜'))+339*fly-179*back+146*near+100*drop;
 const y=380-130*fly+64*back-14*near+126*drop-36*lift;
 const lamp=p('M616 249L419 478H953L770 249Z','#fff5c9')+legs('M693 161V201',5,'#426162')+e(693,246,28,25,'#ffdb61','#edab41',3)+p('M609 249Q635 188 693 188Q751 188 777 249Z','#49757a','#315a5c',3)+legs('M610 249H777',7,'#305159')+e(587,475,129,10,'#dcc689','none',0,.6);
 const wing=!on('摔在')?put(p('M0 0Q-144 -91 -148 -39Q-150 -3 0 0Z',pigment('glass'),'#648384',2)+legs('M0 0L-132 -37',2,'#749997'),-20,-16,.8,18+13*Math.sin(t*34)):'';
 const stars=on('晕')&&!on('轻轻')?rep(3,i=>{let a=i*2.094+t*4;return put(p('M0 -14L4 -5L14 -4L7 3L9 13L0 8L-9 13L-7 3L-14 -4L-4 -5Z','#ffcb45','#cc8234',1.6),36+72*Math.cos(a),-80+14*Math.sin(a),1,a*57)}):'';
 const bug=put(wing+beetle(),0,0,.78,-6*fly+27*hit-21*drop+24*Math.sin(drop*Math.PI));
 const approach=f('轻轻',.78),close=f('捏',.43),skin='#ffdbb9',edge='#995e48';
 const palm=p('M-45 205L-49 122Q-80 98 -84 56L-88 -10Q-86 -31 -65 -12L-55 59Q1 16 44 61Q63 99 28 130L32 207Z',skin,edge,2.5)+p('M-58 144Q-5 154 42 143L50 221H-66Z','#75b2bb','#447884',3);
 const finger=p('M-23 93Q-9 71 -12 46L-23 -4Q-29 -27 -44 -25Q-62 -23 -54 -4L-45 40Q-34 59 -61 77',skin,edge,2.5)+p('M-40 65Q-44 44 -29 42Q-20 42 -16 51Q-6 39 6 52Q23 45 32 66L35 80Q42 98 21 99L-25 94Q-43 91 -40 65Z',skin,edge,2.5)+legs('M-16 51L-10 71M6 52L13 74M-42 -15Q-34 -15 -32 -4',2,edge);
 const dy=202*(1-approach),gap=26*(1-close);
 return lamp+(on('扑')&&hit<1?legs('M582 214L564 187M560 230L536 221M600 201L597 180',6,gold):'')+put((approach?put(palm,-gap,dy):'')+bug+stars+(approach?put(finger,gap,dy):''),x,y)
}
function frame(n,t){return '<defs>'+tint+'</defs>'+insects(n,t)}
function insects(n,t){
 const {s,b,on,f,show,focus,paper,rows,layout}=cues(n,t),empty=['',12];
 const para=(mark,ids,links=[],read=true)=>paper(mark+' '+join(...ids),links,read);
 const title=(k,v,y=86)=>show(k,tx(v,500,y,58,green));
 if(n===1)return tx('4* 昆虫备忘录',500,206,86,ink)+show('第四课',ring(316,182,23))+show('汪曾祺',tx(b[1],500,357,47,red));
 if(n===2)return tx('昆虫'+(on('备忘录')?'<tspan fill="'+red+'">备忘录</tspan>':'备忘录'),500,76,56)+layout(['',114],book+show('记下来',put(dragon(),0,0,.77)),[[['备忘录','备忘录 → ',red],['怕忘了','怕忘了，'],['记下来','记下来']]],362);
 if(n===103)return title(0,'昆虫备忘录')+rows([[['开头','开头　',green],['琢磨','琢磨蜻蜓的眼睛']],[['结尾','结尾　',green],['顶讨厌','“顶讨厌”',red]],[['哪只','哪只虫子惹他了？']]],96,138,808,375,52,'block');
 if(n===104){
  const words=[['备忘录','bèi wàng lù','怕忘了，记下来的话'],['灵敏','líng mǐn','反应很快'],['膜翅','mó chì','像薄纱一样的翅膀'],['褐色','hè sè','像泥土那样的深棕色']];
  const current=words.findLastIndex(([w])=>on(w));
  return tx('读准字音，弄懂意思',500,47,43,green)+words.map(([w,py,m],i)=>show(w,wordCard(w,py,m,268+i%2*465,199+Math.floor(i/2)*231,432,211,i===current))).join('')
 }
 if(n===5||n===6||n===65){
  const hd=paper(D[6].s,n===6?['蜻蜓','瓢虫','蚂蚱','默读','说说'].map(k=>[k,k]):n===65?[['最感兴趣','最感兴趣的内容']]:[]);
  if(n===5)return title(0,'4* 昆虫备忘录')+put(hd[0],0,142)+show('提示',legs('M27 165V313M974 165V313',5,red)+tx(b[0],500,409,52,green));
  return layout(hd,n===65?tx('☆',0,0,118,gold):'',n===65?['最感兴趣','哪儿']:[[['默读','默读课文，'],['说说','说说你最感兴趣的内容。',green]]],260)
 }
 if(n===8)return ['复眼','花大姐','独角仙','蚂蚱'].map((v,i)=>{
  let x=258+i%2*478,y=120+Math.floor(i/2)*175;
  const hot=on(v)&&!on('请暂停')&&(i===3||!on(['花大姐','独角仙','蚂蚱'][i]));
  return box(x-208,y-71,416,142,hot?'#ffeba6':'#fffaf0',hot?red:'#dce6d6',23,hot?5:2)+tx('①②③④'[i]+(on(v)?' '+v:''),x,y,54,hot?red:green)
 }).join('')+show('最想说',tx(b[2],500,463,43,red));
 const vocab=(hd,pic,cards,caption='')=>{
  const h=544-hd[1],cy=hd[1]+h/2;
  return hd[0]+fit(pic,226,cy,408,h-8)+cards.map(([k,w,py,m],i)=>show(k,wordCard(w,py,m,577+i*266,cy-(caption?26:0),250,Math.min(182,h-(caption?69:10)),true))).join('')+(caption?tx(caption,710,516,32,green):'')
 };
 if(n<=15){
  const hd=para('①',[10,13],({10:[['一直','一直'],['琢磨','琢磨'],['好多小','好多小眼睛'],['一个大','一个大眼睛']],11:[[0,['一直','琢磨']]],12:[['小眼睛','小眼睛']],13:[['是每','是#3'],['还是','还是'],['总是','琢磨不出来']],15:[[0,'总是琢磨不出来。']]})[n]||[]);
  if(n===9)return vocab(hd,put(dragon(),-75,0,.78)+show('复眼',ring(-56,3,25)),[['复眼','复眼','fù yǎn','许多小眼合成的眼']],on('怎么看')?'长什么样？怎么看东西？':'');
  if(n===10)return layout(hd,put(dragon(),-75,0,.78)+show('小眼睛',legs('M-45 -1L44 -24',2,green)+eyeBall(108,-8,79)));
  if(n===11)return vocab(hd,eyeBall(-54,0,64)+show('玉石',e(75,10,52,57,'none','#7fbc9d',25)),[['琢磨','琢磨','zuó mo','反复地想'],['打磨','琢磨','zhuó mó','打磨玉石']]);
  if(n===12||n===13)return layout(hd,eyeBall(-65,0,85)+show(n===12?'小眼睛':0,ring(-65,0,12))+show(n===12?'一朵花':0,put(flower(),104,0,1.46)),n===12?[[[0,'好多小眼睛'],['合在一起',' → 一个大眼睛',green]],'怎么看']:[]);
  const y=hd[1],h=542-y;
  return hd[0]+[0,1].map(i=>show(n===15?0:i?'还是':'每只',put(put(flower(i?1:0),85,0,.8)+put(flower(i?2:0),187,0,.8)+tx(D[14].b.split('\n')[i+1],510,0,38,green),0,y+h*(i+.5)/2.65))).join('')+show(n===14?0:'记下来',tx(b[0],500,y+h*.87,36,red));
 }
 if(n<=19){
  let k=n===17?f('噌',.4):n>=18?1:0;
  let pic=grass+g(put(dragon(),64,-45,.56)+put(dragon(true),-53,-51,.36),xy(28*k,-22*k),1-k)+rep(4,i=>show(n===16?99:n===17?cues(n,t).time('走近')+i*.34:0,e(-170+i*37,73+i%2*15,12,7,'#ad8464')))+show(n===18?'还没':99,'<path d="M-39 72L50 -4" stroke="#c66b43" stroke-dasharray="7 6" stroke-width="3"/>');
  let hd=para('②',[17],n===17?['视觉','灵敏','还有一段距离','就发现了','噌'].map(k=>[k,k]):n===18?[['还没','还有一段距离'],['就发现了','就发现了']]:n===19?[['噌','噌']]:[]);
  if(n===18)return vocab(hd,pic,[['灵敏','灵敏','líng mǐn','反应很快']],on('就发现了')?'还没走近，就发现了':'');
  if(n===19)return vocab(hd,pic,[['噌','噌','cēng','一下子飞走的声音'],['拟声词','拟声词','nǐ shēng cí','模仿声音的词']]);
  return layout(hd,pic,n===17?[]:['看到'])
 }
 if(n<=23){
  const hd=paper('③ '+D[21].s+(n===20&&!on('听听')?'':'\n④ '+D[22].s),n===21?[['曾经','曾经']]:n===22?[['！','！'],['！#2','！#2']]:n===23?[['喊停','还是不要'],['曾经','曾']]:[]);
  const kid=art('昆虫_复眼小孩',0,0,.65);
  if(n===23)return vocab(hd,kid,[['曾经','曾','céng','曾经'],['汪曾祺','曾','zēng','汪曾祺（姓曾）']],on('喊停')?b[0]:'');
  return layout(hd,kid,n===20?['一对']:[])
 }
 if(n===126){
  const hard=on('硬翅');
  const hd=para('①',[25],[['膜翅','膜翅'],['硬翅','硬翅']]);
  return layout(hd,lady(1)+(hard?ring(70,-42,67,51):ring(65,77,53,64)),[[['膜翅','膜翅　',hard?ink:red],['里面','里面的薄翅膀']],[['硬翅','硬翅　',red],['外面','外面的硬壳']],[['保护','保护着膜翅',green]]],490,38,320,302)
 }
 if(n<=30||n===66){
  const hd=n===66?empty:n===30?para('②',[30],[['花大姐','花大姐']]):para('①',[25],({25:['款款','折好','黑绸衬裙','膜翅','顺顺溜溜','收拢','严丝合缝'].map(k=>[k,k]),26:[['款款','款款']],27:[['裙子','黑绸衬裙'],['破折号','——'],['膜翅','膜翅']],28:[['膜翅','膜翅'],['黑绸衬裙','黑绸衬裙']],29:[['折得','折好'],['收拢','收拢'],['严丝','严丝合缝']]})[n]||[]);
  let fall=n===24?0:n===25?f('款款',1.6):n===26?f('款款',2):1;
  const state=n===30?0:n===25||n===29||n===66?on('收拢')?0:on(n===29?'折得':'折好')?2:1:1;
  let pic=put(leaf(),0,69,.8)+put(lady(state),0,-53+fall*52,.77);
  if(n===28){
   let lines=[[[0,'把什么比作什么？'],['把膜翅','膜翅',red],['黑绸',' → 黑绸衬裙',red]],[['哪里像','哪里像？　　　　'],['都薄','薄、',red],['软软','软，',red],['藏在','都在里面',red]],[['写出了','写出了什么？　　'],['瓢虫折','折好膜翅，',red],['整理裙子','像在整理裙子',red]]];
   return hd[0]+put(lady(on('折起')?2:1),345,hd[1]+70,.68)+show('黑绸',put(skirt,650,hd[1]+86,1.04))+rows(lines,118,hd[1]+170,852,369-hd[1],40)
  }
  if(n===26)return vocab(hd,pic+show('薄翅膀',ring(51,59,40,49)),[['款款','款款','kuǎn kuǎn','慢慢地、轻轻地']]);
  if(n===29){
   pic+=show('紧紧',legs('M0 -31V61',3,red));
   return vocab(hd,pic,[['折得','顺顺溜溜','shùn shùn liū liū','折得平平整整'],['严丝','严丝合缝','yán sī hé fèng','合得很紧，没有缝隙']])
  }
  let spec=({24:[[['落下','落下来'],['收翅膀',' → 收翅膀',green]]],27:[[['破折号','破折号后面说明了']],[['膜翅','“黑绸衬裙”是什么',green]]],30:[[['花大姐','花大姐',red]]],66:[[['感兴趣','说哪件事'],['瓢虫',' → 瓢虫收翅膀',green]],[['因为','说哪儿有趣'],['大姐',' → 像大姐整理裙子',green]]]})[n]||[];
  return layout(hd,pic,spec)
 }
 if(n<=38){
  const hd=para('③',[32,35,37],({32:['朱红的','瓷漆似的','“星”'].map(k=>[k,k]),33:[[0,'瓷漆似的'],['翘舌','似的']],34:[[0,'不能瞎点'],['吃什么','有的']],35:['吃蚜虫','益虫','吃马铃薯嫩叶','害虫'].map(k=>[k,k]),37:[['你们','你们'],['改改口味','改改口味']],38:[['你们','你们'],['劝','改改口味']]})[n]||[]);
  if(n===33)return vocab(hd,lady(0,on('画七星')&&!on('第七颗')?6:7),!on('似的#2')?[['瓷漆','瓷漆似的','cí qī shì de','像瓷漆一样亮']]:[['似的#2','似的','shì de','像……一样'],['似乎','似乎','sì hū','好像']],on('还添')?'七星瓢虫，还添吗？':'');
  if(n===35)return layout(hd,put(meal(true),-157,-162,.6)+put(meal(false),-157,-31,.6),[[['吃蚜虫','吃蚜虫'],['益虫',' → 益虫',green]],[['吃马','吃马铃薯嫩叶'],['害虫',' → 害虫',red]]],340);
  const pic=n<=34?put(leaf(),0,34)+put(lady(),-5,-14,1.05):put(meal(false),-200,-107,.95);
  return layout(hd,pic,n===31?[[['数圆点','数圆点'],['再看','　看它吃什么']]]:n===34?[[[0,'七星瓢虫'],['一颗',' → 七个圆点',red]]]:n===36?['怎么劝']:n===38?[[['你们','“你们” → 花大姐　好名字！',green]],[['你们','叫她，'],['劝','劝她']],[['当人写','→ 把瓢虫当人写，'],['喜欢','透着喜欢',red]]]:[])
 }
 if(n===41)return layout(empty,put(meal(true),-211,-95)+tx('✓',130,-76,56,green),[[[0,'吃蚜虫的瓢虫'],['保护','是益虫。',green]]]);
 if(n<=44){
  let hd=n===43?paper('① '+D[43].s,[],true,35):para('①',[43],n===44?[['呜','呜'],['扑','扑']]:[]);
  if(n===43)return hd[0]+lampScene(n,t);
  let a=n===44?f('呜',1.5):0,fall=n===44?f('扑',.4):0;
  const pic=p('M95 -86L13 64H180Z','#fff2be')+p('M57 -73Q95 -132 133 -73Z','#748c86')+legs('M95 -120V-95',3)+show(n===44?'呜':99,put(beetle(),-117+a*200,-31-39*Math.sin(a*Math.PI)+fall*76,.45,-8+fall*26));
  return layout(hd,pic+(n===44?put(grass,-72,70,.43)+g(put(dragon(),-48,44,.3),'',1-f('噌',.32)):''),n===42?[[['飞来','飞来？'],['落下','　落下？']]]:n===44?[[['呜','呜——',red],['扑','扑！　',red],['飞过来','飞来，'],['重重','重重摔下']],[['噌','噌——飞了。',red],['一下','　一闪就走']]]:[])
 }
 if(n<=50){
  const hd=n<=47?para('②',[46],n===45?[['霸王','霸王']]:n===46?['可能','约','壳','角。','霸王'].map(k=>[k,k==='角。'?'角#2':k]):[['硬壳','壳'],['个头','从头到脚，约有两寸'],['壳硬','壳多为深色，挺硬的'],['还有角','犀牛一样的角']]):para('③',[49],n===48?[]:n===49?[['据说','据说'],['拉着','拉着就走']]:[['力气','力气很大'],['拉着','拉着就走']]);
  let pic=n===47?put(beetle(),0,0,.93):beetle();
  if(n===46||n===47)pic+=on(n===46?'角。':'还有角')?ring(100,-17,59,45):on(n===46?'壳':'壳硬')?ring(-72,-18,70,47):on(n===46?'可能':'个头')?ring(0,0,166,94):'';
  if(n===49&&on('据说')||n===50)pic=cart(f('拉着',.87));
  if(n===50)return hd[0]+put(pic,500,hd[1]+87,.8)+rows([[['力气',b[0],green]],'泥做',[['举了',b[2],red]]],100,hd[1]+166,830,380-hd[1],36);
  if(n===47)return vocab(hd,pic,[['硬壳','壳','ké','硬壳、贝壳'],['地壳','壳','qiào','地壳']],on('还有角')?'个头大、壳硬、角威风':'');
  return layout(hd,pic,n===45?['霸王',[['样子','样子'],['本领','　　本领']]]:n===48?['本领']:[])
 }
 if(n===53)return tx('✓ ② 独角仙拉着泥制的小车走。',500,108,45,green)+rows(['据说','听说'].map((k,i)=>[[k,i?'换一换　':'原句　　',green],[k,k,red],[k,b[i].slice(2)]]),44,175,920,287,39);
 if(n===162){
  const comp=on('绿蚂蚱'),k=on('黑斑')?2:on('粗')?1:on('头是')?0:-1;
  const hd=para('④',[61],[['头是','方头'],['粗','粗短'],['黑斑','黑斑'],['绿蚂蚱','方头']]);
  const marks=[ring(-78,-3,29,31),ring(5,0,78,39),ring(25,-4,38,19)];
  const y=(hd[1]+397)/2;
  return hd[0]+put(hopper(true)+(comp?marks[0]:marks[k]||''),comp?282:500,y-5,comp?1.16:1.31)
   +(comp?put(hopper()+ring(-86,-29,42,35)+tx('尖头',-142,-29,31,green,'end'),691,y+14,1.04):'')
   +[['方头','fāng tóu','头是方的'],['粗短','cū duǎn','身子又粗又短'],['黑斑','hēi bān','翅上的黑点']].map(([w,py,m],i)=>i<=k?wordCard(w,py,m,195+305*i,469,278,149,i===(comp?0:k)):'').join('')
 }
 if(n<=63){
  let i=n<=55?1:n<=57?2:n<=59||n===60&&!on('最后一段')?3:4;
  let hd=para('①②③④'[i-1],[[55],[57],[59],[61]][i-1],({55:[['尖头','尖头'],['挂大','挂大扁儿']],57:['因为','形态好掌握','很好画'].map(k=>[k,k]),59:[['咯咯','咯咯'],['淡淡','淡淡的桃红色']],60:[['咯咯','咯咯'],['桃红色','淡淡的桃红色']],61:['粗短','方头','黑斑','褐色','顶讨厌'].map(k=>[k,k]),63:[['顶讨厌','顶讨厌']]})[n]||[]);
  let pic=hopper(i===4,n===59?f('膜翅',1):n===60&&i===3?1:0,n===61&&on('褐色')||n===63&&on('褐色'),n===56||n===57);
  if(n===55&&on('尖头'))pic+=ring(-86,-28,43,35);
  if(n===59&&on('淡淡'))pic+=ring(61,-65,63,40);
  if(n===61)pic+=on('褐色')?ring(-100,22,23):on('黑斑')?ring(25,-3,35,21):on('方头')?ring(-78,-4,28):on('粗短')?ring(-6,0,89,40):'';
  if(n===54)return vocab(hd,pic,[['蚂蚱','蚂','mà','蚂蚱'],['蚂蚁','蚂','mǎ','蚂蚁']]);
  if(n===57&&on('形态'))return vocab(hd,pic,[['形态','形态','xíng tài','样子、形状']]);
  if(n===63){hd=paper(D[59].s.split('。')[1]+'。\n'+D[61].s.split('。')[1]+'。',[['非常好看','非常好看'],['顶讨厌','顶讨厌']]);if(!on('土蚂蚱'))return tx('谁惹他了？',500,260,65,green)}
  return layout(hd,pic,({54:['蚂蚱的','蚂蚁'],56:['为什么'],57:['形态'],58:['听见','看见'],60:[[['耳朵','听 → 咯咯作响']],[['眼睛','看 → 膜翅是淡淡的桃红色']]],63:[[['前面','膜翅的颜色'],['非常好看',' → 非常好看',green]],[['土蚂蚱','土蚂蚱吐口水'],['顶讨厌',' → 顶讨厌',red]]]}[n]||[]))
 }
 if(n===64)return ['蜻蜓','花大姐','独角仙','蚂蚱'].map((k,i)=>put([dragon(),lady(on('收硬翅')?0:on('折膜翅')?2:on('花大姐')?1:0),beetle(),hopper()][i],148,84+130*i,.49)+show(k,tx(b[i],280,84+130*i,39,ink,'start'))).join('');
 if(n===67)return layout(empty,book+show('蚂蚁',tx(b[0],0,0,52,green)),[['长什么样','什么样？'],['本领','有什么本领？'],['趣事','发生了什么趣事？']].map(([k,v])=>[[k,v]]));
 const hd=paper(D[68].s,n===69?[[0,'黑亮亮'],['能搬','搬动'],['最有趣','转了转']]:[]);
 return layout(hd,n===68?ant(f('转了转',1.1),f('窄窄',1.6),on('饼干屑'),on('洞口')):ant(1,1),n===68?[]:['样子','本领','最有趣'])
}
