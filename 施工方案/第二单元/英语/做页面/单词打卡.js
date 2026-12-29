// 单词视频：只读单词和中文，读完马上打卡。由 单词教读打卡.py 放进网页
const MICP='<rect x="-17" y="-52" width="34" height="58" rx="17" fill="#fff"/><path d="M-29 -14v8a29 29 0 0 0 58 0v-8M0 24v22M-19 46h38" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>';
const micPic=(x,y,k=1)=>'<g class="flymic" transform="translate('+x+' '+y+') scale('+k+')"><circle r="74" fill="#e2574c" stroke="#fff" stroke-width="6"/>'+MICP+'</g>';
const bigWord=(w,y,z,on)=>{const W=wid(w.w,1)*z;return (on?box(450-W/2-22,y-z*.62,W+44,z*1.28,'#ffd75a',ORG,22,4):'')+en(450,y,w.w,z,{c:VIO,w:800})};
// 整个词的音标，只显示不读，不分块
const isUS=()=>memo.accent==='us'&&WORDS.every(w=>w.sndus);
const spell=(w,y)=>en(450,y,'/'+(isUS()&&w.pyus||w.py)+'/',34,{c:'#c2570c'});
const starP='M0 -30L9 -10 31 -8 14 7 19 29 0 17 -19 29 -14 7 -31 -8 -9 -10Z',stars=(n,x,y,k,d)=>[0,1,2].map(i=>'<path transform="translate('+(x+(i-1)*d)+' '+y+') scale('+k+')" d="'+starP+'" fill="'+(i<n?'#ffc93c':'#e4dfeb')+'" stroke="'+(i<n?'#c98a00':'#c9c2d6')+'" stroke-width="4" stroke-linejoin="round"/>').join('');
const LAY=WORDS.length>12?[5,4,4]:WORDS.length<6?[3,2]:[4,4,3],TOP=LAY.length<3?90:8;
const deck=(v,done)=>WORDS.map((w,i)=>{let row=0,k=i;while(k>=LAY[row])k-=LAY[row++];const n=LAY[row],W=n>4?166:196,x=450-n*(W+10)/2+k*(W+10)+5,y=TOP+row*164,q=v(i),z=done?memo.mic?.[w.w]:undefined;
 return g(box(x,y,W,156,'#f4effd','none',16,5)+art(w.pic[0],w.pic[1],[x+10,y+8,W-20,z===undefined?84:66])+en(x+W/2,y+(z===undefined?110:92),w.w,30,{c:VIO,w:700,max:W-20})+zh(x+W/2,y+(z===undefined?138:116),w.cn,w.cn.length>7?14:17)+(z===undefined?'':stars(z,x+W/2,y+138,.36,28)),q)}).join('');
// 话筒、星星、三个按钮。live 正在听，v 音量，k 几颗星，redo 重读、own 重听（没读之前听老师的，读过以后听自己的）、next 能不能点
const mk=({live,v=0,k=null,redo,own,next,mic,label='下一个'})=>{const b=(x,s,on,id,f,c)=>'<g class="v-q'+(on?' on':'')+'" data-b="'+id+'" opacity="'+(on?1:.22)+'"'+(on?' role="button" aria-label="'+s+'"':'')+'>'+box(x-72,358,144,52,f,on?'#fff':'none',26,3)+zh(x,384,s,25,c)+'</g>';
 return b(155,'重读',redo,'redo','#efe7fb','#5b3aa0')+b(312,'重听',own,'own','#efe7fb','#5b3aa0')+b(588,label,next,'next','#1f8a45','#fff')
 +(live?'<circle cx="450" cy="384" r="'+(50+v*22)+'" fill="#e2574c" opacity=".25"/>':'')
 +'<g class="v-q'+(live||mic?' on':'')+(live?' live':'')+'" data-b="mic" transform="translate(450 384) scale(.62)" opacity="'+(live||mic?1:.22)+'"><circle r="74" fill="#e2574c"/>'+MICP+'</g>'
 +'<g opacity="'+(k==null?.45:1)+'">'+stars(k??0,450,463,.95,72)+'</g>'};
