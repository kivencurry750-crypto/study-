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
// ---------- 第 4 课：三层小楼
const FL=[440,310,180],bott=t=>P('M-22 -80H22V-52Q40 -38 40 -14V78H-40V-14Q-40 -38 -22 -52Z','#ffb45a')+box(-24,-96,48,18,'#d9534f')+L(7,i=>{const k=S(.6+i*.35,1.6+i*.35,t);return `<ellipse cx="${[-32,30,-10,20,-26,8,32][i]}" cy="${[-10,6,20,40,50,64,-26][i]}" rx="${6*k}" ry="${8*k}" fill="#cdeaff" stroke="${C}" stroke-width="2"/>`});
const EX={
 熔化:t=>{const k=S(.5,4,t);return `<ellipse cx="0" cy="62" rx="${30+50*k}" ry="${6+8*k}" fill="#bfe3fb" stroke="${C}" stroke-width="3"/>`+box(-40+14*k,-20+40*k,80-28*k,80-40*k,'#dff3ff',C,12)},
 汽化:t=>P('M-60 20H60L48 76H-48Z','#fff')+`<ellipse cx="0" cy="20" rx="60" ry="12" fill="#bfe3fb" stroke="${B}" stroke-width="4"/>`+L(5,i=>{const q=(t*.35+i*.2)%1;return mol(-36+i*18+6*Math.sin(t*3+i),14-q*100,9,'#a9d8f7',1-q)}),
 升华:t=>P('M-90 -70H90')+P('M-26 -70L-66 -46L-52 -16L-36 -26V60H36V-26L52 -16L66 -46L26 -70Q0 -52 -26 -70Z','#cfe9fb')+L(4,i=>P(`M${-24+i*16} 60V${72+6*(1-S(1,4,t))}`,'none','#8cc8ee',6))+L(5,i=>{const q=(t*.35+i*.2)%1;return mol(-34+i*17,20-q*105,9,'#a9d8f7',1-q)}),
 液化:bott,
 凝固:t=>{const k=S(.6,3.6,t);return box(-70,-10,140,70,'#fff',B,10)+L(3,i=>box(-60+i*42,0,36,46,col(0).replace('111,184,240',k>.5?'214,239,255':'111,184,240'),C,6,3)+(k>.5?P(`M${-52+i*42} 14l8 -8M${-50+i*42} 24l14 -14`,'none','#fff',4):''))+T(0,-26,k>.5?'变硬了':'水',24)},
 凝华:t=>box(-75,-75,150,150,'#dcefff',B,6,7)+P('M0 -75V75M-75 0H75','none',B,5)+L(4,q=>g(q%2?38:-38,q>1?38:-38,S(.5+q*.6,2+q*.6,t),L(6,i=>`<g transform="rotate(${i*60})">${P('M0 0V-28M0 -16L-8 -23M0 -16L8 -23','none','#fff',4)}${P('M0 0V-28M0 -16L-8 -23M0 -16L8 -23','none',C,1.6)}</g>`)))};
const ST=[['熔化',0,1,'','冰化成水'],['汽化',1,2,'汽','变成气体'],['升华',0,2,'升','升上去，变成气体'],['液化',2,1,'液','变成液体'],['凝固',1,0,'凝','变成固体'],['凝华',2,0,'凝','变成固体']];

const IDX=Object.fromEntries(ST.map((r,i)=>[r[0],i])), FROM=['固体','液体','气体'];
// 一张大卡：左边生活里的小图，右边 谁变成谁、名字、吸热放热。nk 名字出来几分，kk 提示字标红，hk 热出来几分
function card(t,nm,nk,kk,hk,at=1){
 const [,a,b,key,say]=ST[IDX[nm]],up=b>a,c=up?R:C;
 let s=box(30,60,370,380,'#fffaf0','#e6cfa6',24,4)+g(215,240,1.75,EX[nm](t));
 s+=T(650,130,FROM[a],44)+P('M650 152V196M634 182L650 200L666 182','none',c,7)+`<g opacity="${at}">${T(650,250,FROM[b],44,kk>.5?R:B)}</g>`;
 s+=nk>.02?`<g opacity="${nk}">${T(650,350,red(nm,kk>.5?key:''),84)}</g>`:T(650,350,'？',84,'#ef9a2e');
 if(hk>.02)s+=`<g opacity="${hk}">${box(530,382,240,66,up?'#ffe6dc':'#e2f0ff',c,18,4)+T(650,428,up?'吸热':'放热',42,c)}</g>`+L(8,i=>{const f=(t*.45+i/8)%1,d=up?1-f:f,A=i*Math.PI/4+.3;return fire(215+Math.cos(A)*(105+72*d),240+Math.sin(A)*(100+82*d),1.35,hk*(up?S(0,.25,f):1-S(.7,1,f)))});
 return s}
