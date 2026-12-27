const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],wait=ms=>new Promise(r=>setTimeout(r,ms)),st=$('#st');
const fit=()=>document.documentElement.style.setProperty('--k',Math.min(innerWidth/1280,innerHeight/720));fit();addEventListener('resize',fit);
// 声音：一次只响一个
let AC,node,seq=0;const BUF={};const ctx=()=>{AC||=new(window.AudioContext||webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC;};
const hush=()=>{seq++;try{node?.stop();}catch(e){}node=null;};
async function play(k){hush();const t=seq;window.__log?.push(k);const b=BUF[k]||=await ctx().decodeAudioData(Uint8Array.from(atob(SND[k]),c=>c.charCodeAt(0)).buffer);if(t!==seq)return false;let pk=0,s=0,m=0;for(const x of b.getChannelData(0)){const a=Math.abs(x);pk=Math.max(pk,a);if(a>.02){s+=x*x;m++;}}
 const n=node=ctx().createBufferSource(),g=ctx().createGain();n.buffer=b;g.gain.value=Math.min(.16/Math.sqrt(s/m||1),.95/pk);n.connect(g).connect(AC.destination);n.start();await Promise.race([new Promise(r=>n.onended=r),wait(b.duration*1000+500)]);return t===seq;}
// 单词：编号、写法、中文、录音、按读音切开
const W=Object.fromEntries([['cn','China','中国','w_China','Chi|na'],['uk','the UK','英国','w_UK','the |U|K'],['ca','Canada','加拿大','w_Canada','Ca|na|da'],['usa','the USA','美国','w_USA','the |U|S|A'],
 ['where','where','在哪里','w_where','where'],['from','from','来自','w_from','from'],['about','about','关于','w_about','a|bout'],['today','today','今天','w_today','to|day'],['teacher','teacher','老师','w_teacher','teach|er'],['student','student','学生','w_student','stu|dent']].map(x=>[x[0],x]));
// 两组：先四个国家，再六个。每组走三遍：认一认跟读、听音选（单词写着）、听音选（单词收起来）
const GR=[{ids:['cn','uk','ca','usa'],x:[205,495,785,1075],y:412,ask:[['uk','usa','cn','ca'],['ca','cn','usa','uk']]},{ids:['where','from','about','today','teacher','student'],x:[190,370,550,730,910,1090],y:402,ask:[['teacher','where','today','student','about','from'],['from','student','where','about','today','teacher']]}];
const STEP=[];GR.forEach((G,g)=>[G.ids,...G.ask].forEach((a,b)=>a.forEach((k,i)=>STEP.push({g,b,k,i,n:(g?5:1)+i}))));
const NW=10;
// 课文：第 1 天要读的 23 句，顺序和现在的打卡一样
const TK=[['z',"Hi! I'm Zhang Peng. What's your name?",'嗨！我是张鹏。你叫什么名字？','t1'],['a',"My name's Amy Green. I'm new here.",'我叫埃米·格林。我是新来的。','t2'],['z','Me too!','我也是！','t3'],['z','Where are you from?','你来自哪里？','t4'],['a',"I'm from the UK. What about you?",'我来自英国。你呢？','t5'],['z',"I'm from Shandong, China.",'我来自中国山东。','t6']];
const T=[["Let's talk",'第 1 遍','yard','kids',TK],["Let's talk",'第 2 遍','room','kids',TK],['Do a survey','','yard','ask',[['t',"What's your name?",'你叫什么名字？','v1'],['t','Where are you from?','你来自哪里？','v2'],['t','How old are you?','你几岁了？','v3']]],["Let's learn",'','room','miss',[['m','We have two new friends today.','今天我们有两位新朋友。','s1'],['a',"Hi! I'm Amy. I'm from the UK.",'嗨！我是埃米。我来自英国。','s2']]],
 ['Listen and chant','','yard','sing',[['t','Say "Hello!" and be nice.','说声“你好”，友好一点。','c1'],['t','A new friend is here.','来了一位新朋友。','c2'],['t','Give it a try!','试一试吧！','c3'],['t','Wave your hand and be nice.','挥挥手，友好一点。','c4'],['t','A new friend is here.','来了一位新朋友。','c2'],['t',"Don't be shy!",'别害羞！','c5']]]].flatMap(([b,x,bg,set,L])=>L.map((q,i)=>({b,x,bg,set,i,c:L.length,q})));
const STOP=[['school','School','学校'],['uk','the UK','英国'],['ca','Canada','加拿大'],['usa','the USA','美国'],['home','Neighbours','邻居'],['cls','Classroom','教室'],['party','Party','聚会']];
const GL={today:'今天',i:'我',see:'看见',a:'一个',red:'红色的',bag:'包',it:'它',is:'是；在',at:'在',my:'我的',school:'学校',your:'你的',ask:'问',amy:'埃米（名字）',no:'不；不是',from:'来自，从……来',the:'这个；那个',uk:'英国',where:'在哪里'};
const BOOK=[['Today I see a red bag.'],['Where is it from?']];
let cur=0,run=0,stamped=false,hold=false;
const who=(f='smile')=>heroHTML('s'+Math.random().toString(36).slice(2,7),f),big=(c)=>`<path d="M-1200-900H2500V1700H-1200Z" fill="${c}"/>`;
const svg=b=>`<svg class="sc" viewBox="0 0 1280 720" aria-hidden="true">${b}</svg>`,{o,f,l,c,at,cloud,M}=A;
const btn=(id,ic,lab)=>`<button type="button" class="rb" id="${id}" aria-label="${lab}">${A.I[ic]}</button>`;
const nav=(p=1,n=1)=>btn('bk','hm','回到首页')+(p?btn('pv','bk','上一页'):'')+(n?btn('nx','nx','下一页'):'');
const later=(ms,fn)=>{const r=run;setTimeout(()=>{if(r===run)fn();},ms);};
function show(i,arg){hush();run++;if(MIC)MIC.stop();cur=i;[home,words,talk,book,pass][i](arg);const b=$('#bk'),p=$('#pv'),n=$('#nx');if(b)b.onclick=()=>i?show(0):location.href='/#en1-map';if(p&&!p.onclick)p.onclick=()=>show(i-1,i===3?T.length-1:undefined);if(n&&!n.onclick)n.onclick=()=>show(i+1);}
// 1 首页：站在地球上，一站一站走
function home(){const R=640,CY=1100;let at0=stamped?1:0;const D=23;
 const stops=STOP.map((s,i)=>`<g class="s" data-i="${i}" transform="rotate(${i*D} 640 ${CY})"><g class="g" transform="translate(640 ${CY-R+4})"><g transform="scale(${i&&i<4?.86:i?.95:1.12})">${M[s[0]]()}</g></g>${stamped&&!i?`<g transform="translate(730 ${CY-R-150})"><circle r="27" fill="#4aa35a" stroke="#fffdf6" stroke-width="5"/>${l('M-12 1L-3 10L13-9',7,'#fff')}</g>`:''}</g>`).join('');
 st.innerHTML=svg(big('#dff1fb')+cloud(250,250,.8)+cloud(1080,150,.9)+cloud(930,250,.5)+`<circle cx="640" cy="${CY}" r="${R}" fill="#8ccbe8" stroke="${K}" stroke-width="5"/>`+`<g id="gl">${[0,46,92,138,-46].map(a=>`<g transform="rotate(${a} 640 ${CY})"><path d="M470 482Q560 464 640 463Q740 464 822 487Q850 540 780 560Q700 540 640 580Q560 640 500 570Q440 540 470 482Z" fill="#a9d98b" stroke="#7fb866" stroke-width="4"/></g>`).join('')}${stops}</g><path d="M120 330Q300 90 520 200" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`)
 +`<div class="pl" style="left:392px;top:112px;cursor:default"><div>${A.planeB}<div class="who">${who('happy')}</div>${A.planeF}</div></div>
 <div class="pill" style="left:640px;top:26px;--c:#a34b1e">环球旅行　<b>Meeting new people</b></div>${btn('bk','bk','返回')}<div class="pill" id="nm" style="left:640px;top:466px"></div>
 <div class="tk">${[['w','单词','10 个',1],['t','课文','23 句',2],['b','绘本','8 页',3]].map(([k,n,m,j])=>`<button type="button" data-j="${j}">${A.step[k]}<span>${n}<small>${m}</small></span></button>`).join('<i></i>')}</div><button type="button" class="go" style="left:640px;top:632px;transform:translateX(-50%)">出发</button>`;
 const turn=i=>{at0=i;$('#gl').style.transform=`rotate(${-i*D}deg)`;$$('#gl .s').forEach(e=>e.classList.toggle('on',+e.dataset.i===i||stamped&&e.dataset.i==='0'));$('#nm').innerHTML=`<b>${STOP[i][1]}</b>　${STOP[i][2]}`;const now=stamped?1:0,open=!i;$('.go').textContent=i<now?'再走一遍':i===now&&open?'出发':i===now?'明天出发':'还没到这一站';$('.go').style.background=open?'':'#c9b796';$('.go').style.textShadow=open?'':'none';$('.tk').style.visibility=open?'':'hidden';};
 turn(at0);$$('#gl .s').forEach(e=>e.onclick=()=>turn(+e.dataset.i));$('.go').onclick=()=>{if(!at0){ctx();show(1);}};$$('.tk button').forEach(b=>b.onclick=()=>{ctx();show(+b.dataset.j);});}
const tip=t=>{$('.tst')?.remove();const d=document.createElement('div');d.className='tst';d.textContent=t;d.style.cssText='background:#fffdf6;border:3px solid #cbb48f;border-radius:20px;padding:6px 22px;z-index:30;top:112px;font-size:26px';st.append(d);setTimeout(()=>d.remove(),2600);};
// 2 单词：第 p0 步，共 30 步
function words(p0=0){const g0=STEP[p0].g,G=GR[g0],ORD=G.ids,PX=G.x,PY=G.y,fly=!g0,HX=fly?515:565,HY=fly?538:552;let p=-1,busy=false,miss=0,own=0,g=null;
 const land0=`<ellipse cy="26" rx="138" ry="32" fill="#5fb0d6" opacity=".55"/><path d="M-130 12Q-120-14-60-12H60Q120-14 130 12Q110 40 0 40T-130 12Z" fill="#f7dfa6" stroke="${K}" stroke-width="4"/><path d="M-108 4Q-90-12-50-12H50Q92-12 108 4Q60 20 0 18T-108 4Z" fill="#a9d98b"/>`;
 const isl=(k,i)=>`<g class="isl" data-k="${k}"><g transform="translate(${PX[i]} ${PY})">${fly?`<ellipse class="hl" cy="14" rx="160" ry="46" fill="#ffe08a"/>${land0}`:`<rect class="hl" x="-91" y="-166" width="182" height="164" rx="20" fill="#ffc83d"/><ellipse cy="5" rx="74" ry="9" fill="${K}" opacity=".16"/>`}<g transform="translate(0 4)">${M[k]()}</g><rect x="${fly?-130:-92}" y="-240" width="${fly?260:184}" height="280" fill="transparent"/></g></g>`;
 const spell=w=>{let n=0;return w[4].split('|').map(x=>x==='the '?x:`<em class="y${n++%2}">${x}</em>`).join('');};
 const bgd=fly?big('#e6f5fc')+cloud(150,120,.6)+cloud(1130,110,.7)+`<path d="M-1200 300H2500V1700H-1200Z" fill="#a5d8ee"/>`+l('M70 610q20-10 40 0M1140 620q20-10 40 0M330 660q20-10 40 0M1000 680q20-10 40 0',5,'#dff3fb'):big('#e6f5fc')+cloud(190,120,.6)+cloud(1090,130,.7)+f('M-1200 372H2500V1700H-1200Z','#cfe8b0')+f('M-1200 540H2500V1700H-1200Z','#f7e3bb');
 st.innerHTML=svg(bgd+ORD.map(isl).join(''))+nav()+`<div class="pill" style="left:640px;top:14px"></div><div class="cnt"></div>${ORD.map((k,i)=>`<div class="wl${fly?'':' sml'}" data-k="${k}" style="left:${PX[i]}px;top:${PY+(fly?42:14)}px"><b>${spell(W[k])}</b><span>${W[k][2]}</span></div>`).join('')}
 <button type="button" class="spk" id="sk" aria-label="再听一遍">${A.I.spk}</button><button type="button" class="mic" style="top:590px" aria-label="跟读">${A.I.mic}</button><div class="wav" style="top:616px">${WAV}</div>${fly?`<div class="pl mv" id="pl"><div>${A.planeB}<div class="who">${who()}</div>${A.planeF}</div></div>`:`<div class="pl mv hero" id="pl"><div><div class="who">${who()}</div></div></div>`}`;
 const pl=$('#pl'),sk=$('#sk'),mic=$('.mic'),lab=k=>$(`.wl[data-k=${k}]`),put=(x,y,sm)=>{pl.classList.add('mv');pl.classList.toggle('sm',!!sm);pl.style.left=x+'px';pl.style.top=y+'px';},hov=k=>{const x=PX[ORD.indexOf(k)];fly?put(x-125,40,1):put(x-75,PY-292,1);};
 let sy=0;const quiet=()=>{sy++;hush();};
 // 听音选词没选之前读两遍；quiet() 一叫就停，后面不再读
 const say=async()=>{const t=own,y=++sy,live=()=>t===own&&y===sy&&pl.isConnected;mic.classList.remove('pls');const ok=await play(W[STEP[p].k][3]);if(!ok||!live())return;if(!STEP[p].b)return mic.classList.add('pls');await wait(1100);if(live()&&!busy&&!g)play(W[STEP[p].k][3]);};
 const at2=(ms,fn)=>{const t=own;later(ms,()=>t===own&&!busy&&!g&&fn());};
 // 走到第 q 步；换组就重画
 const set=q=>{if(q<0)return show(0);if(!STEP[q])return show(2);if(STEP[q].g!==g0)return show(1,q);own++;hush();const{b,k,i,n}=STEP[q];p=q;busy=false;miss=0;$('.str')?.remove();
  $('.pill').textContent=['先认一认，跟着读',fly?'听一听，把飞机开过去':'听一听，把汤圆送过去','单词收起来了，再听一听'][b];$('.cnt').innerHTML=`${['单词跟读','听音选词 第 1 遍','听音选词 第 2 遍'][b]}<b>${n}<i>/${NW}</i></b>`;
  $$('.isl').forEach(e=>e.classList.remove('ov','bad'));ORD.forEach((x,m)=>{const e=lab(x);e.classList.toggle('now',!b&&m===i);e.classList.toggle('off',!b&&m>i);e.classList.toggle('hid',b===2);});
  mic.style.display=b?'none':'';mic.classList.remove('rec','pls');$('.wav').classList.remove('on');sk.classList.toggle('pls',b>0);sk.style.cssText=b?'left:792px;top:586px;width:104px;height:104px;background:#ffd36b':'left:470px;top:604px';pl.style.cursor=b?'':'default';
  if(b)put(HX,HY);else{hov(k);$(`.isl[data-k=${k}]`).classList.add('ov');}at2(900,say);};
 sk.onclick=()=>{if(!busy)say();};
 mic.onclick=async()=>{if(busy||STEP[p].b)return;busy=true;hush();const t=own,live=()=>t===own&&mic.isConnected;mic.classList.remove('pls');mic.classList.add('rec');$('.wav').classList.add('on');await wait(1500);if(!live())return;mic.classList.remove('rec');$('.wav').classList.remove('on');stars(730,614);await play('_right');if(!live())return;await wait(300);if(live())set(p+1);};
 const land=async k=>{if(busy||!STEP[p].b)return;busy=true;quiet();const t=own,E=$(`.isl[data-k=${k}]`),K0=STEP[p].k,live=()=>t===own&&pl.isConnected;$$('.isl').forEach(e=>e.classList.remove('ov'));
  if(k!==K0){E.classList.add('bad');put(HX,HY);await play('_wrong');if(!live())return;await play('_oou');if(!live())return;E.classList.remove('bad');miss++;lab(K0).classList.remove('hid');if(STEP[p].b>1||miss>1)$(`.isl[data-k=${K0}]`).classList.add('ov');busy=false;at2(700,say);return;}
  hov(k);lab(k).classList.remove('hid');lab(k).classList.add('now');await play('_right');if(!live())return;await wait(900);if(!live())return;
  if(STEP[p+1]){lab(k).classList.remove('now');return set(p+1);}put(HX,HY);ORD.forEach(x=>lab(x).className='wl sml');sk.remove();$('.pill').textContent='10 个单词都认识了';const b=document.createElement('button');b.className='go pop';b.style.cssText='left:800px;top:600px';b.textContent='去学课文';b.onclick=()=>show(2);st.append(b);};
 const near=(x,y)=>{let b=null,m=fly?175:130;PX.forEach((X,i)=>{const d=Math.hypot(x-X,(y-PY+80)*.6);if(d<m){m=d;b=ORD[i];}});return b;};
 $$('.isl').forEach(e=>e.onclick=()=>land(e.dataset.k));$$('.wl').forEach(e=>e.onclick=()=>land(e.dataset.k));
 pl.onpointerdown=e=>{if(busy||!STEP[p].b)return;const k=st.getBoundingClientRect().width/1280;g={x:e.clientX,y:e.clientY,k};pl.setPointerCapture(e.pointerId);pl.classList.remove('mv');pl.classList.add('dr');};
 pl.onpointermove=e=>{if(!g)return;const x=HX+(e.clientX-g.x)/g.k,y=HY+(e.clientY-g.y)/g.k;if(!g.q&&Math.hypot(x-HX,y-HY)>5){g.q=1;quiet();}pl.style.left=x+'px';pl.style.top=y+'px';g.t=near(x+(fly?125:75),y+90);$$('.isl').forEach(q=>q.classList.toggle('ov',q.dataset.k===g.t));};
 pl.onpointerup=pl.onpointercancel=()=>{if(!g)return;const t=g.t;g=null;pl.classList.remove('dr');t?land(t):put(HX,HY);};
 $('#pv').onclick=()=>set(p-1);$('#nx').onclick=()=>set(p+1);put(HX,HY);set(p0);}
const WAV=[0,.1,.25,.15,.3,.05,.2].map(d=>`<i style="animation-delay:-${d}s"></i>`).join(''),stars=(x,y)=>{const d=document.createElement('div');d.className='str';d.style.cssText=`left:${x}px;top:${y}px`;d.innerHTML=A.star.repeat(3);st.append(d);};
// 3 课文：谁说话谁张嘴，听一句读一句
function talk(n=0){const{b,x,bg,set,i,c:C,q:[w,en,zh,k]}=T[n],left=w==='z'&&set==='kids'||w==='t'||w==='m';
 const yard=()=>big('#e6f5fc')+cloud(170,150,.8)+cloud(1100,130,.7)+at(640,455,1.9,`<g opacity=".5">${M.school()}</g>`)+f('M-1200 452H2500V1700H-1200Z','#cfe8b0')+f('M520 452H760L980 1700H300Z','#f7e3bb'),room=()=>big('#fdebc8')+o('M422 262H862V446H422Z','#4f8f6a',7)+['cn','uk','ca','usa'].map((k,i)=>at(482+i*106,440,.57,M[k]())).join('')+f('M-1200 500H2500V1700H-1200Z','#e2bd84')+f('M-1200 500H2500V510H-1200Z','#c99a5c');
 // 人物半身像，下面用矮墙（操场）或讲台（教室）挡住腰
 const P=(id,a)=>`<g class="kid" id="k${id}">${bk(...a)}</g>`,B0=562;
 const wall=bg==='yard'?f('M-1200 550H2500V1700H-1200Z','#f1d9a6')+f('M-1200 550H2500V562H-1200Z','#fdf0cf')+f('M-1200 562H2500V567H-1200Z','#d9b878'):f('M-1200 550H2500V1700H-1200Z','#d6a86c')+f('M-1200 550H2500V562H-1200Z','#e9c48d')+f('M-1200 562H2500V567H-1200Z','#b98848');
 // Let's talk 前三句是课本第一幅图的动作，后三句是第二幅图的动作
 const act={kids:()=>i<3?P('z',['z1',330,B0,328])+P('a',['a1',930,B0,284]):P('z',['z2',320,B0,328])+P('a',['a2',930,B0,300]),ask:()=>P('z',['q',930,B0,320]),miss:()=>P('m',['m',270,B0,334,.56])+P('a',['a3',925,B0,300,.62])+P('z',['z3',1085,B0,326,.62]),sing:()=>P('a',['a1',840,B0,262])+P('z',['z1',1060,B0,300,1,1])}[set]()+wall;
 const tx=left?set==='miss'?300:350:set==='miss'?915:920;
 st.innerHTML=svg((bg==='yard'?yard():room())+act)+(set==='ask'||set==='sing'?`<div class="who" id="kt" style="--w:236px;left:222px;top:316px">${who(set==='sing'?'happy':'smile')}</div>`:'')
  +nav()+`<div class="pill" style="left:640px;top:14px;--c:#a34b1e"><b>${b}</b>${x?'　'+x:''}</div><div class="cnt">全文跟读<b>${n+1}<i>/${T.length}</i></b></div><div class="bub" id="bu" style="top:88px"><p>${en}</p><small>${zh}</small><svg viewBox="0 0 52 38"><path d="M4 0L${left?8:44} 34L48 0Z" fill="#fffdf6"/><path d="M4 3L${left?8:44} 34L48 3" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg></div>
  <button type="button" class="spk" id="sk" style="left:470px;top:580px" aria-label="再听一遍">${A.I.spk}</button><button type="button" class="mic" aria-label="跟读">${A.I.mic}</button><div class="wav">${WAV}</div>`;
 const B=$('#bu'),bw=B.offsetWidth,cx=Math.max(110+bw/2,Math.min(1170-bw/2,left?430:850));B.style.left=cx+'px';B.style.setProperty('--t',Math.max(60,Math.min(bw-60,tx-(cx-bw/2)))+'px');
 const kid=$('#k'+w),mic=$('.mic');const say=async()=>{const r=run;mic.classList.remove('pls');kid.classList.add('tk1');const ok=await play(k);if(r!==run)return;kid.classList.remove('tk1');if(ok)mic.classList.add('pls');};later(350,say);$('#sk').onclick=say;
 const step=m=>m<0?show(1,STEP.length-1):m<T.length?show(2,m):show(3);
 let rec=false;mic.onclick=async()=>{if(rec)return;rec=true;hush();const r=run;kid.classList.remove('tk1');mic.classList.remove('pls');mic.classList.add('rec');$('.wav').classList.add('on');await wait(1200+en.length*35);if(r!==run)return;mic.classList.remove('rec');$('.wav').classList.remove('on');stars(730,590);await play('_right');if(r!==run)return;await wait(400);if(r===run)step(n+1);};
 $('#pv').onclick=()=>step(n-1);$('#nx').onclick=()=>step(n+1);}
// 真的录音：说完停 1.4 秒自动结束，最长 10 秒；不存盘，离开页面就没了
const MIC=(()=>{let cur0=null,au=null,no=0;return{
 stop(){no++;au?.pause();au=null;cur0?.();},
 async start(on){const me=++no;let sm;try{sm=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}catch(e){return{no:1};}
  const off=()=>sm.getTracks().forEach(t=>t.stop());if(me!==no){off();return{};}
  const m=new MediaRecorder(sm),ch=[],an=ctx().createAnalyser(),src=ctx().createMediaStreamSource(sm),bf=new Float32Array(1024);src.connect(an);an.fftSize=1024;m.ondataavailable=e=>e.data.size&&ch.push(e.data);
  let heard=0,last=0,t0=performance.now(),floor=.006;on(true);
  return new Promise(res=>{const iv=setInterval(()=>{an.getFloatTimeDomainData(bf);const v=Math.sqrt(bf.reduce((a,x)=>a+x*x,0)/1024),n=performance.now();if(n-t0<250)floor=Math.max(floor,v*2.2);floor=Math.min(floor,.03);if(v>floor){heard++;last=n;}if(heard>3&&n-last>1400||n-t0>10000)end();},50);
   const end=()=>{if(m.state!=='inactive')m.stop();};cur0=end;
   m.onstop=()=>{clearInterval(iv);cur0=null;src.disconnect();off();on(false);res(heard>3?{url:URL.createObjectURL(new Blob(ch,{type:m.mimeType}))}:{});};m.start();});},
 play(u){au=new Audio(u);const a=au;return new Promise(r=>{a.onended=a.onpause=a.onerror=r;a.play().catch(r);});}};})();
// 4 绘本：一个跨页
const txt=(a,p)=>a.map((s,i)=>`<span class="l" data-n="${p+i}">${s.split(' ').map(w=>{const k=w.toLowerCase().replace(/[^a-z']/g,'');return`<span class="w${['red','bag'].includes(k)?' nw':''}" data-w="${k}">${w}</span>`;}).join(' ')}</span>`).join('<br>');
function book(){const pg=(x,b,id)=>`<clipPath id="${id}"><rect x="${x}" y="104" width="500" height="384" rx="14"/></clipPath><g clip-path="url(#${id})">${b}</g>`;
 const L=big('#dff1fb')+cloud(200,170,.5)+cloud(560,160,.45)+at(440,372,1.35,M.school())+f('M100 368H640V500H100Z','#cfe8b0')+f('M400 368H480L540 500H330Z','#f7e3bb')+`<ellipse cx="520" cy="466" rx="80" ry="11" fill="${K}" opacity=".18"/>`+at(520,464,1.1,A.bag());
 const R=big('#fdebc8')+f('M630 400H1180V500H630Z','#e2bd84')+f('M630 400H1180V408H630Z','#c99a5c')+`<ellipse cx="800" cy="474" rx="70" ry="10" fill="${K}" opacity=".18"/>`+at(800,472,.95,A.bag())+c(985,366,8,'#fffdf6',3.5)+c(968,342,12,'#fffdf6',3.5)+o('M770 318Q712 312 716 262Q684 216 734 190Q752 136 816 146Q868 108 930 138Q1010 112 1044 160Q1106 170 1096 226Q1124 286 1062 304Q1020 342 948 322Q860 344 770 318Z','#fffdf6')+[['uk',791,.43],['ca',869,.43],['usa',947,.43],['cn',1025,.43]].map(([k,x,z])=>at(x,290,z,M[k]())).join('');
 st.innerHTML=svg(big('#fef6e4')+f('M-1200 600H2500V1700H-1200Z','#e2bd84')+f('M-1200 600H2500V610H-1200Z','#c99a5c')+`<path d="M96 96H1184Q1196 96 1196 108V622Q1196 634 1184 634H96Q84 634 84 622V108Q84 96 96 96Z" fill="#c2603c" stroke="${K}" stroke-width="5"/>`+o('M640 92H1168Q1180 92 1180 104V612Q1180 620 1168 620H640Z','#fffdf6')+o('M640 92H112Q100 92 100 104V612Q100 620 112 620H640Z','#fffdf6')+`<g>${pg(120,L,'pa')}${pg(660,R,'pb')}</g><path d="M612 94H668V618H612Z" fill="url(#gt)"/><defs><linearGradient id="gt"><stop offset="0" stop-color="#5a3d28" stop-opacity="0"/><stop offset=".5" stop-color="#5a3d28" stop-opacity=".28"/><stop offset="1" stop-color="#5a3d28" stop-opacity="0"/></linearGradient></defs>`)
 +`<div class="who" style="--w:150px;left:230px;top:318px">${who('happy')}</div><div class="who" style="--w:138px;left:965px;top:338px">${who()}</div>`
 +nav()+`<div class="pill" style="left:640px;top:20px;--c:#a34b1e"><b>The Red Bag</b></div><div class="bt" style="left:125px">${txt(BOOK[0],0)}</div><div class="bt" style="left:665px">${txt(BOOK[1],1)}</div>
 <div id="dm"></div><div class="cnt">绘本<b><span id="pg">1</span><i>/8</i></b></div><div id="bar"></div><div class="wav" style="left:1100px;top:642px">${WAV}</div>`;
 // 一页一句：先听，再录这一句；录完能回听、能重录，然后才轮到下一页
 let pn=0,job=0;const REC=[];
 const lit=(n,m=-1)=>$$('.bt .l').forEach(e=>{const on=+e.dataset.n===n;[...e.querySelectorAll('.w')].forEach((w,i)=>w.classList.toggle('on',on&&i===m));});
 const btns=()=>{const r=REC[pn];$('#bar').innerHTML=`<button type="button" class="bb" id="li">${A.I.spk}先听</button><button type="button" class="bb main" id="rd">${A.step.s}<span>${r?'重录':'录这一句'}</span></button>`+(r?`<button type="button" class="bb" id="hb"><svg viewBox="0 0 28 28"><path d="M8 4L23 14L8 24Z"/></svg>听我读的</button><button type="button" class="bb main" id="ok">${pn?'去盖章':'下一句'}</button>`:`<button type="button" class="bb" id="sk2">先去盖章</button>`);
  $('#li').onclick=listen;$('#rd').onclick=rec;if(r){$('#hb').onclick=mine;$('#ok').onclick=()=>turn(pn+1);$('#rd').classList.remove('main');}else $('#sk2').onclick=()=>show(4);};
 const stop=()=>{job++;hush();MIC.stop();$('.str')?.remove();lit(-1);$$('#bar .bb').forEach(b=>b.classList.remove('on','rec'));$('.wav').classList.remove('on');return job;};
 const turn=n=>{if(n<0)return show(2,T.length-1);if(n>1)return show(4);stop();pn=n;$('#dm').style.left=n?'100px':'640px';$('#pg').textContent=n+1;$$('.bt').forEach((e,i)=>e.classList.toggle('cur',i===n));btns();};
 const listen=async()=>{const t=stop(),r=run,L=BOOK[pn][0].split(' ').length;$('#li').classList.add('on');tip('绘本的声音还没录，先看读到哪里亮哪里');for(let i=0;i<L;i++){lit(pn,i);await wait(480);if(t!==job||r!==run)return;}stop();};
 const rec=async()=>{if($('#rd').classList.contains('rec'))return MIC.stop();const t=stop(),r=run,n=pn,b=$('#rd');ctx();b.classList.add('rec');b.lastChild.textContent='读完点一下';
  const x=await MIC.start(v=>{if(t===job&&r===run)$('.wav').classList.toggle('on',v);});if(t!==job||r!==run)return;$('.wav').classList.remove('on');
  if(!x.url){btns();return tip(x.no?'麦克风没打开，请在浏览器里允许使用麦克风':'没听到声音，靠近一点再读一次');}
  REC[n]&&URL.revokeObjectURL(REC[n]);REC[n]=x.url;btns();const d=document.createElement('div');d.className='str';d.style.cssText=`left:${n?820:270}px;top:430px`;d.innerHTML=A.star.repeat(3);st.append(d);play('_right');};
 const mine=async()=>{const t=stop(),r=run;$('#hb').classList.add('on');await MIC.play(REC[pn]);if(t===job&&r===run)stop();};
 $$('.bt .w').forEach(w=>w.onclick=e=>{$('.gl')?.remove();const k=w.dataset.w,q=w.getBoundingClientRect(),s=st.getBoundingClientRect(),z=s.width/1280,d=document.createElement('div');d.className='gl';d.innerHTML=`<b>${w.textContent.replace(/[^A-Za-z']/g,'')}</b>${GL[k]}`;d.style.left=(q.left+q.width/2-s.left)/z+'px';d.style.top=(q.top-s.top)/z-8+'px';st.append(d);const r={today:'w_today',from:'w_from',where:'w_where'}[k];if(r)play(r);clearTimeout(book.t);book.t=setTimeout(()=>d.remove(),2600);});
 $('#dm').onclick=()=>turn(pn?0:1);$('#pv').onclick=()=>turn(pn-1);$('#nx').onclick=()=>turn(pn+1);turn(0);}
// 5 护照盖章
function pass(){const mk=`<g id="mk" transform-origin="850px 330px"><g transform="translate(850 330) rotate(-12)" fill="none" stroke="#c0392b"><circle r="118" stroke-width="8"/><circle r="104" stroke-width="3"/><path d="M-100-34H100M-100 44H100" stroke-width="3"/><g stroke="none" fill="#c0392b" text-anchor="middle" font-family="Andika,system-ui" font-weight="700"><text y="21" font-size="52">SCHOOL</text><text y="-52" font-size="25">Unit 1</text><text y="78" font-size="25" font-family="LXGW WenKai Screen,Kaiti SC">学校到了</text></g></g></g>`;
 st.innerHTML=svg(big('#fef6e4')+f('M-1200 560H2500V1700H-1200Z','#e2bd84')+f('M-1200 560H2500V570H-1200Z','#c99a5c')+`<ellipse cx="620" cy="594" rx="420" ry="18" fill="${K}" opacity=".16"/>`+o('M208 104H1012Q1028 104 1028 120V572Q1028 588 1012 588H208Q192 588 192 572V120Q192 104 208 104Z','#2b6a9e',5)+o('M610 118H1000Q1012 118 1012 130V562Q1012 574 1000 574H610Z','#fffdf6')+o('M610 118H220Q208 118 208 130V562Q208 574 220 574H610Z','#fffdf6')
  +l('M610 118V574',4,'#d8c6a3')+`<rect x="252" y="196" width="150" height="176" rx="12" fill="#dff1fb" stroke="${K}" stroke-width="4"/><text x="409" y="166" text-anchor="middle" font-family="Andika" font-weight="700" font-size="34" fill="#2b6a9e">PASSPORT</text>`
  +`<g font-family="Andika" fill="#4a3222"><text x="424" y="236" font-size="22" fill="#8a7360">Name</text><text x="424" y="270" font-size="32" font-weight="700">Tangyuan</text><text x="424" y="322" font-size="22" fill="#8a7360">From</text><text x="424" y="356" font-size="32" font-weight="700">China</text></g>`
  +STOP.map((s,i)=>{const x=258+(i%4)*92,y=430+(i>3?82:0);return`<circle cx="${x+18}" cy="${y}" r="34" fill="#fbf1da" stroke="#cbb48f" stroke-width="3.500" stroke-dasharray="7 7"/><g opacity=".45" transform="translate(${x+18} ${y+20}) scale(${i&&i<4?.19:.24})">${M[s[0]]()}</g>`;}).join('')+`<circle id="ck" cx="276" cy="430" r="34" fill="none" stroke="#c0392b" stroke-width="0"/>`
  +`<circle cx="850" cy="330" r="120" fill="none" stroke="#d8c6a3" stroke-width="4" stroke-dasharray="12 12" id="dh"/>`+mk)
 +`<div class="who" style="--w:122px;left:266px;top:228px">${who('happy')}</div>`+btn('bk','hm','回到首页')+btn('pv','bk','上一页')
 +`<div class="pill" style="left:610px;top:28px;--c:#a34b1e">把印章拖到圆圈里</div><div id="sp" class="pls" role="button" tabindex="0" aria-label="盖章"><svg viewBox="0 0 170 240">${o('M66 96H104V150H66Z','#c98a4b')}${c(85,58,50,'#c98a4b',5)}${l('M58 40Q68 24 86 24',7,'#e8b57c')}${o('M22 150H148Q156 150 156 160V196H14V160Q14 150 22 150Z','#e0704f',5)}${o('M22 196H148V212H22Z','#c0392b',5)}</svg></div><div id="sm"></div>`;
 const sp=$('#sp');let dn=false,g=null;const hit=async()=>{if(dn)return;dn=true;sp.classList.remove('pls');sp.style.left='765px';sp.style.top='110px';await wait(360);sp.style.transform='translateY(16px)';$('#mk').classList.add('on');$('#dh').remove();$('#ck').setAttribute('stroke-width',6);stamped=true;const r=run;await wait(170);if(r!==run)return;sp.style.transform='';sp.style.left='1066px';sp.style.top='330px';play('_right');$('.pill').textContent='第一站到了，盖好章';
  $('#sm').innerHTML=`<button type="button" class="go pop" style="left:530px;top:622px">完成</button>`;$('#sm .go').onclick=()=>show(0);};
 sp.onpointerdown=e=>{if(dn)return;g={x:e.clientX,y:e.clientY,k:st.getBoundingClientRect().width/1280,m:0};sp.setPointerCapture(e.pointerId);sp.classList.remove('pls');sp.style.transition='none';};
 sp.onpointermove=e=>{if(!g)return;const x=(e.clientX-g.x)/g.k,y=(e.clientY-g.y)/g.k;g.m=Math.max(g.m,Math.hypot(x,y));g.X=1000+x;g.Y=196+y;sp.style.left=g.X+'px';sp.style.top=g.Y+'px';};
 sp.onpointerup=sp.onpointercancel=()=>{if(!g)return;const q=g;g=null;sp.style.transition='';ctx();if(q.m<8||Math.hypot(q.X+85-850,q.Y+205-330)<150)return hit();sp.style.left='1000px';sp.style.top='196px';sp.classList.add('pls');};sp.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')hit();};}
{const q=new URLSearchParams(location.search),s=+q.get('s')||0;stamped=!!q.get('done');show(s,s===2||s===1?+q.get('n')||0:undefined);}
