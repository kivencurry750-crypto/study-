// 风格样张：两套颜色，同一套有体积的画法（左上受光、暖色细描边、落地阴影）
const TH={
 A:{sky:['#c6e4f1','#e3f1f1','#fbf7e9'],sun:['#fffdf2','#fbeec2'],
  h1:['#e6edcf','#cddcb0'],h2:['#d8e8b6','#b5d192'],h3:['#cbe2a6','#a0c57e'],he:'#a9bd8a',
  cl:['#ffffff','#fdfaf4','#dfe4e2'],ce:'#d3d5cc',bush:['#d4e6b8','#a9c78c','#7fa36b'],be:'#8fae78',
  road:['#fdf4e0','#f0dfbf'],re:'#cdb48c',
  on:['#cbe6f2','#83b9d3','#4f89aa'],one:'#4b7f9d',ont:'#fff',lk:['#fffefa','#f3ecdc','#d8cbb2'],lke:'#cdbb9c',lkt:'#a18b68',
  star:['#fff3c4','#ffd566','#e3a530'],se:'#c98f2a',
  egg:['#fff8dc','#ffe08a','#eab54c'],ee:'#d29c3c',dot:'#fff4cc',nest:['#ecd0a4','#c99b6c','#9b6f45'],ne:'#8f6642',
  water:['#b9dce6','#8fc0d0'],we:'#e6f4f6',wd:['#ecd0a4','#cda072','#a37748'],wt:['#fff3da','#f2d9ae'],
  fl:'#fff',flc:'#ffc83d',go:['#ffe9a8','#ffc94d','#e6a42c'],goe:'#c98f2a',ink:'#2d2f45',ac:'#3f7d9f',bar:['#fffefb','#f6f0e3'],pane:'#d6c7b3',in:'#dcebf0'},
 B:{sky:['#fbe6df','#fdf0e4','#fff8ea'],sun:['#fffdf4','#fde9c4'],
  h1:['#fbe3d8','#f3cdc0'],h2:['#f3ecd0','#e2d6ab'],h3:['#ebe9c4','#cfcf9a'],he:'#c9bf8e',
  cl:['#ffffff','#fffaf4','#f2ddd2'],ce:'#e8cfc2',bush:['#fbe0d6','#f1bfb2','#d9988c'],be:'#d69e90',
  road:['#fffaf0','#f5e4cc'],re:'#d9b99a',
  on:['#5d6490','#3b3f63','#25273d'],one:'#23253a',ont:'#ffdc7a',lk:['#fffaf6','#fbe4db','#eabfb2'],lke:'#dbaa9b',lkt:'#b9796b',
  star:['#fff3c4','#ffd566','#e3a530'],se:'#c98f2a',
  egg:['#fff3ee','#fac8bf','#e3968b'],ee:'#cf8377',dot:'#fff1e6',nest:['#f7e3c4','#dcb88c','#b58b60'],ne:'#a47b54',
  water:['#fadcd3','#f0bfb4'],we:'#fff3ee',wd:['#f7e3c4','#dfbb90','#b88e63'],wt:['#fffaf0','#f8e5c8'],
  fl:'#fff',flc:'#ffc83d',go:['#ffe9a8','#ffc94d','#e6a42c'],goe:'#c98f2a',ink:'#2d2f45',ac:'#b4574a',bar:['#fffefb','#fbf0e4'],pane:'#e3c6b4',in:'#fbe6df'},
 C:{sky:['#b5e6ff','#d6f2ff','#f3fcff'],sun:['#fffef4','#fff0b8'],
  h1:['#e2f9cb','#c6efab'],h2:['#d3f5b4','#b2e78f'],h3:['#c3efa0','#9bdd7b'],he:'#8fd077',
  cl:['#ffffff','#ffffff','#dff1fb'],ce:'#c4e2f2',bush:['#d2f5b6','#a2e08a','#7acb74'],be:'#7cc873',
  road:['#fffaf0','#ffeccb'],re:'#f0cf9c',
  on:['#d5f1ff','#8ad2fa','#58b4ea'],one:'#4aa5dc',ont:'#fff',lk:['#ffffff','#fff6f3','#ffe0dc'],lke:'#f6c3bf',lkt:'#ee9a9c',
  star:['#fff6cc','#ffdc70','#ffc53d'],se:'#efae35',
  egg:['#fffdf0','#fff0b8','#ffdc86'],ee:'#f0c263',dot:'#ffffff',
  eggs:[[['#fffdf0','#fff0b8','#ffdc86'],'#f0c263'],[['#fff7f8','#ffd6de','#ffb3c2'],'#f29aad'],[['#f6fcff','#cdeafc','#a2d6f6'],'#7fc0e8']],
  nest:['#fff0d6','#f8d9ae','#eabf8c'],ne:'#dcae79',nw:'#fffaf0',
  water:['#bdebfb','#8dd7f5'],we:'#f2fcff',wd:['#ffeccd','#f6d2a4','#e6b883'],wt:['#fffaed','#ffeccb'],
  fl:'#fff',flc:'#ffd24d',go:['#fff0b5','#ffd660','#ffc23a'],goe:'#efae35',ink:'#2d2f45',ac:'#1b7fb8',bar:['#ffffff','#fff9f1'],pane:'#ecdccb',in:'#e2f5ff',
  sd:'#5aa9d2',sg:'#55ad58',sw:'#d39a5e',ok:'#2f9e64'},
 D:{sky:['#a6e0fd','#c4ecfe','#def5ff'],sun:['#fff6c9','#ffe37a'],
  h1:['#d0f2a9','#bae98f'],h2:['#bdec92','#a0de74'],h3:['#a9e57f','#86d25e'],he:'#6dba4e',
  cl:['#ffffff','#ffffff','#cfe9f8'],ce:'#9fcfe9',bush:['#a5e57c','#74cd5e','#4fb04d'],be:'#3f9a45',
  road:['#ffe9b8','#ffd98f'],re:'#d99a45',
  on:['#7dd0ff','#3aa6f4','#1c7dd2'],one:'#1363ae',ont:'#fff',lk:['#ffc9b6','#ff9f88','#ef7763'],lke:'#c5564a',lkt:'#ffffff',lkh:'#c5564a',
  star:['#ffe98a','#ffc928','#f09a0c'],se:'#c67608',
  egg:['#ffec94','#ffcb30','#f3a00f'],ee:'#c97a08',dot:'#fff3b8',
  eggs:[[['#fff1a6','#ffd64d','#f5ac22'],'#c97f12','#fff5c4'],[['#ffcbd9','#ff9db8','#ef6f95'],'#c24d74','#ffdce6'],[['#b9e8ff','#74c8fa','#3f9fe6'],'#2675b8','#d6f1ff']],
  nest:['#f5c27a','#d9914a','#b06a2c'],ne:'#8c4f1c',nw:'#ffd99c',
  water:['#83d5f6','#54bcec'],we:'#c9efff',wd:['#fac778','#e9a552','#c67f33'],wt:['#ffe3a6','#ffcd7c'],we2:'#8f5216',
  fl:'#fff',flc:'#ffc21f',go:['#ffe27a','#ffc021','#f09a0c'],goe:'#c67608',ink:'#2d2f45',ac:'#0f6cb5',bar:['#ffffff','#fffaf0'],pane:'#d9b98a',in:'#d3f1ff',
  sd:'#1d5f8f',sg:'#2a6f2c',sw:'#8f5216',ok:'#23894f',ln:4,solid:1}};
