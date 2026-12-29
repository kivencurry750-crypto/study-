const strokeNames={
渴:'点 点 提 竖 横折 横 横 撇 横折钩 撇 点 竖折',喝:'竖 横折 横 竖 横折 横 横 撇 横折钩 撇 点 竖折',
匀:'撇 横折钩 点 提',称:'撇 横 竖 撇 点 撇 横钩 竖钩 撇 点',致:'横 撇折 点 横 竖 提 撇 横 撇 捺',束:'横 竖 横折 横 竖 撇 捺',
配:'横 竖 横折 撇 竖折 横 横 横折 横 竖弯钩',甩:'撇 横折钩 横 横 竖弯钩',丧:'横 竖 点 撇 横 竖提 撇 捺',
追:'撇 竖 横折 横 横折 横 点 横折折撇 捺',扯:'横 竖钩 提 竖 横 竖 横',叹:'竖 横折 横 横撇 捺',逃:'撇 点 提 竖弯钩 撇 点 点 横折折撇 捺'};
const words={渴:'渴 kě 口渴、渴望',喝:'喝 hē 喝水、喝茶',匀:'匀 yún 均匀、匀速',称:'称 chèn 匀称、对称',致:'致 zhì 精致、别致',束:'束 shù 花束、光束',配:'配 pèi 配合、搭配',甩:'甩 shuǎi 甩开、甩手',丧:'丧 sàng 丧气、丧失',追:'追 zhuī 追赶、追问',扯:'扯 chě 拉扯、扯开',叹:'叹 tàn 叹气、赞叹',逃:'逃 táo 逃生、逃跑'};
const para=['',join(5),join(7),join(13),join(21),join(31),join(35,39,42),join(48)];
function problem(n){
 return {title:D[n].s.split('。')[1],options:D[n].b.split('\n'),icon:picture(n===25?5:6,0,0,120,100)}
}
function frame(n,t){
 if(n>=101)return retell(n,t);
 const {b,s,idx,time,on,show,focus,paper,rows,age,alive,photo,glyph,vocab,strip}=lesson(n,t);
 const caption=(v,y,z=41,c=green)=>tx(v,500,y,Math.min(z,925/units(v)),c);
 const R=(...r)=>r.map(([k,v,c])=>[k,v,c]),ans=(q,u,k,v)=>[[q,u,green],[k,v,red]],M=(q,u,k,v)=>[[q,u],[k,' → '+v,red]];
 let pi=n<5?0:n<=6?1:n<=11?2:n<20?3:n<30?4:n<34?5:n<=46?6:7;
 let text=para[pi],spec=[],links=[],word='',z=0,width=465,size=46;
 const keys=(...l)=>links=l.map(v=>typeof v==='string'?[v,v]:v);

 const id=n<=6?1:n===7&&!on('忽然发现')?2:n<=11?3:n<=19?4:n<31||n===31&&!on('猛一回头')?5:n<=34?6:n<39||n===39&&!on('鹿的角')?7:n<=41||n===42&&!on('挣脱')?8:n<=46?9:10;
 const reflect=[169,192,71,36],antler=[212,74,25,30],feet=[143,159,49,31],lion=[89,153,66,38],snag=[221,62,61,32,-12],leg=[207,166,105,28];
 const spots={
  1:[['鹿角',[210,64,36,29]],['鹿腿',[160,181,58,33]],['故事',null]],
  7:id===3?[['倒映',reflect]]:[['喝起',[161,183,19,17]]],
  11:[['认不出来',reflect]],13:[['身子',[160,87,44,25]],['倒影',reflect],['漂亮',null],['身段',[158,106,51,45]],['角',[203,50,31,25]]],
  14:[['一摆',[160,87,44,25]],['倒影',reflect]],15:[['身段',[158,106,51,45]],['四条腿',[151,127,46,25]]],
  17:[['角',[203,50,31,25]]],19:[['多么',[203,50,31,25]]],
  20:[['嘴',[222,121,10,7]],['眉毛',[214,106,12,7]]],
  21:[['波纹',[222,198,65,20]],['腿',feet],['噘',[222,121,10,7]],['皱',[214,106,12,7]],['四条腿',feet],['角',antler]],
  22:[['噘',[222,121,10,7]],['皱',[214,106,12,7]],['怎么',null]],23:[['腿',feet],['角',antler],['腿不好',feet]],27:[['太细',feet]],
  31:id===6?[['狮子',lion]]:[['腿',feet],['支起',[203,96,12,8]]],
  32:[['耳朵',[265,89,15,10]]],33:[['狮子',lion],['悄悄地',[96,173,55,14]]],
  35:[['长腿',leg],['狮子',[61,141,32,25]]],37:[['狮子',[61,141,32,25]],['细腿',leg]],38:[['有力',leg]],
  39:id===8?[['鹿的角',snag],['狮子#2',[93,132,74,51]]]:[['狮子',[61,141,32,25]]],
  40:[['灰心丧气',[93,132,74,51]]],41:[['角',snag],['狮子',[93,132,74,51]]],
  42:id===9?[['挣脱',[272,78,42,29]],['拼命',null]]:[['用尽',snag]],
  43:[['扯',[272,78,42,29]],['又靠腿',[229,184,98,31]]],
  48:[['角',[216,81,32,32]],['腿',[152,179,50,29]]],53:[['可',[152,179,50,29]]]
 };
 const start=({7:'忽然发现',31:'猛一回头',39:'鹿的角',42:'挣脱'})[n]||0;
 const lines57=D[57].b.split('\n');
 if(n===62)return done();
 if(n===25||n===44)return photo(n===25?5:6,50,12,900,536);
 if(n===2||n===52){
  const ks=n===2?['池塘边','到了']:['头一回','这回'];
  return [5,10].map((id,i)=>{
    const y=10+i*225,k=ks[i],a=alive&&on(k)&&(!on(ks[1])||i)?age(k):-1;
    const label=n===2?b[i]:b[i]+(i?show('幸亏','、庆幸'):'');
    return picture(id,20,y,349,220,null,a)+(a>=0?accent(label,656,y+68,44,units(label)*44,a):tx(label,656,y+68,44))+
      (n===52?put(paper([D[24].b.split('\n')[1],D[53].b][i],[],false,42)[0],370,y+107,.6):'')
  }).join('')+caption(n===2?b[2]:'两次叹气，心情一样吗？',504)
 }
 switch(n){
 case 1:return photo(1,70,95,860,364,spots[1])+caption(b[0],56,62)+show('根据',caption(b[1],507,36,ink));
 case 3:return vocab();
 case 4:{
   let map=rep(2,i=>box(85+i*435,28,390,370,'#fff9eb','#e2c99d',13)+rep(i?2:6,j=>{
    let y=64+j*55,x=116+i*435;
    return show('标好',tx(i?(j?'⑦':'⑥续'):'①②③④⑤⑥'[j],x+15,y,31,green))+line('M'+(x+66)+' '+y+'h212','#d5c7aa',5)
   }))+show('跨',tx('就',430,340,38,red)+tx('在',630,101,38,red)+line('M448 340 Q504 332 504 196 T609 101',red));
   return (on('一段一段')?paper(para[1])[0]+photo(1,190,112,620,295):map)+show('课后',caption(b[1],487,37))
 }

 case 5:break;
 case 6:keys('漂亮');spec=['知道'];break;
 case 7:spec=[R(['咦','咦 yí',red])];width=719;break;
 case 8:{
   keys('口渴',['喝水','喝'],['口渴#2','渴'],['喝水#2','喝']);
   let [top,y]=paper(text,links),k=focus([['口渴','口渴'],['喝水','喝水'],['口渴#2','口渴#2'],['喝水#2','喝水#2']]);
   const v=k&&k.startsWith('口')?'渴':'喝',cy=(y+548)/2;
   return top+photo(3,12,y,355,548-y)+rows([M('口渴','口渴','想要水','想要水'),M('喝水','喝水','要用嘴','要用嘴')],379,y,360,548-y,42)+
    (k?glyph(words[v],k,861,cy,.92):'')
 }
 case 9:case 10:{
   keys([n===9?'第二句':0,'池水清清的，像一面镜子。']);
   let [top,y]=paper(text,links),h=546-y,k=n===9?'把池水':0;
   let mirror=box(-62,-94,124,188,'#e8f6fa','#b78243',20,8)+line('M-37 2l62 -64 M-22 20l55 -57','white',8);
   return top+photo(3,12,y,388,h,[[n===9?'池水':0,reflect]])+show(k,put(mirror,465,y+h/2,.88))+
    rows([ans(n===9?'把什么':0,'① 把什么比作什么？',k,'池水比作镜子。'),
    ...(n===10?[ans('哪里像','② 哪里像？','都能','都能照出清楚的影子。'),ans('写出','③ 写出了什么？','池水','池水清而平静。')]:[])],542,y,435,h,37,'block')
 }
 case 11:keys(['最后一句','鹿忽然发现了自己倒映在水中的影子：“咦，这是我吗？”'],['咦','咦'],['吗','？']);spec=['咦'];break;
 case 12:spec=[R(['先看','① 怎样认出来？']),R(['再听','② 夸了哪两处？'])];break;
 case 13:spec=[R(['珊瑚','珊瑚 shān hú'])];width=656;break;
 case 14:keys(['一摆','摆摆'],['跟着摆','也跟着摆动'],['舍不得','不着急离开'], '欣赏');spec=[M('跟着摆','跟着摆动','真是','认出自己'),R(['欣赏','欣赏 → ',red],['越看','越看越喜欢'])];break;
 case 15:keys('多么','身段','匀称');spec=[R(['身段','身段多么'],['匀称','匀称',red]),R(['正合适','→ 搭配得正合适'])];word=on('匀')?(on('称')?'称':'匀'):'';width=360;break;

 case 16:spec=[ans(0,'匀称、对称 ','匀称','chèn'),ans('秤','称一称 ','称一称','chēng')];break;
 case 17:keys(['多么','多么#2'],'角','精美别致');word=on('致')?'致':'';width=335;spec=[M('精美','精美别致','好看','好看又特别'),R(['把什么',b[1]])];break;
 case 18:{
   keys(['鹿角','角'],['珊瑚','珊瑚'],['分出','精美别致']);
   let [top,y]=paper(text,links),h=548-y;
   return top+photo(11,5,y,260,h,[['鹿角',[161,67,80,59]],['珊瑚',null],['鹿角#2',[161,67,80,59]]])+
    photo(12,261,y,253,h,[['珊瑚',[180,120,136,95]],['哪里',null]],'珊瑚')+
    (on('束')&&!on('哪里')?glyph(words.束,'束',747,y+h*.32,.61):'')+
    rows([ans(0,'① 把什么比作什么？','鹿角','鹿角比作珊瑚。'),ans('哪里','② 哪里像？','都伸出','都有许多分枝。'),ans('写出','③ 写出了什么？','鹿角#2','鹿角精美别致。')],526,y+4,448,h-8,38,'block')
 }
 case 19:keys('啊',['多么','多么#2']);spec=[R([0,'课后第1题']),R([0,'惊讶'],['高兴',' → 高兴、得意',red])];break;
 case 20:spec=['第四段'];break;
 case 21:spec=['噘 juē','皱 zhòu','配 pèi'].map(v=>[[v[0],v,red]]);width=706;break;
 case 22:keys(['噘','噘起了嘴'],['皱','皱起了眉头'],['怎么','怎么配得上这两只美丽的角呢！']);spec=[R(['怎么','怎么配得上']),R(['怎么','这两只美丽的角呢！'])];word=on('配')?'配':'';width=329;break;
 case 23:keys('太细',['配不上','怎么配得上'],['抱怨','抱怨']);if(on('抱怨'))text+='\n鹿开始抱怨起自己的腿来。';spec=[M(0,'怎么配得上','配不上','配不上'),M('不满意','不满意，说腿不好','抱怨','抱怨')];width=371;break;

 case 24:return [4,5].map((id,i)=>{
   let y=12+i*270,k=i?'唉':'啊',chosen=alive&&on(k)&&(!on('唉')||i);
   return picture(id,4,y,326,256,null,chosen?age(k):-1)+put(paper(b[i],chosen?[[k,k]]:[],false,50)[0],336,y+33,.66)
 }).join('');
 case 27:text=D[24].b.split('\n')[1];keys('太细了');spec=[R([0,D[25].b.split('\n')[1],green]),R(['不满意',b[0]])];break;
 case 30:spec=['第五段'];break;
 case 31:spec=[R(['逼','逼 bī'])];width=730;break;
 case 32:keys('没精打采','支起耳朵','猛一回头');spec=[R(['没精','没精打采']),R(['支起','→ 支起耳朵听']),R(['猛一','→ 猛一回头看'])];break;
 case 33:keys('逼近','悄悄地');spec=[M('逼近','逼近','逼近','紧紧地靠近'),M('轻声','没精神','紧张','紧张')];break;
 case 34:spec=[R(['谁跑','① 谁快？']),R(['哪里','② 怎么了？']),R(['鹿怎么','③ 怎么脱险？'])];break;
 case 35:case 39:case 48:break;
 case 36:spec=[ans(0,'撒开 ','撒开','sā'),ans('往地里','撒种 ','撒种','sǎ')];break;
 case 37:keys('甩');word=on('甩')?'甩':'';spec=[M(0,'逼近','老远','远远地甩在了后面')];width=367;break;
 case 38:keys('有力',['就”','就在']);spec=[M('有力','长腿有力','翻到','甩开狮子')];break;
 case 40:keys('灰心丧气','狮子',['没指望','不想再追'],['哪个字','鹿的角']);word=focus([['丧','丧'],['追','追']]);spec=[M('狮子','狮子灰心丧气','没指望','不想再追')];width=353;break;
 case 41:keys('却');spec=[M('挂住','角被挂住','扑','狮子猛扑过来')];break;
 case 42:spec=[R(['扯','扯 chě']),R(['挣脱','挣脱 zhèng tuō'])];width=622;break;
 case 43:keys('扯','用尽','才',['又靠','又拼命']);word=on('扯')?'扯':'';spec=[R(['用尽','用尽力气，'],['才','才挣脱']),R(['又靠','→ 拼命跑'],['救命',' → 脱险'])];width=354;break;
 case 46:return caption(D[44].b.split('\n')[0],76,43)+strip([7,8,9,10],['甩开','挂住','挣脱','溪边'],130,248)+rows([R(['甩开','甩开'],['挂住',' → 挂住'],['挣脱',' → 挣脱，再跑'])],0,395,1000,126,48,'center');
 case 47:word=on('叹气')?'叹':'';spec=[R([0,'第7段'],['叹气','　第二回叹气'])];width=363;break;
 case 49:keys('差点儿','狮口逃生');spec=[M('差点儿','差点儿送命','没有','好险！'),M('狮口逃生','狮口逃生','狮口逃生','活下来了！')];word=on('逃')?'逃':'';width=349;break;
 case 50:case 51:return [8,7].map((id,i)=>{
  const k=i?'腿':'角',y=i*267+9,act=alive&&on(k)&&(!on('腿')||i),v=b[i];
  return picture(id,36,y,360,255,act?(i?leg:snag):null,act?age(k):-1)+
    (act?accent(v,692,y+124,Math.min(43,548/units(v)),550,age(k)):tx(v,692,y+124,Math.min(43,548/units(v))))
 }).join('');
 case 53:text=b[0];keys(['可','可']);break;
 case 57:case 58:case 59:{
   let k=n===57?focus([['第一种',1],['第二种',2],['赞成',0]]):n-57;
   return lines57.map((v,i)=>alive&&k===i+1?accent(v,500,60+i*84,40,units(v)*40,age(n===57?(i?'第二种':'第一种'):0)):tx(v,500,60+i*84,40)).join('')+
    (n===57?photo(10,135,205,730,342):strip(n===58?[7,8]:[4,7],n===58?['腿能','挂住']:['角让','腿让'],186,234)+
      rows([n===58?R(['这次逃命','这次逃命'],['腿能',' → 腿能救命，'],['挂住','角却被挂住了。']):R(['第二种','各有长处'],['角让',' → 角美丽，'],['腿让','腿有力。'])],30,422,940,119,43,'center'))
 }
 case 60:return photo(13,85,0,830,359,[['花样',[106,125,59,76]],['肩带',[252,123,60,85]]])+caption(b[0],391,44)+show('看样子',caption(b[1],483,48,ink));
 case 61:return strip([3,7,8,10],['池边','狮子','挂住','小溪'],18,206)+rows([R(['池边','池边：'],['喜欢角','喜欢角，'],['嫌腿','嫌腿难看']),R(['狮子','遇险：'],['腿帮','腿跑得快，'],['挂住','角挂住了']),R(['小溪','溪边：'],['明白','明白了腿的好处'])],100,223,805,321,46,'block')
 }
 if([5,7,13,21,31,35,39,42,48].includes(n)){
  const list={5:'漂亮',7:'口渴 痛痛快快 清清的 镜子 倒映 咦',13:'摆摆 跟着摆动 漂亮 欣赏 啊 多么 匀称 多么#2 精美别致 珊瑚',21:'波纹 噘 皱 唉 太细了 配得上',31:'抱怨 没精打采 忽然 脚步声 支起 猛一回头 哎呀 悄悄地 逼近',35:'撒开 有力 蹦来跳去 远远地 甩',39:'灰心丧气 却 挂住 猛扑',42:'用尽 使劲 扯 才 挣脱 拼命 再也没有追上',48:'喘气 叹 差点儿 可 狮口逃生'};
  for(const k of list[n].split(' ')){
   const end=time(k),w=k.split('#')[0]; if(t>=end&&t<end+w.length*.28+.18)links=[[k,k]];
  }
 }
 const [top,y]=paper(text,links,true,pi===6?29:z),h=550-y,end=word?738:979;
 if(!spec.length)width=end-14;

 return top+photo(id,12,y,width-15,h,spots[n],start)+
 (spec.length?rows(spec,width+16,y,end-width-19,h,size,'block'):'')+(word?glyph(words[word],word,862,y+h/2,Math.min(.95,h/248)):'')
}

