// 单词视频：只读单词和中文，读完马上打卡。由 单词教读打卡.py 放进网页
const MICP='<rect x="-17" y="-52" width="34" height="58" rx="17" fill="#fff"/><path d="M-29 -14v8a29 29 0 0 0 58 0v-8M0 24v22M-19 46h38" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>';
const micPic=(x,y,k=1)=>'<g class="flymic" transform="translate('+x+' '+y+') scale('+k+')"><circle r="74" fill="#e2574c" stroke="#fff" stroke-width="6"/>'+MICP+'</g>';
const bigWord=(w,y,z,on)=>{const W=wid(w.w,1)*z;return (on?box(450-W/2-22,y-z*.62,W+44,z*1.28,'#ffd75a',ORG,22,4):'')+en(450,y,w.w,z,{c:VIO,w:800})};
const starP='M0 -30L9 -10 31 -8 14 7 19 29 0 17 -19 29 -14 7 -31 -8 -9 -10Z',stars=(n,x,y,k,d)=>[0,1,2].map(i=>'<path transform="translate('+(x+(i-1)*d)+' '+y+') scale('+k+')" d="'+starP+'" fill="'+(i<n?'#ffc93c':'#e4dfeb')+'" stroke="'+(i<n?'#c98a00':'#c9c2d6')+'" stroke-width="4" stroke-linejoin="round"/>').join('');
const LAY=WORDS.length>12?[5,4,4]:[4,4,3];
const deck=(v,done)=>WORDS.map((w,i)=>{let row=0,k=i;while(k>=LAY[row])k-=LAY[row++];const n=LAY[row],W=n>4?166:196,x=450-n*(W+10)/2+k*(W+10)+5,y=8+row*164,q=v(i),z=done?memo.mic?.[w.w]:undefined;
 return g(box(x,y,W,156,'#f4effd','none',16,5)+art(w.pic[0],w.pic[1],[x+10,y+8,W-20,z===undefined?84:66])+en(x+W/2,y+(z===undefined?110:92),w.w,30,{c:VIO,w:700,max:W-20})+zh(x+W/2,y+(z===undefined?138:116),w.cn,w.cn.length>7?14:17)+(z===undefined?'':stars(z,x+W/2,y+138,.36,28)),q)}).join('');
Object.assign(K,{
 cards({},r,t){return deck(i=>smooth((t-i*.12)/.3))},
 // 老师读：读英文时单词亮，读中文时中文亮
 rd({w,cn},r,t){const W=WORDS[w],on=!cn&&t>=r.on[0]-.05&&t<=r.on[1]+.12,z=Math.min(42,760/wid(W.cn)),c=wid(W.cn)*z;return frm([240,8,420,236])+art(W.pic[0],W.pic[1],[250,14,400,224])+bigWord(W,322,104,on)+(cn&&t<r.d-.05?box(450-c/2-16,424-z*.7,c+32,z*1.42,'#ffe48a',ORG,14,3):'')+zh(450,424,W.cn,z)},
 // 递话筒：话筒从老师手边飞过来
 mic({w},r,t){const W=WORDS[w],q=smooth((t-o_at(r,'轮到你')+.1)/.7),z=Math.min(32,440/wid(W.cn));return frm([60,24,300,190])+art(W.pic[0],W.pic[1],[68,30,284,178])+en(620,96,W.w,Math.min(104,440/wid(W.w,1)),{c:VIO,w:800})+zh(620,184,W.cn,z)+(q>0?micPic(-60+510*q,440-120*q-70*Math.sin(q*pi),.45+.55*q):'')},
 fin({},r,t){return t>=o_at(r,'去看')?zh(450,210,'看完啦！',84,VIO)+pill(450,320,'去看课文吧',36):deck(()=>1,1)}
});
// 话筒：只识别，不录成文件，不保存。星星和环球旅行打卡同一套：浏览器听写 + 点词和打分.js。听写不能用时只录音，不给星星
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srBad=!SR,srLocal=false;
// 浏览器已经装好本机识别时，就在本机识别，声音不往外传（不自动下载语言包）
try{SR?.available?.({langs:['en-US'],processLocally:true}).then(v=>srLocal=v==='available',()=>{})}catch{}
const SAME={or:/^(ore|oar|awe|or)$/,so:/^(sew|sow|so)$/,tail:/^(tale|tail)$/,right:/^(write|rite|right)$/};
const starsOf=(w,alts)=>Math.max(...alts.map(a=>{const T=a.trim().toLowerCase().replace(/[^a-z ]/g,'').split(/\s+/);return SAME[w]&&T.some(x=>SAME[w].test(x))?3:w==='thin'&&T.some(x=>/^finn?$/.test(x))?2:scoreEn(w,[a]).star}),0);
const MK=(()=>{let sm=null,cx=null,live=null,au=new Audio();
 const off=()=>{sm?.getTracks().forEach(t=>t.stop());sm=null};
 return{kill(){const m=live;live=null;if(m){m.dead=1;clearInterval(m.iv);m.fin?.();try{m.sr?.abort()}catch{}}au.onended=au.onerror=null;au.pause();off()},
  play(u){au.pause();au.src=u;return new Promise(r=>{au.onended=()=>r(true);au.onerror=()=>r(false);au.play().catch(()=>r(false))})},
  stop(){live?.fin?.()},
  // 听一个词：good(alts) 为真说明已经听到读对了，可以马上结束
  async hear(level,busy,good){this.kill();const m=live={alts:null};
   if(!navigator.mediaDevices?.getUserMedia)return {err:1};
   try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(m.dead){s.getTracks().forEach(t=>t.stop());return {dead:1}}sm=s}catch{return m.dead?{dead:1}:{err:1}}
   cx=cx||new (window.AudioContext||window.webkitAudioContext)();cx.resume?.();
   const an=cx.createAnalyser(),src=cx.createMediaStreamSource(sm),b=new Float32Array(1024);an.fftSize=1024;src.connect(an);
   let heard=0,last=0,low=.006,t0=performance.now(),srEnd=null;const done=new Promise(r=>m.fin=r);
   // 读完停 1.2 秒自动结束；一直没声音 7 秒结束；最长 9 秒
   m.iv=setInterval(()=>{an.getFloatTimeDomainData(b);const v=Math.sqrt(b.reduce((a,x)=>a+x*x,0)/1024),n=performance.now();if(n-t0<250)low=Math.min(.03,Math.max(low,v*2.2));if(v>low){heard++;last=n}level(Math.min(1,v*9));if((heard>2?n-last>1200:n-t0>7000)||n-t0>9000)m.fin()},50);
   if(!srBad){const s=m.sr=new SR();s.lang='en-US';if(srLocal)s.processLocally=true;s.interimResults=true;s.maxAlternatives=3;let ok;srEnd=new Promise(r=>ok=r);
    s.onresult=e=>{const R=[...e.results];m.alts=[0,1,2].map(k=>R.map(x=>x[Math.min(k,x.length-1)].transcript).join(' '));if(good(m.alts))setTimeout(()=>m.fin(),250)};s.onend=()=>ok();
    s.onerror=e=>{if(/not-allowed|language-not-supported|network/.test(e.error)){srBad=true;m.sr=null}ok()};try{s.start()}catch{srBad=true;m.sr=null;ok()}}
   await done;clearInterval(m.iv);src.disconnect();if(m.dead)return {dead:1};
   if(m.sr){busy();try{m.sr.stop()}catch{}if(!(m.alts&&good(m.alts)))await Promise.race([srEnd,new Promise(r=>setTimeout(r,3500))]);if(m.dead)return {dead:1}}
   live=null;off();return {quiet:heard<3&&!m.alts,alts:srBad?null:m.alts||[]}
  }}})();
