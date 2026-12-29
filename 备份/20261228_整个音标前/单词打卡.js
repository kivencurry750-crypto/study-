// 单词视频：只读单词和中文，读完马上打卡。由 单词教读打卡.py 放进网页
const MICP='<rect x="-17" y="-52" width="34" height="58" rx="17" fill="#fff"/><path d="M-29 -14v8a29 29 0 0 0 58 0v-8M0 24v22M-19 46h38" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>';
const micPic=(x,y,k=1)=>'<g class="flymic" transform="translate('+x+' '+y+') scale('+k+')"><circle r="74" fill="#e2574c" stroke="#fff" stroke-width="6"/>'+MICP+'</g>';
const bigWord=(w,y,z,on)=>{const W=wid(w.w,1)*z;return (on?box(450-W/2-22,y-z*.62,W+44,z*1.28,'#ffd75a',ORG,22,4):'')+en(450,y,w.w,z,{c:VIO,w:800})};
// 拼读标注：分成几块，每块下面不读音，只写出来；最后是整个词的音标
const spell=(w,y)=>{const Z=28,Q=24,P=w.sp.map(([a,b])=>({a,b:'/'+b+'/',wa:wid(a,1)*Z,wb:wid('/'+b+'/')*Q})),one=P.length<2,T='/'+w.py+'/',tw=one?0:wid(T)*Q+22;let x=450-(P.reduce((s,p)=>s+p.wa+p.wb+34,0)+(P.length-1)*10+tw)/2;
 return P.map(p=>{const W=p.wa+p.wb+34,h=box(x,y-20,W,40,'#f4effd','none',12)+en(x+12,y,p.a,Z,{a:'start',c:VIO,w:800})+en(x+22+p.wa,y,p.b,Q,{a:'start',c:'#c2570c'});x+=W+10;return h}).join('')+(one?'':en(x+12,y,T,Q,{a:'start',c:'#5a5048'}))};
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
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srBad=!SR,srLocal=false;
// 浏览器已经装好本机识别时，就在本机识别，声音不往外传（不自动下载语言包）
try{SR?.available?.({langs:['en-US'],processLocally:true}).then(v=>srLocal=v==='available',()=>{})}catch{}
const SAME={or:/^(ore|oar|awe|or)$/,so:/^(sew|sow|so)$/,tail:/^(tale|tail)$/,right:/^(write|rite|right)$/,be:/^(be|bee|b)$/,he:/^(he|hee)$/,me:/^(me|mi|mee)$/,she:/^(she|shi|shea)$/,we:/^(we|wee|oui)$/};
// 浏览器常把孩子读的短词听成这些相近的词，算两颗星（同一课里要学的别的词不放进来）
const NEAR=Object.fromEntries(Object.entries({leg:'lag lake like led let lead legs lay egg lec lego lac log leak',has:'have his as hash hers haz ha',long:'lung lone along loan lawn wrong lang',body:'buddy bodies party bob bodi bonnie',short:'shot shorts shirt sure shut chart shore shorter',right:'light ride rights bright',fat:'fed fact fast that vat hat fad fats bat',thin:'fin finn sin think thing tin then seen',slow:'slowly snow slo flow low sloe',love:'loves luv laugh live lav lough',tail:'tell tails till tales hail',her:'hers hurt hair heard herr huh ha',gift:'gifts give gave gif get if',picture:'pictures pitcher pick',card:'car cart cards kart cod cut',sing:'sin thing sink seeing singh sings',dance:'dense dan dances dunce den',face:'faces phase fase vase fess',all:'oh old hall awe ore call aw',so:'saw soul show sold zo',talk:'took tall talks tock tuck taught torque chalk',song:'son sung songs sun sang soong',or:'oh our are o all',much:'match march mush such must mud',be:'bean bi p pee beat',he:'hi hey key heat hear',me:'meet mean my may',she:'sheet see sea c sheep',we:'week with v vee weed way ve'}).map(([k,v])=>[k,new Set(v.split(' '))]));
const starsOf=(w,alts)=>Math.max(...alts.map(a=>{const T=a.trim().toLowerCase().replace(/[^a-z ]/g,'').split(/\s+/);return SAME[w]&&T.some(x=>SAME[w].test(x))?3:Math.max(scoreEn(w,[a]).star,T.some(x=>NEAR[w]?.has(x)&&!WORDS.some(y=>y.w===x))?2:0)}),0);
const MK=(()=>{let sm=null,cx=null,live=null,au=new Audio();
 const off=()=>{sm?.getTracks().forEach(t=>t.stop());sm=null};
 return{kill(){const m=live;live=null;if(m){m.dead=1;clearInterval(m.iv);m.fin?.();try{m.sr?.abort()}catch{}}au.onended=au.onerror=null;au.pause();off()},
  play(u){au.pause();au.src=u;return new Promise(r=>{au.onended=()=>r(true);au.onerror=()=>r(false);au.play().catch(()=>r(false))})},
  stop(){live?.fin?.()},
  // 听一个词：good(alts) 为真说明已经听到读对了，可以马上结束
  async hear(level,busy,good){this.kill();const m=live={alts:null,bits:[]};
   if(!navigator.mediaDevices?.getUserMedia)return {err:1};
   try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(m.dead){s.getTracks().forEach(t=>t.stop());return {dead:1}}sm=s}catch{return m.dead?{dead:1}:{err:1}}
   cx=cx||new (window.AudioContext||window.webkitAudioContext)();cx.resume?.();
   const an=cx.createAnalyser(),src=cx.createMediaStreamSource(sm),b=new Float32Array(1024);an.fftSize=1024;src.connect(an);
   if(window.MediaRecorder){m.rec=new MediaRecorder(sm);m.rec.ondataavailable=e=>e.data.size&&m.bits.push(e.data);m.rec.start()}
   let heard=0,last=0,low=.006,t0=performance.now(),srEnd=null;const done=new Promise(r=>m.fin=r);
   // 读完停 1.2 秒自动结束；一直没声音 7 秒结束；最长 9 秒
   m.iv=setInterval(()=>{an.getFloatTimeDomainData(b);const v=Math.sqrt(b.reduce((a,x)=>a+x*x,0)/1024),n=performance.now();if(n-t0<250)low=Math.min(.03,Math.max(low,v*2.2));if(v>low){heard++;last=n}level(Math.min(1,v*9));if((heard>2?n-last>1200:n-t0>7000)||n-t0>9000)m.fin()},50);
   if(!srBad){const s=m.sr=new SR();s.lang='en-US';if(srLocal)s.processLocally=true;s.interimResults=true;s.maxAlternatives=8;let ok;srEnd=new Promise(r=>ok=r);
    s.onresult=e=>{const R=[...e.results];m.alts=[0,1,2,3,4,5,6,7].map(k=>R.map(x=>x[Math.min(k,x.length-1)].transcript).join(' '));if(good(m.alts))setTimeout(()=>m.fin(),250)};s.onend=()=>ok();
    s.onerror=e=>{if(/not-allowed|language-not-supported|network/.test(e.error)){srBad=true;m.sr=null}ok()};try{s.start()}catch{srBad=true;m.sr=null;ok()}}
   await done;clearInterval(m.iv);src.disconnect();if(m.rec&&m.rec.state!=='inactive')await new Promise(r=>{m.rec.onstop=r;m.rec.stop()});if(m.dead)return {dead:1};
   if(m.sr){busy();try{m.sr.stop()}catch{}if(!(m.alts&&good(m.alts)))await Promise.race([srEnd,new Promise(r=>setTimeout(r,3500))]);if(m.dead)return {dead:1}}
   live=null;off();return {url:m.bits.length?URL.createObjectURL(new Blob(m.bits,{type:m.rec.mimeType})):null,quiet:heard<3&&!m.alts,alts:srBad?null:m.alts||[]}
  }}})();
