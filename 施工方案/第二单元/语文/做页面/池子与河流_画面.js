// 诗句按课本分行。第 8 节的末两行接在同一张板上。
const stanzaIds=[[],[6],[9],[12],[18],[21],[24],[28],[32,36],[38],[42]];
const poemNumbers=stanzaIds.flat();
const stanzas=stanzaIds.map((ids,j)=>j===1?D[6].b:ids.map(i=>D[i].b).join(' '));
const cleanVerse=s=>s.replace(/[“”\s]/g,'');
function readingLine(n,t){
 const j=stanzaIds.findIndex(ids=>ids.includes(n)),ids=stanzaIds[j];
 const before=ids.slice(0,ids.indexOf(n)).map(i=>cleanVerse(D[i].s)).join('');
 const r=D[n];
 let idx=r.c.findLastIndex(a=>a<=t);
 // 闭引号和行末停顿留给上一行，等下一行第一个字响起才换角色。
 while(idx>0&&/[“”\s]/.test(r.s[idx]))idx--;
 const pos=before.length+cleanVerse(r.s.slice(0,Math.max(0,idx))).length;
 const lines=stanzas[j].split(' ');
 let end=0;
 for(const [k,v] of lines.entries()){
   end+=cleanVerse(v).length;
   if(end>pos)return [j,k]
 }
 return [j,lines.length-1]
}
// 这一行是谁说的：池子绿、河流蓝、讲故事的人棕。
function speaker(j,k){
 if(j>=9||k===1&&(j===1||j===7))return ['讲故事的人','#755338'];
 return j<7?['池子',green]:['河流',blue]
}
// 小题只截取同一幅图中的河道或池塘。
function problem(n){
 if(n===14)return {title:sliceQuestion(14),options:D[14].b.split('　'),
  pics:[190,4].map(x=>'<svg width="400" height="220" viewBox="'+x+' '+(x===4?91:102)+' 174 108" style="overflow:hidden">'+u('art-'+pictures[1],180,120,.6)+'</svg>')};
 return {title:'<span>'+sliceQuestion(44).replace('。','。<br>')+'</span>',options:D[44].b.split('\n')}
}
const sliceQuestion=n=>D[n].s.slice(D[n].s.indexOf('。')+1);
const labels={9:'背 bēi|驮 tuó|筏 fá',12:'抛 pāo|涯 yá|愁 chóu',18:'蜿蜒 wān yán|贯 guàn',21:'妇 fù|垫 diàn|胸膛 xiōng táng',24:'忧 yōu|虑 lǜ|凭 píng|哲 zhé',32:'遵循 zūn xún|逸 yì|尊 zūn',36:'遗 yí',38:'应验 yìng yàn|淤塞 yū sè|芦苇 lú wěi',42:'衰 shuāi|逐 zhú|惰 duò'};
function frame(n,t){
 const {s,b,idx,time,on,show,focus,paper,rows,age,alive,photo,strip}=lesson(n,t);
 if(n===38||n===39)return pondStory(n,t);
 if(poemNumbers.includes(n))return readPoem(n,t);
 if(n===3||n===26||n===34||n===40)return questionsBoard(n,t);
 if(n>=102)return beforePoem(n,t);
 const cap=(v,y,z=42,c=green)=>tx(v,500,y,Math.min(z,915/units(v)),c);
 const M=(k,w,r,u)=>[[k,w,green],[r,' → '+u,red]],one=(k,v,c)=>[[k,v,c]];
 let j=n<5?0:n<9?1:n<11?2:n<17?3:n<20?4:n<24?5:n<27?6:n<32?7:n<37?8:n<41?9:10;
 let links=[],spec=[],w=470,size=43;
 const key=(...ks)=>links=ks.map(k=>typeof k==='string'?[k,k]:k);
 function verse(){
  let all=stanzas[j],ls=all.split(' '),start=all.indexOf(s),cur=start<0||idx<0?-1:start+idx;
  const z=ls.length===8?29:ls.length===6?32:36,dy=z*1.32,y=dy*ls.length+36;
  const hot=alive?focus(links):null,at=hot?all.indexOf(hot):-1,role=j<=6?'池子':j<=8?'河流':'';
  let out=box(18,8,964,y-10,'#fff9ed','#f1dfbc',18),offset=0;
  const reading=cur>=0&&t<D[n].d-.05,linen=reading?all.slice(0,cur+1).split(' ').length-1:!reading&&start<0&&at>=0?all.slice(0,at+1).split(' ').length-1:-1;
  for(let i=0;i<ls.length;i++){
   const l=ls[i],cy=20+(i+.5)*dy,speaking=role&&!(i===1&&(j===1||j===7)),active=linen===i,x=163;
   if(active)out+=box(x-6,cy-z*.59,l.length*z+12,z*1.2,'#fff0b8','none',6)+line('M'+x+' '+(cy+z*.6)+'H'+(x+l.length*z),red,z*.08);
   if(speaking&&(!i||l.startsWith('“'))&&n!==5&&n!==27&&(n!==28||on('河流')))
    out+=tx(role,88,cy,30,j<7?green:blue);
   if(n===5&&l.startsWith('“'))out+=e(124,cy,8,8,green);
   if(active&&speaking)out+=e(138,cy,6.5,6.5,gold);
   out+=[...l].map((v,k)=>{
    let pos=offset+k,xx=x+(k+.5)*z,focusWord=(start<0||i===linen)&&at>=0&&pos>=at&&pos<at+hot.length;
    const dt=focusWord?age(links.findLast(([k])=>on(k))[0]):-1;
    return tx(v,xx,cy,focusWord?z*(1.06+.1*flash(dt)):z,focusWord?red:ink)
   }).join('');
   if(j===10&&i%2===0&&(n===41&&on('才能')||n===42&&cur>=offset+2))out+=line('M'+(x+z*2)+' '+(cy+z*.43)+'l-6 10',red,3);
   offset+=l.length+1
  }
  if(n===27)out+=tx('我只在睡梦中推究哲理。',760,52,31,green)+line('M554 52h28',green,2);
  return [out,y+4]
 }
 const lake=[95,143,76,29],river=[274,166,51,40],ship=[285,166,27,16,-24],raft=[264,135,30,8,19],boat=[230,118,12,6,-18];
 const poet=[282,133,41,91],map=[137,111,81,56,32],lady=[174,127,94,42,-27],leaf=[139,160,27,12,14];
 const pond=[94,140,79,32],player=[94,125,68,103],violin=[271,139,74,32,16];
 const prompt=D[2].s;
 if(n===50)return done();
 if(n===1)return cap(b[0],83,72)+show('俄国',cap(b[1],161,39,ink))+picture(1,120,192,760,355);
 if(n===2)return paper(prompt,[['分角色','分角色'],['观点','观点'],['结合','结合生活实际']])[0]+picture(1,70,198,860,349);
 if(n===5&&!on('第一节')||n===37&&!on('第九节')){
  let list=n===5?D[5].b.split('\n')[0].split('　'):['⑨','⑩'];
  return list.map((l,i)=>put(box(0,0,211,238,'#fff9ed','#ecd4a3',12)+[...l].map((v,q)=>show(n===5?'空行':'后两节',tx(v,32,40+70*q,30,green))+rep(3,r=>line('M62 '+(26+16*r+70*q)+'h'+(118-r*13),'#c8bdaa',5))).join(''),n===5?38+i*237:259+i*253,20)).join('')+photo(n===5?1:8,100,272,800,273)
 }
 if(n===14||n===44)return cap(sliceQuestion(n),200);
 if(n===46)return cap(D[44].b.split('\n')[0],53,35)+photo(11,16,108,454,316,[['再也不练',violin],['接着练',player]])+
   rows([one('怕累','怕累 → 再也不练'),one('跳累了','跳累了 → 歇一歇'),one('明天','明天 → 接着练')],486,106,492,321,43,'block')+
   show('歇一歇',cap(b[0],490,46));
 if(n===47)return cap(b[0],54)+photo(11,100,94,800,342,[['学会',player],['好久',violin]])+
   rows([[['学会','我学会了……'],['好久','后来……'],['提醒','我明白了……']]],20,440,960,105,44,'center');
 if(n===48)return photo(11,85,15,830,366,[['会拉',player],['好久',violin],['手指',[148,129,15,16]],['常用',null]])+
   (on('你也')?cap(D[47].b.split('\n')[1],459):rows([[['会拉','会拉琴'],['好久',' → 久不练，'],['找不到','忘了怎么按'],['常用',' → 本领要常用常练。']]],25,391,950,139,42,'center'));
 if(n===49)return strip([1,10,11],['池子','后来','本领'],10,252)+rows([[['池子','池子：'],['清闲','图清闲'],['干了',' → 枯干',red]],[['河流说','河流：'],['流动','不停地流'],['长流不断',' → 长流不断',red]],one('常用常练',b[2],green)],35,277,930,270,43,'block');

 // 讲词时保留本节画面。比喻和对照另排两图，避免切回上一幕。
 let pair=null;
 switch(n){
 case 5:spec=[one(0,'谁在问？')];break;
 case 7:key('池子','河流','我','姐姐');spec=[M('池子','池子','对河流','对河流说'),[...M('我','我','池子#2','池子'),['姐姐','　姐姐 → ？']]];break;
 case 8:if(on('第二节'))j=2;else{key(['是河流','姐姐'],'滚滚滔滔');spec=[M(0,'你、姐姐','河流','河流'),M('滚滚','滚滚滔滔','滚滚','水不停地向前涌')];w=400}break;
 case 10:key(['木头','木筏'],'小划子','背着',['背上','背着'],'驮着');spec=[[['背着','背着货船 '],['第一声','bēi',red]],[['驮着','驮着木筏 '],['驮着','tuó',red]],[['背上','背上 '],['第四声','bèi',red]]];break;
 case 11:spec=['换'];break;
 case 13:key('愁死啦','这样的生涯','抛开','我的命运有多好');w=394;spec=[M('这样的','这样的生涯','天天','天天忙着运东西'),'我的命运'];break;
 case 16:spec=[one('池子','B 池子 ✓',green),one('发起愁',b[0])];break;
 case 17:spec=[one('第四节','④ 少了什么？'),one('第五节','⑤ 怎样过日子？')];break;
 case 19:key('蜿蜒','贯穿','行吟诗人',['在乎','都是空的']);spec=[M('蜿蜒','蜿蜒','蜿蜒','弯弯曲曲'),M('贯穿','贯穿','贯穿','从一头穿到另一头')];w=429;break;
 case 20:if(!on('第五节'))j=4;spec=[0];break;
 case 22:key(['池子','柔软的泥土'],['贵妇人','鸭绒垫']);pair=[6,5];w=481;size=36;spec=[one('把什么','① 把什么比作什么？',green),[['把池子','池子躺在泥里，'],['比作贵','好比贵妇人躺在鸭绒垫上。']], [['哪里','② 哪里像？',green],['身子','底下都很软。']], [['写出','③ 写出了什么？',green],['池子过','池子很舒服。']]];break;
 case 23:if(on('第六节'))j=6;else{pair=[2,6];spec=[one('货船',b[0]),one('树叶',b[1])]};break;
 case 25:key('无忧无虑','任凭',['琢磨','推究哲理']);spec=[M('无忧','无忧无虑','没什么','不操心'),M('任凭','任凭','不管','不管'),M('琢磨','推究哲理','琢磨','琢磨大道理')];w=395;break;
 case 27:spec=[one('换谁','⑦ 谁在问？'),one('再找','哪一行说了规律？')];key(['反问','哲理']);break;
 case 31:if(on('第八节')){j=8;spec=[one('怎么做','⑧ 怎么做？以后呢？')]}else{key('流动','清洁');spec=[[['水要','水要'],['流动','流动',red],['才','才能保持'],['清洁','清洁',red]]]}break;
 case 33:key('遵',['尊敬','尊'],['遵循#2','遵循'],['好处','利益'],['敬重','尊敬']);spec=[M('遵循','遵循','照着','照着做'),M('好处','利益','好处','好处'),M('尊敬','尊敬','敬重','敬重')];break;
 case 35:key('也许');spec=['也许'];break;
 case 37:spec=[one(0,b[0])];break;
 case 39:key('淤塞',['哪几个字','到头来']);pair=[9,10];spec=[one('两种',b[0]),one('两种',b[1])];break;
 case 41:spec=['本领'];break;
 case 43:key('才能',['退步','衰退'],['消失','逐渐磨灭'],['什么也','一无所为']);spec=[M('才能','才能','本领','本领'),M('退步','衰退','退步','变弱'),M('消失','逐渐磨灭','消失','慢慢消失'),M('什么也','一无所为','做不成','什么也没做成')];w=379;break;
 }
 let id=j===10?11:j,start=0;
 if(n===37)id=8;
 const spots={
  7:[['池子',lake],['河流',river],['我',lake],['姐姐',river]],
  8:j===1?[['是河流',river]]:[],
  10:[['木头',raft],['小划子',boat],['背着',ship],['驮着',raft]],
  16:[['货船',[179,123,95,45]]],
  19:[['地图',map],['行吟诗人',poet]],
  33:[['运货',[271,171,27,14,-26]],['大家',[112,125,90,52]]],
  43:[['本领',player],['不用',violin]]
 };
 const marks=spots[n]||[];
 const [top,y]=verse(),h=548-y;
 if(!spec.length)w=977;
 let pic;
 if(pair){
  const triggers=n===22?['把池子','比作贵']:n===23?['货船','树叶']:['淤塞','两种'];
  const current=alive?triggers.findLastIndex(on):-1;
  pic=pair.map((num,i)=>picture(num,9+i*w/2,y,w/2-4,h,i===current?({2:ship,5:lady,6:leaf,9:pond,10:pond})[num]:null,i===current?age(triggers[i]):-1)).join('')
 }else pic=photo(id,11,y,w-5,h,marks,start);
 return top+pic+(spec.length?rows(spec,w+22,y,950-w,h,size,'block'):'')
}

