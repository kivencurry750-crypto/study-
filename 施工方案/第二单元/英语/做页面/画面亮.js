// 读到哪句亮哪句：英文、中文、气泡都标（接在各页画面后面）。r.cn 是正在念中文
const zcut=z=>String(z||'').match(/[^。！？]+[。！？]”?/g)||(z?[z]:[]),PU=/[“”，。！？、\s]/;
// e、z：正在读第几句；'all' 全亮；-1 都不亮
function mark(f,r,t){
 const A=cut(f.s||'').map(q=>q.trim()),Z=zcut(f.z);
 if(!r.cn)return {A,Z,e:now(r,A,t),z:-1};
 const P=[...r.s].map((c,i)=>[c,i]).filter(q=>!PU.test(q[0])),pl=P.map(q=>q[0]).join('');let k=-2,p=0;
 Z.forEach((q,i)=>{const b=[...q].filter(c=>!PU.test(c)).join(''),j=pl.indexOf(b,p);if(j<0)return;p=j+b.length;if(k===-2)k=-1;if(t>=r.times[P[j][1]]-.08)k=i});
 if(k===-2)return {A,Z,e:'all',z:'all'};
 return {A,Z,z:k,e:k<0?-1:f.em?f.em[k]:Z.length===A.length?k:'all'}
}
const isOn=(k,i)=>k==='all'||k===i||Array.isArray(k)&&k.includes(i);
const HI=(x,y,w,z)=>box(x-7,y-z*.62,w+14,z*1.22,'#ffe48a','none',8)+seg(x-3,y+z*.66,x+w+3,y+z*.66,red,Math.max(3,z*.09));
function enL(x,y,m,z,o={}){
 const {max=820,key='',w=600}=o,W=m.A.map((q,i)=>mw(q+(i<m.A.length-1?' ':''),z,w)),T=W.reduce((a,b)=>a+b,0);if(T>max){const k=max/T;z*=k;W.forEach((q,i)=>W[i]*=k)}
 let u=x-W.reduce((a,b)=>a+b,0)/2;return m.A.map((q,i)=>{const h=(isOn(m.e,i)?HI(u,y,mw(q,z,w),z):'')+en(u,y,q,z,{a:'start',key,w});u+=W[i];return h}).join('')
}
function zhL(x,y,m,z,max=860){
 const W=m.Z.map(q=>wid(q)),T=W.reduce((a,b)=>a+b,0);z=Math.min(z,max/T);let u=x-T*z/2;
 return m.Z.map((q,i)=>{const w=W[i]*z,h=(isOn(m.z,i)?box(u-6,y-z*.68,w+8,z*1.36,'#ffe48a','none',8):'')+zhT(u,y,q,z,'#5a5048','start');u+=w;return h}).join('')
}
const capL=(f,r,t,y=410,z=44)=>{const m=mark(f,r,t),j=r.j===1,x=j?390:450,M=j?660:840;return enL(x,y,m,z,{key:f.key||'',max:M})+zhL(x,y+z+7,m,28,M)};
// 几行字里，正在读的那一句标出来，其他变淡
function linesL(L,mid,cy,z,M,m,w=500){
 z=Math.min(z,...L.map(l=>z*M/mw(l,z,w)));const full=L.join(' ');let p=0;const R=m.A.map((q,i)=>{const a=full.indexOf(q,p);if(a>=0)p=a+q.length;return [a,a+q.length,isOn(m.e,i)]}).filter(q=>q[0]>=0&&q[2]);let o=0;
 return L.map((l,i)=>{const y=cy+(i-(L.length-1)/2)*z*1.36,x=mid-mw(l,z,w)/2,a=o;o+=l.length+1;
  const S=R.map(([b,c])=>[Math.max(b,a)-a,Math.min(c,a+l.length)-a]).filter(([b,c])=>c>b);
  return S.map(([b,c])=>HI(x+mw(l.slice(0,b),z,w),y,mw(l.slice(b,c),z,w),z)).join('')+'<g opacity="'+(R.length&&!S.length?.4:1)+'">'+en(x,y,l,z,{a:'start',w})+'</g>'}).join('')
}
const bubL=(b,m)=>{const [x0,y0,x1,y1]=b.r;return bubble({...b,x:[],line:0,k:9},true)+linesL(b.x,(x0+x1)/2,(y0+y1)/2,b.z||42,(x1-x0)*.88,m)};
const J={};for(const k of ['da','ch','five','rab','song','fam','rd','tab','wr','sq','w9','six','m1','sh','st','num','sent','five5'])J[k]=K[k];
Object.assign(K,{
 sent(f,r,t,o){if(f.show===0||!f.s)return J.sent(f,r,t,o);const d=[190,10,520,300];return frm(d)+art(f.p,f.vb,d,(f.rings||[]).map(x=>ringR(x,f.vb[2]/600)).join(''))+(r.s===f.s||r.cn?capL(f,r,t,358,46):J.sent({...f,rings:[]},r,t,o).replace(/^.*?<\/svg>/,''))},
 da(f,r,t,o){
  const B=BA[f.p]||[];if(f.zoom||!f.s)return J.da(f,r,t,o);const m=mark(f,r,t);
  return art(f.p,VA,[112,4,676,364],B.map((b,i)=>i===f.a?'':bubble(b,false,true,r,t,1)).join('')+(B[f.a]?bubL(B[f.a],m):'')+(f.rings||[]).map(x=>ringR(x,1.3)).join(''))+capL(f,r,t)
 },
 ch(f,r,t,o){
  if(!f.s||f.who<0)return J.ch(f,r,t,o);const m=mark(f,r,t),{pic,rings=[]}=f;
  return (pic?art(pic,VA,[474,4,400,364],rings.map(x=>ringR(x,1.6)).join(''))+(f.heart?HEART(810,60,1.2):''):'')+art('chat',VA,pic?[20,4,440,364]:[112,4,676,364],bubL(CB(f.who,f.b||f.s),m))+capL(f,r,t)
 },
 five(f,r,t,o){
  if(!f.s)return J.five(f,r,t,o);const m=mark(f,r,t),b=[{r:[210,150,700,290],t:[176,176],s:'l',z:44,k:6},{r:[430,170,800,280],t:[858,190],s:'r',z:44,k:6}][f.who];b.x=wrap(f.s,24);
  return J.five({...f,who:-1,z:''},r,t,o)+'<svg x="110" y="206" width="680" height="236" viewBox="0 0 1040 360">'+bubL(b,m)+'</svg>'+zhL(450,466,m,28)
 },
 petAll({},r,t){const C=['兔子','猫','狗','乌龟'],k=C.reduce((a,c,i)=>t>=o_at(r,c)?i:a,0),x=38+k*246,L=[['long 长的','short 短的'],['fat 胖的'],['thin 瘦的'],['slow 慢的']];
  return art('pet',VA,[80,4,740,398],ringR([x-6,122,238,300],1.1))+L[k].map((s,i)=>pill(450+(i-(L[k].length-1)/2)*250,444,s,36)).join('')},
 rab(f,r,t,o){return f.s?J.rab({...f,s:f.s,z:''},r,t,o).replace(/<\/svg>[\s\S]*$/,'</svg>')+capL(f,r,t):J.rab(f,r,t,o)},
 song(f,r,t,o){const h=J.song({...f,quiet:1},r,t,o);return f.i>=0&&f.z?h+zhL(222,374,{Z:[f.z],z:r.cn?'all':-1},29,430):h},
 fam(f,r,t,o){if(!(f.i>=0))return J.fam(f,r,t,o);const P=[['l1','draw a picture'],['l2','make a card'],['l3','sing and dance']][f.i];return art(P[0],VA,[112,4,676,364])+(r.cn?'':HI(450-mw(P[1],56,800)/2,404,mw(P[1],56,800),56))+en(450,404,P[1],56,{c:VIO,w:800})+zhL(450,456,{Z:[f.z],z:r.cn?'all':-1},30)},
 rd(f,r,t,o){const h=J.rd({...f,quiet:1},r,t,o);return f.i>=0&&f.z?h+box(40,418,820,54,'#fffdf6','none',14)+zhL(450,446,{Z:[f.z],z:r.cn?'all':-1},29):h},
 tab(f,r,t,o){if(!f.s)return J.tab(f,r,t,o);const m=mark(f,r,t);return J.tab({...f,quiet:1},r,t,o)+enL(450,48,m,40,{max:840})+zhL(450,94,m,27)},
 wr(f,r,t,o){
  const rd=f.ans&&(r.cn||r.s.startsWith('I love'));if(!rd)return J.wr(f,r,t,o);
  const m=mark({s:'I love my dog. It has a long body and short legs.',z:'我爱我的狗。它有长长的身体和短短的腿。'},r,t),one=isOn(m.e,0),two=isOn(m.e,1);
  return (one?box(326,78,360,66,'#ffe48a','none',10):'')+(two?box(26,208,844,86,'#ffe48a','none',12):'')+J.wr({...f,full:1,quiet:1},r,t,o)+zhL(450,366,m,32)},
 sq(f,r,t,o){
  if(f.blank)return J.sq(f,r,t,o);if(!f.txt)return J.sq(f,r,t,o)+bubble({r:[330,90,870,260],t:[276,190],s:'l',x:['I often make a card for my dad.','What about you?'],z:32,k:6},false,true,r,t,1);const g={s:'I often make a card for my dad. What about you?',z:'我常常给爸爸做贺卡。你呢？'},m=mark(g,r,t);
  return J.sq({...f,txt:0},r,t,o)+bubL({r:[330,90,870,260],t:[276,190],s:'l',x:['I often make a card for my dad.','What about you?'],z:32},m)+zhL(600,320,m,30)},
 six(f,r,t,o){const h=J.six(f,r,t,o);if(!(f.hot>=0)||!r.cn)return h;const i=f.hot,X=20+(i%3)*290,Y=8+(i/3|0)*238,z=N6[i][1];return h+box(X+140-wid(z)*13-10,Y+190,wid(z)*26+20,34,'#fff','none',8)+zhT(X+140,Y+206,z,26,red)},
 m1(f,r,t,o){if(!r.cn)return J.m1(f,r,t,o);const m=mark({s:'a. b. c.',z:'它瘦瘦的。它有长长的身体。我们常常一起玩。'},r,t),k=m.z==='all'?-1:m.z;
  return (k>=0?box(472,42+k*108,424,80,'#ffe48a','none',12):'')+J.m1({...f,quiet:1},r,t,o)+zhL(655,390,m,24,470)},
 sh(f,r,t,o){
  if(!f.l)return J.sh(f,r,t,o);const m=mark(f,r,t);
  return art('chat',f.who?[540,0,440,560]:[70,0,440,560],[24,30,270,344])+bubL({r:[326,40,886,290],t:[270,190],s:'l',x:f.l,z:36},m)+zhL(450,412,m,30)},
 st(f,r,t,o){
  if(!f.s)return J.st(f,r,t,o);const {n,big,ring,rings=[]}=f,p=big||'f'+n,q=rings.concat(ring!=null?[SN[p][0][ring]]:[]);
  return art(p,VA,[104,4,692,373],q.map(x=>ringR(x,1.4)).join(''))+dot(62,46,34,PC[n])+en(62,48,n,40,{c:'#fff',w:800})+capL(f,r,t,410,42)},
 five5(f,r,t,o){return f.end?[1,2,3,4,5].map((n,i)=>dot(130+i*160,180,54,PC[n])+en(130+i*160,182,n,60,{c:'#fff',w:800})).join('')+zh(450,340,'完整地听一遍',50,VIO):J.five5(f,r,t,o)},
 mean5({},r,t){const W=[['be','是'],['he','他'],['me','我'],['she','她'],['we','我们']];let k=-1;W.forEach(([w,z],i)=>{const a=r.s.indexOf(w+'，'+z);if(a>=0&&t>=r.times[a]-.05)k=i});
  return W.map(([w,z],i)=>box(24+i*172,130,162,210,i===k?'#ffe48a':'#f4effd',i===k?ORG:'none',22,5)+eRed(105+i*172,200,w,64,{a:'middle',w:800})+zh(105+i*172,286,z,40)).join('')+(k===0?en(450,410,'Be happy and have fun!',40,{key:'Be',w:700}):'')},
 // 给照片标号：先看依据，说到“写几”才写上
 num({q,pre=[],cue},r,t){
  const A=[1,4,2,3],WR=['','所以写一','所以写四','所以写二'],nx=cue&&t>=o_at(r,cue),big=nx?q:Math.max(0,q-1),F=pre.concat(q>0&&t>=o_at(r,WR[q])?[A[q-1]]:[]),last=q===3&&nx,c3=last&&t>=o_at(r,'第三条'),w3=last&&t>=o_at(r,'所以写三');
  const ln=nx?(c3?3:0):q>0?A[q-1]:0,KW=['','body','draw pictures','sing songs','Smile'];
  return art('ph'+(big+1),S3,[60,20,360,360],big===0?'<ellipse cx="148" cy="142" rx="34" ry="46" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>':'')
   +['1. We talk. Our mouth, face and body …','2. We draw pictures or make cards.','3. We sing songs or dance.','4. Smile! A smile can say so much!'].map((s,k)=>{const on=ln===k+1;return box(446,30+k*62,440,54,on?'#ffe48a':'#f8f9ee',on?ORG:'none',10,4)+en(458,57+k*62,s,27,{a:'start',max:416,key:on?KW[k+1]:'',w:on?700:600})}).join('')
   +[0,1,2,3].map(k=>{const v=k<F.length?F[k]:k===3&&w3?3:0;return art('ph'+(k+1),S3,[452+k*108,290,100,90])+box(478+k*108,390,48,48,'#fff',k===big?ORG:'#7fb85a',8,4)+(v?en(502+k*108,415,v,38,{c:red,w:800}):'')}).join('')+zh(240,430,'看图，写一到四',28,'#8a8078')}
});
// ===== 2026-12-27 照第一单元定稿：句子只标在图里的气泡上，中文写在这句下面，没读到的变淡，不在图下面另写一遍 =====
const WD_=[-137,-170,1314,730],WU_=[-137,-6,1314,730];
const RO={d1:[WD_,[-120,-162,630,146],[560,-162,1130,130]],d2:[WU_,[-120,2,470,176],[440,396,1160,716]],
 b1:[WD_,[-120,-162,360,150],[380,-162,860,100]],b2:[WD_,[-120,-162,540,140],[545,-162,1150,140]],b3:[WU_,[-120,446,620,716],[545,456,1130,700]],
 surv:[WD_,[-120,-162,600,110],[580,-162,1100,110]],l4:[WD_,[-120,-162,512,110],[510,-162,1150,110]],chat:[WD_,[-120,-162,520,130],[500,-162,1130,130]]};