Object.assign(K,{
 cards({},r,t){return deck(i=>smooth((t-i*.12)/.3))},
 // 从头到尾同一个画面：图、单词、中文、话筒、星星、按钮的位置都不变。没轮到时话筒是淡的
 rd({w},r,t){const W=WORDS[w],on=t>=r.on[0]-.05&&t<=r.on[1]+.12,z=Math.min(32,700/wid(W.cn));return frm([326,4,248,140])+art(W.pic[0],W.pic[1],[333,8,234,132])+bigWord(W,195,72,on)+spell(W,269)+zh(450,315,W.cn,Math.min(z,28))+'<g class="mk v-q">'+mk({})+'</g>'},
 fin({},r,t){return r.s.includes('去看')?(t>=o_at(r,'去看')?zh(450,210,'看完啦！',84,VIO)+pill(450,320,'去看课文吧',36):deck(()=>1,1)):deck(()=>1,1)+(t>.3?zh(450,46,'看完啦！',52,VIO):'')}
});
// 话筒：只识别，不录成文件，录下的声音只在当前网页里给孩子重听，换词就丢掉。星星和环球旅行打卡同一套：浏览器听写 + 点词和打分.js。听写不能用时只录音，不给星星
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srBad=!SR,srLocal=false,srNet=0;
// 浏览器已经装好本机识别时，就在本机识别，声音不往外传（不自动下载语言包）
try{SR?.available?.({langs:['en-US'],processLocally:true}).then(v=>srLocal=v==='available',()=>{})}catch{}
const SAME={or:/^(ore|oar|awe|or)$/,so:/^(sew|sow|so)$/,tail:/^(tale|tail)$/,right:/^(write|rite|right)$/,be:/^(be|bee|b)$/,he:/^(he|hee)$/,me:/^(me|mi|mee)$/,she:/^(she|shi|shea)$/,we:/^(we|wee|oui)$/};
// 浏览器常把孩子读的短词听成这些相近的词，算两颗星（同一课里要学的别的词不放进来）
const NEAR=Object.fromEntries(Object.entries({leg:'lag lake like led let lead legs lay egg lec lego lac log leak',has:'have his as hash hers haz ha',long:'lung lone along loan lawn wrong lang',body:'buddy bodies party bob bodi bonnie',short:'shot shorts shirt sure shut chart shore shorter',right:'light ride rights bright',fat:'fed fact fast that vat hat fad fats bat',thin:'tn th thn fin finn sin think thing tin then seen',slow:'slowly snow slo flow low sloe',love:'loves luv laugh live lav lough',tail:'tell tails till tales hail',her:'hers hurt hair heard herr huh hunh ha',gift:'gifts give gave gif get if',picture:'pictures pitcher pick',card:'car cart cards kart cod cut',sing:'sin thing sink seeing singh sings',dance:'dense dan dances dunce den',face:'faces phase fase vase fess',all:'oh old hall awe ore call aw',so:'saw soul show sold zo',talk:'took tall talks tock tuck taught torque chalk',song:'son sung songs sun sang soong',or:'oh our are o all',much:'match march mush such must mud',be:'bean bi p pee beat',he:'hi hey key heat hear',me:'meet mean my may',she:'sheet see sea c sheep',we:'week with v vee weed way ve'}).map(([k,v])=>[k,new Set(v.split(' '))]));
const starsOf=(w,alts)=>Math.max(...alts.map(a=>{const T=a.trim().toLowerCase().replace(/[^a-z ]/g,'').split(/\s+/);return SAME[w]&&T.some(x=>SAME[w].test(x))?3:Math.max(scoreEn(w,[a]).star,T.some(x=>NEAR[w]?.has(x)&&!WORDS.some(y=>y.w===x))?2:0)}),0);
// 再听一次：短词单独给浏览器听常常什么都不返回。把刚录的声音剪掉空白、调到合适的响度，前面垫一个 much、连放两遍再识别，结果里去掉 much
let padBuf=null;const PADSND='@PADSND@';
const PAD=/^(much|mutch|muchh|match|matched|mucha)$/;
const cutPad=a=>{const T=a.trim().toLowerCase().split(/\s+/);if(T[0]==='mucho'||T[0]==='moocho')T[0]='or';else if(PAD.test(T[0]))T.shift();return T.join(' ')};
const trimVoice=(cx,b)=>{const d=b.getChannelData(0),R=b.sampleRate,N=Math.round(R*.02),E=[];for(let i=0;i+N<=d.length;i+=N){let e=0;for(let j=i;j<i+N;j++)e+=d[j]*d[j];E.push(Math.sqrt(e/N))}
 const mx=Math.max(...E),mid=[...E].sort((a,b)=>a-b)[Math.floor(E.length*.3)]||0,th=Math.max(mx*.06,Math.min(mid*2,mx*.3)),A=E.findIndex(e=>e>th),B=E.findLastIndex(e=>e>th);if(A<0||mx<.002)return null;
 const x=Math.max(0,(A-6)*N),y=Math.min(d.length,(B+9)*N),o=cx.createBuffer(1,y-x,R),q=o.getChannelData(0),k=Math.min(20,.16/mx);for(let i=0;i<q.length;i++)q[i]=Math.max(-1,Math.min(1,d[x+i]*k));return o};
