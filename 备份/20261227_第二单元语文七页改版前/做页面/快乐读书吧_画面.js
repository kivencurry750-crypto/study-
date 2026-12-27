// 绘图坐标以各幅插图中心为原点。小物件和人物可独立组合。
const umber='#704535',hair='#403637',skin='#ffddba',jade='#42877b',sun='#ffd377',brick='#b74c38';
const pair=fn=>[-1,1].map(fn).join('');
const pupil=(x,y,r=4)=>e(x,y,r,r*1.24,ink)+e(x+1,y-2,r*.36,r*.36,'white');
const glow=(x,y,w,h,c)=>rep(6,i=>e(x,y,w-i*4,h-i*3,c,'none',0,.16));
function pouch(k=0){
 return p('M-44 -33Q-76 -86 -38 -73Q-20 -88 2 -74Q29 -87 44 -72Q73 -75 43 -32C65 -10 110 68 30 77Q-75 93 -76 37Q-77 9 -44 -33Z','#de684b',umber,3)+
 p('M-66 5Q-55 67 13 63Q68 58 65 5Q98 77 8 78Q-89 87 -66 5','#b34a39')+
 e(0,-65,49,10,'#823838')+line('M-38 -30Q0 -20 39 -30M-41 -36Q-8 -29 44 -36',sun,5)+
 line('M38 -31C94 -80 88 -16 39 -31Q78 -20 79 17M39 -31Q55 -9 57 11',sun,4)+e(79,18,5,6,gold)+e(57,11,5,6,gold)+
 rep(8,i=>put(e(0,-17,6,11,sun),0,19,1,i*45))+e(0,19,6,6,'#fff4d0')+
 (k?pair(d=>g(line('M8 -65C16 -139 101 -90 91 -151Q85 -175 71 -157',umber,5)+line('M8 -65C16 -139 101 -90 91 -151Q85 -175 71 -157',sun,2.5),xy(0,-65*(1-k),d,0,k))):'')
}
function holdBag(n,t){
 const wave=teacher.querySelector('.wave'),visible=n===2||n===41;
 if(!wave.dataset.base)wave.dataset.base=wave.innerHTML;
 if(!visible){if(wave.dataset.bag){wave.innerHTML=wave.dataset.base;delete wave.dataset.bag}return}
 wave.dataset.bag='1';wave.style.transform='none';
 wave.innerHTML=e(183,140,11,9.5,'#fffaf0','#5a3d28',4.2)+put(pouch(n===2?cues(n,t).f('龙'):0),186,108,.34);
}
function dragon(){
 // 龙首朝右，鹿角、长须、云鬃分层。
 return p('M-92 76Q-106 37 -58 -6L-36 -38L-32 -2Q-60 34 -42 74Z','#63af96',green,3)+
 p('M-31 65Q-62 25 -10 2L-6 31Q-31 42 -31 65','#ffe3a3')+
 p('M-12 -45Q-65 -53 -86 -23L-63 -26Q-92 -4 -96 18L-66 7L-75 39Q-44 27 -30 6L-28 32L1 17Z','#32817a',green,2)+
 pair(d=>put(line('M-12 -31Q-28 -69 -60 -79M-34 -59L-37 -85M-48 -73L-66 -65','#ae6523',11)+line('M-12 -31Q-28 -69 -60 -79M-34 -59L-37 -85M-48 -73L-66 -65',sun,7),d*17,0,.95,12*d))+
 p('M-34 -29Q-1 -72 32 -29L44 -12Q68 -28 76 -10Q79 9 49 10Q38 41 -7 26L-26 6L-51 9L-36 -11Q-64 -17 -61 -36Z','#7dc8a2',green,3)+
 p('M-9 6Q29 15 53 5Q28 43 -9 6','#9b4235',umber,2)+p('M11 12L16 23L22 12M40 10L44 17L48 9','white')+
 e(11,-19,15,16,'white',green,2)+pupil(16,-17,8)+line('M-18 -37Q-9 -49 16 -35',green,7)+e(64,-10,5,3,green)+
 line('M55 0C80 6 121 -8 101 -31Q86 -40 89 -26M49 1C75 11 91 55 51 53Q27 51 37 42','#ac672f',3)+
 p('M-14 17Q3 45 28 32Q20 55 -4 49L-1 61Q-32 43 -14 17',jade)
}
function detail(i){
 let base=[
 p('M-82 -24L-32 -59Q0 -26 32 -59L82 -24L62 14L46 5V61H-46V5L-62 14Z','#6bb6b1',green,3)+line('M-32 -57L10 -26L26 -53M-43 51H43','#fff6d3',6),
 p('M-62 35Q-68 -54 -8 -55Q60 -61 62 35Z','#354b62',hair,3)+box(-78,22,156,27,brick,umber,9)+e(0,-55,11,9,sun,umber,2)+e(0,34,13,13,sun)+e(0,34,9,9,'#80c8be'),
 box(-81,-62,162,124,'#ffefcd','#b68b60',3,4)+rep(3,j=>line('M-76 '+(j*48-46)+'h148','#ebd3b3',3))+line('M-70 37Q-52 13 -35 37M34 -27Q54 -48 66 -25','#9bb9bb',6),
 box(-41,-68,82,136,'#bc7143',umber,8)+rep(4,j=>line('M'+(j*20-30)+' -65q-5 65 0 129','#a5582f',2))+pair(d=>box(-51,d*57-8,102,16,'#8e462d',umber,4))
 ][i];
 let c=[sun,sun,jade,'#ffd290'][i],s=[.57,.73,1.28,.7][i],curve='M-44 30C-3 36 46 12 3 5C-63 -4 -16 -42 14 -23M-5 -2L-23 15L-34 9M3 23L21 37L38 29';
 let ornament=line(curve,i===3?'#834226':umber,13)+line(curve,c,9)+p('M6 -34L-6 -47L17 -38Q33 -45 34 -28L53 -23L46 -12L14 -16Z',c,umber,2)+pupil(26,-29,3)+line('M44 -17Q67 -9 52 2',umber,2);
 if(i===0)ornament+=g(line(curve,brick,2),'',1,'stroke-dasharray="3 6"')+line('M-43 30Q-72 35 -56 61L-81 68',sun,3)+line('M-83 49L-53 76','#eefcff',4);
 return base+put(ornament,0,[12,-10,0,0][i],s,i===3?-43:0)
}
function windows(real=false){
 return box(-182,-90,364,180,'#ffe7bc',umber,8,7)+pair(d=>put(box(-81,-80,162,160,'#d6efed',umber,3,5)+line('M-80 -55H80M-60 -78V78M60 -78V78M-80 56H80','#ab633f',5),d*89,0))+box(-197,88,394,14,'#bb7847',umber,4)+(real?put(dragon(),30,9,.93):'')
}
function lord(stage,t){
 const run=stage===2,shake=stage===1,face=stage===0?'#fffae6':'#ffebcd';
 let legs=pair(d=>put(line('M0 0L5 33L-4 55',hair,14)+e(4,55,16,7,hair),d*15,33,1,run?d*54:0));
 let robe=p(run?'M-14 -20L27 -20L45 44Q7 67 -68 49Q-42 23 -14 -20':'M-30 -19H31L48 62Q3 77 -49 62Z',jade,green,3)+line('M-23 -16L15 27M23 -16L-2 6M-32 32H33',sun,6);
 let sleeves=pair(d=>put(line('M0 0L19 24L40 6',green,29)+line('M0 0L19 24L40 6','#65ac9c',24)+e(46,0,10,11,skin,umber,2),d*24,-2,d,run?d===1?-24:15:shake?d*9-70:-25));
 let head=e(0,-50,42,41,face,umber,3)+p('M-37 -45Q-44 -77 -26 -76L-20 -49L-9 -25Q1 -12 18 -25L34 -54Q39 -4 4 14Q-27 17 -37 -45',hair)+
 e(4,-31,8,9,brick,hair,2)+line('M-20 -25Q-10 -40 2 -35M5 -35Q15 -39 26 -28',hair,6)+
 pair(d=>put(e(0,0,10,12,'white',umber,1.6)+pupil(-3,0,4)+line('M-11 -14L4 -19',hair,4),d*16,-53))+
 put(detail(1),0,-97,.57)+p('M43 -79Q64 -59 52 -54Q41 -53 43 -79','#75b9d1');
 return (run?line('M-99 25h26M-111 41h30M-92 77h39','#b08a68',4):shake?pair(d=>put(line('M0 -57l-8 22 11 14 -6 21 8 20',brick,4),d*78,0,d)):'')+
 put(legs+robe+sleeves+put(head,run?18:0,0,1,run?-15:0),shake?Math.sin(t*25)*3:0,0,1,run?12:0)
}
function supplies(){
 return put(box(-77,-37,118,83,'#6ab5b1','none',3),4,3,1,-14)+put(box(-55,-44,115,78,sun,'none',3),4,5,1,7)+put(box(-40,-33,118,78,'#e77d65','none',3),2,6,1,18)+rep(4,i=>put(line('M-81 0H84','#a67035',6)+line('M-81 -1H84','#ffe1a1',3),0,i*7,1,i*4-29))
}
function openBook(){
 return pair(d=>g(p('M0 -52Q39 -75 103 -61L106 71Q56 56 0 74Z',jade,green,3)+p('M0 -56Q44 -82 99 -67V62Q33 50 0 69Z','#fffdf1','#d3bc94',2),xy(0,0,d,0,1)))
}
function album(){
 return openBook()+pair(d=>put(p('M0 -38L31 -10L0 23L-31 -10Z',d>0?brick:blue)+p('M0 -38V23L-31 -10Z',sun)+line('M0 23Q-2 54 20 36',umber,2),49*d,-5,.95,d*16))
}
function learning(){
 const head=dad=>e(0,0,43,45,skin,umber,3)+p('M-41 4Q-58 -56 3 -53Q53 -54 46 -1L32 -19L28 -9L17 -22Q8 -12 -29 -10L-31 6Z',hair)+
 pair(d=>pupil(d*17,5,4)+e(21*d,16,8,4,'#faa791'))+line('M-9 20Q0 30 10 20',umber,3)+(dad?line('M-35 3H-31Q-28 22 -6 12L-5 3H5L6 12Q27 22 31 3H36M-31 3H-5M5 3H31',hair,3):'');
 return pair(d=>put(p('M-71 80Q-70 -18 0 -16Q61 -24 73 80',d>0?jade:'#eaa142')+put(head(d>0),0,-44,d>0?1.2:.98,d*14),d*107,d>0?-23:1))+
 box(-219,48,438,98,'#f3d4a2','none',15)+put(line('M-128 0Q0 -24 128 0M0 -43V61','#ad7635',7)+line('M-128 -1Q0 -25 128 -1M-1 -43V61','#ffe1a1',3)+line('M-9 -20L7 -7L-7 -6L10 -22Q62 -19 83 23',brick,3),0,78)+
 pair(d=>g(line('M129 10L106 55L43 65',d===1?jade:'#eaa142',35)+e(34,65,22,14,skin,umber,2)+line('M22 65l-5 7M30 68l-5 8M38 70l-4 7',umber,1.6)+p('M41 58Q25 42 8 58Q-2 65 6 68L29 62',skin,umber,2),xy(0,0,d,0,1)))
}
const titles=['《中国古代寓言》','《伊索寓言》','《拉封丹寓言》','《克雷洛夫寓言》'];
function spine(i,x,y,w=460,h=82){
 const fill=['#f7ddaa','#b4deda','#fac0a3','#cbdaee'][i],c=[umber,green,'#8e3d2b',blue][i];
 return put(box(-w/2,-h/2,w,h,fill,c,11,2.4)+pair(d=>box(d*(w/2-20)-4,-h/2,8,h,c,'none',1))+center(titles[i],0,h*.56,c,0,w-60),x,y)
}
function crow(){
 return glow(0,0,174,127,'#d6ecbb')+line('M42 11L77 35L93 33M49 9L84 23L99 19',hair,5)+
 p('M-54 7Q-42 -41 -6 -23Q36 -48 84 -80Q70 -32 50 -13L109 -24Q87 14 42 20Q-1 30 -17 13L-50 16Z','#262735','#151a24',3)+
 p('M-4 4Q18 -81 119 -91Q76 -62 72 -39L90 -43Q59 -6 36 5Q24 12 -4 4','#353b50','#1c2431',3)+
 line('M19 -9Q31 -44 77 -67M36 -9L65 -35','#576580',4)+
 p('M-52 -5Q-85 1 -96 24L-41 14Z','#524445',ink,3)+
 p('M-73 16Q-118 45 -117 69Q-81 88 -71 55L-65 15Z','#dc8c71','#974838',3)+line('M-79 34Q-102 51 -101 61','#ffcfac',7)+e(-26,-5,10,10,'white')+pupil(-29,-4,7)
}
function grapes(){
 return line('M-3 -20L0 4','#64793d',4)+rep(10,i=>{let j=i<4?0:i<7?1:i<9?2:3,x=(i-[1.5,5,7.5,9][j])*14,y=j*13;return e(x,y,8,9,['#826090','#634177','#a16f9e'][i%3],'#593567',1)+e(x-2,y-3,2.5,2,'#ecd5f7')})
}
function fox(){
 const rust='#cc6937',tail=p('M23 60Q34 5 78 13Q103 15 113 -13Q142 32 107 60Q81 80 23 60',rust,umber,3)+p('M85 12Q106 10 113 -13Q127 12 121 32L106 22L103 34Z','#fffaf0');
 return glow(0,0,217,182,'#c9e7f5')+
 line('M-175 -108Q-98 -178 164 -123M-157 -118Q-190 -145 -192 -106Q-184 -85 -177 -109','#697e43',5)+
 rep(5,i=>put(grapes(),-134+70*i,-107-i%2*16,.85+i%3*.12,12-i*7))+
 rep(10,i=>put(p('M0 0Q-16 -2 -33 -18L-20 -22L-25 -37L-9 -34L0 -49L10 -31L30 -36L24 -18L37 -15Q11 4 0 0',i%2?'#639357':'#8db666','#53773e',2)+line('M0 0V-33','#cbd895',2),i*33-149,-112-(i%3)*9,.8,i*23-88))+
 put(tail+p('M-43 58Q-54 15 -20 -24Q30 -28 46 62Z',rust,umber,3)+p('M-27 -21Q37 -32 24 43L5 33L1 53Q-36 44 -27 -21','#fffaf2')+
 line('M28 14Q77 3 69 -40',rust,16)+line('M69 -32L68 -45',hair,17)+
 put(p('M-42 4L-52 -65L-17 -36Q-5 -43 15 -37L44 -63L42 -10L62 9Q31 39 -19 36L-57 14Z',rust,umber,3)+p('M-42 -50L-24 -32L-39 -24M34 -48L20 -30L35 -24','#78382a')+
 p('M-56 14Q-30 -1 0 6L55 6Q29 41 -19 36Z','#fffaf2')+e(55,6,9,6,hair)+e(19,-12,8,10,'white')+pupil(20,-17,5)+line('M4 -23L19 -28M18 20L31 16',hair,3),-16,-34,1,-24),-36,83)+e(-9,150,104,6,'#b5cfd6')
}
function pursuit(){
 let sheep=pair(d=>put(line('M0 0L-18 25L-27 24M37 1L54 17L50 23',umber,7),d*9,23,1,d*13))+
 e(0,3,56,38,'#fffdf2','#94785c',3)+rep(10,i=>e(Math.cos(i*.628)*49,Math.sin(i*.628)*28,15,15,'#fffdf3'))+
 put(pair(d=>put(e(0,0,16,8,'#eac39f',umber,2),d*32,-5,1,18*d))+e(0,4,34,32,'#fff9e9',umber,2)+pair(d=>e(14*d,1,8,10,'white',hair,1)+pupil(14*d+3,0,5)+e(d*12,-22,14,12,'white'))+e(0,-33,17,14,'white')+e(1,14,5,3,hair)+e(0,23,6,4,umber),-44,0,1,-14);
 let wolf=line('M37 -13Q80 -37 70 -91Q101 -33 54 8','#615368',12)+
 line('M-37 -11Q-46 -66 -101 -71M-23 -15Q-22 -81 -62 -97M32 0L68 20L99 11L108 23M37 4L46 51L76 70L74 83','#6e6174',13)+
 p('M-74 -5Q-32 -43 23 -28Q74 -19 49 18Q-12 33 -74 -5Z','#756b82',hair,2)+p('M-41 0Q-3 14 33 17Q-11 33 -41 0','#d2c7c2')+
 put(p('M28 10Q38 -12 26 -45L7 -23L-19 -40L-17 -22L-75 -9L-42 3L-65 17Q-16 21 0 12L27 21Z','#736679',hair,3)+p('M-60 -3L-53 5L-49 -4M-50 14L-39 5L-37 14','white')+e(-73,-9,8,6,hair)+e(-12,-9,11,6,'white')+pupil(-16,-9,4)+line('M-22 -10L0 -19',hair,5),-54,-16,1,-9);
 return glow(0,0,254,158,'#fae6a1')+put(sheep,-112,47,1.12)+put(wolf,98,-16,1.03,10)+line('M-60 85h41M119 91h78','#d8bc75',4)
}

