/*同课昆虫*/
const colorsY=tint+grad('waterY','99d2b1 4baf92 248979')+grad('soft','c5dfec f7f7ec fbf0d6')+grad('pink','fff2ef f4b0bb d97689',true);
function problem(n){
 const [title,...rest]=D[n].b.split('\n');
 return {title,options:n===26?rest[0].split('　'):rest}
}
function swallow(){
 return p('M-43 -6L-137 -40L-76 0L-132 42L-36 13Q14 35 66 3Q86 0 98 -10L120 -13L95 -19Q81 -40 57 -22Q31 -25 -43 -6Z','#253347')+p('M-48 9Q7 -3 68 -7Q24 29 -48 9','#fdf8ee')+p('M42 -17Q-11 -98 -97 -101Q-33 -53 -32 -1M39 2Q23 88 -66 102Q-10 65 -28 -1','#27364b')+e(80,-19,3,3,'#fff')+p('M59 -10L90 -9L64 1Z','#bf694d')+legs('M17 -16Q-21 -67 -68 -86M22 12Q13 65 -37 86',2,'#68798c')
}
function ripple(q=1){
 return e(0,0,184,45,'#d9f4f4')+rep(3,i=>e(0,0,Math.max(2,q*151-i*36),Math.max(1,q*34-i*9),'none','#579baf',2.5))
}
const bud=legs('M0 100Q-18 55 0 30',8,'#588856')+p('M-2 48Q-92 3 3 -115Q78 1 -2 48Z',pigment('pink'),'#c57986',2)+p('M-2 48Q-59 21 -45 -43Q3 -35 33 -71Q64 10 -2 48Z',pigment('pink'),'#c57986',2)+p('M-2 48Q-52 26 -53 3Q-18 7 2 41Q16 1 51 -6Q41 24 -2 48Z',pigment('blade'));
function rabbit(){
 const ear=put(e(0,0,18,62,'#fffaf1','#916e5b',2)+e(0,1,10,50,'#f8c0bc'),-64,-58,1,-11);
 return wash(0,99,163,22)+e(120,44,22,22,'#fff','#997465',2)+e(26,42,86,57,'#fffaf2','#977461',2)+put(ear,45,-8,.92,13)+ear+e(-69,12,56,45,'#fffdf8','#916e5b',2)+e(-86,4,6,7,dark)+e(-87,1,2,2,'white')+e(-123,20,5,4,'#b57872')+e(-40,91,34,11,'#fff','#997465',2)+e(53,90,41,14,'#fff','#997465',2)+legs('M57 81Q5 49 52 35',2,'#bea38b')
}
const flag=legs('M-72 56V-68',4)+p('M-70 -65C0 -83 15 -35 94 -60L92 0C13 23 6 -18 -70 1Z','#e85e48')+p('M-70 -39Q9 -40 16 -24L-70 -21Z','#ffd575');
const crane=p('M-114 -11L-82 -29L-36 13L-52 -92L27 -5L124 -58L64 15L108 19L29 35L-42 67L-26 22L-80 -20Z','#f5d69e','#aa7647',2)+p('M-36 13L28 -5L-42 67L-26 22Z','#de9950')+legs('M-52 -92L-5 9L124 -58M28 -5L65 16',2,'#bb814d');
function dog(){
 return e(-85,25,57,36,'#deb37a')+legs('M-120 32L-130 67H-116M-56 32L-58 67H-47M-131 17Q-173 11 -153 -26',10,'#b9824b')+e(-39,-5,36,35,'#eebd81')+e(-17,6,33,18,'#fff2ce')+e(-60,8,13,32,'#a06a46')+e(-26,-16,5,5,dark)+e(14,1,9,7,dark)+p('M124 44Q151 96 184 44Z','#669eb3')+rep(5,i=>e(132+11*i,41,7,6,'#a56b48'))+rep(3,i=>legs('M'+(125+i*20)+' 26q-12 -20 0 -42',2,'#bab6a1'))
}
function readers(){
 const kid=c=>box(-36,0,72,64,c,'none',22)+e(0,-26,40,42,'#ffdab6')+p('M-38 -14Q-53 -75 0 -73Q47 -74 41 -25Q6 -33 -5 -49Q-15 -29 -38 -14','#50392f')+e(-8,-21,3,4,dark)+e(20,-21,3,4,dark)+legs('M2 -9Q10 -1 17 -11',2,'#ac583c')+e(27,-12,7,4,'#f8b096');
 const pages=both(()=>p('M0 24Q35 5 91 19L83 80Q33 73 0 90Z','#fffcef','#638e85',3)+rep(3,i=>legs('M16 '+(37+i*13)+'q20 -7 55 -4',3,'#b8c9bf'))+e(88,54,13,9,'#ffcf9e'));
 return wash(0,78,197,17)+put(kid('#e78256'),-96,0)+g(kid('#5ba79c'),xy(96,0,-1,0,1))+pages+both(()=>box(13,-98,43,30,'#fff7d4','#e6b96a',12)+legs('M23 -83H46',3,'#c08145'))
}
function sing(t=0){
 const stride=Math.cos(t*5);
 function kid(col,q){
  return both(side=>put(legs('M0 0V42',11,'#535c76')+legs('M0 42H'+(side*10),10,'#433b35'),9,19,1,q*26))
   +legs('M-15 -11L-41 11M18 -11L39 -26',10,'#efbc8c')+box(-23,-29,46,56,col,'none',11)+e(0,-52,28,28,'#ffd6ab')+p('M-28 -45Q-42 -81 1 -85Q36 -84 31 -45L9 -66Q-4 -49 -28 -45','#533e32')+e(-8,-47,3,3,dark)+e(12,-47,3,3,dark)+e(2,-37,4,5,'#a65440')
 }
 return wash(0,63,192,26)+p('M83 20V-41H159V20Z','#ffedc0','#b78a5f',2)+p('M68 -39L120 -82L174 -39Z','#d26c48')+box(105,-20,26,40,'#98684b','none',3)+p('M106 20H132Q68 40 100 94H-138Q-51 39 106 20','#f6d8a2')+put(kid('#d76051',stride),-113,4)+put(kid('#468db0',-stride),-6,10)+tx('♪',-59,-78,49,green)+tx('♫',53,-59,52,red)
}
const vocab=[['此它匕','匕首','bǐ'],['忆艺乙','乙方','yǐ'],['沉壳冗','冗长','rǒng'],['突状犬','军犬','quǎn'],['说税兑','兑换','duì'],['热势执','争执','zhí']];
const parts={此:'R',它:'B',忆:'R',艺:'B',沉:'R',壳:'B',突:'B',状:'R',说:'R',税:'R',热:'T',势:'T',清:'R',晴:'R'};
function glyph(c,x,y,z,lit=false,cover=false){
 const pos=parts[c],cut={此:.48,它:.41,忆:.36,艺:.4,沉:.34,壳:.4,突:.43,状:.38,说:.36,税:.42,热:.66,势:.58,清:.35,晴:.39}[c]||.4;
 const [l,u,w,h]=pos==='R'?[cut,0,1-cut,1]:pos==='B'?[0,cut,1,1-cut]:[0,0,1,cut];
 const id='piece'+c+Math.floor(x)+'_'+Math.floor(y);
 let a=tx(c,x,y,z);
 if(lit)a+='<clipPath id="'+id+'">'+box(x-z/2+l*z,y-z/2+u*z,w*z,h*z,'white','none',0)+'</clipPath><g clip-path="url(#'+id+')">'+tx(c,x,y,z,red)+'</g>';
 if(cover)a+=pos==='R'?box(x-z/2,y-z/2,z*cut,z,'#e4eee8','none',3):box(x-z/2,y+z*(cut-.5),z,z*(1-cut),'#e4eee8','none',3);
 return a
}
function bubble(text,hot,at,left=false){
 const cols=left?text.indexOf('，')+1:10;
 let words=left?[text.slice(0,cols),text.slice(cols)]:text.match(/.{1,10}/g),x=left?286:714;
 return box(x-240,213,480,246,'#fff8d9','#dfc997',76)+e(left?542:458,428,14,13,'#fff8d9','#dfc997',2)+e(left?570:430,449,7,7,'#fff8d9','#dfc997',2)+words.map((s,i)=>rep(s.length,j=>{
  let m=i*cols+j,k=text.indexOf(hot);
  return tx(s[j],x+(j-(s.length-1)/2)*(left?36:39),336+(i-(words.length-1)/2)*60,left?35:38,m===at?gold:hot&&m>=k&&m<k+hot.length?red:ink)
 })).join('')
}
function frame(n,t){return '<defs>'+colorsY+'</defs>'+gardenY(n,t)}
function gardenY(n,t){
 const {s,b,on,f,show,idx,time,focus,layout,paper,rows}=cues(n,t);
 const top=(id,keys=[])=>paper(D[id].s,keys.map(k=>[k,k])),center=a=>rows(a,36,20,928,512,54,'block');
 if(n===1)return put(readers(),500,368,1.42)+tx(b[0],500,74,71,on('语文园地')?red:ink)+show('第十三页',tx('13',918,495,34,green))+show('梳理',tx(b[1],500,163,49,green));
 if(n===2||n===15)return layout(top(2,n===2?['语句','体会']:[]),n===2?readers():'',n===2?[]:['喜欢','仿佛']);
 if(n<15){
  const id=n<=6?4:n<=10?8:12;
  let hd=top(id,({4:['翼尖','水面','小圆晕'],5:['沾了一下'],8:['饱胀','马上要破裂似的'],9:['还是','马上'],13:['落下来','折好','收拢']})[n]||[]);
  let fly=n===4?f('沾了',1.7):n===5?f('沾了',1.15):1;
  let picture=id===4?put(ripple(n===4?f('水面',2.5):n===5?f('沾了',2.4):1),0,76,.9)+put(swallow(),-48+116*fly,-4-48*fly,.67,-8):id===8?bud:lady();
  if([6,10,14].includes(n)){
   let k={6:'轻盈',10:'写活了',14:'细致的动作描写'}[n];
   return hd[0]+put(picture,n===10?760:237,344,1.1)+bubble(s,on(k)?k:'',idx,n===10)
  }
  if(n===12){
   const land=f('款款',2.2),fold=f('折好',2.5),open=1-f('收拢',1.55);
   return layout(hd,put(leaf(),0,77,.93)+put(lady(open,18*(1-fold),7,false,fold),0,-61+land*87,.82),[],392,47,410,308)
  }
  if(n===13)return hd[0]+['落下来','折好','收拢'].map((k,i)=>show(k,put(leaf(),184+316*i,379,.8)+put(lady(i<2?1:0,i===0?1:0),184+316*i,i?314:290,.89)+tx(['落下来','折好膜翅','收拢硬翅'][i],184+316*i,479,40,green)+(i?tx('→',25+i*316,479,38):''))).join('');
  return layout(hd,n===11||n===3?'':picture,n===3?['哪个字']:n===5?[[[0,'沾了一下'],['离开',' → 动作轻',red]]]:n===7?['下一刻']:n===9?[[['花没开','还没开'],['马上',' → 好像马上就要开了',red]]]:n===11?['动作']:[])
 }
 if(n<=22){
  let i=Math.max(0,n-17),[chars,word,py]=vocab[i],first=n===16;
  let a=tx(D[16].b,500,70,43,green),xs=[154,383,663];
  const k=first?[99,99]:[['右边','下面'],['右边','下面'],['右边','下边'],['下面','右边'],['换上','税收'],['四点底','力']][i];
  for(let j=0;j<3;j++){
   let c=chars[j],x=xs[j];
   if(first&&j===2){a+=tx('？',663,248,100,green);continue}
   const lit=!first&&(j<2?on(k[j]):on(c));
   a+=box(x-88,161,176,170,'#fffcf3','#eadbc0',13)+glyph(c,x,248,134,lit&&j<2&&(n!==22||t>=D[n].d-.03),n===22&&j<2&&lit);
   if(!first&&on(c)&&(j===2||'忆艺税'.includes(c)))a+=tx(j===2?py:c==='税'?'shuì':'yì',x,129,38,red);
   if(!first&&on(c)&&j<2&&t<time(c)+.9)a+=ring(x,247,76);
  }
  if(first)return a;
  a+=show(word,tx('（'+word+'）',863,247,48))+show(chars[2],tx('→',524,241,56,green));
  if(n===17)a+=show('藏着',tx('匕',500,443,116,red));
  if(n===18)a+=(!on('藏在哪')?show('竖心旁',ring(107,248,27,69))+show('草字头',ring(384,213,64,26)):'')+show('右边',tx('忆 → 右边',287,435,50,green))+show('下面',tx('艺 → 下面',715,435,50,green));
  if(n===19)a+=show('太长',tx('冗长',500,431,62,green));
  if(n===20)a+=show('一点',ring(181,263,14)+ring(427,213,15));
  if(n===21)a+=(on('两张')&&!on('说”')?tx('5 元　＋　5 元　→　10 元',500,433,46,green):'')+show('说”',glyph('说',336,389,84,true)+tx('说话　言字旁',621,392,40))+show('税收',glyph('税',336,486,84,true)+tx('税收　禾木旁',621,489,40));
  return a
 }
 if(n===23||n===24)return vocab.map(([v,w],i)=>{
  let x=87+i%2*482,y=95+137*Math.floor(i/2),lit=n===24?t>=time('相同')+i*.26:!on('六组')&&i===5;
  return glyph(v[0],x,y,70,lit)+glyph(v[1],x+85,y,70,lit)+tx(lit?'→':'',x+152,y,34,green)+tx(v[2],x+218,y,62,lit?red:ink)+tx('（'+w+'）',x+321,y,34)
 }).join('')+show(n===23?'六组':'单独',tx(b[0],500,486,45,green));
 if(n===25)return [...'匕忆艺乙冗犬税兑执'].map((c,i)=>{
  let x=178+322*(i%3),y=117+166*Math.floor(i/3);
  return box(x-76,y-89,152,148,'#fffcf4','#bad4c6',8)+legs('M'+(x-72)+' '+y+'h144M'+x+' '+(y-55)+'v110',1,'#cae1d8')+tx(c,x,y,96,on(c)?red:ink)+show(c,tx(['bǐ','yì','yì','yǐ','rǒng','quǎn','shuì','duì','zhí'][i],x,y-62,31,green))
 }).join('');
 if(n===28)return glyph('清',261,151,177,on('右边'),on('三点水'))+glyph('晴',261,395,177,on('右边'),on('日字旁'))+show('青草',tx('→ 青　✓',666,270,86,green));
 if(n<=37){
  const stems=[30,33,35].map(i=>D[i].b.split('\n')[0]);
  if(n===29||n===37&&!on('第二题'))return tx(D[29].b,500,84,38,green)+stems.map((v,i)=>tx(n===37?v.replace(['水面','歌曲','老远就闻到'][i],w=>'<tspan fill="'+red+'">'+w+'</tspan>'):v,47,205+i*115,32,ink,'start')).join('');
  if(n===37)return tx(b[0],500,100,42,green)+put(swallow(),266,330,1.25)+put(beetle(),727,330,1.26);
  const j=n<=32?0:n<=34?1:2;
  if(n===30||n===31){
   const [a,h]=paper(stems[0]);
   let v=D[31].b.split('\n');
   return a+v.slice(0,2).map((line,i)=>show(n===30?'轮流':0,tx(n===31&&idx>=i*v[0].length&&idx<(i+1)*v[0].length?line.replace(i?'飘荡':'荡漾',w=>'<tspan fill="'+red+'">'+w+'</tspan>'):line,133,190+i*100,47,ink,'start'))).join('')+show(n===30?Infinity:D[31].d-.38,box(239,386,522,102,'#fff9da')+tx(v[2],500,436,41,green))
  }
  if(n===33||n===35)return layout(paper(b[0],n===35&&t>=D[n].d-.08?[[0,'老远就闻到了']]:[]),n===33?sing(): '',[[[n===33?'轻巧':'灵巧',b[1]]],[[n===33?'轻快':'灵敏',b[2]]]]);
  const text=n===32?stems[0]:s.split('。')[0]+'。';
  let [a,h]=paper(text,n===32?[['水面','水面'],['荡漾','荡漾']]:n===34?[['歌曲','歌曲'],['轻松','轻快']]:[['老远','老远就闻到了'],['鼻子灵敏','灵敏']]);
  const images=[[ripple(n===32?.42+.58*f('水波',2.15):1),flag],[sing(t),swallow()],[dog(),crane]][j];
  return a+images.map((pic,i)=>{
   const y=h+(542-h)*(.24+.51*i),k=[['荡漾','彩旗'],['轻快','燕子'],['鼻子灵敏','纸鹤']][j][i];
   return show(!i&&n!==36?0:k,put(pic,249,y,[.88,.76,.74][j]))+show([['荡漾','飘荡'],['轻快','轻巧'],['鼻子灵敏','灵巧']][j][i],tx(b[i],467,y,39,green,'start'))
  }).join('')
 }
 if(n===38)return layout(top(38,['乌黑','翅膀','剪刀似的尾巴']),swallow()+show('羽毛',ring(17,0,36,19))+show('翅膀',ring(-20,-58,73,49))+show('尾巴',ring(-99,0,55,47)));
 if(n===39)return layout(paper(D[39].s,[['壳','壳'],['角。','角#2']]),beetle()+(on('角。')?ring(99,-14,60,43):show('壳',ring(-74,-21,68,48))));
 if(n===40)return layout(paper(join(38)+'\n'+join(39),[['尾巴','剪刀似的尾巴'],['有角','犀牛一样的角']]),show('小白兔',rabbit()),['挑最']);
 if(n===41||n===42)return layout(n===41?['',10]:top(42,['长耳朵','短尾巴']),rabbit()+show('耳朵',ring(-55,-64,48,70))+show('尾巴',ring(120,44,31)),n===41?['多长','形状']:[]);
 if(n===43)return on('请暂停')?layout(paper(D[37].b),'',[0]):layout(paper(D[42].s,[[0,'高高竖起'],['短尾巴','圆乎乎的']]),rabbit());
 if(n===56)return center([[[0,b[0]]],[['怀念',b[1],green],['怀念',' ✓',green]]]);
 if(n===62)return center([0,'认字',[['选词','词句段运用 → 看前后，'],['写动物','写特点']],'最后']);
 return poem(n,t)
}
function riverside(view=0){
 const house=p('M-31 -28H33V14H-31Z','#faf8ed','#aa9d8c')+p('M-44 -25L1 -49L44 -25L31 -24L0 -37L-31 -24Z','#505562')+box(-5,-10,12,24,'#786d62','none',0)+box(-23,-16,10,10,'#777370','none',0);
 const will=legs('M0 0Q-7 -42 -7 -65Q20 -62 31 -83M-6 -40L-31 -72',5,'#584a3c')+rep(15,i=>legs('M-7 -61Q'+(i-7)*13+' -115 '+(i-7)*7+' '+(-25+i%4*9),4,'#75a052'));
 const shore=put(house,-137,-25,1)+put(house,-96,-19,.76)+put(house,64,-20,.86)+put(house,105,-26,.96)+p('M-85 -2Q-37 -89 42 -8L42 4Q-36 -56 -85 12Z','#e8e2ce','#957e69',2)+legs('M-84 -9Q-30 -95 37 -19',2,'#baa998')+put(will,137,0,1.06)+put(will,-171,-2,.52);
 const blossoms=rep(24,i=>{
  let x=9+(i*59)%177,y=91-(i*31)%54-x*.12;
  return legs('M'+x+' '+y+'l-10 21',2,'#4d8a50')+put(rep(5,k=>put(e(0,-4,4,5,i%2?'#ea4c39':'#ce3c35'),0,0,1,k*72))+e(0,0,2,2,'#ffdd76'),x,y,i%3*.29+.76)
 });
 return box(-202,-118,404,236,pigment('soft'),'#ccdbd5',6)+p('M-200 -58Q-146 -104 -85 -70Q-17 -143 52 -73Q101 -90 200 -53V0H-200Z','#acc8cd','none',0,.64)+e(-64,-78,view===2?31:22,view===2?31:22,'#ff9674')+p('M-200 -8Q-108 -31 -70 -7Q-18 4 71 -15Q146 -34 200 -8V115H-200Z',pigment('waterY'))+rep(23,i=>legs('M'+(-193+i*73%318)+' '+(i*39%105)+'q21 -2 39 1',1.6,'#a5e2c1'))+put(shore,0,0,view===4?.67:1)+p('M-200 -17Q-97 -8 -104 19L-200 42ZM-18 115Q68 26 201 29V116Z','#9ab96f')+(view===3?'':blossoms)+put(p('M-45 0Q0 8 44 -1L33 10H-32Z','#74543f')+legs('M3 3L8 -21M4 -15L-19 -32',3,'#4b4232')+e(9,-24,4,4,'#3b3432'),-68,view===4?18:66,view===4?.52:1)+(view===1?box(-198,-114,396,228,'none','#a79065',36,5):'')
}
const herb=legs('M0 90Q12 -25 -5 -104',4,green)+rep(7,i=>put(p('M0 0Q-3 -31 63 -37Q43 5 0 0Z',pigment('blade'),green,1.6)+legs('M1 0L53 -32',1,green),1,68-20*i,i%2?1:-1,0).replace('scale(-1 -1)','scale(-1 1)'))+rep(8,i=>e(-6+i%2*7,-68-6*i,5,6,'#df99ae'));
function poem(n,t){
 const {b,idx,on,f,show,paper,rows,layout}=cues(n,t),text=D[46].b.split('\n'),fullText=text[2]+'\n'+text[3]+'\n'+text[4];
 if(n<=46){
  let a=n===46?rep(3,i=>tx(text[0][i],449+51*i,58,51,idx===i?red:green)):tx(n===44?'日积月累':text[0],500,58,51,green);
  if(n===44){
   a+=show('白居易',tx(text[1],677,145,39))+show('忆江南',tx('忆江南',334,144,51,red));
   return a+show('词牌名',put(paper(fullText)[0],0,198))+show('回想',tx(b[2],500,468,43,green))
  }
  a+=tx(n===46?text[1].replace(/[唐白居易]/g,c=>idx===D[46].s.indexOf(c)?'<tspan fill="'+red+'">'+c+'</tspan>':c):text[1],500,117,35);
  const verses=['江南好，','风景旧曾谙。','日出江花红胜火，','春来江水绿如蓝。','能不忆江南？'];
  return a+verses.map((v,i)=>{
   let start=D[46].s.indexOf(v),x=500-(v.length-1)*29,y=202+78*i;
   return rep(v.length,j=>{
    const c=v[j],hot=n===46?idx===start+j:n===45&&'旧曾谙'.includes(c)&&on(c);
    return tx(c,x+58*j,y,49,hot?red:ink)+((j===2||i>=2&&i<4&&j===4)?legs('M'+(x+58*j-30)+' '+(y-16)+'v36',2,'#91b7a1'):'')+(n===45&&i===1&&j>=2&&j<=4?show(c,tx(['jiù','céng','ān'][j-2],x+j*58,y-39,23,green)):'')
   })
  }).join('')
 }
 if(n===60||n===61){
  if(n===61&&on('背完'))return layout(paper(fullText,[['胜','胜'],['如','如']]),riverside());
  const keys=['江南好','风景','日出','春天','问话'];
  return (n===61?tx(b[0],500,42,44,green):'')+keys.map((k,i)=>{
   const x=i<3?178+322*i:330+(i-3)*341,y=i<3?154:393;
   return put(riverside(i),x,y,.73)+show(n===60?k:99,tx(['江南……','风景……','日出……','春来……','能不……'][i],x,y+114,35,green))+(n===60&&on(k)&&(i===4||!on(keys[i+1]))?box(x-153,y-94,306,188,'none',red,8,4):'')
  }).join('')
 }
 if(n===57||n===58){
  const y=n===57?61:6;
  const [a,h]=paper(fullText,n===58?['春来','日出','江南好','江花红','江水绿','“好”','“忆”'].map(v=>[v,v.replace(/[“”]/g,'')]):[],false,33);
  return (n===57?tx(b[0],500,39,41,green):'')+put(a,0,y)+['时间','地点','景物','心情'].map((k,i)=>{
   const x=262+i%2*475,cy=y+h+88+Math.floor(i/2)*139;
   const v=D[58].b.split('\n')[i].slice(3);
   return box(x-225,cy-64,450,127,'#f4faf6','#c8dfd5')+show(n===57?k:0,tx(k,x,cy-30,33,green))+(n===58?show(['春天的早晨','地点','江花红','赞美'][i],tx(v,x,cy+21,32,ink)):'')
  }).join('')
 }
 if(n===59)return put(riverside(),500,162,1.22)+rows([[['春天',b[0].slice(0,6)],['太阳',b[0].slice(6,13)],['江边',b[0].slice(13,22)],['江水',b[0].slice(22)]],[['白居易',b[1].split('，')[0]],['深深','，'+b[1].split('，')[1],green]]],37,316,926,198,38);
 let links=({47:[['江南好','好'],['风景','风景旧曾谙'],['“旧”','旧'],['“谙”','谙']],48:[['胜','胜']],49:[['说绿','绿'],['说蓝','蓝'],['“如”','如']],50:[['江水','江水'],['蓝草','蓝']],51:[['红花','江花'],['绿水','江水'],['颜色',['红','绿']]],52:[['更红','红'],['更绿','绿']],53:[['忆江南','忆江南']]})[n]||[];
 const hd=paper(n===51?D[51].b:fullText,links,true,34);
 if(n===47)return layout(hd,riverside(on('从前')?1:0),[[[0,'江南好'],['夸',' → 赞美',red]],[['风景','旧曾谙'],['从前',' → 从前'],['熟悉','就很熟悉',green]]],485,39);
 if(n===48)return layout(hd,riverside(2)+show('比火',box(-180,48,42,39,'#eb482d','white',6)),[[['日出','日出'],['江花',' → 江花',red]],[['红胜火','红胜火'],['比火',' → 比火还红',red]]],480,42);
 if(n===49)return hd[0]+put(riverside(3),250,363,1.05)+show('蓝草',put(herb,595,359,1.1))+rows([[['说蓝','蓝'],['蓝草',' → 蓝草',green]],[['如”','如'],['像',' → 像',green]]],710,216,255,292,40);
 if(n===50)return hd[0]+put(riverside(3),240,290,.8)+put(herb,240,462,.59)+rows([[[ '把什么','把什么比作什么？'],['把江水','江水',red],['蓝草',' → 蓝草',red]],[['哪里','哪里像？　　　　'],['颜色','颜色都绿',red]],[['写出了','写出了什么？　　'],['春天','春天江水绿得浓',red]]],431,195,556,332,37);
 if(n===52)return hd[0]+put(riverside(),500,329,1.11)+rows([[['花显','红花、',red],['水显','绿水',green],['互相','互相衬托'],['春色',' → 春色鲜艳',red]]],60,474,880,76,43,'center');
 return layout(hd,riverside(n===53?4:0))
}
