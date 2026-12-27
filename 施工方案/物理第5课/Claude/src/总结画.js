  // ===== 会动的总结画。画法来自 总结样图_会动.html，人物改成全身 =====
  const ZJ = (() => { let DAY = true;
const B='#5b3d2a',R='#e5532d',C='#3f8fd6',S=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)},mix=(a,b,k)=>a+(b-a)*k,L=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const col=k=>`rgb(${[[111,184,240],[240,96,62]].reduce((a,b)=>a.map((v,i)=>Math.round(mix(v,b[i],k)))).join()})`;
const g=(x,y,s,h,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${h}</g>`;
const P=(d,f='none',st=B,w=4)=>`<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const box=(x,y,w,h,f='none',st=B,r=8,k=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${k}"/>`;
const T=(x,y,s,z=30,f=B,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="700">${s}</text>`;
const red=(s,k)=>[...s].map(c=>k.includes(c)?`<tspan fill="${R}">${c}</tspan>`:c).join('');
const mol=(x,y,r=13,f='#a9d8f7',o=1)=>`<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${B}" stroke-width="2.5"/><circle cx="${x-r*.33}" cy="${y-r*.12}" r="${r*.13}" fill="${B}"/><circle cx="${x+r*.33}" cy="${y-r*.12}" r="${r*.13}" fill="${B}"/><path d="M${x-r*.3} ${y+r*.3}Q${x} ${y+r*.62} ${x+r*.3} ${y+r*.3}" fill="none" stroke="${B}" stroke-width="2" stroke-linecap="round"/></g>`;
const fire=(x,y,s=1,o=1)=>g(x,y,s,P('M0 -20C14 -6 13 12 0 16C-13 12 -14 -6 0 -20Z','#f58634',B,2.5)+P('M0 -5C6 2 6 10 0 12C-6 10 -6 2 0 -5Z','#ffd84f','none',0),o);
const sun=(x,y,r)=>L(12,i=>{const a=i*Math.PI/6;return P(`M${x+Math.cos(a)*(r+10)} ${y+Math.sin(a)*(r+10)}L${x+Math.cos(a)*(r+26)} ${y+Math.sin(a)*(r+26)}`,'none','#f5a623',7)})+`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd04a" stroke="${B}" stroke-width="4"/>`+g(x,y,r/13,'<circle cx="-4.5" cy="-2" r="1.5" fill="#5b3d2a"/><circle cx="4.5" cy="-2" r="1.5" fill="#5b3d2a"/>'+P('M-4 4Q0 8 4 4','none',B,1.3));
// kid(x, 脚下 y, 大小, 热不热, 手势)：全身。手势 1 右手举高，2 两手捧在胸前，3 左手往后撑
const kid=(x,y,s=1,hot=0,h=0)=>{const K=hot?'#ffc7a8':'#ffe0c4',arm=d=>P(d,'none',B,19)+P(d,'none',K,12);return g(x,y,s,P('M-13 -62V-6M13 -62V-6','none',B,24)+P('M-13 -62V-6M13 -62V-6','none','#4f6d9a',16)+P('M-28 0Q-28 -12 -12 -12H-2V0ZM28 0Q28 -12 12 -12H2V0Z','#d9534f',B,3)+(h===2?'':arm(h===3?'M-26 -118L-56 -84':'M-26 -118L-42 -76'))+(h===1||h===2?'':arm('M26 -118L42 -76'))+P('M-30 -62L-26 -124Q0 -136 26 -124L30 -62Z','#7fb2e8')+(h===1?arm('M-26 -118L-58 -216'):h===2?arm('M-26 -116L-34 -88L-12 -86')+arm('M26 -116L34 -88L12 -86'):'')+`<circle cy="-164" r="36" fill="${K}" stroke="${B}" stroke-width="4"/>`+P('M-36 -168Q-34 -204 0 -204Q34 -204 36 -168Q16 -186 -36 -168Z',B)+`<circle cx="-12" cy="-159" r="3.5" fill="${B}"/><circle cx="12" cy="-159" r="3.5" fill="${B}"/><circle cx="-21" cy="-149" r="6" fill="#f59a86"/><circle cx="21" cy="-149" r="6" fill="#f59a86"/>`+P('M-7 -148Q0 -141 7 -148','none',B,3))};
// ---------- 第 5 课
const head=(n,s,k='')=>T(450,48,red(n,k),40)+T(450,86,s,26,'#7a5a42');
function kuosan(t){const q=t%9;return head('扩散','分子自己散开。跑的是分子，不是热')+P('M90 330H270Q266 430 180 430Q94 430 90 330Z','#f7c9a0')+`<ellipse cx="180" cy="330" rx="90" ry="18" fill="#ffe08a" stroke="${B}" stroke-width="4"/>`+P('M20 432H880','none','#b98552',8)
 +L(26,i=>{const k=S(i*.12,i*.12+5,q),a=i*2.4;return mol(180+k*(60+((i*137)%560))+14*Math.sin(t*3+a),325-k*(30+((i*89)%190))+12*Math.cos(t*2.6+a),10,'#ffe173')})+kid(800,430,.75)+(q>5?T(800,252,'好香！',28,R):'')}
function chuandao(t){const q=t%8,h=x=>S(0,1,(q*85-(x-0))/90);return head('热传导','挨着的，一个碰一个。大家不跑，热在传')
 +P('M60 250H260V400Q260 430 230 430H90Q60 430 60 400Z','#c9d2dc')+P('M66 290Q110 280 160 290T254 290V398Q254 424 228 424H92Q66 424 66 398Z','#f8b27a','none',0)
 +box(150,196,690,84,'#e9edf2',B,40,5)+L(13,i=>{const x=190+i*51,k=h(i*42);return mol(x+Math.sin(t*30+i*2)*(1+5*k),238+Math.cos(t*27+i)*(1+4*k),19,col(k))})
 +L(3,i=>fire(110+i*50,456+3*Math.sin(t*8+i),1.2))+(()=>{const x=Math.min(802,190+Math.max(0,q-.6)*103);return fire(x,176+4*Math.sin(t*10),1.3)})()+P('M560 482H890','none','#b98552',7)+kid(800,480,.9,q>6.4,1)+(q>6.4?T(668,372,'好烫！',30,R):'')}
// 一圈跑的空气：热的红，往上；冷的蓝，往下
const ring=(t,x0,y0,x1,y1,N,dir=1,sp=.085)=>L(N,i=>{const w=x1-x0,h=y1-y0,Z=2*(w+h);let d=((i/N+t*sp)%1)*Z,x,y,k;if(d<h){x=x0;y=y1-d;k=S(0,.35,d/h)}else if(d<h+w){x=x0+d-h;y=y0;k=1-.35*(d-h)/w}else if(d<2*h+w){x=x1;y=y0+d-h-w;k=.65-.65*S(0,.5,(d-h-w)/h)}else{x=x1-(d-2*h-w);y=y1;k=0}
 x+=10*Math.sin(i*4+t*2);y+=9*Math.cos(i*3+t*2);if(dir<0)x=x0+x1-x;return mol(x,y,14,col(k))+(k>.6?fire(x+17,y-13,.55):'')});
function nuanqi(t){return head('对流　暖气片','热空气变轻，自己往上跑，把热带走')+box(60,110,780,350,'#fff6df',B,6,6)+box(110,140,150,120,'#cdeafd')+P('M185 140V260','none',B)+L(6,i=>box(108+i*27,340,24,100,'#ffb199',B,10))+P('M700 440V396M790 440V396')+box(686,382,118,16,'#c98a4b')
 +ring(t,300,150,650,425,26)+T(400,300,'热，往上跑',26,R)+T(548,250,'冷，往下跑',26,C)}
function kongtiao(t){return head('对流　空调','冷空气变重，自己往下跑，屋里就凉了')+box(60,110,780,350,'#fff6df',B,6,6)+box(95,128,200,60,'#fff')+P('M115 172H275','none',C,6)+P('M640 440V396M740 440V396')+box(626,382,128,16,'#c98a4b')+kid(800,458,.78)
 +ring(t,350,150,590,425,22,-1).replace(/<g transform[^>]*scale\(0\.55\)[\s\S]*?<\/g>/g,'')+L(5,i=>{const k=(t*.3+i/5)%1;return mol(300+k*50,160+6*Math.sin(t+i),13,col(0),S(0,.2,k)*(1-S(.8,1,k)))})+T(232,300,'冷，往下跑',26,C)+T(700,250,'热，往上跑',26,R)}
function haibian(t){const day=DAY;return `<rect width="900" height="500" fill="${day?'#dff2ff':'#34466f'}"/>`+(day?sun(90,130,34):P('M90 96A36 36 0 1 0 126 144A30 30 0 1 1 90 96Z','#ffe38a'))+`<g>${T(450,48,day?'白天':'晚上',40,day?B:'#fff')}${T(450,86,day?'沙子热，沙滩上的空气往上跑，海上的凉空气跑过来':'海水暖，海上的空气往上跑，沙滩的凉空气跑过去',25,day?'#7a5a42':'#fff')}</g>`
 +P('M0 420H440L480 500H0Z',day?'#f6b26b':'#c9a878')+P('M440 420Q500 410 560 420T680 420T800 420T900 420V500H480Z',day?'#6fb8f0':'#7a8fd0')+T(180,470,day?'沙子　烫':'沙子　凉了',28)+T(700,470,day?'海水　凉':'海水　还暖和',28)
 +ring(t,220,190,680,385,24,day?1:-1)+(day?L(4,i=>fire(80+i*42,430+3*Math.sin(t*8+i),.8)):L(4,i=>fire(780+i*28,436+3*Math.sin(t*8+i),.8)))}
function fushe(t){return `<rect width="900" height="500" fill="#2b3357"/>`+T(450,48,'热辐射',40,'#fff')+T(450,86,'中间空空的，也能过来。热直接射过来',26,'#fff')+L(14,i=>`<circle cx="${(i*173)%880+10}" cy="${120+(i*97)%360}" r="2" fill="#fff" opacity=".6"/>`)+sun(120,290,66)+L(12,i=>{const k=(t*.28+i/12)%1,w=(i%3-1);return fire(200+k*510,290+w*(20+34*k),.95,S(0,.08,k)*(1-S(.92,1,k)))})+kid(780,424,1.25,1)+T(740,462,'没碰到，也暖暖的',26,'#fff')}
function bi(t,w=-1,nm=[1,1,1]){const NM=(i,s)=>nm[i]>0?`<g opacity="${nm[i]}">${T(150,66,s,38)}</g>`:T(150,66,'？',42,'#ef9a2e'),fr=(i,h)=>g(i*300,0,1,box(12,16,276,468,w===i?'#fff0b8':'#fff',w===i?'#ef9a2e':'#d9c8b4',18,w===i?6:3)+h);
 return fr(0,NM(0,'热传导')+L(6,i=>{const on=(t*2%7)-i,k=S(0,1,on);return mol(42+i*43+Math.sin(t*30+i)*3*k,190,18,col(k))+P(`M${32+i*43} 214v22M${52+i*43} 214v22`,'none',B,4)})+fire(42+Math.min(5,(t*2)%7)*43,142,1.2)+P('M24 240H276','none','#b98552',7)+T(150,292,'大家不动，热挨个传',24)+g(150,390,.9,P('M-90 -10H40','none','#aeb8c4',16)+P('M40 -10H100','none',R,16)+P('M-120 -26V40Q-120 56 -104 56H-52Q-36 56 -36 40V-26Z','#f8b27a'))+T(150,464,'碰到了才热',26,R))
 +fr(1,NM(1,'对流')+L(3,i=>{const k=((t*.3+i/3)%1),x=40+k*220;return mol(x,190,18,col(.9))+P(`M${x-7} 208l${-8*Math.sin(t*12+i)} 24M${x+7} 208l${8*Math.sin(t*12+i)} 24`,'none',B,4)+fire(x+16,164,.9)})+P('M24 240H276','none','#b98552',7)+T(150,292,'自己跑，带着热走',24)+box(80,330,140,96,'#e8f4ff',B,10)+ring(t,104,348,196,410,8).replace(/ r="14"/g,' r="8"').replace(/<g transform[^>]*scale\(0\.55\)[\s\S]*?<\/g>/g,'')+T(150,464,'水和空气会流动',26,R))
 +fr(2,NM(2,'热辐射')+sun(56,190,20)+L(4,i=>{const k=(t*.4+i/4)%1;return fire(96+k*110,190+(i%2?10:-10),.9,S(0,.1,k)*(1-S(.9,1,k)))})+kid(246,238,.5,1)+T(150,292,'谁也不跑，热直接射',24)+g(150,386,.9,L(3,i=>fire(-70+i*20,20+3*Math.sin(t*9+i),1.8))+L(3,i=>{const k=(t*.5+i/3)%1;return fire(-20+k*70,0,.7,1-k)}))+kid(236,434,.52,1)+T(150,464,'没碰到也热',26,R))}

// 坐在木墩上烤火，全身
const sit=(x,y)=>box(x-32,y-52,58,52,'#a8703f',B,8)+g(x,y,1,P('M-2 -58H34V-8','none',B,24)+P('M-2 -58H34V-8','none','#4f6d9a',16)+P('M22 0V-12H40Q56 -12 56 0Z','#d9534f',B,3))+(k=>g(x-6,y+4,1,k.replace(/<path d="M-13 -62V-6[\s\S]*?ZM28 0[^>]*>/,'')))(kid(0,0,1,1))+P(`M${x+16} ${y-112}L${x+46} ${y-92}`,'none',B,19)+P(`M${x+16} ${y-112}L${x+46} ${y-92}`,'none','#ffc7a8',12);
// 扩散和对流比一比：w 0 左边亮，1 右边亮
function bi2(t,w){const fr=(i,h)=>g(i*450,0,1,box(12,16,426,468,w===i?'#fff0b8':'#fff',w===i?'#ef9a2e':'#d9c8b4',18,w===i?6:3)+h);
 return fr(0,T(225,66,'扩散',40)+T(225,104,'分子各跑各的，慢慢散开',25)+P('M150 400H300L286 460H164Z','#f7c9a0')+L(22,i=>{const q=(t*.12+i/22)%1,a=i*2.4;return mol(225+Math.sin(a)*175*q+12*Math.sin(t*3+a*3),392-q*(70+((i*89)%190))+10*Math.cos(t*2.7+a*2),11,'#ffe173',S(0,.08,q)*(1-S(.92,1,q)))})+T(225,476,'跑的是分子',24,R).replace('y="476"','y="136"'))
 +fr(1,T(225,66,'对流',40)+T(225,104,'一大团一起流动，把热带走',25)+P('M70 160V420Q70 446 96 446H354Q380 446 380 420V160','#e8f4ff')+ring(t,122,196,328,404,18)+T(225,290,'热，往上',24,R)+T(225,330,'冷，往下',24,C)+L(4,i=>fire(135+i*60,464+2*Math.sin(t*8+i),.9)))}
// 火堆：w 0 全亮，1 旁边，2 上方，3 铁棍。a 三样东西出现多少
function huodui(t,w,a=[1,1,1]){const o=i=>a[i-1]*(w&&w!==i?.28:1),G=(i,h)=>`<g opacity="${o(i).toFixed(2)}">${h}</g>`;
 return P('M20 446H880','none','#b98552',8)+P('M400 440L500 408M400 408L500 440','none',B,26)+P('M400 440L500 408M400 408L500 440','none','#a8703f',18)+L(5,i=>fire(410+i*20,384+4*Math.sin(t*9+i*2)-(i%2?0:14),2.4))
 +sit(112,444)+G(1,L(6,i=>{const k=(t*.35+i/6)%1;return fire(380-k*195,(i%2?330:300)+(i%3)*22,.95,S(0,.1,k)*(1-S(.88,1,k)))})+T(190,176,'旁边：热辐射',30,w===1?R:B)+T(190,210,'热直接射过来',24))
 +G(2,L(9,i=>{const k=(t*.22+i/9)%1;return mol(450+(i%3-1)*46*(.5+k)+8*Math.sin(t*3+i),330-k*230,14,col(1-.25*k),S(0,.1,k)*(1-S(.88,1,k)))})+T(450,44,'上方：对流',30,w===2?R:B)+T(450,78,'热空气往上跑',24))
 +G(3,box(770,372,70,72,'#b9b4ab',B,14)+`<g transform="rotate(-6 640 380)">${box(478,362,350,36,'#e3e8ee',B,18,4)}${L(8,i=>{const k=S(0,1,t*1.1%9-i*.8);return mol(500+i*43+Math.sin(t*28+i*2)*3*k,380,14,col(k))})}</g>`+T(720,268,'铁棍：热传导',30,w===3?R:B)+T(720,304,'热顺着铁棍挨个传',24))}
// 认一认三道生活题：w 讲到哪张
function sheng(t,w,nm){const fr=(i,h,n)=>g(i*300,0,1,box(12,16,276,468,w===i?'#fff0b8':'#fff',w===i?'#ef9a2e':'#d9c8b4',18,w===i?6:3)+h+(nm[i]?`<g opacity="${nm[i]}">${T(150,458,n,36,R)}</g>`:T(150,458,'？',40,'#ef9a2e')),nm[i]||w>=i?1:.35);
 return fr(0,T(150,62,'握着热水杯',28)+kid(150,400,1.35,0,2)+g(150,262,1,P('M-24 -30H24L19 32H-19Z','#fff')+P('M-21 -14H21L18 28H-18Z','#f8b27a','none',0)+fire(-34,4,.7,.5+.5*Math.sin(t*5))+fire(34,4,.7,.5+.5*Math.sin(t*5))),'热传导')
 +fr(1,T(150,62,'锅里的水',28)+P('M50 150V350Q50 376 76 376H224Q250 376 250 350V150','#e8f4ff')+ring(t,86,184,214,340,12).replace(/ r="14"/g,' r="11"')+L(4,i=>fire(90+i*40,398+2*Math.sin(t*8+i),1)),'对流')
 +fr(2,T(150,62,'晒太阳',28)+sun(72,132,24)+L(5,i=>{const k=(t*.4+i/5)%1;return fire(104+k*84,160+k*96+(i%2?12:-12),.85,S(0,.1,k)*(1-S(.88,1,k)))})+kid(214,404,.95,1),'热辐射')}
// 热的三种跑法，先不说名字
function san(t,k){return T(450,70,'热怎么跑？',44)+L(3,i=>`<g opacity="${S(i*.2,i*.2+.3,k)}">${g(i*300,0,1,box(30,130,240,270,'#fff0b8','#ef9a2e',22,5)+T(150,250,'第'+'一二三'[i]+'种',36)+T(150,330,'？',64,'#ef9a2e')+fire(150,180+4*Math.sin(t*6+i),1.6))}</g>`)}

 // 放进课里的位置：两边留给汤圆和包子，下面留给字幕
 const wrap=(h,bg='#fff7e8',paper=1)=>`<rect x="-400" y="-200" width="2080" height="1120" fill="${bg}"/><g transform="translate(217 116) scale(.94)" font-family="'Kaiti SC','STKaiti','KaiTi',sans-serif">${paper?'<rect width="900" height="500" rx="20" fill="#fffdf7" stroke="#6b4a35" stroke-width="3"/>':''}${h}</g>`;
 return {kuosan,chuandao,nuanqi,kongtiao,fushe,bi,bi2,huodui,sheng,san,wrap,haibian:(t,d)=>{DAY=d;return haibian(t)}} })();