const again=async(cx,buf,pad,m,good,lang)=>{const d=cx.createMediaStreamDestination(),s=m.sr=new SR();let A=null,ok;const end=new Promise(r=>ok=r);s.lang=lang;if(srLocal&&lang==='en-US')s.processLocally=true;s.interimResults=true;s.maxAlternatives=8;
 s.onresult=e=>{const R=[...e.results];A=[0,1,2,3,4,5,6,7].map(k=>R.map(x=>x[Math.min(k,x.length-1)].transcript).join(' '));if(pad)A=A.map(cutPad).filter(Boolean);if(good(A))ok()};s.onend=s.onerror=()=>ok();
 try{s.start(d.stream.getAudioTracks()[0])}catch{return null}
 const L=[];let t=cx.currentTime+.35;for(const [b,gap] of [...(pad?[[pad,-.1]]:[]),[buf,.12],[buf,0]]){const n=cx.createBufferSource();n.buffer=b;n.connect(d);n.start(t);L.push(n);t+=b.duration+gap}
 const a=setTimeout(()=>{try{s.stop()}catch{}},(t-cx.currentTime+.5)*1000);await Promise.race([end,new Promise(r=>setTimeout(r,(t-cx.currentTime)*1000+3000))]);clearTimeout(a);L.forEach(n=>{try{n.stop()}catch{}});try{s.abort()}catch{}return A};