// 第 22 页课后第二题。示范、自己讲和参考答案共用同一组词和同一段原话。
const promptWords=['美丽','欣赏','差点儿送命','难看','抱怨','狮口逃生'];
const samples=[D[105].s.slice(D[105].s.indexOf('鹿看见')),D[106].s.slice(D[106].s.indexOf('可是')),D[107].s,D[108].s];
const cell=i=>[[241,479,801][i%3],Math.floor(i/3)*93,[212,212,335][i%3]];
const ticked=(x,y)=>tx('✓',x,y,38,green,'middle',750);
function promptGrid(y,hot=-1,passed=[],age=0,interactive=false,row=-1){
 let out=rep(2,i=>{
  const cy=y+93*i,c=i===row;
  return (c?box(22,cy-40,93,80,'#fff0b8',gold,15):'')+tx(i?'腿':'角',70,cy,50,c?red:green)
 });
 return out+promptWords.map((v,i)=>{
   const [x,dy,w]=cell(i),lit=i===hot,q=lit?flash(age):0;
   const check=passed.includes(i);
   const attrs=interactive?'data-tell="'+i+'" role="button" tabindex="0" aria-label="'+v+'" aria-pressed="'+check+'" style="cursor:pointer;touch-action:manipulation"':'';
   const mark=interactive?'<g class="tell-mark" opacity="0">'+ticked(w/2-27,0)+'</g>':check?ticked(w/2-27,0):'';
   const item=box(-w/2,-37,w,74,lit?'#fff0b8':'#f7faf6',lit?gold:'#bedacb',14,lit?4:2)+
    tx(v,-10,0,44,lit?red:ink,'middle',lit?700:500)+mark;
   return g(item,xy(x,y+dy,lit?1.035+.045*q:1),1,attrs)
 }).join('')
}
const retellTitle=(v,y,z=48)=>tx(v,500,y,Math.min(z,935/units(v)),green);
function retell(n,t){
 const {on,show,time,age,idx}=lesson(n,t);
 if(n<=104){
   const s='根据下面的提示，用自己的话讲讲这个故事。',z=44,left=500-z*s.length/2;
   const from=n===102?(on('用自己的话')?8:0):-1,len=from===0?7:5;
   let head=retellTitle('课后第二题',46,39);
   if(from>=0)head+=box(left+from*z,75,len*z,56,'#fff0b8','none',7)+line('M'+(left+from*z)+' 132h'+len*z,red,3);
   head+=[...s].map((v,i)=>tx(v,left+(i+.5)*z,103,z,from>=0&&i>=from&&i<from+len?red:ink)).join('');
   const k=n===103?['上面一行','下面一行','前面两个词','最后一个词'].findLastIndex(on):-1;
   if(n>=103){
    head+=['池边','狮子来了'].map((v,i)=>{
     const x=i?801:360;
     return k===i+2?accent(v,x,192,40,228,age(i?'最后一个词':'前面两个词')):tx(v,x,192,40,green)
    }).join('')
   }
   head+=promptGrid(269,-1,[],0,false,k<2?k:-1);
   if(n===101)return head+retellTitle('把这个故事讲给别人听',484);
   if(n===102)return head+retellTitle(from===0?'六个词，帮你想起故事。':'不用背课文，像平时聊天那样说。',484,44);
   if(n===103)return head+line('M608 164V408','#e0d3bb',3);
   const steps=['第一步','第二步','第三步'],j=steps.findLastIndex(on);
   return head+['① 看图','② 找词','③ 说一句话'].map((v,i)=>{
    const x=[165,467,799][i];
    if(i>j&&!on('分三步'))return '';
    return i===j?accent(v,x,484,46,units(v)*46+26,age(steps[i])):tx(v,x,484,46,green)
   }).join('')
 }
 if(n<=108)return modelSentence(n,t);
 if(n===109){
   const own=on('现在换你讲');
   const ids=[4,5,7,8,10];
   return ids.map((id,i)=>{
     const x=i<3?83+i*280:222+(i-3)*280,y=i<3?1:178;
     return picture(id,x,y,275,178)+tx('①②③④⑤'[i],x+12,y+26,31,green)
   }).join('')+promptGrid(404,-1,own?[]:[0,1,2,3,4,5],0,own)
 }
 return referenceStory()
}

