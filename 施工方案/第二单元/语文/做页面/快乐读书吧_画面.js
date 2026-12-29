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
function problem(n,h){
 const [title,...options]=B(n).split('\n');
 if(n===26)return {title:'<span class="xiaoman">'+title.replace('小满','<i>小满</i>')+'</span>',options,icon:photo(pictures[9],0,0,120,100,[120,350,400,164])};
 return {title,options}
}
function frame(n,t){
 if(n>200)return threeTales(n,t);
 if(n>=101)return dragonLesson(n,t);
 const {b,on,f,show,paper,rows,age,index,tile}=cue(n,t);
 const text=(v,links=[],read=false,z=38)=>paper(v,links,read,z)[0];
 const keys=(...a)=>a.map(k=>typeof k==='string'?[k,k]:k);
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
 }
}

// 从叶公动画_画面.html 沿用分层、窗框遮罩与 27 秒动作，素材统一嵌入 SVG defs。
const dragonMovie=(()=>{
const C=clamp,R=(t,a,b)=>smooth((t-a)/(b-a)),ygP='透明_';
const HD=[376,493],TL=[450,420],HP=[263,520],RN=[484,500];
const I=(f,x,y,w,h,tr='')=>g(u('yg-'+f.replace('.png',''),x,y,w/1248,0,h/832),tr);
const cloud=(x,y,s,o,c)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}" fill="${c}"><ellipse cx="0" cy="0" rx="150" ry="58"/><ellipse cx="-80" cy="-34" rx="80" ry="56"/><ellipse cx="20" cy="-58" rx="98" ry="70"/><ellipse cx="104" cy="-24" rx="78" ry="50"/></g>`;
const bolt=(x,y,s,o)=>o?`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0L-46 120L-8 112L-62 262L58 86L14 96L52 0Z" fill="#fff3a6" stroke="#f0b93a" stroke-width="5"/>`:'';
const flashAt=(t,...a)=>a.some(k=>t>k&&t<k+.13||t>k+.22&&t<k+.32);
const ring=(x,y,rx,ry,t,a)=>t<a||t>=({1.2:2.8,2.8:4.4,4.4:6,6:7.5})[a]?'':`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#ffe27a" fill-opacity="${t<a+1.5?.2+.14*Math.sin((t-a)*9):0}" stroke="#d63a2a" stroke-width="${t<a+1.5?9:5}"/>`;
function storm(t,k){let s=`<rect width="1248" height="832" fill="#51606f" opacity="${.82*k}"/><g filter="url(#ygblur)">`;for(let i=0;i<9;i++)s+=cloud((i*211+t*(34+i%3*16))%1560-160,70+i%3*92+Math.sin(t+i)*9,1.05+.25*(i%3),.88*k,['#3e4a58','#56636f','#77838c'][i%3]);return s+'</g>'}
function out(t){let s='<rect width="1248" height="832" fill="#5d6c7a"/><g filter="url(#ygblur)">';for(let i=0;i<16;i++)s+=cloud((i*173+t*(26+i%4*13))%1560-160,140+i%5*92,.62+.2*(i%3),.9,['#3c4856','#7d8a95','#566370','#95a1a9'][i%4]);return s+'</g>'}
const rain=(t,k)=>{let s='';for(let i=0;i<46;i++){const x=i*137%1300,y=(i*89+t*760)%900-30;s+=`M${x} ${y}l-9 34`}return `<path d="${s}" stroke="#dfeaf0" stroke-width="3" opacity="${.55*k}" fill="none"/>`};
return function draw(t){
 let s='<defs><filter id="ygblur"><feGaussianBlur stdDeviation="9"/></filter><filter id="pale"><feColorMatrix type="matrix" values=".8 .1 .1 0 .1 .08 .84 .08 0 .1 .08 .1 .82 0 .12 0 0 0 1 0"/></filter><clipPath id="wl"><path d="M160 108L472 168V552L160 577Z"/></clipPath><clipPath id="wr"><path d="M1070 285L1193 262V515L1070 508Z"/></clipPath><clipPath id="hd"><path d="M160 108L472 168L900 100V640H345V563L160 577Z"/></clipPath><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="1140" x2="1198" y1="0" y2="0"><stop stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="tl" maskUnits="userSpaceOnUse" x="0" y="0" width="1248" height="832"><rect width="1200" height="832" fill="url(#tg)"/></mask></defs>';
 if(t<1.15){
   const x=340+335*R(t,0,1.15);
   return s+I('空屋',0,0,1248,832)+I(ygP+'叶公_开心.png',x-132,270-Math.abs(Math.sin(t*9))*12,263,520,'translate('+2*x+' 0) scale(-1 1)')
  }
 if(t<8){const z=1+.03*t/8;s+=`<g transform="translate(${624*(1-z)} ${416*(1-z)}) scale(${z})">`+u('art-叶公_1爱龙',624,416,2.08)+ring(578,545,62,74,t,1.2)+ring(498,285,62,60,t,2.8)+ring(262,335,205,200,t,4.4)+ring(848,425,76,226,t,6)+'</g>';return s+`<rect width="1248" height="832" fill="#51606f" opacity="${R(t,7.5,8)}"/>`}
 if(t<13){const k=R(t,9.3,10.8),p=(t-8)/5,f=flashAt(t,10.6,11.8);
  s+=`<rect width="1248" height="832" fill="#cfe4ee"/>`+cloud(230,240,1,.9,'#fff')+cloud(960,170,.8,.9,'#fff')+storm(t,k)+bolt(300,130,1.5,flashAt(t,10.6))+bolt(930,90,1.7,flashAt(t,11.8));
  const x=-760+p*1560,y=-60+p*330+Math.sin(t*3)*20;
  s+=`<g transform="translate(${x} ${y}) rotate(${Math.sin(t*3-.8)*4} 430 240)">`+I(ygP+'飞龙.png',0,0,950,605)+'</g>'+rain(t,k)+(f?'<rect width="1248" height="832" fill="#fff" opacity=".45"/>':'');
  return s+`<rect width="1248" height="832" fill="#51606f" opacity="${1-R(t,8,8.4)}"/>`}
 const f=flashAt(t,13.3,15.6,18.6,22.4),h=R(t,13.5,15.6),q=R(t,16.2,18.2),scare=t>19,sh=t>21.4&&t<23?Math.sin(t*46)*5:0,run=C((t-23)/2.1);
 s+=I('空屋',0,0,1248,832);
 for(const w of ['wl','wr'])s+=`<g clip-path="url(#${w})">${out(t)}${bolt(w==='wl'?390:1140,w==='wl'?150:280,w==='wl'?1.1:.7,f)}${rain(t,1)}</g>`;
 s+='<rect width="1248" height="832" fill="#2d3c50" opacity=".13" style="mix-blend-mode:multiply"/>';
 const nod=Math.sin(t*1.8)*2*h,hx=-330+h*470;
 s+=`<g clip-path="url(#hd)"><g transform="translate(${hx} ${122+nod*3}) rotate(${nod} 90 440)">`+I(ygP+'龙头.png',0,0,HD[0],HD[1])+'</g></g>';
 s+=`<g mask="url(#tl)"><g transform="translate(${1560-q*300} ${262}) scale(-1 1) rotate(${Math.sin(t*2.2)*4*q} 20 40)">`+I(ygP+'龙尾.png',0,0,TL[0],TL[1])+'</g></g>';
 if(!scare)s+=`<ellipse cx="700" cy="792" rx="100" ry="13" fill="#45382b" opacity=".25"/><g transform="translate(0 ${Math.sin(t*2)*2})">`+I(ygP+'叶公_开心.png',700-HP[0]/2,792-HP[1],HP[0],HP[1],'translate(1400 0) scale(-1 1)')+'</g>';
 else{const x=700+run*run*620,b=run>0?Math.abs(Math.sin((t-23)*9))*22:0,o=1-R(t,24.6,25.1);s+=`<g opacity="${o}"><ellipse cx="${x}" cy="792" rx="110" ry="13" fill="#45382b" opacity=".25"/><g transform="translate(${sh} ${-b})">`+'<g filter="url(#pale)">'+I(ygP+'叶公_吓跑.png',x-RN[0]/2,790-RN[1],RN[0],RN[1])+'</g>'+'</g></g>'+(t<20.2?`<text x="${900}" y="330" font-size="96" font-weight="800" fill="#d63a2a">！</text>`:'')}
 return s+(f?'<rect width="1248" height="832" fill="#fff" opacity=".3"/>':'')+`<rect width="1248" height="832" fill="#51606f" opacity="${1-R(t,13,13.4)}"/>`}

})();
// 每个动作以对应小句的实测起点为锚，拖到任意时刻都能还原。
function dragonLesson(n,t){
 const {s,idx,on,time,f,tile,paper,show}=cue(n,t),d=D[n].d;
 const movie=(a,x=500,y=266,h=410,extra='')=>
  '<svg x="'+(x-.75*h)+'" y="'+(y-h/2)+'" width="'+(1.5*h)+'" height="'+h+'" viewBox="0 0 1248 832" style="overflow:hidden">'+dragonMovie(a)+extra+'</svg>';
 const focus=(x,y,w,h)=>e(x,y,w,h,'none','#fffdf3',14)+e(x,y,w,h,'none',red,8);
 const question='叶公喜欢的，到底是什么样的龙？';
 const head=center(question,36,36,green);
 const anchors=points=>{
   const list=points.map(([k,v])=>[k==='$'?d:time(k),v]);
   const i=list.findLastIndex(([a])=>t>=a);
   if(i<0)return list[0][1];
   if(i===list.length-1)return list[i][1];
   const [a,x]=list[i],[b,y]=list[i+1];
   return x+(y-x)*clamp((t-a)/(b-a))
 };
 const feature=(keys)=>keys.findLastIndex(on);
 const lineAt=(part,key,y=514)=>center(D[part].s.split(/[，；。]/).find(v=>v.includes(key))||key,y,42,green);
 const words1=['衣服','帽子','墙壁','柱子'],moments=[1.26,2.86,4.46,6.06];
 const hints=['到处是龙','真龙来了','吓跑了'];
 const mark=(v,y=516)=>center(v,y,43,green);
 if([102,108,113].includes(n)){
   const part=[102,108,113].indexOf(n);
   const a=anchors([
    [[0,0],['他穿',1.15],['衣服',1.2],['帽子',2.8],['墙壁',4.4],['柱子',6],['张牙',7.45],['$',7.49]],
    [[0,8.05],['就决定',9.18],['霎时间',9.5],['乌云',10.15],['雷电',10.58],['真龙到了',12.35],['把头',13.5],['把尾巴',16.2],['$',18.45]],
    [[0,18.7],['吓得',19.02],['浑身',21.41],['连忙',23.01],['原来',25.42],['$',27]]
   ][part]);
   const [text,bottom]=paper(s,[],true,part===0?33:36);
   const h=548-bottom;
   return text+movie(a,500,bottom+h/2,h)+tx('第 '+(part+1)+' 自然段',103,bottom+37,27,green)
 }
 switch(n){
 case 101:return head+movie(1.16,500,302,449);
 case 103:{
   const j=feature(words1);
   return head+movie(j<0||on('走到')?1.16:moments[j],500,269,404)+
    (on('走到')?mark('走到哪儿都是龙！'):j<0?mark('叶公有多喜欢龙呢？'):lineAt(102,words1[j]))
 }
 case 104:{
   const keys=['绣','镶','画','雕'],j=feature(keys);
   const crops=[[488,461,170,170],[380,190,240,200],[31,110,421,420],[713,169,270,435]];
   return head+rep(4,i=>{
     const x=149+i*234,hot=i===j,q=hot?pulse(t-time(keys[i])):0;
     const crop=crops[i].map(k=>k*810/1248);
     return put(box(-103,-186,206,372,hot?'#fff0b8':'#fffaf0',hot?gold:'#efdfc9',18,hot?4:2)+
      photo(pictures[1],-94,-167,188,177,crop)+tx(keys[i],0,65,74,hot?red:ink)+
      (i<=j?tx(['针和线','嵌上去','笔','刀'][i],0,139,38,green):''),x,294,hot?1.04+.04*q:1)
   })
 }
 case 105:{
   const coil=on('回旋');
   return head+movie(coil?6.2:4.7,500,266,395)+mark(coil?'回旋盘绕　身子一圈一圈地绕着':'张牙舞爪　张开大嘴，挥着爪子')
 }
 case 106:case 107:
   return head+movie(1.16,500,262,390)+mark(n===106?'这些龙会动吗？是谁做出来的？':'不会动　人做的龙');
 case 109:{
   const nod=Math.sin(t*4)*4;
   const clouds=rep(6,i=>e(80+170*i,104+(i%3)*63,122,70,'#fff','none',0,.66));
   return box(26,28,948,435,'#d6e7ee','none')+clouds+g(u('yg-透明_飞龙',118,48,.55,0,.48),'rotate('+nod+' 455 224)')+
    center('有人这么喜欢我？'+(on('那我')?'那我得去看看他！':''),510,45,green)
 }
 case 110:{
   const keys=['拜访','霎时间','雷电交加'],j=feature(keys);
   return movie([9.94,10.3,11.86][Math.max(j,0)],500,152,282)+rep(3,i=>{
    const x=178+322*i;
    return tile(keys[i],x,360,286,80,48,j===i?t-time(keys[i]):-1)+
     (i<=j?center(['去看望他','一下子','又打雷，又闪电'][i],454,39,ink,x,302):'')
   })
 }
 case 111:case 112:{
   const a=n===112?18.32:anchors([[0,13.5],['南窗',15.8],['尾巴',16.2],['北窗',18.3],['$',18.3]]);
   const link=a>18.15?dash('M300 394Q621 -75 1132 359',gold,13):
    a>16.2?focus(1128,385,80,151):focus(315,345,178,231);
   return movie(a,500,240,446,link)+mark(n===111?'这条龙有多大？':on('他会')?'真龙来了，叶公会怎么样？':'比整间屋子还长！')
 }
 case 114:{
   const j=feature(['脸','身子','脚']);
   const spots=[[733,385,68,76],[687,531,112,103],[674,716,201,68]];
   return head+movie(21.15,500,267,397,j<0?'':focus(...spots[j]))+
    mark(j<0?'从哪儿看出他吓坏了？':['脸色发白','浑身发抖','连忙跑走了'][j])
 }
 case 115:case 116:case 117:{
   const real=n===116&&on('真的龙'),j=n===116?(real?1:0):-1;
   return (n===117?center('叶公好龙',62,63,green):put(head,0,28))+
    scene(1,20,124,470,309,j===0?t:-1)+scene(5,510,124,470,309,j===1?t-time('真的龙'):-1)+
    (n===117?mark('嘴上说喜欢，其实并不是真的喜欢。',491):
      center('人做的龙',487,45,j===0?red:ink,254)+center('真龙',487,45,j===1?red:ink,747))
 }
 case 118:{
   const a=Math.min(27,Math.max(0,t-d)),j=a<8?0:a<19?1:2;
   return movie(t<d?1.16:a,500,235,442)+rep(3,i=>tile(hints[i],190+310*i,509,282,67,42,t>=d&&a<27&&i===j?a-[0,8,19][i]:-1))
 }
 }
}

