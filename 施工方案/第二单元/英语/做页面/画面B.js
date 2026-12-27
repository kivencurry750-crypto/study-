// 第二单元 Part B 的画面（接在 画面A.js 后面）
Object.assign(BA,{b1:[{r:[10,12,268,140],t:[128,262],s:'b',x:['Bye, Mum.','Love you!'],z:42,k:6},{r:[400,14,650,104],t:[486,206],s:'b',x:['Bye, Dad.'],z:42,k:6}],
 b2:[{r:[20,12,524,146],t:[300,190],s:'b',x:['Do you often say that to','your mum?'],z:40,k:6},{r:[560,12,1024,146],t:[690,176],s:'b',x:['Yes, I do.','What about you?'],z:40,k:6}],
 b3:[{r:[14,446,516,552],t:[262,432],s:'t',x:["No, I don't.",'I often make her gifts.'],z:38,k:6},{r:[650,466,1024,546],t:[800,440],s:'t',x:["That's nice."],z:42,k:6}],
 surv:[{r:[30,14,560,104],t:[360,206],s:'b',x:['Do you often do this, John?'],z:38,k:6},{r:[620,14,960,104],t:[740,216],s:'b',x:["No, I don't."],z:42,k:6}],
 l4:[{r:[30,14,490,104],t:[366,190],s:'b',x:["Let's make a card."],z:42,k:6},{r:[530,14,1024,104],t:[700,250],s:'b',x:["Let's sing and dance."],z:42,k:6}]});
