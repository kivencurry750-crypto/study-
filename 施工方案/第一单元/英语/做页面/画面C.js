// Part C 的画面。sc 放一幅图和气泡，n 是放出几个气泡，blank 时没说出来的气泡先空着
const SCV=[0,0,1040,560],BC={
 c1:[{r:[30,20,520,190],t:[385,245],s:'b',x:["Hi! I'm John.",'Where are you from?'],zx:['你好！我是 John。','你来自哪里？']},{r:[545,20,1024,190],t:[668,225],s:'b',x:["I'm from Henan, China.",'My name is Linlin.'],zx:['我来自中国河南。','我叫林林。']}],
 c2:[{r:[20,14,740,180],t:[320,222],s:'b',x:["Sawat di kha! Hello! I'm from Thailand.",'Do you like pineapple rice?'],zx:['你好！我来自泰国。','你喜欢菠萝饭吗？']},{r:[800,60,990,170],t:[790,240],s:'b',x:['Yes.'],zx:['喜欢。']}],
 c3:[{r:[440,50,740,170],t:[590,240],s:'b',x:['After you.'],zx:['您先请。']},{r:[770,50,1030,170],t:[860,240],s:'b',x:['Thank you.'],zx:['谢谢你。']}],
 r0:[{r:[60,20,500,150],t:[405,215],s:'b',z:33,x:['Zoom, look!','This book is so cool!'],zx:['Zoom，快看！','这本书太酷了！']},{r:[770,24,960,130],t:[745,172],s:'b',x:['Wow!'],zx:['哇！']}],
 r1:[{r:[20,14,480,150],t:[250,228],s:'b',x:['Welcome to Russia!','Where are you from?'],zx:['欢迎来俄罗斯！','你们来自哪里？']},{r:[590,24,1024,124],t:[832,192],s:'b',x:["We're from China."],zx:['我们来自中国。']}],
 r2:[{r:[20,14,470,150],t:[178,276],s:'b',x:["Hello! I'm Zip.","What's your name?"],zx:['你好！我是 Zip。','你叫什么名字？']},{r:[560,14,1020,150],t:[690,238],s:'b',x:["Hi! I'm Ra.",'Nice to meet you.'],zx:['你好！我是 Ra。','很高兴认识你。']},{r:[380,400,650,530],t:[318,430],s:'l',x:['Nice to meet','you too.'],zx:['','我也很高兴认识你。']}],
 r3:[{r:[20,60,430,160],t:[262,340],s:'b',x:["Bear, who's that?"],zx:['大熊，那是谁？']},{r:[446,16,1030,112],t:[880,184],s:'b',z:38,x:["That's my neighbour, Beaver."],zx:['那是我的邻居，河狸。']}],
 r4:[{r:[620,30,1030,180],t:[588,186],s:'l',z:35,x:['Look! Pandas!',"We're back in China!"],zx:['看！大熊猫！','我们回到中国啦！']},{r:[398,400,650,530],t:[372,340],s:'l',z:33,x:['East or west,','home is best!'],zx:['走到哪里，','都是家里最好！']}],
 r5:[{r:[310,70,660,176],t:[530,250],s:'b',x:['What a trip!'],zx:['多棒的旅行啊！']},{r:[690,20,960,126],t:[800,168],s:'b',x:['What fun!'],zx:['真好玩！']}]};
