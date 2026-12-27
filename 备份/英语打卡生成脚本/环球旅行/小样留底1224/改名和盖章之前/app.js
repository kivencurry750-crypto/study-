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
const GR=[{ids:['cn','uk','ca','usa'],x:[205,495,785,1075],y:412,ask:[['uk','usa','cn','ca'],['ca','cn','usa','uk']]},{ids:['where','from','about'],ask:[['about','where','from'],['from','about','where']]},{ids:['today','teacher','student'],ask:[['student','today','teacher'],['teacher','student','today']]}];
const STEP=[];GR.forEach((G,g)=>[G.ids,...G.ask].forEach((a,b)=>a.forEach((k,i)=>STEP.push({g,b,k,i,n:[1,5,8][g]+i}))));
const NW=10;
// 课文：第 1 天要读的 23 句，顺序和现在的打卡一样
const TK=[['z',"Hi! I'm Zhang Peng. What's your name?",'嗨！我是张鹏。你叫什么名字？','t1'],['a',"My name's Amy Green. I'm new here.",'我叫埃米·格林。我是新来的。','t2'],['z','Me too!','我也是！','t3'],['z','Where are you from?','你来自哪里？','t4'],['a',"I'm from the UK. What about you?",'我来自英国。你呢？','t5'],['z',"I'm from Shandong, China.",'我来自中国山东。','t6']];
const T=[["Let's talk",'第 1 遍','yard','kids',TK],["Let's talk",'第 2 遍','room','kids',TK],['Do a survey','','yard','ask',[['t',"What's your name?",'你叫什么名字？','v1'],['t','Where are you from?','你来自哪里？','v2'],['t','How old are you?','你几岁了？','v3']]],["Let's learn",'','room','miss',[['m','We have two new friends today.','今天我们有两位新朋友。','s1'],['a',"Hi! I'm Amy. I'm from the UK.",'嗨！我是埃米。我来自英国。','s2']]],
 ['Listen and chant','','yard','sing',[['t','Say "Hello!" and be nice.','说声“你好”，友好一点。','c1'],['t','A new friend is here.','来了一位新朋友。','c2'],['t','Give it a try!','试一试吧！','c3'],['t','Wave your hand and be nice.','挥挥手，友好一点。','c4'],['t','A new friend is here.','来了一位新朋友。','c2'],['t',"Don't be shy!",'别害羞！','c5']]]].flatMap(([b,x,bg,set,L])=>L.map((q,i)=>({b,x,bg,set,i,c:L.length,q})));
const STOP=[['school','School','学校'],['uk','the UK','英国'],['ca','Canada','加拿大'],['usa','the USA','美国'],['home','Neighbours','邻居'],['cls','Classroom','教室'],['party','Party','聚会']];
const BOOK=['Today I see a red bag.','Where is it from?','Is it from the UK?','Is it from Canada?','Is it from the USA?','Is it from China?','Yes! It is from China.','It is from my friend!'];
const BOOKZH=['今天我看见一个红色的包。','它从哪里来？','它来自英国吗？','它来自加拿大吗？','它来自美国吗？','它来自中国吗？','是的！它来自中国。','它是我朋友送的！'];
let cur=0,run=0,auto=false;
const svg=b=>`<svg class="sc" viewBox="0 0 1280 720" aria-hidden="true">${b}</svg>`,{o,f,l,c,at,cloud,M}=A;
// ---------- 记录和积分 ----------
// 放在正式网页里时用外面给的接口 YUXI_CK；单独打开是试用，只存在 yuxi-travel-try 里，不碰孩子原来的记录
const HOST=(()=>{try{return parent!==window&&parent.YUXI_CK||null;}catch(e){return null;}})();
const TRY='yuxi-travel-try',S=(()=>{let d={};if(!HOST)try{d=JSON.parse(localStorage.getItem(TRY))||{};}catch(e){}
 const q=HOST?HOST.q:d.q||{},o={q,stamp:HOST?!!HOST.stamp:!!d.stamp,pts:HOST?HOST.pts:d.pts||0,au:HOST?HOST.au!==false:d.au!==false,zh:!!d.zh};
 const put=()=>{if(!HOST)try{localStorage.setItem(TRY,JSON.stringify({q:o.q,stamp:o.stamp,pts:o.pts,au:o.au,zh:o.zh}));}catch(e){}};
 // 一道题只加比以前多的星
 o.save=(id,n,d,t)=>{const was=q[id]?.g||0,g=Math.max(was,n),[,k,i]=id.match(/^([a-z]+)(\d+)$/);q[id]={d,g,t};HOST?.save(k,+i,d,g,t);if(n>was){o.pts+=n-was;HOST?.gain(n-was);}put();point(n>was);};
 o.seal=()=>{o.stamp=true;HOST?.seal?.();put();};o.setAu=v=>{o.au=v;HOST?.setAu(v);put();};o.setZh=v=>{o.zh=v;put();};o.reset=()=>{o.q={};for(const k in q)delete q[k];o.q=q;o.stamp=false;o.pts=0;put();};return o;})();