function modelSentence(n,t){
 const {s,on,time,idx}=lesson(n,t);
 const sentence=samples[n-105],start=s.indexOf(sentence);
 const gridY=52,bodyY=439,z=38;
 const first=n===105?4:n===106?5:n===107?7:9;
 const second=n===107?'谁知':n===108?'这才':null;
 const shrink=smooth((t-D[n].c[start]+.55)/.55);
 const art=second&&on(second)?
   picture(first,81,189,407,217)+picture(first+1,508,189,407,217):
   picture(first,125,181,750,365-130*shrink);
 const used=[[],[0,1],[0,1,3,4],[0,1,2,3,4]][n-105].slice();
 const events=[];
 for(const [i,v] of promptWords.entries()){
   const p=s.indexOf(v),last=s.lastIndexOf(v);
   if(p<0)continue;
   if(p!==last)events.push({i,at:D[n].c[p],fly:false});
   events.push({i,at:D[n].c[last],fly:true,pos:last-start});
 }
 events.sort((a,b)=>a.at-b.at);
 const cur=events.filter(a=>t>=a.at).at(-1);
 const elapsed=cur?t-cur.at:0;
 // 分行处保留整词和标点，文字露出、飞词的终点共用固定坐标。
 const split=[sentence.indexOf('觉得'),sentence.indexOf('唉'),sentence.indexOf('谁知'),sentence.indexOf('又拼命')][n-105];
 const place=i=>{
   const row=+(i>=split),offset=row?split:0,len=row?sentence.length-split:split;
   return [500+(i-offset-len/2)*z,bodyY+row*60]
 };
 let text='',flight='';
 for(let i=0;i<sentence.length;){
   const [x,y]=place(i),ev=events.find(a=>a.fly&&a.pos===i);
   if(!ev){
     if(start+i<=idx)text+=tx(sentence[i],x+z/2,y,z);
     i++;continue
   }
   const v=promptWords[ev.i],a=t-ev.at;
   if(a>=0){
     const [sx,dy]=cell(ev.i),p=smooth(a/.52),dest=x+v.length*z/2;
     if(p<1){
       const cx=(sx-10)*(1-p)+dest*p,cy=(gridY+dy)*(1-p)+y*p-42*Math.sin(p*Math.PI);
       flight=put(box(-v.length*22-6,-29,v.length*44+12,58,'#fff0b8',gold,10,2)+tx(v,0,0,44,red),cx,cy,1-.136*p)
     }else{
       text+=tx(v,dest,y,z,cur===ev&&a<1.35?red:ink);
       used.push(ev.i)
     }
   }
   i+=v.length
 }
 const highlight=cur&&!cur.fly&&elapsed<1.4?cur.i:-1;
 return promptGrid(gridY,highlight,used,elapsed)+art+text+flight
}