for(const k in BC)for(const b of BC[k]){b.z=b.z||(k==='c2'?36:42);b.k=6;const [x0,y0,x1,y1]=b.r,n=b.x.length,H=b.z*(n*1.3+b.zx.filter(Boolean).length*1.08)/.92,d=Math.max(0,H-(y1-y0));b.ro=y0<60?[x0,Math.max(4,y0-10),x1,Math.max(4,y0-10)+(y1-y0)+d]:y1>500?[x0-6,y1-(y1-y0)-d,x1+6,y1]:[x0-6,y0-d/2,x1+6,y1+d/2]}
const NAT=['Russia','Egypt','Canada','China'],NATZ=['俄罗斯','埃及','加拿大','中国'];
const scArt=(p,d,{a=-1,n=9,blank,rings=[],hide}={},t=9,r)=>art(p,SCV,d,(l=>bubs(l,a,r,t))((BC[p]||[]).filter((b,i)=>i<n||blank).map((b,i)=>i<n?b:{...b,x:[],line:1}))+rings.map(x=>g(ringR(x,1.1),smooth(t/.6))).join('')+(hide?box(590,232,430,96,'#fff','#a8443c',22,6)+zh(805,280,'？',76,red):''));
const PO=[[150,130,152,228,106],[688,130,648,258,124],[484,130,390,316,118],[165,0,165,502,102],[600,0,572,504,98]];
// 海报：人物圈里的话亮
// 正在说的：别处变暗，说话的人留亮；气泡放大铺浅黄，lit 是读到的哪几行（黄底红线），其他行变淡
const PT=[["Hi!","I'm Mary.","I'm from",'the USA.'],['Sawat di kha!',"I'm Malee.","I'm from",'Thailand.'],['Nihao!',"I'm Linlin.",'Welcome','to China!'],['Hello!',"I'm Amy.","I'm from",'the UK.'],['Hi!',"I'm Mike.","I'm from",'Canada.']],
 PB=[[152,244,122,34,'#2b8496'],[640,264,136,31,'#c9660c'],[390,326,130,37,'#c8402c'],[158,498,106,31,'#357a45'],[550,478,122,36,'#3a57a0']],
 PH=[[96,84,86,92],[688,84,88,92],[478,158,78,84],[222,346,84,84],[694,492,84,100]];
const poOn=(i,lit)=>{const [x,y,R,z,c]=PB[i],[a,b,p,q]=PH[i],dy=z*1.3;
 return '<path fill="#20352b" opacity=".6" fill-rule="evenodd" d="M0 0H780V605H0ZM'+(a-p)+' '+b+'a'+p+' '+q+' 0 1 0 '+2*p+' 0a'+p+' '+q+' 0 1 0 '+(-2*p)+' 0Z"/>'+dot(x,y,R,'#fffbe6',ORG,12)
  +PT[i].map((l,k)=>{const on=!lit||lit.includes(k),w=mw(l,z,800),v=y+(k-1.5)*dy;return '<g opacity="'+(on?1:.35)+'">'+(lit&&on?box(x-w/2-9,v-z*.62,w+18,z*1.22,'#ffe048','none',9)+seg(x-w/2,v+z*.62,x+w/2,v+z*.62,red,5):'')+en(x,v,l,z,{w:800,c})+'</g>'}).join('')};
