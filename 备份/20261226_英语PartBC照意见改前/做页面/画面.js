// 英语视频的画面。每一句的 f 写明用哪种画面；art 是重画的课本图
const VIO='#7440c4',TEAL='#0c7785',ORG='#f08a24',CC=[VIO,TEAL,'#b4510f'];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const wid=(s,b=0)=>[...String(s)].reduce((v,c)=>v+(/[\u2e80-\uffff]/.test(c)?1:/[mw]/.test(c)?.87:/[MW]/.test(c)?.92:/[iljI.,'!|:]/.test(c)?.29:/[frt ]/.test(c)?.37:/[A-Z]/.test(c)?.68:.575),0)*(b?1.05:1);
const EN='-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif';
// 英文字：a 靠左 m 居中；key 里的词标红
function en(x,y,s,z=40,o={}){
 const {c=ink,a='middle',w=600,key='',max=0,kc=red}=o;s=String(s);if(max)z=Math.min(z,max/wid(s,1));
 let h=esc(s);if(key)h=h.replace(new RegExp('\\b'+key+'\\b'),'<tspan fill="'+kc+'">'+key+'</tspan>');
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" dy=".34em" font-size="'+z+'" font-weight="'+w+'" fill="'+c+'" style="font-family:'+EN+';font-feature-settings:\'ss07\'">'+h+'</text>'
}
const zh=(x,y,s,z=28,c='#5a5048',a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" dy=".34em" font-size="'+z+'" fill="'+c+'" font-weight="600">'+esc(s)+'</text>';
const art=(id,vb,[x,y,w,h],over='',fit='meet')=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+vb.join(' ')+'" preserveAspectRatio="xMidYMid '+fit+'" style="font-family:'+EN+'"><use href="#art-'+id+'"/>'+over+'</svg>';
const frm=([x,y,w,h],c='#e3d8f5')=>box(x,y,w,h,'none',c,14,4);
const ringR=([x,y,w,h],k=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="26" fill="none" stroke="'+ORG+'" stroke-width="'+9*k+'"/>';
const you=(x=450,y=462,s='轮到你读')=>box(x-88,y-24,176,48,'#1f8a45','none',24)+zh(x,y,s,27,'#fff');
const pill=(x,y,s,z=26,bg='#fff1c4',c='#6b4a00')=>{const w=wid(s)*z+34;return box(x-w/2,y-z*.82,w,z*1.64,bg,'none',z*.8)+(/[\u4e00-\u9fff]/.test(s)?zh(x,y,s,z,c):en(x,y,s,z,{c}))};
// 气泡：四个角、尾巴尖、从哪边出来
function bubble(b,on,txt=true){
 const [x0,y0,x1,y1]=b.r,[tx,ty]=b.t,R=Math.min(48,(y1-y0)*.34),A=[];
 const cx=clampR(tx,x0+R+20,x1-R-90),cy=clampR(ty,y0+R,y1-R-46);
 A.push('M'+(x0+R)+' '+y0);if(b.s==='t')A.push('H'+cx+'L'+tx+' '+ty+'L'+(cx+70)+' '+y0);
 A.push('H'+(x1-R)+'Q'+x1+' '+y0+' '+x1+' '+(y0+R));if(b.s==='r')A.push('V'+cy+'L'+tx+' '+ty+'L'+x1+' '+(cy+46));
 A.push('V'+(y1-R)+'Q'+x1+' '+y1+' '+(x1-R)+' '+y1);if(b.s==='b')A.push('H'+(cx+70)+'L'+tx+' '+ty+'L'+cx+' '+y1);
 A.push('H'+(x0+R)+'Q'+x0+' '+y1+' '+x0+' '+(y1-R));if(b.s==='l')A.push('V'+(cy+46)+'L'+tx+' '+ty+'L'+x0+' '+cy);
 A.push('V'+(y0+R)+'Q'+x0+' '+y0+' '+(x0+R)+' '+y0+'Z');
 const L=b.x||[],mid=(x0+x1)/2,z=b.z||66,h=z*1.36;
 return pathD(A.join(''),on?'#fff3c9':'#fff',on?ORG:'#231f20',on?(b.k||9):(b.k||9)*.45)+(b.line&&!L.length?seg(x0+28,y1-26,x1-28,y1-26,'#231f20',3):'')+(txt?L.map((s,i)=>en(mid,(y0+y1)/2+(i-(L.length-1)/2)*h,s,z,{w:500,max:(x1-x0)*.88})).join(''):'')
}
const clampR=(v,a,b)=>Math.max(a,Math.min(b,v));
const B7=[{r:[-241,48,302,326],t:[224,403],s:'b',x:['Let me help.','After you!']},{r:[347,99,823,287],t:[610,352],s:'b',x:['Thank you.']},{r:[-241,481,222,760],t:[297,610],s:'r',x:["You're",'welcome.']},{r:[-241,811,418,998],t:[360,1062],s:'b',x:["Who's that girl?"]},{r:[1113,1078,1746,1357],t:[1038,1197],s:'l',x:["That's our new",'neighbour, Amy.']}];
const B8=[{r:[1080,45,1729,238],t:[1005,173],s:'l',x:['Hi, Zhang Peng!']},{r:[1473,670,1701,860],t:[1544,924],s:'b',x:['Hi!']},{r:[500,1154,1201,1346],t:[425,1281],s:'l',x:["Who's that man?"]},{r:[548,1382,1337,1664],t:[1283,1305],s:'t',x:["That's my new",'neighbour, Mr Lin.']}];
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
 page({n},r,t,o){return pill(450,34,'课本第 '+n+' 页',30)+(n===7?PAGE7()+en(450,424,'How can we be polite?',42,{c:VIO,w:700}):n===8?art('s8',[0,0,1900,1750],[180,66,540,425],B8.map(b=>bubble(b)).join('')+TAG):art('s9',[0,0,2100,1510],[160,66,580,425],bookText()))},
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
  if(!W.show)s.push(en(x-22,306,'/',44,{c:'#8a8078',w:500}));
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
  return frm(d)+art(p,vb,d,rings.map(x=>ringR(x,vb[2]/600)).join(''))+(show?en(j?380:450,358,s,46,{key,max:j?700:820})+zh(j?380:450,406,z,28):'')+(y?you(450,462):'')
 },
 // 第 7 页对话：a 哪个气泡亮；upto 之前的都放出来
 talk({a=-1,s,z,both,show,rings=[],you:y,ask},r,t){
  const one=(k,d)=>art(k?'s72':'s71',k?V72:V71,d,B7.map((b,i)=>(i>2)===!!k?bubble(b,i===a):'').join('')+(k?'':rings.map(x=>g(ringR(x,2),smooth(t/.6))).join('')));
  if(both)return one(0,[8,20,438,330])+one(1,[452,20,440,330])+(ask?pill(450,420,ask,36):'');
  const k=(show??a)>2?1:0;return one(k,[20,6,860,372])+(s?cap(s,z,418,r.j===1):'')+(y?you(790,440):'')
 },
 lines({rows,you:y,arrow:ar},r,t,o){
  const n=rows.length;
  return rows.map(([s,z,cue,key],i)=>{const v=cue?smooth((t-o.at(cue))/.3):1,yy=n===1?210:130+i*170;return g(box(90,yy-66,720,140,i%2?'#eef7f6':'#f4effd','none',24)+en(450,yy-14,s,52,{key,max:660,c:i%2?TEAL:VIO,w:700})+zh(450,yy+42,z,30),v)}).join('')+(ar?g(arrow(450,208,450,228,ORG,8),1):'')+(y?you(450,452):'')
 },
 choose({p,fill=[],hot=-1,flash},r,t){
  const S=['After you.',"You're welcome.",'Let me help.','Thank you.'];
  const Q=p===1?[{r:[176,40,463,165],t:[387,193],s:'b'},{r:[673,141,1031,244],t:[647,186],s:'l',x:['Thank you.']}]:[{r:[124,440,411,563],t:[297,591],s:'b'},{r:[744,466,1035,588],t:[814,615],s:'b'},{r:[14,825,318,942],t:[229,800],s:'t'}];
  Q.forEach((b,i)=>{b.z=44;b.k=6;b.line=1;if(fill[i])b.x=[fill[i]]});
  const vb=p===1?[60,20,1000,410]:[0,430,1050,525],f=flash?Math.floor(Math.max(0,t-o_at(r,'他先说'))/1.6):-1;
  return S.map((s,i)=>box(16,70+i*92,284,72,fill.includes(s)?'#ffe48a':'#fff','#231f20',34,2.5)+en(158,106+i*92,(i+1)+'. '+s,31,{w:500,max:250})).join('')
   +art('cs'+p,vb,[316,p===1?70:40,574,400],Q.map((b,i)=>bubble(b,i===hot||flash&&f>=0&&f<3&&i===f)+(p===2?g(dot(b.r[0]+4,b.r[1]+4,24,ORG)+en(b.r[0]+4,b.r[1]+4,i+1,32,{c:'#fff'}),1):'')).join(''))
 },
 p8({a=-1,s,z,key,you:y,swap},r,t,o){
  const j=r.j===1,x=712;let q='';
  if(s)q=wrap(s,13).map((l,i)=>en(x,120+i*52,l,42,{w:700,key})).join('')+zh(x,140+wrap(s,13).length*52,z,27);
  if(swap)q=swap.map(([l,k,cue],i)=>on2(r,cue,t)?g(box(x-172,60+i*118,344,96,'#f4effd','none',20)+en(x,108+i*118,l,40,{w:700,key:k,max:316}),1):'').join('');
  return art('s8',[0,0,1900,1750],[4,6,522,486],B8.map((b,i)=>bubble(b,i===a)).join('')+TAG)+q+(y?you(x,452,y===1?'轮到你读':y):'')
 },
 hand({a=-1,s,z,nod,all,every},r,t,o){
  const F=[['man',400,276,1],['woman',330,104,1],['boy',260,72,1],['girl',136,226,1]],lit=every?Math.floor(t/.7)%4:-1;
  const c=F.map(([w,x,y],i)=>{const on=i===a||all||i===lit,k=on?.62:.46,r_=(nod&&on||all)?Math.sin(t*7+i)*9:0;return '<g transform="translate('+x+' '+y+') rotate('+r_+') scale('+k+')">'+(on?dot(0,-6,142,'#ffe48a'):'')+'<use href="#art-h_'+w+'"/></g>'}).join('');
  return '<svg x="10" y="0" width="440" height="500" viewBox="20 -40 520 620"><use href="#art-hand"/>'+c+'</svg>'+(s?wrap(s,17).map((l,i)=>en(668,160+i*58,l,46,{w:700,max:400,key:a>=0&&!nod?F[a][0]:''})).join('')+zh(668,180+wrap(s,17).length*58,z,28):en(668,200,'Listen and do',50,{c:VIO,w:700}))
 },
 list({rows,i=-1,you:y},r,t){
  return rows.map((s,k)=>{const x=k%2?670:230,yy=70+Math.floor(k/2)*96;return box(x-214,yy-38,428,76,k===i?'#ffe48a':'#f4effd',k===i?ORG:'none',18,4)+en(x,yy,s,32,{max:400,w:600})}).join('')+(y?you(450,452):'')
 },
 book({p=-1,q=-1,links=[],z,s,mum,find,ask},r,t){
  const X=738;
  return art('s9',[0,0,2100,1510],[4,2,694,496],bookText(p,q,links,mum,t,find))+(z?wrapZ(z,5).map((l,i)=>zh(798,90+i*40,l,28)).join(''):'')+(ask?wrapZ(ask,5).map((l,i)=>zh(798,90+i*40,l,28,VIO)).join(''):'')
 },
 write({a='',b='',hot=0},r,t){
  const line=(y,x,s,w)=>[-22,0,22].map(d=>seg(x,y+d+10,x+w,y+d+10,'#b9b2a6',2)).join('')+(s?en(x+w/2,y+2,s,44,{c:VIO,w:700}):'');
  return art('mm',[60,20,500,410],[640,20,250,200])+en(30,50,"Who's that boy?",36,{a:'start',w:500})+en(30,118,"That's Mike. He's from",36,{a:'start',w:500})+line(118,432,a,170)
  +en(30,220,"Who's that woman?",36,{a:'start',w:500})+en(30,290,"That's Miss White. She's an English",36,{a:'start',w:500})+line(290,640,b,200)
  +['Canada','China','girl','man','student','teacher'].map((s,i)=>box(24+i*144,382,134,54,s===a||s===b?'#ffe48a':'#f1eee8','none',14)+en(91+i*144,409,s,29,{c:s===a||s===b?VIO:'#77706a'})).join('')
 },
 bear({city='',ctry='',lab},r,t,o){
  const c=city&&(!r.f.cue||o.on('Beijing')),d=ctry&&(!r.f.cue||o.on('China')),L=(x,w,s)=>[-26,0,26].map(k=>seg(x,370+k+12,x+w,370+k+12,'#b9b2a6',2)).join('')+(s?en(x+w/2,372,s,50,{c:VIO,w:700}):'');
  return art('bear',[40,40,410,380],[20,20,330,300])+bubble({r:[390,60,850,190],t:[330,150],s:'l',x:['Where are you from?'],z:44,k:6},!city&&!lab)+(lab||city?en(60,372,"I'm from",50,{a:'start',w:600})+L(290,230,c?city:'')+en(534,382,',',50)+L(560,220,d?ctry:'')+en(794,384,'.',50):'')+(lab?pill(405,300,'城市')+pill(670,300,'国家')+zh(450,450,'每个地名的第一个字母要大写',27,red):'')
 },
 end({rows,done},r,t,o){
  const all=done&&t>=o.at(done);
  return all?zh(450,230,'看完啦！',84,VIO)+pill(450,330,'去打卡吧！',36):rows.map(([s,z,cue],i)=>{const v=smooth((t-o.at(cue))/.3);return g(box(110,60+i*130,680,106,'#f4effd','none',22)+en(330,113+i*130,s,46,{c:VIO,w:700})+zh(640,113+i*130,z,28),v)}).join('')
 },
 bye({end},r,t){return zh(450,210,'看完啦！',84,VIO)+pill(450,320,end?'下个视频：小熊和小松鼠的书':'先看课文，再去打卡',36)}
};
const o_at=(r,s)=>{const i=r.s.indexOf(s);return i<0?0:r.times[i]};
const on2=(r,cue,t)=>!cue||t>=o_at(r,cue);
function wrap(s,n){const o=[''];for(const w of s.replace('Mr Lin','Mr\u00a0Lin').split(' ')){if(o.at(-1)&&(o.at(-1)+' '+w).length>n)o.push('');o[o.length-1]+=(o.at(-1)?' ':'')+w}return o}
function wrapZ(s,n){const o=[''];for(const c of s.match(/[A-Za-z .]+|加拿大|大人|老师|邻居|同学|./gu)||[]){if(wid(o.at(-1)+c)>n&&!/[，。？！]/.test(c))o.push('');o[o.length-1]+=c}return o}
// 第 9 页本子上的字；p 第几行亮，q 哪个气泡亮，links 连好的线
function bookText(p=-1,q=-1,links=[],mum=0,t=9,find=0){
 const L=[[110,['Mike is my classmate.']],[212,['He is from Canada.']],[399,['Zhang Peng is my','classmate.']],[603,['He is my neighbour too.']],[790,['Miss White is my','English teacher.']],[993,['She is very nice.']]];
 let s=L.map(([y,a],i)=>(i===p?box(70,y-50,Math.max(...a.map(z=>wid(z)*62))+50,a.length*102-4,'#ffe48a','none',16):'')+a.map((z,k)=>en(90,y+k*102,z,62,{a:'start',w:500})).join('')).join('');
 const Q=[["Let me help.",1400,132,250,82,'M1500 206L1530 236L1534 200'],["I'm from Canada.",1532,576,322,94,'M1560 664Q1572 700 1534 720Q1590 716 1614 668'],["Hi! What's|your name?",1440,1138,262,124,'M1690 1190L1768 1184L1694 1150']];
 s+=Q.map(([z,x,y,rx,ry,d],i)=>{const on=i===q||find;return '<g><ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+(on?'#fff3c9':'#fff9e0')+'" stroke="'+(on?ORG:'#4a4a4c')+'" stroke-width="'+(on?10:6)+'"/>'+pathD(d,on?'#fff3c9':'#fff9e0',on?ORG:'#4a4a4c',on?8:6)+z.split('|').map((k,m,a)=>en(x,y+(m-(a.length-1)/2)*92,k,62,{w:500,max:rx*1.8})).join('')+'</g>'}).join('');
 s+=bubble({r:[68,1069,658,1350],t:[722,1285],s:'r',x:['Mum, I like my','new school.'],z:62,k:7},mum);
 const A=[[860,200],[916,600],[650,960]],E_=[[1206,576],[1142,140],[1176,1138]];
 return s+links.map(([i,now])=>{const v=now?smooth(t/.7):1,[x,y]=A[i],[u,w]=E_[i];return seg(x,y,mix(x,u,v),mix(y,w,v),red,12)+dot(x,y,14,red)}).join('')
}
function frame(n,t){const r=D[n];return svg(K[r.f.k](r.f,r,t,scene(n,t)),n)}
