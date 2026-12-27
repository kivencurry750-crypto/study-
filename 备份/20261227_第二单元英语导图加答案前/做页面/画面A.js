// 第二单元 Part A 的画面
const VA=[0,0,1040,560];
const BA={d1:[{r:[14,6,560,146],t:[322,184],s:'b',x:['Your dog is cute. It has a','long body and short legs.'],z:42,k:6},{r:[640,40,1020,140],t:[830,180],s:'b',x:["Yes, that's right."],z:42,k:6}],
 d2:[{r:[10,14,380,120],t:[190,180],s:'b',x:['Do you like dogs?'],z:42,k:6},{r:[560,400,1034,540],t:[528,352],s:'t',x:['Yes, I do. Dogs are friendly.','They can help us too.'],z:33,k:6}]};
const dA=(p,d,a=-1,n=9,over='')=>art(p,VA,d,(BA[p]||[]).map((b,i)=>i<n?bubble(b,i===a):'').join('')+over);
const PHV=[0,0,300,380],AW=['rabbit','goldfish','monkey','fox','panda'];
const capA=(r,s,z,key='',y=410)=>{const j=r.j===1;return en(j?390:450,y,s,44,{key,max:j?660:840})+zh(j?390:450,y+44,z,27)};
const CH1=[['You are happy.','你很快乐。'],['Jump and dance.','跳一跳，跳支舞。'],['You are happy.','你很快乐。'],['Smile and sing.','笑一笑，唱首歌。'],['Love makes you happy,','爱让你快乐，'],['And love is everything!','爱就是一切！']];
const CH2=[['I have a cat.','我有一只猫。'],["He's old and fat,",'他又老又胖，'],["And he's also very slow.",'而且他也很慢。'],['His tail is long.','他的尾巴很长。'],['His legs are short.','他的腿很短。'],["But I love him, don't you know?",'可是我很爱他，你知道吗？']];
const CH3=[['He likes to run.','他喜欢跑步。'],['She likes to jump.','她喜欢跳。'],['We sing and dance.','我们唱歌跳舞。'],['Be happy and have fun!','开开心心，玩个痛快！']];
const CHS={1:[CH1,'kids'],2:[CH2,'oldcat'],3:[CH3,'happy']};
// 头一个词的 e 标红
const eRed=(x,y,s,z,o={})=>{const {max=0,w=600}=o;if(max)z=Math.min(z,max/wid(s,1));const m=s.match(/^(\S*?)e( .*)?$/);if(!m)return en(x,y,s,z,o);return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||'start')+'" dy=".34em" font-size="'+z+'" font-weight="'+w+'" fill="'+(o.c||ink)+'" style="font-family:'+EN+'">'+esc(m[1])+'<tspan fill="'+red+'">e</tspan>'+esc(m[2]||'')+'</text>'};
const fourL=(x,y,w)=>[-45,-15,15,45].map(d=>seg(x,y+d,x+w,y+d,d===15?'#8a8078':'#c9c2b6',d===15?3:2)).join('');
const SP=[['sing','we',1,'我们'],['point','he',1,'他'],['bed','bed',0,'床'],['flam','leg',0,'腿']];
Object.assign(K,{
 cards({hot=-1},r,t){
  return WORDS.map((w,i)=>{const row=i<4?0:i<8?1:2,n=[4,4,3][row],k=i-[0,4,8][row],W=196,x=450-n*(W+12)/2+k*(W+12)+6,y=8+row*164,on=i===hot,v=hot<0&&r.pop?smooth((t-i*.12)/.3):1;
   return g(box(x,y,W,156,on?'#ffe48a':'#f4effd',on?ORG:'none',16,5)+art(w.pic[0],w.pic[1],[x+10,y+8,W-20,84])+en(x+W/2,y+110,w.w,32,{c:VIO,w:700,max:176})+zh(x+W/2,y+138,w.cn,19),v)}).join('')
 },
 pageA({n,ask,big},r,t){
  const im=n===15?art('kids',VA,[150,66,600,324]):n===16?dA('d1',[14,76,430,300])+dA('d2',[456,76,430,300]):n===17?art('pet',VA,[150,66,600,324]):art('happy',VA,[150,66,600,324]);
  return pill(450,34,'课本第 '+n+' 页',30)+im+(big?en(450,416,big[0],44,{c:VIO,w:800,max:820})+zh(450,464,big[1],28):'')
 },
 // 歌谣：哪一行亮
 song(f,r,t){
  const {c,i=-1,you:y}=f;
  const [L,p]=CHS[c],n=L.length,h=n>4?62:80,y0=250-(n-1)*h/2-14,o=t*5;
  const A=c===2?['none','scale(1.02)'][0]:'',mv=i>=0&&c!==2?Math.abs(Math.sin(o))*-6:0;
  const R=c===3?[[90,96,190,240],[770,70,250,350],[240,170,560,370],[]][i]:c===2?[null,null,null,[720,60,220,320],[330,430,460,80],null][i]:null;
  return '<g transform="translate(0 '+mv+')">'+art(p,VA,[8,96,430,232],R&&R.length?ringR(R,1.6):'')+'</g>'+(i>=0&&!f.quiet?zh(222,374,L[i][1],29):'')
   +L.map(([s],k)=>(k===i?box(452,y0+k*h-h*.44,442,h*.88,'#ffe48a',ORG,16,4):'')+(c===3?eRed(470,y0+k*h,s,36,{max:410}):en(470,y0+k*h,s,36,{a:'start',max:410,key:c===2?['cat','fat','slow','long','short','love'][k]:''}))).join('')+(y?you(222,440):'')
 },
 da({p,a=-1,n=9,s,z,rings=[],you:y,key,zoom},r,t){
  const d=[112,4,676,364];
  return (zoom?art('d2',[560,20,480,290],[150,4,600,364]):dA(p,d,a,n,rings.map(x=>ringR(x,1.3)).join('')))+(s?capA(r,s,z,key):'')+(y?you(450,434):'')
 },
 // 句子一部分一部分标出来
 parts(f,r,t,o){
  const P=[['It has','#7440c4','It has'],['a long body','#b4510f','a long body'],['and','#231f20',''],['short legs.','#0c7785','short legs']];let x=0;const z=46,w=P.map(q=>wid(q[0],1)*z),T=w.reduce((a,b)=>a+b+16,-16);x=450-T/2;
  const on=c=>c&&t>=o_at(r,c),im=art('d1',[400,290,400,260],[250,4,400,260],(on('a long body')?ringR([530,424,170,64],.55):'')+(on('short legs')?ringR([530,470,170,58],.55):''));
  return im+P.map(([s,c,q],i)=>{const v=on(q),k=(v?box(x-6,318,w[i]+12,62,'#fff3c9','none',12)+seg(x,386,x+w[i],386,c,6):'')+en(x+w[i]/2,350,s,z,{c:v||!q?c:'#8a8078',w:700});x+=w[i]+16;return k}).join('')+zh(450,434,'它有长长的身体和短短的腿。',29)
 },
 rowsA({rows,you:y,pic},r,t){
  const n=rows.length;return rows.map(([s,z,key,cue],i)=>{const Y=(n>2?84:n<2?200:130)+i*(n>2?120:170),v=on2(r,cue,t)?1:0;return v?box(90,Y-54,720,n>2?104:134,i%2?'#eef7f6':'#f4effd','none',24)+en(450,Y-(n>2?12:12),s,n>2?42:50,{key,max:680,w:700,c:ink})+zh(450,Y+(n>2?30:42),z,n>2?25:29):''}).join('')+(y?you(450,452):'')
 },
 five({s,z,who:w=-1,lit=[],rings,only,blank,ans},r,t){
  const X=[0,1,2,3,4],B=i=>[84+i*148,14,140,182];
  if(only)return art('an0',[0,0,200,260],[70,50,290,376],ans?(t>=o_at(r,'long ears')?ringR([58,0,90,72],.32):'')+(t>=o_at(r,'short tail')?ringR([148,198,46,40],.3):''):'')
   +(blank?en(400,170,"It's",50,{a:'start',w:700})+seg(500,194,720,194,'#8a8078',5)+en(400,280,'It has',50,{a:'start',w:700})+seg(550,304,840,304,'#8a8078',5):en(400,150,"It's white.",50,{a:'start',w:700,key:'white'})+(t>=o_at(r,'It has')?en(400,236,'It has long ears',46,{a:'start',w:700,key:'long'})+en(400,300,'and a short tail.',46,{a:'start',w:700,key:'short'}):'')+zh(400,366,'它是白色的。',26,'#5a5048','start')+zh(400,406,'它有长长的耳朵，还有一条短短的尾巴。',26,'#5a5048','start'));
  const Bw=[{r:[210,150,700,290],t:[176,176],s:'l',x:s?wrap(s,24):[],z:44,k:6},{r:[430,170,800,280],t:[858,190],s:'r',x:s?[s]:[],z:44,k:6}];
  return box(76,8,748,196,'#eeeae4','#8a8078',22,3)+X.map(i=>{const on=lit.includes(i),d=B(i);return (on?box(...d,'#ffe48a',ORG,18,4):'')+art('an'+i,[0,0,200,260],[d[0]+6,d[1]+4,128,172],rings&&i===3?ringR([26,14,140,70],.3)+ringR([142,80,54,140],.3):'')}).join('')
   +art('guess',[0,0,1040,360],[110,206,680,236],w>=0?bubble(Bw[w],true):'')+(z?zh(450,466,z,28):!s&&!lit.length?en(450,466,'Describe and choose',32,{c:VIO,w:700}):'')
 },
 petA({i,lab,z},r,t){
  const x=38+i*246,R=lab==='long'?[x+96,130,90,110]:lab==='short'?[x,326,80,80]:null;
  return art('pet',VA,[80,4,740,398],R?ringR(R,1):ringR([x-6,122,238,300],1.1))+en(400,442,lab,58,{c:VIO,w:800,a:'end'})+zh(440,446,z,34,'#5a5048','start')
 },
 rab({s,z,cue},r,t){const q=c=>s&&s.includes('long')&&t>=o_at(r,r.cn?(c==='long ears'?'长长':'短短'):c);return art('girlR',VA,[112,4,676,364],(q('long ears')?ringR([706,74,132,200],1.2):'')+(q('short tail')?ringR([556,400,80,84],1.2):''))+(s?capA(r,s,z):'')},
 cat0({},r,t){return art('oldcat',VA,[112,4,676,364])+zh(450,420,'他长什么样？',40,VIO)},
 // ---- Let's spell
 sp0({},r,t){return art('happy',VA,[40,60,560,302])+en(740,140,"Let's spell",46,{c:VIO,w:800,max:270})+box(660,190,160,130,'#fff3c9',ORG,24,5)+en(740,250,'-e',88,{c:red,w:800})+pill(320,410,'课本第 18 页',30)},
 three({snd},r,t){return ['he','she','we'].map((s,i)=>{const on=snd||t>=r.times[[0,4,9][i]];return box(290,24+i*132,320,112,on?'#ffe48a':'#f4effd',on?ORG:'none',22,4)+eRed(450,80+i*132,s,80,{a:'middle',w:800})}).join('')+(snd?en(450,450,'/iː/',50,{c:red}):'')},
 who3({},r,t){const c=['he','she','we'],R=[[90,96,190,240],[770,70,250,350],[240,170,560,370]],Z=['他','她','我们'];return art('happy',VA,[112,4,676,364],R.map((x,i)=>t>=o_at(r,'是 '+c[i])||i===2&&t>=o_at(r,'就是')?ringR(x,1.2):'').join(''))+c.map((s,i)=>t>=o_at(r,i===2?'就是':'是 '+c[i])?eRed(180+i*250,430,s,56,{w:800})+zh(306+i*250,434,Z[i],32):'').join('')},
 tags({num,cue},r,t){
  const W=['be','he','me','she','we'],N={me:1,she:2,be:3,we:4,he:5},C=['第一个','第二个','第三个','第四个','第五个'];
  return W.map((s,i)=>{const row=i<3?0:1,x=row?200+(i-3)*270:65+i*270,y=70+row*180,on=num&&t>=o_at(r,C[N[s]-1]);return '<path d="M'+x+' '+(y-14)+'L'+(x+70)+' '+(y-24)+'L'+(x+36)+' '+(y+60)+'Z" fill="#fbdfe6"/>'+box(x+20,y,220,120,on?'#ffe48a':'#f2c7c9','none',12)+box(x+44,y+34,54,54,'#fff','#8a8078',10,3)+(on||num===2?en(x+71,y+62,N[s],44,{c:red,w:800}):'')+eRed(x+116,y+60,s,54,{w:800,max:112})}).join('')+(cue?(cue[0]==='听'?en(450,408,'Read, listen and number.',30,{c:VIO,w:700}):'')+pill(450,450,cue,26):'')
 },
 bl({c,hot=-1,all,you:y},r,t){const p=c==='she'?'sh':c[0],n=[p,'e'],P=[{b:'b',h:'h',m:'m',sh:'ʃ',w:'w'}[p],'iː'];
  return n.map((s,i)=>{const on=all||i===hot,x=all?450+(i?wid(p,1)*75+0:-wid('e',1)*75):330+i*240;return (on&&!all?box(x-90,90,180,190,'#ffd75a','none',26):'')+en(x,190,s,all?150:130,{c:i?red:VIO,w:800})}).join('')+(all?en(450,330,'/'+P.join('')+'/',46,{c:'#6b645c'}):en(330,330,'/'+P[0]+'/',44,{c:hot===0?ORG:'#8a8078'})+en(570,330,'/iː/',44,{c:hot===1?ORG:'#8a8078'}))+(y?you(450,430):'')
 },
 ee({n,snd},r,t){return [['e','leg','/e/','短短的'],['-e','he','/iː/','长长的']].map(([a,b,p,z],i)=>box(70+i*400,40,360,340,i===n-1?'#fff3c9':'#f4effd',i===n-1?ORG:'none',26,5)+en(250+i*400,116,a,92,{c:red,w:800})+(i<n?en(250+i*400,220,b,66,{w:700})+en(250+i*400,296,p,48,{c:VIO})+zh(250+i*400,350,z,30):'')).join('')},
 pick({q,ans},r,t){
  const [p,w,k,z]=SP[q],v=ans?smooth((t-.3)/.4):0;
  return art(p,[0,0,400,300],[30,60,460,345],p==='flam'?ringR([184,160,60,120],.6):'')+['e','-e'].map((s,i)=>en(610+i*150,90,s,70,{w:800})+(ans&&i===k?g('<ellipse cx="'+(610+i*150)+'" cy="96" rx="58" ry="50" fill="none" stroke="'+red+'" stroke-width="7"/>',v):'')).join('')
   +fourL(540,250,320)+(ans?g(en(700,245,w,58,{c:VIO,w:700}),v)+zh(700,336,z,36):zh(700,336,'圈一圈，写一写',28,'#8a8078'))
 },
 sum({},r,t){const b=t>=o_at(r,'e 在中间'),e=t>=o_at(r,'去打卡');return e?zh(450,210,'看完啦！',84,VIO)+pill(450,320,'去打卡吧！',36):[['he','she','we'],['bed','leg']].map((L,i)=>i&&!b?'':box(60,50+i*190,780,160,i?'#eef7f6':'#f4effd','none',26)+L.map((s,k)=>i?en(190+k*200,130+i*190,s,66,{w:800}):eRed(150+k*180,130,s,66,{w:800,a:'middle'})).join('')+en(730,130+i*190,i?'/e/':'/iː/',56,{c:red})).join('')},
 endA({},r,t){const a=t>=o_at(r,'还会问'),e=t>=o_at(r,'去看');return e?zh(450,210,'看完啦！',84,VIO)+pill(450,320,"下一个：Let's spell",36):K.rowsA({rows:[['It has a long body and short legs.','它有长长的身体和短短的腿。','has']].concat(a?[['Do you like dogs?','你喜欢狗吗？','']]:[])},r,t)},
 bye({},r,t){return zh(450,210,'看完啦！',84,VIO)+pill(450,320,'先看课文，再去打卡',36)}
});