const wrapW=(s,z,M)=>{const o=[];let l='';for(const w of s.split(' ')){const q=l?l+' '+w:w;if(l&&mw(q,z,600)>M){o.push(l);l=w}else l=q}o.push(l);return o};
// b 气泡，R 放大后的位置，m 是 mark() 的结果；key 标红的词
function bubZ(b,R,m,k=8,key='',top=66){
 const [x0,y0,x1,y1]=R,M=(x1-x0)*.88,HH=(y1-y0)*.9,mid=(x0+x1)/2,S=cut(b.x.join(' ')).map(q=>q.trim()),same=m.Z.length===m.A.length;
 const at=S.map(q=>m.A.indexOf(q)),on=S.map((q,i)=>at[i]>=0&&isOn(m.e,at[i])),lit=on.filter(Boolean).length;
 const cur=on.indexOf(true)>=0?on.lastIndexOf(true):Math.max(0,at.findIndex(q=>q>=0)),one=same&&lit<=1;
 const g=m.em?m.em.findIndex(q=>q.includes(at[cur])):-1,cn=g>=0?m.Z[g]:one?m.Z[Math.max(0,at[cur])]||'':m.Z.join(''),zon=g>=0?isOn(m.z,g):one?isOn(m.z,Math.max(0,at[cur])):m.z!==-1;
 const CL=z=>{const p=cn.indexOf('，');return wid(cn)*z*.76>M&&p>2?[cn.slice(0,p+1),cn.slice(p+1)]:[cn]};
 let z=top,L;const H=()=>L.flat().length*z*1.3+z*1.12*CL(z).length;
 do{L=S.map(q=>wrapW(q,z,M));if(H()<=HH&&L.flat().every(l=>mw(l,z,600)<=M))break;z*=.97}while(z>16);
 let y=(y0+y1-H())/2;
 return bubble({...b,r:R,x:[],line:0,k},true)+L.map((ls,i)=>{
  let h='<g opacity="'+(on[i]||!lit?1:.3)+'">'+ls.map(l=>{const w=mw(l,z,600),q=(on[i]?box(mid-w/2-8,y+z*.04,w+16,z*1.2,'#ffe48a','none',8)+seg(mid-w/2,y+z*1.24,mid+w/2,y+z*1.24,red,z*.08):'')+en(mid,y+z*.64,l,z,{w:600,key});y+=z*1.3;return q}).join('');
  if(i===cur){const C=CL(z),v=Math.min(z*.82,...C.map(q=>M/wid(q)));h+='</g><g>';for(const q of C){const w=wid(q)*v;h+=(zon?box(mid-w/2-8,y+z*.56-v*.64,w+16,v*1.28,'#ffe48a','none',8):'')+zhT(mid,y+z*.56,q,v,'#5a4320');y+=z*1.12}}
  return h+'</g>'}).join('')
}
const J2={da:K.da,ch:K.ch,sh:K.sh,sq:K.sq};
Object.assign(K,{
 da(f,r,t,o){
  const B=BA[f.p]||[],Q=RO[f.p];if(!Q||!B.length||f.zoom)return J2.da(f,r,t,o);const a=f.s?f.a:-1,n=f.n===undefined?9:f.n;
  return art(f.p,Q[0],[0,0,900,500],(f.rings||[]).map(x=>ringR(x,1.3)).join('')+B.map((b,i)=>i===a||i>=n?'':bubble(b,false,true,r,t,a>=0?1:0)).join('')+(a>=0?bubZ(B[a],Q[a+1],mark(f,r,t),8,f.key):''))
 },
 ch(f,r,t,o){
  const {pic,rings=[],who=-1}=f,b=f.s&&who>=0?CB(who,f.b||f.s):null,m=b&&mark(f,r,t);
  if(!pic)return art('chat',WD_,[0,0,900,500],b?bubZ(b,RO.chat[who+1],m,8,f.key):'');
  return art(pic,VA,[540,130,350,290],rings.map(x=>ringR(x,1.6)).join(''))+(f.heart?HEART(720,90,1.2):'')+art('chat',[0,-300,1040,860],[4,10,530,440],b?bubZ(b,who?[250,-290,1036,90]:[4,-290,790,90],m,9,f.key,72):'')
 },
 sh(f,r,t,o){
  if(!f.l)return J2.sh(f,r,t,o);
  return art('chat',f.who?[540,0,440,560]:[70,0,440,560],[24,30,270,344])+bubZ({t:[270,190],s:'l',x:f.l},[326,24,890,440],{...mark(f,r,t),em:f.em},5,f.key,40)},
 five(f,r,t,o){
  if(!f.s)return J.five(f,r,t,o);const w=f.who,b=w?{t:[858,190],s:'r',x:[f.s]}:{t:[176,176],s:'l',x:[f.s]};
  return J.five({...f,who:-1,z:' '},r,t,o).replace(/<text[^>]*> <\/text>$/,'')+'<svg x="110" y="206" width="680" height="290" viewBox="0 0 1040 444">'+bubZ(b,w?[300,70,810,350]:[216,70,750,350],mark(f,r,t),6,'',62)+'</svg>'},
 sq(f,r,t,o){
  if(f.blank||!f.txt)return J2.sq(f,r,t,o);const g={s:'I often make a card for my dad. What about you?',z:'我常常给爸爸做贺卡。你呢？'};
  return J.sq({...f,txt:0},r,t,o)+bubZ({t:[276,190],s:'l',x:[g.s]},[330,50,884,380],mark(g,r,t),6,'',46)},
 // 歌谣：读到的那行放亮，中文在这行下面，别的行变淡
 song(f,r,t,o){
  const {c,i=-1}=f;if(c===4)CHS[4][1]=['l2','l1','l3','l3','kids','kids'][i]||'kids';
  const [L,p]=CHS[c],n=L.length,h=n>4?80:104,z0=n>4?35:44,y0=250-(n-1)*h/2-14,mv=i>=0&&c!==2?Math.abs(Math.sin(t*5))*-6:0;
  const R=c===3?[[90,96,190,240],[770,70,250,350],[240,170,560,370],[]][i]:c===2?[null,null,null,[720,60,220,320],[330,430,460,80],null][i]:null;
  return '<g transform="translate(0 '+mv+')">'+art(p,VA,[8,120,420,240],R&&R.length?ringR(R,1.6):'')+'</g>'+L.map(([s,c0],k)=>{const cn=k===i&&f.z||c0;
   const y=y0+k*h,w=mw(s,z0,600),z=Math.min(z0,z0*430/w),W=mw(s,z,600),on=k===i,v=z0*.74,X=452;
   return '<g opacity="'+(i<0||on?1:.28)+'">'+(on?HI(X,y,W,z):'')+(c===3?eRed(X,y,s,z,{}):en(X,y,s,z,{a:'start',key:c===2?['cat','fat','slow','long','short','love'][k]:''}))+(on?(r.cn?box(X-6,y+z0*1.12-v*.64,wid(cn)*v+12,v*1.28,'#ffe48a','none',8):'')+zhT(X,y+z0*1.12,cn,v,'#5a4320','start'):'')+'</g>'}).join('')
 },
 // 第 21 页短文：同样，中文写在读到的那句下面
 rd(f,r,t,o){
  const {i=-1}=f,no=[0,1,1,2,3,4,4],row=[0,1,1,2,3,4,4],X=[56,56,232,56,56,56,232];
  return box(26,4,848,306,'#f8f9ee','#7fb85a',18,5)+RD.map(([s,c0],k)=>{const cn=k===i&&f.z||c0,y=32+row[k]*56,q=([0,1,3,4,5].includes(k)&&no[k]?no[k]+'. ':'')+s,z=29,on=k===i,x=X[k];
   return '<g opacity="'+(i<0||on?1:.28)+'">'+(on?HI(x,y,mw(q,z,600),z):'')+en(x,y,q,z,{a:'start',w:600})+(on?(r.cn?box(x-6,y+17,wid(cn)*23+12,30,'#ffe48a','none',7):'')+zhT(x,y+32,cn,23,'#5a4320','start'):'')+'</g>'}).join('')
   +[1,2,3,4].map((n,k)=>art('ph'+n,S3,[90+k*184,326,164,124])+box(158+k*184,456,30,30,'#fff','#7fb85a',5,4)).join('')}
});
// ===== 2026-12-27 kevin：读到哪里标哪里；念中文时，对应的英文也标出来 =====
const TK=s=>[...String(s).matchAll(/[A-Za-z][A-Za-z'’]*/g)].map(m=>({w:m[0].toLowerCase(),i:m.index,n:m[0].length}));
// 一句讲解按中文标点切开；每一小段对到卡片的第几行、哪几个词、哪段中文
function hits(rows,r,t,vis){
 let R=[];const cs=[];let p=0;for(const c of r.s.split(/(?<=[，。？！])/)){cs.push([c,p]);p+=c.length}
 for(const [c0,i0] of cs){
  if(t<r.times[i0]-.05)break;const c=c0.replace(/[“”，。？！]/g,''),H=[];
  for(const m of c0.matchAll(/[A-Za-z][A-Za-z' ,.?]*/g)){
   const q=TK(m[0]),T0=r.times[i0+m.index];if(!q.length)continue;let best=null;
   rows.forEach(([s],k)=>{if(!vis[k])return;const w=TK(s),got=[];let j=0;for(const x of w){if(j<q.length&&x.w===q[j].w){got.push({x,t:r.times[i0+m.index+q[j].i]});j++}}if(j===q.length)(best=best||[]).push({k,got})});
   (best||[]).forEach(b=>H.push({k:b.k,T0,words:b.got}))
  }
  rows.forEach((q,k)=>{if(vis[k]&&q[3]&&c0.includes(q[3]))H.push({k,T0:r.times[i0+c0.indexOf(q[3])]})});
  if(!H.length&&c.length>1){let b=[0];rows.forEach(([s,z,key,cue],k)=>{if(!vis[k])return;
    if(cue&&c.includes(cue)&&!b[0])b=[1,k,null];
    for(const g of z.split(/[，：（）、。！？…]/)){if(g.length<2)continue;const v=g===c?999:c.includes(g)&&g.length>2?g.length:g.includes(c)&&c.length>2?c.length:0;if(v>b[0])b=[v,k,g]}});
   if(b[0])H.push({k:b[1],T0:r.times[i0],zh:b[2]})}
  if(H.some(h=>t>=h.T0-.05))R=H
 }
 return R.filter(h=>t>=h.T0-.05)
}
function hiWords(s,x,y,z,w,ws){if(!ws.length)return '';const a=[...ws].sort((p,q)=>p.i-q.i),G=[];for(const q of a){const l=G[G.length-1];if(l&&/^[ ,.'’]*$/.test(s.slice(l[1],q.i)))l[1]=q.i+q.n;else G.push([q.i,q.i+q.n])}
 return G.map(([b,e])=>HI(x+mw(s.slice(0,b),z,w),y,mw(s.slice(b,e),z,w),z)).join('')}
Object.assign(K,{
 rowsA(f,r,t){
  const {rows,you:Yo}=f,n=rows.length,vis=rows.map(q=>on2(r,q[3],t)),H=hits(rows,r,t,vis);
  return rows.map(([s,z,key],i)=>{if(!vis[i])return '';const Y=(n>2?84:n<2?200:130)+i*(n>2?120:170),h=H.filter(q=>q.k===i),on=h.length>0,all=!!r.cn&&n<2;
   let Z=n>2?40:50;const w0=mw(s,Z,700);if(w0>680)Z*=680/w0;const x=450-mw(s,Z,700)/2,zz=n>2?25:29,zy=Y+(n>2?32:44),zx=450-wid(z)*zz/2,zc=h.find(q=>q.zh),y=Y-(n>2?16:16);
   let ws=h.flatMap(q=>(q.words||[]).filter(q=>t>=q.t-.05).map(q=>q.x));
   if(zc||all){const kk=TK(key||s).map(q=>q.w);ws=TK(s).filter(q=>all||kk.includes(q.w))}
   const g=all?z:zc&&zc.zh,gi=g?z.indexOf(g):-1;
   return box(90,Y-54,720,n>2?104:134,on||all?'#fffbea':i%2?'#eef7f6':'#f4effd',on||all?ORG:'none',24,5)+hiWords(s,x,y,Z,700,ws)+en(x,y,s,Z,{a:'start',key,w:700,c:ink})
    +(gi>=0?box(zx+wid(z.slice(0,gi))*zz-6,zy-zz*.66,wid(g)*zz+12,zz*1.32,'#ffe48a','none',8):'')+zhT(450,zy,z,zz)}).join('')+(Yo?you(450,452):'')
   +(f.heart?'<path transform="translate(450 390) scale(1.2)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"/>':'')+(f.gifts&&t>=o_at(r,'他常常')?art('gifts',VA,[300,384,300,92]):'')
 },
 parts(f,r,t){
  const E=[['It has',"It has",null],['a long body','a long body','长长的身体'],['and'],['short legs.','short legs','短短的腿']],z=46,w=E.map(q=>mw(q[0],z,700)),Q=[1,3].map(i=>t>=o_at(r,E[i][1]));let x=450-(w.reduce((a,b)=>a+b,0)+48)/2;
  const cur=Q[1]?3:Q[0]?1:t>=o_at(r,'It has')?0:-1,cz=cur>0&&t>=o_at(r,E[cur][2]),S='它有长长的身体和短短的腿。',X=450-wid(S)*32/2;
  return art('d1',[400,290,400,260],[250,4,400,260],(cur===1?ringR([530,424,170,64],.55):'')+(cur===3?ringR([530,470,170,58],.55):''))
   +E.map(([s],i)=>{const k=(i===cur?HI(x,350,w[i],z):'')+en(x,350,s,z,{a:'start',w:700,c:i===cur?ink:'#8a8078'});x+=w[i]+16;return k}).join('')
   +(cz?box(X+wid(S.slice(0,S.indexOf(E[cur][2])))*32-6,416,wid(E[cur][2])*32+12,42,'#ffe48a','none',8):'')+zhT(450,437,S,32)
 },
 op3(f,r,t){
  const L=[['I have …','我有……','I have',[640,190],'先说'],["It's …",'它是……',"It's",[720,220],'说它是'],['It has …','它有……','It has',[790,270],'说它身上']],c=L.reduce((a,q,i)=>t>=o_at(r,q[4])?i:a,-1);
  return art('longdog',VA,[470,90,420,300])+L.map(([s,z,k,q,a],i)=>{const on=i===c,e=on&&t>=o_at(r,k);return i>c?'':box(20,30+i*146,330,124,on?'#fffbea':i%2?'#eef7f6':'#f4effd',on?ORG:'none',22,5)+(e?HI(185-mw(k+' …',46,700)/2,72+i*146,mw(k,46,700),46):'')+en(185-mw(s,46,700)/2,72+i*146,s,46,{a:'start',key:k,w:700})+zhT(185,126+i*146,z,27)+seg(350,92+i*146,q[0],q[1],on?ORG:'#d9cdbd',5)+dot(q[0],q[1],10,on?ORG:'#d9cdbd')}).join('')
 },
 tw(f,r,t){
  const L=[["It's slow.",'它慢慢的。','slow'],['It has short legs.','它有短短的腿。','short']],c=t>=o_at(r,r.cn?'腿短短':'It has')?1:0;
  return art('turt',VA,[190,4,520,280],c?ringR([390,410,330,90],1.6):'')+L.map(([s,z,k],i)=>{if(i>c)return '';const x=450-mw(s,42,700)/2,y=304+i*88,on=i===c;
   return '<g opacity="'+(on?1:.45)+'">'+(on?HI(x,y,mw(s,42,700),42):'')+en(x,y,s,42,{a:'start',key:k,w:700})+(on&&r.cn?box(450-wid(z)*13-6,y+31,wid(z)*26+12,34,'#ffe48a','none',8):'')+zhT(450,y+48,z,26)+'</g>'}).join('')
 },
 petAll(f,r,t){
  const P=[['耳朵','long','长的',[130,130,96,110]],['尾巴','short','短的',[36,326,76,76]],['猫','fat','胖的',[278,122,238,300]],['狗','thin','瘦的',[524,122,238,300]],['乌龟','slow','慢的',[770,122,238,300]]];
  const c=P.reduce((a,q,i)=>t>=o_at(r,q[0])?i:a,0),[,w,z,R]=P[c],e=t>=o_at(r,w)-.05,ew=mw(w,58,800);
  return art('pet',VA,[80,4,740,398],ringR(R,1.1))+(e?HI(400-ew,440,ew,58):'')+en(400,440,w,58,{c:VIO,w:800,a:'end'})+(e?'':box(434,420,wid(z)*36+12,48,'#ffe48a','none',8))+zhT(440,444,z,36,'#5a4320','start')
 }
});
const J3={five:K.five};
K.five=(f,r,t,o)=>{
 if(!f.only||!f.ans)return J3.five(f,r,t,o);
 // 英文三小段，中文也分三小段，念到哪段两边一起亮
 const E=[["It's white.",'white',140],['It has long ears','long',214],['and a short tail.','short',276]],Z=[['它是白色的。',350,400],['它有长长的耳朵，',396,400],['还有一条短短的尾巴。',396,400+8*27]],cue=r.cn?['它是白色','它有长长','还有一条']:["It's white",'It has','and a short'];
 const c=cue.reduce((a,q,i)=>t>=o_at(r,q)-(0.05)&&r.s.includes(q)?i:a,t<o_at(r,cue[0])?-1:0);
 return art('an0',[0,0,200,260],[70,50,290,376],(c===1?ringR([58,0,90,72],.32):'')+(c===2?ringR([148,198,46,40],.3):''))
  +E.map(([s,k,y],i)=>i>c&&!r.cn?'':(i===c?HI(400,y,mw(s,46,700),46):'')+en(400,y,s,46,{a:'start',w:700,key:k})).join('')
  +Z.map(([s,y,x],i)=>(r.cn&&i===c?box(x-4,y-19,wid(s.replace(/[，。]$/,''))*27+8,38,'#ffe48a','none',8):'')+zhT(x,y,s,27,'#5a5048','start')).join('')
};

// ===== 2026-12-27 导图二的答案：st 1 怎么算对，2 逐条讲意思，3 示范选二、四、五，4 说成句子 =====
K.m2a=({st},r,t)=>{
 const P=[[24,20],[330,20],[330,250],[24,250]],C=['#7fb4d8','#e08a2c','#2f9a6a','#8a5cc8'],NO=[1,2,4,5],at=s=>t>=o_at(r,s)-.05;
 const cur=(L)=>L.reduce((a,q,i)=>at(q)?i:a,-1),n3=st===3?cur(['选二','选四','选五'])+1:st===4?3:0,end=st===3&&at('这就是');
 const c2=st===2?cur(['二，listen','三，make','四，play','五，share','六，sing'])+1:0,c4=st===4?cur(['We listen','We play','We share']):-1,own=st===4&&at('你选的三件');
 const map=P.map(([x,y])=>seg(x+80,y+(y<100?70:0),265,170,'#d8b04a',5)).join('')+box(140,112,250,116,'#fdeff5','#d8457a',18,5)+en(265,146,'Ways to show',32,{c:'#d8457a',w:800})+en(265,190,'friendship',32,{c:'#d8457a',w:800})
  +P.map(([x,y],i)=>{const v=i<=n3&&(i===0||st>2),on=st===1&&(i===0?at('第一个框')&&!at('剩下'):at('剩下'))||st===3&&!end&&i===n3&&i>0||st===4&&!own&&i===c4+1&&i>0;return slot(x,y,166,70,'',on)+(v?en(x+83,y+37,NO[i],44,{w:800,c:i&&st>2?C[i]:VIO}):'')}).join('')+zhT(265,404,'表达友谊的办法',26);
 if(st===4){
  const L=[['We listen with care.','我们认真听朋友说话。'],['We play together.','我们一起玩。'],['We share our toys.','我们分享玩具。']];
  return map+L.map(([s,z],i)=>{if(i>c4)return '';const y=10+i*136,on=i===c4&&!own,zo=on&&at(z),Z=Math.min(36,36*310/mw(s,36,700)),X=568;
   return box(514,y,380,122,on?'#fffbea':'#f8f5fd',on?C[i+1]:'none',18,5)+dot(540,y+44,19,C[i+1])+en(540,y+45,NO[i+1],25,{c:'#fff',w:800})+(on?HI(X,y+42,mw(s,Z,700),Z):'')+en(X,y+42,s,Z,{a:'start',w:700})+(zo?box(X-6,y+76,wid(z)*27+12,36,'#ffe48a','none',8):'')+zhT(X,y+94,z,27,'#5a4320','start')}).join('')+(own?pill(450,456,'你选的三件，也照这样说一说',30):'')
 }
 const link=[null,[[496,55],[512,55],[512,121],[528,121]],[[496,285],[528,285]],[[107,320],[107,367],[528,367]]];
 return map+N6.map(([s,z0],i)=>{const z=['画一幅画','认真听朋友说话','做一张生日贺卡','一起玩','分享我的玩具','唱歌跳舞'][i],y=2+i*82,k=NO.indexOf(i+1),pick=st===3&&k>0&&k<=n3,on=st===2&&i===c2&&i>0||st===1&&i>0&&at('从二到六')||pick&&(k===n3||end),show=i===0||st>1&&(st!==2||i<=c2),one=st===2&&i===c2&&i>0;
  return box(528,y,366,76,on?'#fff6d8':'#fdf1f5',pick?C[k]:on?ORG:'none',14,5)+(one?HI(574,y+24,mw(s,28,600),28):'')+en(542,y+25,(i+1)+'.',28,{a:'start',w:700})+en(574,y+25,s,28,{a:'start',max:310,w:600})+(show?(one&&at(['','认真听朋友','做一张','一起玩','分享我的','唱歌跳舞'][i])?box(568,y+42,wid(z)*24+12,31,'#ffe48a','none',7):'')+zhT(574,y+58,z,24,'#5a4320','start'):'')}).join('')
  +link.map((L,i)=>L&&st===3&&i<=n3?L.slice(1).map((q,j)=>seg(...L[j],...q,C[i],6)).join('')+dot(...L[L.length-1],8,C[i]):'').join('')
  +(st===1&&at('选哪三件')?pill(264,456,'2～6 里任选三个，不重复就对',28):end?pill(264,456,'参考答案：1、2、4、5',30):'')
};