function beforePoem(n,t){
 const {on,show,age,paper}=lesson(n,t);
 if(n===106)return tx('阅读提示',500,66,57,green)+put(paper(D[2].s,[],false,41)[0],0,117)+
   show('想一想',tx('书上要咱们做什么？',500,467,49,green));
 const cards=[
  ['滚滚滔滔','gǔn gǔn tāo tāo','水又大又急','一个劲儿往前流'],
  ['木筏','mù fá','木头并排扎起来','能在水上漂'],
  ['遵循','zūn xún','两个前鼻音','照着做'],
  ['衰退','shuāi tuì','一点点变弱、变差','']
 ],j=n-102;
 const deck=cards.map(([word,py],i)=>{
  const lit=i===j,scale=lit?1.06+.045*flash(age(word)):1;
  return put(box(-201,-57,402,114,lit?'#fff0b8':'#f7fbf6',lit?gold:'#cde0cf',16,lit?4:2)+
    tx(word,0,15,53,lit?red:ink)+(i<=j?tx(py,0,-30,28,green):''),247,81+132*i,scale)
 }).join('');
 const art=j===0?picture(7,476,37,504,328):j===1?
  '<svg x="486" y="41" width="485" height="300" viewBox="205 98 116 72" style="overflow:hidden">'+u('art-'+pictures[2],180,120,.6)+'</svg>':
  j===2?picture(8,474,30,510,320):picture(11,474,30,510,320);
 const lines=cards[j].slice(2).map((v,i)=>v?show(v,tx(v,731,404+i*76,Math.min(50,480/v.length),green)):'').join('');
 return deck+art+lines
}

