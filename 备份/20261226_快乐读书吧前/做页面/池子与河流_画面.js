// 台词摘录时把 <br> 记作空格。诗句按原位置断行，第八节合放两段录音。
const stanzas=['',6,9,12,18,21,24,28,32,38,42].map((i,j)=>i?join(i)+(j===8?' '+join(36):''):'');
const waterDefs='<defs>'+grad('lake','a7e6d6 6fc9c5 b5e3dd')+grad('flow','d5f3eb 74c7d9 45a2cc 92d4df')+grad('hill','e6f6f9 fffde2 c6dd9d')+'</defs>';
const crop=(a,x,y,w,h,v='0 0 660 280')=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+v+'" overflow="hidden" stroke-linecap="round" stroke-linejoin="round">'+a+'</svg>';
const brown='#794527',face='#ffdaa3',hair='#563830',pink='#e67761';
function craft(i){
 if(i===2)return rep(6,j=>put(box(-79,-8,158,16,'#daa55d',brown,8,2)+e(70,0,9,8,face,brown,1.5)+e(71,0,4,4,'none',brown,1),j*4-10,j*13-34))+
 [-44,44].map(x=>put(line('M-6 -41 L14 38 M1 -41 L21 38',brown,5)+line('M-4 -19 L10 -30 M-3 -30 L11 -19','#fbf0bc',4),x,0)).join('');
 if(i===3)return p('M-82 -24 Q-18 -5 82 -25 L51 8 H-53Z','#c98548',brown,4)+line('M12 -51 L-46 24',brown,6)+line('M-45 23 L-57 39','#ce964c',12);
 return box(-80,-62,55,52,'#fff9de',brown,4,3)+box(-88,-70,69,10,pink,brown,4)+box(-69,-48,29,18,blue,'none',2)+
 rep(3,j=>box(-17+j*32,-42,31,29,j===1?'#85b5ba':'#fab456',brown,3,2)+line('M'+(-14+j*32)+' -40l22 24',brown,2))+
 p('M-110 -21 L110 -21 L72 14 H-81Z','#345870',blue,3)+line('M-91 4 H77','#f67f4c',9)
}
function person(kind=0,step=0){
 return line('M-7 25 l'+(-6-step)+' 29 M8 25 l'+(5+step)+' 29',blue,10)+
 p('M-13 -10 Q0 -16 13 -10 L20 31 H-20Z',kind===1?'#de805a':'#46888d',brown,2)+
 line('M-11 -4 L-28 13 M12 -4 L29 13',face,9)+e(0,-30,20,21,face,brown,2)+p('M-20 -24 Q-28 -59 6 -53 Q26 -51 23 -32 Q7 -32 -10 -42Z',hair)+
 e(-6,-28,2,3,hair)+e(8,-28,2,3,hair)+line('M-3 -20 Q1 -17 5 -20',brown,2)+
 (kind===1?box(-36,-2,72,31,'#e4ad67',brown,2,2)+line('M-36 -2 L36 29 M-36 29 L36 -2',brown,2):'')
}
function reed(x,y,i){
 return put(line('M0 0 Q4 -68 -14 -90','#95823d',3)+p('M0 0 Q-22 -61 -39 -53 Q-15 -24 0 0 M1 0 Q7 -69 34 -83 Q14 -48 1 0',i%2?'#9caa55':'#c8b65b')+put(e(0,0,6,21,'#c59f52'),-15,-92,1,-24),x,y,.68+i%4*.12,i%3*11-10)
}
const shore=box(2,3,656,274,pigment('hill'),'none',38)+p('M6 123 Q70 37 166 90 Q236 23 345 92 Q414 34 549 79 Q622 35 655 93 V216 H5Z','#bed9af')+
 e(329,174,328,99,'#d8e5a3')+rep(9,i=>put(line('M0 0v-45','#b88353',6)+e(0,-47,28,36,i%2?'#98bc74':'#68aa7b','none',0,.76),[54,93,152,268,301,357,394,597,628][i],117+i%3*10,.65+i%3*.19));