let micErr=false;
function micAsk(n){
 const W=WORDS[lesson.mic[n]],q=quiz={done:false};let busy=0,miss=0,cd=0;
 vp.classList.add('quiz');controls(false);ui();board.querySelector('.flymic')?.remove();
 const box=document.createElement('div');box.className='micbox';
 box.innerHTML='<p></p><div class="mt"><button type="button" class="mb" aria-label="话筒"><svg viewBox="-80 -80 160 160"><circle r="74" fill="#e2574c"/>'+MICP+'</svg></button><svg class="ms" viewBox="-130 -40 260 80" hidden></svg></div><div class="mr"></div>';board.append(box);
 const P=box.querySelector('p'),M=box.querySelector('.mb'),R=box.querySelector('.mr'),ST=box.querySelector('.ms'),ok=()=>q===quiz&&box.isConnected,say=s=>P.textContent=s;
 const star=k=>{ST.toggleAttribute('hidden',k==null);if(k!=null)ST.innerHTML=stars(k,0,2,1.05,82)},halt=()=>{clearInterval(cd);cd=0};
 const next=()=>{halt();if(!ok())return;MK.kill();advance()},word=n===lesson.last?'全部打卡完':'下一个词';
 const again=()=>btn('重录',go),listen=()=>btn('听老师读',async()=>{if(busy)return;halt();await MK.play(W.snd)});
 const good=k=>{q.done=true;memo.mic={...memo.mic,[W.w]:Math.max(memo.mic?.[W.w]??-1,k??0)};save();star(k);box.classList.add('ok');ui();
  const nx=btn(word,next,'pri');R.replaceChildren(again(),...(k===3?[]:[listen()]),nx);
  // 两颗、三颗星：3 秒后自动下一个词；点“重录”就停下
  if(k>=2){let s=3;nx.textContent=word+' '+s;cd=setInterval(()=>{if(!ok())return halt();if(--s<=0)return next();nx.textContent=word+' '+s},1000)}};
 async function go(){
  if(busy===1)return MK.stop();if(busy)return;halt();busy=1;tell('act');star(null);box.classList.remove('ok');box.classList.add('on');say('');R.replaceChildren();
  const r=await MK.hear(v=>M.style.setProperty('--v',v),()=>{busy=2;box.classList.remove('on');M.style.setProperty('--v',0)},a=>starsOf(W.w,a)===3);M.style.setProperty('--v',0);box.classList.remove('on');if(!ok()||r.dead)return;busy=0;
  if(r.err){micErr=true;say('话筒没有打开，大声读一遍，再点绿色按钮');R.replaceChildren(again(),btn('我读好了',()=>{good(null);next()},'pri'));return}
  micErr=false;if(r.quiet){say('没有听到声音');R.replaceChildren(again(),listen());return}
  const k=r.alts?starsOf(W.w,r.alts):null;
  if(!k&&k!=null&&++miss<2&&!q.done){say('没听清，再读一次');star(0);R.replaceChildren(again(),listen());return}
  good(k)
 }
 M.onclick=go;if(micErr){say('点话筒，读这个词');R.replaceChildren(btn('我读好了',()=>{good(null);next()},'pri'))}else go()
}
