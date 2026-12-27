// 魔袋、书本和乌鸦沿用原来的教具图。
const umber='#704535',hair='#403637',jade='#42877b',sun='#ffd377',brick='#b74c38';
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
function openBook(){
 return pair(d=>g(p('M0 -52Q39 -75 103 -61L106 71Q56 56 0 74Z',jade,green,3)+p('M0 -56Q44 -82 99 -67V62Q33 50 0 69Z','#fffdf1','#d3bc94',2),xy(0,0,d,0,1)))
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
// 标记使用 360 × 240 的原画坐标，随画面等比缩放。
function scene(i,x,y,w,h,age=-1,spot=null){
 const hot=age>=0,q=pulse(age),k=Math.min(w/360,h/240)*(hot?1+.025*q:.97);
 const edge=hot?box(-183,-123,366,246,'#fff0b8',gold,16,2+3*q):'';
 let mark='';
 if(hot&&spot){
  const [cx,cy,rx,ry,r]=spot;
  mark=put(e(0,0,rx,ry,'none','#fffaf0',5)+e(0,0,rx,ry,'none',red,2.5+q),cx-180,cy-120,1,r)
 }
 return put(edge+u('art-'+pictures[i],0,0,.6)+mark,x+w/2,y+h/2,k)
}
const yeTitle='叶公好龙',intro='你读过吗';
const fables='中国古代寓言凝结着中华民族的智慧。这些寓言故事题材广泛，形式活泼，读起来既轻松有趣，又发人深省。'+B(23)+'和同学分享你获得的启示。';
const yeText=['','古时候有一位叶公，非常喜欢龙。'+D[12].s+'这些龙张牙舞爪，回旋盘绕，好像在云雾里飞翔。',
 '天上的真龙听说叶公这么喜欢龙，就决定去拜访他。霎时间，乌云滚滚，雷电交加，真龙到了叶公家里，把头伸进了南窗，把尾巴绕到了北窗。',
 D[17].s+'原来他喜欢的不是真龙。'];
const abroad='除了中国的寓言，还可以读一读其他国家的寓言。'+D[34].s;
function problem(n,h){
 const [title,...options]=B(n).split('\n');
 if(n===26)return {title:'<span class="xiaoman">'+title.replace('小满','<i>小满</i>')+'</span>',options,icon:photo(pictures[9],0,0,120,100,[120,350,400,164])};
 return {title,options}
}
function frame(n,t){
 const {b,on,f,show,paper,rows,age,index,tile}=cue(n,t);
 const text=(v,links=[],read=false,z=38)=>paper(v,links,read,z)[0];
 const keys=(...a)=>a.map(k=>typeof k==='string'?[k,k]:k);
 const story=(i,links=[],read=false)=>text('①②③'[i-1]+'　'+yeText[i],links,read,35);
 const title=(y,z=66)=>center(yeTitle,y,z,green);
 const prompt=(v,y,z=53)=>center(v,y,z,green);
 const check=(i,y)=>tx('✓',83,y,54,green)+tx('①②'[i],146,y,44,ink);
 const details=[[135,122,92,109],[282,120,51,46],[81,110,78,67],[274,129,23,86]];
 const creatures=(y,k=-1)=>put(crow(),170,y,.83)+(k===0?pointer(170,y+129,90):'')+
   scene(7,330,y-108,322,216,k===1?0:-1)+scene(6,660,y-108,322,216,k===2?0:-1);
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
   return story(1,[['找一圈','他穿的']])+scene(1,85,233,830,312,age('第一段'));
 case 12:case 13:{
   const read=n===12,verbs=['绣','镶','画','雕'],items=['衣服','帽子','墙壁','柱子'];
   const labels=B(12).split(/[　\n]/),targets=read?items:verbs,hot=index(targets);
   const top=read?240:16,h=read?224:277;
   const pics=rep(2,i=>{
    if(read&&i&&!on('墙壁'))return '';
    const a=hot>=0&&Math.floor(hot/2)===i?age(targets[hot]):-1;
    return scene(2+i,18+i*487,top,473,h,a,details[hot])
   });
   const bars=labels.map((v,i)=>on(verbs[i])?tile(v,149+234*i,top+h+45,205,61,38,i===hot?age(verbs[i]):-1):'').join('');
   return (read?story(1,keys('衣服','绣','帽子','镶','墙壁','画','柱子','雕'),true):'')+pics+bars+
    (read?'':rows([[['天天','平时见到的龙',green],['人做出来',' → 人做出来的',red]]],34,399,932,110,55,'center'))
 }
 case 14:
   return tx('②',500,71,58,green)+put(openBook(),500,262,1.53)+show('谁',prompt('谁来了？',460));
 case 15:
   if(on('第三段'))return tx('③',500,121,74,green)+show('叶公见了',prompt('叶公做了什么？',312,68));
   return story(2,keys('真龙','拜访'))+show('真龙',scene(4,22,235,552,304,age('真龙'),[318,124,31,38])+center(b[0],381,47,green,771,381));
 case 16:case 17:{
   const read=n===17,states=['脸色发白','浑身发抖','连忙跑走了'],k=read?index(states):-1;
   const source=tx('——根据《新序·杂事》相关内容改写。',938,529,25,umber,'end');
   const spots=[[224,113,16,19],[218,135,58,48],[207,188,56,30]];
   const running=read&&on(states[0]);
   return story(3,read?keys(...states):[['头一句','叶公']],read)+source+
    (running?scene(5,16,150,577,342,k<0?-1:age(states[k]),spots[k]):scene(4,35,150,930,342))+
    (read?states.map((v,i)=>show(v,tile(v,783,208+i*107,339,76,44,i===k?age(v):-1))).join(''):'')
 }
 case 18:case 19:case 26:case 27:
   // 播放时由 ask 保留题干、选项与首次答错提示。
   return words(B(n),45,104,910,39);
 case 20:{
   const hot=index(['衣服','帽子','平时的事','真龙来了']);
   return check(1,63)+center(B(18).split('\n')[2].slice(2),63,43,ink,567,753)+
    show('衣服',tx('①',182,211,44)+scene(2,234,100,529,220,hot===0?age('衣服'):hot===1?age('帽子'):-1,details[hot]))+
    rows([ [['平时的事','来之前　',green],['平时的事','墙壁上'],['平时的事','画着龙',red]],
           [['真龙来了','来之后　',green],['真龙来了','见了真龙却'],['真龙来了','跑了',red]] ],145,333,750,202,49)
 }
 case 21:
   return title(154,82)+show('到底',prompt(b[1],354,58));
 case 22:{
   const keys=['衣帽','屋子','真龙','吓坏'],hot=index(keys);
   return (on('吓坏')?text(b[2],[[0,'不是真龙']],false,46):title(66,55))+
    keys.map((k,i)=>show(k,scene(2+i,12+i%2*275,117+Math.floor(i/2)*220,265,206,hot===i?age(k):-1))).join('')+
    show('龙的样子',tile(b[0],777,218,375,75,45,hot===1?age('龙的样子'):-1))+
    show('真龙',tile(on('吓坏')?b[1]:'真龙',777,436,375,75,45,hot===3?age('吓坏'):age('真龙')))
 }
 case 23:
   return text(b[0],[[0,'什么道理']],false,44)+put(openBook(),455,336,1.8)+show('我',tx('？',709,270,120,red));
 case 28:{
   const hot=index(['做风筝','看']);
   return check(0,60)+center(B(26).split('\n')[1].slice(2),60,38,ink,563,766)+
    ['做风筝','看'].map((k,i)=>show(k,scene(8+i,25,100+i*224,352,210,i===hot?age(k):-1,i?[244,103,33,25]:[186,180,53,19])+
     tile(b[i],674,207+i*224,534,78,46,i===hot?age(k):-1))).join('')
 }
 case 29:
   return words(B(26).split('\n')[2],30,56,940,41,on('愿意学')?'教教我吧':'')+
    show('愿意学',scene(8,90,108,820,324,age('愿意学'),[185,173,54,27]))+show('刚开始',prompt(b[0],495,50));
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
 case 36:case 37:{
   const fox=n===36,items=fox?['狐狸','葡萄','没吃到']:['小羊','狼','什么办法'];
   const spots=fox?[[147,169,45,55],[195,77,50,34]]:[[114,161,54,44],[251,129,78,46,-12]];
   const k=index(items);
   return scene(fox?6:7,65,10,870,428,k===0||k===1?age(items[k]):-1,spots[k])+
    show(items[2],prompt(b[0],498,53))
 }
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