function questionsBoard(n,t){
 const {on}=lesson(n,t);
 const prompts=['池子怎么想？','河流怎么想？','最后谁还在流，谁却干了？'];
 const step=[3,26,34,40].indexOf(n);
 const answers=['清闲自在最好。','一直流动，给人们帮忙，才值得高兴。','河流长流不断，池子完全枯干。'];
 if(n===34&&!on('池子'))return picture(8,100,32,800,368)+tx('安逸　就是舒服自在',500,478,55,green);
 const keys=step?[0,'清闲自在','流动','完全枯干']:['第一','第二','第三'];
 const active=step?step-1:keys.findLastIndex(on);
 const heading=n===3?'观点　就是看法':n===26&&on('后引号')?'第 1～6 节　池子的话到这里结束。':
   n===40&&on('应验')?'应验　先前说的事果真发生了。':'带着三个问题读诗';
 let out=tx(heading,46,53,45,green,'start');
 if(n===3&&!on('第一'))out+=picture(1,70,117,860,398);
 prompts.forEach((v,i)=>{
   if(!step&&!on(keys[i]))return;
   const y=172+i*149,hot=i===active;
   let text=step>i+1?answers[i]:'';
   if(step===i+1&&on(keys[step])){
     if(n===26)text=answers[0];
     if(n===34)text='一直流动'+(on('给人们')?'，给人们帮忙':'')+(on('才值得')?'，才值得高兴。':'');
     if(n===40)text=on('到今天')?answers[2]:'池子完全枯干。'
   }
   out+=box(27,y-67,946,133,hot?'#fff0b8':'#f4f9f4',hot?gold:'#d4e4d5',16,2)+
    tx('①②③'[i]+ ' '+v,55,y-29,39,hot&&!text?red:green,'start')+
    (text?tx(text,116,y+28,43,hot?red:ink,'start'):line('M116 '+(y+39)+'H890','#cabd9e',3))
 });
 return out
}