CHS[4]=[[['Make a card.','做一张贺卡。'],['Draw a picture.','画一幅画。'],['Make your mum smile.','让你的妈妈笑一笑。'],['Sing a song.','唱一首歌。'],['Dance together.','一起跳舞。'],['We all like to smile.','我们都喜欢微笑。']],'kids'];
const song0=K.song,rows0=K.rowsA,MK4=(x,y,m)=>zh(x,y,m,50,m==='√'?'#1f8a45':red);
const RD=[['We express ourselves in many ways.','我们用很多种方式表达自己。',0],['We talk.','我们说话。',1],['Our mouth, face and body can all "talk".','我们的嘴巴、脸和身体都会“说话”。',1],['We draw pictures or make cards.','我们画画或者做贺卡。',2],['We sing songs or dance.','我们唱歌或者跳舞。',3],['Smile!','笑一笑！',4],['A smile can say so much!','一个微笑能表达这么多！',4]];
const S3=[0,0,300,300],GRY=(a,x,y,w,z=28,r,t=0)=>{let s='',k=-1;if(r)a.forEach((q,i)=>{const j=r.s.indexOf(q);if(j>=0&&t>=r.times[j]-.05)k=i});let X=x-(a.reduce((v,q)=>v+wid(q)*z+36,0)-36)/2;a.forEach((q,i)=>{s+=(i===k?box(X-8,y-z*.7,mw(q,z)+16,z*1.4,'#ffe48a',ORG,9,3):'')+en(X,y,q,z,{a:'start',c:i===k?ink:'#8a8078'});X+=wid(q)*z+36});return s};
Object.assign(K,{
 rowsA(f,r,t,o){return rows0(f,r,t,o)+(f.heart?'<path transform="translate(450 390) scale(1.2)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"/>':'')+(f.gifts&&t>=o_at(r,'他常常')?art('gifts',VA,[300,384,300,92]):'')},
 song(f,r,t,o){if(f.c===4)CHS[4][1]=['l2','l1','l3','l3','kids','kids'][f.i]||'kids';return song0(f,r,t,o)},
 pageB({n,big},r,t){
  const im=n===19?dA('b1',[30,76,420,226])+dA('b2',[466,76,404,218])+dA('b3',[250,306,404,100]).replace(/^/,''):n===20?[0,1,2].map(i=>art(['l1','l2','l3'][i],VA,[24+i*288,110,276,230])).join(''):art('corgi',[0,0,400,300],[300,90,300,260]);
  return pill(450,34,'课本第 '+n+' 页',30)+(n===19?dA('b1',[24,70,420,300])+dA('b2',[456,66,420,168])+dA('b3',[456,238,420,168]):im)+(big?en(450,428,big[0],42,{c:VIO,w:800,max:820})+zh(450,468,big[1],26):'')
 },
 // 说出来，做出来
 both({},r,t){const a=t>=o_at(r,'做出来'),h=t>=o_at(r,'都能');return art('b1',[20,150,420,400],[60,60,330,320])+box(90,8,270,60,'#fff3c9',ORG,18,4)+en(225,38,'Love you!',38,{c:VIO,w:700})+(a?art('gifts',VA,[500,60,370,320])+box(560,8,250,60,'#fff3c9',ORG,18,4)+zh(685,38,'做礼物',32,VIO):'')+(h?'<path transform="translate(448 230) scale(1.1)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"/>':'')+zh(450,430,'妈妈知道你爱她。',32)},
 // 调查表
 tab({s,z,marks,hug,prog,quiet},r,t){
  const N=['贺卡','拥抱','鲜花','点心和牛奶'],M=['×','√','×','×'];
  return (quiet?'':s?en(450,48,s,40,{max:840,c:VIO,w:700})+zh(450,92,z,27):en(450,56,'Do a survey',46,{c:VIO,w:800}))
   +box(70,120,760,290,'#fff','#d88a98',12,5)+seg(70,300,830,300,'#d88a98',4)+[0,1,2,3].map(i=>seg(230+i*150,120,230+i*150,410,'#d88a98',4)).join('')+en(150,356,'John',44,{w:700})
   +N.map((n,i)=>{const on=prog?t>=o_at(r,n)&&(i===3||t<o_at(r,N[i+1])):hug&&i===1;return (on?box(234+i*150,124,142,282,'#ffe48a',ORG,8,4):'')+art('ic'+i,[0,0,160,120],[238+i*150,132,134,110])+zh(305+i*150,272,n,i===3?23:27)+(marks||hug?MK4(305+i*150,356,M[i]):'')}).join('')
 },
 // 第 20 页的三幅图
 fam({i=-1,you:y},r,t){const P=[['l1','draw a picture','画一幅画'],['l2','make a card','做一张贺卡'],['l3','sing and dance','唱歌跳舞']];
  if(i>=0)return art(P[i][0],VA,[112,4,676,364])+en(450,404,P[i][1],56,{c:VIO,w:800})+zh(450,454,P[i][2],30);
  return P.map(([p,s,z],k)=>box(20+k*290,60,280,310,'#f4effd','none',22)+art(p,VA,[30+k*290,72,260,170])+en(160+k*290,280,s,34,{c:VIO,w:700,max:260})+zh(160+k*290,330,z,27)).join('')+(y?you(450,432):'')},
 song0({},r,t){return art('kids',VA,[112,4,676,364])+zh(450,424,'妈妈会怎么样？',40,VIO)},
 // 第 21 页短文
 rd({i=-1,quiet},r,t){const no=[0,1,1,2,3,4,4],Y=[36,84,84,132,180,228,228],X=[60,60,236,60,60,60,236];
  return box(30,8,840,258,'#f8f9ee','#7fb85a',18,5)+RD.map(([s],k)=>{const f=k===0||k===1||k===3||k===4||k===5,q=(f&&no[k]?no[k]+'. ':'')+s,z=30;return (k===i?box(X[k]-10,Y[k]-23,wid(q,1)*z+20,46,'#ffe48a',ORG,10,3):'')+en(X[k],Y[k],q,z,{a:'start',w:600})}).join('')
   +[1,2,3,4].map((n,k)=>art('ph'+n,S3,[90+k*184,284,164,132])+box(158+k*184,424,30,30,'#fff','#7fb85a',5,4)).join('')+(i>=0&&!quiet?box(40,418,820,54,'#fffdf6','none',14)+zh(450,446,RD[i][1],29):'')},
 // 给照片标号
 num({q,pre=[],cue},r,t){const A=[1,4,2,3],c=cue?o_at(r,cue):0,now=t>=c,F=pre.concat(q>0?[A[q-1]]:[]),big=now?q:q-1,last=cue&&q===3&&t>=o_at(r,'写三');
  return art('ph'+(big+1),S3,[60,20,360,360],big===0?'<ellipse cx="148" cy="142" rx="34" ry="46" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>':'')
   +['1. We talk.','2. We draw pictures or make cards.','3. We sing songs or dance.','4. Smile!'].map((s,k)=>box(450,30+k*62,430,52,(last?3:F[big])===k+1&&(big<q||last)?'#ffe48a':'#f8f9ee','none',10)+en(464,56+k*62,s,27,{a:'start',max:402})).join('')
   +[0,1,2,3].map(k=>art('ph'+(k+1),S3,[452+k*108,290,100,90])+box(478+k*108,390,48,48,'#fff',k===big?ORG:'#7fb85a',8,4)+(k<F.length||last&&k===3?en(502+k*108,415,k===3?3:F[k],38,{c:red,w:800}):'')).join('')+zh(240,430,'看图，写一到四',28,'#8a8078')},
 // 写一写
 wr({ans,full,quiet},r,t){const L=(x,w)=>[-32,-10,12,34].map(d=>seg(x,250+d,x+w,250+d,d===12?'#8a8078':'#c9c2b6',d===12?3:2)).join(''),a=ans&&(full||t>=o_at(r,'long')),b=ans&&(full||t>=o_at(r,'short'));
  return art('corgi',[0,0,400,300],[50,6,260,196])+en(340,110,'I love my dog.',46,{a:'start',w:600})+en(40,250,'It has a',42,{a:'start',w:600})+L(196,150)+en(366,250,'body and',42,{a:'start',w:600})+L(556,170)+en(746,250,'legs.',42,{a:'start',w:600})+(a?en(271,248,'long',46,{c:VIO,w:700}):'')+(b?en(641,248,'short',46,{c:VIO,w:700}):'')
   +(quiet?'':ans?zh(450,366,'它有长长的身体和短短的腿。',30):GRY(['big','fat','long','short','slow','thin'],450,366,0,34,r,t)+zh(450,436,'从灰色的词里选，写在横线上',27))},
 sq({s,blank,ex},r,t){const L=[-32,-10,12,34].map(d=>seg(110,300+d,820,300+d,d===12?'#8a8078':'#c9c2b6',d===12?3:2)).join('');
  if(!blank)return art('sqr',[0,0,400,400],[40,60,280,320])+(s?bubble({r:[330,90,870,260],t:[276,190],s:'l',x:['I often make a card for my dad.','What about you?'],z:32,k:4},true)+zh(600,320,'我常常给爸爸做贺卡。你呢？',28):'');
  return art('sqr',[0,0,400,400],[70,10,190,190])+zh(560,100,'你常常为家人做什么？',36,VIO)+en(70,300,'I',46,{a:'start',w:600})+L+en(840,300,'.',46,{a:'start'})+(ex?en(465,298,'often draw a picture for my mum',42,{c:VIO,w:700,max:690})+zh(450,400,'我常常给妈妈画一幅画。',30):GRY(['dance','draw a picture','make a card','sing'],450,400,0,34,r,t))},
 endB({},r,t){const e=t>=o_at(r,'先对'),P=['talk','l1','l3','ph2'],Z=['说话','画画','唱歌','微笑'];return e?zh(450,170,'看完啦！',84,VIO)+en(450,290,'Love you!',60,{c:red,w:800})+pill(450,390,'去打卡吧！',36):en(450,90,'Do you often …?',60,{c:VIO,w:800})+zh(450,150,'你常常……吗？',30)+Z.map((z,i)=>t>=o_at(r,z)?box(36+i*210,200,198,220,'#f4effd','none',18)+art(P[i],i===3?S3:VA,[44+i*210,212,182,140])+zh(135+i*210,386,z,30):'').join('')}
});