// 左边中间的 ‹：回到上一个词，从头听、重新打卡
const wprev=document.createElement('button');wprev.type='button';wprev.className='wprev';wprev.hidden=true;wprev.setAttribute('aria-label','上一个词');wprev.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';vp.append(wprev);
const prevAt=n=>{const w=D[n].f.k==='fin'?WORDS.length:D[n].f.w;return w>0?D.findIndex(r=>r&&r.f.k==='rd'&&r.f.w===w-1):-1};
const showPrev=n=>{wprev.hidden=prevAt(n)<0};
wprev.onclick=e=>{e.stopPropagation();const k=prevAt(shot);if(k>0)play(k)};
function micAsk(n){
 const W=WORDS[lesson.mic[n]],q=quiz={done:false};let busy=0,cd=0,st={},mine=null;const drop=()=>{if(mine)URL.revokeObjectURL(mine);mine=null};
 vp.classList.add('quiz');controls(false);ui();
 const G=board.querySelector('.mk'),ok=()=>q===quiz&&G.isConnected,draw=o=>{st={...o,own:1};if(ok())G.innerHTML=mk(st)},note=s=>{if(ok())sub.innerHTML='<span>'+(s||W.w)+'</span>'};
 const halt=()=>{clearTimeout(cd);cd=0},next=()=>{halt();if(!ok())return;MK.kill();drop();advance()};
 // 合格后停 1.5 秒自动下一个；点“重读”“重听”或话筒就停下
 const auto=o=>{draw({...o,next:1,redo:1,mic:1});cd=setTimeout(next,1500)};
 const good=k=>{q.done=true;if(k!=null){memo.mic={...memo.mic,[W.w]:Math.max(memo.mic?.[W.w]??-1,k)};save()}ui()};
 async function go(){
  if(busy===1)return MK.stop();if(busy)return;halt();drop();busy=1;tell('act');note();draw({live:1});
  const r=await MK.hear(v=>{if(busy===1)draw({live:1,v})},()=>{busy=2;draw({mic:1})},a=>starsOf(W.w,a)===3);if(!ok()||r.dead)return;busy=0;mine=r.quiet?null:r.url||null;
  if(r.err){note('话筒没有打开。请用 Chrome 打开这个网页，再点“允许”使用话筒');good(null);return draw({mic:1,redo:1,next:1})}
  if(r.quiet){note('没有听到声音，点话筒再读一次');return draw({mic:1,redo:1})}
  if(!r.alts){note('听到了。这个浏览器不能识别，所以没有星星');good(null);return draw({mic:1,redo:1,next:1})}
  const k=starsOf(W.w,r.alts);
  // 两颗星以上才自动下一个；不够就亮一下星星，回去听老师读两遍，再打卡，直到读对
  if(k<2){busy=2;const h=(r.alts[0]||'').trim();note(h?'听成了 '+h.slice(0,24)+'，再听两遍，再读一次':'没听清，再听两遍，再读一次');draw({k});await new Promise(r=>setTimeout(r,1500));if(!ok())return;MK.kill();drop();return play(n-1)}
  good(k);auto({k})
 }
 // 听的时候画面一直在刷新，用按下就算，不用 click
 G.onclick=e=>e.stopPropagation();
 G.onpointerdown=async e=>{const b=e.target.closest('[data-b].on')?.dataset.b;if(!b)return;
  if(b==='next')return next();if(b!=='own')return go();
  if(busy===2)return;halt();const own=mine;if(busy===1)MK.kill();busy=2;draw({k:st.k,redo:st.redo});
  await MK.play(own||W.snd);if(!ok())return;busy=0;if(!own)return go();if(q.done)auto({k:st.k});else draw({k:st.k,redo:1,mic:1})
 };
 go()
}
