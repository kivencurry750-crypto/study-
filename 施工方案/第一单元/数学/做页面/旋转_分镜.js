const lesson={title:'旋转',key:'sx1-l3',end:38,pages:'第 5～6 页',topic:'做一做',ex:[[39,43,'第 1 题'],[44,49,'第 2 题']],ch:[[1,'风车和直升机'],[11,'什么是旋转'],[13,'转盘和电梯'],[17,'课中小题 1'],[18,'钟面上的时针'],[24,'换个方向'],[27,'从 6 出发'],[30,'课中小题 2'],[31,'生活中的数学'],[37,'小结']],
 gaps:{2:1,8:1,12:1,18:1,28:1,31:1,5:2,21:2,34:2,43:1.4,49:1.5},wait:{39:'我做好了，看讲解',44:'我做好了',45:'我做好了，看讲解'},
 q:{17:[['平移','旋转'],'旋转','旋转。对！杆子绕着钉住的那一点转。','看看杆子的两头，哪一头一直留在原地？','是旋转。柱子上这一头没动，整根杆绕着它转，只转了一小段也算。'],30:[['顺时针','逆时针'],'逆时针','逆时针。对！时针从六走向七，小虫却从六走向五。','把手指放在六上，想想时针下一步会指向几。','是逆时针。时针从六到七再到八，小虫从六到五再到四，方向正好相反。']}};