// 第 31、32 页。只读其中一句时，上方仍保留完整自然段。
const yeTitle='叶公好龙',intro='你读过吗';
const fables='中国古代寓言凝结着中华民族的智慧。这些寓言故事题材广泛，形式活泼，读起来既轻松有趣，又发人深省。'+B(23)+'和同学分享你获得的启示。';
const yeText=['','古时候有一位叶公，非常喜欢龙。'+D[12].s+'这些龙张牙舞爪，回旋盘绕，好像在云雾里飞翔。',
 '天上的真龙听说叶公这么喜欢龙，就决定去拜访他。霎时间，乌云滚滚，雷电交加，真龙到了叶公家里，把头伸进了南窗，把尾巴绕到了北窗。',
 D[17].s+'原来他喜欢的不是真龙。'];
const abroad='除了中国的寓言，还可以读一读其他国家的寓言。'+D[34].s;
function problem(n,h){
 const [title,...options]=B(n).split('\n');
 if(n===26)return {title:'<span class="xiaoman">'+title.replace('小满','<i>小满</i>')+'</span>',options,icon:put(supplies(),60,50,.56)};
 return {title,options}
}
function frame(n,t){
 const {s,b,on,f,show,focus,paper,rows}=cues(n,t);
 const text=(v,links=[],read=false,z=38)=>paper(v,links,read,z)[0];
 const keys=(...a)=>a.map(k=>typeof k==='string'?[k,k]:k);
 const story=(i,links=[],read=false)=>text('①②③'[i-1]+'　'+yeText[i],links,read,35);
 const title=(y,z=66)=>center(yeTitle,y,z,green);
 const prompt=(v,y,z=53)=>center(v,y,z,green);
 const check=(i,y)=>tx('✓',83,y,54,green)+tx('①②'[i],146,y,44,ink);
 const creatures=(y,k=-1)=>[crow(),pursuit(),fox()].map((pic,i)=>{
   let x=[175,491,817][i];
   return put(pic,x,y,[.83,.69,.72][i])+(i===k?pointer(x,y+139,90):'')
 }).join('');
 const compare=(a,c)=>rep(2,i=>spine(i+2,242,201+i*172,423,93)+
   tx(i?c:a,488,201+i*172,40,ink,'start'));
 switch(n){
 case 1:{
   const k=f('咱们',.8);
   return panel(94,34,812,490,'#fffdf7')+box(215,91,570,137,'#ffebcd','none',15)+
    center(b[0],159,79,ink)+line('M283 218H717',brick,5)+tx('31',818,452,51,brick)+
    pointer(767-267*k,452-198*k,180-90*k)
 }
 case 2:
   return glow(248,255,210,181,'#fff0ba')+put(pouch(f('龙')),248,298,1.55)+show('你敢',center(b[0],281,55,green,689,529));
 case 3:case 4:case 5:{
   let links=n===3?[['严文井',b[0]]]:n===4?keys('魔袋','很小','很多东西来','短小','深刻的道理'):
    [['故事','短小'],['道理','道理'],['故事短','短小'],['想明白','道理']];
   const a=text(D[4].s,links,n===4,39);
   if(n===3)return a+put(pouch(),248-64*f(0,.65),350,1.15)+show('严文井',center(b[0],351,65,red,612));
   if(n===4)return a+put(pouch(),184,350,1.15)+show('很多东西',put(openBook(),595,353,1.35));
   const k=f('想明白',.7);
   return a+put(pouch(),224,315,.81)+
    (k?put(panel(-137,-40,274,80,'#fff4d1','#d7ae67')+pair(d=>box(126*d-7,-47,14,94,sun,umber,6)),734,314,k):'')+
    show('今天的题目',arrowLine('M240 396Q260 450 310 450',310,450,0,green)+arrowLine('M730 396Q720 450 690 450',690,450,180,green))+
    show('小故事',center(b[0],455,58,brick))
 }
 case 6:{
   const links=keys(['中国古代寓言','中国古代寓言'],'智慧',['这些寓言','这些寓言故事'],'题材广泛','形式活泼',['读起来','读起来'],'轻松有趣','发人深省',['古人','智慧'],['好玩','轻松有趣'],['想一想','发人深省']);
   return center(intro,51,52,brick)+put(text(fables,links,false,35),0,94)+
    show('这一则',title(439)+ring(599,439,42,44))
 }
 case 7:{
   const k=f(0,.75),y=439-208*k,z=66+32*k;
   return [...yeTitle].map((v,i)=>tx(v,500+(i-1.5)*z,y,z,i===2&&on('好')?red:green)).join('')+
    show('好',tx('hào',500+z/2,y-z*.88,48,red))+
    show('这里',tx('好 hào',374,410,52,red))+show('喜欢',tx('→ 喜欢',625,410,52))
 }
 case 8:case 9:case 24:case 25:{
   const left=n<10,read=n===9||n===25,id=left?9:25;
   const links=read?(left?keys('读懂故事内容','体会故事中的道理'):keys('生活中的人和事','更深入地理解')):[];
   const k=read?1:f(left?'左边':'右边',.65);
   const paperX=(left?22:534)*(1-k),z=.44+.56*k;
   return (left?title(65,44):tx('？',500,65,68,red))+
    center(B(id-1),146,43,green)+
    (k<1?g(put(text(D[left?25:9].s),left?534:22,244,.44),'',1-k):'')+
    put(text(D[id].s,links,read,48),paperX,244,z)+
    (!read&&k===1?pointer(65,267,-90):'')+
    put(openBook(),500,478,.7)
 }
 case 10:
   return title(117,68)+prompt(b[0],266,67)+show('哪些地方',prompt(b[1],425,60));
 case 11:
   return story(1,[['找一圈','他穿的']])+put(openBook(),500,394,1.24);
 case 12:case 13:{
   const read=n===12,verbs=['绣','镶','画','雕'],labels=B(12).split(/[　\n]/);
   const items=['衣服','帽子','墙壁','柱子'],hot=verbs.findLastIndex(k=>on(k));
   const k=read?1:f('叶公',1);
   return (read?story(1,keys(...verbs),true):'')+rep(4,i=>{
     if(read&&!on(items[i]))return '';
     const x=(290+i%2*420)*(1-k)+(155+i*230)*k;
     const y=read?349:(117+Math.floor(i/2)*192)*(1-k)+238*k;
     return (i===hot?glow(x,y,107,85,'#ffdf82'):'')+put(detail(i),x,y,1.07)+
      (read&&on(verbs[i])?center(labels[i],477,40,i===hot?red:ink,x,211):'')
   })+(read?'':rows([[['天天','平时见到的龙',green],['人做出来',' → 人做出来的',red]]],34,396,932,110,55,'center'))
 }
 case 14:
   return tx('②',500,65,58,green)+put(windows(),500,254,1.44)+show('谁',prompt('谁来了？',480));
 case 15:
   if(on('第三段'))return tx('③',500,121,74,green)+show('叶公见了',prompt('叶公做了什么？',312,68));
   return story(2,keys('真龙','拜访'))+put(windows(on('真龙')),303,383,1.26)+show('真龙',center(b[0],381,47,green,751,400));
 case 16:case 17:{
   const read=n===17,states=['脸色发白','浑身发抖','连忙跑走了'];
   const source=tx('——根据《新序·杂事》相关内容改写。',938,519,25,umber,'end');
   if(!read)return story(3,[['头一句','叶公']])+put(windows(true),500,319,1.32)+source;
   return story(3,keys(...states),true)+source+
    (!on(states[0])?put(windows(true),500,319,1.32):rep(3,i=>{
      if(!on(states[i]))return '';
      const x=178+i*310;
      return put(lord(i,t),x+(i===2?55*(f(states[i],1)-.5):0),305,1.06)+
       center(states[i],447,42,ink,x,250)+(i?tx('→',x-155,447,44,green):'')
    }))
 }
 case 18:case 19:case 26:case 27:
   // 播放时由 ask 保留题干、选项与首次答错提示。
   return words(B(n),45,104,910,39);
 case 20:
   return check(1,68)+center(B(18).split('\n')[2].slice(2),68,43,ink,567,753)+
    show('衣服',tx('①',146,198,44)+put(detail(0),343,198,1.06))+show('帽子',put(detail(1),650,198,1.06))+
    rows([ [['平时的事','来之前　',green],['平时的事','墙壁上'],['平时的事','画着龙',red]],
           [['真龙来了','来之后　',green],['真龙来了','见了真龙却'],['真龙来了','跑了',red]] ],145,294,750,213,49);
 case 21:
   return title(154,82)+show('到底',prompt(b[1],354,58));
 case 22:
   return rep(4,i=>on(i<2?'衣帽':'屋子')?put(detail(i),89+125*i,224,.66):'')+
    show('龙的样子',center(b[0],224,48,green,755,446))+
    show('真龙',put(windows(true),194,409,.78)+tx('真龙',620,413,48,ink))+
    show('吓坏',put(lord(2,t),428+47*f('吓坏'),423,.78)+tx('→ 害怕',806,413,48,red))+
    (on('吓坏')?text(b[2],[[0,'不是真龙']],false,46):title(75,55));
 case 23:
   return text(b[0],[[0,'什么道理']],false,44)+put(openBook(),455,336,1.8)+show('我',tx('？',709,270,120,red));
 case 28:
   return check(0,65)+center(B(26).split('\n')[1].slice(2),65,38,ink,563,766)+
    show('做风筝',put(supplies(),260,219,1.23)+tx('嘴上说',459,220,45,green,'start')+tx('喜欢做风筝',659,220,45,ink,'start'))+
    show('看',put(album(),260,417,1.17)+tx('心里想',459,415,45,green,'start')+tx('只爱看风筝图',659,415,45,ink,'start'));
 case 29:
   return words(B(26).split('\n')[2],30,61,940,41,on('愿意学')?'教教我吧':'')+
    show('愿意学',put(learning(),500,257,1.14))+show('刚开始',prompt(b[0],489,50));
 case 30:
   return text('和同学分享你获得的启示。',[['分享','分享']],false,49)+
    show('我会',prompt(b[0],222,56))+
    rows([[['真喜欢','真喜欢做一件事，'],['愿意','就愿意动手试一试。',red]]],38,291,924,146,50,'center');
 case 31:
   return rows([0,'启发'],85,85,830,390,68);
 case 32:{
   const k=f('目录',.6);
   let book=put(box(-105,-121,210,242,'#f7ddaa',umber,10,3)+box(-77,-101,51,202,'#fff9ed','none',4)+rep(6,i=>tx('中国古代寓言'[i],-51,-79+31*i,27,umber)),302,325,1.22);
   let contents=openBook()+tx('目录',-48,-45,16,green)+rep(2,j=>rep(5,i=>{
    let x=-84+100*j,y=-21+17*i;
    return !j&&i===2?tx(yeTitle,x,y,14,on('叶公')?red:ink,'start'):line('M'+x+' '+y+'h'+(52+i%3*8),'#c5b193',3)
   }));
   return center(b[0],73,58,green)+
    (on('翻开')?g(book,'',1-k)+put(contents,302,325,2.02*k)+
      show('找找',pointer(121,284+67*f('找找',1.2),180))+
      show('目录',tx('翻目录，',586,327,51,ink,'start'))+show('还有哪些',tx('挑故事',790,327,51,red,'start')):
     put(text(fables,[[0,'中国古代寓言']],false,34),0,151))
 }
 case 33:
   return center(b[0],59,53,brick)+creatures(242,on('这儿')?Math.min(2,Math.floor(3*f('这儿',1.6))):-1)+
    show('其他国家',put(text(abroad,[[0,'其他国家']],false,31),0,394));
 case 34:{
   const names=['伊索寓言','拉封丹寓言','克雷洛夫寓言'];
   return text(abroad,keys(...names),true,36)+names.map((v,i)=>show(v,spine(i+1,500,230+i*114,575,90))).join('')
 }
 case 35:
   return spine(1,500,78,413,82)+creatures(294,Math.min(2,Math.floor(f('可以',5)*3)))+
    show('动物王国',prompt('动物王国',490,53));
 case 36:{
   let k=f('望着',1.2);
   return put(fox(),500,229,1.16)+show('狐狸',pointer(475+42*k,258-101*k,-18+91*k))+
    show('没吃到',prompt(b[0],491,56))
 }
 case 37:
   return put(pursuit(),500,225,1.32)+
    (on('狼')?pointer(585,133,-90):show('小羊',pointer(303,205,-90)))+
    show('什么办法',prompt(b[0],497,56));
 case 38:
   return spine(2,242,201,423,93)+show('克雷洛夫',spine(3,242,373,423,93))+
    show('找一找',tx('找一找',708,228,49,green))+show('乌鸦',center('《乌鸦和狐狸》',326,57,brick,708,460));
 case 39:{
   const k=f('图里',.52);
   return compare(b[1],b[2])+show('乌鸦嘴里',prompt(b[0],64,50))+
    (k?put(crow()+pointer(-109,6,-154),830,290,k*.8):'')+show('图里',prompt(b[3],489,48))
 }
 case 40:
   return compare(b[1],b[2])+show('老故事',center(b[0],64,56,on('新的道理')?red:ink));
 case 41:
   return put(pouch(),248,298,1.55)+rep(4,i=>spine(i,685,105+114*i,526,86));
 }
}