function props(n,t){
 const old=teacher.querySelector('.bag');
 if(n!==2&&n!==41){old?.remove();return}
 const k=n===2?cues(n,t).f('龙'):0;
 if(old?.dataset.k===String(k))return;
 old?.remove();
 teacher.insertAdjacentHTML('beforeend','<g class="bag" data-k="'+k+'">'+put(pouch(k),615,564,.77)+'</g>')
}

// “读更多”三个小故事：同一镜头的图跟着话一张张换。
function threeTales(n,t){
 const {on,age}=cue(n,t);
 const G=(k,x,y,w,r=18)=>{const h=w*.5625,id='gc'+k+Math.round(x);return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 800 450"><clipPath id="'+id+'"><rect width="800" height="450" rx="'+r*800/w+'"/></clipPath><g clip-path="url(#'+id+')">'+u('gs-'+k,0,0,1)+'</g></svg>'};
 const pill=(s,y,c=ink,fill='#fffdf5',z=36)=>{const w=units(s)*z+48;return box(500-w/2,y-30,w,60,fill,gold,30,2)+tx(s,500,y+1,z,c)};
 const say=(s,x,y,c)=>{const z=34,w=units(s)*z+44;return box(x-w/2,y-29,w,58,'#fff',c,24,3)+tx(s,x,y+1,z,ink)};
 const three=(hot)=>['狐1','羊1','鸦1'].map((k,i)=>{const lit=i===hot,w=lit?318:300,x=170+i*330;return (lit?box(x-w/2-6,300-w*.28-6,w+12,w*.5625+12,'#fff0b8',gold,20,4):'')+G(k,x-w/2,300-w*.28,w)+tx(['狐狸和葡萄','小羊和狼','乌鸦和狐狸'][i],x,425,36,lit?red:green)}).join('');
 if(n===201)return tx('相信你可以读更多',500,95,58,red)+three(on('三个小故事')?Math.min(2,Math.floor(age('三个小故事')/.9)):-1);
 if(n===215)return tx('你最喜欢哪一个？',500,95,58,green)+three(-1)+(on('讲给')?pill('讲给家里人听听',505,red,'#fff0b8',38):'');
 if(n===214){
  const books=[['伊索寓言','#2f7d5b',['狐1','羊1'],'狐狸和葡萄'],['拉封丹寓言','#2b6a9a',['鸦1'],'拉封丹'],['克雷洛夫寓言','#b5582e',['鸦1'],'克雷洛夫']];
  const now=on('老故事')?-1:books.findLastIndex(b=>on(b[3]));
  return books.map(([name,c,pics,w],i)=>{const x=170+i*330,lit=i===now;
   return box(x-150,30,300,400,lit?'#fff0b8':'#fffaf0',lit?gold:c,16,lit?6:3)+box(x-150,30,300,74,c,'none',16)+tx(name,x,69,40,'#fff')+
    (on(w)?pics.map((k,j)=>G(k,x-(pics.length>1?118:132),pics.length>1?118+j*152:180,pics.length>1?236:264,12)).join(''):'')}).join('')+
    (on('老故事')?pill('老故事，换个人讲，又有新的道理',495,red,'#fff0b8',38):'')
 }
 const fox=n<206,sheep=n>205&&n<210,title=fox?'① 狐狸和葡萄':sheep?'② 小羊和狼':'③ 乌鸦和狐狸';
 let k=fox?'狐1':sheep?'羊1':'鸦1',top='',dy=0,over='';
 const dance=()=>Math.floor(t/.5)%2?'羊4':'羊3';
 const notes=()=>[0,1,2].map(i=>{const p=(t*.5+i/3)%1;return '<g opacity="'+(1-p).toFixed(2)+'">'+tx('♪',430+i*70+Math.sin(p*6)*14,250-p*120,46,red)+'</g>'}).join('');
 if(n===202){
  const a=on('再跳')?age('再跳'):on('跳了一次')?age('跳了一次'):-1;
  if(a>=0&&a<1){k='狐2';dy=-Math.sin(a*Math.PI)*0}
  if(on('够不着'))over=pill('够不着！',500,red);
 }
 if(n===203){if(on('走了'))k='狐3';if(on('这葡萄'))over=say('葡萄一定是酸的！',500,118,'#d9822b')}
 if(n===204){k='狐3';over=pill('葡萄真的是酸的吗？',500,red,'#fff0b8',40)}
 if(n===205){k='狐3';over=on('吃不到')?pill('吃不到葡萄说葡萄酸',500,red,'#fff0b8',42):on('自己得不到')?pill('自己得不到，就说那东西不好',500):on('没尝过')?pill('一颗也没尝过',500):''}
 if(n===206&&on('怎么办'))over=pill('跑不掉了，怎么办？',500,red,'#fff0b8',40);
 if(n===207){k='羊2';if(on('吹了起来')){k=dance();over=notes()}else if(on('请吹'))over=say('请吹一支曲子，让我跳个舞吧',500,118,'#4b9a6b')}
 if(n===208){if(on('飞快')){k='羊5';if(on('得救'))over=pill('小羊得救了！',500,red,'#fff0b8',42)}else{k=dance();over=notes()}}
 if(n===209){k='羊5';over=on('先别慌')?pill('遇到危险，先别慌，想想办法',500,red,'#fff0b8',38):on('动脑筋')?pill('力气小，会动脑筋',500):''}
 if(n===210&&on('怎么做'))over=pill('狐狸会怎么做呢？',500,red,'#fff0b8',40);
 if(n===211){k='鸦2';over=on('唱一首')?say('唱一首吧！',500,500,'#d9822b'):on('歌声')?say('你的歌声一定更好听',500,500,'#d9822b'):on('羽毛')?say('你的羽毛真漂亮！',500,500,'#d9822b'):''}
 if(n===212)k=on('叼起来')?'鸦4':on('哇')?'鸦3':'鸦2';
 if(n===213){k='鸦4';over=on('为什么')?pill('他为什么这样说？',500,red,'#fff0b8',42):on('好听的话')?pill('听到好听的话，先想一想',500):''}
 return tx(title,500,34,40,green)+G(k,72,66,856)+over
}