// 念到第几句：英文、中文都按句子数，中文念到第几句，英文就亮第几句
const poNow=(s,z,r,t)=>{const zc=/[\u4e00-\u9fff]/.test(r.s),A=zc?z.replaceAll('|','').match(/[^。！？]+[。！？]/g):cut(s.replaceAll('|',' ')),c=Math.max(0,now(r,A,t));let k=0;return s.split('|').map(l=>{const n=cut(l).length,a=k;k+=/[.!?]$/.test(l)?n:n-1;return cut(l).map((q,i)=>[q.trim(),a+i===c])})};
const poLit=(i,L)=>{const on=L.flat().filter(q=>q[1]).map(q=>q[0]).join(' ');return PT[i].map((l,k)=>on.includes(l)?k:-1).filter(k=>k>=0)};
const poArt=(d,i=-1,vb=[0,0,780,605],lit)=>art('poster',vb,d,i<0?'':poOn(i,lit))+(vb[2]>700?frm(d,'#b9d4c6'):'');
const NAMES=['Mary','Malee','Linlin','Amy','Mike'],ZOOMV=[[0,30,290,310],[500,30,280,360],[250,120,290,430],[0,290,330,315],[418,332,362,273]];
// 故事：p 哪一页，m 走到第几站，n 说出来几个气泡，a 正在读的，act 讲到谁谁亮 [第几个,触发词,第几行]，rings 说到时圈出来，frm 从哪一页翻过来
const STOP=['书外面','俄罗斯','埃及','加拿大','中国','走出来'],SD=[74,52,752,405];
const last2=(A,r,t,k)=>{let j=-1,b=-1;(A||[]).forEach((c,i)=>{const w=c[k]?o_at(r,c[k]):0;if(t>=w&&w>=b){b=w;j=i}});return j};
Object.assign(K,{
 st({p,m,n=0,a=-1,act,rings=[],tag,names,frm:fr,at,hide},r,t){
  let B=(BC[p]||[]).slice(0,n);const j=last2(act,r,t,1);if(act){a=j<0?-1:act[j][0];if(j>=0)B=B.map((b,i)=>i===a?{...b,only:act[j][2]||b.x.map((_,k)=>k)}:b)}
  const R=rings.filter(q=>on2(r,q[4],t)),sc=(q,over='')=>art(q,SCV,SD,over),v=fr?smooth((t-o_at(r,at))/.9):1;
  const cur=sc(p,R.slice(-1).map(q=>g(p==='r4'?ringR(q,1.1).replaceAll(ORG,'#ffe95c'):ringR(q,1.1),smooth((t-(q[4]?o_at(r,q[4]):0))/.4))).join('')+(hide?box(590,232,430,96,'#fff','#a8443c',22,6)+zh(805,280,'？',76,red):'')+bubs(B,a,r,t));
  const body=v>=1?cur:p==='r1'?sc(fr)+'<g opacity="'+v+'" transform="translate(450 254) scale('+(.15+.85*v)+') translate(-450 -254)">'+cur+'</g>':'<g transform="translate('+(-900*v)+' 0)">'+sc(fr)+'</g><g transform="translate('+(900*(1-v))+' 0)">'+cur+'</g>';
  const mm=v<.5?m-1:m,map=STOP.map((s,i)=>{const x=84+i*146.4,on=i===mm;return (i?seg(x-94,25,x-54,25,i<=mm?ORG:'#d9d3ca',5):'')+box(x-52,6,104,38,on?'#ffe48a':i<mm?'#fff3cf':'#f3f0ea',on?ORG:'none',19,4)+zh(x,25,i===4&&hide?'？':s,23,on?'#6b4a00':i<mm?'#8a7440':'#a59d92')}).join('');
  const T=(tag||[]).filter(q=>on2(r,q[1],t));
  return body+map+(names?[['Zip　小松鼠','Zip',300],['Zoom　小熊','Zoom',600]].filter(q=>on2(r,q[1],t)).map(q=>pill(q[2],473,q[0],30)).join(''):'')+T.map((q,i)=>pill(450+(i-(T.length-1)/2)*250,473,q[0],30)).join('')
 }
});
Object.assign(K,{
 proj({note},r,t){
  return en(450,40,'Project: Make a poster for the food festival',34,{c:VIO,w:700,max:840})+['c1','c2','c3'].map((p,i)=>scArt(p,[14+i*294,90,284,176],{n:0})+frm([14+i*294,90,284,176])).join('')
   +(note?pill(450,316,'第 1 题　上课听了录音再做',26,'#eee','#8a8078')+en(450,374,'What happens at the food festival?',40,{c:VIO,w:700,max:820})+zh(450,424,'美食节上发生了什么？',30):zh(450,330,'做一张美食节海报',40)+pill(450,400,'课本第 10 页',28))
 },
 sc({p,a=-1,n,blank,rings,s,z,note,you:y,hide,key},r,t){
  return scArt(p,[10,12,880,474],{a,n,blank,rings,hide},t,r)+(note?note.map((l,i)=>pill(450,50+i*46,l,34)).join(''):'')+(y?you(450,434,y===1?'轮到你读':y):'')
 },
 nest(f,r,t,o){
  const h=on2(r,'河南',t),c=on2(r,'再说中国',t);
  return en(450,56,"I'm from Henan, China.",56,{w:700})+oval(450,270,300,140,c?'#fff0cf':'#f7f5f1',c?ORG:'#cfc8bd',c?7:3)+en(600,230,'China',50,{c:c?red:'#8a8078',w:800})+zh(600,284,'中国',30)
   +oval(330,280,120,76,h?'#ffe48a':'#fff',h?ORG:'#cfc8bd',h?7:3)+en(330,264,'Henan',42,{c:h?red:'#8a8078',w:800})+zh(330,310,'河南',27)+pill(450,454,'小地方 → 大地方',32)
 },
 pic({s,z},r,t){return art('pine',[0,0,400,240],[200,20,500,300])+en(450,364,s,60,{c:VIO,w:800})+zh(450,424,z,36)},
 three({you:y},r,t){return ['c1','c2','c3'].map((p,i)=>scArt(p,i<2?[14+i*438,8,430,232]:[235,246,430,232])).join('')+(y?you(780,400):'')},
 poster({i=-1,s,z,zoom,you:y},r,t){
  if(zoom)return poArt([30,20,300,440],i,ZOOMV[i],[2,3])+wrap(s,12).map((l,k)=>en(610,170+k*66,l,58,{w:800,c:'#c8402c'})).join('')+zh(610,310,z,34)+(y?you(610,410):'');
  const N=s&&poNow(s,z,r,t);
  return poArt([8,6,s?600:624,484],i,undefined,s&&poLit(i,N))+(s?N.map((l,k)=>{const o={w:700,max:270},S=s.split('|')[k],zz=34*Math.min(1,270/mw(S,34,700));let u=752-mw(S,zz,700)/2;return l.map(([q,on])=>{const w=mw(q,zz,700),h=(on?hi(u,64+k*58,w,zz):'')+en(u,64+k*58,q,zz,{w:700,a:'start'});u+=w+mw(' ',zz,700);return h}).join('')}).join('')+z.split('|').map((l,k)=>zh(752,78+s.split('|').length*58+k*40,l,27)).join(''):zh(765,230,'美食节',40,VIO)+zh(765,280,'海报',40,VIO))
 },
 make({},r,t){
  return box(40,30,440,420,'#fffdf6','#b9d4c6',16,6)+'<g stroke-dasharray="12 10">'+oval(190,180,100,110,'#fff','#b9b2a6',4)+oval(370,250,84,60,'#fff','#b9b2a6',4)+'</g>'+zh(190,180,'画自己',28,'#8a8078')+zh(370,250,'画食物',25,'#8a8078')
   +en(500,150,"Hi! I'm",42,{a:'start',w:700,c:VIO})+seg(640,170,860,170,'#8a8078',4)+zh(750,196,'你的名字',24,'#8a8078')+zh(690,232,'你好！我是……',26)+en(500,280,"I'm from",42,{a:'start',w:700,c:VIO})+seg(674,300,800,300,'#8a8078',4)+zh(737,326,'你的城市',24,'#8a8078')+zh(690,366,'我来自中国……',26)+en(808,284,', China.',36,{a:'start',w:700,c:VIO,max:86})
 },
 qa({w,n,a=-1,blank},r,t){
  const b=w==='boy',i=b?4:0,L=b?[["What's this boy's name?",'这个男孩叫什么名字？',"boy's"],["He's Mike.",'他是 Mike。','He'],['Where is he from?','他来自哪里？','he'],["He's from Canada.",'他来自加拿大。','Canada']]:[["What's this girl's name?",'这个女孩叫什么名字？',"girl's"],["She's Mary.",'她是 Mary。','She'],['Where is she from?','她来自哪里？','she'],["She's from the USA.",'她来自美国。','USA']];
  if(blank){const g1=on2(r,"girl's",t),g2=on2(r,'she',t);if(!g1)L[0][0]="What's this ______ name?";if(!g2)L[2][0]='Where is ____ from?'}
  return poArt([10,70,288,340],i,ZOOMV[i],a<0?undefined:a<2?[1]:[2,3])+L.map(([s,z,k],q)=>(blank?q%2===0:q<n)?box(310,14+q*118,456,106,q===a?'#fff0b8':q%2?'#eef7f6':'#f4effd',q===a?ORG:'none',20,5)+en(538,50+q*118,s,36,{w:700,key:k,max:426})+(q===a?seg(538-Math.min(426,mw(s,36,700))/2,74+q*118,538+Math.min(426,mw(s,36,700))/2,74+q*118,red,4):'')+zh(538,96+q*118,z,25):'').join('')
 },
 pos({},r,t){return [['boy','男孩'],["boy's",'男孩的']].map(([s,z],i)=>box(150+i*320,110,280,190,'#f4effd','none',24)+(i?en(290+i*320,180,'boy',70,{w:800,c:VIO,a:'end'})+en(292+i*320,180,"'s",70,{w:800,c:red,a:'start'}):en(290,180,s,70,{w:800,c:VIO}))+zh(290+i*320,254,z,34)).join('')+en(450,390,"boy's name",54,{w:700,key:"boy's"})+zh(450,444,'男孩的名字',30)},
 self({},r,t){
  const S=[['I can greet new people and politely offer help.','我会和新朋友打招呼，会有礼貌地帮忙'],['I can say the name of different countries.','我会说不同国家的名字'],['I can introduce my teachers and classmates.','我会介绍老师和同学'],['I can read and spell words with "a-e".','我会读、会拼有 a-e 的单词']],C=['#a88ad8','#5cc0c4','#f8d458'],m=picks();
  return ['还需要帮忙','大部分会了','我会了！'].map((s,i)=>{const on=on2(r,['点紫色','点蓝色','点黄色'][i],t);return art('monsters',[i*320,20,280,220],[540+i*118,4,112,88])+zh(596+i*118,106,s,20,on?ink:'#b9b2a6')}).join('')+en(24,60,'Self-assessment',42,{a:'start',c:VIO,w:800})
   +S.map(([s,z],q)=>box(14,126+q*90,872,82,'#f7f3fd','none',16)+en(30,154+q*90,(q+1)+'. '+s,27,{a:'start',w:600,max:490})+'<text x="54" y="'+(190+q*90)+'" font-size="20" fill="#6b625a" dy=".2em">'+z+'</text>'+C.map((c,i)=>'<g class="pk" role="button" style="cursor:pointer" onclick="event.stopPropagation();pick('+q+','+i+')">'+box(546+i*118,130+q*90,100,74,m[q]===i?'#fff':'transparent',m[q]===i?c:'none',14,6)+'<g opacity="'+(m[q]===undefined||m[q]===i?1:.35)+'">'+art('monsters',[i*320,20,280,220],[552+i*118,133+q*90,88,68])+'</g></g>').join('')).join('')
 },
 cover({q},r,t){return scArt('r0',[60,6,780,420],{n:0})+(q?box(270,150,360,120,'#fff','#e0a828',26,6)+zh(450,210,'几个国家？',54,VIO):pill(330,60,'Zip 小松鼠',30)+pill(600,60,'Zoom 小熊',30))+zh(450,456,'Reading time　课本第 12～13 页',28)},
 four({q,cue,talk:tk,end,zh:z},r,t){
  if(end&&on2(r,'读完',t))return zh(450,210,'看完啦！',84,VIO)+pill(450,320,'去打卡吧！',36);
  return ['r1','r2','r3','r4'].map((p,i)=>{const d=[20+(i%2)*436,8+(i>>1)*242,424,232];if(q)return box(...d,'#efe9fa','#c9b8ea',18,4)+zh(d[0]+212,d[1]+116,'？',90,'#a48fd0');const v=!cue||on2(r,(z?NATZ:NAT)[i],t);
   return scArt(p,[d[0],d[1],424,228],{n:0})+(v?box(d[0]+90,d[1]+176,244,50,'#fff',ORG,24,4)+en(d[0]+170,d[1]+201,NAT[i],30,{w:800,c:VIO})+zh(d[0]+274,d[1]+201,NATZ[i],25):box(...d,'#fff','none',18).replace('/>',' opacity=".62"/>'))}).join('')+(q?box(320,196,260,88,'#fff',ORG,24,5)+zh(450,240,'几个国家？',42,VIO):'')
 }
});
function picks(){try{return JSON.parse(localStorage.getItem('en1c-self')||'{}')}catch(e){return {}}}
function pick(q,i){const m=picks();m[q]=i;try{localStorage.setItem('en1c-self',JSON.stringify(m))}catch(e){}board.firstElementChild.outerHTML=frame(shot,elapsed)}
