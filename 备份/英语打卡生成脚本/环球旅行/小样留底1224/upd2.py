import os, shutil
H = '/Users/yulan/测试/三下预习/备份/英语打卡生成脚本/环球旅行/'
for n in ('app.js', 'art.js', 'page.html', 'build.py'):
    b = H + n.replace('.', '_补全内容前.')
    if not os.path.exists(b): shutil.copy(H + n, b)
def rd(n): return open(H + n.replace('.', '_补全内容前.'), encoding='utf8').read()
def wr(n, s): open(H + n, 'w', encoding='utf8').write(s)
def sub(s, a, b):
    assert s.count(a) == 1, (a[:60], s.count(a)); return s.replace(a, b)

# ---------- 声音、旧单词图 ----------
s = rd('build.py')
s = sub(s, "'_right':", "'w_about':E+'e76.mp3','w_teacher':D+'d42.mp3','w_student':D+'d43.mp3','s1':D+'d31.mp3','s2':D+'d27.mp3',**{f'v{n}':Y+f'sv{n}.m4a' for n in (1,2,3)},**{f'c{n}':Y+f'ch{n}.mp3' for n in range(1,6)},'_right':")
s = sub(s, "'/*ART*/':open", "'/*ART*/':'const WP='+open(H+'单词图.json',encoding='utf8').read()+';\\n'+open")
wr('build.py', s)

# ---------- 画 ----------
s = rd('art.js')
s = sub(s, " const bag=()=>", r""" // 怀特老师，照课本第 5 页：红色卷发、深绿上衣、灰裙子
 const miss=(wave=1)=>limb('M-15-92V-14',SK,17)+limb('M15-92V-14',SK,17)+o('M-34 0Q-36-16-16-16Q-4-14-4 0ZM34 0Q36-16 16-16Q4-14 4 0Z','#6d5560')+o('M-42-200H42L46-88H-46Z','#a08d95')
  +limb('M-46-276Q-70-236-62-190',SK,14)+limb(wave?'M46-276Q82-262 104-292':'M46-276Q70-236 62-190',SK,14)+o('M-44-296Q0-308 44-296L62-240L46-234V-192H-46V-234L-62-240Z','#2f7a55')+o('M-20-300L0-272L20-300Q0-306-20-300Z',SK,3)
  +`<g transform="translate(0 -134)">`+o('M-50-172Q-78-170-76-196Q-92-212-78-230Q-90-252-70-264Q-70-288-46-288Q-34-308-12-300Q8-314 26-300Q50-302 56-282Q78-278 74-256Q90-242 78-224Q92-206 76-192Q76-170 50-172Z','#d9713a')+`<ellipse cx="0" cy="-224" rx="57" ry="54" fill="${SK}" stroke="${K}" stroke-width="4"/>`+o('M-58-224Q-70-290 0-290Q70-290 58-224Q46-250 24-256Q-14-240-58-224Z','#e08147')+face()+`</g>`;
 const pic=(k)=>`<svg x="-72" y="-151" width="144" height="126" viewBox="0 0 144 126">`+({
  teacher:()=>f('M0 0H144V126H0Z','#fdebc8')+o('M66 14H150V84H66Z','#4f8f6a',3.5)+`<text x="110" y="58" text-anchor="middle" font-family="Andika,system-ui" font-weight="700" font-size="25" fill="#fff">ABC</text>`+at(42,204,.48,miss(0)),
  student:()=>f('M0 0H144V126H0Z','#dff1fb')+f('M0 92H144V126H0Z','#cfe8b0')+at(42,124,.36,zp(0))+at(104,124,.36,amy(0))}[k]||(()=>f('M0 0H144V126H0Z','#fff')+WP[k].replace('<svg ','<svg x="8" y="8" width="128" height="110" ')))()+'</svg>';
 const card=k=>()=>l('M-44-18V0M44-18V0',11)+l('M-44-18V-2M44-18V-2',5,'#c98a4b')+`<rect x="-82" y="-161" width="164" height="146" rx="13" fill="#fffdf6" stroke="${K}" stroke-width="5"/>`+pic(k)+`<rect x="-72" y="-151" width="144" height="126" rx="4" fill="none" stroke="${K}" stroke-width="3.500"/>`;
 const bag=()=>""")