// 小楼。lit 哪几层亮，lab 楼层牌出来几分
function rooms(t,lit=[1,1,1],lab=[1,1,1]){
 const o=i=>.25+.75*lit[i],G=(i,h)=>`<g opacity="${o(i).toFixed(2)}">${h}</g>`;
 let s=P('M232 56L450 8L668 56Z','#e98b5b')+box(250,56,400,388,'#fff',B,4,5)+box(250,56,400,124,'#fff3d6',B,0,4)+box(250,184,400,126,'#d8eefc',B,0,4)+box(250,314,400,128,'#eef7ff',B,0,4)+box(582,60,64,380,'#e6dccb',B,4,3);
 s+=P('M262 310H276V328H290V346H304V364H318V382H332V400H346V418H360V438','none','#b98552',7)+P('M360 180H346V198H332V216H318V234H304V252H290V270H276V290H262V308','none','#b98552',7);
 s+=G(0,L(12,i=>{const x=405+(i%4)*42,y=342+Math.floor(i/4)*34;return (i%4<3?P(`M${x} ${y}h42`,'none',C,4):'')+(i<8?P(`M${x} ${y}v34`,'none',C,4):'')})+L(12,i=>mol(405+(i%4)*42+Math.sin(t*9+i),342+Math.floor(i/4)*34,13))+T(366,350,'冰',26));
 s+=G(1,P('M384 232Q430 224 480 232T574 232V306H384Z','#8fcbf3','none',0)+L(11,i=>mol(402+(i%6)*31+6*Math.sin(t*2+i*2),252+Math.floor(i/6)*32+4*Math.cos(t*2.4+i),13))+T(400,220,'水',26));
 s+=G(2,L(6,i=>mol(482+78*Math.sin(t*(.9+i*.13)+i*2.1),118+42*Math.cos(t*(1.1+i*.17)+i*1.3),13))+T(330,84,'水蒸气',24));
 return s+L(3,i=>lab[i]>.02?`<g opacity="${lab[i]}">${box(24,[350,220,92][i],204,62,'#fff8e4','#e0a94c',16,4)+T(126,[392,262,134][i],['一楼　固体','二楼　液体','三楼　气体'][i],32,R)}</g>`:'')}
// 走的路：楼梯或电梯，画成大箭头
const road=(a,b,o=1)=>{const c=b>a?R:C,lift=Math.abs(a-b)===2;let p=lift?[[614,412],[614,92]]:Math.min(a,b)?[[262,290],[352,172]]:[[356,420],[268,302]];if(b<a)p=p.slice().reverse();
 const [[x,y],[X,Y]]=p,A=Math.atan2(Y-y,X-x),w=k=>`${(X-22*Math.cos(A+k)).toFixed(1)} ${(Y-22*Math.sin(A+k)).toFixed(1)}`;return P(`M${x} ${y}L${X} ${Y}M${w(.6)}L${X} ${Y}L${w(-.6)}`,'none','#fff',17).replace('/>',` opacity="${o*.9}"/>`)+P(`M${x} ${y}L${X} ${Y}M${w(.6)}L${X} ${Y}L${w(-.6)}`,'none',c,10).replace('/>',` opacity="${o}"/>`)};
// 走一步：n 第几个变化，q 走到第几秒（0～4.2），nk 名字出来几分
function walk(t,n,q,nk,arrow=0){
 const [nm,a,b,key,say]=ST[n],k=S(1.2,3.6,q),lift=Math.abs(a-b)===2,up=b>a,yo=i=>FL[i]-26;let x,y,lit=[0,0,0];lit[a]=1;lit[b]=S(2.6,3.8,q)*.9+.1;
 let s=rooms(t,lit,[0,0,0])+(arrow?road(a,b,arrow):'');
 if(lift){const e=S(.4,1.3,q),k2=S(1.4,3.4,q),o=S(3.5,4.2,q);y=mix(yo(a),yo(b),k2);x=mix(mix(545,614,e),545,o);s+=box(588,y-26,52,52,'#ffe9a8','#b98552',6,4)}
 else{const lo=Math.min(a,b),pt=lo?[[262,yo(1)],[360,yo(2)]]:[[372,yo(0)],[268,yo(1)]],p=up?pt:pt.slice().reverse(),e=S(.3,1.2,q),o=S(3.5,4.2,q);
  x=mix(mix(up===(lo===0)?400:300,p[0][0],e),p[1][0],k);y=mix(p[0][1],p[1][1],k);x=mix(x,p[1][0]+(p[1][0]<300?26:36),o)}
 s+=mol(x,y,21,up?col(.25+.6*k):col(.85-.8*k))+L(3,i=>{const f=(t*.9+i/3)%1,d=up?1-f:f,A=-2.5+i*.9;return q>1&&q<3.9?fire(x+Math.cos(A)*(24+58*d),y+Math.sin(A)*(24+58*d),.9,up?S(0,.3,f):1-S(.6,1,f)):''});
 s+=(nk>.02?`<g opacity="${nk}">${T(122,150,red(nm,key),64)+T(122,200,FROM[a]+' → '+FROM[b],28)}</g>`:T(122,150,'？',64,'#ef9a2e'))+heatSign(t,up,122,262)+T(122,330,up?'上楼　吸热':'下楼　放热',30,up?R:C)+(lift?T(122,378,'坐电梯，不停二楼',24):'');
 return s+g(780,250,1.05,EX[nm](nm==='汽化'||nm==='升华'?t:q))}