const bank='M508 70 C566 82 580 115 520 141 C467 167 467 174 572 190 Q645 198 654 237 L625 275 H349 C299 195 375 153 460 130 Q564 97 508 70Z';
function waters(t,o={}){
 const {who=0,clog=0,moss=0,reeds=0,dry=0,leaf=0,ship=0,wave=0}=o;
 let lake=e(170,185,149,78,'#b69862',who===1?gold:'#adc975',who===1?8:3)+
 g(e(170,181-16*clog,144-34*clog,71-32*clog,pigment('lake'))+rep(7,i=>e(90+i*23,150+i*19%38,15+i%3*6,2,'#e2fff9')),'',1-dry)+
 g(rep(26,i=>e(79+(i*83)%198,218+i%3*6,11,6,i%2?'#aa8052':'#d4b282')),'',clog)+
 g(rep(17,i=>e(78+i*11,155+i*31%39,29,23,i%2?'#89a759':'#639255','none',0,.82)),'',moss*(1-dry*.72))+
 g(line('M80 199l38 -21 22 10 19 -38 M140 188l43 17 45 -31 33 4 M183 205l-9 32 M228 174l-11 -25','#7c5537',3),'',dry)+
 g(rep(12,i=>reed(42+i*22,181+i%3*29,i)),'',reeds)+rep(5,i=>e(58+i*21,240+i%2*6,13+i*2,9,i%2?'#94948a':'#c3bfb1'))+
 (leaf?put(p('M-26 6 Q-10 -24 26 -6 Q14 18 -26 6','#e99437',brown,2)+line('M-34 7 L16 -4',brown,2),170+13*Math.sin(t*2),28+leaf*155,1,18*Math.sin(t*3)):'');
 if(o.think)lake+=e(164,138,128,75,'white','none',0,.85)+g(e(164,138,128,75,'none',blue,3),'',1,'stroke-dasharray="8 9"')+put(craft(1),164,150,.82)+e(216,221,9,7,'white',blue,2);
 let river=p(bank,pigment('flow'),who===2?gold:'#79bac8',who===2?8:2)+
 rep(4,i=>g(line('M'+(524+i*5)+' 86 C577 136 '+(318+i*36)+' 128 '+(391+i*55)+' 254',i%2?'#d2f5ef':'#fff',3+i),'',.83,'stroke-dasharray="27 21" stroke-dashoffset="'+(-t*54-i*9)+'"'))+
 rep(3,i=>put(p('M-29 5 Q-9 4 2 -13 Q10 -19 17 -9 Q8 -11 11 -4 Q18 4 32 5','#e6fffc'),418+i*55,186+i*21+5*Math.sin(t*4+i),.64+wave*.65))+
 rep(4,i=>e(572+i*18,253-i%2*14,15,9,i%2?'#a1a799':'#8e9b94'));
 if(o.village)river+=rep(3,i=>put(box(-20,-26,40,31,'#fff2c8',brown,1)+p('M-25 -26L0 -45L25 -26Z','#bc6141')+box(-6,-14,12,19,blue,'none',1),o.dock?124+i*46:345+i*46,(o.dock?95:124)-i%2*8,.88));
 if(o.raft)river+=put(craft(2),502,130,.42,12);
 if(ship){let u=o.travel??.82; river+=put(craft(ship),526-76*Math.sin(u*3),113+116*u,.39+.48*u,ship===2?10:0)}
 if(o.dock){
  river+=line('M275 118 Q315 117 389 144','#f6e0ac',20);
  if(o.busy)river+=rep(3,i=>put(person(1,Math.sin(t*7+i)*7),291+i*43+5*Math.sin(t),94+i*9,.49));
 }else if(o.busy)river+=rep(3,i=>put(person(1,Math.sin(t*7)*7),290+i*42+14*Math.sin(t),120+i*7,.56));
 return shore+(o.only==='river'?'':lake)+(o.only==='lake'?'':river)
}
function lady(){
 return box(34,153,228,66,'#f7c7bc','#be756d',32,3)+e(84,145,55,29,'#ffefc9',pink,2)+e(68,88,36,34,hair)+e(42,56,17,16,hair)+
 p('M100 109 Q144 79 189 121 L250 146 Q156 167 89 142Z','#aa87c9','#895d99',3)+e(81,94,29,28,face,brown,2)+p('M53 104 Q35 55 87 61 Q82 88 53 104',hair)+line('M78 92q4 4 8 0 M94 85q4 4 8 0 M89 102q5 2 8 -3',brown,2)+line('M115 120 L160 133',face,13)
}
function violin(){
 return put(p('M-23 41 C-54 12 -24 -3 -18 -4 Q-3 -13 -16 -23 C-40 -57 40 -57 16 -23 Q3 -13 18 -4 C58 15 26 66 -23 41','#d47c36',brown,3)+e(0,15,8,14,'#77472f')+line('M0 0 V-101',brown,11)+e(0,-103,10,9,brown)+rep(3,i=>line('M'+(i*4-4)+' -95v125','#fbe2a6',1)),0,0,1,56)
}
function chart(q,poet,hand){
 let x=59+q*465,y=143+43*Math.sin(q*11);
 const path='M59 143'+rep(80,i=>' L'+(59+(i+1)*465/80)+' '+(143+43*Math.sin((i+1)*11/80)));
 return p('M25 74 L186 27 L345 63 L557 18 V211 L351 250 L182 215 L25 258Z','#f2e5ad','#c5a45d',4)+line('M186 29 V212 M345 65 V245','#cdbd77',3)+line(path,'#57b1c9',16)+
 g(line(path,blue,6),'',1,'stroke-dasharray="'+q*595+' 800"')+
 (poet?put(person()+put(violin(),-9,16,.54)+line('M19 -18 L5 36',brown,4),589,161,1.56):'')+
 (hand?put(p('M-16 186 V111 L-43 72 Q-54 52 -38 55 L-15 75 V12 Q-15 -6 0 3 Q4 4 4 17 V49 Q14 36 22 50 Q34 41 40 57 Q56 50 56 71 L46 115 V186',face,brown,3)+line('M22 50v20 M40 57v16',brown,2)+box(-23,118,77,72,'#528cad',blue,8),x,y):'')
}
function rope(active,t=0){
 return active?line('M-81 -31 C-148 109 148 109 81 -31','#389c92',6)+line('M-81 -31l7 -22 M81 -31l-7 -22',pink,12):
 rep(4,i=>e(0,i*6,62-i*4,32,'none','#379d93',5))+line('M-45 -34l-27 -28 M-22 -33l-22 -30',pink,11)
}
function child(t,jump=false){
 let v=jump?Math.sin(t*7):0;
 return put(person(0,v*5)+line('M-29 14l-5 5 M29 14l5 5',pink,6)+line('M-34 19 C-64 '+(83-119*v)+' 64 '+(83-119*v)+' 34 19','#2e998f',3),0,-Math.max(0,v)*13)
}
const calendar=(pic='')=>box(-54,-58,108,116,'white','#799098',9,3)+box(-54,-58,108,24,pink,'none',6)+line('M-26 -67v19 M26 -67v19',hair,6)+put(pic,0,13,.54);
function problem(n,h){
 if(n===14)return {title:sliceQuestion(14),options:D[14].b.split('　'),pics:[330,0].map(x=>crop(waters(0),0,0,400,220,x+' 53 330 225')),defs:waterDefs.slice(6,-7)};
 return {title:'<span>'+sliceQuestion(44).replace('。','。<br>')+'</span>',options:D[44].b.split('\n'),icon:put(child(0),h?31:60,48,h?.6:.76)+(h?rep(3,i=>put(calendar(),92,16+i*33,.238)):' ')}
}
const sliceQuestion=n=>D[n].s.slice(D[n].s.indexOf('。')+1);
const labels={9:'背 bēi|驮 tuó|筏 fá',12:'抛 pāo|涯 yá|愁 chóu',18:'蜿蜒 wān yán|贯 guàn',21:'妇 fù|垫 diàn|胸膛 xiōng táng',24:'忧 yōu|虑 lǜ|凭 píng|哲 zhé',32:'遵循 zūn xún|逸 yì|尊 zūn',36:'遗 yí',38:'应验 yìng yàn|淤塞 yū sè|芦苇 lú wěi',42:'衰 shuāi|逐 zhú|惰 duò'};
function frame(n,t){
 const {s,b,idx,time,on,f,show,focus,paper,rows}=cues(n,t),a=waterDefs;
 const cap=(v,y,z=42,c=green)=>tx(v,500,y,Math.min(z,915/units(v)),c);
 const M=(k,w,r,u)=>[[k,w,green],[r,' → '+u,red]],one=(k,v,c)=>[[k,v,c]];
 let j=n<5?0:n<9?1:n<11?2:n<17?3:n<20?4:n<24?5:n<27?6:n<32?7:n<37?8:n<41?9:10;
 let links=[],pic='',spec=[],w=470,size=43;
 const key=(...ks)=>links=ks.map(k=>typeof k==='string'?[k,k]:k);
 function verse(){
  let all=stanzas[j],ls=all.split(' '),start=all.indexOf(s),cur=start<0||idx<0?-1:start+idx;
  const z=ls.length===8?29:ls.length===6?32:36,dy=z*1.32,y=dy*ls.length+36;
  const hot=focus(links),at=hot?all.indexOf(hot):-1,role=j<=6?'池子':j<=8?'河流':'';
  let out=box(18,8,964,y-10,'#fff9ed','#f1dfbc',18),offset=0;
  const reading=cur>=0&&t<D[n].d-.05,linen=reading?all.slice(0,cur+1).split(' ').length-1:!reading&&start<0&&at>=0?all.slice(0,at+1).split(' ').length-1:-1;
  for(let i=0;i<ls.length;i++){
   const l=ls[i],cy=20+(i+.5)*dy,speaking=role&&!(i===1&&(j===1||j===7)),active=linen===i,x=163;
   if(active)out+=box(x-6,cy-z*.59,l.length*z+12,z*1.2,'#fff0b8','none',6)+line('M'+x+' '+(cy+z*.6)+'H'+(x+l.length*z),red,z*.08);
   if(speaking&&(!i||l.startsWith('“'))&&n!==5&&n!==27&&(n!==28||on('河流')))
    out+=tx(role,88,cy,30,j<7?green:blue);
   if(n===7&&i===2&&on('我'))out+=line('M'+(x+1.5*z)+' '+(cy+19)+' H149 V'+(y+11)+' L114 '+(y+129),green,2);
   if(n===8&&j===1&&i===4&&on('河流'))out+=line('M'+(x+4*z)+' '+(cy+20)+' L346 '+(y+145),blue,2);
   if(n===5&&l.startsWith('“'))out+=e(124,cy,8,8,green);
   if(active&&speaking)out+=e(138,cy,6.5,6.5,gold);
   out+=[...l].map((v,k)=>{
    let pos=offset+k,xx=x+(k+.5)*z,now=cur===pos,focusWord=(start<0||i===linen)&&at>=0&&pos>=at&&pos<at+hot.length;
    return tx(v,xx,cy,z,focusWord?red:ink)
   }).join('');
   if(j===10&&i%2===0&&(n===41&&on('才能')||n===42&&cur>=offset+2))out+=line('M'+(x+z*2)+' '+(cy+z*.43)+'l-6 10',red,3);
   offset+=l.length+1
  }
  if(n===27)out+=tx('我只在睡梦中推究哲理。',760,52,31,green)+line('M554 52h28',green,2);
  if(labels[n])out+=labels[n].split('|').map(v=>{
   let k=v.split(' ')[0],q=ls.findIndex(l=>l.includes(k)),col=labels[n].split('|').filter(a=>ls[q].includes(a.split(' ')[0]));
   let h=col.indexOf(v);
   return show(k,tx(v,col.length>1?764+h*131:844,20+(q+.5)*dy,Math.min(30,(col.length>1?121:246)/units(v)),red))
  }).join('');
  return [out,y+4,(linen===1&&(j===1||j===7))?0:j<=6?1:j<=8?2:0]
 }
 const W=(o={})=>waters(t,o),dry={clog:1,moss:1,reeds:1,dry:1};
 const contrast=(k1,k2)=>[one(k1,b[0]),one(k2,b[1])];
 const duo=(u,v)=>crop(u,0,0,660,136)+crop(v,0,143,660,136);
 const prompt=D[2].s;
 if(n===50)return done();
 if(n===1)return a+cap(b[0],53,61)+show('俄国',cap(b[1],123,34,ink))+crop(W(),160,150,680,249)+show('小星星',ring(350,41,22,24))+show('阅读提示',put(paper(prompt,[],false,34)[0],63,388,.86)+line('M61 398v137 M940 398v137',brown,3));
 if(n===2)return a+paper(prompt,[['分角色','分角色'],['观点','观点'],['结合','结合生活实际']])[0]+crop(W(),70,198,860,349);
 if(n===3)return a+crop(W({who:on('池子')&&!on('最后')?1:0}),36,147,928,377)+[266,716].map(x=>e(x,128,154,65,'white',blue,3)+e(x+31,213,13,10,'white',blue,2)).join('')+show('观点',tx('她们各怎么想？',266,128,37,green))+show('最后',tx('后来怎么样了？',716,128,37,green));
 if(n===4)return a+['滚滚滔滔','木筏','遵循','衰退'].map((v,i)=>{
   let y=76+i*128,k=['滔','筏','遵循','衰'][i];
   return [...v].map((c,r)=>tx(c,205+68*r,y,62,on(k)&&k.includes(c)?red:ink)).join('')+show(k,tx(b[0].split('　')[i].split(' ').slice(1).join(' '),672,y,54,green))
 }).join('');
 if(n===5&&!on('第一节')||n===37&&!on('第九节')){
  let list=n===5?D[5].b.split('\n')[0].split('　'):['⑨','⑩'];
  return a+list.map((l,i)=>put(box(0,0,211,238,'#fff9ed','#ecd4a3',12)+[...l].map((v,q)=>show(n===5?'空行':'后两节',tx(v,32,40+70*q,30,green))+rep(3,r=>line('M62 '+(26+16*r+70*q)+'h'+(118-r*13),'#c8bdaa',5))).join(''),n===5?38+i*237:259+i*253,20)).join('')+crop(W(),100,272,800,273)
 }
 if(n===14||n===44)return a+cap(sliceQuestion(n),200);
 if(n===29||n===30){
   return a+D[29].b.split('\n').map((v,i)=>tx(v,84,78+i*99,45,i===n-29?red:ink,'start')).join('')+crop(W({who:n-28}),60,222,880,329)
 }
 if(n===46)return a+cap(D[44].b.split('\n')[0],49,35)+[0,1].map(i=>show(i?'跳累了':0,rep(3,r=>put(calendar(i?(r?child(t,true):rope(false)):rope(false)),220+280*r,168+i*171,1.2)))).join('')+show('歇一歇',cap(b[0],494,46));
 if(n===47)return a+cap(b[0],64)+[0,1].map(i=>put(violin()+(i?rep(15,k=>e(k*8-39,-(k%4)*14-10,4,3,'#948e86')):line('M32 -74L-9 46',brown,4)),417,213+163*i,1.45)).join('')+rows([[['学会','我学会了……'],['好久','后来……'],['提醒','我明白了……']]],20,448,960,105,44,'center');
 if(n===48){
   return a+['会拉','好久','常用'].map((k,i)=>show(i?k:0,put(wash(0,0,86,88)+person()+put(violin(),-10,10,.55)+line('M'+(i===1?50:17+15*Math.sin(t*6))+' -33 l-8 72',brown,3)+(i===1?tx('？',51,-50,34,red)+ring(15,-6,17):''),184+i*312,207,1.68))).join('')+
    (on('你也')?cap(D[47].b.split('\n')[1],459):rows([[['会拉','会拉琴'],['好久',' → 久不练，'],['找不到','忘了怎么按'],['常用',' → 本领要常用常练。']]],25,374,950,139,42,'center'))
 }
 if(n===49)return a+crop(W({who:focus([['池子',1],['河流说',2],['却干',1],['本领',0]]),...(on('干了')?dry:{})}),133,0,734,289)+rows([[['池子','池子：'],['清闲','图清闲'],['干了',' → 枯干',red]],[['河流说','河流：'],['流动','不停地流'],['长流不断',' → 长流不断',red]],one('常用常练',b[2],green)],35,290,930,266,43,'block');
 let opts={};
 switch(n){
 case 5:spec=[one(0,'谁在问？')];break;
 case 6:opts.wave=f('滚滚滔滔');key('总是','滚滚滔滔','姐姐','疲劳');break;
 case 7:key('池子','河流','我','姐姐');spec=[M('池子','池子','对河流','对河流说'),[...M('我','我','池子#2','池子'),['姐姐','　姐姐 → ？']]];break;
 case 8:if(on('第二节')){j=2;opts.ship=1;opts.travel=.02}else{key(['是河流','姐姐'],'滚滚滔滔');opts.wave=1;spec=[M(0,'你、姐姐','河流','河流'),M('滚滚','滚滚滔滔','滚滚','水不停地向前涌')];w=400}break;
 case 9:{
   let k=on('还有')?'还有':on('一会儿#2')?'一会儿#2':'我总是';
   opts.ship=k==='还有'?3:k==='一会儿#2'?2:1;opts.travel=f(k,3.2);
   key('背着','驮着','木筏','小划子','小船');break
 }
 case 10:key(['木头','木筏'],'小划子','背着',['背上','背着'],'驮着');pic=on('背着')?duo(W({ship:1}),W({ship:2})):put(craft(on('小船')?3:2),324,139,2.6)+(on('小船')?'':ring(226,78,35));spec=[[['背着','背着货船 '],['第一声','bēi',red]],[['驮着','驮着木筏 '],['驮着','tuó',red]],[['背上','背上 '],['第四声','bèi',red]]];break;
 case 11:opts={ship:1,raft:true,think:on('换')};spec=['换'];break;
 case 12:opts={ship:1,think:!on('我的命运')};key('抛开','生涯','愁死啦','我的命运');break;
 case 13:key('愁死啦','这样的生涯','抛开','我的命运有多好');opts.ship=1;opts.raft=true;w=394;spec=[M('这样的','这样的生涯','天天','天天忙着运东西'),'我的命运'];break;
 case 16:opts={ship:1,think:on('想想')};spec=[one('池子','B 池子 ✓',green),one('发起愁',b[0])];break;
 case 17:pic=chart(0,false,false);spec=[one('第四节','④ 少了什么？'),one('第五节','⑤ 怎样过日子？')];break;
 case 18:key('蜿蜒','贯穿','行吟诗人','都是空的');pic=chart(f('蜿蜒',2.1),on('行吟'),false);break;
 case 19:key('蜿蜒','贯穿','行吟诗人',['在乎','都是空的']);pic=chart(f('地图',3),on('行吟'),!on('行吟'))+show('从一头',ring(59,143,20)+ring(524,100,20));spec=[M('蜿蜒','蜿蜒','蜿蜒','弯弯曲曲'),M('贯穿','贯穿','贯穿','从一头穿到另一头')];w=429;break;
 case 20:pic=on('第五节')?crop(W({who:1}),0,0,660,280,'0 44 328 236'):chart(1,true,false);spec=[0];break;
 case 21:key('安闲','贵妇人','鸭绒垫','树叶','轻轻摇荡');pic=crop(W({who:1,leaf:f('树叶',1.7)}),0,0,334,280,'0 20 330 260')+show('贵妇人',put(lady(),347,10));break;
 case 22:key(['池子','柔软的泥土'],['贵妇人','鸭绒垫']);pic=crop(W({who:1}),148,0,346,140,'0 65 330 212')+put(lady(),206,108,.76);w=306;size=36;
 spec=[one('把什么','① 把什么比作什么？',green),[['把池子','池子躺在泥里，'],['比作贵','好比贵妇人躺在鸭绒垫上。']], [['哪里','② 哪里像？',green],['身子','底下都很软。']], [['写出','③ 写出了什么？',green],['池子过','池子很舒服。']]];break;
 case 23:if(on('第六节')){j=6;opts.leaf=1}else{pic=duo(crop(W({ship:1}),0,0,660,280,'330 48 330 232'),crop(W({leaf:1}),0,0,660,280,'0 48 330 232'));spec=contrast('货船','树叶')}break;
 case 24:key('无忧无虑','任凭','推究哲理');opts={leaf:1,busy:on('人世间')};break;
 case 25:key('无忧无虑','任凭',['琢磨','推究哲理']);opts.leaf=1;spec=[M('无忧','无忧无虑','没什么','不操心'),M('任凭','任凭','不管','不管'),M('琢磨','推究哲理','琢磨','琢磨大道理')];w=395;break;
 case 26:key(['清闲','清闲'],['后引号','”']);opts.leaf=1;spec=[one('清闲自在',b[1]),one('第一节','①—⑥ 池子的话'),one('第一节','（第1节第2行是提示语）')];pic=W({leaf:1,who:1})+show('第一节',box(16,5,611,100,'white','#bedacf',14)+tx('池子对她的邻居河流说道，',310,30,34,green)+tx('②“　③“　④“　⑤“　⑥“',310,78,32,green)+line('M295 106L175 169',green));break;
 case 27:spec=[one('换谁','⑦ 谁在问？'),one('再找','哪一行说了规律？')];key(['反问','哲理']);opts.who=on('反问')?2:0;break;
 case 28:key('河流说道','流动','清洁','难道');break;
 case 31:if(on('第八节')){j=8;spec=[one('怎么做','⑧ 怎么做？以后呢？')]}else{key('流动','清洁');spec=[[['水要','水要'],['流动','流动',red],['才','才能保持'],['清洁','清洁',red]]]}break;
 case 32:key('遵循','安逸','源源不断','年年','利益','尊敬');opts={village:true,ship:1,travel:.18+.76*f('我用',6)};break;
 case 33:key('遵',['尊敬','尊'],['遵循#2','遵循'],['好处','利益'],['敬重','尊敬']);opts={village:true,dock:true,ship:on('运货')?1:0,busy:on('大家')};spec=[M('遵循','遵循','照着','照着做'),M('好处','利益','好处','好处'),M('尊敬','尊敬','敬重','敬重')];break;
 case 34:key(['安逸','不顾自身的安逸']);spec=[one('清闲',b[0]),[['河流','河流　'],['流动','让水流动，'],['帮忙','给人们带来好处。']]];opts.who=on('河流')?2:1;w=380;break;
 case 35:key('也许');spec=['也许'];break;
 case 36:key('奔流不息','遗忘',['提起','”']);spec=[one('提起','⑦⑧ 河流的话'),one('提起','（第7节第2行是提示语）')];break;
 case 37:spec=[one(0,b[0])];break;
 case 38:key('应验','长流不断','淤塞','青苔','芦苇','完全枯干');opts={clog:f('一年年',1.5),moss:f('青苔'),reeds:f('芦苇'),dry:f('完全',.72)};break;
 case 39:
  key('淤塞',['哪几个字','到头来']);
  pic=crop(W({only:'river'}),230,0,200,135,'311 45 348 235')+
      crop(W({...dry,dry:.52,only:'lake'})+ring(166,225,107,22),230,145,200,135,'0 45 348 235');
  spec=contrast('两种','两种');break;
 case 40:key('完全枯干',['到今天','长流不断'],'应验');opts=dry;spec=[M('河流','河流','到今天','长流不断'),M('池子','池子','池子','一年年淤塞，完全枯干'),M('应验','应验','应验','说的事成真了')];w=374;break;
 case 41:opts=dry;spec=['本领'];break;
 case 42:key('衰退','逐渐磨灭','懒惰','一无所为');pic=on('不利用')?put(rope(true),163,135,1.35)+put(rope(false),487,140,1.45):W(dry);break;
 case 43:key('才能',['退步','衰退'],['消失','逐渐磨灭'],['什么也','一无所为']);pic=put(rope(false),335,154,2.4);spec=[M('才能','才能','本领','本领'),M('退步','衰退','退步','变弱'),M('消失','逐渐磨灭','消失','慢慢消失'),M('什么也','一无所为','做不成','什么也没做成')];w=379;break
 }
 const [top,y,who]=verse(),h=548-y;
 if(!spec.length)w=977;
 if(!pic)pic=W({who,...opts});
 return a+top+crop(pic,11,y,w-5,h)+(spec.length?rows(spec,w+22,y,950-w,h,size,'block'):'')
}
