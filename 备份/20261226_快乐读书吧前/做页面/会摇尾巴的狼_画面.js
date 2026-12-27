const strokeNames={装:'点 提 竖 横 竖 横 点 横 撇 竖提 撇 捺',驯:'横折 竖折折钩 提 撇 竖 竖',良:'点 横折 横 横 竖提 撇 捺',善:'点 撇 横 横 竖 横 点 撇 横 竖 横折 横',伸:'撇 竖 竖 横折 横 横 竖',谢:'点 横折提 撇 竖 横折钩 横 横 横 撇 横 竖钩 点',尘:'竖 撇 点 横 竖 横',凶:'撇 点 竖折 竖',恶:'横 竖 竖 点 撇 横 点 斜钩 点 点',狠:'撇 弯钩 撇 横折 横 横 竖提 撇 捺',猎:'撇 弯钩 撇 横 竖 竖 横 竖 横折 横 横',拾:'横 竖钩 提 撇 捺 横 竖 横折 横'};
const paragraphs=['',join(5),join(8),join(11,16),join(24),join(28,31),join(35),join(39),join(41),join(44),join(53),join(57)];
const wolfGrey='#77828b',edge='#393b42',cream='#fff3d8',beige='#99764f';
const animalDefs='<defs>'+grad('wall','c59161 ac7652 764834')+grad('hill','fff3bb e3b577 f9e3ac',true)+grad('wool','ffffff fff9de ecd4aa',true)+grad('grey','a4adb2 7c8690 535866')+'</defs>';
const wool='url(#wool) #fff5d9',grey='url(#grey) #858993';
function wolfFace(mood='alert',mouth=0,teeth=false){
 const angry=mood==='mad',plead=mood==='soft',half=mood==='half',gap=mouth+(teeth?12:0);
 const ear=p('M-11 0L-13 -31Q4 -28 14 0Z',wolfGrey,edge,2)+p('M-6 -4L-9 -21L7 -3Z','#d8a692');
 let jaw=p('M-52 1Q-50 10 -7 20L11 8L-9 1Z',cream,edge,2);
 return put(ear,-14,-19,.86,plead?-62:5)+put(ear,18,-18,1,plead?95:42)+
 p('M-25 -13Q-7 -38 23 -21L37 -9L29 -8L39 8L28 6L33 19Q17 29 0 23L-18 13L-27 -2Z',grey,edge,2)+
 (gap?p('M-55 -1L0 -4L-6 14L-45 '+(gap+5)+'Z','#632e32',edge,2)+e(-30,gap*.66,12,gap*.28,'#e28880'):'')+
 put(jaw,-2,2,1,-gap*.92)+
 p('M-24 -16Q-39 -11 -63 -14Q-63 -1 -49 1Q-4 8 8 5L25 1L9 -9Z',grey)+
 p('M-59 -6Q-28 -1 -18 -5L8 0L-4 7L-51 1Z',cream)+line('M-61 -3Q-39 5 -7 4L3 0',edge,2.1)+
 (teeth?rep(5,i=>put(p('M0 0L6 0L4 8Z','white',edge,.75),-50+i*8,1+i*.65)):'')+
 e(-62,-10,8,7,'#29242a')+e(-64,-13,2.5,1.6,'#a5abae')+
 [-19,3].map((x,i)=>put((half?line('M-6 -2q7 5 14 1',edge,3):e(0,0,6.3,7,'#fffcf1',edge,1.3)+e(-2,-1,3.4,4,edge)+e(-3,-2,1.1,1.1,'white'))+line(angry?'M-8 -5L7 -12':plead?'M-7 -13L7 -8':'M-7 -10Q1 -15 8 -10',edge,2.6),x,-12+i,.93,0,.93)).join('')
}
function tail(angle=0){
 return put(p('M0 0Q40 -30 106 -21L98 -15L130 -8L109 3L112 8Q47 22 0 10Z',grey,edge,2.4)+p('M93 -21L106 -21L98 -15L129 -8L109 3L111 8L88 11L96 1L79 -4Z','#434850')+line('M30 0l18 -7l-6 6l17 -7','#c0c4bf',2),0,0,1,angle)
}
function wolf(mood='alert',mouth=0,angle=0,teeth=false,reach=0){
 let paw=mood==='soft'?'M-14 -84L-37 -62L-12 -55':reach?'M-13 -91L-53 -120L-76 -144':'M-13 -85L-43 -64L-70 -79';
 return put(tail(angle),24,-26)+line('M25 -26L42 -9L22 0',edge,14)+
 p('M-50 -104Q-28 -130 -5 -110L-8 -99L9 -103L5 -94Q42 -63 37 -26Q33 -5 6 -15Q-27 -28 -37 -78Z',grey,edge,2.4)+
 p('M-48 -101L-26 -91L-34 -89L-18 -82Q-30 -71 10 -42L4 -30Q-28 -36 -37 -73Z',cream)+
 line('M13 -42L-8 -24L9 -7L-12 -3',edge,17)+line('M13 -42L-8 -24L9 -7L-12 -3',wolfGrey,12)+
 e(-13,-3,12,5,cream,edge,1.7)+e(21,-1,11,5,cream,edge,1.7)+
 put(line(paw,edge,14)+line(paw,wolfGrey,10),-12,-4,.85)+line(paw,edge,15)+line(paw,wolfGrey,11)+
 put(wolfFace(mood,mouth,teeth),-37,-114,1,mood==='mad'?14:25)
}
function goatFace(jaw=0){
 let horn=p('M0 0Q-9 -27 -33 -33Q-7 -37 8 -7Z','#c59656',beige,1.8);
 return put(horn,-10,-16)+put(horn,10,-18,.96,40)+
 p('M-10 -13Q-51 -23 -43 -9Q-28 2 -14 0M12 -15Q53 -26 44 -13Q36 1 15 -3',wool,beige,2)+
 p('M17 -11L39 -15L21 -5M-19 -10L-39 -13L-20 -3','#edb998')+
 p('M-12 24Q-15 48 0 57L-1 49L5 54L13 27Z',wool,beige,1.5)+
 p('M-23 -11Q-16 -30 10 -24Q29 -22 20 5L12 29Q-4 42 -13 29Z',wool,beige,2)+
 [-12,12].map(x=>put(e(0,0,5,6,'white',edge,1.2)+e(1,2,3,3.6,edge)+line('M-6 -8Q0 -12 6 -8',edge,1.6),x,0)).join('')+
 p('M-6 18Q0 14 7 18L1 23Z',edge)+(jaw?e(1,27,7,jaw*.45,'#69382f'):line('M-6 27q6 2 13 -1',edge,1.7))
}
function goat(jaw=0,lean=0,walk=0){
 return p('M-36 -44Q-72 -49 -64 -79L-44 -65Z',wool,beige,2)+
 [-38,19,-21,35].map((x,j)=>put(line('M0 -49L-2 -22L1 -4',beige,11)+line('M0 -49L-2 -22L1 -4',cream,8)+line('M0 -4l5 2',edge,7),x,0,1,Math.sin(walk*10+j*3)*walk*12)).join('')+
 p('M-53 -49Q-59 -82 -11 -83Q28 -86 53 -69L64 -39Q47 -19 16 -30Q-48 -19 -53 -49Z',wool,beige,2)+p('M-38 -56Q-8 -34 29 -46Q14 -23 -25 -36Z','#e1c99e', 'none',1,.66)+put(goatFace(jaw),61,-48+lean,.88,-22)
}
const shrub=(x,y,size)=>put(rep(7,j=>put(e(0,-18,8,19,['#679868','#91b064','#bbca76'][j%3]),0,0,1,j*25-70)),x,y,size);
// 脚从左边的坑沿滑开，身子向前栽，尾巴翻起。
function slipping(u){
 const dust=rep(5,i=>e(146+i*10,105+i*i*2,5-i*.5,3,'#f7cf80',beige,1));
 const trail=line('M108 85l27 7M119 73l27 12','#bd742b',4)+
  dash('M163 84Q217 91 224 157','#fff5bf',5)+p('M225 171l-14 -22l24 -2Z','#fff5bf');
 const fall=g(wolf('alert',10,20),'scale(-1 1)');
 return dust+trail+put(fall,130+104*u,105+119*u*u,.6+.18*u,22+61*u)+
  line('M397 131v108','#fff5bf',8)+p('M397 263l-18 -32h36Z','#fff5bf')
}
function pit(o={}){
 let {mood,jaw=0,bleat=0,angle=-9,teeth,up=0,walk=0,lean=0,mark='',dust=0}=o;
 let a=box(3,4,494,321,'#edf6ef','none',34)+p('M3 109Q38 71 98 96Q210 23 347 86Q421 34 497 75V149H3Z','#bfdabc')+shrub(39,95,1.25)+shrub(456,92,1.6)+
 p('M3 107Q67 94 159 106L430 105Q464 98 497 106V278Q494 333 436 329H55Q0 333 3 286Z','url(#hill) #f5d394')+
 p('M148 103Q217 118 432 103Q464 288 427 304Q361 336 184 306Q125 294 148 103Z','url(#wall) #ad7854','#a87046',2)+
 rep(14,i=>line('M'+(160+20*i)+' 119l'+(i%3*3-4)+' '+(38+12*Math.cos(i)),'#daab794a',4))+
 e(286,285,125,18,'#5a341c63')+line('M8 103Q74 87 148 103M432 104Q460 94 489 104','#8ab35f',10)+
 rep(6,i=>shrub(17+i*21,103,.38))+shrub(443,103,.68);
 if(!o.noGoat&&walk<1)a+=g(put(goat(bleat,lean,walk),87-25*walk,95,.87,0,.87).replace(walk>.02?'scale(0.87 ':'_none', 'scale(-0.87 '),'',1-smooth((walk-.58)/.4));
 if(o.fall!==undefined)a+=slipping(o.fall);
 else if(!o.onlyTail)a+=put(wolf(mood,jaw,angle,teeth,up),267-up*28,284-up*37,1);else a+=put(tail(-10),268,275);
 if(dust>0)a+=g(rep(13,j=>e(313+j*8,285-dust*(j%5*13+21),9+j%3*5,7+j%4*3,'#f8d495','none',0,.61)), '',.9*dust);
 if(o.path)a+=dash('M147 95Q130 125 170 150','#fff4a4',4);
 if(mark==='tail')a+=ring(355,250,78,41);
 if(mark==='face')a+=ring(220,164,70,58);
 if(mark==='mouth')a+=ring(195,159,40,25);
 if(mark==='trap')a+=dash('M151 118Q131 290 188 300L262 309','#fff8cb',4);
 if(o.route)a+=dash('M200 266Q157 173 170 131Q125 209 180 272','#fff',3)+p('M181 276L166 269L177 261Z','white');
 return a
}
function story(item,jump=false,words=''){
 let shape=box(6,6,286,209,'#fffdf4',blue,42,3);
 let chick=e(188,142,33,28,'#ffcf4f',beige,2)+e(170,113,23,23,'#ffda58',beige,2)+e(163,109,3.2,4,ink)+p('M149 115L135 122L152 125Z','#e8912d')+line('M183 170v11h-8M199 170v11h-9',beige,4)+e(200,142,17,11,'#eab041');
 return g(shape,'',1,'stroke-dasharray="10 8"')+e(12,223,9,7,'white',blue,2)+e(-15,239,5,4,'white',blue,2)+
 (item==='chick'?tx('狼说的',150,41,31,blue)+chick+(jump?put(wolf('soft'),95,156,.36,-15)+line('M50 97l-12 -10M82 94l-3 -14',gold,3):''):
 line('M83 39l-4 68l8 55',beige,26)+line('M83 39l-4 68l8 55',cream,22)+line('M87 157l10 9',edge,23)+words.split('、').map((v,j)=>tx(v,192,92+j*52,36,green)).join(''))
}
function winter(hold=false,awake=false,injured=false,jaw=0){
 const snake=put(line('M-50 3Q-21 21 12 4Q43 -15 13 -13Q-32 -7 -13 5Q9 8 16 -34','#476e4c',15)+line('M-50 3Q-21 21 12 4Q43 -15 13 -13Q-32 -7 -13 5Q9 8 16 -34','#90b26c',10)+e(13,-36,17,11,'#80aa60','#476e4c',2)+(awake?e(7,-39,3,3,ink)+line('M-4 -32l-12 4',red,2):line('M5 -38l6 1',ink,2)),0,0);
 return box(0,6,500,308,'#deedf4','none',41)+e(249,262,235,50,'white')+rep(4,j=>put(p('M0 0L-40 70L-20 66L-51 102H54L23 66L40 70Z','#94b4ae')+p('M0 0L-28 47L-4 36L27 47Z','#fff'),j<2?55+j*67:381+64*(j-2),45+j%2*50,1))+
 rep(15,j=>e(23+j*32,42+(j*37)%150,3.5,3.5,'white'))+
 put(line('M-25 -67L-33 -6M23 -70L33 -6','#344154',25)+line('M-32 -6h18M30 -6h21',edge,15)+p('M-42 -181Q0 -210 46 -182L65 -54Q8 -41 -58 -55Z','#657f9e',edge,3)+p('M-15 -184L24 -132L39 -188Z','#f6dbaf')+line('M38 -182L-18 -64','#405d75',13)+
 e(4,-215,39,43,'#fad19f',beige,2)+p('M-40 -216Q-44 -278 13 -267Q54 -260 44 -216L22 -239L-27 -229Z',edge)+line('M-43 -231L38 -245','#ac633a',11)+e(-4,-211,3.5,4,ink)+e(24,-215,3.5,4,ink)+(jaw?e(11,-193,9,jaw*.51,'#70342c'):line('M3 -192q9 -6 18 -2',ink,3))+
 (hold?put(snake,12,-126,.88):put(snake,164,-9,1.24))+
 line(hold?'M-41 -161L-53 -107L16 -115M40 -160L58 -120L-2 -126':'M-35 -163L-60 -86M39 -148L78 -90','#526c8c',31)+
 (hold?e(11,-114,14,11,'#ffd7a3')+e(-2,-127,13,10,'#ffd7a3'):e(-60,-83,12,13,'#ffd7a3')+e(80,-87,12,13,'#ffd7a3'))+
 (injured?line('M66 -207l13 -13M69 -192h21M65 -176l14 9',gold,5):''),hold?245:194,288,1,injured?-8:0)
}
function problem(n,h){
 return n===20?{title:'狼为什么编出一只等着它救的小鸡？',options:['A 想显得自己很善良，让老山羊救它','B 想请老山羊先把小鸡救上去'],icon:put(wolfFace('soft',5),70,57,.91,14)+(h?e(22,17,18,14,'#fff',blue)+tx('唉',22,17,20,blue):'')}:{title:'老山羊看到什么，才完全认定坑里的是狼？',options:['A 狼半闭着眼睛','B 狼有一条硬尾巴'],icon:put(goatFace(),58,48,.89,-16)}
}
// 同卡显示两个字，各自保留描写入口。
function pairCard(pair,x,y){
 return put(box(-109,-110,218,220,'#fffaf0','#e9c990',18,3)+
  pair.map(([ch,py,examples],i)=>put(g(
   box(-52,-105,104,210,'transparent','none')+tx(py,0,-73,29,green)+tx(ch,0,-12,80,red)+
   examples.map((w,j)=>tx(w,0,48+j*33,27)).join(''),'',1,'data-write="'+ch+'"'),i?53:-53,0)).join(''),x,y)
}
function frame(n,t,live=false){
 const {s,b,idx,time,on,f,show,focus,paper,rows}=cues(n,t);
 if(n===68)return done();
 let para=n<=7?1:n<=9?2:n<=22?3:n<=26?4:n<=33?5:n<=37?6:n<=40?7:n<=42?8:n<=51?9:n<=56?10:11;
 let txt=n<4||n>=59?'':paragraphs[para],links=[],spec=[],pic='',word='',font=42;
 const A=(k,v,c)=>[k,v,c],R=(k,v,c)=>[A(k,v,c)],M=(k,z,q,v)=>[A(k,z,red),A(q,' → '+v)],keys=(...args)=>links=args.map(k=>Array.isArray(k)?k:[k,k]);
 const title=(v,y=60,z=52)=>tx(v,500,y,Math.min(z,920/units(v)),green);
 const speaking=n===60||n===16||n===31||[5,8,11,24,28,35,39,44,53,57,64].includes(n)&&s.slice(0,idx+1).lastIndexOf('“')>s.slice(0,idx+1).lastIndexOf('”');
 const goatTurn=[8,24,35,44,57].includes(n),vol=live?+D[n].lip[Math.floor(t/.08)]||0:0,lip=vol&&speaking?vol*2+(Math.sin(t*39)+1)*3:0;
 const voice=speaking?'<g data-voice="role"/>':'';
 const scene={mood:n>=10&&n<=22?'soft':n>=29&&n<=37?'half':n>=54?'mad':'alert',jaw:goatTurn?0:lip,bleat:goatTurn?lip:0,teeth:n>=54,noGoat:n===1,lean:n>=8?8:0};
 const fig=(o,x,y,w,h)=>art(pit(o),x,y,w,h,500,334);
 function arrange(){
  let [head,y]=paper(txt,links,true,txt===paragraphs[3]?31:0),h=548-y,withCard=!!word;
  if(!pic)pic=pit(scene);
  let side=spec.length>0,w=side?(withCard?308:432):withCard?735:970;
  let sheet=head+art(pic,14+w/2,y+h/2,w,h-3,500,334);
  if(withCard)sheet+=(Array.isArray(word)?pairCard:card)(word,869,y+h/2);
  if(side)sheet+=rows(spec,w+30,y,(withCard?744:982)-w-30,h,font,'left');
  return animalDefs+voice+sheet
 }
 if(n===1)return animalDefs+fig({onlyTail:true,noGoat:true},500,337,822,410)+title(show('会摇','6 会摇尾巴的狼'),67,65)+show('严文井',tx('严文井',500,126,32));
 if(n===2){spec=[R('好朋友',b[0],red),R('吃掉',b[1]),R('这时候',b[2])]}
 if(n===3){
  let all=['陷阱','模样','驯良','凶相'],z=focus(all.map(k=>[k,k]));
  return all.map((k,i)=>{let x=250+i%2*500,y=147+Math.floor(i/2)*250,j=[1,0,0,1][i];
   return box(x-203,y-108,406,216,'#fffaf0','#ecd6b5')+
    show(k,tx(['xiàn jǐng','mú yàng','xùn liáng','xiōng xiàng'][i],x,y-55,49,green))+
    [...k].map((ch,l)=>tx(ch,x-47+l*94,y+32,94,z===k&&l===j?red:ink)).join('')}).join('')
 }
 if(n===4&&!on('课后')){
  return rep(2,i=>box(50+i*472,41,427,393,'#fffaf0','#d3c4ab')+rep(i?6:5,j=>{let a=i*5+j,x=79+472*i,y=85+j*57;return show(.38*a,tx('①②③④⑤⑥⑦⑧⑨⑩⑪'[a],x,y,32,green))+tx(paragraphs[a+1].slice(0,11)+'…',x+31,y,28,ink,'start')}))+title('①—⑤　　　⑥—⑪',498)
 }
 if(n===4){spec=[R('课后',b[1])];scene.noGoat=true}
 if(n===5){
  scene.up=on('怎么爬')&&!on('老山羊')?Math.sin(Math.PI*f('怎么爬',time('老山羊')-time('怎么爬'))):0;
  scene.noGoat=!on('老山羊');keys(['怎么爬','怎么爬也爬不上来'],['老山羊',''],'连忙',['说',''])
 }
 if(n===6){scene.mark='trap';scene.route=on('爬上去');scene.up=on('爬上去')&&!on('滑下')?.7:0;keys('陷阱',['爬上去','爬不上来']);spec=[R('陷阱',b[0]),R('哪个词',b[1])]}
 if(n===7){keys('连忙','好朋友','友情');spec=[M('连忙','连忙','一开口','急着求救'),R('好朋友',b[1])]}
 if(n===8){keys(['谁','？'],['为什么',''],['去了','？#2']);scene.lean=11*f('问')}
 if(n===9){keys(['你是谁','谁'],'为什么');spec=[R('你是谁',b[0]),R('为什么',b[1])]}
 if(n===10)spec=[R('先听',b[0])];
 if(n===11)scene.mood=on('装')?'soft':'alert';
 if(n===12){
  keys('狗','忠诚','驯良',['开头','']);word=on('驯良')?[['驯','xùn',['驯良','温驯']],['良','liáng',['良好','优良']]]:'';spec=[M('忠诚','忠诚','一心','一心一意'),M('驯','驯良','温顺','温顺听话'),R('哪个字',b[1])]
 }
 if(n===13){keys('装');word=on('装')?'装 zhuāng 假装、服装':'';spec=[R('看得见',b[0]),R('老山羊',b[1])];scene.lean=12;if(on('自己看'))pic=box(0,0,500,330,'#cb9563','none',42)+put(wolfFace('soft'),282,169,3.25,24)}
 if(n===14){
  keys('装',['模','模样']);
  let [head,y]=paper(txt,links,false,31);
  return head+(on('模')?rows([[A('模样','模样'),A('mú',' mú',red)],[A('模型','模型'),A('mó',' mó',red)]],40,y,915,549-y,63,'block'):(tx('装',715,382,182)+show('衣',ring(716,385,18,12))+rows([[A('壮','壮',red),A('衣','＋衣',blue),A('点',' → 装')]],79,y,479,548-y,71)))
 }
 if(n===15)spec=[R(0,b[0])];
 if(n===16||n===17||n===22){
  let bubble=n!==16||on('小鸡');
  if(n===16)word=on('善良')?'善 shàn 善良、友善':'';
  if(n===17){keys('犹豫','毫不犹豫');spec=[M('犹豫','犹豫','拿不定','拿不定主意'),M('毫不','毫不犹豫','一点','一点也不迟疑')]}
  if(n===22){txt='';spec=[R('救小鸡','想显得自己很善良',red),M('善良','编故事','心软','博得同情')]}
  if(bubble)pic=pit(scene)+g(put(story('chick',n!==16||on('跳')),287,9,.7),'',n===22?1-f('心软',1):1)
 }
 if(n===18||n===19){
  const change=n===18,k=change?'我毫不':'跳',a=change?'狼掉进陷阱里':'事实 → 狼掉进坑里',b2=change?'我毫不犹豫地跳了下来':'编的故事 → 狗跳下去救小鸡';
  function compare(v,c,y){
   let [l,r]=v.split(c),z=43,x=348+units(l)*z;
   return tx(l,348,y,z,ink,'start')+tx(c,x,y,z,on(c)?red:ink,'start')+tx(r,x+z,y,z,ink,'start')
  }
  return animalDefs+fig({noGoat:true,fall:f('掉',1.2)},168,130,313,218)+show(change?'狼掉':'掉',compare(a,'掉',138))+line('M50 267H949','#e6d8c0',2)+show(k,put(story('chick',true),37,302,.92)+compare(b2,'跳',405))
 }
 if(n===20||n===47){txt='';pic=put(n===20?wolfFace('soft'):goatFace(),250,166,2.55,n===20?15:-15)}
 if(n===23){scene.lean=12;spec=[R('第四段',b[0])]}
 if(n===24){scene.lean=8+4*Math.sin(t*5);keys('几眼',['说',''],'倒',['狼！','狼#2'])}
 if(n===25||n===45||n===29){
  const pairs=n===25?['很像','就是']:n===45?['很像','也还是']:['很像狼','狼狗'];
  const start=n===25?['看了几眼','换成']:n===45?['比比','也还是']:['你说','那我'];
  keys(...pairs.map((v,i)=>[n===29&&i===0?'你说':v,v]));
  let [head,y]=paper(txt,links,false);
  let active=focus(pairs.map((v,i)=>[n===29&&i===0?'你说':v,v]));
  let lines=b.map((v,i)=>{let [l,r]=v.split(pairs[i]);return [A(start[i],l),A(start[i],pairs[i],active===pairs[i]?red:ink),A(start[i],r)]});
  return animalDefs+head+fig({...scene,mark:n===45?'tail':''},147,(y+545)/2,284,253)+rows(lines,310,y,672,545-y,45)
 }
 if(n===26){keys('很像');spec=[[A(0,'看了几眼'),A('很像',' → 很像狼')],R('怀疑','→ 起疑心',red)]}
 if(n===27)spec=[R('改口','它怎么改口？'),R('再听','想叫羊做什么？')];
 if(n===28){scene.mood=on('半闭')?'half':'alert';keys('半闭',['说',''],'狼狗',['所以',''],'特别亲')}
 if(n===30){keys('跟羊特别亲');spec=[R('跟羊',b[0])]}
 if(n===31&&on('伸下'))pic=pit(scene)+put(story('leg',false,show('舔毛','舔毛')+show('咬虱子','、咬虱子')),289,4,.69);
 if(n===32){scene.path=on('往下');keys(['羊腿','伸下一条腿']);spec=[R('伸',b[0])]}
 if(n===33){
  keys('只要','舔毛','咬虱子','答谢',['伸腿','伸下一条腿']);scene.path=!on('却');scene.jaw=on('张嘴')&&!on('只要')?14:0;
  word=focus([['答谢','谢 xiè 答谢、感谢'],['伸腿','伸 shēn 伸手、伸展']]);spec=[M('只要','只要','容易','说得容易'),M('答谢','答谢','其实','哄羊伸腿')]
 }
 if(n===34){spec=[R('你跟','羊的话',green),R('中间','老山羊说'),R('中间','羊的话',green)];if(on('羊的话')){let [head,y]=paper(txt);let i=0;head=head.replace(/<text [^>]*>[^<]+<\/text>/g,a=>{let c=i++;return c>=txt.indexOf('老山羊')&&c<txt.indexOf('，“')+1?a:a.replace(ink,green)});return animalDefs+head+fig(scene,265,(y+550)/2,490,550-y)+rows(spec,556,y,418,550-y,47)}}
 if(n===36){keys('花言巧语');spec=[R('跟羊','跟羊特别亲、'),R('好多','给你舔毛、帮你咬虱子'),R('骗人的','→ 花言巧语',red)]}
 if(n===37){keys('狡猾','你骗不了我');spec=[R('狡猾',b[0],red),R('听出','听出花言巧语'),R('你骗不了我','→ 你骗不了我',green)]}
 if(n===38)spec=[R('第七段',b[0])];
 if(n===39)keys('请您',['相信',''],'的的确确',['不信',''],'你看');
 if(n===40){keys('赶忙','您','的的确确');spec=[M('赶忙','赶忙','急了','急着让羊相信')];if(on('动作'))pic=box(0,0,500,330,'#d6ab7a','none',34)+put(tail(-12),55,213,3)}
 if(n===41||n===42||n===43||n===49){
  if(n===41){scene.angle=on('使劲')&&!on('尘土')?-9+16*Math.sin((t-time('使劲'))*10):-9;scene.dust=f('扑',.64);keys('使劲','扑扑扑','尘土')}
  if(n===42){keys('扑扑扑','尘土','使劲');scene.dust=1;word=on('尘')?'尘 chén 尘土、灰尘':'';spec=[[A('使劲','使劲 → ',red),A('扑','扑扑扑')],R('尘土','→ 尘土扬起来')]}
  if(n===43){scene.dust=1-f('第九段',1.8);scene.lean=10;spec=[R('哪个字',b[0])]}
  if(n===49){txt='';spec=[M('硬尾巴','硬尾巴','露了','认出是狼')];scene.mark='tail';scene.angle=on('一摇')?-9+16*Math.sin(f('一摇',1)*Math.PI*2):-9}
 }
 if(n===44){keys('硬',['心里',''],'也还是',['凶恶',''],'谁也不会');if(on('硬'))scene.mark='tail'}
 if(n===46){keys('完全明白','凶恶');scene.mark='tail';word=on('凶恶')?[['凶','xiōng',['凶猛','凶手']],['恶','è',['凶恶','恶意']]]:'';spec=[R(0,'看见硬尾巴'),R('完全','→ 完全明白',red),R('凶恶','凶恶 xiōng è')]}
 if(n===50||n===51||n===67){
  const review=n===67,step=focus(review?[['装成',1],['狼狗',2],['摇起',3],['走开',4]]:n===50?[['先',1],['接着',2],['最后',3]]:[['先',1],['接着',2],['最后',3]]);
  let mini=review?[put(wolfFace('soft'),23,9,1.56),put(wolfFace('half'),23,18,1.56),put(tail(-10+10*Math.sin(t*6)*(step===3)),-92,20,1.44),put(goat(),-14,60,1.12)]:[put(goatFace(),0,6,1.53,-14),put(wolfFace('half',10),31,3,2.2,12),put(tail(-7),-123,9,1.9)];
  let strip=mini.map((v,i)=>{let w=956/mini.length;return put(box(-w/2+5,-115,w-10,230,'#f9f6e8',step===i+1?gold:'#d6dbbf',23,step===i+1?6:2)+v,22+(i+.5)*w,243)}).join('');
  let label=n===50?[[A('先','先……'),A('接着','接着……'),A('最后','最后……')]]:review?[[A('装成','装成狗'),A('狼狗',' → 说是狼狗'),A('摇起',' → 摇尾巴')],[A('老山羊','老山羊看一看，听一听，'),A('看穿','识破了它')]]:[[A('很像','看外形，起疑心'),A('听出',' → 听出花言巧语'),A('硬尾巴',' → 看到硬尾巴，'),A('认定','认定是狼')]];
  return animalDefs+strip+(n===50?title('课后第2题'):n===51?show('已经',title('老山羊什么时候看出来的？',58,43)):'')+rows(label,24,371,952,175,42,'center')
 }
 if(n===52){spec=[R('第十段',b[0])];scene.mark='mouth'}
 if(n===53){scene.mood=on('凶相')?'mad':'alert';scene.teeth=on('龇');if(on('咧开')&&!scene.teeth)scene.jaw=10;keys('咧开嘴','龇着牙',['对老',''],'老家伙',['不快',''])}
 if(n===54){keys('咧开嘴','龇着牙','凶相');scene.mark=on('凶恶')?'face':'mouth';spec=[[A('凶相','凶相 xiàng'),A('表示',' → 样子')],R('相信',b[1])]}
 if(n===55){
  return animalDefs+rep(2,i=>put(box(-138,-105,274,210,'#f3d9af','none',24)+put(wolfFace(i?'mad':'soft',i?6:0,i),16,0,1.85,18),160,145+268*i))+
  rows([[A('好朋友','好朋友！',green),A('装得',' → 装亲热')],[A('你这','你这老家伙！',red),A('恶狠狠',' → 露出凶相')]],319,32,420,492,40)+show('恶狠狠',card('狠 hěn 狠心、凶狠',866,300))
 }
 if(n===56){
  if(!on('最后一段'))return tx('狼',286,141,164)+tx('狠',286,399,164)+show('良',ring(318,80,21,17))+show('良',tx('右边是良',630,141,69))+show('少了',tx('右边是艮',630,399,69));
  txt=paragraphs[11]
 }
 if(n===57){scene.walk=f('走开',Math.max(.35,D[n].d-time('走开')-.12));scene.lean=12-9*f('一眼')}
 if(n===58){keys('轻蔑','一眼','收拾','猎人');word=focus([['收拾','拾 shí 拾起、拾取'],['猎人','猎 liè 猎人、打猎']]);spec=[R('几眼',b[0]),R('一眼',b[1]),M('收拾','收拾','对付','对付')]}
 if(n===59||n===60){
  let reply=n===60&&t>=D[n].d-.12;
  return animalDefs+voice+put(wolfFace('mad',lip,true),145,138,1.72,16)+put(goatFace(),126,400,1.72,reply?24:-15)+
  rows([[A(0,'狼　你这老家伙！不快点儿过来，',reply?ink:red)],R(0,'　　等我出去就吃掉你！',reply?ink:red)],248,50,733,183,46)+line('M49 267H951','#d5dfcd',3)+
  rows([R(0,'老山羊　你不会活多久了，',reply?green:ink),R(0,'　　　　猎人会来收拾你的。',reply?green:ink)],248,310,733,182,46)
 }
 if(n===61)return animalDefs+fig({...scene,walk:.45},500,144,500,264)+show('课后',title('课后第3题'+show('农夫','　阅读链接《农夫与蛇》'),305,40))+show('第二十页',art(winter(),500,447,530,192,500,334));
 if(n===62||n===63||n===64){
  txt=n===63?'':s;pic=winter(n!==62||on('怀里'),n===64&&on('苏醒'),n===64&&on('咬'),lip);
  if(n===63)spec=[M(0,'农夫可怜蛇','暖过来','把蛇放在怀里')];
  if(n===64)return voice+paper(s)[0]+art(pic,500,351,567,307,500,334)+tx('——根据《伊索寓言》相关内容改写。',500,530,28,green)
 }
 if(n===65||n===66){
  if(n===65&&!on('对照')){txt=D[64].s;keys(['一醒','一'],['就咬','就'],['“一”','一'],['“就”','就']);pic=winter(true,true,true);return arrange()}
  let lines=n===65?[R('对照',b[0]),R('对照',b[1])]:[M('识破','识破骗局','平安','平安走开'),[A('没想到','没看清危险'),A('结果',' → 被蛇咬伤，中毒身亡')]];
  return animalDefs+fig({...scene,walk:.39},192,119,348,223)+art(winter(true,true,true),192,352,348,219,500,334)+
   rows([lines[0]],385,26,600,191,44)+rows([lines[1]],385,246,600,194,43)+show(n===65?'提醒':'保护',title(b[2],505,46))
 }
 return arrange()
}