// “自动”开关：开着，读完两遍话筒自己听、自己到下一个；关掉，自己点话筒开始、再点关掉、点“下一个”才走
const isAuto=()=>memo.autoMic!==false;let onAuto=null;
const MK=(()=>{let sm=null,cx=null,live=null,au=new Audio();
 const off=()=>{sm?.getTracks().forEach(t=>t.stop());sm=null};
 return{kill(){const m=live;live=null;if(m){m.dead=1;clearInterval(m.iv);m.fin?.();try{m.sr?.abort()}catch{}}au.onended=au.onerror=null;au.pause();off()},
  play(u){au.pause();au.src=u;return new Promise(r=>{au.onended=()=>r(true);au.onerror=()=>r(false);au.play().catch(()=>r(false))})},
  stop(){live?.fin?.()},
  // 听一个词：good(alts) 为真说明已经听到读对了，可以马上结束
  async hear(level,busy,good,word){this.kill();const m=live={alts:null,bits:[]};
   if(!navigator.mediaDevices?.getUserMedia)return {err:1};
   try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(m.dead){s.getTracks().forEach(t=>t.stop());return {dead:1}}sm=s}catch{return m.dead?{dead:1}:{err:1}}
   cx=cx||new (window.AudioContext||window.webkitAudioContext)();cx.resume?.();
   const an=cx.createAnalyser(),src=cx.createMediaStreamSource(sm),b=new Float32Array(1024);an.fftSize=1024;src.connect(an);
   if(window.MediaRecorder){m.rec=new MediaRecorder(sm);m.rec.ondataavailable=e=>e.data.size&&m.bits.push(e.data);m.rec.start()}
   let heard=0,last=0,low=.006,t0=performance.now(),srEnd=null;const done=new Promise(r=>m.fin=r);
   // 读完停 1.2 秒自动结束；一直没声音 7 秒结束；最长 9 秒
   m.iv=setInterval(()=>{an.getFloatTimeDomainData(b);const v=Math.sqrt(b.reduce((a,x)=>a+x*x,0)/1024),n=performance.now();if(n-t0<250)low=Math.min(.03,Math.max(low,v*2.2));if(v>low){heard++;last=n}level(Math.min(1,v*9));if(isAuto()?(heard>2?n-last>900:n-t0>7000)||n-t0>9000:n-t0>40000)m.fin()},50);
   if(!srBad){const s=m.sr=new SR();s.lang='en-US';if(srLocal)s.processLocally=true;s.interimResults=true;s.maxAlternatives=8;let ok;srEnd=new Promise(r=>ok=r);
    s.onresult=e=>{const R=[...e.results];m.alts=[0,1,2,3,4,5,6,7].map(k=>R.map(x=>x[Math.min(k,x.length-1)].transcript).join(' '));if(isAuto()&&good(m.alts))setTimeout(()=>m.fin(),250)};s.onend=()=>ok();
    s.onerror=e=>{if(/not-allowed|language-not-supported/.test(e.error)||e.error==='network'&&++srNet>2){srBad=true;m.sr=null}ok()};try{try{s.start(sm.getAudioTracks()[0])}catch{s.start()}}catch{srBad=true;m.sr=null;ok()}}
   await done;clearInterval(m.iv);src.disconnect();if(m.rec&&m.rec.state!=='inactive')await new Promise(r=>{m.rec.onstop=r;m.rec.stop()});if(m.dead)return {dead:1};
   if(m.sr){busy();try{m.sr.stop()}catch{}if(!(m.alts&&good(m.alts)))await Promise.race([srEnd,new Promise(r=>setTimeout(r,3500))]);if(m.dead)return {dead:1}}
   // 没听到读对：把刚录的声音再听一次，还没听清就换个听法再来一次
   if(!srBad&&SR&&heard>2&&m.bits.length&&!(m.alts&&good(m.alts))){try{const v=trimVoice(cx,await cx.decodeAudioData(await new Blob(m.bits,{type:m.rec.mimeType}).arrayBuffer()));
    if(v){padBuf=padBuf||await cx.decodeAudioData(Uint8Array.from(atob(PADSND),x=>x.charCodeAt(0)).buffer);const all=[...m.alts||[]];
     const P=word==='much'?null:padBuf;for(const [pad,lang] of [[P,'en-US']]){if(m.dead)break;const A=await again(cx,v,pad,m,good,lang);if(A?.length){all.unshift(...A);if(good(A)||A.length>3&&lang==='en-GB')break}}
     m.alts=all}}catch(e){console.warn('再听一次没成',e)}if(m.dead)return {dead:1}}
   live=null;off();return {url:m.bits.length?URL.createObjectURL(new Blob(m.bits,{type:m.rec.mimeType})):null,quiet:heard<3&&!m.alts,alts:srBad?null:m.alts||[]}
  }}})();