function wind(a,wire=0,tip=0,hot=0){
 let blades=list(4,i=>rotate(pathD('M0 0Q-78 -34 0 -122Q-3 -83 20 -59Q43 -27 0 0Z',wire?'white':['#459af1','#62c48e','#ffd353','#fc8672'][i],navy,2.6)+pathD('M0 0Q13 -48 -31 -64Q-46 -23 0 0Z',wire?'white':['#a2dafa','#b6edbd','#ffe898','#ffc6a5'][i],navy,2),i*90));
 return g(box(-6,0,12,225,'#e4a962','#945e2c',6,2),1-wire)+rotate(blades+g(dot(0,-122,10,'#ee302c','white'),tip),a)+dot(0,0,11,wire?'white':'#ffdd6e',navy)+g(ring(0,0,21),hot)
}
function heli(a,wire=0,hot=0){
 const body=pathD('M-73 136L-83 171M35 113L50 160M-125 155Q-127 179 -99 175L93 154M-107 146L79 124','none',navy,7)+
 pathD('M-112 108Q-91 3 24 26L166 10L186 -40L204 -38L189 28L81 72Q49 154 -78 142Q-127 142 -112 108Z','#ff765a')+
 pathD('M-111 108Q-92 44 -52 42Q-12 75 -50 143Q-129 145 -111 108ZM-15 53L19 49L23 94L-15 99Z','#a0dcf5')+seg(0,4,0,26,navy,10)+seg(166,-21,194,39,red,7)+seg(157,24,204,-6,red,7);
 const blades=list(3,i=>rotate(pathD('M-4 0L-12 -186H11L5 0Z',wire?'white':['#54719a','#8cacc7','#4d749a'][i],navy,4),i*120-90));
 return g(body,1-wire)+scale(rotate(blades,a),1,.48)+oval(0,0,14,9,'white')+g(ring(0,0),hot)
}
function dial(hour=null,marks=[],lines='',hot=0){
 return dot(0,0,128,'#fbfdff')+pathD('M0 -128A128 128 0 1 1 -.1 -128Z','none',navy,2.6,'9 8')+digits(marks,29,149)+lines+
 (hour===null?'':rotate(pathD('M-4 0V-84H-11L0 -109L11 -84H4V0Z',ink,ink)+g(ring(0,-102,15),hot===2?1:0),hour*30)+dot(0,0,10,'white',ink,5)+g(ring(0,0,20),hot===1?1:0))
}
function carousel(a,h){
 const horse=pathD('M-37 11Q-48 -31 -12 -25L3 -49L18 -54L23 -44L43 -37L35 -20L20 -24L18 13L33 36L19 42L0 20L-15 18L-40 40L-47 30L-30 6Z','#fff1ca')+pathD('M-34 -12Q-68 -36 -64 12Q-53 -1 -38 5M-17 -23Q-13 12 9 -5L9 -23Z','#f28259')+dot(18,-38,3,ink);
 return rotate(dot(0,0,155,'#cdece9',navy)+list(8,i=>rotate(pathD('M0 0L0 -151A151 151 0 0 1 107 -107Z',i%2?'#abddd9':'#fff0bc','none'),45*i))+
 list(4,i=>rotate(put(0,-95,g(ring(0,0,60),i===0?h:0)+horse,.85),i*90)),a)+dot(0,0,19,'#ff9546',navy)
}
function lift(v,h,ghost){
 return box(-93,-188,186,380,'#eef5fb','#aac7dd',8)+g(pathD('M-80 10H80V184H-80Z','none',blue,4,'9 8'),ghost)+
 put(0,95-189*v,box(-79,-87,158,174,'#9acfef',navy,6)+box(-68,-44,136,130,'#e7f2ff',navy,1)+seg(0,-44,0,85)+pathD('M-14 -57L0 -76L14 -57Z',green,green))+
 g(list(2,i=>{let x=i?36:-36;return seg(x,110,x,110-189*v,red,5)+dot(x,110-189*v,8,red)}),h)
}
const cinnabar='#df392b';
function dragon(k){
 const c=cinnabar;
 function childCut(z){
  const face=dot(0,-29,15,z)+pathD('M-12 -32Q-3 -30 3 -39L12 -33Q12 -15 0 -17Q-12 -17 -12 -32Z','white','none')+
   dot(-5,-29,2,z)+dot(5,-29,2,z)+pathD('M-4 -23Q0 -20 5 -24','none',z,1.7);
  return pathD('M-9 -16L-20 -25L-22 -45H-29L-28 -20L-15 1L-20 15L-31 28L-19 33L-4 18L9 27L15 39H30L22 30L17 14L10 0L25 10L29 4L10 -14Z',z,z,2)+
   pathD('M-13 -12L8 3M-15 6Q-2 13 13 7M-26 26L-19 29M14 31H22','none','white',2)+face
 }
 let body=list(4,i=>put(-114+74*i,0,
   pathD('M0 -79Q18 -111 37 -79T74 -79','none',c,21)+
   pathD('M0 -79Q18 -111 37 -79T74 -79','none','white',2.5,'3 4')+
   list(7,j=>{let y=-79-16*Math.sin(j*pi*2/7);return put(j*10.57,y,pathD('M-5 -9L7 -18L3 -8Z',c,c,1)+dot(0,6,1.7,'white'))})));
 let head=pathD('M-109 -80L-100 -110L-125 -103L-119 -119L-151 -109L-179 -114L-168 -102L-191 -96L-187 -84L-163 -82L-186 -74L-181 -66L-156 -64L-148 -48L-142 -61L-123 -62Z',c,c)+
  pathD('M-181 -91Q-158 -96 -154 -77Q-142 -68 -123 -84M-135 -94L-117 -102M-172 -72L-161 -74','none','white',3)+dot(-151,-97,8,'white')+dot(-153,-96,5,c)+
  pathD('M-156 -66Q-178 -32 -189 -59M-168 -83Q-203 -74 -195 -103','none',c,3);
 return body+head+pathD('M178 -88Q183 -103 203 -102L194 -90L205 -90Q199 -77 177 -69Z',c,c)+
  list(5,i=>put(-124+74*i,0,seg(0,-77,0,-40,c,4)+put(25,0,childCut(c))))+
  list(4,i=>text(-65+74*i,-31,'恭贺新春'[i],20,c,900))+seg(-142,42,214,42,c,8)+
  (k<0?'':put(49+74*k,0,childCut('#e99413')))
}
function maskFace(f,l,h){
 const c=cinnabar;
 const rosette=dot(0,0,22,c)+list(8,j=>rotate(oval(0,-13,3.2,6,'none','white',1.7),j*45))+dot(0,0,5,'white');
 let half=pathD('M0 -125Q85 -126 76 -12L99 127L80 117L74 144Q42 128 0 138Z',c,c)+
  pathD('M0 -86Q54 -95 52 -44L40 8Q30 -8 0 -3L0 -22L11 -16L18 -19L0 -42Z','white','none')+
  pathD('M0 -88Q7 -48 37 -79L15 -48L48 -65Q41 -49 0 -42M5 -36Q27 -55 43 -40Q36 -20 15 -28Z',c,c)+
  oval(25,-36,10,4,h?gold:'white','none')+dot(21,-36,3,c)+
  pathD('M0 -13L10 -10L24 -14M0 3Q16 -2 31 10M0 21Q25 8 35 26M7 55Q59 22 58 87Q40 56 13 78M5 89Q35 65 55 101M0 115L66 125M70 20L86 108','none','white',3)+
  list(4,i=>put(63+i*3,14+24*i,rosette,.44))+
  list(4,i=>rotate(put(0,-116,rosette,i===0?1.22:.94),i*26));
 // 中央花只留半朵，随同右半边翻折。
 return '<defs><clipPath id="maskSide"><rect width="155" height="330" y="-165"/></clipPath></defs>'+
  scale('<g clip-path="url(#maskSide)">'+half+'</g>',-1)+scale('<g clip-path="url(#maskSide)">'+half+'</g>',Math.cos(pi*f))+
  g(seg(0,-164,0,-164+328*l,blue,4,'9 7'),l)
}
function wedding(k,f=0,h=0){
 const c=cinnabar;
 const scroll=z=>pathD('M0 -88C-8 -114 -69 -123 -63 -151Q-21 -172 0 -149Q21 -172 63 -151C69 -123 8 -114 0 -88Z',z,z,3)+
  pathD('M0 -103Q-9 -120 -39 -131C-69 -151 -19 -165 -15 -141Q-14 -129 -32 -139M0 -103Q9 -120 39 -131C69 -151 19 -165 15 -141Q14 -129 32 -139','none','white',5)+
  dot(0,-132,6,'white')+dot(0,-170,5,z);
 const xi=pathD('M36 -63V-40M5 -54H67M9 -40H63M9 -27H63V-11H9ZM20 -9L26 4M51 -9L46 4M0 6H75M8 21H62V46H8Z','none',h?'#ec8118':c,8);
 return dot(0,0,175,'white',c,7)+list(6,i=>rotate(scroll(c)+put(0,0,rotate(pathD('M0 -168Q-30 -129 0 -104Q30 -129 0 -168Z',c,c)+dot(0,-139,8,'white'),30)),60*i))+
 dot(0,0,89,'white',c,7)+scale(xi,-1)+scale(xi,Math.cos(f*pi))+(k<0?'':rotate(scroll('#ee9419'),60*k))
}
function real(i,k,hi){
 if(i===0)return pathD('M99 -8H14Q-86 -17 -83 67','none',navy,39)+pathD('M99 -8H14Q-86 -17 -83 67','none','#c5d9e7',32)+oval(92,-8,12,36,'#d4e0ef')+box(-16,-60,32,65,'#b9cfdf',navy,9)+put(0,-58,scale(rotate(box(-58,-14,116,28,'#86c9f4',navy,14)+dot(-47,0,20,'#57b0dc',navy),120*k),1,.62)+dot(0,0,12,'white',navy)+g(ring(0,0),hi));
 if(i===1)return box(-88,-87,104,156,'#c8c9ee',navy,7)+box(-62,-61,75,105,'#655265',navy,2)+list(5,j=>box(-61+14*j,-59,12,59,'#cc8b75',navy,3,1))+seg(-70,35,99,74,navy,25)+seg(-70,35,99,74,'#64657d',16)+seg(85,79,85,106)+put(-35+104*k,4+24*k,g(box(-37,-42,74,78,'#fff4ad',sun,12),hi)+box(-15,-29,30,33,'none',navy,12,6)+box(-29,-10,58,46,'#48b59a',navy,8)+seg(-23,9,23,9,'white',3));
 if(i===2)return pathD('M-110 80Q-65 60 -24 83T98 83','none','#89d6eb',19)+rotate(dot(0,0,84,'none','#805033',9)+dot(0,0,76,'none','#ba7d49',5)+list(16,j=>rotate(seg(0,0,0,-80,'#825637',4)+box(-9,-94,18,26,j===0&&hi?gold:'#cb955c','#805033',1,2),22.5*j)),125*k)+pathD('M-46 95L0 0L46 95','none',navy,8)+dot(0,0,11,sun,navy)+g(ring(0,0),hi);
 return box(-68,52,17,45,'#b38b64',navy,5)+box(51,52,17,45,'#b38b64',navy,5)+oval(0,53,96,26,'#cc9860')+box(-74,-18,148,74,'#dcb37c',navy,14)+oval(0,16,74,24,'#c29762')+box(-74,-27,148,41,'#eed09a',navy,10)+oval(0,-28,74,33,'#f4d49b')+put(0,-28,scale(rotate(seg(0,0,92,0,'#99642a',10)+dot(0,0,9,navy),-42+145*k),1,.42))+put(92*Math.cos(rad(-42+145*k)),-28+39*Math.sin(rad(-42+145*k)),box(-7,-55,14,59,'#f6b35c',navy,6)+g(ring(0,-32),hi))
}
function topDisk(n,t){
 const {p,on,d}=scene(n,t),u=n===47?p(2,8.1):n>47?1:0,v=n===48?p(.64,5.8):n>48?1:0,w=n===48?p(6.94,10.95):n>48?1:0;
 const dots=[[-40,0,'#ecbb11',u],[80,40,'#eb483d',v],[80,-120,'#207ce0',w]];
 let a=360*(n===45||n===46?p(.3,d-.6):u+v+w),grid=list(9,j=>{let x=40*(j-4),b=Math.sqrt(180**2-x*x);return seg(x,-b,x,b,'#d1deeb',2)+seg(-b,x,b,x,'#d1deeb',2)});
 let face=rotate(dot(0,0,180,'#fffef7',navy)+grid,a);
 dots.forEach(([x,y,c,f],i)=>{let r=Math.hypot(x,y),b=Math.atan2(x,-y)*180/pi;
 face+=arc(r,b,b+360*f,c,5,false)+rotate(g((n===47&&i===0||n===48&&(i===1&&t<6.92||i===2&&t>=6.92)?seg(0,0,x,y,c,3):'')+dot(x,y,10,c,navy,2),n===44?p(d*.4+.48*i):1),a)});
 return face+g(dot(0,0,13,'#ff9044',navy),n===44?p(d*.36):1)+g(ring(0,0,23),n===46||n===49?on(n===46?'棒':'中间'):0)
}
function frame(n,t,fb){
 let {p,on,during,d,B,at}=scene(n,t),a=fb==='answer',h=fb==='hint',s='',head=title(B);
 if(n<=12){
  let pair=n<=2||n>=10,x=pair?231:450,y=pair?230:220,wire=n===10?p('遮起来','下面'):n>10?1:0;
  let v=n===3?720*p(0,d-.2):n===5?90*(p(1.55,3.6)+p(4.17,5.72)):n===6||n===7?180:0;
  if(n===1){head=title(B);s+=g(seg(50,98,850,98,'#8daac5',3,'7 9'),p('第五页'))}
  if(n<=7||pair)s+=put(x,y,wind(v,wire,n===4?p('红点'):n===5||n===6?1:0,n===4?during('小钉子','蓝叶片'):n===5?on('小钉子'):n===6||n===7?on(n===6?'小钉子':'中心点'):0)+
   (n===5||n===6?arc(122,0,v,n===6&&during('叶尖','小钉子')?sun:red,5,false):'')+
   g(box(-143,-143,286,286,'none',sun,40,6),n===2?during('风车','直升机'):0)+
   g(list(4,i=>rotate(arc(139,18,37,sun,5,false)+arc(150,21,32,sun,4,false),90*i)),n===10?on('短弯线'):wire),pair?.98:1.14,1);
  if(pair||n>=8){
   const r=n===8?120*p('三片',d-.5):n===9?120+120*p('中心点',d-.6):0;
   s+=put(pair?650:450,y+17,heli(r,wire,n===9?on('连在一起'):0)+
    g(box(-200,-109,400,217,'none',sun,40,6),n===2?during('直升机','它们'):0)+
    g(scale(list(3,i=>rotate(arc(193,5,25,sun,7,false)+arc(206,9,20,sun,6,false),120*i)),1,.52),n===10?on('螺旋桨'):wire),pair?1:1.35,1)
  }
  if(n===2)head=g(head,on('它们'));
  if(n===4)head=terms([['小钉子　',on('小钉子'),blue,during('小钉子','蓝叶片')],['叶尖',on('尖尖'),red,on('红点')]]);
  if(n===6)head=g(head,on('没挪'));
  if(n===7||n===9){head=g(title(B,46,40,red),on(n===7?'风车':'直升机'));s+=g(arrow(225,370,428,n===7?233:253)+label(188,401,'中心点',36,blue,1,1),on('中心点'))}
  if(n===3)head=g(head,on('蓝的'));if(n===10)head=g(head,on('都在转'));
  if(n===11)head=terms([['像叶片、螺旋桨这样，',1,ink],['绕着某一点',on('绕着'),blue,during('绕着','转动')],['转动',on('转动'),blue,during('转动','旋转')],['的运动是',on('的运动'),ink],['旋转。',on('旋转'),red,on('旋转')]],65);
  if(n===12)s+=title('说一说',470,38,green)
 }else if(n<=16){
  if(n<15)s+=put(240,271,carousel(n===13?150*p('跟着',d-.3):150,n===13?during('木马','盘子正'):0)+g(ring(0,0,28),n===13?on('盘子正'):0),1.1);
  if(n>=14)s+=put(n===14?600:450,282,lift(n===14?p('电梯往','也算'):n===15?p('跟着','没绕'):p('整个','朝向'),n===15?on('两扇门'):0,n===16?1:0));
  if(n===13)head=g(head,on('绕着'));
  if(n===15)head=g(head,on('直直'));
  if(n===16)head=terms([['平移　',on('平移'),red,on('平移')],['沿一个方向移，',on('沿着')],['朝向不变',on('朝向')]])
 }else if(n===17){
  const tip=556,v=-23*p('另一头','这根杆');
  s=seg(75,440,818,440,'#bccedc',7)+box(138,305,105,133,'#508cbe',navy,14)+box(110,418,159,23,navy)+
  put(190,350,rotate(box(-20,-15,580,30,'white',navy,4)+list(9,i=>put(23+i*61,0,pathD('M-9 14L8 -14H37L20 14Z',paper,'none')))+g(ring(tip,0,22),h?1:0),v)+dot(0,0,13,'#ffd167',navy)+g(ring(0,0,23),h||a?1:0)+(a?arc(tip,90,90+v,red):''))
 }else if(n<=30){
  let hr=null,mark=[],l='',hot=0;
  if(n<=21){hr=n===19?3+p('另一头','所以'):n===20?4:n===21?1:3;l=arc(180,25,90);
   if(n===19){hot=on('另一头')?2:1;head=g(head,on('所以'))}
   if(n===20)l+=arc(193,90,90-30*p('圈',d-.8),blue);
   if(n===21)head=g(head,on('从一'))
  }
  if(n===22){
   hr=1+p(.22,.87)+p(.94,1.62)+p(2.73,3.62)+p(3.65,4.2)+p(4.25,4.95)+6*clamp((t-5.42)/2.34);
   mark=[Math.round(hr)];l=arc(179,30,30*hr);head=title(hr>=11.99?B:hr>=3?'1 → 2 → 3':hr>=2?'1 → 2':'1')
  }
  if(n===23){hr=12;l=arc(180,30,359.9);head=terms([['方向相同　',on('相同'),blue,on('顺')],['顺时针旋转',on('顺'),red,on('顺')]])}
  if(n===24||n===25){
   let j=n===25?3:p(2.5,4.65)+p(4.91,5.7)+p(5.9,7.12);
   mark=[12-Math.round(j)];l=arc(180,0,-30*j,blue)+dot(...point(180,-30*j),11,sun,navy);
   head=n===24?title(['12','12 → 11','12 → 11 → 10',B][Math.floor(j)]):terms([['方向相反　',on('反着'),blue,on('逆')],['逆时针旋转',on('逆'),red,on('逆')]])
  }
  if(n===26||n===27){
   let k=n===26?1:p('十二','顺时针');
   s=put(234,268,dial(null,n===27?[12,1]:[],arc(179,0,n===26?100:30*k)),.94)+put(660,268,dial(null,n===27&&on('从六')?[6]:[],n===26?arc(179,0,-100,blue):''),.94);
   if(n===26)head=g(label(450,41,'与时针旋转方向相同的是顺时针旋转，',36,red,1,during('相同','方向相反')),on('与时针'))+g(label(450,458,'方向相反的是逆时针旋转。',36,blue,1,on('相反')),on('方向相反'));
   else head=g(head,on('从六'))
  }
  if(n===28)mark=[6];
  if(n===29){mark=on('七')?[6,7]:[6];l=arc(180,180,180+30*p(1.89,4.2))+arc(180,0,30*p('要跟','光看'));head=terms([['6 → '],['7　',on('七'),red,on('七')],['顺时针',on('顺时针'),blue,on('顺时针')]])}
  if(n===30){
   let j=6-p(1.85,2.85)-p(3.1,4.06);mark=h?[6]:[Math.round(j)];head=title(t<2.77?'6':t<3.91?'6 → 5':B);
   l=arc(181,180,30*j,blue)+(a?arc(181,180,240,red):'')+
   put(...point(181,30*j),rotate(seg(-6,-16,-15,-23)+seg(6,-16,15,-23)+dot(0,-10,10,navy)+oval(0,5,13,16,'#ff9849')+seg(0,-9,0,20)+dot(6,4,3,ink)+dot(-6,4,3,ink),30*j-90))
  }
  if(!s)s=put(450,278,dial(hr,mark,l,hot),1.045)
 }else if(n<=36){
  const focus=n===31?-1:n===32?0:n<=34?1:2;
  const zoom=i=>i===focus?1+.14*p(0,.6):1;
  head=title('生活中的数学');
  const mark=n===32&&on('描下')?p('往旁边','找到'):-1;
  const foldFace=n===33?p('沿','完全')-p('这样','轴对称'):0;
  const motifTurn=n===35&&on('一朵')?p('绕着','下一朵'):-1;
  const foldJoy=n===36?p('沿着','两边')-p('重合',d+.3):0;
  s=put(160,278,dragon(mark),.65*zoom(0))+
    put(463,255,maskFace(foldFace,n===34?p('直线','从上'):0,n===33&&during('完全','这样')),.86*zoom(1))+
    put(741,255,wedding(motifTurn,foldJoy,n===36&&on('双喜')),.70*zoom(2));
  if(focus>=0)s+=g(text([170,463,741][focus],449,n===32?'平移':n===35?'旋转':'轴对称',39,blue),on(({32:'平移',33:'轴对称',34:0,35:'转一转',36:'重合'})[n]))
 }else if(n===37){
  let f=p('再看');head=terms([['绕着某一点转动　',on('先找')],['相同：顺时针　',on('顺时针'),red,during('顺时针','相反')],['相反：逆时针',on('逆时针'),blue,on('逆时针')]],48,34);
  s=put(450,225,wind(0,0,0,1),1,1-f)+put(244,275,dial(null,[],arc(178,0,135*p('相同','相反'))),1,f)+put(653,275,dial(null,[],arc(178,0,-135*p('相反',d))),1,f)
 }else if(n===38){
  head='';s=t>=d?title(B,250,76):title('第 6 页　做一做',156,54)+label(333,304,'第 1 题',48,blue,1,0)+label(568,304,'第 2 题',48,blue,1,on('第二题'))
 }else if(n<=43){
  head=title('哪一部分在动？');
  s=list(4,i=>{
   let m=40+i,hot=m===n,show=n>m||hot&&t>=D[n].times[D[n].s.lastIndexOf(i===1?'平移':'旋转')];
   return put(120+220*i,250,g(box(-104,-136,208,272,'#fff9da',sun,22),hot?1:0)+put(0,0,real(i,n>m?1:hot?p(d*.23,d*.78):0,hot),.91)+
   (n>=m?text(0,176,D[m].board.split('　')[0],31,navy):'')+(show?label(0,218,i===1?'平移':'旋转',33,red,1,hot?1:0):''))
  })
 }else{
  if(n===44){let v=p('短棒','穿过去');head=g(head,on('短棒'));
   s=put(450,281,scale(topDisk(n,t),1,1-.52*v)+g(seg(0,13,0,90,green,10)+seg(0,-4,0,-175,green,12),v))}
  else{s=put(450,282,topDisk(n,t),1.06);
   if(n===46)head=terms([['正中间　'],['一个点',on('还在原处'),red,1]]);
   if(n===47)head=terms([['黄点　'],['小圆',on('小圆'),red,1]]);
   if(n===48)head=terms([['红点　',1,red],['较大的圆　',on('大一些'),red],['蓝点　',on('蓝点')],['最大的圆',on('最大'),blue,1]]);
   if(n===49)head=g(head,on('三个圆'))
  }
 }
 return svg(head+s,n)
}