s = sub(s, "home,cls,party};", "home,cls,party};\n const card6=['where','from','about','today','teacher','student'];")
s = sub(s, " return{", " for(const k of card6)M[k]=card(k);\n return{miss,")
wr('art.js', s)

# ---------- 单词：两组共 10 个；课文 23 句 ----------
s = rd('app.js')
a = s.index('// 第 5 项'); b = s.index('const STOP=')
s = s[:a] + r"""// 单词：编号、写法、中文、录音、按读音切开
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
""" + s[b:]
i = s.index('// 2 单词'); j = s.index('// 4 绘本')
s = s[:i] + r"""// 2 单词：第 p0 步，共 30 步
function words(p0=0){const g0=STEP[p0].g,G=GR[g0],ORD=G.ids,PX=G.x,PY=G.y,fly=!g0,HX=fly?515:565,HY=fly?538:552;let p=-1,busy=false,miss=0,own=0;
 const land0=`<ellipse cy="26" rx="138" ry="32" fill="#5fb0d6" opacity=".55"/><path d="M-130 12Q-120-14-60-12H60Q120-14 130 12Q110 40 0 40T-130 12Z" fill="#f7dfa6" stroke="${K}" stroke-width="4"/><path d="M-108 4Q-90-12-50-12H50Q92-12 108 4Q60 20 0 18T-108 4Z" fill="#a9d98b"/>`;
 const isl=(k,i)=>`<g class="isl" data-k="${k}"><g transform="translate(${PX[i]} ${PY})">${fly?`<ellipse class="hl" cy="14" rx="160" ry="46" fill="#ffe08a"/>${land0}`:`<rect class="hl" x="-91" y="-166" width="182" height="164" rx="20" fill="#ffc83d"/><ellipse cy="5" rx="74" ry="9" fill="${K}" opacity=".16"/>`}<g transform="translate(0 4)">${M[k]()}</g><rect x="${fly?-130:-92}" y="-240" width="${fly?260:184}" height="280" fill="transparent"/></g></g>`;
 const spell=w=>{let n=0;return w[4].split('|').map(x=>x==='the '?x:`<em class="y${n++%2}">${x}</em>`).join('');};
 const bgd=fly?big('#e6f5fc')+cloud(150,120,.6)+cloud(1130,110,.7)+`<path d="M-1200 300H2500V1700H-1200Z" fill="#a5d8ee"/>`+l('M70 610q20-10 40 0M1140 620q20-10 40 0M330 660q20-10 40 0M1000 680q20-10 40 0',5,'#dff3fb'):big('#e6f5fc')+cloud(190,120,.6)+cloud(1090,130,.7)+f('M-1200 372H2500V1700H-1200Z','#cfe8b0')+f('M-1200 540H2500V1700H-1200Z','#f7e3bb');
 st.innerHTML=svg(bgd+ORD.map(isl).join(''))+nav()+`<div class="pill" style="left:640px;top:14px"></div><div class="cnt"></div>${ORD.map((k,i)=>`<div class="wl${fly?'':' sml'}" data-k="${k}" style="left:${PX[i]}px;top:${PY+(fly?42:14)}px"><b>${spell(W[k])}</b><span>${W[k][2]}</span></div>`).join('')}
 <button type="button" class="spk" id="sk" aria-label="再听一遍">${A.I.spk}</button><button type="button" class="mic" style="top:590px" aria-label="跟读">${A.I.mic}</button><div class="wav" style="top:616px">${WAV}</div>${fly?`<div class="pl mv" id="pl"><div>${A.planeB}<div class="who">${who()}</div>${A.planeF}</div></div>`:`<div class="pl mv hero" id="pl"><div><div class="who">${who()}</div></div></div>`}`;
 const pl=$('#pl'),sk=$('#sk'),mic=$('.mic'),lab=k=>$(`.wl[data-k=${k}]`),put=(x,y,sm)=>{pl.classList.add('mv');pl.classList.toggle('sm',!!sm);pl.style.left=x+'px';pl.style.top=y+'px';},hov=k=>{const x=PX[ORD.indexOf(k)];fly?put(x-125,40,1):put(x-75,PY-292,1);};
 const say=async()=>{const t=own;mic.classList.remove('pls');const ok=await play(W[STEP[p].k][3]);if(ok&&t===own&&!STEP[p].b)mic.classList.add('pls');};
 const at2=(ms,fn)=>{const t=own;later(ms,()=>t===own&&fn());};
 // 走到第 q 步；换组就重画
 const set=q=>{if(q<0)return show(0);if(!STEP[q])return show(2);if(STEP[q].g!==g0)return show(1,q);own++;hush();const{b,k,i,n}=STEP[q];p=q;busy=false;miss=0;$('.str')?.remove();
  $('.pill').textContent=['先认一认，跟着读',fly?'听一听，把飞机开过去':'听一听，把汤圆送过去','单词收起来了，再听一听'][b];$('.cnt').innerHTML=`${['单词跟读','听音选词 第 1 遍','听音选词 第 2 遍'][b]}<b>${n}<i>/${NW}</i></b>`;
  $$('.isl').forEach(e=>e.classList.remove('ov','bad'));ORD.forEach((x,m)=>{const e=lab(x);e.classList.toggle('now',!b&&m===i);e.classList.toggle('off',!b&&m>i);e.classList.toggle('hid',b===2);});
  mic.style.display=b?'none':'';mic.classList.remove('rec','pls');$('.wav').classList.remove('on');sk.classList.toggle('pls',b>0);sk.style.cssText=b?'left:792px;top:586px;width:104px;height:104px;background:#ffd36b':'left:470px;top:604px';pl.style.cursor=b?'':'default';
  if(b)put(HX,HY);else{hov(k);$(`.isl[data-k=${k}]`).classList.add('ov');}at2(900,say);};
 sk.onclick=say;
 mic.onclick=async()=>{if(busy||STEP[p].b)return;busy=true;hush();const t=own,live=()=>t===own&&mic.isConnected;mic.classList.remove('pls');mic.classList.add('rec');$('.wav').classList.add('on');await wait(1500);if(!live())return;mic.classList.remove('rec');$('.wav').classList.remove('on');stars(730,614);await play('_right');if(!live())return;await wait(300);if(live())set(p+1);};
 const land=async k=>{if(busy||!STEP[p].b)return;busy=true;const t=own,E=$(`.isl[data-k=${k}]`),K0=STEP[p].k,live=()=>t===own&&pl.isConnected;$$('.isl').forEach(e=>e.classList.remove('ov'));
  if(k!==K0){E.classList.add('bad');put(HX,HY);await play('_wrong');if(!live())return;await play('_oou');if(!live())return;E.classList.remove('bad');miss++;lab(K0).classList.remove('hid');if(STEP[p].b>1||miss>1)$(`.isl[data-k=${K0}]`).classList.add('ov');busy=false;at2(300,say);return;}
  hov(k);lab(k).classList.remove('hid');lab(k).classList.add('now');await play('_right');if(!live())return;await play(W[k][3]);if(!live())return;await wait(600);if(!live())return;
  if(STEP[p+1]){lab(k).classList.remove('now');return set(p+1);}put(HX,HY);ORD.forEach(x=>lab(x).className='wl sml');sk.remove();$('.pill').textContent='10 个单词都认识了';const b=document.createElement('button');b.className='go pop';b.style.cssText='left:800px;top:600px';b.textContent='去学课文';b.onclick=()=>show(2);st.append(b);};
 const near=(x,y)=>{let b=null,m=fly?175:130;PX.forEach((X,i)=>{const d=Math.hypot(x-X,(y-PY+80)*.6);if(d<m){m=d;b=ORD[i];}});return b;};
 $$('.isl').forEach(e=>e.onclick=()=>land(e.dataset.k));$$('.wl').forEach(e=>e.onclick=()=>land(e.dataset.k));
 let g=null;pl.onpointerdown=e=>{if(busy||!STEP[p].b)return;const k=st.getBoundingClientRect().width/1280;g={x:e.clientX,y:e.clientY,k};pl.setPointerCapture(e.pointerId);pl.classList.remove('mv');pl.classList.add('dr');};
 pl.onpointermove=e=>{if(!g)return;const x=HX+(e.clientX-g.x)/g.k,y=HY+(e.clientY-g.y)/g.k;pl.style.left=x+'px';pl.style.top=y+'px';g.t=near(x+(fly?125:75),y+90);$$('.isl').forEach(q=>q.classList.toggle('ov',q.dataset.k===g.t));};
 pl.onpointerup=pl.onpointercancel=()=>{if(!g)return;const t=g.t;g=null;pl.classList.remove('dr');t?land(t):put(HX,HY);};
 $('#pv').onclick=()=>set(p-1);$('#nx').onclick=()=>set(p+1);put(HX,HY);set(p0);}
const WAV=[0,.1,.25,.15,.3,.05,.2].map(d=>`<i style="animation-delay:-${d}s"></i>`).join(''),stars=(x,y)=>{const d=document.createElement('div');d.className='str';d.style.cssText=`left:${x}px;top:${y}px`;d.innerHTML=A.star.repeat(3);st.append(d);};
// 3 课文：谁说话谁张嘴，听一句读一句
function talk(n=0){const{b,x,bg,set,i,c:C,q:[w,en,zh,k]}=T[n],left=w==='z'&&set==='kids'||w==='t'||w==='m';
 const yard=()=>big('#e6f5fc')+cloud(170,150,.8)+cloud(1100,130,.7)+at(640,455,1.9,`<g opacity=".5">${M.school()}</g>`)+f('M-1200 452H2500V1700H-1200Z','#cfe8b0')+f('M520 452H760L980 1700H300Z','#f7e3bb'),room=()=>big('#fdebc8')+o('M416 262H864V446H416Z','#4f8f6a',7)+['cn','uk','ca','usa'].map((k,i)=>at(472+i*112,440,.6,M[k]())).join('')+f('M-1200 500H2500V1700H-1200Z','#e2bd84')+f('M-1200 500H2500V510H-1200Z','#c99a5c');
 const sh=(X,r=92)=>`<ellipse cx="${X}" cy="556" rx="${r}" ry="15" fill="${K}" opacity=".16"/>`,P=(id,X,b0,z=1.02)=>sh(X)+`<g class="kid" id="k${id}" transform="translate(${X} 556) scale(${z})">${b0}</g>`;
 const act={kids:()=>P('z',330,A.zp(w==='z'))+P('a',950,A.amy(w==='a')),ask:()=>sh(330)+P('z',950,A.zp(0)),miss:()=>P('m',330,A.miss(1),.74)+P('z',1080,A.zp(0),.84)+P('a',910,A.amy(w==='a'),.84),sing:()=>sh(330)+P('a',880,A.amy(i%2),.98)+P('z',1070,A.zp(i%2),.98)}[set]();
 const tx=left?345:set==='miss'?895:935;
 st.innerHTML=svg((bg==='yard'?yard():room())+act)+(set==='ask'||set==='sing'?`<div class="who" id="kt" style="--w:236px;left:212px;top:310px">${who(set==='sing'?'happy':'smile')}</div>`:'')
  +nav()+`<div class="pill" style="left:640px;top:14px;--c:#a34b1e"><b>${b}</b>${x?'　'+x:''}</div><div class="cnt">全文跟读<b>${n+1}<i>/${T.length}</i></b></div><div class="bub" id="bu" style="top:88px"><p>${en}</p><small>${zh}</small><svg viewBox="0 0 52 38"><path d="M4 0L${left?8:44} 34L48 0Z" fill="#fffdf6"/><path d="M4 3L${left?8:44} 34L48 3" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg></div>
  <button type="button" class="spk" id="sk" style="left:470px;top:580px" aria-label="再听一遍">${A.I.spk}</button><button type="button" class="mic" aria-label="跟读">${A.I.mic}</button><div class="wav">${WAV}</div>`;
 const B=$('#bu'),bw=B.offsetWidth,cx=Math.max(110+bw/2,Math.min(1170-bw/2,left?430:850));B.style.left=cx+'px';B.style.setProperty('--t',Math.max(60,Math.min(bw-60,tx-(cx-bw/2)))+'px');
 const kid=$('#k'+w),mic=$('.mic');const say=async()=>{const r=run;mic.classList.remove('pls');kid.classList.add('tk1');const ok=await play(k);if(r!==run)return;kid.classList.remove('tk1');if(ok)mic.classList.add('pls');};later(350,say);$('#sk').onclick=say;
 const step=m=>m<0?show(1,STEP.length-1):m<T.length?show(2,m):show(3);
 let rec=false;mic.onclick=async()=>{if(rec)return;rec=true;hush();const r=run;kid.classList.remove('tk1');mic.classList.remove('pls');mic.classList.add('rec');$('.wav').classList.add('on');await wait(1200+en.length*35);if(r!==run)return;mic.classList.remove('rec');$('.wav').classList.remove('on');stars(730,590);await play('_right');if(r!==run)return;await wait(400);if(r===run)step(n+1);};
 $('#pv').onclick=()=>step(n-1);$('#nx').onclick=()=>step(n+1);}
""" + s[j:]
s = sub(s, "if(p&&!p.onclick)p.onclick=()=>show(i-1)", "if(p&&!p.onclick)p.onclick=()=>show(i-1,i===3?T.length-1:undefined)")
s = sub(s, "[['w','单词',1],['t','课文',2],['b','绘本',3]].map(([k,n,j])=>`<button type=\"button\" data-j=\"${j}\">${A.step[k]}${n}</button>`)",
        "[['w','单词','10 个',1],['t','课文','23 句',2],['b','绘本','8 页',3]].map(([k,n,m,j])=>`<button type=\"button\" data-j=\"${j}\">${A.step[k]}<span>${n}<small>${m}</small></span></button>`)")
wr('app.js', s)

s = rd('page.html')
s = sub(s, "/* 对话 */", """.m1{display:none}.cnt{position:absolute;right:26px;top:22px;font-size:25px;color:#5a4636;white-space:nowrap}.cnt b{font:700 34px/1 var(--en);color:#a34b1e;margin-left:12px}.cnt i{font:400 24px var(--en);color:#7a604b}
.tk span{display:grid;text-align:left;line-height:1.15}.tk small{font-size:22px;font-weight:400;color:#7a604b}.tk{top:530px!important}
.wl.sml{padding:3px 10px 7px;min-width:158px}.wl.sml b{font-size:37px}.wl.sml.now{transform:translateX(-50%) scale(1.12)}
.pl.hero{width:150px;height:165px}.pl.hero .who{--w:150px;left:0;top:0}.pl.hero .who .feet{display:block}.pl.hero.sm{transform:scale(.8)}
.who.tk1 .m-rest{display:none}.who.tk1 .m-A{display:inline;animation:tlk .26s infinite alternate;transform-box:fill-box;transform-origin:50% 0}
/* 对话 */""")
wr('page.html', s)
