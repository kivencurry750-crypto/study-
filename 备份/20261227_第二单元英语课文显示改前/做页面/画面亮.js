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