const point=up=>{const e=$('#pt');if(!e)return;e.innerHTML=A.star+S.pts;if(up){e.classList.remove('up');void e.offsetWidth;e.classList.add('up');}};
// 每一道的编号：wd 单词跟读，ear 听音选词第 1 遍，er 第 2 遍（按课本单词表的顺序编号）；jump、whl、ask、sen、chn 是课文；bk 绘本；sy 说一说
const NO=['where','from','about','uk','cn','ca','usa','today','teacher','student'],sid=s=>['wd','ear','er'][s.b]+NO.indexOf(s.k);
const tid=m=>{const g=[['jump',6],['whl',6],['ask',3],['sen',2],['chn',6]];for(const[k,n]of g){if(m<n)return k+m;m-=n;}};
const WI=STEP.map(sid),TI=T.map((_,m)=>tid(m)),BI=[...BOOK.map((_,i)=>'bk'+i),'sy0'],undone=L=>L.findIndex(i=>!S.q[i]),must=()=>[...WI,...TI].filter(i=>!S.q[i]).length;
const big=c=>`<path d="M-1200-800H2500V1700H-1200Z" fill="${c}"/>`;
const who=(m='smile')=>heroHTML('s'+Math.random().toString(36).slice(2,7),m);
const btn=(id,ic,lab)=>`<button type="button" class="rb" id="${id}" aria-label="${lab}">${A.I[ic]}</button>`;
const nav=(p=1,n=1)=>btn('bk','hm','回到首页')+`<div id="pt" aria-label="得到的积分">${A.star}${S.pts}</div>`+(p?btn('pv','bk','上一页'):'')+(n?btn('nx','nx','下一页'):'');
const later=(ms,fn)=>{const r=run;setTimeout(()=>{if(r===run)fn();},ms);};
const out=()=>HOST?HOST.exit():location.href='/#en1-map';
function show(i,arg){hush();shut();run++;MIC.kill();PAN=null;cur=i;[home,words,talk,book,pass][i](arg);const b=$('#bk');if(b)b.onclick=()=>i?show(0):out();}
addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#nx')?.click();if(e.key==='ArrowLeft')$('#pv')?.click();});
if(HOST)['pointerdown','keydown'].forEach(e=>addEventListener(e,()=>HOST.act?.(),true));
const tip=t=>{$('.tst')?.remove();const d=document.createElement('div');d.className='tst';d.textContent=t;d.style.cssText='background:#fffdf6;border:3px solid #cbb48f;border-radius:20px;padding:6px 22px;z-index:30;top:112px;font-size:26px';st.append(d);setTimeout(()=>d.remove(),2600);};
// ---------- 点词：中文、音标、读音 ----------
let gl=null,glT=0;
const word=t=>t.split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
function shut(){clearTimeout(glT);gl?.remove();gl=null;$$('.w.sel').forEach(x=>x.classList.remove('sel'));}
st.addEventListener('click',e=>{if(e.target.closest('.gl'))return;const w=e.target.closest('.w'),t=w?.textContent.replace(/’/g,"'").match(/[A-Za-z][A-Za-z']*/)?.[0],k=t?.toLowerCase(),g=k&&GLOSS[k],same=w?.classList.contains('sel');shut();if(!g||same)return;
 ctx();hush();PAN?.rest();w.classList.add('sel');const s=['g_'+k,'w_'+t,'w_'+k].find(x=>SND[x]),d=gl=document.createElement('div');d.className='gl pop0';d.innerHTML=`<b>${/^(UK|USA)$/.test(t)?'the '+t:t}</b>${g[1]?`<i>/${g[1]}/</i>`:''}${g[0]}${s?`<button type="button" class="lkb" aria-label="再听一遍">${A.I.spk}</button>`:'<small>这个词的读音还没录好</small>'}`;st.append(d);
 const q=w.getBoundingClientRect(),c=st.getBoundingClientRect(),z=c.width/1280,W=d.offsetWidth/2,y=(q.top-c.top)/z-8;d.style.left=Math.max(W+10,Math.min(1270-W,(q.left+q.width/2-c.left)/z))+'px';d.style.top=(y-d.offsetHeight>4?y:(q.bottom-c.top)/z+d.offsetHeight+8)+'px';
 const say=async()=>{clearTimeout(glT);if(s)await play(s);if(gl===d)glT=setTimeout(shut,2600);};if(s)$('.lkb',d).onclick=say;say();});
// ---------- 话筒：边录边让浏览器听写。听写不能用时只录音，不打分 ----------
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srBad=!SR;
const MIC=(()=>{let live=null,sm=null;const au=new Audio();
 return{kill(){const m=live;live=null;if(m){m.dead=true;clearTimeout(m.idle);clearTimeout(m.cap);clearInterval(m.iv);try{m.rec?.stop();}catch(e){}try{m.sr?.abort();}catch(e){}}au.pause();},
  own(u){hush();au.src=u;return new Promise(r=>{au.onended=au.onpause=au.onerror=r;au.play().catch(r);});},stop(){live?.stop?.();},
  async start(target,ui){this.kill();const m=live={bits:[],alts:null};
   try{if(!sm?.active)sm=await navigator.mediaDevices.getUserMedia({audio:true});}catch(e){if(live===m){live=null;ui.err('要先允许使用话筒，再点一次');}return;}
   if(m.dead)return;m.rec=new MediaRecorder(sm);m.rec.ondataavailable=e=>e.data.size&&m.bits.push(e.data);m.rec.start();ui.on();
   const arm=ms=>{clearTimeout(m.idle);m.idle=setTimeout(()=>m.stop(),ms);};
   // 听音量：说完停 1.8 秒自动结束，一直没声音 8 秒结束
   const an=ctx().createAnalyser(),src=ctx().createMediaStreamSource(sm),bf=new Float32Array(1024);src.connect(an);an.fftSize=1024;let last=0,floor=.006,t0=performance.now();m.heard=0;
   m.iv=setInterval(()=>{an.getFloatTimeDomainData(bf);const v=Math.sqrt(bf.reduce((a,x)=>a+x*x,0)/1024),n=performance.now();if(n-t0<250)floor=Math.min(.03,Math.max(floor,v*2.2));if(v>floor){m.heard++;last=n;}if(m.heard>3?n-last>1800:n-t0>8000)m.stop();},50);
   m.stop=async()=>{if(m.over)return;m.over=1;clearTimeout(m.idle);clearTimeout(m.cap);clearInterval(m.iv);src.disconnect();if(m.sr){ui.busy();try{m.sr.stop();}catch(e){}await Promise.race([m.srEnd,wait(4000)]);}
    await new Promise(r=>{m.rec.onstop=r;m.rec.state==='inactive'?r():m.rec.stop();});if(m.dead)return;live=null;const url=URL.createObjectURL(new Blob(m.bits,{type:m.rec.mimeType})),none=srBad?m.heard<4:!m.alts;
    ui.end({url,none,s:!srBad&&m.alts?ui.score?ui.score(m.alts):scoreEn(target,m.alts):null});};
   m.cap=setTimeout(()=>m.stop(),15000);
   if(!srBad){const s=m.sr=new SR();s.lang='en-US';s.interimResults=true;s.maxAlternatives=3;let ok;m.srEnd=new Promise(r=>ok=r);
    s.onend=()=>{if(srBad)return;ok();m.stop();};s.onresult=e=>{const R=[...e.results];m.alts=[0,1,2].map(k=>R.map(x=>x[Math.min(k,x.length-1)].transcript).join(' '));if(!ui.score)arm(scoreEn(target,m.alts).p>=.95?600:2200);};
    s.onerror=e=>{if(/not-allowed|language-not-supported|network/.test(e.error)){srBad=true;m.sr=null;ok();}};try{s.start();}catch(e){srBad=true;m.sr=null;}}}};})();
// ---------- 录音区：听、录、回听、下一个。单词、课文、绘本、说一说都用它 ----------
let PAN=null;const OWN={},OOPS={};// OOPS：这个词连着读错几次，到两次就轻轻提示去拼一拼
// ---------- 拼一拼（可选）：一个音一块，字母和音标一起亮。拆法 PY 和单音 py_* 来自 英语音库/ ----------
const PYI=`<svg viewBox="0 0 40 32" aria-hidden="true">${['#ffd95c','#ffb45c','#8ccbe8'].map((c,i)=>`<rect x="${1.5+i*12.6}" y="${i%2?4:9}" width="11" height="19" rx="3.500" fill="${c}" stroke="#1f6a5d" stroke-width="2.400"/>`).join('')}</svg>`;
function spellCard(k,rec){$('#py')?.remove();const[,en,zh,key]=W[k],w=en.replace('the ',''),B=PY[w],all=B.map((_,i)=>i),e=document.createElement('div');let me=0;e.id='py';
 const pic=GR[0].ids.includes(k)?`<svg viewBox="-158 -196 316 230"><rect x="-158" y="-196" width="316" height="230" rx="14" fill="#e6f5fc"/><g transform="translate(0 22) scale(.86)">${M[k]()}</g><rect x="-156" y="-194" width="312" height="226" rx="12" fill="none" stroke="${K}" stroke-width="3.500"/></svg>`:`<svg viewBox="-160 -177 320 234">${pic2(k)}</svg>`,mem=B.filter(x=>x[3]).map(x=>`${x[0]} 在这里读 /${x[1]}/`).join('，');
 e.innerHTML=`<div id="pyc" class="pop0" role="dialog" aria-label="拼一拼 ${w}">${pic}<div class="r pyw">${w===en?'':'<i>the</i>'}${B.map((x,i)=>`<button type="button" data-i="${i}" class="${x[3]?'k':''}" aria-label="${x[0]} 的音">${x[0]}</button>`).join('')}</div><div class="r pyi"><span>/</span>${B.map((x,i)=>`<button type="button" data-i="${i}" aria-label="音标 ${x[1]}">${x[1]}</button>`).join('')}<span>/</span></div><div class="pyz">${zh}</div><div class="pyn" aria-live="polite"></div><div class="r pyg"><button type="button" class="spk" aria-label="听老师拼一遍">${A.I.spk}</button><button type="button" class="go">我会了，去录音</button></div></div>`;st.append(e);
 const ok=m=>m===me&&e.isConnected,lit=a=>$$('[data-i]',e).forEach(x=>x.classList.toggle('on',a.includes(+x.dataset.i))),note=t=>$('.pyn',e).textContent=t||(mem?'这一块要记住：'+mem:'');
 const one=async i=>{const m=++me;note();lit([i]);if(!await play('py_'+B[i][2])||!ok(m))return;await wait(250);if(ok(m))lit([]);};
 const teach=async()=>{const m=++me;note();for(const i of all){lit([i]);if(!await play('py_'+B[i][2])||!ok(m))return;await wait(300);if(!ok(m))return;}lit(all);if(!await play(key)||!ok(m))return;lit([]);note('轮到你读');await wait(2500);if(!ok(m))return;note();lit(all);if(await play(key)&&ok(m))lit([]);};
 const off=()=>{me++;hush();e.remove();};
 e.onclick=x=>{const b=x.target.closest('button');if(b?.dataset.i)return one(+b.dataset.i);if(b?.matches('.spk'))return teach();if(b){off();return rec();}if(!x.target.closest('#pyc'))off();};note();teach();}
function pan(o){// id 编号；en 要读的；key 原音；y 位置；nx 下一个写什么；next；talk(v) 原音在响；paint(ws) 哪些词没读对
 $('.pn')?.remove();$('.pv0')?.remove();$('.au')?.remove();const r=run,e=document.createElement('div');e.className='pn';e.style.top=o.y+'px';st.append(e);let dead=false,rec=false,n=0;const live=()=>r===run&&!dead&&e.isConnected;
 const row=(s,msg,k)=>{const d=S.q[o.id];e.innerHTML=(s==null?'':`<div class="sts pop0">${[0,1,2].map(i=>A.star.replace('<svg',`<svg class="${i<s?'':'z'}"`)).join('')}</div>`)+`<p class="${s==null?'s':''}">${msg||''}</p>`+(o.noSpk?'':`<button type="button" class="spk" aria-label="听原音">${A.I.spk}</button>`)+`<button type="button" class="mic ${k||''}" aria-label="${k==='rec'?'读完了':'录音'}">${A.I.mic}</button>`+(k==='rec'?`<div class="wav on">${WAV}</div>`:(OWN[o.id]?`<button type="button" class="spk own" aria-label="听自己读的">${A.I.tri}</button>`:'')+(d&&!k?`<button type="button" class="go nxt">${o.nx||'下一个'}</button>`:''))+(o.py?`<button type="button" class="pyb${OOPS[o.id]>1?' pls':''}">${PYI}拼一拼</button>`:'');
  const q=c=>$(c,e);if(!o.noSpk)$('.spk:not(.own)',e).onclick=()=>say();q('.mic').onclick=()=>rec?MIC.stop():go();if(q('.own'))q('.own').onclick=async x=>{const b=x.currentTarget,m=++n;rest0();b.classList.add('on');await MIC.own(OWN[o.id]);if(live()&&m===n)b.classList.remove('on');};if(q('.nxt'))q('.nxt').onclick=()=>o.next();if(q('.pyb'))q('.pyb').onclick=()=>{n++;OOPS[o.id]=0;rest0();idle();spellCard(o.py,()=>{if(live())go();});};};
 const rest0=()=>{hush();MIC.kill();o.talk?.(false);if(rec){rec=false;idle();}};
 const idle=msg=>{const d=S.q[o.id];if(d){o.paint?.(d.d?.ws);row(d.d?.n??null,msg||(d.d?.n==null?'读过了，可以再读一次':'可以再读一次，也可以往下走'));}else{o.paint?.();row(null,msg||'点话筒，读给我听');}};
 const say=async()=>{const m=++n;shut();rest0();if(!SND[o.key]){tip('这一句的声音还没录好，先自己读一读');$('.mic',e)?.classList.add('pls');return;}$('.spk',e)?.classList.add('pls');o.talk?.(true);const ok=await play(o.key);if(!live())return;o.talk?.(false);if(m!==n)return;$('.spk',e)?.classList.remove('pls');if(!ok)return;if(!S.q[o.id]){if(S.au&&auto)go();else $('.mic',e).classList.add('pls');}};
 const go=()=>{n++;ctx();shut();hush();o.talk?.(false);auto=true;o.paint?.();row(null,'正在打开话筒','busy');MIC.start(o.en,{score:o.score,err:t=>{rec=false;if(live())idle(t);},on(){if(!live())return MIC.kill();rec=true;row(null,'请读，读完停一下就好','rec');},busy(){rec=false;if(live())row(null,'正在听你读的','busy');},
  end({url,none,s}){rec=false;if(!live())return;if(o.py&&!none&&s)OOPS[o.id]=s.star<2?(OOPS[o.id]||0)+1:0;const hint=OOPS[o.id]>1&&'点“拼一拼”，听听每个音';if(none||s&&!s.star)return idle(!none&&hint||'没听清，靠近一点再读一遍');if(OWN[o.id])URL.revokeObjectURL(OWN[o.id]);OWN[o.id]=url;
   if(!s){S.save(o.id,1,{n:null},o.en);row(null,'录好了，听听自己读的');return play('_right');}
   S.save(o.id,s.star,{n:s.star,ws:s.words},o.en);o.paint?.(s.words);row(s.star,hint?hint:s.star===3?'太棒了！':s.words?.some(x=>x<0)?o.one?'再听一遍，再读一次':'红色的词再读一次':'不错，再读一次会更好');o.done?.();
   if(s.star>1)play('_right').then(k=>{if(k&&live()&&S.au&&s.star===3&&!gl){const m=n;later(800,()=>{if(live()&&m===n&&!gl)o.next();});}});}});};
 PAN={rest(){n++;rest0();},kill(){dead=true;e.remove();$('#py')?.remove();}};idle();
 const au=document.createElement('button');au.type='button';au.className='au';au.setAttribute('aria-pressed',S.au);const lab=()=>au.textContent='自动录音 '+(S.au?'开':'关');lab();au.onclick=()=>{S.setAu(!S.au);au.setAttribute('aria-pressed',S.au);lab();};st.append(au);
 if(!HOST||HOST.eye){const b=document.createElement('button');b.type='button';b.className='pv0';b.textContent='家长：不说话看一遍';b.onclick=()=>{n++;rest0();const k=o.en.split(/\s+/).length;o.paint?.(Array.from({length:k},(_,i)=>k>1&&i===k-1?-1:2));row(2,k>1?'示例：红色的词再读一次':'示例，不记分');const x=document.createElement('button');x.className='go nxt';x.textContent=o.nx||'下一个';x.onclick=()=>o.next();if(!$('.nxt',e))e.append(x);};st.append(b);}
 if(!S.q[o.id]&&AC)later(o.wait||700,()=>{if(live()&&!n&&SND[o.key])say();});return PAN;}
const WAV=[0,.1,.25,.15,.3,.05,.2].map(d=>`<i style="animation-delay:-${d}s"></i>`).join('');
// 1 首页：站在地球上，一站一站走
function home(){const R=640,CY=1100;let at0=0;const D=23,fin=S.stamp,wn=undone(WI),tn=undone(TI),bn=undone(BI),any=Object.keys(S.q).length;
 const stops=STOP.map((s,i)=>`<g class="s" data-i="${i}" transform="rotate(${i*D} 640 ${CY})"><g class="g" transform="translate(640 ${CY-R+4})"><g transform="scale(${i&&i<4?.86:i?.95:1.12})">${M[s[0]]()}</g></g>${fin&&!i?`<g transform="translate(730 ${CY-R-150})"><circle r="27" fill="#4aa35a" stroke="#fffdf6" stroke-width="5"/>${l('M-12 1L-3 10L13-9',7,'#fff')}</g>`:''}</g>`).join('');
 const part=(L,all)=>{const n=L.filter(i=>S.q[i]).length;return!n?all:n===L.length?'<small class="k">做完了</small>':`做到 ${n}/${L.length}`;},sm=(L,all)=>{const x=part(L,all);return x[0]==='<'?x:`<small>${x}</small>`;};
 st.innerHTML=svg(big('#dff1fb')+cloud(250,250,.8)+cloud(1080,150,.9)+cloud(930,250,.5)+`<circle cx="640" cy="${CY}" r="${R}" fill="#8ccbe8" stroke="${K}" stroke-width="5"/>`+`<g id="gl">${[0,46,92,138,-46].map(a=>`<g transform="rotate(${a} 640 ${CY})"><path d="M470 482Q560 464 640 463Q740 464 822 487Q850 540 780 560Q700 540 640 580Q560 640 500 570Q440 540 470 482Z" fill="#a9d98b" stroke="#7fb866" stroke-width="4"/></g>`).join('')}${stops}</g><path d="M120 330Q300 90 520 200" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`)
 +`<div class="pl" style="left:392px;top:112px;cursor:default"><div>${A.planeB}<div class="who">${who('happy')}</div>${A.planeF}</div></div>
 <div class="pill" style="left:640px;top:26px;--c:#a34b1e">环球旅行　<b>Meeting new people</b></div>${btn('bk','bk','返回')}<div id="pt" aria-label="得到的积分">${A.star}${S.pts}</div><div class="pill" id="nm" style="left:640px;top:466px"></div>
 <div class="tk">${[['w','单词',sm(WI,'10 个'),1],['t','课文',sm(TI,'23 句'),2],['b','绘本',sm(BI,'8 页'),3]].map(([k,n,m,j])=>`<button type="button" data-j="${j}">${A.step[k]}<span>${n}${m}</span></button>`).join('<i></i>')}</div><button type="button" class="go" id="st0" style="left:640px;top:632px;transform:translateX(-50%)"></button>`+(!HOST&&any?`<button type="button" class="pv0" id="rs" style="left:auto;right:26px">试用：从头再来</button>`:'');
 const go1=j=>{ctx();j===1?show(1,Math.max(0,wn)):j===2?show(2,Math.max(0,tn)):show(3,Math.max(0,bn));},onward=()=>{ctx();wn>=0?go1(1):tn>=0?go1(2):fin?show(4):bn>=0?go1(3):show(4);};
 const turn=i=>{at0=i;$('#gl').style.transform=`rotate(${-i*D}deg)`;$$('#gl .s').forEach(e=>e.classList.toggle('on',+e.dataset.i===i||fin&&e.dataset.i==='0'));$('#nm').innerHTML=`<b>${STOP[i][1]}</b>　${STOP[i][2]}`;const b=$('#st0'),open=!i;b.textContent=!open?i===1&&fin?'明天出发':'还没到这一站':fin?'看看印章':!must()?bn>=0?'去读绘本':'去盖章':any?'接着走':'出发';b.style.background=open?'':'#c9b796';b.style.textShadow=open?'':'none';$('.tk').style.visibility=open?'':'hidden';};
 turn(0);$$('#gl .s').forEach(e=>e.onclick=()=>turn(+e.dataset.i));$('#st0').onclick=()=>{if(!at0)onward();};$$('.tk button').forEach(b=>b.onclick=()=>go1(+b.dataset.j));
 if($('#rs'))$('#rs').onclick=()=>{S.reset();show(0);};}
// 2 单词：第 p0 步，共 30 步。四个国家一页；后面六个词三个一页，分两页
const pic2=k=>{const[c,b]={teacher:['#fdebc8',()=>o('M132 22H300V150H132Z','#4f8f6a',5)+`<text x="216" y="104" text-anchor="middle" font-family="Andika,system-ui" font-weight="700" font-size="54" fill="#fff">ABC</text>`+bk('m',84,232,206,.5)],student:['#dff1fb',()=>f('M0 172H316V230H0Z','#cfe8b0')+bk('z3',92,232,212,.62)+bk('a3',186,232,194,.62)]}[k]||['#f1f8fc',()=>WP[k].replace('<svg ',`<svg x="${k==='from'?10:26}" y="14" width="${k==='from'?226:264}" height="202" `)];return`<svg x="-158" y="-175" width="316" height="230" viewBox="0 0 316 230"><rect width="316" height="230" fill="${c}"/>${b()}</svg><rect x="-158" y="-175" width="316" height="230" rx="12" fill="none" stroke="${K}" stroke-width="3.500"/>`;};
function words(p0=0){const g0=STEP[p0].g,G=GR[g0],ORD=G.ids,fly=!g0,HX=fly?515:565,HY=fly?538:546;let p=-1,busy=false,miss=0,own=0,g=null,sy=0;
 // 每个图的中心
 const C=ORD.map((_,i)=>fly?[G.x[i],332]:[640+(i-1)*362,300]);
 const land0=`<ellipse cy="26" rx="138" ry="32" fill="#5fb0d6" opacity=".55"/><path d="M-130 12Q-120-14-60-12H60Q120-14 130 12Q110 40 0 40T-130 12Z" fill="#f7dfa6" stroke="${K}" stroke-width="4"/><path d="M-108 4Q-90-12-50-12H50Q92-12 108 4Q60 20 0 18T-108 4Z" fill="#a9d98b"/>`;
 const isl=(k,i)=>`<g class="isl" data-k="${k}">`+(fly?`<g transform="translate(${C[i][0]} 412)"><ellipse class="hl" cy="14" rx="160" ry="46" fill="#ffe08a"/>${land0}<g transform="translate(0 4)">${M[k]()}</g><rect x="-130" y="-240" width="260" height="280" fill="transparent"/></g>`:`<g transform="translate(${C[i][0]} ${C[i][1]})"><rect class="hl" x="-181" y="-198" width="362" height="394" rx="32" fill="#ffb91f"/><rect x="-171" y="-188" width="342" height="374" rx="24" fill="#fffdf6" stroke="${K}" stroke-width="4.500"/>${pic2(k)}</g>`)+'</g>';
 const spell=w=>{let n=0;return w[4].split('|').map(x=>x==='the '?x:`<em class="y${n++%2}">${x}</em>`).join('');};
 const bgd=fly?big('#e6f5fc')+cloud(330,110,.5)+cloud(1130,110,.7)+`<path d="M-1200 300H2500V1700H-1200Z" fill="#a5d8ee"/>`+l('M70 610q20-10 40 0M1140 620q20-10 40 0M330 690q20-10 40 0M1000 680q20-10 40 0',5,'#dff3fb'):big('#e6f5fc')+f('M-1200 340H2500V1700H-1200Z','#cfe8b0')+f('M-1200 556H2500V1700H-1200Z','#f7e3bb');
 st.innerHTML=svg(bgd+ORD.map(isl).join(''))+nav()+`<div class="pill" style="left:640px;top:14px"></div><div class="cnt"></div>${ORD.map((k,i)=>`<div class="wl${fly?'':' big'}" data-k="${k}" style="left:${C[i][0]}px;top:${fly?454:C[i][1]+58}px"><b>${spell(W[k])}</b><span>${W[k][2]}</span></div>`).join('')}
 <button type="button" class="spk" id="sk" aria-label="再听一遍" style="left:792px;top:590px;width:104px;height:104px;background:#ffd36b">${A.I.spk}</button>${fly?`<div class="pl mv" id="pl"><div>${A.planeB}<div class="who">${who()}</div>${A.planeF}</div></div>`:`<div class="pl mv hero" id="pl"><div><div class="who">${who()}</div></div></div>`}`;
 const pl=$('#pl'),sk=$('#sk'),lab=k=>$(`.wl[data-k=${k}]`),put=(x,y,sm)=>{pl.classList.add('mv');pl.classList.toggle('sm',!!sm);pl.style.left=x+'px';pl.style.top=y+'px';},hov=k=>{const[x,y]=C[ORD.indexOf(k)];fly?put(x-125,40,1):put(x+38,y-79,1);};
 const quiet=()=>{sy++;hush();};
 // 听音选词没选之前读两遍；一选或一拖就停，选完不再读
 const say=async()=>{const t=own,y=++sy,ok=()=>t===own&&y===sy&&pl.isConnected,k=W[STEP[p].k][3];if(!await play(k)||!ok())return;await wait(1100);if(ok()&&!busy&&!g)play(k);};
 const at2=(ms,fn)=>{const t=own;later(ms,()=>t===own&&!busy&&!g&&fn());};
 const set=q=>{if(q<0)return show(0);if(!STEP[q])return end();if(STEP[q].g!==g0)return show(1,q);own++;hush();shut();const{b,k,i,n}=STEP[q];p=q;busy=false;miss=0;PAN?.kill();PAN=null;$('.go.end')?.remove();$('.au')?.remove();$('.pv0')?.remove();
  $('.pill').textContent=['先认一认，跟着读',fly?'听一听，把飞机开过去':'听一听，把汤圆送过去','单词收起来了，再听一听'][b];$('.cnt').innerHTML=`${['单词跟读','听音选词 第 1 遍','听音选词 第 2 遍'][b]}<b>${n}<i>/${NW}</i></b>`;
  $$('.isl').forEach(e=>e.classList.remove('ov','bad'));ORD.forEach((x,m)=>{const e=lab(x);e.classList.toggle('now',!b&&m===i);e.classList.toggle('off',!b&&m>i);e.classList.toggle('hid',b===2);});
  sk.style.display=b?'':'none';pl.style.cursor=b?'':'default';pl.style.zIndex=b?'':7;
  if(b){put(HX,HY);sk.classList.add('pls');if(AC)at2(900,say);}else{hov(k);$(`.isl[data-k=${k}]`).classList.add('ov');pan({py:k,id:sid(STEP[q]),en:W[k][1],key:W[k][3],y:fly?592:590,one:1,next:()=>set(p+1),wait:900});}};
 const end=()=>{put(HX,HY);ORD.forEach(x=>lab(x).classList.remove('hid','now','off'));$$('.isl').forEach(e=>e.classList.remove('ov'));sk.style.display='none';$('.pill').textContent='10 个单词都走完了';own++;const b=document.createElement('button');b.className='go end pop0';b.style.cssText='left:800px;top:602px';b.textContent='去学课文';b.onclick=()=>show(2,Math.max(0,undone(TI)));st.append(b);if(S.au)later(2600,()=>b.isConnected&&b.click());};
 sk.onclick=()=>{ctx();if(!busy)say();};
 const land=async k=>{if(busy||!STEP[p]?.b)return;ctx();busy=true;quiet();const t=own,E=$(`.isl[data-k=${k}]`),K0=STEP[p].k,ok=()=>t===own&&pl.isConnected;$$('.isl').forEach(e=>e.classList.remove('ov'));
  if(k!==K0){E.classList.add('bad');put(HX,HY);await play('_wrong');if(!ok())return;await play('_oou');if(!ok())return;E.classList.remove('bad');miss++;lab(K0).classList.remove('hid');if(STEP[p].b>1||miss>1)$(`.isl[data-k=${K0}]`).classList.add('ov');busy=false;at2(700,say);return;}
  hov(k);pl.style.zIndex=7;lab(k).classList.remove('hid');lab(k).classList.add('now');S.save(sid(STEP[p]),miss?1:2,1,W[k][1]);await play('_right');if(!ok())return;await wait(900);if(!ok())return;lab(k).classList.remove('now');set(p+1);};
 const near=(x,y)=>{let b=null,m=fly?175:220;C.forEach(([X,Y],i)=>{const d=Math.hypot(x-X,(y-Y)*(fly?.6:.9));if(d<m){m=d;b=ORD[i];}});return b;};
 $$('.isl').forEach(e=>e.onclick=()=>land(e.dataset.k));$$('.wl').forEach(e=>e.onclick=()=>land(e.dataset.k));
 pl.onpointerdown=e=>{if(busy||!STEP[p]?.b)return;const k=st.getBoundingClientRect().width/1280;g={x:e.clientX,y:e.clientY,k};pl.setPointerCapture(e.pointerId);pl.classList.remove('mv');pl.classList.add('dr');};
 pl.onpointermove=e=>{if(!g)return;const x=HX+(e.clientX-g.x)/g.k,y=HY+(e.clientY-g.y)/g.k;if(!g.q&&Math.hypot(x-HX,y-HY)>5){g.q=1;quiet();}pl.style.left=x+'px';pl.style.top=y+'px';g.t=near(x+(fly?125:75),y+(fly?90:82));$$('.isl').forEach(q=>q.classList.toggle('ov',q.dataset.k===g.t));};
 pl.onpointerup=pl.onpointercancel=()=>{if(!g)return;const t=g.t;g=null;pl.classList.remove('dr');t?land(t):put(HX,HY);};
 $('#pv').onclick=()=>set(p-1);$('#nx').onclick=()=>STEP[p+1]?set(p+1):show(2,0);put(HX,HY);set(p0);}
// 3 课文：谁说话谁张嘴，听一句读一句
function talk(n=0){const{b,x,bg,set,i,q:[w,en,zh,k]}=T[n],left=w==='z'&&set==='kids'||w==='t'||w==='m';
 const yard=()=>big('#e6f5fc')+cloud(170,150,.8)+cloud(1100,130,.7)+at(640,455,1.9,`<g opacity=".5">${M.school()}</g>`)+f('M-1200 452H2500V1700H-1200Z','#cfe8b0')+f('M520 452H760L980 1700H300Z','#f7e3bb'),room=()=>big('#fdebc8')+o('M422 262H862V446H422Z','#4f8f6a',7)+['cn','uk','ca','usa'].map((k,i)=>at(482+i*106,440,.57,M[k]())).join('')+f('M-1200 500H2500V1700H-1200Z','#e2bd84')+f('M-1200 500H2500V510H-1200Z','#c99a5c');
 // 人物半身像，下面用矮墙（操场）或讲台（教室）挡住腰
 const P=(id,a)=>`<g class="kid" id="k${id}">${bk(...a)}</g>`,B0=562;
 const wall=bg==='yard'?f('M-1200 550H2500V1700H-1200Z','#f1d9a6')+f('M-1200 550H2500V562H-1200Z','#fdf0cf')+f('M-1200 562H2500V567H-1200Z','#d9b878'):f('M-1200 550H2500V1700H-1200Z','#d6a86c')+f('M-1200 550H2500V562H-1200Z','#e9c48d')+f('M-1200 562H2500V567H-1200Z','#b98848');
 // Let's talk 前三句是课本第一幅图的动作，后三句是第二幅图的动作
 const act={kids:()=>i<3?P('z',['z1',330,B0,328])+P('a',['a1',930,B0,284]):P('z',['z2',320,B0,328])+P('a',['a2',930,B0,300]),ask:()=>P('z',['q',930,B0,320]),miss:()=>P('m',['m',270,B0,334,.56])+P('a',['a3',925,B0,300,.62])+P('z',['z3',1085,B0,326,.62]),sing:()=>P('a',['a1',840,B0,262])+P('z',['z1',1060,B0,300,1,1])}[set]()+wall;
 const tx=left?set==='miss'?300:350:set==='miss'?915:920;
 st.innerHTML=svg((bg==='yard'?yard():room())+act)+(set==='ask'||set==='sing'?`<div class="who" id="kt" style="--w:236px;left:222px;top:316px">${who(set==='sing'?'happy':'smile')}</div>`:'')
  +nav()+`<div class="pill" style="left:640px;top:14px;--c:#a34b1e"><b>${b}</b>${x?'　'+x:''}</div><div class="cnt">全文跟读<b>${n+1}<i>/${T.length}</i></b></div><div class="bub" id="bu" style="top:88px"><p>${word(en)}</p><small>${zh}</small><svg viewBox="0 0 52 38"><path d="M4 0L${left?8:44} 34L48 0Z" fill="#fffdf6"/><path d="M4 3L${left?8:44} 34L48 3" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg></div>`;
 const B=$('#bu'),bw=B.offsetWidth,cx=Math.max(110+bw/2,Math.min(1170-bw/2,left?430:850));B.style.left=cx+'px';B.style.setProperty('--t',Math.max(60,Math.min(bw-60,tx-(cx-bw/2)))+'px');
 const kid=$('#k'+w),step=m=>m<0?show(1,STEP.length-1):m<T.length?show(2,m):show(3,Math.max(0,undone(BI)));
 pan({id:TI[n],en,key:k,y:586,nx:n<T.length-1?'下一句':'去读绘本',next:()=>step(n+1),talk:v=>kid.classList.toggle('tk1',v),paint:ws=>$$('#bu .w').forEach((e,i)=>e.classList.toggle('r',ws?.[i]===-1))});
 $('#pv').onclick=()=>step(n-1);$('#nx').onclick=()=>step(n+1);}
// 4 绘本：一页一句，两页一个跨页，没轮到的那页变淡。最后是“说一说”
const flag=(k,x,y,h)=>{const[,,w,H]=BK['f'+k][0],W=h*w/H;return bk('f'+k,x,y,h)+`<rect x="${x-W/2}" y="${y-h}" width="${W}" height="${h}" fill="none" stroke="${K}" stroke-width="3"/>`;};
function book(n=0){if(n>=BOOK.length)return chat();const sp=n>>1,sh=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="10" fill="${K}" opacity=".18"/>`;
 // 每页画在 500×384 里；汤圆另外放，t 是 [左, 上, 宽, 表情]
 const ask=(k,t)=>({b:bk('s'+k,250,320,453)+f('M0 300H500V384H0Z','#f7e3bb')+f('M0 300H500V307H0Z','#e0c38e')+flag(k,88,92,64)+sh(350,362,66)+at(350,360,.95,A.bag())+o('M300 122Q300 84 340 84H400Q440 84 440 122Q440 160 400 160H384L372 180L362 160H340Q300 160 300 122Z','#fffdf6')+`<text x="370" y="141" text-anchor="middle" font-family="Andika,system-ui" font-weight="700" font-size="50" fill="#d9480f">?</text>`,t});
 const PG=[()=>({b:big('#dff1fb')+cloud(80,66,.5)+cloud(440,56,.45)+at(320,268,1.35,M.school())+f('M0 264H500V384H0Z','#cfe8b0')+f('M280 264H360L420 384H210Z','#f7e3bb')+sh(400,362,80)+at(400,360,1.1,A.bag()),t:[110,214,150,'happy']}),
  ()=>({b:big('#fdebc8')+f('M0 296H500V384H0Z','#e2bd84')+f('M0 296H500V304H0Z','#c99a5c')+sh(140,370,70)+at(140,368,.95,A.bag())+c(325,262,8,'#fffdf6',3.5)+c(308,238,12,'#fffdf6',3.5)+o('M110 214Q52 208 56 158Q24 112 74 86Q92 32 156 42Q208 4 270 34Q350 8 384 56Q446 66 436 122Q464 182 402 200Q360 238 288 218Q200 240 110 214Z','#fffdf6')+[['uk',131],['ca',209],['usa',287],['cn',365]].map(([k,x])=>at(x,186,.43,M[k]())).join(''),t:[305,234,138,'smile']}),
  ()=>ask('uk',[110,206,150,'smile']),()=>ask('ca',[110,206,150,'smile']),()=>ask('usa',[110,206,150,'smile']),()=>ask('cn',[110,206,150,'happy']),
  ()=>({b:big('#ffe9b8')+Array.from({length:12},(_,i)=>f('M250 200L-40-420H40Z','#fff5d6',`transform="rotate(${i*30} 250 200)" opacity=".75"`)).join('')+f('M0 306H500V384H0Z','#f2b98a')+f('M0 306H500V313H0Z','#d99a68')+at(108,312,.98,M.cn())+sh(402,364,80)+at(402,362,1.1,A.bag())+l('M424 262Q446 276 440 300',4)+o('M404 296H476V350H404Z','#fffdf6',3.5)+flag('cn',440,343,40),t:[176,200,156,'happy']}),
  ()=>({b:big('#dff1fb')+cloud(90,60,.5)+at(250,262,1.25,`<g opacity=".55">${M.school()}</g>`)+f('M0 260H500V384H0Z','#cfe8b0')+bk('z1',352,384,290,1,1)+sh(222,374,58)+at(222,372,.82,A.bag())+f('M126 92C112 66 74 82 88 112Q98 132 126 150Q154 132 164 112C178 82 140 66 126 92Z','#ef6a62'),t:[44,214,146,'happy']})];
 const L=PG[sp*2](),R=PG[sp*2+1](),pg=(x,p,id)=>`<svg x="${x}" y="104" width="500" height="384" viewBox="0 0 500 384"><clipPath id="${id}"><rect width="500" height="384" rx="14"/></clipPath><g clip-path="url(#${id})">${p.b}</g></svg>`,ty=(x,[a,b,w,m])=>`<div class="who" style="--w:${w}px;left:${x+a}px;top:${104+b}px">${who(m)}</div>`;
 st.innerHTML=svg(big('#fef6e4')+f('M-1200 600H2500V1700H-1200Z','#e2bd84')+f('M-1200 600H2500V610H-1200Z','#c99a5c')+`<path d="M96 88H1184Q1196 88 1196 100V582Q1196 594 1184 594H96Q84 594 84 582V100Q84 88 96 88Z" fill="#c2603c" stroke="${K}" stroke-width="5"/>`+o('M640 84H1168Q1180 84 1180 96V570Q1180 580 1168 580H640Z','#fffdf6')+o('M640 84H112Q100 84 100 96V570Q100 580 112 580H640Z','#fffdf6')+`<g transform="translate(0 -8)">${pg(120,L,'pa')}${pg(660,R,'pb')}</g><path d="M612 86H668V578H612Z" fill="url(#gt)"/><defs><linearGradient id="gt"><stop offset="0" stop-color="#5a3d28" stop-opacity="0"/><stop offset=".5" stop-color="#5a3d28" stop-opacity=".28"/><stop offset="1" stop-color="#5a3d28" stop-opacity="0"/></linearGradient></defs>`)
 +`<div style="position:absolute;inset:0;top:-8px;pointer-events:none">${ty(120,L.t)}${ty(660,R.t)}</div>`+nav()+`<div class="pill" style="left:640px;top:14px;--c:#a34b1e"><b>The Red Bag</b></div><div class="cnt">绘本<b>${n+1}<i>/8</i></b></div>`
 +[0,1].map(i=>`<div class="bt${n%2===i?' cur':''}" style="left:${i?665:125}px;top:496px">${word(BOOK[sp*2+i])}</div>`).join('')+`<div id="dm" style="top:87px;height:491px;left:${n%2?'102px':'640px'}"></div>`;
 $$('.bt .w').forEach(e=>{if(/^(red|bag)\b/.test(e.textContent)&&!n)e.classList.add('nw');});
 const go=m=>m<0?show(2,T.length-1):show(3,m);
 pan({id:'bk'+n,en:BOOK[n],key:'b'+(n+1),y:597,nx:n<7?'下一句':'说一说',next:()=>go(n+1),paint:ws=>$$('.bt.cur .w').forEach((e,i)=>e.classList.toggle('r',ws?.[i]===-1))});
 const zb=document.createElement('button'),zh=()=>{zb.setAttribute('aria-pressed',S.zh);zb.textContent=S.zh?'收起翻译':'翻译';const c=$('.bt.cur');$('.zh',c)?.remove();c.classList.toggle('tz',S.zh);if(S.zh)c.insertAdjacentHTML('beforeend',`<div class="zh">${BOOKZH[n]}</div>`);};zb.type='button';zb.className='zb';zb.onclick=()=>{S.setZh(!S.zh);zh();};st.append(zb);zh();
 $('#dm').onclick=()=>go(n%2?n-1:n+1);$('#pv').onclick=()=>go(n-1);$('#nx').onclick=()=>go(n+1);skip();}
const skip=()=>{const b=document.createElement('button');b.type='button';b.className='pv0';b.style.cssText='bottom:52px;left:auto;right:26px;font-size:24px';b.textContent='先去盖章';b.onclick=()=>show(4);st.append(b);};
// 说一说：汤圆问，孩子说自己从哪里来。说出 I'm from 加一个地方就行，不规定说哪里
function chat(){st.innerHTML=svg(big('#fdebc8')+['cn','uk','ca','usa'].map((k,i)=>at(560+i*170,430,.86,M[k]())).join('')+f('M-1200 440H2500V1700H-1200Z','#e2bd84')+f('M-1200 440H2500V450H-1200Z','#c99a5c')+at(440,560,.8,A.bag()))+`<div class="who" style="--w:230px;left:170px;top:300px">${who()}</div>`+nav()+`<div class="pill" style="left:640px;top:14px;--c:#a34b1e">说一说</div>
 <div class="bub" id="bu" style="top:88px;left:420px;--t:70px"><p>${word('Where are you from?')}</p><small>你来自哪里？说说你自己</small><svg viewBox="0 0 52 38"><path d="M4 0L8 34L48 0Z" fill="#fffdf6"/><path d="M4 3L8 34L48 3" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg></div><div class="frm" style="left:800px;top:474px">${word("I'm from")}<i></i>.</div>`;
 const fit1=a=>{const t=' '+a.join(' | ').toLowerCase().replace(/[^a-z' |]/g,'')+' ',me=/ (i'm|im|i am) /.test(t),fr=/ from /.test(t),pl=/ from (the )?[a-z]{2,}/.test(t),k=me+fr+pl;return{star:k,p:k/3,words:[me?2:-1,fr?2:-1]};};
 pan({id:'sy0',en:"I'm from",key:'v2',y:586,nx:'去盖章',next:()=>show(4),score:fit1,paint:ws=>$$('.frm .w').forEach((e,i)=>e.classList.toggle('r',ws?.[i]===-1))});
 $('#pv').onclick=()=>show(3,7);$('#nx').onclick=()=>show(4);skip();}
// 5 护照盖章
function pass(){const left=must(),had=S.stamp,lw=NO.filter((_,i)=>['wd','ear','er'].some(g=>!S.q[g+i])).length,lt=TI.filter(i=>!S.q[i]).length,lack=`还差：${[lw&&`单词 <b>${lw}</b> 个`,lt&&`课文 <b>${lt}</b> 句`].filter(Boolean).join('、')}`;const mk=`<g id="mk" transform-origin="850px 330px"><g transform="translate(850 330) rotate(-12)" fill="none" stroke="#c0392b"><circle r="118" stroke-width="8"/><circle r="104" stroke-width="3"/><path d="M-100-34H100M-100 44H100" stroke-width="3"/><g stroke="none" fill="#c0392b" text-anchor="middle" font-family="Andika,system-ui" font-weight="700"><text y="21" font-size="52">SCHOOL</text><text y="-52" font-size="25">Unit 1</text><text y="78" font-size="25" font-family="LXGW WenKai Screen,Kaiti SC">学校到了</text></g></g></g>`;
 st.innerHTML=svg(big('#fef6e4')+f('M-1200 560H2500V1700H-1200Z','#e2bd84')+f('M-1200 560H2500V570H-1200Z','#c99a5c')+`<ellipse cx="620" cy="594" rx="420" ry="18" fill="${K}" opacity=".16"/>`+o('M208 104H1012Q1028 104 1028 120V572Q1028 588 1012 588H208Q192 588 192 572V120Q192 104 208 104Z','#2b6a9e',5)+o('M610 118H1000Q1012 118 1012 130V562Q1012 574 1000 574H610Z','#fffdf6')+o('M610 118H220Q208 118 208 130V562Q208 574 220 574H610Z','#fffdf6')
  +l('M610 118V574',4,'#d8c6a3')+`<rect x="252" y="196" width="150" height="176" rx="12" fill="#dff1fb" stroke="${K}" stroke-width="4"/><text x="409" y="166" text-anchor="middle" font-family="Andika" font-weight="700" font-size="34" fill="#2b6a9e">PASSPORT</text>`
  +`<g font-family="Andika" fill="#4a3222"><text x="424" y="236" font-size="22" fill="#8a7360">Name</text><text x="424" y="270" font-size="32" font-weight="700">Tangyuan</text><text x="424" y="322" font-size="22" fill="#8a7360">From</text><text x="424" y="356" font-size="32" font-weight="700">China</text></g>`
  +`<text x="409" y="402" text-anchor="middle" font-family="LXGW WenKai Screen,Kaiti SC" font-size="24" fill="#7a604b">一周 7 个章，每天一个</text>`+STOP.map((s,i)=>{const x=276+(i%4)*89,y=448+(i>3?80:0),on=!i;return`<circle cx="${x}" cy="${y}" r="33" fill="${on?'#ffe9a8':'#fbf1da'}" stroke="${on?'#e8a33a':'#cbb48f'}" stroke-width="${on?5:3.5}" ${on?'':'stroke-dasharray="7 7"'}/><g opacity="${on?1:.4}" transform="translate(${x} ${y+20}) scale(${i&&i<4?.19:.24})">${M[s[0]]()}</g><circle cx="${x-27}" cy="${y-23}" r="13" fill="${on?'#c2603c':'#b9a27e'}"/><text x="${x-27}" y="${y-16}" text-anchor="middle" font-family="Andika,system-ui" font-weight="700" font-size="20" fill="#fff">${i+1}</text>`;}).join('')+`<circle id="ck" cx="276" cy="448" r="35" fill="none" stroke="#c0392b" stroke-width="0"/>`
  +`<circle cx="850" cy="330" r="120" fill="none" stroke="#d8c6a3" stroke-width="4" stroke-dasharray="12 12" id="dh"/>`+(left?`<text id="dt" x="850" y="322" text-anchor="middle" font-family="LXGW WenKai Screen,Kaiti SC" font-size="30" fill="#a08a68"><tspan>今天的章</tspan><tspan x="850" dy="40">盖在这里</tspan></text>`:'')+mk)
 +`<div class="who" style="--w:122px;left:266px;top:228px">${who('happy')}</div>`+nav(1,0)
 +`<div class="pill" style="left:610px;top:28px;--c:#a34b1e">今天做完了，把印章拖到圆圈里</div><div id="sp" class="pls" role="button" tabindex="0" aria-label="盖章"><svg viewBox="0 0 170 240">${o('M66 96H104V150H66Z','#c98a4b')}${c(85,58,50,'#c98a4b',5)}${l('M58 40Q68 24 86 24',7,'#e8b57c')}${o('M22 150H148Q156 150 156 160V196H14V160Q14 150 22 150Z','#e0704f',5)}${o('M22 196H148V212H22Z','#c0392b',5)}</svg></div><div id="sm"></div>`;
 const sp=$('#sp');let dn=false,g=null;
 const hit=async()=>{if(dn)return;dn=true;sp.classList.remove('pls');sp.style.left='765px';sp.style.top='110px';await wait(360);sp.style.transform='translateY(16px)';$('#mk').classList.add('on');$('#dh').remove();$('#dt')?.remove();$('#ck').setAttribute('stroke-width',6);const r=run;await wait(170);if(r!==run)return;sp.style.transform='';sp.style.left='1066px';sp.style.top='330px';play('_right');if(!left&&!had)S.seal();$('.pill').textContent=left?'盖好的样子（示例，没有记下来）':'今天的章盖好了';
  fin();};
 const got=Object.values(S.q).reduce((a,x)=>a+(x.g||0),0),fin=()=>{$('#sm').innerHTML=`<div class="pill pop0" style="left:470px;top:616px;font-size:34px;display:flex;align-items:center;gap:10px;--c:#a34b1e">${left?lack:`这一站得了 <svg viewBox="0 0 60 60" width="40">${A.star.slice(A.star.indexOf('>')+1)} <b>${got}</b> 积分`}</div><button type="button" class="go" style="left:800px;top:606px">${left?'接着做':'完成'}</button>`;$('#sm .go').onclick=()=>{if(left){const w=undone(WI);w>=0?show(1,w):show(2,undone(TI));}else show(0);};};
 $('#pv').onclick=()=>show(3,8);

 sp.onpointerdown=e=>{if(dn)return;g={x:e.clientX,y:e.clientY,k:st.getBoundingClientRect().width/1280,m:0};sp.setPointerCapture(e.pointerId);sp.classList.remove('pls');sp.style.transition='none';};
 sp.onpointermove=e=>{if(!g)return;const x=(e.clientX-g.x)/g.k,y=(e.clientY-g.y)/g.k;g.m=Math.max(g.m,Math.hypot(x,y));g.X=1000+x;g.Y=196+y;sp.style.left=g.X+'px';sp.style.top=g.Y+'px';};
 sp.onpointerup=sp.onpointercancel=()=>{if(!g)return;const q=g;g=null;sp.style.transition='';ctx();if(q.m<8||Math.hypot(q.X+85-850,q.Y+205-330)<150)return hit();sp.style.left='1000px';sp.style.top='196px';sp.classList.add('pls');};sp.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')hit();};
 if(had){$('#mk').style.animation='none';$('#mk').classList.add('on');$('#dh').remove();$('#ck').setAttribute('stroke-width',6);sp.classList.remove('pls');sp.style.left='1066px';sp.style.top='330px';$('.pill').textContent='今天的章盖好了';fin();}
 else if(left){sp.style.opacity=.35;sp.classList.remove('pls');dn=true;sp.removeAttribute('tabindex');sp.style.cursor='default';$('.pill').textContent='每天做完，盖一个章';$('#sm').innerHTML=`<div class="pill" style="left:520px;top:616px;font-size:32px;--c:#a34b1e">${lack}</div><button type="button" class="go" style="left:800px;top:606px">接着做</button>`+(!HOST||HOST.eye?`<button type="button" class="pv0" id="sm2">家长：看盖章的样子</button>`:'');$('#sm .go').onclick=()=>{const w=undone(WI);w>=0?show(1,w):show(2,undone(TI));};if($('#sm2'))$('#sm2').onclick=()=>{dn=false;sp.style.opacity=1;hit();};}}
point();{const q=new URLSearchParams(location.search),s=q.get('s');s===null?show(0):show(+s,+q.get('n')||0);}
