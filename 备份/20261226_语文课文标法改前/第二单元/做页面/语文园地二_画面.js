const fieldImage='data:image/jpeg;base64,@田字格';
const flesh='#ffdcbb',brown='#765042',navy='#445b74',mint='#8dbbae',peach='#dc8463';
function kidHead(x,y,s=1,style=0,angle=0){
 return put((style===1?e(27,12,11,22,brown):'')+e(0,0,32,34,flesh,brown,2)+e(-29,7,7,8,flesh)+p('M-29 6Q-46 -31 -8 -38Q25 -43 34 -12L23 -15L22 -9L13 -18Q2 -11 -18 -9L-23 6Z','#483632')+[-8,17].map(a=>e(a,2,3,4,ink)+e(a,13,7,4,'#f3ac97')).join('')+line(style===3?'M-4 20Q4 12 13 20M-14 -6l11 -6M11 -12l10 6':'M-4 15Q4 25 14 15',brown,2.5),x,y,s,angle)
}
function student(i){
 let x=i===2?868:119,y=310,c=['#d78a9a','#eca860','#88b7d0'][i-1];
 return put(box(-43,19,86,84,c,'none',19)+line('M28 46L63 53L74 19',c,17)+e(75,14,9,13,flesh)+kidHead(0,-9,1.25,i===2?1:0,-7),x,y,1.12,0)
}
function pull(v){
 return put(e(0,3,188,27,'#dfbf93')+put(line('M0 0Q12 -67 -17 -146','#57934d',7)+p('M3 -63Q10 -155 83 -164Q26 -112 3 -63M2 -60Q-43 -143 -108 -117Q-38 -98 2 -60','#719d43')+rep(5,i=>line('M1 -7q'+(i*10-20)+' 19 '+(i*14-28)+' 27','#aa804f',3)),0,-v*52)+
 put(p('M-46 245L-42 166Q-68 136 -63 104L-39 32Q-29 7 2 10L36 15Q59 19 52 37L23 38L-1 38L28 48Q67 72 51 104L36 164L48 245Z',flesh,brown,3)+rep(3,i=>put(box(-4,45+i*23,61-i*6,25,flesh,brown,12,2),2,0))+p('M-52 117Q-51 79 -25 68L-14 32Q-3 14 13 26Q20 32 12 55L7 87L-11 113',flesh,brown,3)+p('M-55 175H47L58 263H-65Z',mint,green,3),0,-30-v*52),272,381)
}
function stump(){
 return wash(0,48,172,64)+p('M-69 73Q-49 57 -48 -52H31L33 -21L65 -41L44 -9L58 75L16 62L6 80L-26 63Z','#b08255',brown,3)+e(-8,-52,41,13,'#f5d3a1',brown,3)+e(-5,-53,25,7,'none','#b28853',2)+line('M-24 -21L-28 44M14 -20L20 34',brown,3)
}
function rabbit(){
 return e(0,0,43,24,'#fff',brown,2)+e(37,-16,22,21,'#fff',brown,2)+e(-40,-14,10,10,'#fff',brown,2)+[-1,1].map(k=>put(e(0,-18,7,21,'white',brown,2)+e(0,-18,3,17,'#f4bbbe'),30+k*7,-32,1,k*21)).join('')+line('M44 -18l8 3',brown,3)
}
function riddle(back=false){
 return panel(-105,-140,210,280,back?'#86b5ad':'#fff8de')+(back?rep(6,i=>put(box(-49,-49,98,98,'none','#d1e8dc',7),0,0,1,i*15)):tx('？',0,-20,106,brown)+tx('✓',0,82,66,green))
}
function squares(w,x,y,hot=[],z=75){
 return [...w].map((ch,i)=>box(x+z*i,y,z,z,hot.includes(i)?'#fff0bd':'#fffcf5','#cec7a6',2)+tx(ch,x+z*(i+.5),y+z*.48,z*.71,hot.includes(i)?red:ink)).join('')
}
function wordTask(a='',b='',c='',d=''){
 return center(B(12),90,42,green)+[B(13),B(17)].map((s,i)=>[...s.split('　'),...[a,b,c,d].slice(i*2,i*2+2)].map((v,j)=>v?tx(v,155+j*231,246+i*145,46,j>1?red:ink):line('M'+(68+j*231)+' '+(268+i*145)+'h178',navy,3)).join('')).join('')
}
function spring(){
 return e(0,36,137,43,'#98d5da')+[-84,-45,56,92].map((x,i)=>e(x,17,34,18+i%2*10,'#9bada1')).join('')+line('M-28 35Q-23 -120 73 -31M0 33Q4 -86 -63 -31M2 12Q41 -54 84 -3','#5eb4cd',9)+e(0,40,76,19,'none','#effeff',4)
}
function childY(i=0){
 let c=[mint,peach,'#84a9d6','#e6b655'][i%4];
 return line('M-6 27l-8 40h10M8 25l14 36h9',navy,10)+box(-23,-21,46,62,c,'none',12)+line(i===3?'M-16 -4L-49 -29M17 -7L47 -35':'M-12 -5L-30 9M11 -6L31 13',c,10)+kidHead(0,-42,.74)
}
function sea(){
 return panel(-141,-75,282,147,'#d8f3ff','#d9f1fb')+e(57,-32,27,27,'#ffd887')+box(-138,-3,276,69,'#76bed1','none',5)+rep(3,i=>line('M-110 '+(8+i*19)+'q24 15 48 0t48 0t48 0t48 0','#eaf9fa',4))
}
function lessonWords(n,t){
 let {on,idx,show,focus,b}=cues(n,t);
 if(n===12)return center('词句段运用',94,58,green)+show('说说',put(wordTask(),40,119,.92));
 if(n===13||n===17)return b[0].split('　').map((v,k)=>squares(v,292,92+220*k,n===13?[idx-D[n].s.indexOf(v)]:[],103)).join('');
 if(n===14||n===18){
  let first=n===14,hot=first?(on('头两个')?[0,1]:[]):(on('第三')?[0,2]:on('第一')?[0]:[]);
  return B(first?13:17).split('　').map((v,k)=>squares(v,153,80+197*k,hot,96)).join('')+(first?show('泉水',put(spring(),753,116))+show('故事',put(childY(2)+put(blankPages(),44,19,.45),748,325))+show('后两个',center(b[1],491,43,green)):show('忧愁',put(childY(3)+e(70,24,34,34,'#ffc365',brown,2)+line('M43 5Q86 8 91 45',brown,3),720,128))+show('大海',put(sea(),739,329))+show('第三',center(b[0],494,52,green)))
 }
 if(n===15)return rep(4,i=>put(childY(i%3),92+i*88,271,.94))+b.map((w,i)=>squares(w,526,42+i*172,[],93)).join('');
 if(n===16)return on('照这样')?wordTask('井井有条',on('恋恋')?'恋恋不舍':''):squares('源源不断',298,96,[0,1],100)+squares('井井有条',298,302,on('两个字')?[0,1]:[],100);
 if(n===21)return on('暂停')?wordTask():wordTask('','','无声无息',on('无影')?'无影无踪':'')+tx('✓ ②',617,479,43,green)
}
function blankPages(){return p('M0 0Q-45 -17 -96 -2V98Q-54 81 0 97Q43 77 96 98V-2Q43 -17 0 0Z','#fffdf0',brown,4)+line('M0 0V97',brown,3)}
function deer(){
 return [-1,1].map(k=>g(line('M30 -34Q103 -100 63 -142M77 -104l35 -24M53 -71L46 -115','#905932',12)+p('M36 -41Q63 -96 110 -58Q100 -7 36 -41','#d69a64',brown,3),'scale('+k+' 1)')).join('')+e(0,5,69,86,'#da965a',brown,3)+e(0,43,48,43,'#ffe5bc')+e(0,30,13,9,brown)+line('M-51 -12l32 15M19 3l32 -15',brown,7)+[-1,1].map(k=>e(k*32,14,6,9,ink)).join('')+p('M-17 65Q-3 46 11 60L24 57Q10 78 -17 65','#cc6a53',brown,2)
}
function snail(){
 return e(0,58,126,24,'#dcad6e',brown,3)+e(-25,-4,75,72,'#cf8865',brown,3)+line('M-40 47C-112 -6 -20 -95 13 -17S-62 23 -33 -10',brown,6)+e(79,17,38,60,'#ffdb99',brown,3)+[-1,1].map(k=>line('M'+(78+14*k)+' -25l'+k*12+' -41',brown,4)+e(78+26*k,-66,8,8,ink)).join('')+line('M73 19q14 -15 23 0',brown,4)+e(64,3,5,10,'#75bcd7')
}
function dotted(num,hot='',read=-1,dots=true){
 let str=B(num),key=num===23?'噘起了嘴，皱起了眉头':'几乎带着哭腔说',ix=str.indexOf(key),z=num===23?35:34;
 // 按标点分开语句，保留原书的加点位置。
 let parts=num===23?[str.slice(0,str.indexOf('“')),str.slice(str.indexOf('“'))]:[str],pos=0;
 return panel(25,24,950,parts.length*63+42,num===23?'#f4f7d9':'#ecf7fa')+parts.map((s,i)=>[...s].map((c,j)=>{
  let k=pos++,x=500+(j-(s.length-1)/2)*z,y=77+i*63,isDot=k>=ix&&k<ix+key.length&&c!=='，';
  return (read===k?box(x-17,y-20,35,42,'#ffe293','none',3):'')+tx(c,x,y,z,hot&&k>=str.indexOf(hot)&&k<str.indexOf(hot)+hot.length?red:ink)+(dots&&isDot?e(x,y+25,3,3,ink):'')
 }).join('')).join('')
}
const fillSentence=(id,y,hot='',fill='')=>{
 let [l,r]=B(id).split('____________'),z=36,w=203,x=500-((l.length+r.length)*z+w)/2;
 return words(l,x,y,l.length*z+1,z,hot,'start')+line('M'+(x+l.length*z)+' '+(y+23)+'h'+w,navy,2)+tx(fill,x+l.length*z+w/2,y,z,red)+words(r,x+l.length*z+w,y,r.length*z+1,z,hot,'start')
}
function sentence(n,t){
 let {idx,b,on,show,f,focus}=cues(n,t);
 if(n===22)return center(B(22),47,38,green)+put(dotted(23),81,85,.84)+fillSentence(26,278)+put(dotted(29),81,308,.84)+fillSentence(31,491);
 if(n===23)return dotted(23,'',idx)+put(deer(),488,401)+focus([['嘴',pointer(526,465)],['眉头',pointer(555,393)]]);
 if(n===24||n===25)return n===25&&on('第一条')?fillSentence(26,184)+center(b[0],376,50,green):put(deer(),266,292,1.3)+words(B(24).split('\n')[0],423,203,539,46,n===25?focus([['嘴','噘起了嘴'],['眉头','皱起了眉头']]):'')+show(n===24?'满意':'不满意',center(n===24?b[1]:B(25),358,47,green,700,527));
 if(n===26)return fillSentence(26,254,on('你真')?'你真是急死我了！':'');
 if(n===27){
  let v=Math.sin(f('跺脚',.75)*Math.PI);
  return fillSentence(26,101,'',on('急得')?'急得直跺脚':'')+show('你真',pointer(415,147,90))+line('M236 473H740','#a69375',6)+[0,1].map(i=>put(box(-36,-136,72,116,navy,'none',9)+p('M-39 -21H38Q111 -15 105 19H-39Z','#ce7151',brown,4)+line('M-32 11H99','white',7),376+i*204,443-i*v*91)).join('')+show('听到',line('M541 484l-22 23M678 484l27 24M618 488v29',red,5))
 }
 if(n===28||n===29)return dotted(29,n===28?'':focus([['可是','“可是，后天就要举行婚礼了呀！”'],['几乎','几乎带着哭腔说']]),n===29?idx:-1,n===29)+put(snail(),474,345,1.49);
 if(n===30)return put(dotted(23),33,4,.935)+put(dotted(29,focus([['蜗牛','蜗牛'],['几乎','几乎带着哭腔说']])),33,178,.935)+show('后面',center(b[0],367,43,green))+show('几乎',center(b[1],466,43,green));
 if(n===31||n===32)return fillSentence(31,257,n===31&&on('终于')?'终于':'',n===32&&on('兴奋')?'兴奋地喊道':'')+(n===32?show('喊道',pointer(929,310,90)):'');
 return fillSentence(26,167)+fillSentence(31,367)
}
// 两则通知逐字跟读。用题中的两格缩进和原标点，行间不补字。
function notice(n,t=0){
 const {on,idx}=cues(n,t),lines=B(n===47?47:37).split('\n'),a=lines[2].slice(0,19),parts=[lines[0],lines[1],a,lines[2].slice(19),lines[3],lines[4]];
 let pos=0,read=n===37||n===47;
 let page=box(23,20,954,520,'#f6e6bd','#aa966f',7,3)+box(50,43,900,474,'#fffef9','#bdb4a1',6,2);
 if(n===41)page+=on('下一行')?line('M88 125v240',green,4):dash('M500 46V136');
 if(n===42&&on('空两格'))page+=rep(2,i=>box(89+i*43,208,43,50,'#f4f5df','#ddc791',2));
 page+=parts.map((s,i)=>{
  let z=[52,43,43,43,38,38][i],x=i===0?448:i>=4?895-z*s.length:90,y=[90,162,232,303,395,464][i];
  let text=[...s].map((ch,j)=>{
   let X=x+(j+.5)*z,hot=false;
   if(n===43)hot=i===2&&(j>=2&&j<=9||on('操场')&&j>=13&&j<=14||on('集合')&&j>=15&&j<=17||on('观看')&&j===18)||i===3&&on('观看');
   if(n===41)hot=i===0&&on('正中间')||i===1&&on('最左边')&&(j<4||on('冒号'));
   return (read&&pos++===idx?box(X-z/2,y-z*.55,z,z*1.1,'#ffe183','none',6):'')+tx(ch,X,y,z,hot?red:ink)
  }).join('');
  if(i!==2)pos++;return text
 }).join('');
 if(n===40)page+=on('右下角')?pointer(711,465,180):ring(348,232,184,37);
 if(n===44)page+=(on('谁发')?box(654,362,254,65,'none',red,4,3):'')+(on('下面')?box(729,432,179,65,'none',red,4,3):'');
 return page
}
function noticeLesson(n,t){
 const {b,on,show,rows,paper,idx}=cues(n,t);
 if(n===34)return panel(65,32,870,490)+tx(30,852,467,50,red)+(on('通知')?center(b[0],127,67):pointer(800,464,180));
 if(n===35)return paper(B(n),[['格式','格式']])[0]+put(notice(37),20,188,.54)+show('选择',B(45).split('\n').map((s,i)=>words(s,595,260+i*145,367,33,'','start')).join(''));
 if(n===36)return center(B(34),63,52)+panel(231,138,538,270)+rep(28,i=>box(253+i%7*71,155+Math.floor(i/7)*60,69,58,'white','#bdcccd',3))+show('哪一天',center(b[0],488,47,green));
 if(n===37||n===47)return notice(n,t);
 if(n>=40&&n<=44){
  let spec={40:[0,'四月七日'],41:['正中间',[['最左边','称呼顶格'],['冒号','，后面加冒号']]],42:['空两格',[['什么时候','什么时候？'],['到哪儿','到哪儿？'],['做什么','做什么？']]],43:[0,'操场','集合'],44:['谁发','日期']}[n];
  return put(notice(n,t),139,6,.72)+rows(spec,45,405,910,140,n===43?30:39,'block')+(n===40?tx('✓ ①',76,159,41,green):'')
 }
 if(n===45)return b.map((s,i)=>words(s,62,173+196*i,875,49,on(i?'全班同学':'各班班长')?i?'全班同学':'各班班长':'','start',idx-D[n].s.indexOf(s.slice(2))+2)).join('');
 if(n===46)return panel(47,34,905,214,'#fffefa')+center(B(45).split('\n')[0],303,37,green)+rows([[['总务处','谁发　总务处'],['五月六日','　5月6日']],'各班班长',[['五月八日','何时何地　5月8日中午12点'],['一楼大厅','　一楼大厅']]],91,332,814,213,40,'left');
 return panel(97,24,806,421)+line('M437 106H563M147 177H287M223 253H830M662 341H839M688 402H839',navy,3)+tx('：',313,157,42)+show('什么时候',center(b[5],495,44,green))
}
function gridImage(x,y,w,h,v){
 return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+v+'" style="overflow:hidden"><image href="'+fieldImage+'" width="316" height="316"/></svg>'
}
function writing(n,t){
 let {on,b,show,focus,idx}=cues(n,t);
 if(n===49||n===54){
  let a=center(n===49?'书写提示':b[0],46,46,green);
  for(let j=0;j<8;j++){
   let ch='耕静植凑驯猎最谢'[j],x=265+(j%2)*238,y=91+Math.floor(j/2)*113;
   a+=box(x,y,110,110,'#fff','#76a4b0',0)+dash('M'+(x+55)+' '+y+'v110M'+x+' '+(y+55)+'h110','#dfd8cf',1.5)+gridImage(x+110,y,110,110,'79 0 79 79');
   if(n===54||on(ch))a+=gridImage(x,y,110,110,[(j%2)*158,Math.floor(j/2)*79,79,79].join(' '))+(n===49&&idx===D[n].s.indexOf(ch)?box(x+2,y+2,106,106,'none',red,4,4):'')
  }return a
 }
 if(n===50)return gridImage(53,107,348,348,'0 0 316 316')+panel(445,93,514,366,'#fff8dd')+words(B(50),471,168,464,38,focus([['长短','长短'],['间距','间距']]),'start',idx);
 let ch=n===53;
 let img=gridImage(302,25,396,396,ch?'0 158 79 79':'0 79 79 79');
 if(n===51)return img+center(b[0],487,49,green);
 if(n===52)return img+show('底下',line('M462 323L623 316',red,6))+show('短横',rep(3,i=>show(['短横','之间','差不多'][i],box(525,211+34*i,26,24,'#f9ce62','none',3))))+show('一横长',center(b[0].slice(0,3)+(on('短横')?b[0].slice(3):''),488,47,green));
 return img+show('中间',line('M536 166L535 292',red,6))+show('长',line('M605 124L610 349',red,6)+dash('M516 292H573M585 349H652',green,3))+center(on('长')?b[0]:'驯',488,48,green)
}
const namesY=[56,60,64].flatMap(i=>B(i).split('　'));
function idiomGrid(n,t){
 let {on,idx}=cues(n,t),row=[56,60,64].indexOf(n);
 return center('日积月累',46,46,green)+namesY.map((w,j)=>{
  let x=54+315*(j%3),y=172+141*Math.floor(j/3),start=D[n].s.indexOf(w),active=row===Math.floor(j/3)&&idx>=start&&idx<=start+4;
  return box(x-9,y-78,269,128,active?'#fff0bc':'#fffaf0','#eddfc6',16)+[...w].map((c,k)=>{
   let py={杞:'qǐ',邯:'hán',郸:'dān',竽:'yú'}[c],hi=n===55&&py&&on(c),X=x+35+60*k;
   return tx(c,X,y,54,active||hi?red:ink)+(py?tx(py,X,y-51,30,hi||active?red:green):'')
  }).join('')
 }).join('')
}
// 九幅图在讲解与回想时使用同一套坐标。每幅的范围为 400 × 210。
function musician(fake=false){
 return box(-38,5,76,77,fake?'#d79a56':'#709fa4','none',21)+kidHead(-6,-25,.85,0,-3)+put(pipes(),47,33,.58)+line('M-23 29L33 44M23 25L57 40',flesh,10)+(fake?line('M-13 -31l8 5M1 -26l9 -6',brown,3):line('M-4 -12l13 2','#bd6c4a',4)+tx('♪',72,-45,35,green))
}
function pipes(){
 return rep(9,i=>box(-32+i*8,-88+Math.abs(i-3)*9,8,112-Math.abs(i-3)*9,'#edc279','#966538',2,1.8)+box(-31+i*8,-72+Math.abs(i-3)*9,6,4,brown,'none',1))+line('M-12 18L-61 -9H-80','#91603b',9)+e(0,20,44,23,'#ae623c',brown,3)+line('M-31 17h62','#ffce79',4)
}
function vignette(j,on=()=>true,f=()=>1){
 let scene=wash(0,17,182,76);
 if(j===0)return scene+line('M-160 -81H-45M-105 -80V-55',brown,6)+e(-105,3,10,11,brown)+p('M-141 0Q-129 -13 -131 -35Q-103 -83 -79 -37Q-80 -17 -71 0Z','#f1bb58',brown,3)+line('M-143 -10H-71',brown,3)+put(childY(0),-9,14,1.12)+line('M-34 35Q-72 -1 -37 -34M13 33Q57 -5 21 -34',flesh,14)+e(-36,-32,9,12,flesh,brown,2)+e(20,-32,9,12,flesh,brown,2)+(on('别人')?put(childY(1),140,0,.83)+line('M88 -48q-16 17 0 31M100 -41q-10 9 0 18',green,4):'');
 if(j===1)return scene+e(-94,-65,86,22,'#c1ddeb')+e(-62,-74,41,23,'#c1ddeb')+e(103,-62,63,27,'#bad6e9')+line('M-26 -75L-13 -60L-22 -49L-5 -33','#9e7862',4)+put(box(-30,0,60,66,peach,'none',17)+kidHead(0,-17,.94,3,-41)+line('M-15 24L-38 18L-30 -10M22 30L52 23L33 -23',flesh,12),-25,27)+p('M25 -19q22 28 0 25q-15 -3 0 -25','#68bacc');
 if(j===2)return scene+put(childY(2),-12,8,1.06)+rep(7,i=>put(e(0,0,7,15,'#926c4d')+e(0,19,6,5,'#926c4d'),i<4?61+i*32:-65-(i-4)*41,i%2?40:70,.82,i<4?75:i*130));
 if(j===3)return scene+put(p('M0 -85L69 -53Q70 52 0 90Q-72 50 -69 -53Z','#ba7453',brown,4)+p('M0 -65L50 -39Q46 39 0 63Q-52 37 -50 -39Z','#e3ac5b',brown,3)+e(0,-7,20,20,'#d4dada',brown,3),-48,0)+(on('矛')?line('M161 -74L44 -9',brown,10)+p('M-20 21L40 -27L60 2Z','#96b2bd','#425265',3)+p('M65 -30l-1 33l33 10l-20 -19Z',red):'');
 if(j===4){
  let dx=f('船走',2.25)*179;
  return box(-186,-3,372,100,'#8bcbd4','none',8)+rep(4,i=>line('M-169 '+(12+i*21)+'q17 8 37 0t37 0t37 0t37 0t37 0t37 0t37 0t37 0','#d4efee',2.5))+put(p('M-80 -29Q0 -13 81 -29L58 8H-57Z','#c08c55',brown,3)+line('M-1 -24V-87',brown,4)+p('M4 -84L54 -36H4Z','#ffecb6',brown,2)+(on('刻')?line('M-33 -17l12 21M-20 -17L-33 4',red,4):''),-85+dx,0)+put(p('M-5 -16V26L0 39L5 26V-16Z','#eef6fd',navy,2)+line('M-12 -17H12M0 -17V-33',brown,6),-112,-10+f('掉进',1.25)*66,.96,31)
 }
 if(j===5)return on('乐队')?scene+rep(3,i=>put(musician(i===1),-127+122*i,1,.9))+(on('装得')?pointer(-3,-62,-90):''):scene+put(pipes(),0,20,1.22);
 if(j===6)return e(0,0,178,100,'#a39077')+rep(5,i=>e(0,-14,154-i*19,78-i*8,'none','#75614b',3))+e(0,-26,80,48,'#aedce8','#66523c',5)+e(-24,-34,34,8,'white')+e(77,61,52,31,'#6ea54c',green,3)+[54,97].map(x=>e(x,36,18,18,'#a0ce62',green,3)+e(x-4,32,10,10,'white')+e(x-7,29,6,6,ink)).join('')+line('M57 65Q74 79 96 64',green,4)+(on('井口')?ring(0,-26,83,51):'');
 if(j===7){
  let bow=line('M-99 0Q-48 -66 0 -29Q47 -65 99 0',brown,8)+line('M-99 0H99',brown,2);
  return scene+line('M-157 81H153','#a77d56',7)+p('M-101 18Q-91 86 1 81Q87 83 101 18Z','#94bcd4',navy,3)+e(0,17,101,27,'#e0f1e6',navy,3)+put(bow,0,30,.64)+(on('弓的影子')?put(bow,0,-42,1.08):'')
 }
 return scene+line('M-144 30C-92 -76 46 104 105 -15Q131 -66 69 -62','#427c52',30)+line('M-144 30C-92 -76 46 104 105 -15Q131 -66 69 -62','#9bc46b',22)+e(68,-60,28,19,'#89bd56',green,3)+e(57,-67,4,4,ink)+line('M40 -59L17 -61L7 -68M17 -61L6 -55',red,2.7)+(on('添上脚')?rep(4,i=>line('M'+(-104+i*56)+' '+[6,15,29,23][i]+'l-7 40h-18',green,8)):'')
}
function story(n,t){
 let {b,on,show,f,rows}=cues(n,t),j=[57,58,59,61,62,63,65,66,67].indexOf(n);
 if(n===68)return center(b[0],42,43,green)+rep(9,k=>{let x=174+326*(k%3),y=152+154*Math.floor(k/3);return panel(x-152,y-73,304,146,k%2?'#f3faf6':'#fffaf1')+put(vignette(k),x,y,.645)});
 if(n===69)return on('挑一个')?center(b[4],274,48,green):rows(['梳理','词句段','书写提示','日积月累'],40,23,920,511,43,'left');
 let picture=vignette(j,on,f);
 if(n===61)return put(picture,500,150,1.25)+rows(['盾','又夸','对不上'],45,288,910,252,46,'center');
 let [name,meaning]=b[0].split(' → '),key=['自己骗自己','用不着','别光顾着','','情况变了','不会吹','见识少','自己吓自己','多做了'][j];
 let a=put(picture,500,218,1.81);
 if(n===57)a+=on('别人')?pointer(690,126,180):pointer(374,146,180);
 if(n===58)a+=pointer(545,254);
 if(n===59)a+=on('忘了')?pointer(245,243,-90):pointer(729,236,-90);
 if(n===62)a+=on('记号')&&!on('船走')?pointer(299,160,-90):!on('刻')?pointer(221,326,180):'';
 return a+rows([[[0,name,green],[key,' → '+meaning,ink]]],34,428,932,110,48,'center')
}
function frame(n,t){
 let {on,show,b,idx,rows,paper,focus,f}=cues(n,t);
 if(questions[n])return center(b[0],268);
 if(n===1)return pageTitle([b[0],on('梳理')?b[1]:''],29,on('翻到'),on('梳理')?2:on('语文园地')?1:0);
 if(n===2)return words(B(2),90,191,820,52,focus([['认识','？'],['读懂','？#2']]),'start',idx);
 if(n===3||n===6)return student(n===3?1:2)+panel(n===3?227:43,150,718,225)+center(b[0],258,49,green,n===3?586:403,673);
 if(n===4||n===7||n===9){
  let i=n===4?1:n===7?2:3,start=i===3?D[n].s.indexOf('读寓言'):0,links=i===1?['《乌鸦喝水》','《狐假虎威》','《揠苗助长》','一读就记住了']:i===2?['蕴含','自己的努力','侥幸心理']:['生活中'],x=i===2?36:218;
  return student(i)+panel(x,91,746,369,i===2?'#fff5da':'#f3f6e2')+words(b[0],x+24,177,698,41,focus(links.map(k=>[k,k])),'start',idx-start)
 }
 if(n===5)return pull(f('往上',1.1))+tx('揠',596,157,95,on('拔')?red:ink)+show('拔',tx('→ 拔',789,157,76,green))+show('记住',words(b[1],517,303,439,44,'','start'));
 if(n===8)return paper(B(7),[[0,'蕴含']])[0]+arrowLine('M289 128L277 209',277,209,90)+put(stump(),301,298)+show('兔子',put(rabbit(),189,339))+show('农具',line('M416 205L366 356',brown,10)+p('M392 343L333 342L342 374L384 375Z',navy))+focus([['兔子',pointer(106,331,180)],['农具',pointer(438,249)]])+rows([[['偶然','偶然捡到'],['盼着',' → 盼着总能捡到']],'侥幸心理'],60,399,880,145,42,'center');
 if(n===10)return put(riddle(),287,204)+show('下回',put(riddle(true),707,204))+show('像不像',center(b[0],458,52,green));
 if(n===11)return on('现在换你')?paper(B(2))[0]+rows(['选一则','道理','想到的事'],244,167,597,364,49):put(riddle(),250,247)+put(stump(),708,265,1.38)+show('碰巧',tx('＝',477,239,85,red));
 if(n<=21)return lessonWords(n,t);
 if(n<=33)return sentence(n,t);
 if(n<=48)return noticeLesson(n,t);
 if(n<=54)return writing(n,t);
 if([55,56,60,64].includes(n))return idiomGrid(n,t);
 return story(n,t)
}