// 左边中间的 ‹：回到上一个词，从头听、重新打卡
const wprev=document.createElement('button');wprev.type='button';wprev.className='wprev';wprev.hidden=true;wprev.setAttribute('aria-label','上一个词');wprev.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';vp.append(wprev);
const prevAt=n=>{const w=D[n].f.k==='fin'?WORDS.length:D[n].f.w;return w>0?D.findIndex(r=>r&&r.f.k==='rd'&&r.f.w===w-1):-1};
const abtn=document.createElement('button');abtn.type='button';abtn.className='wauto';abtn.hidden=true;abtn.setAttribute('role','switch');vp.append(abtn);
const drawAuto=()=>{abtn.setAttribute('aria-checked',isAuto());abtn.innerHTML='<i></i><b>自动'+(isAuto()?'：开':'：关')+'</b>'};
abtn.onclick=e=>{e.stopPropagation();memo.autoMic=!isAuto();save();drawAuto();onAuto?.()};
// 英式／美式：默认英式。换了以后声音和音标一起换，从这个词的第一遍重新读
const acc=document.createElement('div');acc.className='wacc';acc.hidden=true;acc.setAttribute('role','group');acc.setAttribute('aria-label','发音');acc.innerHTML='<button type="button" data-a="uk">英式</button><button type="button" data-a="us">美式</button>';vp.append(acc);
const setAcc=()=>{const u=isUS();for(const r of D)if(r?.us){r.uk=r.uk||Object.fromEntries(Object.keys(r.us).map(k=>[k,r[k]]));Object.assign(r,u?r.us:r.uk)}for(const b of acc.children)b.setAttribute('aria-pressed',(b.dataset.a==='us')===u)};
acc.onclick=e=>{e.stopPropagation();const a=e.target.dataset.a;if(!a||(a==='us')===isUS())return;memo.accent=a;save();setAcc();const w=D[shot].f.w;play(D.findIndex(r=>r&&r.f.k==='rd'&&r.f.w===w))};
setAcc();
const showPrev=n=>{acc.hidden=D[n].f.k!=='rd'||!WORDS.every(w=>w.sndus);wprev.hidden=prevAt(n)<0;abtn.hidden=D[n].f.k!=='rd';onAuto=null;drawAuto()};
wprev.onclick=e=>{e.stopPropagation();const k=prevAt(shot);if(k>0)play(k)};
function micAsk(n){
 const W=WORDS[lesson.mic[n]],q=quiz={done:false};let busy=0,cd=0,st={},mine=null;const drop=()=>{if(mine)URL.revokeObjectURL(mine);mine=null};
 vp.classList.add('quiz');controls(false);ui();
 const G=board.querySelector('.mk'),ok=()=>q===quiz&&G.isConnected,draw=o=>{st={...o,own:1};if(ok())G.innerHTML=mk(st)},note=s=>{if(ok())sub.innerHTML='<span>'+(s||W.w)+'</span>'};
 const halt=()=>{clearTimeout(cd);cd=0},next=()=>{halt();if(!ok())return;MK.kill();drop();advance()};
 // 合格后停 1.5 秒自动下一个；点“重读”“重听”或话筒就停下
 const auto=o=>{draw({...o,next:1,redo:1,mic:1});if(isAuto())cd=setTimeout(next,1500)};
 const good=k=>{q.done=true;if(k!=null){memo.mic={...memo.mic,[W.w]:Math.max(memo.mic?.[W.w]??-1,k)};save()}ui()};
 async function go(){
  if(busy===1)return MK.stop();if(busy)return;halt();drop();busy=1;tell('act');note(isAuto()?'':'读完点一下话筒，关掉');draw({live:1});
  const r=await MK.hear(v=>{if(busy===1)draw({live:1,v})},()=>{busy=2;draw({});note('正在听你读的……')},a=>starsOf(W.w,a)>=2,W.w);if(!ok()||r.dead)return;busy=0;mine=r.quiet?null:r.url||null;
  if(r.err){note('话筒没有打开。请用 Chrome 打开这个网页，再点“允许”使用话筒');good(null);return draw({mic:1,redo:1,next:1})}
  if(r.quiet){note('没有听到声音，点话筒再读一次，或者点“下一个”');return draw({mic:1,redo:1,next:1})}
  if(!r.alts){note('听到了。这个浏览器不能识别，所以没有星星');good(null);return draw({mic:1,redo:1,next:1})}
  // 不卡人：读了就能去下一个。浏览器听不准短词，星星只当鼓励，读了至少一颗，想再读点“重读”
  const k=Math.max(1,starsOf(W.w,r.alts));if(k<2)note('读完啦！想再读一次，点“重读”');
  good(k);auto({k})
 }
 // 听的时候画面一直在刷新，用按下就算，不用 click
 G.onclick=e=>e.stopPropagation();
 G.onpointerdown=async e=>{const b=e.target.closest('[data-b].on')?.dataset.b;if(!b)return;
  if(b==='next')return next();if(b!=='own')return go();
  if(busy===2)return;halt();const own=mine;if(busy===1)MK.kill();busy=2;draw({k:st.k,redo:st.redo});
  await MK.play(own||(isUS()?W.sndus:W.snd));if(!ok())return;busy=0;if(!own&&isAuto())return go();if(!own)return hand();if(q.done)auto({k:st.k});else draw({k:st.k,redo:1,mic:1})
 };
 const hand=()=>{draw({mic:1,redo:1,next:1,k:st.k});note('点一下话筒，开始读')};
 onAuto=()=>{if(!ok())return;if(!isAuto()){halt();if(busy===1)note('读完点一下话筒，关掉');else if(!busy&&!q.done)hand()}else if(q.done&&!busy)auto({k:st.k});else if(!busy)go();else if(busy===1)note()};
 if(isAuto())go();else hand()
}