function referenceStory(){
 const s=samples.join(''),z=38,cols=24;
 const tokens=s.match(/差点儿送命|狮口逃生|美丽|欣赏|难看|抱怨|./gu);
 let out=retellTitle('课后第二题　讲故事',51,43)+box(19,101,962,423,'#fffaf0','#eddbbb',20);
 let row=0,col=2;
 for(let i=0;i<tokens.length;i++){
  const v=tokens[i],punct=/^[。！？，]/.test(tokens[i+1]||'');
  if(col+v.length+(punct?1:0)>cols){row++;col=0}
  const hot=promptWords.includes(v);
  out+=tx(v,44+col*z,154+row*64,z,hot?red:ink,'start',hot?700:500);
  col+=v.length
 }
 return out
}

// 每次进入复述重新出题。只改当前词旁的勾，不重新绘制整板，保留键盘焦点。
if(typeof document!=='undefined'){
 const wrap=document.getElementById('vb');
 function toggleWord(ev){
   const item=ev.target.closest?.('[data-tell]');
   if(!item||ev.type==='keydown'&&![' ','Enter'].includes(ev.key))return;
   ev.stopPropagation();ev.preventDefault();
   if(ev.repeat)return;
   const yes=item.getAttribute('aria-pressed')!=='true';
   item.setAttribute('aria-pressed',String(yes));
   item.querySelector('.tell-mark').setAttribute('opacity',yes?1:0)
 }
 wrap.addEventListener('click',toggleWord);
 wrap.addEventListener('keydown',toggleWord)
}