function readPoem(n,t){
 const [j,k]=readingLine(n,t),ls=stanzas[j].split(' '),{on}=lesson(n,t);
 const z=Math.min(44,Math.floor(353/ls.length/1.29),Math.floor(777/Math.max(...ls.map(v=>v.length))));
 const dy=z*1.29,first=26+dy/2;
 let out=box(15,10,970,dy*ls.length+32,'#fffaf0','#efdcb8',16)+tx('第'+j+'节',88,first,31,green);
 const color=speaker(j,k)[1];
 if(ls.length>1)out+=nameTag(j,k,88,first+dy);
 for(const [i,l] of ls.entries()){
   const y=first+i*dy,x=178,w=l.length*z;
   if(i===k)out+=box(x-5,y-.59*z,w+10,z*1.18,'#fff0b8','none',6)+line('M'+x+' '+(y+z*.6)+'h'+w,red,3);
   out+=tx(l,x,y,z,i===k?color:'#958e81','start',i===k?650:450);
   if(j===10&&i%2===0&&i<=k)out+=line('M'+(x+2*z)+' '+(y+z*.45)+'l-6 10',red,3)
 }
 const y=dy*ls.length+52,h=548-y;
 let id=j;
 if(j===5&&on('树叶'))id=6;
 if(j===9)id=on('枯干')?10:on('淤塞')?9:8;
 if(j===10)id=11;
 const sounds=(labels[n]||'').split('|').filter(v=>v&&on(v.split(' ')[0]));
 out+=picture(id,sounds.length?48:22,y,sounds.length?574:956,h);
 out+=sounds.map((v,i)=>tx(v,794,y+h/2+(i-(sounds.length-1)/2)*Math.min(68,h/3),Math.min(39,350/units(v)),green)).join('');
 return out
}

