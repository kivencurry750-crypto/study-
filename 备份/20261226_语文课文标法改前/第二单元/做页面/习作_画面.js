// 第28页插画，用课本上的位置作坐标。全景和特写共享人物、物件、线的端点。
const skin='#ffdab7',hair='#43322f',rust='#975e4b',leaf='#8caa55',violet='#9073b7',denim='#466593';
const palette=grad('air','a7dce5 c9ebeb fffefa')+grad('lawn','abcf7b 71a667 daedbc')+grad('pink','de7172 f5b7bc')+grad('face','fff1d9 ffd1a7',true);
const thread='M449 526Q643 653 862 566',slant='M788 465Q702 638 586 713';
function face(x,y,s=1,r=0,girl=false){
 let pony=girl?p('M-18 -11Q-54 -35 -45 27Q-39 38 -55 42Q-24 50 -23 19Z',hair)+e(-32,-7,7,7,red):'';
 return put(pony+e(0,0,35,38,skin,rust,2)+p('M-30 18Q-53 -21 -18 -37Q11 -51 32 -24Q21 -25 18 -20Q8 -11 -11 -15L-17 5L-21 15Z',hair)+line('M-26 -20Q-18 -31 1 -32','#82625a',4)+e(-25,9,8,10,skin,rust,1.5)+
 (girl?line('M-8 -19Q5 -15 4 -7M11 -22Q17 -15 16 -9',hair,5):'')+
 [1,24].map(a=>e(a,2,3.2,5,hair)+e(a-1,0,1,1,'white')+line('M'+(a-5)+' -7q5 -4 9 -1',hair,2)).join('')+e(-6,13,8,4,'#f7a58e')+e(29,11,5,3,'#f7a58e')+p('M6 18q9 3 17 -1q-8 14 -17 1Z','#bf5c53','#973f36',1.5),x,y,s,r)
}
function hand(x,y,r=0){return put(e(0,0,11,12,skin,rust,1.5)+rep(3,i=>line('M-1 '+(-6+i*5)+'l9 2','#bc8163',1.2))+e(-6,-6,5,5,skin),x,y,1,r)}
function spool(x,y,s=1){
 return put(line('M0 -26V31','#97603a',6)+box(-10,-19,20,24,'#f6eed6','#876655',2)+rep(6,i=>line('M-10 '+(-16+i*3.6)+'q9 3 20 0','#b4aba1',1.7))+line('M-12 -20H12M-12 6H12','#b78752',5),x,y,s,13)
}
function shoe(x,y,r=0,c='#f7f6ed'){
 return put(p('M-36 2Q-35 -9 -16 -10L-8 -19L13 -16L16 4H-36Z',c,'#765744',2)+line('M-33 4H14','#b78c66',5)+line('M-17 -10l8 3M-11 -14l8 3','#adb6bb',3),x,y,1,r)
}
function runner(){
 return e(365,807,78,10,'#396851','none',0,.23)+line('M360 650L359 717L430 706','#354f77',34)+shoe(436,712,79)+line('M390 647L378 712L374 789','#354f77',36)+line('M390 647L378 712L374 789',denim,30)+shoe(371,795,12)+
 line('M382 558Q423 564 447 526','#3f5473',24)+rep(7,i=>put(line('M0 -10v20','#fffef1',4),403+5.8*i,555-1.6*i-i*i*.36,1,-18-i*4))+hand(449,526)+
 p('M333 556L403 541L408 570L394 574L407 644Q378 678 337 665L323 611L294 617Q294 575 333 556Z',leaf,'#53613d',2.5)+line('M339 662Q367 670 403 644','#fff',7)+line('M328 567q20 22 36 -7','#e4eac3',5)+e(343,552,17,16,skin)+face(334,519,1.04,-9)+
 line('M308 622Q314 651 359 600','#354969',22)+rep(8,i=>put(line('M0 -9v18','white',4),312+i*6,628+2*i-.76*i*i,1,-19-i*4))+line('M370 582Q432 590 446 527','#74716a',1.7)+spool(364,588)+hand(358,603,20)
}
function swallow(){
 return put([-1,1].map(k=>g(p('M-2 -13Q27 -21 92 -23Q70 32 18 17L4 5Z','#437861',hair,2.7)+p('M20 5L78 -2Q55 29 18 16Z','white',hair,1.8)+rep(5,i=>line('M'+(24+i*10)+' 3l6 '+(15-i*1.9),hair,2))+
 rep(7,i=>put(e(0,-9,5,10,'#ba4845','#fff2dc',1.5),37,-6,1,i*360/7))+e(37,-6,4,4,'#ffe3ac'),'scale('+k+' 1)')).join('')+
 p('M-12 6L-43 84L0 51L48 86L12 5Z',hair)+p('M-24 47L-32 69L0 42L35 70L25 48Z','#dd6b54')+e(0,-20,20,34,hair)+e(0,-8,17,27,'#fffdf5')+p('M-13 -47Q0 -55 14 -46L0 -37Z',red)+[-9,9].map(x=>e(x,-35,6,6,'white')+e(x,-34,3,3,ink)).join('')+p('M-5 -29H5L0 -23Z',gold),877,551,1, -4)
}
function lifter(){
 return e(871,794,64,9,'#3f6948','none',0,.2)+line('M866 674L852 728L853 780M880 674L886 738L893 780','#946442',22)+put(shoe(0,0,0,denim),853,786,.72)+put(shoe(0,0,0,denim),895,786,.72)+swallow()+
 p('M853 629L840 610L842 573L856 572L865 619L885 620L899 574H913L916 610L900 638L895 688L844 687Z',violet,'#584571',2.5)+line('M852 676l39 -6','#b8a2d1',4)+face(877,601,.595,8)+hand(849,573,-88)+hand(907,571,76)
}
function butterfly(){
 return put([-1,1].map(k=>g(p('M0 1Q13 -62 72 -50Q99 -40 74 -3L47 15Q76 54 36 60Q12 61 0 20Z','#f9daad','#974345',4)+p('M0 2Q11 -46 47 -47Q24 -20 35 -16L14 5Z','#ce4954')+
 rep(6,i=>put(e(0,0,8,5,i%2?'#548794':'#c06078','#fff8de',1.5)+e(17,0,6,4,i%2?'#d37072':'#486d7e'),42+7*Math.sin(i*.7),-40+i*9,1,-20+i*8))+
 rep(5,i=>put(e(0,0,5,9,i%2?'#bd4951':'#528b91','#fffcdd',2),14+i*9,19+12*Math.sin(i*.7),1,16*i))+
 line('M0 -13q8 -38 23 -40',hair,2.4),'scale('+k+' 1)')).join('')+
 e(0,8,8,39,'#9f393b')+rep(6,i=>line('M-6 '+(i*9-10)+'l6 -4l6 4','white',2))+e(0,-21,11,11,'#cf4c4b')+[-5,5].map(x=>e(x,-22,4,4,'#fff5c9')+e(x,-22,2,2,ink)).join(''),201,623,1,-8)
}
function girl(){
 return e(208,809,64,10,'#285c46','none',1,.18)+line('M193 706L233 780M223 706L204 793','#674e4a',23)+put(shoe(0,0,0,'#de5f55'),235,786,.78,-37)+put(shoe(0,0,0,'#de5f55'),207,801,.9,16)+
 p('M168 706L178 623L144 647Q116 643 154 596L189 569L219 569Q262 582 275 618L250 634L268 712Q211 748 164 716Z',pigment('pink'),'#a65857',2)+face(197,537,.95,-9,true)+butterfly()+hand(141,641,-75)+hand(268,619,84)
}
function distant(){
 return e(636,779,54,5,'#698761')+line('M578 733l11 23M577 732l-2 13l10 12','#534644',7)+line('M579 735L575 721','#547bad',14)+e(574,714,7,7,hair)+e(577,715,5,5,skin)+line('M579 724l7 -11','#5277a1',5)+e(586,713,3,3,skin)+
 [0,1].map(i=>put(line('M-4 -33L-3 -3h4M6 -34L8 -3h5','#3e3b46',8)+line('M0 -38v-27',i?'#818892':'#bf5a51',22)+e(0,-78,9,11,hair)+e(6,-77,5,8,skin)+(i?line('M6 -65l14 -8l7 -11','#818892',7)+line('M27 -84l1 -5',skin,4):e(-7,-72,6,11,hair)),622+28*i,777,i?1.1:.95)).join('')
}
const triangle=p('M758 449L770 408L829 425Z','#c53d3a','#893f46',2)+p('M770 408L793 437L779 442Z','#71956c')+p('M770 408L811 431L793 437Z','#ffca7f')+line('M759 449Q764 461 788 465M829 425Q843 436 854 452','#b84c54',3);
function meadow(kind){
 let sky=box(30,180,1000,704,pigment('air'),'none',0)+[[229,305],[596,327],[896,338]].map(([x,y])=>put(e(0,0,120,23,'#fff')+e(-42,-22,48,37,'#fff')+e(19,-34,53,46,'#fff')+e(65,-9,40,26,'#fff'),x,y)).join('')+p('M30 788Q454 733 1030 777V884H30Z',pigment('lawn'))+rep(80,i=>put(line('M-5 -4L0 0L3 -7',i%3?'#88b674':'#cee19c',2),50+i*12,805+i*27%65));
 if(kind==='far')return sky+triangle+line(slant,'#6a7880',2.1)+distant();
 if(kind==='pair')return sky+runner()+lifter()+line(thread,'#535b6a',2.5);
 return sky+triangle+line(slant,'#67777b',2.2)+distant()+girl()+runner()+lifter()+line(thread,'#5d5860',2.5)
}
function landscape(kind='all',marks='',Y=18,H=425,X=20,W=960){
 let [x,y,w,h]={all:[40,206,980,672],near:[67,448,945,393],pair:[273,451,724,396],far:[527,378,362,425],family:[539,641,164,161]}[kind],scale=Math.min(W/w,H/h);
 return '<svg x="'+(X+(W-scale*w)/2)+'" y="'+(Y+(H-scale*h)/2)+'" width="'+scale*w+'" height="'+scale*h+'" viewBox="'+[x,y,w,h].join(' ')+'" style="overflow:hidden;border-radius:14px">'+meadow(kind)+marks+'</svg>'
}
function blankBook(x,y,s){
 return put([-1,1].map(k=>g(p('M0 0Q66 -29 183 -5V225Q83 211 0 237Z','#fffef9','#a28d6c',4)+(k<0?rep(7,i=>line('M22 '+(27+i*26)+'q40 -10 129 -10','#ccd6d8',4)):''),'scale('+k+' 1)')).join(''),x,y,s)
}
function bubble(x,y,w,h){
 return g(box(x,y,w,h,'#fffdf4',green,23,3),'',1,'stroke-dasharray="10 8"')
}
const tracePath=(path,v)=>'<path d="'+path+'" pathLength="1" stroke-dasharray="'+v+' 1" stroke-width="6" stroke="'+red+'" fill="none"/>';
function frame(n,t){
 let {b,on,f,idx,time,show,paper,rows,focus}=cues(n,t);
 if(questions[n])return center(b[0],262);
 let base='<defs>'+palette+'</defs>',bottom=(k=0,z=43)=>show(k,center(b[0],498,z,green)),all=(a='')=>landscape('all',a),near=(a='')=>landscape('near',a),pair=(a='')=>landscape('pair',a),alone=(marks='')=>put(runner()+marks,-222,-555,1.3);
 let first=()=>pageTitle(b[0].split('　'),28,on('翻到'),on('看图画')?2:0);
 if(n===1)return on('写一写')?base+all()+bottom():first();
 if(n===2)return base+landscape('all','',78,342,24,501)+blankBook(751,104,1.1)+bottom('你能');
 if(n===3)return base+all(pointer(644,377))+words(B(3),40,497,920,42,on('介绍')?'介绍给大家':'','middle',idx);
 if(n===4)return base+landscape('all','',14,216)+center(b[0],276,41)+pointer(125,277,180)+show('两个问题',tx('◇',139,378,49,green)+tx('◇',139,476,49,green))+show('第一个',tx(B(5),189,378,46,green,'start'));
 if(n===5||n===10)return base+all()+words(B(n),33,495,934,43,n===10?focus([['分别','分别'],['可能','可能']]):[],'middle',idx);
 if(n===6||n===7){
  let marks=n===6?show('近处#2',[[201,657,111,177],[372,644,109,190],[879,654,127,175]].map(a=>ring(...a)).join('')):focus([['脚底',pointer(542,813)],['白云',pointer(600,366,90)],['风筝',pointer(831,411,-30)]]);
  return base+(n===6&&on('远处还')?landscape('family','',18,361):landscape('all',marks,18,361))+rows(n===6?['近处#2','远处还']:[[['脚底','在哪儿'],['草地',' → 草地上']],[['大伙儿','做什么'],['放风筝',' → 放风筝']]],65,387,870,158,43,'block')
 }
 if(n===8||n===43)return base+all()+bottom(n===8?0:'草地');
 if(n===9||n===31||n===44)return base+landscape('near','',18,355)+rows(n===9?['三个','谁在跑']:n===31?['手上','心里话']:['手上','再添'],58,375,884,172,43,'block');
 if(n===11||n===12||n===32||n===33){
  let a=n===11?show('手里',pointer(447,503,-90)):n===12?tracePath(thread,f('先往下',time('燕子')-time('先往下')))+show('燕子',ring(876,562,109,85)):n===32?pointer(744,423,180):tracePath(slant,f('顺着',time('孩子')-time('顺着')))+show('大人',pointer(694,680,-33));
  return base+all(a)+(n===12?rows([[ [0,'绿衣男孩手里的线'],['燕子',' → 燕子风筝',red] ]],40,457,920,87,46,'center'):n===33?rows([[['远处','远处　孩子放风筝'],['大人','，大人指着天空']]],45,457,910,87,43,'center'):bottom())
 }
 if(n===13)return base+(on('牵线')?put(runner(),67,-535,1.19):pair(panelOutline(284,463,697,365)))+bottom('两个男孩');
 if(n>=14&&n<=17){
  let marks=n===14?focus([['两只手',ring(358,604,19)+ring(450,526,18)],['脸',ring(335,517,48)]]):n===15?focus([['一只手',pointer(383,605)],['另一只',pointer(465,524,-40)],['小轴',ring(364,586,24,34)]]):n===16?focus([['脚',pointer(406,789)],['头却',pointer(391,511)],['你能','']]):'';
  let img=base+alone(marks);
  if(n===14)return img+rows(['两只手','脸'],425,70,535,387,44,'block');
  if(n===15)return img+rows(['一只手','另一只'],404,66,560,182,48,'block')+show('小轴',e(678,389,110,109,'#fff8eb','#e6bf88',3)+spool(679,378,3.15));
  if(n===16)return img+show('你能',center(b[0],256,51,green,673,533));
  return img+words(b[0],405,268,567,39,[on('跑')?'跑':'',on('回头')?'回头看':''])+show('跑',arrowLine('M620 303Q571 451 295 470',295,470,174))+show('回头',arrowLine('M761 231Q603 71 286 111',286,111,172))
 }
 if(n===20)return base+tx('✓',65,55,44,green)+words(B(18).split('\n')[2],106,55,855,38,[on('双手')?'双手':'',on('举过')?'举过头顶':''])+put(lifter()+show('双手',ring(850,572,18)+ring(907,572,18))+show('举过头顶',arrowLine('M833 637L833 564',833,564,-90)+arrowLine('M927 637L927 564',927,564,-90)),-843,-488,1.26)+rows([[['双手','双手'],['举过头顶',' → 举过头顶',red]]],480,140,481,326,47,'center');
 if(n>=21&&n<=27){
  let both=base+landscape('pair',n===23?show('举得',pointer(838,573,180)):n===25?show('弯弯',line(thread,red,5)):'',135,392);
  if(n===21)return both+bubble(56,29,171,85)+bubble(779,29,171,85)+words(b[0],234,73,532,45,on('可能')?'可能':'');
  if(n===22)return base+pair()+bottom('松手');
  if(n===23)return both+show('我猜',bubble(325,24,624,94)+tx('我猜，',430,71,40,green))+show('也许',tx('他在问：',562,71,38))+show('现在',tx('“现在放手吗？”',778,71,38));
  if(n===24)return both+bubble(548,23,388,91)+center(b[0],69,39,ink,742)+bubble(51,23,317,91)+show('换你',tx(b[1],211,69,40,green));
  if(n===25)return base+landscape('pair',show('弯弯',line(thread,red,5)),122,341)+bubble(61,20,875,83)+show('再等等',center(b[0],63,39))+show('弯弯',center(b[1],505,43,green));
  if(n===26)return base+pair()+center(b[0],495,42,green,314)+tx('“　　　　　”',733,496,38);
  let len=Math.max(0,Math.min(11,idx-D[n].s.indexOf('穿')+1));
  return base+pair()+tx(b[0].split('：')[0].slice(0,len),86,493,46,ink,'start')+show('冒号',tx('：',612,493,46,red))+show('双引号',tx('“……”',727,493,46,red))
 }
 if(n===28||n===29){
  let a=n===29,one=a&&on('捧在'),two=a&&on('举过');
  return base+put(girl()+(a&&on('花纹')&&!one?ring(247,598,31,36):'')+(one?dash('M106 631H294',red,5):''),62,-355,.765)+put(lifter()+(two?dash('M784 570H961',red,5):''),-490,-110,.802)+(a?rows(['捧在','举过'],412,22,520,509,50,'block'):center(b[0],268,49,green,663,575))
 }
 if(n===30)return base+landscape('near','',139,327)+bubble(109,28,408,84)+e(138,130,10,10,'#cde2d8')+bottom('你觉得');
 if(n===34)return base+landscape('all','',14,355)+rows(['远处','近处'],55,380,890,165,42,'block');
 if(n===35||n===36)return base+landscape('all','',19,386)+words(b[0],35,485,930,42,n===35?'写的时候':focus([['看到','看到的'],['想到','想到的']]),'middle',n===36?idx:-1);
 if(n===39)return base+tx('✓',82,63,47,green)+tx(B(37).split('\n')[1],146,63,40,ink,'start')+put(girl(),-19,-528,1.29)+show('蝴蝶风筝',arrowLine('M426 225L357 250',357,250,160)+center(b[0],213,41,ink,695,525))+show('盼着',bubble(425,321,529,119)+center(b[1],380,41,green,690,499));
 if(n===40)return base+landscape('all','',30,375,45,683)+put(e(0,0,51,56,skin)+e(-11,-17,48,46,hair)+e(10,4,13,15,skin)+e(39,8,4,6,ink)+p('M-71 150V95Q0 15 62 105V150Z','#6c94b8'),837,201)+words(b[0],34,461,932,43,focus([['整幅','整幅图'],['背对','近处'],['听完','远处']]))+rep(3,i=>line('M'+(201+239*i)+' 520h132','#9baba7',3));
 if(n===41)return words(b[0],42,267,916,59,on('他举着')?['他','他#2']:[]);
 if(n===42){
  let left=on('穿紫'),right=on('穿绿');
  return words(b[0],57,105,886,42,['他','他#2'],'start')+show('换成',words((left?'穿紫衣服的男孩':'他')+'举着风筝，'+(right?'穿绿衣服的男孩':'他')+'在前面跑。',57,237,896,37,['穿紫衣服的男孩','穿绿衣服的男孩'],'start'))+show('这下',[violet,leaf].map((c,i)=>put(p('M-66 -39L-27 -59Q0 -25 27 -59L66 -39L86 -2L58 12L43 -6V65H-43V-6L-58 12L-86 -2Z',c,'#514645',3),258+i*435,411)).join(''))
 }
 if(n===45)return base+all(focus([['天上',pointer(739,421,180)],['地上',pointer(698,708)],['暂停','']]))+bottom('远处');
 if(n===46)return base+landscape('all','',16,268)+panel(128,397,748,114,'#edf2ee')+pointer(116,450,180)+center(b[0],337,45,green);
 if(n===47)return base+paper(B(n),[['图画','图画的内容是不是介绍清楚了？'],['有没有','有没有错别字？'],['修改','修改习作']])[0]+blankBook(500,278,1);
 if(n===48)return base+panel(42,61,540,433)+center(b[0],137,45,green,314)+line('M77 285H552','#a3beb7',2)+tx('捧着风筝',187,247,46)+show('对照图',put(girl()+ring(141,642,19)+ring(268,618,19),508,-590,1.32))+show('补进去',center(b[1],393,44,red,312));
 if(n===49)return on('改好')?blankBook(264,143,1.18)+blankBook(740,143,1.18):panel(74,82,852,393)+tx('风筝',293,272,95)+show('筝”',tx('筝',696,270,259)+show('竹字头','<clipPath id="bamboo"><rect x="520" y="112" width="320" height="101"/></clipPath>'+g(tx('筝',696,270,259,red),'',1,'clip-path="url(#bamboo)"')));
 return center(b[0],277)
}
const panelOutline=(x,y,w,h)=>box(x,y,w,h,'none',red,19,5);