const heatSign=(t,up,x,y)=>mol(x,y,20)+L(2,i=>{const f=(t*.6)%1,d=up?1-f:f,s=i?1:-1;return fire(x+s*(34+44*d),y,1.25,up?S(0,.25,f):1-S(.7,1,f))});
// 上楼吸热，下楼放热。u、d 各出来几分；nu、nd 写不写名字
function both(t,u,d,nu=0,nd=0){
 const col3=(x,w,c,up,o,ns)=>`<g opacity="${o}">${P(up?`M${x} 420V110M${x-26} 142L${x} 104L${x+26} 142`:`M${x} 104V412M${x-26} 382L${x} 420L${x+26} 382`,'none',c,16)+L(4,i=>{const f=(t*.5+i/4)%1,k=up?1-f:f,y=140+i*78;return fire(x+(i%2?1:-1)*(26+50*k),y,1.3,up?S(0,.25,f):1-S(.7,1,f))})+T(x,64,w,30,c)+(ns?L(3,i=>box(x-56,150+i*82,112,50,'#fff',c,14,4)+T(x,186+i*82,ns[i],34,c)):'')}</g>`;
 return rooms(t,[1,1,1],[0,0,0])+col3(122,'上楼　吸热',R,true,u,nu)+col3(776,'下楼　放热',C,false,d,nd)}
// 看名字：三张小卡。w 讲到哪张，nk 每张出来几分
const three3=(t,ns,w,nk,says)=>L(3,i=>{const [nm,,,key]=ST[IDX[ns[i]]];return `<g opacity="${nk[i]}">${g(i*300,0,1,box(12,20,276,460,w.includes(i)?'#fff0b8':'#fff',w.includes(i)?'#ef9a2e':'#d9c8b4',18,w.includes(i)?6:3)+T(150,100,red(nm,key||(nm==='熔化'?'':'')),60)+g(150,262,1.15,EX[nm](t))+T(150,442,says[i],30,w.includes(i)?R:B))}</g>`});
// 两部电梯：升华上，凝华下，都不停二楼
function hua(t,nk){const q=t%4.4,k=S(.5,3.4,q),y=i=>mix(FL[i?2:0]-26,FL[i?0:2]-26,k);
 return rooms(t,[1,.15,1],[0,0,0])+box(518,60,64,380,'#e6dccb',B,4,3)+box(392,232,116,54,'#fffdf7',R,14,4)+T(450,270,'不停',34,R)+L(2,i=>{const x=i?614:550,up=!i;return box(x-26,y(i)-26,52,52,'#ffe9a8','#b98552',6,4)+mol(x,y(i),19,col(up?.25+.6*k:.85-.8*k))+P(up?`M${x} 40V6M${x-10} 16L${x} 4L${x+10} 16`:`M${x} 6V40M${x-10} 30L${x} 42L${x+10} 30`,'none',up?R:C,6)})
  +T(122,150,red('升华',nk>.5?'华':''),64)+T(122,200,'固体 → 气体',26)+g(122,310,.8,EX.升华(q))+T(778,150,red('凝华',nk>.5?'华':''),64)+T(778,200,'气体 → 固体',26)+g(778,310,.8,EX.凝华(q))}
// 自己轮着放：知识卡用
const loop=t=>{const n=Math.floor(t/5.2)%6;return walk(t,n,t%5.2,S(2.6,3.2,t%5.2))};
 const wrap=(h,bg='#fff7e8',paper=1)=>`<rect x="-400" y="-200" width="2080" height="1120" fill="${bg}"/><g transform="translate(217 116) scale(.94)" font-family="'Kaiti SC','STKaiti','KaiTi',sans-serif">${paper?'<rect width="900" height="500" rx="20" fill="#fffdf7" stroke="#6b4a35" stroke-width="3"/>':''}${h}</g>`;
 return {card,rooms,walk,both,three3,hua,road,loop,wrap,ST} })();