function nameTag(j,k,x,y){
 const [who,color]=speaker(j,k),z=who.length>3?24:27,w=who.length*z+22;
 return box(x-w/2,y-22,w,44,color,'none',22)+tx(who,x,y+1,z,'#fff')
}

// 第 9 节：读到哪句，池子就变成哪样；旁边的河水一直流。
const river9='M545 175L430 195L470 211L520 233L590 283L590 303L500 328L450 368L310 421L748 421L748 258L680 243L600 215L540 200L580 178Z';
const flows=['M560 178C480 190 455 196 520 214S650 262 660 300S560 370 470 421','M552 180C470 192 480 200 560 226S720 280 715 330S640 390 590 421','M540 184C460 194 470 203 530 224S612 270 618 306S500 350 390 421','M600 224C690 256 748 290 740 350','M640 262C690 300 690 340 650 421'];
function pondStory(n,t){
 const {on,age}=lesson(n,t),ls=stanzas[9].split(' ');
 const cues=n===38?[['淤塞',2],['青苔',3],['芦苇',4],['枯干',5]]:[['两种',5]];
 const k=n===38?readingLine(n,t)[1]:on('哪几个字')?5:2;
 let out=box(15,8,970,158,'#fffaf0','#efdcb8',16)+tx('第9节',88,40,31,green)+nameTag(9,0,88,88);
 ls.forEach((l,i)=>{
  const x=i<3?170:668,y=38+(i%3)*50,z=35,w=l.length*z,hot=i===k;
  if(hot)out+=box(x-5,y-.6*z,w+10,z*1.2,'#fff0b8','none',6)+line('M'+x+' '+(y+z*.62)+'h'+w,red,3);
  out+=tx(l,x,y,z,hot?ink:'#958e81','start',hot?650:450)
 });
 let art=u('pz'+(n===38?1:2),0,0,1);
 for(const [w,i] of cues)if(on(w))art+='<g opacity="'+Math.min(1,Math.max(.02,age(w)/.8)).toFixed(2)+'">'+u('pz'+i,0,0,1)+'</g>';
 art+='<g fill="none" stroke="#fff" stroke-linecap="round" clip-path="url(#river9)">'+flows.map((d,i)=>'<path d="'+d+'" stroke-width="'+(2.2+i%3*.8)+'" opacity=".85" stroke-dasharray="'+(24+i*5)+' '+(38+i*7)+'" stroke-dashoffset="'+(-(t+i)*62).toFixed(1)+'"/>').join('')+'</g>';
 out+='<svg x="68" y="176" width="864" height="374" viewBox="0 97 748 324" style="overflow:hidden"><clipPath id="river9"><path d="'+river9+'"/></clipPath>'+art+'</svg>';
 const notes=n===38?labels[38].split('|').map(v=>[v.split(' ')[0],v]):[['淤塞','淤塞　泥沙越积越多，堵住了']];
 const now=notes.findLast(v=>on(v[0]));
 if(now&&!(n===39&&on('两种'))&&(n===39||age(now[0])<2.6))out+=box(500-units(now[1])*19-20,186,units(now[1])*38+40,56,'#fffdf5',gold,28)+tx(now[1],500,215,36,green);
 return out
}
