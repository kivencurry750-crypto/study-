const photos={5:'@头像5',6:'@头像6',7:'@头像7'};
function head(i,x,y,h=143){
 return '<image href="data:image/jpeg;base64,'+photos[i]+'" x="'+(x-h*.4)+'" y="'+(y-h*.5)+'" width="'+h*.8+'" height="'+h+'"/>'
}
function child(x,y,col,walk=0,s=1){
 let a=walk*15;
 return put(e(0,0,37,6,'#5a7370','none',1,.2)+[-1,1].map(k=>line('M'+k*8+' -54L'+(k*(9+a))+' -7h7','#435980',13)).join('')+
 box(-26,-92,52,49,col,'#715652',13)+box(-31,-86,32,40,'#ffa567','#b56542',9)+line('M11 -80l'+(3-a)+' 24',col,15)+e(15-a,-54,7,7,'#ffd8b5')+
 e(3,-112,26,28,'#ffddb6','#906452',2)+p('M-19 -96Q-41 -139 3 -145Q30 -146 36 -120L17 -126L10 -118L6 -126L-4 -109Z','#433a39')+e(-6,-107,6,7,'#ffdbba')+e(20,-111,2.6,4,ink)+line('M17 -99q4 2 8 -1','#aa5a49',2),x,y,s)
}
function stairs(){
 return wash(500,359,335,160)+p('M202 475h600V216H701v53H601v52H501v52H401v52H301v50Z','#f6d9af','#bf8962',4)+rep(6,i=>line('M'+(242+100*i)+' '+(486-i*52)+'v-115','#7c99a2',8))+line('M203 390L792 84','#845a43',19)+line('M203 386L792 80','#cc956a',7)
}
function road(n,f,on){
 let walk=n===22?f('咱们一起',4):0;
 return panel(38,188,924,353,'#e1f0d3','#bad5c9')+box(40,246,920,159,'#a6b6be','none',0)+box(40,403,920,120,'#ede4d4','none',0)+line('M40 406H960','#bda88c',7)+rep(6,i=>box(733,255+25*i,127,14,'white','none',1))+rep(5,i=>line('M'+(62+i*137)+' 325h68','#fff9df',5))+
 put(p('M-72 4L-61 -24H-31L-13 -51H34L54 -26L74 -22V6Z','#f7b251','#af7246',3)+p('M-22 -25L-9 -45H9V-25ZM16 -45H31L46 -25H16Z','#edfafa')+[-42,44].map(x=>e(x,5,14,14,ink)+e(x,5,7,7,'#ddd')).join(''),577-(n===21?f('司机',1.8)*79:0),295)+
 child(243+walk*461,449,'#69acb6',Math.sin(walk*25),.98)+(n===22?child(161+walk*461,493,'#de877a',Math.sin(walk*25+2)):'')+
 (n===20&&on('对面')&&!on('叫住')?pointer(236,216):n===21&&on('斑马线')?arrowLine('M305 458H676Q762 458 784 406',784,406,-65):n===21&&on('司机')?pointer(438,289,180):n===20||n===21?pointer(292,416):'')
}
function room(t){
 return panel(65,158,870,363,'#edf6f3')+box(203,396,458,26,'#c5956c','none',6)+box(465,212,207,147,'#65798c','#344655',10)+box(477,225,183,118,'#cce8f5','none',5)+line('M568 360V389M531 390H606','#6e7f8c',13)+
 box(246,319,113,159,'#83adb7','#547b88',20)+line('M313 414h96v81','#536381',29)+box(282,302,87,112,'#efa958','#ab7147',22)+line('M343 336l33 44h61','#efa958',27)+e(444,381,21,13,'#ffdcbd')+e(331,262,54,54,'#ffdfba','#9c7052',3)+p('M280 284Q247 211 312 198Q377 181 399 241L371 232L361 244L337 231L313 278Z','#4f3c38')+e(369,264,4,7,ink)+e(319,270,12,13,'#ffdcba')+
 put(e(0,0,74,74,'#fffefa','#609688',6)+rep(12,i=>put(line('M0 -65v7','#48605b',4),0,0,1,i*30))+put(line('M0 0V-40',ink,7),0,0,1,60+t*105)+put(line('M0 0V-54',red,4),0,0,1,1260*t),808,265)
}
function frame(n,t){
 if(questions[n])return center(B(n).split("\n")[0],270);
 const {b,on,f,show,paper,rows,idx,focus}=cues(n,t),read=(i,h=[])=>paper(B(i),h)[0];
 if(n===1)return pageTitle(b[0].split('　'),27,on('翻到'),on('劝告')?2:on('口语交际')?1:0);
 if(n===2)return on('听听')?read(3)+put(stairs(),95,134,.79):put(stairs(),70,91,.86)+center('劝告',61,54,green,268)+show('换个做法',center('→ 劝他换个做法',61,51,ink,595));
 if(n===3)return read(n,[['坐在','坐在楼梯的扶手上往下滑'],['劝他','劝他别这么做']])+put(stairs(),95,134,.79);
 if(n<=8){
  let a=center(n===8?B(8):B(4),60,45,green);
  for(let [i,x,y,w,hx,color] of [[5,145,135,348,79,'#fff6dc'],[6,508,135,346,925,'#e9f6fa'],[7,246,345,625,169,'#f0f7d9']]){
   a+=head(i,hx,y+83)+panel(x,y,w,170,color,n===i?red:'#dfdfd5');
   if(n>=i)a+=words(B(i),x+15,y+43,w-30,33,n===5&&on('撞到')?'撞到别人':'','start',i===n?idx:-1);
   if(n===i)a+=pointer(hx,y+8,-90)
  }return a
 }
 if(n===9)return head(6,160,155)+words(b[0],263,136,688,37,on('你怎么')?'你怎么':'')+show('心想',panel(238,316,592,139,'#edf6f2')+e(185,259,10,10,'#d4e9e6')+e(218,290,16,16,'#d4e9e6')+center(b[1],386,50,green,533));
 if(n===10)return head(6,142,120)+words(B(6),229,117,738,40,'太不应该了！')+rows([[['指责','指责',red],['指责',' → 对方可能不服气']]],60,205,880,112,53,'center')+show('便条',panel(68,346,864,152)+center(B(11),420,42)+pointer(106,422,180));
 if(n===11||n===14)return (n===11?head(6,500,114):head(7,500,114))+panel(49,220,902,257,'#fff6d7')+words(B(11),89,298,822,40,n===11?focus([['语气','语气'],['指责','指责']]):'','middle',n===11?idx:-1)+(n===14?words(B(14),89,402,822,40,on('从对方')?'从对方的角度着想':'','middle',idx):'');
 if(n===12||n===13){
  if(n===13&&on('便条'))return head(7,500,114)+panel(49,220,902,257,'#fff6d7')+center(B(11),298,40)+center(B(14),402,40)+pointer(108,402,180);
  let h=n===13?[['小同学','小同学'],['扶手','扶手很滑'],['手一松','没抓稳'],['摔疼','你会摔伤']].filter(([k])=>on(k)).map(v=>v[1]):[];
  return (n===13?center('为什么？',42,38,green):'')+[5,7].map((i,j)=>head(i,105,138+j*168,123)+words(B(i),195,126+j*154,760,37,j?h:[],'start')+(n===12&&focus([['一个说',5],['一个说#2',7],['哪一句',0]])===i?pointer(105,200+j*168,90):'')).join('')+(n===13?rows(['小同学',[['扶手','扶手滑'],['手一松',' → 没抓稳'],['摔疼',' → 自己会摔伤',red]]],44,364,912,169,43,'center'):'')
 }
 if(n===17||n===26){
  let first=n===17,opts=B(n-2).split('\n').slice(1);
  return opts.map((s,i)=>{
   let j=first?i:1-i,y=70+i*258,hot=(first?['真不听话','你会摔疼的']:['眼睛累了吧','我也想玩'])[j],key=(first?['真不听话','摔疼']:['眼睛','我自己'])[j];
   return words(s,89,y,885,36,on(key)?hot:'','start')+(j===0?tx('✓',49,y,48,green):'')+show(key,center(b[j],y+130,48,green))
  }).join('')
 }
 if(n===18)return read(18)+tx('◇',125,232,50,green)+tx('◇',125,405,50,green);
 if(n<=22){
  if(n===22&&on('家里'))return read(18)+tx('◇',125,232,50,green)+tx(B(19),182,232,43,ink,'start')+tx('◇',125,405,50,red)+pointer(174,405);
  return road(n,f,on)+(n===19?read(19):n===20?panel(83,36,506,114)+show('怎么',center(b[0],91,49,green,333)):n===21?rows([0,'司机','咱们'],42,5,916,178,37,'center'):words(B(21).split('\n')[2],40,53,920,41,on('咱们一起')?'咱们一起':'')+show('陪他',center(b[0],133,44,green)))
 }
 if(n===23)return read(n,[['几个小时','几个小时']])+room(f('一玩',D[n].d-cues(n,t).time('一玩')));
 if(n===27)return (!on('他说')?read(23)+room(1):panel(63,100,874,148)+center(b[0],173,46)+show('约他',panel(115,302,770,154,'#edf7f0')+center(b[1],378,52,green)));
 return center(b[0],266)
}
