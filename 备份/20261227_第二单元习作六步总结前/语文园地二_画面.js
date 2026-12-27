const garden=(s,x,y,w,h,crop,marks)=>photo('园地_'+s,x,y,w,h,crop,marks);
const broad=(s,head)=>head[0]+garden(s,10,head[1],980,551-head[1]);
function exchange(n,t){
 const {s,on,age,focus,tile,paper,index}=cue(n,t);
 if(n===1)return garden('三位同学',40,112,920,427,[0,87,810,391])+tile('语文园地二　·　梳理与交流',500,66,752,88,47,age('梳理'));
 if(n===2||n===114)return broad('三位同学',paper(B(2)));
 if([4,6,7,9].includes(n)){
   // 第二位是女孩，第一位用图中的男孩。
   const side={4:1,6:0,7:0,9:2}[n],v=B(n),z=v.length>35?34:39;
   let a=garden('三位同学',15,38,321,470,[24+side*251,77,257,390])+panel(345,37,634,486,'#fffbef');
   if(n===4){
     let k=index(['乌鸦','狐假','揠苗','这些']);
     a+=readLine(n,t,'许多寓言故事给我留下了深刻印象。',374,85,34,17);
     a+=['《乌鸦喝水》','《狐假虎威》','《揠苗助长》……'].map((v,i)=>tile(v,664,189+i*79,466,66,37,k===i?age(v[1]):-1)).join('');
     return a+readLine(n,t,'这些故事我一读就记住了。',378,446,35,16)
   }
   return a+readLine(n,t,v,378,v.length>35?139:210,z,Math.floor(575/z),false)
 }
 if(n===5||n===8||n===10){
   const list={
    5:[['揠苗','揠苗助长'],['往上拔','揠，就是往上拔。'],['记住','记住动作，想起故事。']],
    8:[['蕴含','蕴含，就是藏在里面。'],['偶然','偶然捡到一只兔子'],['盼着','盼着天天有好运气'],['侥幸','侥幸心理']],
    10:[['猜谜','猜谜和等兔子'],['碰巧','碰巧猜中了一个'],['下回','不读谜面，还想蒙对'],['像不像','哪儿像？']]
   }[n],k=index(list.map(r=>r[0]));
   return garden(n===5?'揠苗助长':'守株待兔',12,35,567,490)+list.map(([key,v],i)=>!i||on(key)?tile(v,787,89+i*125,372,85,35,i===k?age(key):-1):'').join('')
 }
 if(!on('现在'))return garden('守株待兔',143,8,714,405)+center('都把碰巧的好运当成了常有的事。',476,46,green);
 const keys=['选一则','道理','想到'],k=index(keys);
 return center('选一则寓言，讲给同学听',61,46,green)+B(11).split('\n').map((v,i)=>tile(v,500,168+i*130,749,98,45,k===i?age(keys[i]):-1)).join('')
}
const sets=[['源源不断','津津有味'],['无忧无虑','无边无际']];
function patterns(n,t){
 const {s,on,index,age,tile,focus,paper}=cue(n,t);
 if(n===12||n===104&&on('现在')){
   return (n===12?paper(B(12))[0]:center('照样子，在两行横线上写几个词。',88,43,green))+
    sets.map((r,i)=>r.map((w,j)=>tile(w,138+j*232,242+i*167,209,96,44)).join('')+line('M500 '+(278+i*167)+'h197m50 0h196',green,3)).join('')
 }
 if(n===19||n===20)return center(B(n).split('\n')[0],276,42);
 const second=[17,18,104].includes(n);
 let list=sets[+second].slice(),keys=list.slice(),msg='';
 if(n===13||n===17){keys.push(n===13?'每个词':'用手指');msg=on(keys[2])?(second?'两个“无”分别排第几？':'哪两个位置的字相同？'):''}
 if(n===14){keys=['泉水','故事'];msg=focus([[0,'头两个字一样'],['后两个','头两个字一样，后两个字不同。'],['泉水','泉水不停地涌出来'],['故事','故事听得特别有滋味']])}
 if(n===18){keys=['没有忧愁','大海'];msg=focus([[0,'第一和第三个字都是“无”。'],['没有忧愁','没有忧愁，没有顾虑。'],['大海','一眼望不到边。']])}
 if(n===101||n===102){
   list.push('井井有条');keys=['井井有条'];
   if(n===102){list.push('恋恋不舍');keys=['恋恋不舍'];msg=on('非常')?'非常舍不得离开':''}
   else msg=focus([['做事','做事、放东西很有条理。'],['开头','开头两个字一样，后两个字不同。']])
 }
 if(n===103){keys=list=['念念不忘','无声无息'];msg=focus([['心里','心里老想着，忘不了。'],['无声',''],['没有','没有一点儿声音和动静。']])}
 if(n===104){list.push('无声无息','无影无踪');keys=['无声无息','无忧无虑','无影无踪'];msg=focus([['两个无','两个“无”排在第一和第三。'],['无影',''],['一点儿','一点儿影子也看不见了。']])}
 const k=index(keys),hot=k<0?-1:n===14||n===18?k:list.indexOf(keys[k]);
 let a=center(n===103?'先读懂两个词':second?'第二组':'第一组',58,49,green);
 list.forEach((v,i)=>{
   if(i>1&&s.includes(v)&&!on(v))return;
   if(n===103&&i&&!on(v))return;
   let x=273+i%2*454,y=195+Math.floor(i/2)*151;
   const emph=i===hot;
   a+=tile(v,x,y,368,108,63,emph?age(keys[k]):-1);
   if((n===14||n===18)&&k<0&&i===0||n===101&&i===2&&on('开头')||n===104&&i===2&&on('两个无')&&!on('无忧')){
     const left=x-(emph?99:94);
     a+=line('M'+(left-27)+' '+(y+41)+'h54m'+(second?74:10)+' 0h54',red,5)
   }
 });
 return a+center(msg,480,43,green)
}
function dialogue(n,t){
 const {on,age,tile,index,paper,focus,s,idx}=cue(n,t);
 const blanks=B(33).split('\n');
 if(n===22||n===33)return (n===22?paper(B(n))[0]:center('补上动作或语气，试试不同的写法。',70,43,green))+blanks.map((v,i)=>center(v,222+i*172,39,ink)).join('');
 if([23,24,25,29,105,106].includes(n)){
   const deer=n<29,read=n===23||n===29,txt=deer?n===23?B(23):'不禁噘起了嘴，皱起了眉头。':B(29);
   const marks={24:[['噘噘','噘起了嘴'],['皱皱','皱起了眉头']],25:[['嘴','噘起了嘴'],['眉头','皱起了眉头']],106:[['说的话','后天'],['怎么说','几乎带着哭腔'],['几乎','几乎带着哭腔']]}[n]||[];
   const [head,y]=paper(txt,marks,read);
   let k=deer?index(n===23?['噘起','皱起','唉']:n===24?['噘噘','皱皱','还没']:['嘴','眉头','我就']):-1;
   const circle=k===0?ring(405,385,58,24):k===1?ring(405,259,124,30):'';
   const note={24:'它对自己的腿满意吗？',25:'说话前，先写动作。',106:'先写说的话，再写语气。'}[n],h=note?458:548;
   let dots='';
   if(read){
     const z=txt.length>52?36:39,cols=Math.floor(912/z);
     const word=deer?'不禁噘起了嘴，皱起了眉头':'几乎带着哭腔',start=txt.indexOf(word);
     for(let i=start;i<start+word.length;i++)if(txt[i]!=='，')dots+=e(45+(i%cols+.5)*z,23+(Math.floor(i/cols)+.5)*z*1.36+26,2.5,2.5,ink);
   }
   return head+dots+garden(deer?'小鹿噘嘴':'小蜗牛',12,y,976,h-y,undefined,circle)+(note?center(note,504,42,green):'')
 }
 if(n===26||n===31){
   const v=blanks[+(n===31)].replace(/_+/,'＿＿＿＿＿＿'),key=n===26?'你真是':'终于',k=v.indexOf(key);
   return center(n===26?'人一着急，脚会怎么动？':'姐姐会用什么样的声音说？',131,47,green)+panel(26,214,948,175)+written(v,50,300,30,30,on(key)?k:-1,age(key),v.length,'',true)
 }
 const v=n===27?'他急得直跺脚：“你真是急死我了！”':s,key=n===27?'急得':'兴奋';
 return center(n===27?'说话前的动作':'说话时的语气',95,49,green)+(on(key)?readLine(n,t,v,32,254,39,24):readLine(n,t,v.split('姐姐')[0],32,254,39,24))+
 (on(key)?tile(n===27?'急得直跺脚':'兴奋地喊道',500,433,515,94,49,age(key)):'')
}
function notice(n,t=0){
 const {on,idx,age,index,alive}=cue(n,t);
 const read=n===37||n===47,rows=B(n===47?47:37).split('\n');
 let keys={40:['四月九日','右下角'],41:['通知','下一行'],42:['正文'],43:['四月九日'],44:['谁发','下面']}[n]||[];
 let k=index(keys),current=k<0?-1:{40:[2,4],41:[0,1],42:[2],43:[2],44:[3,4]}[n][k];
 let a=box(25,11,950,539,'#f5e7c7','#d1af78',14)+box(45,29,910,503,'#fffefa','#ebd8b9',9),pos=0;
 rows.forEach((v,i)=>{
   let z=[52,42,36,39,39][i],x=i===0?448:i>=3?915-z*v.length:73,y=[87,167,241,396,468][i];
   let j=idx-pos;
   if(read&&alive&&j>=0&&j<v.length)current=i;
   const hot=current===i;
   let pieces=i===2?[v.slice(0,v.indexOf('，')+1),v.slice(v.indexOf('，')+1)]:[v];
   let off=0;
   pieces.forEach((part,r)=>{
     const Y=y+r*58;
     let key={40:()=>i===4?'4月7日':'4月9日',41:()=>i===0?'通知':on('冒号')?'：':'全体同学',42:()=>on('做什么')?'观看':on('哪儿')?'操场':'4月',43:()=>on('观看')?'观看':on('集合')?'集合':on('操场')?'操场':'4月'}[n]?.()||part;
     let lit=hot&&(read?j>=off&&j<off+part.length:part.includes(key));
     if(lit&&!read){
       const q=pulse(age(keys[k]));
       a+=box(x-5,Y-z*.61,z*part.length+10,z*1.22,'#fff0b8','none',6)+line('M'+x+' '+(Y+z*.61)+'h'+z*part.length,red,3);
       a+=enlarge(tx(part,x,Y,z,red,'start',600),x,Y,1.015+.02*q)
     }else a+=written(part,x,Y,z,30,lit?j-off:-1,t-D[n].c[idx]);
     if(n===42&&i===2&&!r&&on('空两格'))a+=rep(2,k=>box(x+36*k,Y-20,35,40,'none','#e09942',3));
     off+=part.length
   });
   pos+=v.length+1
 });
 return a
}
function noticeClass(n,t){
 const {tile,on,index,age,focus,paper}=cue(n,t);
 if(n===107)return tile('通知',500,186,544,151,79,age('通知'))+(on('告诉大家')?center('把一件事告诉大家',387,55,green):'');
 if(n===35)return paper(B(n))[0]+put(notice(37),123,130,.75);
 if(n===36||n===38)return center('通知',118,65,green)+tile('哪一天去操场集合？',500,303,745,132,55,age('哪一天'));
 if([37,39,47].includes(n))return notice(n,t);
 if(n>=40&&n<=44){
   const msg={
    40:()=>focus([[0,'4月9日　去集合'],['右下角','4月7日　发出通知']]),
    41:()=>focus([[0,'标题居中'],['下一行','称呼顶格'],['冒号','称呼顶格，后面加冒号。']]),
    42:()=>focus([[0,'正文另起一行，开头空两格。'],['什么时候','什么时候？到哪儿？做什么？']]),
    43:()=>focus([[0,'时间'],['操场','地点'],['集合','事情'],['这三样','时间、地点、事情都要写清楚。']]),
    44:()=>focus([[0,'右下角'],['谁发','写出谁发的通知'],['下面','再写发通知的日期'],['落款','这两行就是落款。']])
   };
   return put(notice(n,t),81,0,.838)+center(msg[n](),508,43,green)
 }
 if(n===45){
   let keys=['各班班长','全班同学'],k=index(keys);
   return center('选一件事练练',77,51,green)+B(45).split('\n').map((v,i)=>tile(v,500,218+i*172,823,117,47,k===i?age(keys[i]):-1)).join('')
 }
 if(n===108){
   let items=[['总务处','总务处　学校里管发东西的地方'],['五月六日','谁发　总务处，5月6日'],['各班班长','谁来　各班班长'],['五月八日','时间　5月8日中午12点'],['一楼大厅','地点　一楼大厅']],k=index(items.map(r=>r[0]));
   return center('领新校服',55,47,green)+items.map(([key,v],i)=>on(key)?tile(v,500,149+i*88,820,69,38,k===i?age(key):-1):'').join('')
 }
 return panel(93,16,814,405)+line('M423 91h154M129 164h186M209 237h618M650 319h200M688 380h162',green,3)+tx('：',342,147,39)+center('什么时候？去哪儿？做什么？',482,44,green)
}
const fieldImage='data:image/jpeg;base64,@田字格';
function grid(x,y,w,v,mark=''){
 return '<g><svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" style="overflow:hidden;width:'+w+'px;height:'+w+'px" viewBox="'+v+'"><image href="'+fieldImage+'" width="316" height="316"/>'+mark+'</svg></g>'
}
function handwriting(n,t){
 const {on,index,age,paper,focus,alive}=cue(n,t);
 if(n===50)return paper(B(50),[['长短','长短'],['间距','间距']])[0]+grid(301,146,398,'0 0 316 316');
 if([49,109,110].includes(n)){
   let chars='耕静植凑驯猎最谢',keys=n===49?[...chars]:n===109?[...'耕静凑猎最谢','横和横']:[],k=index(keys);
   let a=center(n===110?'每个字写一个，对照左边的字改一改。':n===109?'横和横、竖和竖之间留出空儿。':'书写提示',45,42,green);
   return a+rep(8,j=>{
     const hot=chars[j]===keys[k],x=248+j%2*270,y=86+Math.floor(j/2)*115;
     let q=hot?pulse(age(keys[k])):0;
     return grid(x+111,y,110,'79 0 79 79')+(hot?enlarge(box(x,y,109,109,'#fff0b8','#da9536',6,3+3*q)+tx(chars[j],x+54,y+54,82,red),x+55,y+55,1.05+.05*q):grid(x,y,110,[j%2*158,Math.floor(j/2)*79,79,79].join(' ')))
   })
 }
 const horse=n===115;
 const strokes=horse?['M41.5 183Q47 201 39 214','M50 186Q52 187 51 209','M57 176Q60 176 59 220']:['M31 139Q53 137 65 137','M41 122L49 121','M41 127L49 126','M41 132L50 131'];
 const keys=horse?['川','一共','三笔','最后','每两笔','之间','就不会']:n===52?['最底','短横','之间','差不多']:[];
 const k=index(keys),j=horse?[0,1,2,2,0,1,2][k]:k;
 const mark=j>=0?line(strokes[j],red,2.35):'';
 const note=horse?focus([[0,'驯　看右边的“川”'],['最后','最后一竖最长'],['每两笔','每两笔之间留点儿空儿']]):n===51?'植　哪一横伸得长？':focus([[0,'最底下的一横长'],['短横','里面的短横，间隔要匀']]);
 return grid(284,11,432,horse?'0 158 79 79':'0 79 79 79',mark)+center(note,500,46,green)
}
const idioms=[56,60,64].flatMap(i=>B(i).split('　'));
function idiomCards(n,t){
 const {index,age,on,tile}=cue(n,t);
 if(n===55){
   const keys=['杞','邯郸','竽'],k=index(keys);
   return center('日积月累　·　读准字音',86,48,green)+keys.map((v,i)=>{
     let x=192+308*i;
     return tx(['qǐ','hán dān','yú'][i],x,206,49,i===k?red:green,'middle',600)+
       tile(v,x,350,255,174,90,i===k?age(v):-1)
   }).join('')
 }
 let all=n===112,start=all?0:[56,60,64].indexOf(n)*3,list=idioms.slice(start,start+(all?9:3)),k=index(list);
 return (all?'':center(['第一行','第二行','第三行'][start/3],70,49,green))+list.map((v,i)=>{
   const x=177+323*(i%3),y=all?97+183*Math.floor(i/3):294,hot=k===i,q=hot?pulse(age(v)):0;
   const w=all?290:300,h=all?156:315;
   let a=box(x-w/2,y-h/2,w,h,hot?'#fff0b8':'#fffaf0',hot?'#da8532':'#ead8b7',17,hot?4+q*4:2);
   if(all)a+=garden(v,x-140,y-62,186,124)+tx(v.slice(0,2),x+91,y-20,34,hot?red:ink)+tx(v.slice(2),x+91,y+21,34,hot?red:ink);
   else a+=garden(v,x-144,y-132,288,192)+tx(v,x,y+111,49,hot?red:ink);
   return enlarge(a,x,y,hot?1.044+.039*q:1)
 }).join('')
}
function story(n,t){
 const {on,age,tile,alive}=cue(n,t),i=[57,58,111,61,62,63,65,66,67].indexOf(n),v=idioms[i];
 const gist=['自己骗自己','为不必要的事发愁','光顾着学别人，丢了自己的本领','前后说法对不上','情况变了，办法没变','没有真本领，混在里面凑数','见识少','自己吓自己','多此一举，反而坏事'][i];
 const key=['自己骗','用不着','光顾','对不上','情况变了','不会吹','见识少','疑神','多做'][i],hot=age(v),q=pulse(hot);
 let a=garden(v,198,7,604,402);
 if(hot>=0)a=enlarge(box(192,3,616,410,'#fff0b8','#f1b542',17,4+4*q)+a,500,210,1.01+.02*q);
 return a+tile(v,500,455,443,70,48,hot)+(on(key)?center(gist,525,34,green):'')
}
function frame(n,t){
 if(n<=11||n===114)return exchange(n,t);
 if(n<=20||n>=101&&n<=104)return patterns(n,t);
 if(n<=33||n===105||n===106)return dialogue(n,t);
 if(n<=48||n===107||n===108)return noticeClass(n,t);
 if(n<=52||[109,110,115].includes(n))return handwriting(n,t);
 if([55,56,60,64,112].includes(n))return idiomCards(n,t);
 if(n===113||n===69){
   const {index,tile,on,age}=cue(n,t),keys=n===69?['梳理','词句段','书写提示','日积月累','挑一个']:[],k=index(keys);
   return center('语文园地二　·　回顾',57,47,green)+B(69).split('\n').slice(0,5).map((v,i)=>n===113&&i<4||n===69&&on(keys[i])?tile(n===113?v.split('　')[0]:v,500,148+i*89,888,72,38,k===i?age(keys[i]):-1):'').join('')
 }
 return story(n,t)
}
