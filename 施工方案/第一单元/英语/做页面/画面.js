// 英语视频的画面。每一句的 f 写明用哪种画面；art 是重画的课本图
const VIO='#7440c4',TEAL='#0c7785',ORG='#f08a24',CC=[VIO,TEAL,'#b4510f'];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const wid=(s,b=0)=>[...String(s)].reduce((v,c)=>v+(/[\u2e80-\uffff]/.test(c)?1:/[mw]/.test(c)?.87:/[MW]/.test(c)?.92:/[iljI.,'!|:]/.test(c)?.29:/[frt ]/.test(c)?.37:/[A-Z]/.test(c)?.68:.575),0)*(b?1.05:1);
const EN='-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif';
const KAI="'Kaiti SC','STKaiti','KaiTi',serif";
// 英文字：a 靠左 m 居中；key 里的词标红
function en(x,y,s,z=40,o={}){
 const {c=ink,a='middle',w=600,key='',max=0,kc=red}=o;s=String(s);if(max)z=Math.min(z,max/wid(s,1));
 let h=esc(s);if(key)h=h.replace(new RegExp('\\b'+key+'\\b'),'<tspan fill="'+kc+'">'+key+'</tspan>');
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" dy=".34em" font-size="'+z+'" font-weight="'+w+'" fill="'+c+'" style="font-family:'+EN+';font-feature-settings:\'ss07\'">'+h+'</text>'
}
// 汤圆把这句中文念出来的时候，板上的中文也铺黄底
let NOW=null;
function zhOn(s){
 if(!NOW||!/[。！？]$/.test(s))return 0;const {r,t}=NOW,k=String(s).replace(/[。！？]$/,'');if(k.length<2||!r.times)return 0;
 for(let i=r.s.indexOf(k);i>=0;i=r.s.indexOf(k,i+1))if(t>=r.times[i]-.06&&t<=(r.times[i+k.length]??r.d)+.35)return 1;return 0
}
const zh=(x,y,s,z=28,c='#5a5048',a='middle')=>{const w=wid(s)*z;return (zhOn(s)?box((a==='middle'?x-w/2:x)-8,y-z*.66,w+16,z*1.32,'#ffe48a','none',8):'')+zhT(x,y,s,z,c,a)};
const zhT=(x,y,s,z=28,c='#5a5048',a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" dy=".34em" font-size="'+z+'" fill="'+c+'" font-weight="600" style="font-family:'+KAI+'">'+esc(s)+'</text>';
const art=(id,vb,[x,y,w,h],over='',fit='meet')=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+vb.join(' ')+'" preserveAspectRatio="xMidYMid '+fit+'" style="font-family:'+EN+'"><use href="#art-'+id+'"/>'+over+'</svg>';
const frm=([x,y,w,h],c='#e3d8f5')=>box(x,y,w,h,'none',c,14,4);
const ringR=([x,y,w,h],k=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="26" fill="none" stroke="'+ORG+'" stroke-width="'+9*k+'"/>';
const you=(x=450,y=462,s='轮到你读')=>box(x-88,y-24,176,48,'#1f8a45','none',24)+zh(x,y,s,27,'#fff');
const pill=(x,y,s,z=26,bg='#fff1c4',c='#6b4a00')=>{const w=wid(s)*z+34;return box(x-w/2,y-z*.82,w,z*1.64,bg,'none',z*.8)+(/[\u4e00-\u9fff]/.test(s)?zh(x,y,s,z,c):en(x,y,s,z,{c}))};
const MC=document.createElement('canvas').getContext('2d'),mw=(s,z,w=600)=>(MC.font=w+' '+z+'px '+EN,MC.measureText(s).width);
const hi=(x,y,w,z)=>box(x-7,y-z*.62,w+14,z*1.2,'#fff0b8','none',8)+seg(x-3,y+z*.66,x+w+3,y+z*.66,red,4);
const cut=s=>String(s).match(/[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g)||[s];
// 现在读到第几段：a 是依次读的几段，跟台词对位置
function now(r,a,t){let p=0,k=-1;a.forEach((q,i)=>{const f=r.s.indexOf(q.trim(),p);if(f<0)return;p=f+q.trim().length;if(t>=(r.times[f]||0)-.08)k=i});return k}
// 一行英文，读到的那一句标出来
function say(x,y,s,z,r,t,o={}){
 const {max=820,key='',lit=1}=o,A=cut(s),w0=mw(s,z);if(w0>max)z*=max/w0;
 let u=x-mw(s,z)/2;const k=lit?now(r,A,t):-1;
 return A.map((q,i)=>{const w=mw(q.trimEnd(),z),h=(i===k?hi(u,y,w,z):'')+en(u,y,q.trimEnd(),z,{a:'start',key});u+=mw(q,z);return h}).join('')
}
// 分成几行的英文，读到哪行标哪行
const rowsay=(L,x,y,dy,z,r,t,o={})=>{const A=cut(r.s),c=now(r,A,t);let p=0,q=0;const from=A.slice(0,c).join('').length,to=from+(A[c]||'').length;return L.map((l,i)=>{const f=r.s.indexOf(l.trim().replace('\u00a0',' '),q);q=f+l.trim().length;const on=c>=0&&f>=0&&f<to&&q>from;const w=Math.min(o.max||999,mw(l,z,o.w||600));return(on?hi(x-w/2,y+i*dy,w,z):'')+en(x,y+i*dy,l,z,o)}).join('')};
// 闪卡：英文大字，下面中文
const flash=(x,y,w,s,z,on=0,h=96,k=40)=>box(x-w/2,y-h/2,w,h,on?'#fff0b8':'#f4effd',on?ORG:'#d9cbf3',18,on?5:2)+en(x,y-h*.15,s,k,{w:700,c:VIO,max:w-24})+zh(x,y+h*.27,z,h*.27);
// 读到气泡里的哪几行
function litRow(L,r,t){const A=cut(r.s),c=Math.max(0,now(r,A,t)),from=A.slice(0,c).join('').length,to=from+(A[c]||'').length;let q=0;return L.map(l=>{const f=r.s.indexOf(l.trim(),q);if(f<0)return 1;q=f+l.trim().length;return f<to&&q>from})}
// 气泡：四个角、尾巴尖、从哪边出来。正在读的：zx 是每行英文下面的中文，ro 是放大后的位置
function bubble(b,on,txt=true,r,t,dim){
 const cn=on&&b.zx&&r,[x0,y0,x1,y1]=cn&&b.ro||b.r,[tx,ty]=b.t,R=Math.min(48,(y1-y0)*.34),A=[];
 const cx=clampR(tx,x0+R+20,x1-R-90),cy=clampR(ty,y0+R,y1-R-46);
 A.push('M'+(x0+R)+' '+y0);if(b.s==='t')A.push('H'+cx+'L'+tx+' '+ty+'L'+(cx+70)+' '+y0);
 A.push('H'+(x1-R)+'Q'+x1+' '+y0+' '+x1+' '+(y0+R));if(b.s==='r')A.push('V'+cy+'L'+tx+' '+ty+'L'+x1+' '+(cy+46));
 A.push('V'+(y1-R)+'Q'+x1+' '+y1+' '+(x1-R)+' '+y1);if(b.s==='b')A.push('H'+(cx+70)+'L'+tx+' '+ty+'L'+cx+' '+y1);
 A.push('H'+(x0+R)+'Q'+x0+' '+y1+' '+x0+' '+(y1-R));if(b.s==='l')A.push('V'+(cy+46)+'L'+tx+' '+ty+'L'+x0+' '+cy);
 A.push('V'+(y0+R)+'Q'+x0+' '+y0+' '+(x0+R)+' '+y0+'Z');
 const L=b.x||[],mid=(x0+x1)/2,shell=pathD(A.join(''),on?'#fffbe6':'#fff',on?ORG:dim?'#c9c4bc':'#231f20',on?(b.k||9):(b.k||9)*.45);
 if(cn){
  const M=(x1-x0)*.9;let z=(b.zo||b.z||66),H=()=>L.reduce((v,s,i)=>v+z*1.3+(b.zx[i]?z*1.08:0),0);while(H()>(y1-y0)*.94)z*=.97;
  const lit=b.only?L.map((_,i)=>b.only.includes(i)):litRow(L,r,t);let y=(y0+y1-H())/2;
  return shell+L.map((s,i)=>{const w=Math.min(M,mw(s,z,600)),c=lit[i],last=b.zx[i];let h='<g opacity="'+(c?1:.35)+'">'+(c?box(mid-w/2-8,y+z*.06,w+16,z*1.2,'#ffe48a','none',8)+seg(mid-w/2,y+z*1.24,mid+w/2,y+z*1.24,red,z*.08):'')+en(mid,y+z*.64,s,z,{w:600,max:M});y+=z*1.3;if(last){h+=zh(mid,y+z*.52,last,Math.min(z*.82,M/wid(last)),'#5a4320');y+=z*1.08}return h+'</g>'}).join('')
 }
 const z=b.z||66,h=z*1.36;
 return shell+(b.line&&!L.length?seg(x0+28,y1-26,x1-28,y1-26,'#231f20',3):'')+(txt?L.map((s,i)=>en(mid,(y0+y1)/2+(i-(L.length-1)/2)*h,s,z,{w:500,max:(x1-x0)*.88,c:dim?'#c4bfb7':ink})).join(''):'')
}
// 一组气泡：读到的那个画在最上面，其他的变淡
const bubs=(B,a,r,t)=>{const f=(b,i)=>bubble(b,i===a,true,r,t);return a<0?B.map(f).join(''):B.map((b,i)=>i===a?'':bubble(b,false,true,r,t,1)).join('')+(B[a]?f(B[a],a):'')};
const clampR=(v,a,b)=>Math.max(a,Math.min(b,v));
const B7=[{r:[-241,48,302,326],t:[224,403],s:'b',x:['Let me help.','After you!'],zx:['我来帮忙。','您先请！'],ro:[-245,28,370,356]},{r:[347,99,823,287],t:[610,352],s:'b',x:['Thank you.'],zx:['谢谢你。'],ro:[330,40,860,280]},{r:[-241,481,222,760],t:[297,610],s:'r',x:["You're welcome."],zx:['不客气。'],ro:[-245,450,262,720],x0:1},{r:[-241,811,418,998],t:[360,1062],s:'b',x:["Who's that girl?"],zx:['那个女孩是谁？'],ro:[-245,790,440,1000]},{r:[1113,1078,1746,1357],t:[1038,1197],s:'l',x:["That's our new",'neighbour, Amy.'],zx:['','那是我们的新邻居，Amy。'],ro:[1090,1030,1746,1366]}];
const B8=[{r:[1080,45,1729,238],t:[1005,173],s:'l',x:['Hi, Zhang Peng!'],zx:['你好，张鹏！'],ro:[1080,10,1890,330],zo:98},{r:[1473,670,1701,860],t:[1544,924],s:'b',x:['Hi!'],zx:['你好！'],ro:[1330,570,1780,860],zo:104},{r:[500,1154,1201,1346],t:[425,1281],s:'l',x:["Who's that man?"],zx:['那个男人是谁？'],ro:[500,1090,1370,1400],zo:98},{r:[548,1382,1337,1664],t:[1283,1305],s:'t',x:["That's my new",'neighbour, Mr Lin.'],zx:['','那是我的新邻居，林先生。'],ro:[430,1352,1450,1742],zo:98}];
const TAG=[[37,92,306,242,'boy'],[322,92,591,242,'girl'],[454,881,815,1031,'woman'],[831,881,1100,1031,'man']].map(([a,b,c,d,s])=>box(a,b,c-a,d-b,'#fff','#e08a50',74,8)+en((a+c)/2,(b+d)/2,s,72,{w:500})).join('');
const V71=[-250,20,1740,770],V72=[-250,780,2000,590];
const PAGE7=(over1='',over2='')=>art('s71',V71,[14,72,430,300],over1)+art('s72',V72,[456,72,430,300],over2);
const cap=(s,z,y=418,j=0,key='')=>en(j?390:450,y,s,46,{key,max:j?690:820})+zh(j?390:450,y+46,z,28);
const K={
 cards({hot=-1,small},r,t){
  return WORDS.map((w,i)=>{const row=i<5?0:i<9?1:2,n=[5,4,4][row],k=i-[0,5,9][row],W=158,x=450-n*(W+10)/2+k*(W+10)+5,y=10+row*163,on=i===hot;
   const v=hot<0&&r.pop?smooth((t-i*.12)/.3):1;
   return g(box(x,y,W,156,on?'#ffe48a':'#f4effd',on?ORG:'none',16,5)+art(w.pic[0],w.pic[1],[x+12,y+8,W-24,82],'','meet')+en(x+W/2,y+108,w.w,30,{c:VIO,w:700,max:140})+zh(x+W/2,y+137,w.cn,18),v)}).join('')
 },
 page({n},r,t,o){return pill(450,34,'课本第 '+n+' 页',30)+(n===7?PAGE7()+say(450,420,'How can we be polite?',42,r,t)+zh(450,468,'怎样做一个有礼貌的人？',28):n===8?art('s8',[0,0,1900,1750],[180,66,540,425],B8.map(b=>bubble(b)).join('')+TAG):art('s9',[0,0,2100,1510],[160,66,580,425],bookText()))},
 // 看图认单词
 intro({w,p,vb,rings=[]},r,t,o){
  const W=WORDS[w],d=[60,12,780,378],on=o.on(r.cue||W.w);
  return frm(d)+art(p,vb,d,rings.map(x=>g(ringR(x,vb[2]/700),smooth(t/.6))).join(''))+(on?en(400-wid(W.cn)*16,440,W.w,62,{c:VIO,w:800})+zh(430+wid(W.w,1)*31-wid(W.cn)*16+wid(W.cn)*17,444,W.cn,34):'')
 },
 // 单词分块：hot 念到哪几组字母，chunk 念到哪一块
 word({w,hot=[],chunk,tip,you:y,spell},r,t){
  const W=WORDS[w],Z=Math.min(118,760/(wid(W.show?W.w:W.disp.map(d=>d[0]).join(''),1)+(W.show?0:W.n-1)*.45)),s=[];
  let c=-1;if(chunk!==undefined){r.cuts.forEach((q,i)=>{if(t>=q-.04)c=i})}
  s.push(art(W.pic[0],W.pic[1],[360,8,180,118]));
  const all=c>=W.n,lit=(ci,pi)=>chunk!==undefined?c===ci||all:hot.includes(pi);
  const gap=!spell&&chunk===undefined&&!hot.length||all?0:Z*.4;
  if(W.show){s.push(en(450,205,W.w,Z,{c:VIO,w:800}))}
  else{
   let total=W.disp.reduce((v,d)=>v+wid(d[0],1)*Z,0)+gap*(W.n-1),x=450-total/2,last=0;
   W.disp.forEach(([z,ci,pi])=>{if(ci!==last){x+=gap;last=ci}const ww=wid(z,1)*Z;if(lit(ci,pi))s.push(box(x-3,205-Z*.62,ww+6,Z*1.24,'#ffd75a','none',12));s.push(en(x+ww/2,205,z,Z,{c:CC[ci%3],w:800}));x+=ww})
  }
  const P=W.show?W.chunks.map(q=>[q[0]+'  /'+q[1]+'/',q[2]]):W.ipa,cell=P.map(q=>Math.max(58,wid(q[0])*34+26)),tot=cell.reduce((a,b)=>a+b+10,-10);let x=450-tot/2;
  if(!W.show)s.push(en(x-22,306,W.str?'/ˈ':'/',44,{c:'#8a8078',w:500}));
  P.forEach((q,i)=>{const on=lit(W.show?i:q[1],i);s.push(box(x,276,cell[i],60,on?'#ff9b3d':'#f4efe2','none',12)+en(x+cell[i]/2,306,q[0],36,{w:600}));x+=cell[i]+10});
  if(!W.show)s.push(en(x+12,306,'/',44,{c:'#8a8078',w:500}));
  s.push(zh(450,y||tip?368:380,W.cn,34));
  if(tip)tip.forEach((z,i)=>s.push(pill(450,418+i*46,z,28)));
  if(y)s.push(you(450,430));
  return s.join('')
 },
 // 课本里的句子
 sent({w,p,vb,s,z,rings=[],you:y,key,show=1},r,t){
  const d=[190,10,520,show?300:420],j=r.j===1;
  return frm(d)+art(p,vb,d,rings.map(x=>ringR(x,vb[2]/600)).join(''))+(show?say(450,358,s,46,r,t,{key})+zh(450,410,z,30):'')+(y?you(450,462):'')
 },
 // 第 7 页对话：a 哪个气泡亮；upto 之前的都放出来
 talk({a=-1,s,z,both,show,rings=[],you:y,ask},r,t){
  const one=(k,d)=>art(k?'s72':'s71',k?V72:V71,d,bubs(B7.slice(k?3:0,k?5:3),a<0?-1:a-(k?3:0),r,t)+(k?'':rings.map(x=>g(ringR(x,2),smooth(t/.6))).join('')));
  if(both)return one(0,[8,20,438,330])+one(1,[452,20,440,330])+(ask?pill(450,420,ask,36):'');
  const k=(show??a)>2?1:0;return one(k,[10,k?70:40,880,400])
 },
 lines({rows,you:y,arrow:ar,all,pic},r,t,o){
  const n=rows.length;
  const last=rows.reduce((v,q,i)=>q[2]&&t>=o.at(q[2])&&(v<0||o.at(q[2])>=o.at(rows[v][2]))?i:v,-1);return rows.map(([s,z,cue,key],i)=>{const v=cue&&!all?.4+.6*smooth((t-o.at(cue))/.3):all&&last>=0&&i!==last?.4:1,yy=n===1?210:n===3?92+i*156:130+i*170,q=i===last,X=pic?672:450,W=pic?436:720;return g(box(X-W/2,yy-66,W,140,q?'#fff0b8':i%2?'#eef7f6':'#f4effd',q?ORG:'none',24,5)+en(X,yy-14,s,pic?46:52,{key,max:W-36,c:i%2?TEAL:VIO,w:700})+zh(X,yy+42,z,30),v)}).join('')+(ar?g(arrow(pic?672:450,208,pic?672:450,228,ORG,8),1):'')+(pic?art(pic[0],pic[1],[12,60,424,330])+frm([12,60,424,330]):'')+(y?you(450,452):'')
 },
 choose({p=0,fill=[],hot=-1,why,pick=-1,cue},r,t){
  const S=[['After you.','您先请。'],["You're welcome.",'不客气。'],['Let me help.','我来帮忙。'],['Thank you.','谢谢你。']],lit=pick>=0&&on2(r,cue,t)?pick:-1;
  if(!p)return S.map(([s,z],i)=>flash(236+(i%2)*428,150+(i>>1)*180,400,(i+1)+'. '+s,z,i===hot,150,44)).join('');
  const Q=p===1?[{r:[176,40,463,165],t:[387,193],s:'b'},{r:[673,141,1031,244],t:[647,186],s:'l'}]:[{r:[124,440,411,563],t:[297,591],s:'b'},{r:[744,466,1035,588],t:[814,615],s:'b'},{r:[14,825,318,942],t:[229,800],s:'t'}];
  Q.forEach((b,i)=>{b.z=44;b.k=6;b.line=1;if(fill[i]){b.x=[fill[i]];b.zx=[S.find(q=>q[0]===fill[i])[1]];const[a1,b1,c1,d1]=b.r;b.zo=54;b.ro=[a1-(a1<100?6:44),b1-(b.s==='t'?0:8),c1+(a1>600?12:44),d1+(b.s==='t'?26:18)]}});
  const vb=p===1?[60,20,1000,410]:[0,430,1050,525],cur=fill[hot];
  return S.map(([s,z],i)=>flash(150,62+i*112,284,(i+1)+'. '+s,z,i===lit||s===cur,100,31)).join('')
   +art('cs'+p,vb,[306,p===1?40:10,590,p===1?300:330],Q.map((b,i)=>bubble(b,i===hot,true,r,t)+(p===2?g(dot(...((c=>[Math.max(24,c[0]+4),c[1]+22])(i===hot&&b.ro||b.r)),22,ORG)+en(...((c=>[Math.max(24,c[0]+4),c[1]+22])(i===hot&&b.ro||b.r)),i+1,32,{c:'#fff'}),1):'')).join(''))
   +(why?zh(601,390,why[0],30)+(on2(r,why[2],t)?pill(601,446,why[1],32):''):'')
 },
 p8({a=-1,s,z,key,you:y,swap,nx},r,t,o){
  if(nx&&on2(r,nx[1],t))a=nx[0];
  const j=r.j===1,x=712;let q='';
    if(swap)q=swap.map(([l,k,cue,z,on],i)=>on2(r,cue,t)?box(x-172,40+i*140,344,122,on?'#fff0b8':'#f4effd',on?ORG:'none',20,5)+en(x,84+i*140,l,40,{w:700,key:k,max:316})+zh(x,132+i*140,z,27):'').join('');
  return art('s8',[0,0,1900,1750],swap?[4,6,522,486]:[176,0,548,500],TAG+bubs(B8,a,r,t))+q+(y?you(x,452,y===1?'轮到你读':y):'')
 },
 hand({a=-1,s,z,nod,all,every},r,t,o){
  const F=[['man',400,276,1],['woman',330,104,1],['boy',260,72,1],['girl',136,226,1]],lit=every?Math.floor(t/.7)%4:-1;
  const c=F.map(([w,x,y],i)=>{const on=i===a||all||i===lit,k=on?.62:.46,r_=(nod&&on||all)?Math.sin(t*7+i)*9:0;return '<g transform="translate('+x+' '+y+') rotate('+r_+') scale('+k+')">'+(on?dot(0,-6,142,'#ffe48a'):'')+'<use href="#art-h_'+w+'"/></g>'}).join('');
  return '<svg x="10" y="0" width="440" height="500" viewBox="20 -40 520 620"><use href="#art-hand"/>'+c+'</svg>'+(s?rowsay(wrap(s,17),668,160,62,46,r,t,{w:700,max:400,key:a>=0&&!nod?F[a][0]:''})+zh(668,176+wrap(s,17).length*62,z,30):en(668,200,'Listen and do',50,{c:VIO,w:700}))
 },
 list({rows,i=-1,you:y},r,t){
  return rows.map((s,k)=>{const x=k%2?670:230,yy=70+Math.floor(k/2)*96;return box(x-214,yy-38,428,76,k===i?'#ffe48a':'#f4effd',k===i?ORG:'none',18,4)+en(x,yy,s,32,{max:400,w:600})}).join('')+(y?you(450,452):'')
 },
 book({p=-1,q=-1,qc,half,links=[],mum,zoom,card,key},r,t){
  if(zoom!==undefined){
   // 放大一段：读到的句子标亮，中文写在这句下面，别的句子变淡
   const T=[[['Mike is my classmate.'],['He is from Canada.']],[['Zhang Peng is my','classmate.'],['He is my neighbour too.']],[['Miss White is my','English teacher.'],['She is very nice.']]][zoom],Z=[['Mike 是我的同班同学。','他来自加拿大。'],['张鹏是我的同班同学。','他也是我的邻居。'],['怀特老师是我的英语老师。','她人非常好。']][zoom],me=p-zoom*2;let y=zoom?110:160;
   return art('s9',[40,46,1010,520],[24,2,852,438],T.map((L,i)=>{const on=i===me,h='<g opacity="'+(on?1:.25)+'">'+L.map((l,k)=>(on?hi(110,y+k*100,mw(l,70,600),70):'')+en(110,y+k*100,l,70,{a:'start',w:600,key:on?key:''})).join('')+(on?zh(112,y+L.length*100-8,Z[i],50,'#7a4a00','start'):'')+'</g>';y+=(L.length+1)*100+(zoom?0:40);return h}).join(''))+frm([24,2,852,438])+(card?pill(450,470,card[0]+'　'+card[1],30):'')
  }
  if(mum)return art('s9',[40,1026,1130,460],[20,40,860,350],bookText(-1,-1,[],1,t,0,r));
  const qq=on2(r,qc,t)?q:-1,hf=half?(on2(r,half[2],t)?0:on2(r,half[1],t)?2:on2(r,half[0],t)?1:0):0;
  return art('s9',[0,0,2100,1510],[103,2,694,496],bookText(p,qq,links,0,t,hf,r))
 },
 write({a='',b='',step=0,clue,cand=[],cue,nb,nc},r,t){
  const R=[["Who's that boy?",'那个男孩是谁？',30,44],["That's Mike. He's from",'那是 Mike。他来自……',30,132],["Who's that woman?",'那位女士是谁？',30,226],["That's Miss White. She's an English",'那是怀特老师。她是一位英语……',30,314]];
  const line=(y,x,s,w)=>[-22,0,22].map(d=>seg(x,y+d+10,x+w,y+d+10,step&&(y<200)===(step===1)&&!s?ORG:'#b9b2a6',2.5)).join('')+(s?en(x+w/2,y+2,s,44,{c:VIO,w:700}):'');
  const W=[['Canada','加拿大'],['China','中国'],['girl','女孩'],['man','男人'],['student','学生'],['teacher','老师']],k=now(r,R.flatMap(q=>cut(q[0])),t),own=[0,1,1,2,3,3];
  let u=0;const rd=/Who's/.test(r.s);
  // 回到课本第 9 页 Amy 的本子上找答案
  const N=nb&&on2(r,nc,t)?nb:0,ny=N===1?190:4,note=N?box(18,ny,846,186,'#fffdf2',ORG,18,6)+art('s9',N===1?[40,46,1010,250]:[40,720,1010,370],[30,ny+34,230,128],bookText())+frm([30,ny+34,230,128],'#e8d9a8')+zh(146,ny+20,'课本第 9 页',20)+zh(560,ny+28,'Amy 的本子上写着',24,'#8a6a20')+en(560,ny+82,N===1?'He is from Canada.':'Miss White is my English teacher.',N===1?50:34,{key:N===1?'Canada':'teacher',w:700,max:570})+zh(560,ny+142,N===1?'他来自加拿大。':'怀特老师是我的英语老师。',32):'';
  return art('mm',[60,20,500,410],[668,6,216,196])+R.map(([s,z,x,y],i)=>{const dim=step&&(i<2)!==(step===1),A=cut(s);let v=x;
    return '<g opacity="'+(dim?.32:1)+'">'+A.map(q=>{const w=mw(q.trimEnd(),35),h=(rd&&u===k?hi(v,y,w,35):'')+en(v,y,q.trimEnd(),35,{a:'start',key:i===step*2-1?clue||'':''});v+=mw(q,35);u++;return h}).join('')+z.split(/(?<=。)/).reduce(([h,X],q)=>[h+zh(X,y+40,q,23,'#5a5048','start'),X+wid(q)*23],['',x])[0]+'</g>'}).join('')
  +line(132,mw(R[1][0],35)+48,a,170)+line(314,mw(R[3][0],35)+48,b,180)
  +W.map(([s,z],i)=>{const done=s===a||s===b,c=cand.includes(s)&&on2(r,cue||'',t);return box(18+i*146,392,136,92,done?'#fff0b8':c?'#fff':'#f1eee8',done||c?ORG:'none',14,5)+en(86+i*146,422,s,30,{c:done||c?VIO:'#77706a',w:700})+zh(86+i*146,460,z,23)}).join('')+note
 },
 bear({city='',ctry='',lab},r,t,o){
  const c=city&&(!r.f.cue||o.on('Beijing')),d=ctry&&(!r.f.cue||o.on('China')),L=(x,w,s)=>[-26,0,26].map(k=>seg(x,350+k+12,x+w,350+k+12,'#b9b2a6',2)).join('')+(s?en(x+w/2,352,s,50,{c:VIO,w:700}):'');
  return art('bear',[40,40,410,380],[20,10,330,280])+bubble({r:[390,40,850,160],t:[330,130],s:'l',x:['Where are you from?'],z:44,k:6},!city&&!lab)+zh(620,196,'你来自哪里？',30)+(lab||city?en(60,352,"I'm from",50,{a:'start',w:600})+L(290,230,c?city:'')+en(534,362,',',50)+L(560,220,d?ctry:'')+en(794,364,'.',50):'')+(lab?pill(405,280,'城市')+pill(670,280,'国家')+zh(450,440,'每个地名的第一个字母要大写',30,red):'')+(c&&d?zh(450,440,'我来自中国北京。',34):'')
 },
 end({rows,done},r,t,o){
  const all=done&&t>=o.at(done);
  return all?zh(450,230,'看完啦！',84,VIO)+pill(450,330,'去打卡吧！',36):rows.map(([s,z,cue],i)=>{const v=.4+.6*smooth((t-o.at(cue))/.3),on=t>=o.at(cue)&&!(rows[i+1]&&t>=o.at(rows[i+1][2]));return g(box(110,60+i*130,680,106,on?'#fff0b8':'#f4effd',on?ORG:'none',22,5)+en(330,113+i*130,s,46,{c:VIO,w:700})+zh(640,113+i*130,z,28),v)}).join('')
 },
 bye({end},r,t){return zh(450,210,'看完啦！',84,VIO)+pill(450,320,end?'下个视频：小熊和小松鼠的书':'先看课文，再去打卡',36)}
};
const o_at=(r,s)=>{const i=r.s.indexOf(s);return i<0?0:r.times[i]};
const on2=(r,cue,t)=>!cue||t>=o_at(r,cue);
function wrap(s,n){const o=[''];for(const w of s.replace('Mr Lin','Mr\u00a0Lin').split(' ')){if(o.at(-1)&&(o.at(-1)+' '+w).length>n)o.push('');o[o.length-1]+=(o.at(-1)?' ':'')+w}return o}
function wrapZ(s,n){const o=[''];for(const c of s.match(/[A-Za-z .]+|加拿大|大人|老师|邻居|同学|./gu)||[]){if(wid(o.at(-1)+c)>n&&!/[，。？！]/.test(c))o.push('');o[o.length-1]+=c}return o}
// 第 9 页本子上的字；p 哪一句亮，q 哪幅画亮，links 连好的线，hf 1 只看左边 2 只看右边
function bookText(p=-1,q=-1,links=[],mum=0,t=9,hf=0,r){
 const L=[[110,['Mike is my classmate.'],'Mike 是我的同班同学。'],[212,['He is from Canada.'],'他来自加拿大。'],[399,['Zhang Peng is my','classmate.'],'张鹏是我的同班同学。'],[603,['He is my neighbour too.'],'他也是我的邻居。'],[790,['Miss White is my','English teacher.'],'怀特老师是我的英语老师。'],[993,['She is very nice.'],'她人非常好。']];
 const any=p>=0||q>=0,row=([y,a])=>a.map((z,k)=>en(90,y+k*102,z,62,{a:'start',w:500})).join('');
 const Q=[["Let me help.",1400,132,250,82,'M1500 206L1530 236L1534 200','我来帮忙。'],["I'm from Canada.",1532,576,322,94,'M1560 664Q1572 700 1534 720Q1590 716 1614 668','我来自加拿大。'],["Hi! What's|your name?",1440,1138,262,124,'M1690 1190L1768 1184L1694 1150','你好！你叫什么名字？']];
 const talk=([z,x,y,rx,ry,d,cn],on)=>{const l=z.split('|'),N=l.length;if(on){rx*=1.12;ry=N>1?168:122;y-=N>1?6:10}const s=on?70:62;return '<g><ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+(on?'#fff0b8':'#fff9e0')+'" stroke="'+(on?ORG:'#4a4a4c')+'" stroke-width="'+(on?10:6)+'"/>'+pathD(d,on?'#fff0b8':'#fff9e0',on?ORG:'#4a4a4c',on?8:6)+l.map((k,m)=>en(x,y+(m-(N-1)/2)*(on?80:92)-(on?34:0),k,s,{w:on?700:500,max:rx*1.75})).join('')+(on?zh(x,y+(N>1?82:46),cn,N>1?48:56,'#7a4a00'):'')+'</g>'};
 const HOLE=[[1150,14,920,440],[1150,466,920,490],[1150,960,920,500]];
 let s='<g opacity="'+(any||hf===2?.6:1)+'">'+L.map((l,i)=>row(l)).join('')+'</g><g opacity="'+(any||hf===1?.6:1)+'">'+Q.map(z=>talk(z)).join('')+'</g>';
 if(!mum)s+=bubble({r:[68,1069,658,1350],t:[722,1285],s:'r',x:['Mum, I like my','new school.'],z:62,k:7});
 if(any||hf){const hole=q>=0?[HOLE[q]]:hf===1?[[30,14,1020,1040]]:hf===2?[[1150,14,920,1450]]:[];
  s+='<path fill-rule="evenodd" fill="#fffaf0" opacity=".74" d="M10 10H2090V1500H10Z'+hole.map(([x,y,w,h])=>'M'+x+' '+y+'v'+h+'h'+w+'v-'+h+'Z').join('')+'"/>'}
 if(q>=0)s+=talk(Q[q],1);
 if(p>=0){const [y,a,cn]=L[p],w=Math.max(...a.map(z=>mw(z,68,700)),wid(cn)*60);s+=box(54,y-60,w+76,a.length*102+96,'#fffdf2',ORG,22,8)+a.map((z,k)=>hi(90,y+k*102,mw(z,68,700),68)+en(90,y+k*102,z,68,{a:'start',w:700})).join('')+zh(92,y+a.length*102-14,cn,60,'#7a4a00','start')}
 if(mum)s+=bubble({r:[68,1069,658,1350],ro:[56,1036,690,1384],t:[722,1285],s:'r',x:['Mum, I like my','new school.'],zx:['','妈妈，我喜欢我的新学校。'],z:62,zo:80,k:7},1,true,r,t);
 const A=[[860,200],[916,600],[650,960]];if(p>=0&&links.some(l=>l[1])){const a=L[p],w=Math.max(...a[1].map(z=>mw(z,68,700)),wid(a[2])*60);A[p>>1]=[130+w,a[0]+20]}const _=[[0,0]],E_=[[1206,576],[1142,140],[1176,1138]];
 return s+links.map(([i,now])=>{const v=now?smooth(t/.7):1,[x,y]=A[i],[u,w]=E_[i];return '<g opacity="'+(any&&!now?.3:1)+'">'+seg(x,y,mix(x,u,v),mix(y,w,v),red,12)+dot(x,y,14,red)+'</g>'}).join('')
}
function frame(n,t){const r=D[n];NOW=lesson.key==='en1b-w'?null:{r,t};return svg(K[r.f.k](r.f,r,t,scene(n,t)),n)}
