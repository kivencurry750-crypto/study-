const strokeNames={
渴:'点 点 提 竖 横折 横 横 撇 横折钩 撇 点 竖折',喝:'竖 横折 横 竖 横折 横 横 撇 横折钩 撇 点 竖折',
匀:'撇 横折钩 点 提',称:'撇 横 竖 撇 点 撇 横钩 竖钩 撇 点',致:'横 撇折 点 横 竖 提 撇 横 撇 捺',束:'横 竖 横折 横 竖 撇 捺',
配:'横 竖 横折 撇 竖折 横 横 横折 横 竖弯钩',甩:'撇 横折钩 横 横 竖弯钩',丧:'横 竖 点 撇 横 竖提 撇 捺',
追:'撇 竖 横折 横 横折 横 点 横折折撇 捺',扯:'横 竖钩 提 竖 横 竖 横',叹:'竖 横折 横 横撇 捺',逃:'撇 点 提 竖弯钩 撇 点 点 横折折撇 捺'};
const words={渴:'渴 kě 口渴、渴望',喝:'喝 hē 喝水、喝茶',匀:'匀 yún 均匀、匀速',称:'称 chèn 匀称、对称',致:'致 zhì 精致、别致',束:'束 shù 花束、光束',配:'配 pèi 配合、搭配',甩:'甩 shuǎi 甩开、甩手',丧:'丧 sàng 丧气、丧失',追:'追 zhuī 追赶、追问',扯:'扯 chě 拉扯、扯开',叹:'叹 tàn 叹气、赞叹',逃:'逃 táo 逃生、逃跑'};
const para=['',join(5),join(7),join(13),join(21),join(31),join(35,39,42),join(48)];
const bark='#844a30',tan='#cd7740',sand='#ffe9bf',hoof='#4c2b24';
const paintDefs='<defs>'+grad('hideJ','f6c686 dc8b4c b95d33')+grad('pondJ','bce8e3 8bcad6 dbefec')+grad('airJ','d9f0ef fffee1 c4dfa1')+'</defs>';
const panel=(a,x,y,w,h,v='0 0 600 310')=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+v+'" overflow="hidden" stroke-linecap="round" stroke-linejoin="round">'+a+'</svg>';
function antlers(c=bark,w=1){
 return [-1,1].map(sign=>g(line('M6 -15 Q7 -29 23 -45 Q40 -65 27 -100',c,7*w)+line('M18 -39 Q14 -56 18 -68 M30 -58 Q55 -67 51 -92 M33 -74 Q45 -92 40 -108 M45 -72 Q62 -76 64 -87 M11 -30 L6 -47',c,4.5*w)+line('M7 -18 Q9 -30 24 -45 Q38 -63 30 -89','#ffc886',1.6*w),xy(0,0,sign,0,1))).join('')
}
function headJ(o={}){
 const angry=o.sad,big=o.big,ear=o.ear||0;
 return antlers()+[-1,1].map(i=>g(p('M0 -9 Q-24 -8 -38 -28 Q-13 -30 -4 -17Z',tan,bark,2)+p('M-9 -14 L-31 -25 Q-13 -23 -9 -14','#ffe2ba'),xy(i*6,0,i,ear,1))).join('')+
 p('M-20 4 Q-26 -25 4 -23 Q21 -23 25 -5 L43 9 Q46 24 20 24 Q-16 26 -20 4',pigment('hideJ'),bark,2)+
 p('M-6 14 Q10 20 36 8 L40 17 Q30 29 1 21',sand)+e(40,10,6.5,5,hoof)+
 e(9,0,big?10:7,big?11:7.6,'#fff8ea')+e(11,0,big?7:5,big?9:6,hoof)+e(13,-3,2,2,'white')+
 line(angry?'M-1 -14 L18 -8':'M-1 -11 Q8 -17 16 -12',hoof,3)+
 (o.lip?e(32,20,7,o.lip,hoof):line(angry?'M24 22 Q28 17 37 20 L45 18':'M23 17 Q29 23 37 19',hoof,2.4))+e(-4,9,7,3,'#f99474','none',0,.65)
}
// 以蹄底为地面基准，四条腿分别绕肩、髋转动。水面复用同一帧的鹿。
function buck(o={}){
 const a=o.step||0,d=o.down||0,r=o.run||0,lean=o.lean||0;
 function leg(x,back,far){
  const ang=r*((back?32:-30)+(far?1:-1)*a*22)+(back?8:-3)*(far?1:-1)+lean*(back?22:-12);
  return put(p(back?'M-17 -7 Q-15 18 -24 44 L-13 103 L-4 103 L-13 47 Q8 28 13 -6Z':'M-11 -9 Q-8 20 -5 44 L2 103 H10 L5 45 Q15 13 12 -11Z',far?'#aa603b':tan,bark,1.8)+put(p('M-5 -2 L3 -2 L11 6 L-5 6Z',hoof),back?-8:6,102),x,10,1,ang)
 }
 let hx=68+d*51,hy=-69+d*106+(o.breath||0)*3;
 return leg(-36,true,true)+leg(47,false,true)+p('M-66 -11 Q-87 -32 -104 -18 Q-86 0 -64 1',tan,bark,2)+
 p('M-70 7 C-81 -55 9 -14 42 -32 Q'+(hx-16)+' '+(hy-17)+' '+(hx+10)+' '+(hy-9)+' Q'+(hx+22)+' '+(hy+3)+' '+(73+2*(o.breath||0))+' 6 C56 48 -60 48 -70 7Z',pigment('hideJ'),bark,2)+
 p('M-51 23 Q4 38 55 14 Q38 48 -51 23',sand)+leg(-49,true,false)+leg(40,false,false)+
 rep(9,i=>e(-53+i*9,-13+(i%2)*10,3.5,2.7,'#ffebbe'))+
 g(headJ(o),xy(hx,hy,o.turn?-1:1,d*48+(o.tilt||0),1))+
 (o.mark==='角'?ring(hx,hy-59,69,56):o.mark==='腿'?ring(-3,78,92,43):o.mark==='身'?line('M-68 -17 Q-58 -38 17 -28 L45 -36 M-51 15 L-67 57 L-43 114 M39 17 L52 113',red,4):'')
}
function catJ(leap=0,markHead=false){
 const mane='#9f4728',w='#efae46';
 return line('M-54 -8 Q-106 8 -98 -41 Q-96 -65 -117 -53',bark,7)+e(-117,-53,8,12,mane)+
 rep(4,i=>put(p('M-9 -10 Q-9 22 -16 43 L-7 66 Q14 74 13 60 L1 55 L12 -8',i%2?w:'#cb7c34',bark,2),i<2?-46:35,2,1,(i<2?1:-1)*(leap*52+(i%2?20:-8))))+
 p('M-67 10 Q-78 -37 -39 -36 L44 -33 L51 11 Q-23 38 -67 10',w,bark,2)+
 put(rep(12,i=>put(e(0,-30,20,25,i%2?mane:'#b9572b'),0,0,1,i*30))+
 e(0,0,42,44,mane)+e(-22,-25,11,12,w,bark,3)+e(22,-25,11,12,w,bark,3)+
 e(5,1,32,33,w,bark,2)+[-1,1].map(i=>put(e(0,0,5,7,hoof)+e(1,-2,1.8,2,'white')+line('M-7 -9 L6 -13',hoof,3),8+13*i,-2,1,i===1?0:28)).join('')+
 e(15,17,22,13,sand)+p('M4 9 Q15 4 25 9 L15 17Z',hoof)+line('M15 16 Q14 23 5 21 M15 16 Q17 23 24 21',hoof,2)+(markHead?e(0,0,66,66,'none',red,4.5):''),53,-25)
}
const tuft=(x,y,s=1)=>put(p('M-24 0 Q-55 -22 -28 -29 Q-24 -59 6 -37 Q32 -50 36 -17 Q56 7 1 5Z','#84b879')+rep(6,i=>put(e(0,0,5,12,i%2?'#c6da88':'#5a9c69'),i*9-20,-12-i%3*8,1,i*19-50)),x,y,s);
function woods(){
 return box(2,4,596,302,pigment('airJ'),'none',48)+
 rep(8,i=>g(put(p('M-15 128 Q-1 61 -10 -12 L9 -11 L7 27 L41 4 L7 43 Q3 101 22 128Z','#968456')+rep(5,j=>e((j*37)%79-35,(j*29)%50,42,41,['#7fb26b','#b8ce75','#639f79'][j%3],'none',0,.73)),[55,122,210,266,350,449,492,548][i],46+(i%3)*12,1+(i%2)*.26),'',i===0||i===7?.82:.35))+
 e(300,222,299,80,'#d8e8ad')+p('M10 265 Q210 202 502 213 L585 240 Q309 244 103 300Z','#f6e4b2')+
 rep(9,i=>tuft(35+i*65,191+(i%3)*12,.7+i%3*.18))+
 rep(25,i=>e(30+i*22,246+(i*31%46),3.6,3,i%3?'white':'#efa444'))
}
function still(o={}){
 const water=o.pond,river=o.creek,scale=water?.57:.84,x=o.x??(water?256:282),y=water?112:169;
 const animal=put(buck(o),x,y,scale,o.sway||0);
 const ripple=o.wave||0;
 return woods()+(river?p('M179 203 C540 235 121 246 447 305 L561 286 C292 258 623 202 179 203',pigment('pondJ'))+line('M426 228 Q384 251 474 267 M345 220 L380 223','white',3):'')+
 (water?e(300,242,290,68,pigment('pondJ'))+g(tuft(110,180),xy(0,290,1,0,-.6),.35)+g(animal,xy(0,311,1,0,-.72),o.reflect??.62)+rep(11,i=>e(80+(i*97)%426,211+(i*23)%62,14+ripple*16,1.6,'white','none',0,.7))+g(rep(4,i=>e(342,183+i*4,26+i*33,5+i*6,'none','white',2)), '',ripple):'')+
 e(x,water?180:269,101,6,'#658d53','none',0,.35)+animal+tuft(42,255,.86)+tuft(543,269,1.04)
}
// 树枝从树干长到鹿角后，末端的细钩绕到角前。拉扯时两层跟着同一个枝尖弯曲。
function snag(bend,front=false){
 const tx=461+14*bend,ty=59+11*bend;
 if(front)return line('M'+tx+' '+ty+' q-12 13 -21 2 l-4 -12','#72422a',6)+
   line('M'+tx+' '+ty+' q-10 10 -18 4','#c08751',2);
 return p('M518 260 Q543 180 526 56 L553 40 Q539 174 579 256 Q548 246 518 260Z','#986342','#784728',3)+
  line('M542 107 Q538 202 557 236 M535 166 L534 209','#bb8454',4)+
  p('M543 106 Q507 52 '+tx+' '+(ty+5)+' l-1 -9 Q502 36 540 79Z','#95603c','#734426',2)+
  line('M504 62 Q481 43 483 26 M485 43 L470 34','#805030',6)+
  put(e(0,0,13,6,'#609955'),469,30,1,28)+put(e(0,0,7,12,'#82ad57'),487,23,1,35)+
  tuft(540,53,1.04)+tuft(510,42,.66)+tuft(550,255,.85)
}
function chase(o={}){
 const x=o.x??385,y=o.y??173,L=o.L??94,r=o.run??1,h=o.hook??0,d=o.pull||0,pan=o.pan||0;
 const animal=put(buck({...o,run:r,step:o.step??.65,lean:d}),x,y,.79);
 const tree=h?put(snag(d),-pan,0):'';
 const hook=h?put(snag(d,true)+(h===2?ring(449+14*d,59+11*d,33,29):''),-pan,0):'';
 return woods()+tree+e(x,269,102,8,'#8dbc76')+
  (L?put(catJ(o.leap??r,o.markHead),Math.max(119,L),201-(o.leap||0)*18,.82):'')+animal+hook+
  tuft(257,278,.61)+tuft(538,274,.85)+
  (o.feet?ring(x-56,255,52,23):'')
}
// 蹄子后蹬，低头把角从枝钩下扯出，再跟着鹿向前移动视野。
function escapeJ(pull,free,dash,step,feet=false){
 const strain=pull*(1-free),x=385+14*strain+47*free+12*dash;
 const y=173+11*strain+12*Math.sin(Math.PI*free)-free*11+dash*step*5;
 const scene=chase({hook:free<.25?2:1,pull:strain,x,y,pan:131*free+112*dash,
   tilt:free*(1-dash)*20,run:free,step,L:194-42*free-30*dash,leap:1-dash,feet});
 const dust=rep(5,i=>e(x-92-i*10,263-i%3*8,8-i,4,'#c48b46'))+
   line('M'+(x-116)+' 243 l-16 -12 m8 19 l-21 -1','#ac6c32',4);
 const gust=line('M'+(x-105)+' 151 h-60 m38 20 h-71 m71 19 h-36','white',6);
 return scene+g(dust,'',.85*(strain+free)) +g(gust,'',dash)
}
function reefs(){
 return put(antlers(),142,249,1.85)+put(antlers('#e76e5b',1.8),443,249,1.85)+e(443,216,56,10,'#f79f76')
}
function bag(back){
 return box(-85,-106,170,205,'#7aa9bf','#3f6982',42,5)+line('M-26 -105 Q0 -142 26 -105',blue,9)+
 (back?[-1,1].map(i=>line('M'+i*37+' -89 Q'+i*101+' 5 '+i*46+' 75','#315778',27)).join(''):
 box(-66,5,132,74,'#ffcf76',blue,17,4)+line('M-64 27 H65',blue,4)+rep(5,i=>put(e(0,-14,9,15,'#fff3de'),0,-49,1,i*72))+e(0,-49,11,11,gold))
}
function problem(n,h){
 const cx=h?36:60,scale=h?.21:.238;
 const reflection=g(buck(),xy(cx-3,45,scale,0,-scale),.78);
 const water=e(cx,53,h?35:53,45,'#c4e8ee')+reflection;
 return {title:D[n].s.split('。')[1],options:D[n].b.split('\n'),icon:paintDefs+(n===25?water+(h?put(headJ({sad:true}),94,71,.34):''):(h?panel(still({creek:true}),0,0,120,100).replace(put(buck({creek:true}),282,169,.84,0),''):'')+put(catJ(),61,52,h?.4:.54))}
}
function frame(n,t,live=false){
 const {b,s,idx,time,on,f,show,focus,paper,rows}=cues(n,t);
 const a=paintDefs,caption=(v,y,z=41,c=green)=>tx(v,500,y,Math.min(z,925/units(v)),c);
 const R=(...r)=>r.map(([k,v,c])=>[k,v,c]),ans=(q,u,k,v)=>[[q,u,green],[k,v,red]],M=(q,u,k,v)=>[[q,u],[k,' → '+v,red]];
 const pond=(extra={})=>still({pond:true,...extra}),creek=(extra={})=>still({creek:true,...extra});
 const quote=i=>para[i].split('“')[1].slice(0,-1);
 const voice=[7,13,21,48].includes(n)&&idx>=s.indexOf('“'),lip=voice&&live?+(D[n].lip[Math.floor(t/.08)]||0):0;
 const beat=Math.sin(t*7),step=Math.sin(t*9);
 const run=(o={})=>chase({step,y:167+beat*6,...o}),trap=(o={})=>chase({hook:2,run:0,L:165,...o});
 const strip=(pics,y,h,k=-1)=>pics.map((v,i)=>{
   const w=934/pics.length,x=33+i*w;
   return (k===i?box(x+1,y,w-2,h,'#fff6da',gold,18,4):'')+panel(v,x+6,y+5,w-12,h-10)
 }).join('');
 const mark=(k,z)=>on(k)?red:ink;
 const replay=(n===46||n===55)&&on('挣脱'),u=replay?t-time('挣脱'):3;
 const parts=n>=46?[pond({down:.53}),chase({mark:n===55&&!on('角')?'腿':''}),trap(),escapeJ(1,smooth(u/.48),smooth((u-.48)/.86),u<1.34?step:.38,n===55&&replay),creek()]:[];
 let pi=n<5?0:n<=6?1:n<=11?2:n<20?3:n<30?4:n<34?5:n<=46?6:7;
 let text=para[pi],pic='',spec=[],links=[],word='',z=0,width=465,vb='0 0 600 310',size=46;
 const keys=(...l)=>links=l.map(v=>typeof v==='string'?[v,v]:v);
 const close=(o={})=>put(headJ(o),270,199,2.8);
 const lines57=D[57].b.split('\n'),hint=D[54].b.split('\n');
 if(n===62)return done();
 if(n===25||n===44)return a+panel(problem(n,false).icon,270,78,460,380,'0 0 120 100');
 if(n===2||n===52){
  return a+[pond({sad:true,down:.78}),creek({down:.25})].map((v,i)=>{
   const k=i?'小溪边':'池塘边',y=i*230;
   if(n===2)return !i||on('到了')?panel(v,15,y+3,414,220)+tx(k,445,y+66,40,green,'start')+
    show(i?'又叹':'叹了',tx(i?'叹了口气':'唉……',715,y+66,42,red)):'';
   const sentence=para[i?7:4].split('。').at(-1);
   const lines=sentence.split(/(?<=嘴，|太细了，|说：|送了命，)/);
   return panel(v,32,y+3,286,220)+tx(k,342,y+35,36,green,'start')+
    show(i?'后怕':'嫌腿',tx(i?'后怕':'不满',532,y+35,36,red,'start'))+
    (i?show('幸亏',tx('、庆幸',609,y+35,36,red,'start')):'')+
    show(i?'这回':'头一回',lines.map((l,j)=>tx(l,342,y+88+j*45,Math.min(32,634/l.length),red,'start')).join(''))
  }).join('')+(n===2?show('两回',caption(b[2],494,45)):caption('两次叹气，心情一样吗？',501))
 }
 switch(n){
 case 1:return a+panel(still({mark:focus([['鹿角','角'],['鹿腿','腿'],['故事','']])}),70,100,860,357)+show('第七课',caption(b[0],65,62))+show('根据',caption(b[1],507,36,ink));
 case 3:return a+panel(still(),0,102,480,339)+b[0].split('　').map((v,i)=>{
   let w=v.slice(0,2),y=96+i*121,c=i?0:1;
   return tx(w[0],537,y,56,c===0&&on(w)?red:ink)+tx(w[1],595,y,56,c===1&&on(w)?red:ink)+show(w,tx(v.slice(3),794,y,43,green))
 }).join('');
 case 4:{
   let map=rep(2,i=>box(85+i*435,28,390,370,'#fff9eb','#e2c99d',13)+rep(i?2:6,j=>{
    let y=64+j*55,x=116+i*435;
    return show('标好',tx(i?(j?'⑦':'⑥续'):'①②③④⑤⑥'[j],x+15,y,31,green))+line('M'+(x+66)+' '+y+'h212','#d5c7aa',5)
   }))+show('跨',tx('就',430,340,38,red)+tx('在',630,101,38,red)+line('M448 340 Q504 332 504 196 T609 101',red));
   return a+(on('一段一段')?paper(para[1])[0]+panel(still(),190,112,620,295):map)+show('课后',caption(b[1],487,37))
 }
 case 5:pic=still({tilt:8-18*f('漂亮')});break;
 case 6:keys('漂亮');if(on('第二段'))text=para[2];pic=pond({reflect:0});spec=['知道'];break;
 case 7:pic=pond({down:f('口渴',2)*.92-.59*f('忽然'),wave:1-f('池水'),reflect:.64*f('发现',.9),big:on('咦'),lip});spec=[R(['咦','咦 yí',red])];width=719;break;
 case 8:{
   keys('口渴',['喝水','喝']);let [top,y]=paper(text,links);
   return a+top+['口渴','喝水'].map((v,i)=>{
    let cy=y+81+i*150,x=110+i*0;
    return tx(v,x+35,cy,75,ink)+show(i?'喝水要':'想要水','<svg x="'+(x+(i?-40:35))+'" y="'+(cy-52)+'" width="27" height="104">'+tx(i?'喝':'渴',40,52,75,red)+'</svg>')+show(i?'要用嘴':'想要水',tx(i?'→ 要用嘴':'→ 想要水',451,cy,52,green))
   }).join('')+card(words[focus([['口渴','渴'],['喝水','喝'],['口渴#2','渴'],['喝水#2','喝']])],814,y+158)
 }
 case 9:case 10:{
   keys([n===9?'第二句':0,'池水清清的，像一面镜子。']);
   let [top,y]=paper(text,links),k=n===9?'把池水':0;
   let mirror=box(14,10,232,294,'#d6eff4','#c29153',31,9)+put(buck(),121,184,.79);
   return a+top+panel(pond(),36,y,300,189)+panel(mirror,356,y,158,187,'0 0 260 310')+show(k,line('M237 '+(y+116)+'h113',green))+
    (n===10?show('影子',ring(180,y+145,26,19)+ring(456,y+49,32,28)):'')+
    rows([ans(n===9?'把什么':0,'① 把什么比作什么？',k,'池水比作镜子。')],30,y+200,940,105,41,'center')+
    (n===10?rows([ans('哪里像','② 哪里像？','都能','都能照出清楚的影子。'),ans('写出','③ 写出了什么？','池水','池水清而平静。')],519,y,458,199,32):'')
 }
 case 11:keys(['最后一句','鹿忽然发现了自己倒映在水中的影子：“咦，这是我吗？”'],['咦','咦'],['吗','？']);pic=pond({big:on('睁大')});spec=['咦'];break;
 case 12:pic=pond();spec=[R(['先看','① 怎样认出来？']),R(['再听','② 夸了哪两处？'])];break;
 case 13:pic=pond({sway:t<time('他从来')?5*Math.sin(t*4):0,tilt:on('啊')?-9:0,big:on('啊'),lip});
   if(on('珊瑚'))return a+paper(text)[0]+panel(pic,36,235,534,315)+panel(put(antlers('#ed7862',1.6),150,185,1.5),570,236,380,200,'0 0 300 200')+tx('珊瑚 shān hú',765,490,41,red);break;
 case 14:keys(['一摆','摆摆'],['跟着摆','也跟着摆动'],['舍不得','不着急离开'], '欣赏');pic=pond({sway:on('原来')?0:Math.sin(t*4)*5});spec=[M('跟着摆','跟着摆动','真是','认出自己'),R(['欣赏','欣赏 → ',red],['越看','越看越喜欢'])];break;
 case 15:keys('多么','身段','匀称');pic=still({mark:on('身子')?'身':''});spec=[R(['身段','身段多么'],['匀称','匀称',red]),R(['正合适','→ 搭配得正合适'])];word=on('匀')?(on('称')?'称':'匀'):'';width=360;break;
 case 16:{
   let wings=[-1,1].map(i=>g(p('M0 0 C-107 -138 -145 8 -62 11 C-108 81 -24 106 0 26Z','#ffb466',bark,3)+e(-57,-19,20,14,'#fcecae')+e(-46,41,11,11,'#ffdf93'),xy(0,0,i,0,1))).join('')+e(0,4,8,48,hoof)+line('M-2 -37 L-21 -63 M2 -37 L21 -63',hoof);
   let scale=box(-104,-55,208,124,'#9ecbc4',green,25,4)+e(0,0,49,49,'white',green,3)+line('M0 0 L27 -27',red,6)+box(-120,-74,240,20,'#ffd899',bark,7);
   return a+put(wings,218,145)+show('秤',put(scale,218,394))+rows([ans(0,'匀称、对称 ','匀称','chèn')],415,47,555,196,52)+rows([ans('秤','称一称 ','称一称','chēng')],415,296,555,196,52)
 }
 case 17:keys(['多么','多么#2'],'角','精美别致');pic=reefs();word=on('致')?'致':'';width=316;spec=[M('精美','精美别致','好看','好看又特别'),['把什么'].map(k=>[k,b[1]])];break;
 case 18:{
   keys(['鹿角','角'],['珊瑚','珊瑚'],['分出','精美别致']);
   pic=reefs()+show('两束',ring(442,134,133,116))+show('从底下',rep(2,i=>g(line('M'+(142+301*i)+' 212 q58 -88 49 -165',red,7),'',1,'pathLength="1" stroke-dasharray="'+(179*f('从底下',2))+' 300"')));
   word=on('束')&&!on('哪里')?'束':'';width=354;spec=[ans(0,'① 把什么比作什么？','鹿角','鹿角比作珊瑚。'),ans('哪里','② 哪里像？','都伸出','都有许多分枝。'),ans('写出','③ 写出了什么？','鹿角#2','鹿角精美别致。')];break
 }
 case 19:keys('啊',['多么',['多么','多么#2']]);pic=still({tilt:-14});spec=[R([0,'课后第1题']),R([0,'惊讶'],['高兴',' → 高兴、得意',red])];break;
 case 20:pic=pond({wave:f('第四段')});spec=['第四段'];break;
 case 21:pic=pond({wave:f('波纹'),down:.68*f('看到'),sad:on('噘'),lip});spec=['噘 juē','皱 zhòu','配 pèi'].map(v=>[[v[0],v,red]]);width=706;break;
 case 22:keys(['噘','噘起了嘴'],['皱','皱起了眉头'],['怎么','怎么配得上这两只美丽的角呢！']);pic=close({sad:true})+(on('皱')?ring(290,170,43,22):ring(370,253,51,20));spec=[R(['怎么','怎么配得上']),R(['怎么','这两只美丽的角呢！'])];word=on('配')?'配':'';width=329;break;
 case 23:keys('太细',['配不上','怎么配得上'],['抱怨','抱怨']);if(on('抱怨'))text+='\n鹿开始抱怨起自己的腿来。';pic=pond({sad:true,down:.65});spec=[M(0,'怎么配得上','配不上','配不上'),M('不满意','不满意，说腿不好','抱怨','抱怨')];width=371;break;
 case 24:return a+[3,4].map((i,j)=>{let y=12+j*270;return panel(still(j?{sad:true,down:.55}:{tilt:-15}),4,y,326,257)+put(paper(quote(i),[[j?'唉':'啊',j?'唉':'啊']],false,53)[0],336,y+45,.68)}).join('');
 case 27:text=quote(4);keys('太细了',['不满意',['太细了','！']]);pic=pond({sad:true,down:.62});spec=[R([0,D[25].b.split('\n')[1],green]),['不满意'].map(k=>[k,b[0]])];break;
 case 28:case 29:{
   const m=n===28?focus([['角','角'],['腿','腿']]):focus([['欣赏','角'],['腿','腿']]);
   return a+panel(pond({mark:m,down:m==='腿'?.52:.1,sad:m==='腿'}),36,23,537,504)+[...['角','腿']].map((v,i)=>{let y=200+i*140,u=i?'难看':'美丽',w=i?'抱怨':'欣赏';return tx(v+'：',638,y,48,green)+tx(u,764,y,47,n===29&&on(u)?red:ink)+tx(w,909,y,47,n===29&&on(w)?red:ink)}).join('')
 }
 case 30:case 31:case 32:case 33:{
   const ear=n>=33||n===31&&on('支起')||n===32&&on('支起'),turn=n===33||n===31&&on('回头')||n===32&&on('回头');
   let seen=n===31&&on('哎呀')||n===33;
   pic=chase({run:0,x:409,down:ear?0:.57,turn,ear:ear?26:-9,big:turn,sad:!turn,L:seen?93+(n===33?97*f('一步步',3):0):0})+tuft(35,245,1);
   if(n===30)spec=['第五段'];
   if(n===31)spec=[R(['逼','逼 bī',red])],width=731;
   if(n===32){keys('没精打采','支起耳朵','猛一回头');spec=[R(['没精','没精打采']),R(['支起','→ 支起耳朵听']),R(['猛一','→ 猛一回头看'])]}
   if(n===33){keys('逼近','悄悄地');pic+=show('悄悄地',ring(185,249,63,25));spec=[M('逼近','逼近','逼近','紧紧地靠近'),M('轻声','没精神','紧张','紧张')]}
   break
 }
 case 34:pic=woods();spec=[R([0,focus([['谁跑','① 谁快？'],['哪里','② 怎么了？'],['鹿怎么','③ 怎么脱险？']]),green])];break;
 case 35:pic=run({x:327+146*f('撒开',6),L:148-76*f('不一会',2),run:f('撒开'),y:165-23*Math.abs(beat)});break;
 case 36:{
   let field=e(288,220,249,56,'#ca9b69')+rep(12,i=>put(e(0,0,9,16,'#ffdf80',bark,2),89+i*37,34+((i*89+t*126)%187),1,i*61));
   return a+panel(run({L:0}),47,5,472,266)+show('往地里',panel(field,47,278,472,266))+[0,1].map(i=>rows([ans(i?'往地里':0,i?'撒种 ':'撒开 ',i?'撒种':'撒开',i?'sǎ':'sā')],556,60+i*261,395,170,67)).join('')
 }
 case 37:keys('甩');pic=panel(chase({L:190,x:407}),0,0,600,152)+panel(chase({L:63,x:407}),0,157,600,152)+show('落得',ring(247,96,45,35)+ring(213,253,48,35));word=on('甩')?'甩':'';spec=[M(0,'逼近','老远','远远地甩在了后面')];width=367;break;
 case 38:keys('有力',['就”','就在']);pic=run({x:322,hook:1});spec=[M('有力','长腿有力','翻到','甩开狮子')];break;
 case 39:{
   let h=f('却',.28),l=f('赶紧',2.4);pic=chase({x:322+63*h,run:1-h,hook:h>.52?2:1,L:84+91*l,leap:1-f('灰心')+l,step});break
 }
 case 40:keys('灰心丧气','狮子',['没指望','不想再追'],['哪个字','，鹿的角']);pic=chase({x:329,L:88,hook:1,run:0,markHead:on('狮子')});word=focus([['丧','丧'],['追','追']]);spec=[M('狮子','狮子灰心丧气','没指望','不想再追')];width=353;break;
 case 41:keys('却');pic=trap({L:99+91*f('狮子',1.7),leap:f('扑')});if(on('分枝')&&!on('狮子'))vb='330 0 266 156';spec=[M('挂住','角被挂住','扑','狮子猛扑过来')];break;
 case 42:case 43:{
   const pull=n===42?f('用尽',1.4):f('用力拉'),free=f('挣脱',.56);
   const dashOut=n===42?f('然后',1.9):f('又靠腿',1.1);
   pic=escapeJ(pull,free,dashOut,step,n===43&&free<.5);
   if(n===42){spec=[R(['扯','扯 chě',red]),R(['挣脱','挣脱 zhèng tuō',red])];width=622}
   else{keys('扯','用尽','才',['又靠','又拼命']);word=on('扯')?'扯':'';spec=[R(['用尽','用尽力气，'],['才','才挣脱',red]),R(['又靠','→ 拼命跑'],['救命',' → 脱险'])];width=354}
   break
 }
 case 46:return a+caption(D[44].b.split('\n')[0],76,43)+strip(parts.slice(1,on('溪边')?5:4),130,248,on('溪边')?3:on('挣脱')?2:on('挂住')?1:0)+rows([R(['甩开','甩开'],['挂住',' → 挂住'],['挣脱',' → 挣脱，再跑'])],0,395,1000,126,48,'center');
 case 47:case 48:pic=creek({down:n===48?.51*f('难看'):0,tilt:beat*2,lip,breath:beat})+rep(2,i=>g(line('M391 '+(117+i*12)+'q24 6 37 -2',blue,3),'',.5+beat*.45));if(n===47)word=on('叹气')?'叹':'',spec=[R([0,'第7段'],['叹气','　第二回叹气'])];break;
 case 49:keys('差点儿','狮口逃生');pic=creek({x:160})+e(275,112,8,7,'white',green,2)+e(290,97,10,9,'white',green,2)+box(304,8,289,160,'white',green,24,4)+panel(trap({L:218,leap:1}),311,15,275,146);spec=[M('差点儿','差点儿送命','没有','好险！'),M('狮口逃生','狮口逃生','狮口逃生','活下来了！')];word=on('逃')?'逃':'';width=349;break;
 case 50:case 51:{
   return a+[trap(),run({L:0})].map((v,i)=>{
    let y=i*266+7,k=i?'腿':'角',w=i?'抱怨':'欣赏',u=i?'嫌难看':'漂亮的角';
    return panel(n===50?still({mark:on(k)?k:''}):v,36,y,352,255)+
     (n===50?tx(b[i],672,y+127,57,mark(k)):rows([R([0,k,green],[w,'　'+w],[u,i?' → 狮口逃生':' → 差点儿送命',red])],411,y,569,252,48)+show(u,line('M385 '+(y+128)+'h20',green)))
   }).join('')
 }
 case 53:text=b[0];keys(['可','可']);if(on('可'))text=text.replace('，可','，/可');pic=creek();break;
 case 54:case 55:case 56:{
   let k=n===55?(on('挣脱')?2:on('角')?1:0):-1,offset=n===56?89:20;
   return a+(n===56?caption(b[0],48,36):'')+hint.map((v,i)=>tx(v.slice(0,7),193,offset+50+78*i,48,ink,'start')+tx(v.slice(7),529,offset+50+78*i,48,n===55&&on(i?'狮口逃生':'差点儿')?red:ink,'start')).join('')+
    strip(n===56?parts:parts.slice(1,4),offset+160,231,k)+
    (n===55?rows([R(['忽然','先……'],['谁知','谁知……'],['这才','这才……'])],0,426,1000,108,46,'center'):'')
 }
 case 57:case 58:case 59:{
   let sel=n===57?focus([['第一种',1],['第二种',2],['赞成',0]]):n-57;
   return a+lines57.map((v,i)=>tx(v,500,60+i*84,43,sel===i+1?red:ink)).join('')+
    (n===57?panel(creek(),135,205,730,342):strip(n===58?[trap(),run()]:[pond(),run({L:0})],186,234)+
      rows([n===58?R(['这次逃命','这次逃命'],['腿能',' → 腿能救命，'],['挂住','角却被挂住了。']):R(['第二种','各有长处'],['角让',' → 角美丽，'],['腿让','腿有力。'])],30,422,940,119,43,'center'))
 }
 case 60:return a+(on('书包')?put(bag(false),265,182,1.25)+show('肩带',put(bag(true),716,182,1.25)):rows([R([0,D[58].b]),R([0,D[59].b])],40,10,920,303,43,'center'))+caption(b[0],378,44)+show('看样子',caption(b[1],483,48,ink));
 case 61:return a+strip([parts[0],parts[1],parts[2],parts[4]],18,206,focus([[0,-1],['池边',0],['狮子',1],['挂住',2],['小溪',3],['看着',-1]]))+rows([R(['池边','池边：'],['喜欢角','喜欢角，'],['嫌腿','嫌腿难看']),R(['狮子','遇险：'],['腿帮','腿跑得快，'],['挂住','角挂住了']),R(['小溪','溪边：'],['明白','明白了腿的好处'])],100,223,805,321,46,'block')
 }
 if([5,7,13,21,31,35,39,42,48].includes(n)){
  const list={5:'漂亮',7:'口渴 痛痛快快 清清的 镜子 倒映 咦',13:'摆摆 跟着摆动 漂亮 欣赏 啊 多么 匀称 多么#2 精美别致 珊瑚',21:'波纹 噘 皱 唉 太细了 配得上',31:'抱怨 没精打采 忽然 脚步声 支起 猛一回头 哎呀 悄悄地 逼近',35:'撒开 有力 蹦来跳去 远远地 甩',39:'灰心丧气 却 挂住 猛扑',42:'用尽 使劲 扯 才 挣脱 拼命 再也没有追上',48:'喘气 叹 差点儿 可 狮口逃生'};
  for(const k of list[n].split(' ')){
   const end=time(k),w=k.split('#')[0]; if(t>=end&&t<end+w.length*.28+.18)links=[[k,k]];
  }
 }
 const [top,y]=paper(text,links,true,pi===6?29:z),h=550-y,end=word?738:979;
 if(!spec.length)width=end-14;
 const left=[7,13,38,42,43].includes(n)?38:12;
 return a+(voice?'<g data-voice="role"/>':'')+top+panel(pic,left,y,width-left-6,h,vb)+
 (spec.length?rows(spec,width+16,y,end-width-19,h,size,'block'):'')+(word?card(words[word],862,y+h/2):'')
}