const EN='Andika,"Trebuchet MS",sans-serif',CN='"LXGW WenKai Screen","Kaiti SC",STKaiti,serif',UI='"PingFang SC",system-ui,sans-serif';
let uid=0;
function draw(th,kind){const c=TH[th],p='g'+(++uid)+'_',D=[];
 const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const rg=(k,a,x=36,y=26,r=82)=>{D.push(`<radialGradient id="${p+k}" cx="${x}%" cy="${y}%" r="${r}%">${a.map((q,i)=>`<stop offset="${a.length===3?[0,.55,1][i]:i}" stop-color="${q}"/>`).join('')}</radialGradient>`);return `url(#${p+k})`};
 const lg=(k,a,h=0)=>{D.push(`<linearGradient id="${p+k}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}">${a.map((q,i)=>`<stop offset="${i/(a.length-1)}" stop-color="${q}"/>`).join('')}</linearGradient>`);return `url(#${p+k})`};
 const cp=(k,d)=>{D.push(`<clipPath id="${p+k}">${d}</clipPath>`);return `url(#${p+k})`};
 [2,5,10,26].forEach(b=>D.push(`<filter id="${p}b${b}" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1800" height="1400"><feGaussianBlur stdDeviation="${b}"/></filter>`));
 const bl=b=>`filter="url(#${p}b${b})"`;
 const sh=(x,y,rx,ry,o=.2,f=c.sg||'#5b4630')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" opacity="${c.solid?Math.min(.62,o*1.9):o}" ${bl(c.solid?2:5)}/>`;
 const gl=(x,y,rx,ry,a=-28,o=.9)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="#fff" opacity="${o}" ${bl(2)}/>`;
 const G={sky:lg('sky',c.sky),h1:lg('h1',c.h1),h2:lg('h2',c.h2),h3:lg('h3',c.h3),lk:rg('lk',c.lk),on:rg('on',c.on),star:rg('st',c.star),egg:rg('eg',c.egg,34,22,86),nest:rg('ns',c.nest,34,0,100),go:rg('go',c.go,40,10,100),bar:lg('br',c.bar),wd:lg('wd',[c.wd[0],c.wd[1],c.wd[2]],1),wt:rg('wt',c.wt,40,30,70),wa:lg('wa',c.water)};
 // 一团团的云和灌木：先描边，再填明暗
 const puff=(k,x,y,s,cs,col,edge,o=1)=>{const g=`${p}pf${k}`;D.push(`<radialGradient id="${g}" gradientUnits="userSpaceOnUse" cx="-30" cy="-50" r="135">${col.map((q,i)=>`<stop offset="${[0,.5,1][i]}" stop-color="${q}"/>`).join('')}</radialGradient>`);
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${cs.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]+2.4}" fill="${edge}"/>`).join('')}${cs.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="url(#${g})"/>`).join('')}${cs.map(q=>`<ellipse cx="${q[0]-q[2]*.35}" cy="${q[1]-q[2]*.5}" rx="${q[2]*.36}" ry="${q[2]*.2}" transform="rotate(-28 ${q[0]-q[2]*.35} ${q[1]-q[2]*.5})" fill="#fff" opacity="${c.solid?.4:.55}" ${bl(c.solid?2:5)}/>`).join('')}</g>`};
 const CL=[[-72,4,28],[70,6,26],[-30,-16,40],[28,-8,34],[0,10,30]],BU=[[-58,-24,36],[58,-22,34],[0,-48,48],[-22,-14,36],[26,-12,34]];
 const cloud=(k,x,y,s)=>puff(k,x,y,s,CL,c.cl,c.ce);
 const bush=(k,x,y,s)=>sh(x,y+18*s,92*s,12*s)+puff(k,x,y,s,BU,c.bush,c.be);
 // 山坡：上沿一道柔光，下面慢慢变深，细暖边
 let hn=0;const hill=(d,f)=>{const k='hc'+(++hn),q=cp(k,`<path d="${d}V740H0Z"/>`);return `<path d="${d}" fill="none" stroke="${c.sg||'#5b4630'}" stroke-width="${c.solid?10:16}" opacity="${c.solid?.22:.12}" ${bl(c.solid?5:10)}/><path d="${d}V740H0Z" fill="${f}"/><g clip-path="${q}"><path d="${d}" fill="none" stroke="#fff" stroke-width="${c.solid?14:44}" opacity="${c.solid?.38:.5}" ${bl(c.solid?2:10)}/></g><path d="${d}" fill="none" stroke="${c.he}" stroke-width="${c.solid?3:2.5}" opacity=".9"/>`};
 const sky=`<rect width="1200" height="718" fill="${G.sky}"/>`;
 const sun=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*1.9}" fill="${c.sun[1]}" opacity="${c.solid?.25:.55}" ${bl(26)}/><circle cx="${x}" cy="${y}" r="${r}" fill="${rg('sn',['#fffef8',c.sun[1],c.sg?'#ffdf7e':'#f5d48c'])}" stroke="${c.sg?'#ffd978':'#ecc986'}" stroke-width="2.500"/>${gl(x-r*.35,y-r*.45,r*.3,r*.16)}`;
 const daisy=(x,y,s)=>`${sh(x,y+16*s,15*s,4*s,.18)}<g transform="translate(${x} ${y}) scale(${s})">${N(6,i=>`<ellipse cy="-12" rx="7.500" ry="10.500" fill="${c.fl}" stroke="#dcc9b4" stroke-width="1.500" transform="rotate(${i*60})"/>`)}<circle r="7.500" fill="${G.star}" stroke="${c.se}" stroke-width="1.500"/></g>`;
 const pill=(x,y,w,h,t,o={})=>`<g><rect x="${x}" y="${y+5}" width="${w}" height="${h}" rx="${h/2}" fill="${c.sd||'#5b4630'}" opacity=".2" ${bl(5)}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${o.f||G.bar}" stroke="${o.e||c.pane}" stroke-width="2.500"/><rect x="${x+h*.34}" y="${y+5}" width="${w-h*.68}" height="${h*.2}" rx="${h*.1}" fill="#fff" opacity="${o.g??.8}" ${bl(2)}/><text x="${x+w/2}" y="${y+h/2}" dominant-baseline="central" text-anchor="middle" font-family='${o.ff||UI}' font-size="${o.s||20}" font-weight="700" fill="${o.c||c.ink}" xml:space="preserve">${t}</text></g>`;
 const arrow=(x,l)=>`<g>${sh(x+24,412,24,9,.2,c.sd)}<rect x="${x}" y="306" width="48" height="96" rx="20" fill="${G.bar}" stroke="${c.pane}" stroke-width="2.500"/><path d="${l?`M${x+30} 336L${x+18} 354L${x+30} 372`:`M${x+18} 336L${x+30} 354L${x+18} 372`}" fill="none" stroke="${c.ac}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 const who=(html,x,y,w)=>`<foreignObject x="${x}" y="${y}" width="${w}" height="${w*1.22}" style="overflow:visible"><div xmlns="http://www.w3.org/1999/xhtml" class="ch" style="width:${w}px">${html}</div></foreignObject>`;
 let b='';
 if(kind==='home'){
  const n=8,X=i=>98+i*143.500,Y=i=>i%2?330:266,P=Array.from({length:n},(_,i)=>[X(i),Y(i)]);
  const d=P.map(([x,y],i)=>i?`C${(P[i-1][0]+x)/2} ${P[i-1][1]} ${(P[i-1][0]+x)/2} ${y} ${x} ${y}`:`M${x} ${y}`).join('');
  const T=[['New words','单词跟读'],['New words','听音选词'],["Let's talk",'跟读'],['Do a survey','跟读'],["Let's learn",'单词跟读'],["Let's learn",'跟读'],['Listen and chant','跟读'],['今天的终点','']],Q=[10,10,12,3,6,2,6];
  b+=sky+sun(1095,150,46)+cloud(1,430,140,.95)+cloud(2,860,112,.7)+hill('M0 372Q200 270 420 340T820 326T1200 350',G.h1)+bush(3,40,420,.8)+hill('M0 470Q280 392 600 446T1200 432',G.h2)+bush(4,1150,492,.9)+hill('M0 566Q340 516 720 552T1200 540',G.h3)+daisy(210,590,1)+daisy(760,596,.9)+daisy(990,582,1);
  b+=`<path d="${d}" transform="translate(0 12)" fill="none" stroke="${c.sd||'#5b4630'}" stroke-width="46" opacity=".22" ${bl(5)}/><path d="${d}" fill="none" stroke="${c.re}" stroke-width="45" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.road[1]}" stroke-width="40" stroke-linecap="round"/><path d="${d}" transform="translate(0 -5)" fill="none" stroke="${c.road[0]}" stroke-width="24" ${bl(5)}/>`;
  P.forEach(([x,y],i)=>{const f=i===7?G.star:i?G.lk:G.on,e=i===7?c.se:i?c.lke:c.one;
   b+=sh(x,y+52,50,13,.3)+`<circle cx="${x}" cy="${y+8}" r="48" fill="${e}"/><circle cx="${x}" cy="${y}" r="48" fill="${f}" stroke="${e}" stroke-width="${c.solid?3.5:2.5}"/>${gl(x-19,y-24,15,8)}`;
   b+=i===7?`<path transform="translate(${x} ${y+2}) scale(1.250)" d="M0-21L6.300-7 21-5.300 10 5 13 20 0 12.500-13 20-10 5-21-5.300-6.300-7Z" fill="#fffaf0" stroke="${c.se}" stroke-width="2" stroke-linejoin="round"/>`:i?`<path d="M${x-10} ${y-1}V${y-9}a10 10 0 0 1 20 0V${y-1}" fill="none" stroke="${c.lkt}" stroke-width="5"/><rect x="${x-16}" y="${y-2}" width="32" height="24" rx="7" fill="${c.lkt}"/><circle cx="${x}" cy="${y+10}" r="3.500" fill="${c.lkh||'#fffaf0'}"/>`:`<text x="${x}" y="${y+17}" text-anchor="middle" font-family='${EN}' font-size="40" font-weight="700" fill="${c.ont}">Aa</text>`;
   if(i<7)b+=`<circle cx="${x+38}" cy="${y-36}" r="15" fill="${G.bar}" stroke="${c.pane}" stroke-width="2.500"/><text x="${x+38}" y="${y-35}" dominant-baseline="central" text-anchor="middle" font-family='${UI}' font-size="17" font-weight="700" fill="${c.ink}">${i+1}</text>`;
   const [t,u]=T[i],lw=i===6?182:i===7?132:150,lx=Math.min(Math.max(x-lw/2,14),1186-lw);
   b+=u?`<rect x="${lx}" y="${y+72}" width="${lw}" height="62" rx="20" fill="${c.sd||'#5b4630'}" opacity=".16" ${bl(5)}/><rect x="${lx}" y="${y+68}" width="${lw}" height="62" rx="20" fill="${G.bar}" stroke="${c.pane}" stroke-width="2"/><text x="${lx+lw/2}" y="${y+92}" text-anchor="middle" font-family='${EN}' font-size="20" font-weight="700" fill="${c.ink}">${t}</text><text x="${lx+lw/2}" y="${y+118}" text-anchor="middle" font-family='${CN}' font-size="18" font-weight="700" fill="${c.ac}">${u} ${Q[i]} 道</text>`:pill(lx,y+68,lw,42,t,{ff:CN,s:19});});
  b+=who(heroHTML('h'+uid,'smile'),P[0][0]-60,P[0][1]-146,120);
  b+=pill(16,14,48,48,'‹',{s:34,c:c.ac})+pill(76,14,300,48,'Unit 1　Meeting new people',{ff:EN,s:20})+pill(846,14,92,48,'第 1 天',{ff:CN})+pill(950,14,112,48,'家长预览',{ff:CN,c:c.ac})+pill(1074,14,112,48,'全部课程',{ff:CN,c:c.ac});
  b+=`<path d="M0 718V652Q0 628 26 628H1174Q1200 628 1200 652V718Z" fill="${c.sd||'#5b4630'}" opacity=".22" transform="translate(0 -5)" ${bl(5)}/><path d="M-3 721V654Q-3 628 24 628H1176Q1203 628 1203 654V721Z" fill="${G.bar}" stroke="${c.pane}" stroke-width="2.500"/><path d="M26 636H1174" stroke="#fff" stroke-width="6" stroke-linecap="round" ${bl(2)}/><text x="24" y="664" font-family='${CN}' font-size="20" font-weight="700" fill="${c.ink}">今天的任务　0/7 关</text><text x="24" y="694" font-family='${CN}' font-size="18" fill="#6f6254">大约 12 分钟</text>`+pill(992,640,190,62,'开始：第 1 关',{f:G.go,e:c.goe,ff:CN,s:23,g:.6});
 }
 if(kind==='egg'){
  b+=sky+(c.solid?'':`<circle cx="600" cy="300" r="300" fill="#fffdf4" opacity=".6" ${bl(26)}/>`)+cloud(1,160,120,.7)+cloud(2,1050,130,.75)+hill('M0 430Q260 372 600 412T1200 398',G.h1)+bush(3,60,446,.95)+bush(4,1140,444,1)+hill('M0 500Q320 456 700 490T1200 478',G.h3)+daisy(120,650,1.100)+daisy(1080,650,1.100);
  const EG='M120 26C178 26 222 124 222 194C222 260 178 304 120 304C62 304 18 260 18 194C18 124 62 26 120 26Z',ZT='0 0H240V160L214 138L190 164L164 138L138 166L112 138L86 164L60 138L36 162L0 140Z';
  const ec=cp('ec',`<path d="${EG}"/>`),et=cp('et',`<path d="M-9-9H249V160L214 138L190 164L164 138L138 166L112 138L86 164L60 138L36 162L-9 140Z"/>`),eb=cp('eb','<path d="M0 140L36 162L60 138L86 164L112 138L138 166L164 138L190 164L214 138L240 160V340H0Z"/>');
  const mk=(E,ee,k,dt=c.dot)=>`<path d="${EG}" fill="${rg('eg'+k,E,34,22,86)}" stroke="${ee}" stroke-width="${c.ln||3}"/><g clip-path="${ec}"><g fill="${dt}" opacity="${c.solid?.9:.75}">${[[70,92,20],[158,78,16],[206,138,20],[116,128,12],[40,262,20],[122,288,18],[200,258,20]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`).join('')}</g><path d="M18 210Q60 320 222 220V320H10Z" fill="${E[2]}" opacity=".35" ${bl(10)}/></g>${gl(78,84,24,11,-52)}`;
  const zig='M18 151L36 162L60 138L86 164L112 138L138 166L164 138L190 164L214 138L221 143';
  const bun=`<g stroke="#dcc3b6" stroke-width="2.500">${[[92,-10],[148,10]].map(([x,a])=>`<g transform="rotate(${a} ${x} 70)"><ellipse cx="${x}" cy="52" rx="17" ry="50" fill="${rg('ea'+x,['#ffffff','#fdf4ee','#ecd6ca'])}"/><ellipse cx="${x}" cy="58" rx="8.500" ry="34" fill="#ffc0c8" stroke="none"/></g>`).join('')}<path d="M120 84C164 84 184 112 184 142C184 172 160 190 120 190C80 190 56 172 56 142C56 112 76 84 120 84Z" fill="${rg('bh',['#ffffff','#fcf5ee','#e6d3c5'])}"/></g>${gl(88,106,14,7)}<circle cx="99" cy="134" r="7.500" fill="#2b2622"/><circle cx="141" cy="134" r="7.500" fill="#2b2622"/><circle cx="101.600" cy="131" r="2.500" fill="#fff"/><circle cx="143.600" cy="131" r="2.500" fill="#fff"/><ellipse cx="80" cy="149" rx="11" ry="6.500" fill="#ffa9b3" opacity=".85"/><ellipse cx="160" cy="149" rx="11" ry="6.500" fill="#ffa9b3" opacity=".85"/><path d="M116 142H124L120 147Z" fill="#e58a94" stroke="#e58a94" stroke-width="3" stroke-linejoin="round"/>`;
  [['teacher',1],['the USA',0],['today',0]].forEach(([w,won],i)=>{const x=150+i*330,[E,ee,dt]=c.eggs?.[i]||[c.egg,c.ee],skin=mk(E,ee,i,dt);
   b+=`<g transform="translate(${x} 128)">${sh(120,334,136,16,.3)}<path d="M2 284Q120 254 238 284Q230 330 120 330T2 284Z" fill="${c.nest[2]}"/>${won?`<g transform="translate(0 -22)">${bun}</g>`:''}<g ${won?`clip-path="${eb}"`:''}>${skin}</g>${won?`<path d="${zig}" fill="none" stroke="${ee}" stroke-width="${c.ln||3}" stroke-linejoin="round"/><g transform="translate(-112 -22) rotate(-46 120 90)"><g clip-path="${et}">${skin}</g><path d="${zig}" fill="none" stroke="${ee}" stroke-width="${c.ln||3}" stroke-linejoin="round"/></g>`:''}<path d="M-2 282Q30 312 120 312T242 282Q242 338 120 338T-2 282Z" fill="${G.nest}" stroke="${c.ne}" stroke-width="${c.ln||2.5}"/><g fill="none" stroke="${c.nw||c.nest[0]}" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M20 306Q70 328 150 323M112 315Q180 315 222 298"/></g>${gl(52,309,20,5,14,.6)}<text x="120" y="222" text-anchor="middle" font-family='${EN}' font-size="${w.length>6?47:52}" font-weight="700" fill="#33251c">${w}</text></g>`;});
  b+=`<g><rect x="396" y="607" width="408" height="58" rx="29" fill="${c.sd||'#5b4630'}" opacity=".2" ${bl(5)}/><rect x="396" y="602" width="408" height="58" rx="29" fill="${G.bar}" stroke="${c.pane}" stroke-width="2.500"/><rect x="410" y="613" width="112" height="36" rx="18" fill="${c.ok||'#4d9468'}"/><text x="466" y="638" text-anchor="middle" font-family='${UI}' font-size="21" font-weight="700" fill="#fff">答对了！</text><text x="538" y="641" font-family='${EN}' font-size="30" font-weight="700" fill="${c.ac}">teacher</text><text x="656" y="639" font-family='${UI}' font-size="22" fill="${c.ink}">教师，老师</text></g>`;
  b+=pill(106,14,42,42,'×',{s:28})+pill(158,14,190,42,'听音选词　2 / 10',{s:18})+pill(1000,14,92,42,'★ 6',{s:20,c:'#a8761a'})+arrow(28,1)+arrow(1124,0);
 }
 if(kind==='jump'){
  b+=sky+cloud(1,150,300,.8)+cloud(2,1060,310,.75)+hill('M0 400Q300 366 620 394T1200 384',G.h3)+bush(3,30,400,.8)+bush(4,700,404,.6)+bush(5,1170,398,.85)+`<rect y="432" width="1200" height="290" fill="${G.wa}"/><path d="M0 432H1200" stroke="${c.we}" stroke-width="${c.solid?6:12}"/><path d="M0 440H1200" stroke="${c.sd||'#5b4630'}" stroke-width="10" opacity=".12" ${bl(5)}/><g stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6" ${bl(2)}><path d="M90 500H176M520 482H586M860 512H950M1080 474H1136M420 560H470"/></g>`;
  [-30,300,600,900,1200].forEach(x=>{b+=`<g transform="translate(${x-120} 530)">${c.solid?`<ellipse cx="120" cy="170" rx="136" ry="22" fill="#0f6aa3" opacity=".5" ${bl(2)}/><ellipse cx="120" cy="164" rx="128" ry="20" fill="none" stroke="#e6f8ff" stroke-width="4"/>`:`<ellipse cx="120" cy="166" rx="132" ry="24" fill="${c.we}" opacity=".9" ${bl(5)}/>`}<path d="M20 40Q22 104 8 150Q40 176 120 176T232 150Q218 104 220 40Z" fill="${G.wd}" stroke="${c.we2||c.wd[2]}" stroke-width="${c.ln||2.5}"/><path d="M20 40Q120 96 220 40V74Q120 116 21 74Z" fill="${c.sw||'#5b3a1c'}" opacity="${c.sw?.4:.22}" ${bl(5)}/><g fill="none" stroke="${c.we2||c.wd[2]}" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M60 100V138M108 112V154M174 100V134"/></g><path d="M42 84Q42 120 34 146" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".4" ${bl(2)}/><ellipse cx="120" cy="40" rx="101" ry="31" fill="${G.wt}" stroke="${c.we2||c.wd[1]}" stroke-width="${c.solid?4:5}"/><g fill="none" stroke="${c.wd[1]}" stroke-width="3" opacity=".6"><ellipse cx="118" cy="40" rx="66" ry="19"/><ellipse cx="117" cy="40" rx="33" ry="9"/></g>${gl(78,24,26,6,-8,.8)}</g>`;});
  b+=sh(300,568,74,13,.35,c.sw)+who(jiaoHTML('s'+uid),200,344,200);
  b+=`<rect x="116" y="88" width="968" height="206" rx="38" fill="${c.sd||'#5b4630'}" opacity=".25" ${bl(10)}/><rect x="116" y="80" width="968" height="206" rx="38" fill="${th==='B'?c.lk[1]:c.road[1]}" stroke="${c.re}" stroke-width="2.500"/><rect x="130" y="93" width="940" height="180" rx="27" fill="#fffefb" stroke="${c.pane}" stroke-width="1.500"/><path d="M146 87H1050" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85" ${bl(2)}/><text text-anchor="middle" font-family='${EN}' font-size="54" font-weight="700" fill="${c.ink}"><tspan x="600" y="156">My name's Amy Green.</tspan><tspan x="600" y="214">I'm new here.</tspan></text><text x="600" y="257" text-anchor="middle" font-family='${UI}' font-size="27" fill="#5b5148">我叫埃米·格林。我是新来的。</text>`;
  b+=pill(106,14,42,42,'×',{s:28})+pill(158,14,250,42,'跟读：饺子跳木桩　2 / 6',{s:18})+pill(1000,14,92,42,'★ 6',{s:20,c:'#a8761a'})+arrow(28,1)+arrow(1124,0)+pill(740,316,220,52,'轮到你读了',{s:23,c:c.ac});
 }
 return `<svg viewBox="0 0 1200 718" xmlns="http://www.w3.org/2000/svg"><defs>${D.join('')}</defs>${b}</svg>`.replace(/(\.\d)00\b/g,'$1').replace(/(\.\d\d)0\b/g,'$1');}
