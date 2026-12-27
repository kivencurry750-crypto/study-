// 台词摘录时把 <br> 记作空格。诗句按原位置断行，第八节合放两段录音。
const stanzas=['',6,9,12,18,21,24,28,32,38,42].map((i,j)=>i?join(i)+(j===8?' '+join(36):''):'');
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
  if(labels[n])out+=labels[n].split('|').map(v=>{
   let k=v.split(' ')[0],q=ls.findIndex(l=>l.includes(k)),col=labels[n].split('|').filter(a=>ls[q].includes(a.split(' ')[0]));
   let h=col.indexOf(v),dt=age(k),active=dt>=0&&dt<1.1;
   let x=col.length>1?764+h*131:844,cy=20+(q+.5)*dy,z=Math.min(30,(col.length>1?110:230)/units(v));
   return show(k,active?accent(v,x,cy,z,units(v)*z,dt):tx(v,x,cy,z,green))
  }).join('');
  return [out,y+4]
 }
 const lake=[95,143,76,29],river=[274,166,51,40],ship=[285,166,27,16,-24],raft=[264,135,30,8,19],boat=[230,118,12,6,-18];
 const poet=[282,133,41,91],map=[137,111,81,56,32],lady=[174,127,94,42,-27],leaf=[139,160,27,12,14];
 const pond=[94,140,79,32],player=[94,125,68,103],violin=[271,139,74,32,16];
 const prompt=D[2].s;
 if(n===50)return done();
 if(n===1)return cap(b[0],53,61)+show('俄国',cap(b[1],116,34,ink))+photo(1,140,139,720,249)+show('小星星',ring(350,41,22,24))+show('阅读提示',put(paper(prompt,[],false,34)[0],63,388,.86));
 if(n===2)return paper(prompt,[['分角色','分角色'],['观点','观点'],['结合','结合生活实际']])[0]+photo(1,70,198,860,349);
 if(n===3)return cap('她们各怎么想？',55)+photo(1,70,93,860,372,[['池子',lake],['河流',river],['最后',null]])+show('最后',cap('后来怎么样了？',505));
 if(n===4)return ['滚滚滔滔','木筏','遵循','衰退'].map((v,i)=>{
  const k=['滔','筏','遵循','衰'][i],y=76+i*128,a=age(v),lit=a>=0&&i===['滚滚滔滔','木筏','遵循','衰退'].findLastIndex(on);
  return (lit?accent(v,350,y,62,320,a):tx(v,350,y,62))+show(k,tx(b[0].split('　')[i].split(' ').slice(1).join(' '),672,y,54,lit?red:green))
 }).join('');
 if(n===5&&!on('第一节')||n===37&&!on('第九节')){
  let list=n===5?D[5].b.split('\n')[0].split('　'):['⑨','⑩'];
  return list.map((l,i)=>put(box(0,0,211,238,'#fff9ed','#ecd4a3',12)+[...l].map((v,q)=>show(n===5?'空行':'后两节',tx(v,32,40+70*q,30,green))+rep(3,r=>line('M62 '+(26+16*r+70*q)+'h'+(118-r*13),'#c8bdaa',5))).join(''),n===5?38+i*237:259+i*253,20)).join('')+photo(n===5?1:8,100,272,800,273)
 }
 if(n===14||n===44)return cap(sliceQuestion(n),200);
 if(n===29||n===30){
  return D[29].b.split('\n').map((v,i)=>i===n-29&&alive?accent(v,500,70+i*92,45,units(v)*45,t):tx(v,500,70+i*92,45)).join('')+
   photo(7,60,216,880,329)
 }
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
 case 6:key('总是','滚滚滔滔','姐姐','疲劳');break;
 case 7:key('池子','河流','我','姐姐');spec=[M('池子','池子','对河流','对河流说'),[...M('我','我','池子#2','池子'),['姐姐','　姐姐 → ？']]];break;
 case 8:if(on('第二节'))j=2;else{key(['是河流','姐姐'],'滚滚滔滔');spec=[M(0,'你、姐姐','河流','河流'),M('滚滚','滚滚滔滔','滚滚','水不停地向前涌')];w=400}break;
 case 9:key('背着','驮着','木筏','小划子','小船');break;
 case 10:key(['木头','木筏'],'小划子','背着',['背上','背着'],'驮着');spec=[[['背着','背着货船 '],['第一声','bēi',red]],[['驮着','驮着木筏 '],['驮着','tuó',red]],[['背上','背上 '],['第四声','bèi',red]]];break;
 case 11:spec=['换'];break;
 case 12:key('抛开','生涯','愁死啦','我的命运');break;
 case 13:key('愁死啦','这样的生涯','抛开','我的命运有多好');w=394;spec=[M('这样的','这样的生涯','天天','天天忙着运东西'),'我的命运'];break;
 case 16:spec=[one('池子','B 池子 ✓',green),one('发起愁',b[0])];break;
 case 17:spec=[one('第四节','④ 少了什么？'),one('第五节','⑤ 怎样过日子？')];break;
 case 18:key('蜿蜒','贯穿','行吟诗人','都是空的');break;
 case 19:key('蜿蜒','贯穿','行吟诗人',['在乎','都是空的']);spec=[M('蜿蜒','蜿蜒','蜿蜒','弯弯曲曲'),M('贯穿','贯穿','贯穿','从一头穿到另一头')];w=429;break;
 case 20:if(!on('第五节'))j=4;spec=[0];break;
 case 21:key('安闲','贵妇人','鸭绒垫','树叶','轻轻摇荡');break;
 case 22:key(['池子','柔软的泥土'],['贵妇人','鸭绒垫']);pair=[6,5];w=481;size=36;spec=[one('把什么','① 把什么比作什么？',green),[['把池子','池子躺在泥里，'],['比作贵','好比贵妇人躺在鸭绒垫上。']], [['哪里','② 哪里像？',green],['身子','底下都很软。']], [['写出','③ 写出了什么？',green],['池子过','池子很舒服。']]];break;
 case 23:if(on('第六节'))j=6;else{pair=[2,6];spec=[one('货船',b[0]),one('树叶',b[1])]};break;
 case 24:key('无忧无虑','任凭','推究哲理');break;
 case 25:key('无忧无虑','任凭',['琢磨','推究哲理']);spec=[M('无忧','无忧无虑','没什么','不操心'),M('任凭','任凭','不管','不管'),M('琢磨','推究哲理','琢磨','琢磨大道理')];w=395;break;
 case 26:key(['清闲','清闲'],['后引号','”']);spec=[one('清闲自在',b[1]),one('第一节','①—⑥ 池子的话'),one('第一节','（第1节第2行是提示语）')];break;
 case 27:spec=[one('换谁','⑦ 谁在问？'),one('再找','哪一行说了规律？')];key(['反问','哲理']);break;
 case 28:key('河流说道','流动','清洁','难道');break;
 case 31:if(on('第八节')){j=8;spec=[one('怎么做','⑧ 怎么做？以后呢？')]}else{key('流动','清洁');spec=[[['水要','水要'],['流动','流动',red],['才','才能保持'],['清洁','清洁',red]]]}break;
 case 32:key('遵循','安逸','源源不断','年年','利益','尊敬');break;
 case 33:key('遵',['尊敬','尊'],['遵循#2','遵循'],['好处','利益'],['敬重','尊敬']);spec=[M('遵循','遵循','照着','照着做'),M('好处','利益','好处','好处'),M('尊敬','尊敬','敬重','敬重')];break;
 case 34:key(['安逸','不顾自身的安逸']);spec=[one('清闲',b[0]),[['河流','河流　'],['流动','让水流动，'],['帮忙','给人们带来好处。']]];w=380;break;
 case 35:key('也许');spec=['也许'];break;
 case 36:key('奔流不息','遗忘',['提起','”']);spec=[one('提起','⑦⑧ 河流的话'),one('提起','（第7节第2行是提示语）')];break;
 case 37:spec=[one(0,b[0])];break;
 case 38:key('应验','长流不断','淤塞','青苔','芦苇','完全枯干');break;
 case 39:key('淤塞',['哪几个字','到头来']);pair=[9,10];spec=[one('两种',b[0]),one('两种',b[1])];break;
 case 40:key('完全枯干',['到今天','长流不断'],'应验');spec=[M('河流','河流','到今天','长流不断'),M('池子','池子','池子','一年年淤塞，完全枯干'),M('应验','应验','应验','说的事成真了')];w=374;break;
 case 41:spec=['本领'];break;
 case 42:key('衰退','逐渐磨灭','懒惰','一无所为');break;
 case 43:key('才能',['退步','衰退'],['消失','逐渐磨灭'],['什么也','一无所为']);spec=[M('才能','才能','本领','本领'),M('退步','衰退','退步','变弱'),M('消失','逐渐磨灭','消失','慢慢消失'),M('什么也','一无所为','做不成','什么也没做成')];w=379;break;
 }
 let id=j===10?11:j,start=0;
 if(n===21&&on('树叶')){id=6;start='树叶'}
 if(n===38){
  id=on('枯干')?10:on('淤塞')?9:8;
  start=id===10?'枯干':id===9?'淤塞':0
 }
 if(n===37)id=8;
 if(n===40)id=10;
 const spots={
  6:[['池子',lake],['河流',river]],7:[['池子',lake],['河流',river],['我',lake],['姐姐',river]],
  8:j===1?[['是河流',river]]:[],9:[['背着',ship],['驮着',raft],['小划子',boat]],
  10:[['木头',raft],['小划子',boat],['背着',ship],['驮着',raft]],
  12:[['换了我',[179,123,95,45]],['我的命运',null]],16:[['货船',[179,123,95,45]]],
  18:[['蜿蜒',map],['行吟诗人',poet]],19:[['地图',map],['行吟诗人',poet]],
  21:id===5?[['贵妇人',lady],['鸭绒垫',[253,130,35,55,36]]]:[['树叶',leaf]],
  24:[['清闲',leaf]],28:[['流动',[160,115,78,49,-28]]],
  32:[['利益',[112,125,90,52]]],33:[['运货',[271,171,27,14,-26]],['大家',[112,125,90,52]]],
  38:id===8?[]:id===9?[['淤塞',pond],['青苔',[98,150,43,12]],['芦苇',[56,119,36,26]]]:[['枯干',pond]],
  40:[['枯干',pond],['河流',river],['池子只',pond],['应验',null]],
  42:[['不利用',violin]],43:[['本领',player],['不用',violin]]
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
